import { NextRequest, NextResponse } from 'next/server'
import { render } from '@react-email/render'
import { BuyerWelcomeEmail } from '@/emails/buyer-welcome'
import { sendEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    
    const html = await render(BuyerWelcomeEmail(data))
    
    const result = await sendEmail({
      to: data.buyerEmail,
      subject: `Welcome to Retail Puzzle — Pakistan's Premium Marketplace`,
      html,
    })
    
    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      )
    }
    
    return NextResponse.json({ 
      success: true, 
      messageId: result.messageId 
    })
  } catch {
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
