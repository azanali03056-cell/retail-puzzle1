import * as React from 'react'
import { Html, Head, Body, Container, Section, Text, Button } from '@react-email/components'
import { Header, Footer, colors, fonts } from './components'

export interface WelcomeProps {
  buyerName: string
  buyerEmail?: string
  shopUrl: string
}

export const BuyerWelcomeEmail = ({
  buyerName = 'Customer',
  buyerEmail,
  shopUrl = '#',
}: WelcomeProps) => {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: colors.bg, margin: 0, padding: 0 }}>
        <Container style={{ backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px' }}>
          <Header />
          <Section style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.display, color: colors.amber, fontSize: '28px', fontWeight: 'bold', margin: '0 0 16px' }}>
                Welcome to Retail Puzzle, {buyerName}!
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0, lineHeight: '1.5' }}>
                Discover premium products from verified sellers across Pakistan. We are thrilled to have you join our exclusive marketplace.
              </Text>
            </div>

            <div style={{ marginBottom: '40px' }}>
              <table width="100%" cellPadding="0" cellSpacing="0" border={0}>
                <tr>
                  <td align="center" width="33%" style={{ padding: '0 8px' }}>
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>🛡️</div>
                    <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '14px', fontWeight: 'bold', margin: 0 }}>
                      Verified Sellers
                    </Text>
                  </td>
                  <td align="center" width="33%" style={{ padding: '0 8px' }}>
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>💳</div>
                    <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '14px', fontWeight: 'bold', margin: 0 }}>
                      Secure Payments
                    </Text>
                  </td>
                  <td align="center" width="33%" style={{ padding: '0 8px' }}>
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔄</div>
                    <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '14px', fontWeight: 'bold', margin: 0 }}>
                      Easy Returns
                    </Text>
                  </td>
                </tr>
              </table>
            </div>

            <Button
              href={shopUrl}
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
              START SHOPPING →
            </Button>

            <Footer email={buyerEmail} />
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default BuyerWelcomeEmail
