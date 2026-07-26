import { NextRequest, NextResponse } from 'next/server'
import { render } from '@react-email/render'
import { SellerWelcomeEmail } from '@/emails/seller-welcome'
import { sendEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    
    const html = await render(SellerWelcomeEmail(data))
    
    const result = await sendEmail({
      to: data.sellerEmail, // ensure sellerEmail is sent by the client
      subject: `Welcome to Retail Puzzle — Your Store is Live!`,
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
