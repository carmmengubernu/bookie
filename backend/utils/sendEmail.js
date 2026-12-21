const transporter = require('../email');
require('dotenv').config();

const sendEmail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: `${process.env.MAIL_FROM}`,
      to,
      subject,
      html,
    });

    console.log('Email sent:', info.messageId);

    return info;
  } catch (error) {
    console.error('Email sending failed:', error);
    throw error;
  }
};

module.exports = sendEmail;
