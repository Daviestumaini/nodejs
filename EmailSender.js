// First run: npm install nodemailer
//
// If using Gmail, you cannot use your normal account password.
// You must:
//   1. Enable 2-Step Verification on your Google account.
//   2. Create an "App Password" at https://myaccount.google.com/apppasswords
//   3. Use that App Password below instead of your real password.

const nodemailer = require('nodemailer');

// Replace these with your own details
const MY_EMAIL = 'test555@gmail.com';
const MY_APP_PASSWORD = '889*66664';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: MY_EMAIL,
    pass: MY_APP_PASSWORD,
  },
});

const mailOptions = {
  from: MY_EMAIL,
  to: MY_EMAIL, // sending an email to yourself
  subject: 'Test Email from Node.js',
  text: 'Hello! This is a test email sent using Nodemailer.',
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Error sending email:', error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});