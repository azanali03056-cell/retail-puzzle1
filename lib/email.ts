import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export interface EmailResult {
  success: boolean
  messageId?: string
  error?: string
}

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string
  subject: string
  html: string
}): Promise<EmailResult> {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY not set')
      return { success: false, error: 'Email service not configured' }
    }

    // Default to onboarding@resend.dev in dev if using unverified domains,
    // or standard Retail Puzzle sender in prod.
    const from = process.env.NODE_ENV === 'production'
      ? 'Retail Puzzle <noreply@retailpuzzle.pk>'
      : 'Retail Puzzle <onboarding@resend.dev>'

    const { data, error } = await resend.emails.send({
      from,
      to,
      subject,
      html,
    })

    if (error) {
      console.error('Resend error:', error)
      return { success: false, error: error.message }
    }

    return { success: true, messageId: data?.id }
  } catch (err: unknown) {
    console.error('Email send failed:', err)
    return { success: false, error: err instanceof Error ? err.message : 'Failed to send email' }
  }
}
