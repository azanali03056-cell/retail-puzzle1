import * as React from 'react'

export const colors = {
  brand: '#0D0B08',
  amber: '#C8963A',
  bg: '#F8F4EE',
  surface: '#FDFAF6',
  border: '#DDD4C4',
  text: '#1A1510',
  muted: '#6B5E4E',
  success: '#2D7A4F',
  danger: '#C43B3B',
}

export const fonts = {
  display: 'Georgia, serif',
  body: 'Arial, sans-serif',
}

export const Header = () => (
  <div style={{
    backgroundColor: colors.brand,
    height: '56px',
    width: '100%',
    borderBottom: `4px solid ${colors.amber}`,
    textAlign: 'center',
  }}>
    {/* Using table for vertical centering in email clients */}
    <table width="100%" style={{ height: '56px' }} cellPadding="0" cellSpacing="0" border={0}>
      <tr>
        <td align="center" valign="middle">
          <span style={{ color: '#FFFFFF', fontFamily: fonts.display, fontSize: '22px', fontWeight: 'bold' }}>Retail</span>
          <span style={{ color: colors.amber, fontFamily: fonts.display, fontSize: '22px', fontWeight: 'bold' }}>Puzzle</span>
        </td>
      </tr>
    </table>
  </div>
)

export const Footer = ({ email }: { email?: string }) => (
  <div style={{
    marginTop: '40px',
    paddingTop: '20px',
    borderTop: `1px solid ${colors.border}`,
    textAlign: 'center',
    fontFamily: fonts.body,
  }}>
    <p style={{ margin: '0 0 8px', color: colors.text, fontSize: '14px', fontWeight: 'bold' }}>
      © 2026 Retail Puzzle — Pakistan&apos;s Premium Marketplace
    </p>
    <p style={{ margin: '0 0 16px', color: colors.muted, fontSize: '14px' }}>
      Rawalpindi, Pakistan
    </p>
    {email && (
      <p style={{ margin: '0', color: colors.muted, fontSize: '12px', lineHeight: '1.5' }}>
        This email was sent to {email}.<br/>
        You received this because you have an account on Retail Puzzle.
      </p>
    )}
  </div>
)
