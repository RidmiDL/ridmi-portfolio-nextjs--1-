// This route sends the contact form to your email using Resend (https://resend.com).
// Setup (free tier is enough for a portfolio):
//   1. Create a Resend account and get an API key.
//   2. Add to a local .env.local file (and your Vercel project settings):
//        RESEND_API_KEY=your_key_here
//        CONTACT_TO_EMAIL=your_real_email@example.com
//   3. Resend's free tier requires sending "from" a domain you've verified,
//      OR you can use their shared "onboarding@resend.dev" sender for testing.

export async function POST(request) {
  try {
    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return Response.json({ error: 'Missing fields' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL

    if (!apiKey || !toEmail) {
      console.warn('Contact form submission received but email is not configured:', {
        name,
        email,
        message,
      })
      return Response.json(
        { error: 'Email sending is not configured yet.' },
        { status: 500 }
      )
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: toEmail,
        reply_to: email,
        subject: `New portfolio message from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    })

    if (!res.ok) {
      const err = await res.text()
      console.error('Resend error:', err)
      return Response.json({ error: 'Failed to send email' }, { status: 502 })
    }

    return Response.json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return Response.json({ error: 'Unexpected error' }, { status: 500 })
  }
}
