const nodemailer = require('nodemailer');

// Create transporter only if email credentials exist
let transporter = null;
try {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    console.log('✅ Email service configured');
  } else {
    console.log('⚠️ Email credentials not found. Using console logging only.');
  }
} catch (error) {
  console.log('⚠️ Email service not configured:', error.message);
}

const sendEmailVerification = async (email, token) => {
  try {
    const verificationUrl = `${process.env.FRONTEND_URL || 'http://localhost:8081'}/verify-email?token=${token}`;
    
    console.log(`📧 Email verification for: ${email}`);
    console.log(`🔗 Verification link: ${verificationUrl}`);
    
    // If transporter is configured, send actual email
    if (transporter) {
      const mailOptions = {
        from: '"EvoSphere" <noreply@evosphere.com>',
        to: email,
        subject: 'Verify Your Email - EvoSphere',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #8A3FFC; margin-bottom: 20px;">Welcome to EvoSphere! 🚀</h1>
            <p style="font-size: 16px; line-height: 1.5; color: #333;">Please verify your email address to get started with personalized opportunity recommendations.</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" style="display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #8A3FFC, #4A90E2); color: white; text-decoration: none; border-radius: 8px; font-size: 16px; font-weight: 500;">Verify Email</a>
            </div>
            <p style="font-size: 14px; color: #666;">Or copy this link: <br> <span style="color: #8A3FFC;">${verificationUrl}</span></p>
            <p style="font-size: 14px; color: #666; margin-top: 20px;">This link expires in 24 hours.</p>
            <hr style="border: 1px solid #eee; margin: 30px 0;">
            <p style="font-size: 12px; color: #999; text-align: center;">© 2024 EvoSphere. All rights reserved.</p>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log('✅ Verification email sent successfully to:', email);
    } else {
      console.log('📝 Email not sent (transporter not configured). Use this link:', verificationUrl);
    }
    
    return { success: true };
    
  } catch (error) {
    console.error('❌ Error sending verification email:', error.message);
    // Don't throw error - just log it and return success anyway
    // This prevents signup from failing if email doesn't work
    return { success: false, error: error.message };
  }
};

const sendOTP = async (phone, otp) => {
  try {
    console.log(`📱 OTP for ${phone}: ${otp}`);
    
    // Here you would integrate with an SMS service like Twilio, MSG91, etc.
    // For now, just log the OTP
    console.log('📝 SMS service not configured. OTP would be:', otp);
    
    // Example with Twilio (commented out):
    /*
    const twilioClient = require('twilio')(accountSid, authToken);
    await twilioClient.messages.create({
      body: `Your EvoSphere verification code is: ${otp}`,
      from: '+1234567890',
      to: phone
    });
    */
    
    return { success: true };
    
  } catch (error) {
    console.error('❌ Error sending OTP:', error.message);
    return { success: false, error: error.message };
  }
};

// Test function to check email configuration
const testEmailConfig = () => {
  if (transporter) {
    console.log('✅ Email transporter is ready');
    return true;
  } else {
    console.log('⚠️ Email transporter not configured. Add EMAIL_USER and EMAIL_PASS to .env file to enable emails.');
    return false;
  }
};

module.exports = { 
  sendEmailVerification, 
  sendOTP,
  testEmailConfig 
};