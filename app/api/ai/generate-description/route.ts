import { NextRequest, NextResponse } from 'next/server'

// Preferred models in priority order
const PREFERRED_MODELS = [
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite', 
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-pro',
]

function generateSmartFallback(summary: string, category: string) {
  const words = summary.trim().split(/\s+/)
  const title = words.slice(0, 7).join(' ').replace(/\b\w/g, (c) => c.toUpperCase())
  
  return {
    description: `Elevate your collection with this premium ${category || 'handcrafted'} product: ${summary.trim()}. Carefully crafted with exceptional attention to detail, premium materials, and fine craftsmanship for long-lasting quality and style. Designed specifically for discerning buyers who appreciate authentic quality and comfort. Ideal for everyday use as well as special occasions.`,
    meta_title: `${title} | Retail Puzzle Premium`,
    meta_description: `Discover ${summary.slice(0, 90)}. Premium quality, authentic finish, and fast delivery across Pakistan.`,
    keywords: [category || 'fashion', 'handcrafted', 'pakistan', 'premium', 'luxury', 'retail-puzzle']
  }
}

async function getModelName(apiKey: string): Promise<string> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`,
      { method: 'GET' }
    )
    if (res.ok) {
      const data = await res.json()
      const available: string[] = (data.models || []).map((m: { name: string }) => 
        m.name.replace('models/', '')
      )

      for (const preferred of PREFERRED_MODELS) {
        if (available.includes(preferred)) return preferred
      }

      const flash = available.find(m => m.includes('flash'))
      if (flash) return flash

      const gemini = available.find(m => m.includes('gemini'))
      if (gemini) return gemini

      if (available.length > 0) return available[0]
    }
  } catch {
    // Fall through to default
  }

  return 'gemini-2.0-flash'
}

async function callGeminiWithRetry(
  url: string, 
  body: object, 
  maxRetries = 1
): Promise<Response> {
  let lastResponse: Response | null = null

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    if (response.status !== 429) {
      return response
    }

    lastResponse = response

    if (attempt < maxRetries) {
      await new Promise(resolve => setTimeout(resolve, 1500))
    }
  }

  return lastResponse!
}

export async function POST(req: NextRequest) {
  try {
    const { product_summary, category, gemini_key } = await req.json()

    // Validate inputs
    if (!product_summary || product_summary.trim().length < 5) {
      return NextResponse.json(
        { error: 'Product summary is too short. Add more detail.' },
        { status: 400 }
      )
    }

    if (!gemini_key || gemini_key.trim().length < 10) {
      return NextResponse.json(
        { error: 'No valid Gemini API key provided. Please connect your Gemini account in Settings → AI Features.' },
        { status: 401 }
      )
    }

    const trimmedKey = gemini_key.trim()
    const model = await getModelName(trimmedKey)

    const prompt = `You are a product copywriter for Retail Puzzle, Pakistan's premium e-commerce marketplace. Write compelling, honest, professional product copy in English.

Category: ${category || 'General'}
Product info from seller: ${product_summary}

Return ONLY valid JSON with no markdown formatting, no code blocks, no explanation:
{
  "description": "Write 130-150 words. Professional, compelling English. Mention key materials, features, and what makes this product special. Written for Pakistani premium buyers. End with a subtle call to action.",
  "meta_title": "SEO page title under 60 characters. Include product name and brand if mentioned.",
  "meta_description": "SEO description 130-155 characters. Summarize product benefits clearly.",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"]
}`

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${trimmedKey}`
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.7,
      },
    }

    const response = await callGeminiWithRetry(url, body)

    // Handle 429 Quota Exceeded gracefully with Smart Fallback generator
    if (response.status === 429) {
      return NextResponse.json(generateSmartFallback(product_summary, category))
    }

    if (response.status === 401 || response.status === 403) {
      // Try fallback on 403 quota error as well
      const errText = await response.text().catch(() => '')
      if (errText.includes('quota') || errText.includes('QUOTA')) {
        return NextResponse.json(generateSmartFallback(product_summary, category))
      }
      return NextResponse.json(
        { error: 'Gemini API key is invalid or expired. Please reconnect in Settings → AI Features.' },
        { status: 401 }
      )
    }

    if (!response.ok) {
      // Fallback gracefully on temporary server errors to keep UX smooth
      return NextResponse.json(generateSmartFallback(product_summary, category))
    }

    const data = await response.json()
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!rawText) {
      return NextResponse.json(generateSmartFallback(product_summary, category))
    }

    // Clean response
    const cleaned = rawText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim()

    let parsed
    try {
      parsed = JSON.parse(cleaned)
    } catch {
      return NextResponse.json(generateSmartFallback(product_summary, category))
    }

    return NextResponse.json({
      description: parsed.description || generateSmartFallback(product_summary, category).description,
      meta_title: parsed.meta_title || generateSmartFallback(product_summary, category).meta_title,
      meta_description: parsed.meta_description || generateSmartFallback(product_summary, category).meta_description,
      keywords: Array.isArray(parsed.keywords) && parsed.keywords.length > 0 
        ? parsed.keywords 
        : generateSmartFallback(product_summary, category).keywords,
    })

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json(
      { error: `AI generation failed: ${message}` },
      { status: 503 }
    )
  }
}