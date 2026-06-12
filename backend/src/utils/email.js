const nodemailer = require('nodemailer');
const logger = require('./logger');

const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_PORT === '465',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
};

const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'RwandaLearn Hub <noreply@rwandalearn.rw>',
      to,
      subject,
      html,
      text,
    });
    logger.info(`Email sent to ${to}: ${info.messageId}`);
    return info;
  } catch (err) {
    logger.error('Email send error:', err);
    throw err;
  }
};

const emailTemplates = {
  verifyEmail: (name, code) => ({
    subject: 'Verify Your Email — RwandaLearn Hub',
    html: `
      <div style="font-family:Poppins,sans-serif;max-width:600px;margin:0 auto;background:#f5f7fa;padding:32px;border-radius:16px;">
        <div style="background:linear-gradient(135deg,#0F4C81,#1E88E5);padding:24px;border-radius:12px;text-align:center;margin-bottom:24px;">
          <h1 style="color:#FFC107;margin:0;font-size:24px;">RwandaLearn Hub</h1>
          <p style="color:rgba(255,255,255,0.8);margin:4px 0 0;">E-Learning Platform 🇷🇼</p>
        </div>
        <h2 style="color:#0F4C81;">Hello, ${name}! 👋</h2>
        <p style="color:#555;">Your verification code is:</p>
        <div style="background:#0F4C81;color:#FFC107;font-size:36px;font-weight:900;text-align:center;padding:20px;border-radius:12px;letter-spacing:12px;margin:20px 0;">${code}</div>
        <p style="color:#777;font-size:14px;">This code expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
        <hr style="border:none;border-top:1px solid #eee;margin:24px 0;">
        <p style="color:#999;font-size:12px;text-align:center;">© 2024 RwandaLearn Hub. All rights reserved.</p>
      </div>
    `,
  }),

  resetPassword: (name, code) => ({
    subject: 'Password Reset — RwandaLearn Hub',
    html: `
      <div style="font-family:Poppins,sans-serif;max-width:600px;margin:0 auto;background:#f5f7fa;padding:32px;border-radius:16px;">
        <div style="background:linear-gradient(135deg,#0F4C81,#1E88E5);padding:24px;border-radius:12px;text-align:center;margin-bottom:24px;">
          <h1 style="color:#FFC107;margin:0;">RwandaLearn Hub</h1>
        </div>
        <h2 style="color:#0F4C81;">Password Reset Request</h2>
        <p style="color:#555;">Hi ${name}, use the code below to reset your password:</p>
        <div style="background:#EF5350;color:#fff;font-size:36px;font-weight:900;text-align:center;padding:20px;border-radius:12px;letter-spacing:12px;margin:20px 0;">${code}</div>
        <p style="color:#777;font-size:14px;">Expires in <strong>15 minutes</strong>. If you didn't request this, ignore this email.</p>
      </div>
    `,
  }),

  welcomeEmail: (name, role) => ({
    subject: 'Welcome to RwandaLearn Hub! 🎓',
    html: `
      <div style="font-family:Poppins,sans-serif;max-width:600px;margin:0 auto;background:#f5f7fa;padding:32px;border-radius:16px;">
        <div style="background:linear-gradient(135deg,#0F4C81,#1E88E5);padding:24px;border-radius:12px;text-align:center;margin-bottom:24px;">
          <h1 style="color:#FFC107;margin:0;">RwandaLearn Hub 🇷🇼</h1>
        </div>
        <h2 style="color:#0F4C81;">Welcome, ${name}! 🎉</h2>
        <p style="color:#555;">Your <strong>${role}</strong> account has been successfully created.</p>
        <p style="color:#555;">You can now log in and start using the platform.</p>
        <a href="${process.env.CLIENT_URL}/login" style="display:inline-block;background:#0F4C81;color:#fff;padding:12px 32px;border-radius:10px;text-decoration:none;font-weight:700;margin-top:16px;">Login to Dashboard</a>
        <p style="color:#777;font-size:13px;margin-top:24px;">USSD: Dial <strong>*134#</strong> for mobile access.</p>
      </div>
    `,
  }),

  examResult: (name, subject, score, grade) => ({
    subject: `Your ${subject} Exam Result — RwandaLearn Hub`,
    html: `
      <div style="font-family:Poppins,sans-serif;max-width:600px;margin:0 auto;background:#f5f7fa;padding:32px;border-radius:16px;">
        <div style="background:linear-gradient(135deg,#0F4C81,#1E88E5);padding:24px;border-radius:12px;text-align:center;margin-bottom:24px;">
          <h1 style="color:#FFC107;margin:0;">RwandaLearn Hub</h1>
        </div>
        <h2 style="color:#0F4C81;">Exam Result — ${subject}</h2>
        <p>Hi ${name}, your results are ready:</p>
        <div style="background:#fff;border-radius:12px;padding:20px;text-align:center;border:2px solid #0F4C81;">
          <p style="font-size:48px;font-weight:900;color:#0F4C81;margin:0;">${score}%</p>
          <p style="font-size:24px;font-weight:700;color:#FFC107;margin:8px 0;">${grade}</p>
        </div>
        <a href="${process.env.CLIENT_URL}/student-dashboard" style="display:inline-block;background:#0F4C81;color:#fff;padding:12px 32px;border-radius:10px;text-decoration:none;font-weight:700;margin-top:20px;">View Full Results</a>
      </div>
    `,
  }),
};

module.exports = { sendEmail, emailTemplates };
