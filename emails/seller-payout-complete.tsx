import * as React from 'react'
import { Html, Head, Body, Container, Section, Text, Button } from '@react-email/components'
import { Header, Footer, colors, fonts } from './components'

export interface PayoutProps {
  sellerName: string
  sellerEmail?: string
  storeName: string
  amount: number
  method: string
  accountNumber: string
  reference: string
  nextPayoutDate: string
  dashboardUrl?: string
}

export const PayoutCompleteEmail = ({
  sellerName = 'Partner',
  sellerEmail,
  storeName = 'Store',
  amount = 0,
  method = 'Bank Transfer',
  accountNumber = '****0000',
  reference = 'REF-000',
  nextPayoutDate = '',
  dashboardUrl = '#',
}: PayoutProps) => {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: colors.bg, margin: 0, padding: 0 }}>
        <Container style={{ backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px' }}>
          <Header />
          <Section style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', margin: '0 0 16px' }}>💰</div>
              <Text style={{ fontFamily: fonts.display, color: colors.success, fontSize: '32px', fontWeight: 'bold', margin: '0 0 8px' }}>
                Payout Processed!
              </Text>
              <Text style={{ fontFamily: fonts.body, color: colors.text, fontSize: '16px', margin: 0 }}>
                Hi {sellerName}, a payout for {storeName} has been processed successfully.
              </Text>
            </div>

            <div style={{ backgroundColor: '#FFF9F0', border: `1px solid ${colors.amber}`, borderRadius: '8px', padding: '32px 16px', textAlign: 'center', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.display, color: colors.amber, fontSize: '40px', fontWeight: 'bold', margin: 0 }}>
                PKR {amount.toLocaleString()}
              </Text>
            </div>

            <table width="100%" style={{ fontFamily: fonts.body, borderCollapse: 'collapse', marginBottom: '32px' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.muted }}>Method</td>
                  <td align="right" style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text, fontWeight: 'bold' }}>{method}</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.muted }}>Account</td>
                  <td align="right" style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text, fontWeight: 'bold' }}>{accountNumber}</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.muted }}>Reference</td>
                  <td align="right" style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text, fontWeight: 'bold' }}>{reference}</td>
                </tr>
                <tr>
                  <td style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.muted }}>Date</td>
                  <td align="right" style={{ padding: '12px 0', borderBottom: `1px solid ${colors.border}`, color: colors.text, fontWeight: 'bold' }}>{new Date().toLocaleDateString('en-PK')}</td>
                </tr>
              </tbody>
            </table>

            <div style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}`, borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '32px' }}>
              <Text style={{ fontFamily: fonts.body, color: colors.muted, fontSize: '14px', margin: 0, lineHeight: '1.5' }}>
                Your next payout will be available after PKR 1,000 in new earnings.<br/>
                Estimated next payout window starts: {nextPayoutDate}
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
              VIEW EARNINGS DASHBOARD →
            </Button>

            <Footer email={sellerEmail} />
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default PayoutCompleteEmail
