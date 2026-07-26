import * as React from 'react'
import { Html, Head, Body, Container, Section, Text, Button } from '@react-email/components'
import { Header, Footer, colors, fonts } from './components'

export interface SellerWelcomeProps {
  sellerName: string
  sellerEmail?: string
  storeName: string
  dashboardUrl: string
  addProductUrl: string
}

export const SellerWelcomeEmail = ({
  sellerName = 'Partner',
  sellerEmail,
  storeName = 'Your Store',
  dashboardUrl = '#',
  addProductUrl = '#',
}: SellerWelcomeProps) => {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: colors.bg, margin: 0, padding: 0 }}>
        <Container style={{ backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px' }}>
          <Header />
          <Section style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', margin: '0 0 16px' }}>🎉</div>
              <Text style={{ fontFamily: fonts.display, color: colors.amber, fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>
                Your store is live!
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0, lineHeight: '1.5' }}>
                Congratulations {sellerName}!<br/>
                {storeName} is now live on Retail Puzzle.
              </Text>
            </div>

            <div style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}`, borderRadius: '8px', padding: '24px', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', fontWeight: 'bold', margin: '0 0 16px' }}>
                Getting started checklist:
              </Text>
              <table width="100%" cellPadding="0" cellSpacing="0" border={0}>
                <tr>
                  <td width="30" valign="top">
                    <div style={{ color: colors.amber, fontSize: '20px', lineHeight: '24px' }}>□</div>
                  </td>
                  <td valign="top">
                    <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: '0 0 12px', lineHeight: '24px' }}>
                      Add your first product
                    </Text>
                  </td>
                </tr>
                <tr>
                  <td width="30" valign="top">
                    <div style={{ color: colors.amber, fontSize: '20px', lineHeight: '24px' }}>□</div>
                  </td>
                  <td valign="top">
                    <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: '0 0 12px', lineHeight: '24px' }}>
                      Set up your payment account
                    </Text>
                  </td>
                </tr>
                <tr>
                  <td width="30" valign="top">
                    <div style={{ color: colors.amber, fontSize: '20px', lineHeight: '24px' }}>□</div>
                  </td>
                  <td valign="top">
                    <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: '0', lineHeight: '24px' }}>
                      Share your store link
                    </Text>
                  </td>
                </tr>
              </table>
            </div>

            <div style={{ backgroundColor: '#FDF8F8', border: `1px solid ${colors.danger}`, borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '14px', margin: 0, lineHeight: '1.5' }}>
                Retail Puzzle charges <strong>5% commission</strong> on completed sales only. No upfront costs, no monthly fees.
              </Text>
            </div>

            <table width="100%" cellPadding="0" cellSpacing="0" border={0}>
              <tr>
                <td align="center" style={{ paddingRight: '8px', width: '50%' }}>
                  <Button
                    href={addProductUrl}
                    style={{
                      backgroundColor: colors.amber,
                      color: '#ffffff',
                      fontFamily: fonts.display,
                      fontSize: '14px',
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
                    ADD FIRST PRODUCT →
                  </Button>
                </td>
                <td align="center" style={{ paddingLeft: '8px', width: '50%' }}>
                  <Button
                    href={dashboardUrl}
                    style={{
                      backgroundColor: 'transparent',
                      color: colors.amber,
                      border: `2px solid ${colors.amber}`,
                      fontFamily: fonts.display,
                      fontSize: '14px',
                      fontWeight: 'bold',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      textAlign: 'center',
                      display: 'block',
                      width: '100%',
                      padding: '14px 0',
                      borderRadius: '8px',
                    }}
                  >
                    VIEW DASHBOARD →
                  </Button>
                </td>
              </tr>
            </table>

            <Footer email={sellerEmail} />
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default SellerWelcomeEmail
