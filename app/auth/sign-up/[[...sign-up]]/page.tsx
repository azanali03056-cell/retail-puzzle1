import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
    return (
        <main style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            backgroundColor: '#F8F4EE',
        }}>
            <SignUp />
        </main>
    )
}