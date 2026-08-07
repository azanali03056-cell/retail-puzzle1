import * as React from 'react'
import { Html, Head, Body, Container, Section, Text, Button, Link } from '@react-email/components'
import { Header, Footer, colors, fonts } from './components'

export interface DeliveredProps {
  buyerName: string
  buyerEmail?: string
  orderNumber: string
  items: Array<{ title: string; productSlug: string }>
  reviewUrl: string
  returnUrl: string
}

export const DeliveredEmail = ({
  buyerName = 'Customer',
  buyerEmail,
  orderNumber = 'LXQ-000000',
  items = [],
  reviewUrl = '#',
  returnUrl = '#',
}: DeliveredProps) => {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: colors.bg, margin: 0, padding: 0 }}>
        <Container style={{ backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px' }}>
          <Header />
          <Section style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', margin: '0 0 16px' }}>📦</div>
              <Text style={{ fontFamily: fonts.display, color: colors.success, fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>
                Delivered!
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0 }}>
                Hi {buyerName}, your order {orderNumber} has been delivered. We hope you love it!
              </Text>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', fontWeight: 'bold', margin: '0 0 16px' }}>
                Items in this order:
              </Text>
              {items.map((item, i) => (
                <div key={i} style={{ padding: '16px', border: `1px solid ${colors.border}`, borderRadius: '8px', marginBottom: '8px' }}>
                  <table width="100%" cellPadding="0" cellSpacing="0" border={0}>
                    <tr>
                      <td align="left">
                        <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '14px', margin: 0, fontWeight: 'bold' }}>
                          {item.title}
                        </Text>
                      </td>
                      <td align="right">
                        <Link href={`${reviewUrl}?product=${item.productSlug}`} style={{ color: colors.amber, fontSize: '14px', fontWeight: 'bold', textDecoration: 'none', fontFamily: fonts.body }}>
                          Leave a Review →
                        </Link>
                      </td>
                    </tr>
                  </table>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: '#FDF8F8', border: `1px solid ${colors.danger}`, borderRadius: '8px', padding: '24px', textAlign: 'center', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '14px', margin: '0 0 16px', lineHeight: '1.5' }}>
                <strong>Not happy?</strong> You have 7 days from today to request a return.
              </Text>
              <Button
                href={returnUrl}
                style={{
                  backgroundColor: 'transparent',
                  color: colors.danger,
                  border: `2px solid ${colors.danger}`,
                  fontFamily: fonts.body,
                  fontSize: '14px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  textAlign: 'center',
                  display: 'inline-block',
                  padding: '8px 24px',
                  borderRadius: '4px',
                }}
              >
                Request Return →
              </Button>
            </div>

            <Footer email={buyerEmail} />
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default DeliveredEmail
