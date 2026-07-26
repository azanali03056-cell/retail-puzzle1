import { NextRequest, NextResponse } from 'next/server'
import { render } from '@react-email/render'

import { BuyerWelcomeEmail } from '@/emails/buyer-welcome'
import { OrderConfirmedEmail } from '@/emails/buyer-order-confirmed'
import { DispatchedEmail } from '@/emails/buyer-order-dispatched'
import { DeliveredEmail } from '@/emails/buyer-order-delivered'
import { SellerWelcomeEmail } from '@/emails/seller-welcome'
import { NewOrderEmail } from '@/emails/seller-new-order'
import { PayoutCompleteEmail } from '@/emails/seller-payout-complete'

export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV === 'production') {
    return new NextResponse('Not found', { status: 404 })
  }

  try {
    const { templateId, data } = await req.json()
    let html = ''

    switch (templateId) {
      case 'welcome-buyer':
        html = await render(BuyerWelcomeEmail(data))
        break
      case 'order-confirmed':
        html = await render(OrderConfirmedEmail(data))
        break
      case 'dispatched':
        html = await render(DispatchedEmail(data))
        break
      case 'delivered':
        html = await render(DeliveredEmail(data))
        break
      case 'welcome-seller':
        html = await render(SellerWelcomeEmail(data))
        break
      case 'new-order':
        html = await render(NewOrderEmail(data))
        break
      case 'payout-complete':
        html = await render(PayoutCompleteEmail(data))
        break
      default:
        return NextResponse.json({ error: 'Template not found' }, { status: 400 })
    }

    return new NextResponse(html, {
      headers: { 'Content-Type': 'text/html' }
    })
  } catch {
    return NextResponse.json({ error: 'Failed to render template' }, { status: 500 })
  }
}
