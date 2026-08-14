import { Resend } from 'resend'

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
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.warn('RESEND_API_KEY not set. Email not sent.')
      return { success: false, error: 'Email service not configured' }
    }

    const resend = new Resend(apiKey)

    // Default to onboarding@resend.dev in dev if using unverified domains,
    // or standard Luxiq sender in prod.
    const from = process.env.NODE_ENV === 'production'
      ? 'Luxiq <noreply@luxiq.com>'
      : 'Luxiq <onboarding@resend.dev>'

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

