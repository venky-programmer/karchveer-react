import nodemailer from "nodemailer";

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

let transporter = null;

const initTransporter = async () => {
  if (transporter) return transporter;

  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  } else {
    // Development / fallback transporter with ethereal or console fallback
    try {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
        ...(process.env.NODE_ENV !== "production" && {
          tls: { rejectUnauthorized: false },
        }),
      });
      console.log("📧 Using Ethereal test email account:", testAccount.user);
    } catch {
      transporter = null;
    }
  }

  return transporter;
};

const logSimulatedEmail = ({ to, subject, text, html }) => {
  console.log("✉️ [EMAIL NOTIFICATION LOG] (Simulated):");
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`Content:\n${text || html}`);
  return { success: true, simulated: true };
};

export const sendEmail = async ({ to, subject, html, text }) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM || '"Karchveer" <no-reply@karchveer.com>',
    to,
    subject,
    text,
    html,
  };

  try {
    const mailer = await initTransporter();

    if (mailer) {
      const info = await mailer.sendMail(mailOptions);
      console.log(`✉️ Email sent to ${to}: ${info.messageId}`);
      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        console.log(`🔗 Email Preview URL: ${previewUrl}`);
      }
      return { success: true, previewUrl, messageId: info.messageId };
    }

    return logSimulatedEmail(mailOptions);
  } catch (error) {
    // In development without real SMTP credentials, fall back cleanly to simulated console logging
    if (!process.env.EMAIL_USER && process.env.NODE_ENV !== "production") {
      console.warn(`⚠️ Ethereal email unavailable (${error.message}); falling back to console log.`);
      return logSimulatedEmail(mailOptions);
    }
    console.error("❌ Failed to send email:", error.message);
    // Don't throw - log so registration/reset doesn't fail fatally if mail provider is unavailable
    return { success: false, error: error.message };
  }
};

export const sendWelcomeEmail = async (user) => {
  const safeName = escapeHtml(user.name);
  const safeEmail = escapeHtml(user.email);
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
      <h2 style="color: #2563eb; margin-top: 0;">Welcome to Karchveer, ${safeName}! 🚀</h2>
      <p style="color: #4b5563; font-size: 15px; line-height: 1.6;">
        Your personal finance tracker account has been created successfully. You can now track your daily income & expenses, set monthly category budgets, save towards financial goals, and view rich analytics.
      </p>
      <div style="margin: 24px 0; padding: 16px; background-color: #f8fafc; border-radius: 8px; border-left: 4px solid #2563eb;">
        <p style="margin: 0; font-weight: bold; color: #1e293b;">Account Email: ${safeEmail}</p>
      </div>
      <p style="color: #64748b; font-size: 13px;">If you did not sign up for this account, please ignore this email.</p>
    </div>
  `;
  return sendEmail({
    to: user.email,
    subject: "Welcome to Karchveer! 🎉",
    html,
    text: `Welcome to Karchveer, ${user.name}! Your account has been created successfully.`,
  });
};

export const sendPasswordResetEmail = async (user, resetUrl, token) => {
  const safeName = escapeHtml(user.name);
  const safeUrl = escapeHtml(resetUrl);
  const safeToken = escapeHtml(token);
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
      <h2 style="color: #2563eb; margin-top: 0;">Karchveer • Password Reset Request 🔑</h2>
      <p style="color: #4b5563; font-size: 15px; line-height: 1.6;">
        Hello <strong>${safeName}</strong>, we received a request to reset your password. Click the button below to choose a new password:
      </p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${safeUrl}" style="background-color: #2563eb; color: #ffffff; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
          Reset My Password
        </a>
      </div>
      <p style="color: #4b5563; font-size: 13px;">Or copy and paste this link into your browser:</p>
      <p style="color: #2563eb; font-size: 13px; word-break: break-all;"><a href="${safeUrl}">${safeUrl}</a></p>
      <p style="color: #64748b; font-size: 12px; margin-top: 24px;">
        Reset Token: <code>${safeToken}</code><br/>
        This link is valid for 30 minutes. If you did not request a password reset, no action is needed.
      </p>
    </div>
  `;
  return sendEmail({
    to: user.email,
    subject: "Karchveer • Password Reset Request",
    html,
    text: `Reset your password at: ${resetUrl}\nYour reset token is: ${token}`,
  });
};

export const sendBudgetAlertEmail = async (user, alertDetails) => {
  const safeName = escapeHtml(user.name);
  const safeMessage = escapeHtml(alertDetails.message);
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #fee2e2; border-radius: 12px; background: #ffffff;">
      <h2 style="color: #dc2626; margin-top: 0;">⚠️ Budget Threshold Alert</h2>
      <p style="color: #4b5563; font-size: 15px; line-height: 1.6;">
        Hello ${safeName}, you have exceeded or are approaching your budget limit:
      </p>
      <div style="margin: 20px 0; padding: 16px; background-color: #fef2f2; border-radius: 8px; border-left: 4px solid #dc2626;">
        <p style="margin: 0; color: #991b1b; font-weight: bold;">${safeMessage}</p>
      </div>
      <p style="color: #64748b; font-size: 13px;">Check your Budget page in Karchveer to review your spending.</p>
    </div>
  `;
  return sendEmail({
    to: user.email,
    subject: `Karchveer • Budget Alert: ${alertDetails.category || "Monthly Limit"}`,
    html,
    text: `Budget Alert: ${alertDetails.message}`,
  });
};

