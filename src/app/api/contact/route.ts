import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Tous les champs sont requis.' }, { status: 400 })
    }

    // Log to console (works on Vercel logs)
    console.log('📬 Nouveau message de contact:', { name, email, subject, message: message.slice(0, 100) })

    // In production, you would use nodemailer or a service like Resend/SendGrid
    // Example with Resend (add RESEND_API_KEY to your environment variables):
    /*
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: process.env.CONTACT_EMAIL || 'celestin.soumaoro@email.com',
        subject: `[Portfolio] ${subject}`,
        html: `
          <h2>Nouveau message de ${name}</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Sujet:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      })
    })
    if (!res.ok) throw new Error('Failed to send email')
    */

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 })
  }
}
