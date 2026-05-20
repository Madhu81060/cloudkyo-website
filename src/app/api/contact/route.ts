import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, service, budget, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // 1. Save to Supabase
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )
      await supabase.from('contact_submissions').insert([{
        name, email, company: company||null, service: service||null,
        budget: budget||null, message, created_at: new Date().toISOString()
      }])
    } catch (dbErr) {
      console.error('Supabase save error:', dbErr)
      // continue even if DB fails
    }

    // 2. Send email via SMTP (nodemailer)
    if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: false,
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
        tls: { rejectUnauthorized: false }
      })

      // Email to Cloudkyo team
      await transporter.sendMail({
        from: `"Cloudkyo Website" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO || 'info@cloudkyo.com',
        replyTo: email,
        subject: `New Enquiry from ${name} — Cloudkyo Website`,
        html: `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
  <div style="background:linear-gradient(135deg,#0a2463,#1565c0);padding:28px 32px;">
    <h2 style="color:#fff;margin:0;font-size:20px;">📬 New Contact Form Submission</h2>
    <p style="color:rgba(147,197,253,0.8);margin:6px 0 0;font-size:13px;">Cloudkyo Solutions Website</p>
  </div>
  <div style="padding:28px 32px;background:#fff;">
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      ${[['Name',name],['Email',email],['Company',company||'—'],['Service',service||'—'],['Budget',budget||'—']].map(([l,v])=>`
      <tr>
        <td style="padding:9px 12px;background:#e3f2fd;color:#1565c0;font-weight:700;width:30%;border-radius:4px;">${l}</td>
        <td style="padding:9px 12px;color:#0a2463;">${v}</td>
      </tr><tr><td colspan="2" style="height:3px;"></td></tr>`).join('')}
    </table>
    <div style="margin-top:16px;padding:14px 16px;background:#f8faff;border-left:4px solid #1565c0;border-radius:4px;">
      <p style="margin:0 0 4px;font-weight:700;color:#1565c0;font-size:13px;">Message:</p>
      <p style="margin:0;color:#334155;font-size:14px;line-height:1.6;">${message.replace(/\n/g,'<br/>')}</p>
    </div>
    <div style="margin-top:20px;text-align:center;">
      <a href="mailto:${email}" style="display:inline-block;padding:11px 24px;background:linear-gradient(135deg,#1565c0,#29b6f6);color:#fff;text-decoration:none;border-radius:50px;font-weight:600;font-size:13px;">Reply to ${name}</a>
    </div>
  </div>
  <div style="padding:12px 32px;background:#f8faff;text-align:center;font-size:11px;color:#94a3b8;border-top:1px solid #e2e8f0;">
    Cloudkyo Solutions Pvt Ltd | info@cloudkyo.com | www.cloudkyo.com | Hyderabad, India
  </div>
</div>`
      })

      // Auto-reply to user
      await transporter.sendMail({
        from: `"Cloudkyo Solutions" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Thank you for contacting Cloudkyo Solutions, ${name}!`,
        html: `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
  <div style="background:linear-gradient(135deg,#0a2463,#1565c0);padding:28px 32px;text-align:center;">
    <h2 style="color:#fff;margin:0;font-size:20px;">Thank You, ${name}! 🙏</h2>
    <p style="color:rgba(147,197,253,0.8);margin:8px 0 0;font-size:13px;">We have received your message</p>
  </div>
  <div style="padding:28px 32px;background:#fff;">
    <p style="color:#334155;line-height:1.7;margin:0 0 14px;font-size:14px;">
      Thank you for reaching out to <strong style="color:#1565c0;">Cloudkyo Solutions Pvt Ltd</strong>.
      We have received your enquiry and our team will get back to you within <strong>24 hours</strong>.
    </p>
    ${service ? `<div style="padding:12px 16px;background:#e3f2fd;border-radius:8px;margin:14px 0;font-size:13px;color:#0a2463;"><strong>Service requested:</strong> ${service}</div>` : ''}
    <p style="color:#334155;line-height:1.7;font-size:14px;">
      In the meantime, visit our <a href="https://www.cloudkyo.com" style="color:#1565c0;">website</a> or connect on <a href="https://linkedin.com/company/cloudkyo-solutions" style="color:#1565c0;">LinkedIn</a>.
    </p>
    <div style="text-align:center;margin-top:20px;">
      <a href="https://www.cloudkyo.com" style="display:inline-block;padding:11px 24px;background:linear-gradient(135deg,#1565c0,#29b6f6);color:#fff;text-decoration:none;border-radius:50px;font-weight:600;font-size:13px;">Visit Our Website</a>
    </div>
  </div>
  <div style="padding:12px 32px;background:#f8faff;text-align:center;font-size:11px;color:#94a3b8;border-top:1px solid #e2e8f0;">
    Cloudkyo Solutions Pvt Ltd | Hyderabad, India | info@cloudkyo.com | www.cloudkyo.com
  </div>
</div>`
      })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
