const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  auth: {
    user: process.env.GOOGLE_ACCOUNT_USER,
    pass: process.env.GOOGLE_ACCOUNT_PASS,
  },
});

module.exports = transporter;
