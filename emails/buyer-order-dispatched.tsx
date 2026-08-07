import * as React from 'react'
import { Html, Head, Body, Container, Section, Text, Button, Link } from '@react-email/components'
import { Header, Footer, colors, fonts } from './components'

export interface DispatchedProps {
  buyerName: string
  buyerEmail?: string
  orderNumber: string
  carrier: string
  trackingNumber: string
  trackingUrl: string
  estimatedDelivery: string
  items: Array<{ title: string; quantity: number }>
}

export const DispatchedEmail = ({
  buyerName = 'Customer',
  buyerEmail,
  orderNumber = 'LXQ-000000',
  carrier = 'TCS',
  trackingNumber = '1234567890',
  trackingUrl = '#',
  estimatedDelivery = '',
  items = [],
}: DispatchedProps) => {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: colors.bg, margin: 0, padding: 0 }}>
        <Container style={{ backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px' }}>
          <Header />
          <Section style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', margin: '0 0 16px' }}>🚚</div>
              <Text style={{ fontFamily: fonts.display, color: colors.amber, fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>
                Your order is on its way!
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0 }}>
                Hi {buyerName}, your order {orderNumber} has been dispatched.
              </Text>
            </div>

            <div style={{ border: `2px dashed ${colors.amber}`, backgroundColor: '#FFF9F0', borderRadius: '8px', padding: '24px', textAlign: 'center', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.muted, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 8px' }}>
                Tracking Details
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '24px', fontWeight: 'bold', margin: '0 0 16px' }}>
                {carrier} - {trackingNumber}
              </Text>
              <Link href={trackingUrl} style={{ color: colors.amber, fontWeight: 'bold', textDecoration: 'none', fontFamily: fonts.body }}>
                Track on {carrier} website →
              </Link>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', fontWeight: 'bold', margin: '0 0 8px' }}>
                Items in this shipment:
              </Text>
              {items.map((item, i) => (
                <Text key={i} style={{ fontFamily: fonts.body, color: colors.muted, fontSize: '14px', margin: '0 0 4px' }}>
                  • {item.quantity}x {item.title}
                </Text>
              ))}
            </div>

            <div style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}`, borderRadius: '8px', padding: '24px', marginBottom: '32px', textAlign: 'center' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0, fontWeight: 'bold' }}>
                Estimated Delivery: {estimatedDelivery}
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
              TRACK YOUR ORDER →
            </Button>

            <Footer email={buyerEmail} />
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default DispatchedEmail
