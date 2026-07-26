import { NextRequest, NextResponse } from 'next/server'
import { render } from '@react-email/render'
import { NewOrderEmail } from '@/emails/seller-new-order'
import { sendEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()
    
    const html = await render(NewOrderEmail(data))
    
    const result = await sendEmail({
      to: data.sellerEmail, // Assuming sellerEmail is passed
      subject: `New Order Received — ${data.orderNumber} | Retail Puzzle`,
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
