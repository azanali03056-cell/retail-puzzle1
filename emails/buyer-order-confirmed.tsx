import * as React from 'react'
import { Html, Head, Body, Container, Section, Text, Button } from '@react-email/components'
import { Header, Footer, colors, fonts } from './components'

export interface OrderConfirmedProps {
  buyerName: string
  buyerEmail?: string
  orderNumber: string
  items: Array<{
    title: string
    brand: string
    quantity: number
    price: number
    variant?: string
  }>
  subtotal: number
  deliveryFee: number
  discount: number
  total: number
  shippingAddress: string
  shippingCity: string
  estimatedDelivery: string
  paymentMethod: string
  trackingUrl: string
}

export const OrderConfirmedEmail = ({
  buyerName = 'Customer',
  buyerEmail,
  orderNumber = 'LXQ-000000',
  items = [],
  subtotal = 0,
  deliveryFee = 0,
  discount = 0,
  total = 0,
  shippingAddress = '',
  shippingCity = '',
  estimatedDelivery = '',
  paymentMethod = '',
  trackingUrl = '#',
}: OrderConfirmedProps) => {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: colors.bg, margin: 0, padding: 0 }}>
        <Container style={{ backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px' }}>
          <Header />
          <Section style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', margin: '0 0 16px' }}>✅</div>
              <Text style={{ fontFamily: fonts.display, color: colors.amber, fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>
                Order Confirmed!
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.muted, fontSize: '16px', margin: 0 }}>
                Thank you, {buyerName}. Your order is being prepared.
              </Text>
            </div>

            <div style={{ backgroundColor: '#FFF9F0', border: `1px solid ${colors.amber}`, borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', color: colors.muted, margin: '0 0 4px', textTransform: 'uppercase' }}>
                Order Number
              </Text>
              <Text style={{ fontFamily: fonts.display, color: colors.amber, fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                {orderNumber}
              </Text>
            </div>

            <table width="100%" style={{ fontFamily: fonts.body, borderCollapse: 'collapse', marginBottom: '32px' }}>
              <thead>
                <tr>
                  <th align="left" style={{ borderBottom: `1px solid ${colors.border}`, paddingBottom: '8px', color: colors.muted, fontSize: '12px', textTransform: 'uppercase' }}>Item</th>
                  <th align="center" style={{ borderBottom: `1px solid ${colors.border}`, paddingBottom: '8px', color: colors.muted, fontSize: '12px', textTransform: 'uppercase' }}>Qty</th>
                  <th align="right" style={{ borderBottom: `1px solid ${colors.border}`, paddingBottom: '8px', color: colors.muted, fontSize: '12px', textTransform: 'uppercase' }}>Price</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={i}>
                    <td style={{ padding: '16px 0', borderBottom: `1px solid ${colors.border}` }}>
                      <Text style={{ margin: '0 0 4px', fontWeight: 'bold', color: colors.text }}>{item.title}</Text>
                      <Text style={{ margin: 0, fontStyle: 'italic', color: colors.muted, fontSize: '14px' }}>{item.brand}{item.variant ? ` • ${item.variant}` : ''}</Text>
                    </td>
                    <td align="center" style={{ padding: '16px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text }}>{item.quantity}</td>
                    <td align="right" style={{ padding: '16px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text }}>PKR {item.price.toLocaleString()}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={2} align="right" style={{ padding: '16px 0 8px', color: colors.muted }}>Subtotal</td>
                  <td align="right" style={{ padding: '16px 0 8px', color: colors.text }}>PKR {subtotal.toLocaleString()}</td>
                </tr>
                {discount > 0 && (
                  <tr>
                    <td colSpan={2} align="right" style={{ padding: '8px 0', color: colors.success }}>Discount</td>
                    <td align="right" style={{ padding: '8px 0', color: colors.success }}>-PKR {discount.toLocaleString()}</td>
                  </tr>
                )}
                <tr>
                  <td colSpan={2} align="right" style={{ padding: '8px 0', color: colors.muted }}>Delivery</td>
                  <td align="right" style={{ padding: '8px 0', color: colors.text }}>PKR {deliveryFee.toLocaleString()}</td>
                </tr>
                <tr>
                  <td colSpan={2} align="right" style={{ padding: '16px 0', fontWeight: 'bold', fontSize: '18px', color: colors.text }}>Total</td>
                  <td align="right" style={{ padding: '16px 0', fontWeight: 'bold', fontSize: '18px', color: colors.text }}>PKR {total.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <div style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}`, borderRadius: '8px', padding: '24px', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', color: colors.muted, margin: '0 0 8px', textTransform: 'uppercase' }}>
                Delivering To
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: '0 0 16px', lineHeight: '1.5' }}>
                {shippingAddress}<br />
                {shippingCity}
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0, fontWeight: 'bold' }}>
                📦 Expected by {estimatedDelivery}
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.muted, fontSize: '14px', margin: '8px 0 0 0' }}>
                Payment Method: {paymentMethod}
              </Text>
            </div>

            <Button
              href={trackingUrl}
              style={{
                backgroundColor: colors.amber,
                color: '#ffffff',
                fontFamily: fonts.display,
                fontSize: '16px',
                fontWeight: 'bold',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                textAlign: 'center',
                display: 'block',
                width: '100%',
                padding: '16px 0',
                borderRadius: '8px',
              }}
            >
              TRACK MY ORDER →
            </Button>

            <Footer email={buyerEmail} />
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default OrderConfirmedEmail
