export default function Home() {
  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#F8F4EE',
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Georgia, serif',
      }}
    >
      <h1
        style={{
          fontSize: '3rem',
          color: '#0D0B08',
          marginBottom: '0.5rem',
          letterSpacing: '-0.02em',
        }}
      >
        Retail Puzzle
      </h1>

      <p
        style={{
          fontSize: '1rem',
          color: '#C8963A',
          marginBottom: '0.5rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase' as const,
          fontFamily: 'sans-serif',
          fontWeight: '600',
        }}
      >
        Pakistan Premium Marketplace
      </p>

      <p
        style={{
          fontSize: '1.1rem',
          color: '#6B5E4E',
          marginBottom: '2.5rem',
          maxWidth: '480px',
          textAlign: 'center' as const,
          lineHeight: '1.7',
        }}
      >
        Discover premium products from verified sellers.
        Fashion, Electronics, Beauty, Home and Jewelry.
      </p>

      <div style={{ display: 'flex', gap: '1rem' }}>

        href="/auth/sign-up"
        style={{
          backgroundColor: '#C8963A',
          color: '#0D0B08',
          padding: '14px 36px',
          borderRadius: '4px',
          textDecoration: 'none',
          fontWeight: '700',
          fontSize: '0.8rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase' as const,
          fontFamily: 'sans-serif',
        }}
        >
        Start Selling
      </a>


      href="/auth/sign-in"
      style={{
        border: '1.5px solid #0D0B08',
        color: '#0D0B08',
        padding: '14px 36px',
        borderRadius: '4px',
        textDecoration: 'none',
        fontWeight: '700',
        fontSize: '0.8rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase' as const,
        fontFamily: 'sans-serif',
      }}
        >
      Sign In
    </a>
      </div >
    </main >
  )
}