import * as React from 'react'
import { Html, Head, Body, Container, Section, Text, Button } from '@react-email/components'
import { Header, Footer, colors, fonts } from './components'

export interface NewOrderProps {
  sellerStoreName: string
  orderNumber: string
  items: Array<{
    title: string
    quantity: number
    price: number
    variant?: string
  }>
  total: number
  buyerCity: string
  paymentMethod: string
  dashboardUrl: string
}

export const NewOrderEmail = ({
  sellerStoreName = 'Seller',
  orderNumber = 'LXQ-000000',
  items = [],
  total = 0,
  buyerCity = '',
  paymentMethod = '',
  dashboardUrl = '#',
}: NewOrderProps) => {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: colors.bg, margin: 0, padding: 0 }}>
        <Container style={{ backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px' }}>
          <Header />
          <Section style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', margin: '0 0 16px' }}>🛍️</div>
              <Text style={{ fontFamily: fonts.display, color: colors.amber, fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>
                New Order!
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0, lineHeight: '1.5' }}>
                Congratulations {sellerStoreName}!<br/>
                You have received a new order.
              </Text>
            </div>

            <table width="100%" style={{ fontFamily: fonts.body, borderCollapse: 'collapse', marginBottom: '32px' }}>
              <thead>
                <tr>
                  <th align="left" style={{ borderBottom: `1px solid ${colors.border}`, paddingBottom: '8px', color: colors.muted, fontSize: '12px', textTransform: 'uppercase' }}>Item</th>
                  <th align="center" style={{ borderBottom: `1px solid ${colors.border}`, paddingBottom: '8px', color: colors.muted, fontSize: '12px', textTransform: 'uppercase' }}>Qty</th>
                  <th align="right" style={{ borderBottom: `1px solid ${colors.border}`, paddingBottom: '8px', color: colors.muted, fontSize: '12px', textTransform: 'uppercase' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={i}>
                    <td style={{ padding: '16px 0', borderBottom: `1px solid ${colors.border}` }}>
                      <Text style={{ margin: '0 0 4px', fontWeight: 'bold', color: colors.text }}>{item.title}</Text>
                      {item.variant && <Text style={{ margin: 0, fontStyle: 'italic', color: colors.muted, fontSize: '14px' }}>{item.variant}</Text>}
                    </td>
                    <td align="center" style={{ padding: '16px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text }}>{item.quantity}</td>
                    <td align="right" style={{ padding: '16px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text }}>PKR {(item.price * item.quantity).toLocaleString()}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={2} align="right" style={{ padding: '16px 0', fontWeight: 'bold', fontSize: '18px', color: colors.text }}>Order Total</td>
                  <td align="right" style={{ padding: '16px 0', fontWeight: 'bold', fontSize: '18px', color: colors.text }}>PKR {total.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <div style={{ backgroundColor: colors.surface, borderRadius: '8px', padding: '24px', marginBottom: '24px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: '0 0 8px' }}>
                <strong style={{ color: colors.muted }}>Order Number:</strong> {orderNumber}
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: '0 0 8px' }}>
                <strong style={{ color: colors.muted }}>Buyer Location:</strong> {buyerCity}
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0 }}>
                <strong style={{ color: colors.muted }}>Payment Method:</strong> {paymentMethod}
              </Text>
            </div>

            <div style={{ backgroundColor: '#FFF9F0', border: `1px solid ${colors.amber}`, borderRadius: '8px', padding: '16px', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '14px', margin: 0, lineHeight: '1.5' }}>
                <strong>IMPORTANT:</strong> Please process this order within 48 hours. Orders not processed within 48 hours may be automatically cancelled.
              </Text>
            </div>

            <Button
              href={dashboardUrl}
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
              VIEW ORDER IN DASHBOARD →
            </Button>

            <Footer />
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default NewOrderEmail
