import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const ALLOWED_FORMS = [
  'Hero Form',
  'Certification Form',
  'Footer Form',
  'Module Form'
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let { formName, name, email, phone, city, message, product } = body;

    // Sanitize and trim inputs
    formName = formName?.trim();
    name = name?.trim();
    email = email?.trim();
    phone = phone?.trim();
    city = city?.trim();
    message = message?.trim();
    product = product?.trim();

    // 1. Validate formName
    if (!ALLOWED_FORMS.includes(formName)) {
      return NextResponse.json({ success: false, message: 'Invalid form source.' }, { status: 400 });
    }

    // 2. Validate Name
    if (!name || !/^[A-Za-z ]{2,60}$/.test(name)) {
      return NextResponse.json({ success: false, message: 'Invalid name. Must be 2-60 letters and spaces only.' }, { status: 400 });
    }

    // 3. Validate Email
    if (!email || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
      return NextResponse.json({ success: false, message: 'Invalid email address.' }, { status: 400 });
    }

    // 4. Validate Phone
    // Normalize phone by removing '+91' or spaces if they slip through
    if (phone.startsWith('+91')) {
      phone = phone.slice(3).trim();
    }
    if (!phone || !/^[6-9][0-9]{9}$/.test(phone)) {
      return NextResponse.json({ success: false, message: 'Invalid Indian phone number.' }, { status: 400 });
    }

    // 5. Validate Message
    if (!message || !/^(?=.*\S)[\s\S]{10,1000}$/.test(message)) {
      return NextResponse.json({ success: false, message: 'Message must be between 10 and 1000 characters.' }, { status: 400 });
    }

    // Escape HTML for safety before injection
    const escapeHtml = (unsafe: string) => {
      return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeMessage = escapeHtml(message);
    const safeCity = city ? escapeHtml(city) : undefined;
    const safeProduct = product ? escapeHtml(product) : undefined;

    // Configure Nodemailer Transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // false for TLS 587
      auth: {
        user: process.env.SMTP_USER || 'shivbalajisurgical@gmail.com',
        pass: process.env.SMTP_PASS || 'gzxniepelnmsrydz',
      },
    });

    // Build the email HTML
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
        <h2 style="color: #FF5722; border-bottom: 2px solid #eee; padding-bottom: 10px;">New Website Enquiry</h2>
        <h3 style="color: #333;">Shiv Balaji Surgical</h3>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold; width: 30%; color: #555;">Form Name:</td>
            <td style="padding: 10px 0; color: #111;">${formName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold; color: #555;">Name:</td>
            <td style="padding: 10px 0; color: #111;">${safeName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold; color: #555;">Email:</td>
            <td style="padding: 10px 0; color: #111;">${safeEmail}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold; color: #555;">Phone:</td>
            <td style="padding: 10px 0; color: #111;">${safePhone}</td>
          </tr>
          ${safeCity ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold; color: #555;">City:</td>
            <td style="padding: 10px 0; color: #111;">${safeCity}</td>
          </tr>` : ''}
          ${safeProduct ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold; color: #555;">Product/Service:</td>
            <td style="padding: 10px 0; color: #111;">${safeProduct}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #555; vertical-align: top;">Message:</td>
            <td style="padding: 10px 0; color: #111; white-space: pre-wrap;">${safeMessage}</td>
          </tr>
        </table>
        
        <div style="margin-top: 30px; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 10px;">
          <p>Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
          <p>Page: Shiv Balaji Surgical Landing Page</p>
        </div>
      </div>
    `;

    // Send Mail asynchronously without awaiting, so the frontend gets an instant response
    transporter.sendMail({
      from: `"shivbalajisurgical.co.in" <${process.env.SMTP_USER || 'shivbalajisurgical@gmail.com'}>`,
      to: process.env.EMAIL_TO || 'shivbalajisurgical@gmail.com',
      bcc: process.env.EMAIL_BCC || 'brandbanalo16@gmail.com',
      replyTo: safeEmail,
      subject: `🔔 New Enquiry Received From Shiv Balaji Surgical Landing Page – ${formName}`,
      html: emailHtml,
    }).catch(error => console.error('Background Email Sending Error:', error));

    return NextResponse.json({ success: true, message: 'Thank you! Your enquiry has been submitted successfully.' });

  } catch (error) {
    console.error('Enquiry Submission Error:', error);
    return NextResponse.json({ success: false, message: 'Unable to submit your enquiry. Please try again.' }, { status: 500 });
  }
}
