import { NextResponse } from 'next/server'

type ContactBody = {
  name?: string
  email?: string
  message?: string
  website?: string
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody
    const name = body.name?.trim() ?? ''
    const email = body.email?.trim() ?? ''
    const message = body.message?.trim() ?? ''

    // Honeypot field for bots
    if (body.website) {
      return NextResponse.json({ ok: true }, { status: 200 })
    }

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const serviceId = process.env.EMAILJS_SERVICE_ID
    const templateId = process.env.EMAILJS_TEMPLATE_ID
    const publicKey = process.env.EMAILJS_PUBLIC_KEY
    const privateKey = process.env.EMAILJS_PRIVATE_KEY
    const recipientEmail = process.env.CONTACT_TO_EMAIL

    if (!serviceId || !templateId || !publicKey || !recipientEmail) {
      return NextResponse.json({ error: 'Contact service not configured' }, { status: 500 })
    }

    if (!privateKey) {
      return NextResponse.json(
        {
          error: 'EmailJS strict mode requires a private key. Add EMAILJS_PRIVATE_KEY to server env.',
        },
        { status: 500 }
      )
    }

    const emailJsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,
        template_params: {
          // Keep backward-compatible keys while forcing recipient values.
          name,
          message,
          email: recipientEmail,
          to_email: recipientEmail,
          from_email: email,
          visitor_name: name,
          visitor_email: email,
          visitor_message: message,
          reply_to: email,
        },
      }),
    })

    if (!emailJsResponse.ok) {
      const providerMessage = await emailJsResponse.text()
      return NextResponse.json(
        {
          error: 'Email provider rejected the request',
          details: providerMessage.slice(0, 300),
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
