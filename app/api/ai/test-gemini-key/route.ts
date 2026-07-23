import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { key } = await req.json()

    if (!key || typeof key !== 'string' || key.trim().length < 10) {
      return NextResponse.json(
        { error: 'No valid key provided.' },
        { status: 400 }
      )
    }

    const trimmedKey = key.trim()

    // Test the key by listing available models — lightweight, no generation needed
    const testRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${trimmedKey}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }
    )

    if (testRes.status === 400) {
      return NextResponse.json(
        { error: 'Invalid API key format. Please double-check the key you copied from Google AI Studio.' },
        { status: 400 }
      )
    }

    if (testRes.status === 401) {
      return NextResponse.json(
        { error: 'Invalid API key. The key was rejected by Google. Please generate a new one at aistudio.google.com/app/apikey.' },
        { status: 400 }
      )
    }

    if (testRes.status === 403) {
      return NextResponse.json(
        { error: 'API key does not have permission. Enable the Generative Language API in your Google Cloud Console.' },
        { status: 403 }
      )
    }

    if (!testRes.ok) {
      const errorBody = await testRes.text().catch(() => '')
      return NextResponse.json(
        { error: `Google returned error ${testRes.status}. Details: ${errorBody.slice(0, 200)}` },
        { status: 400 }
      )
    }

    // Key is valid — also extract available model names for future use
    const data = await testRes.json()
    const modelNames = (data.models || []).map((m: { name: string }) => m.name)

    return NextResponse.json({ 
      success: true,
      models: modelNames.slice(0, 10) // Return first 10 for debugging
    })

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json(
      { error: `Could not reach Google servers: ${message}` },
      { status: 503 }
    )
  }
}