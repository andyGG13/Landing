import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Send email to your inbox
    await resend.emails.send({
      from: 'noreply@resend.dev',
      to: 'daniel.koch018@gmail.com',
      replyTo: email,
      subject: `Neue Demo-Anfrage von ${name}`,
      html: `
        <h2>Neue Demo-Anfrage</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone || 'Nicht angegeben'}</p>
        <hr />
        <h3>Nachricht:</h3>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    })

    // Send confirmation email to the user
    await resend.emails.send({
      from: 'noreply@resend.dev',
      to: email,
      subject: 'Danke für deine Anfrage',
      html: `
        <h2>Hallo ${name},</h2>
        <p>danke für deine Anfrage! Ich kümmere mich darum und melde mich in Kürze bei dir.</p>
        <p>Liebe Grüße<br>Daniel</p>
      `,
    })

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
