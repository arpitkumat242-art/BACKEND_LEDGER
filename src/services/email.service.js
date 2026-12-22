require('dotenv').config();
const nodemailer = require('nodemailer');


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
  logger: false,
  debug: false
});
// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"backend_ledger" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
    const subject = 'Welcome to Backend Ledger!!';

    const text = `Hello ${name},

Thank you for registering at Backend Ledger. We`;

    const html = `<p>Hello ${name},</p>
    <p>Thank you for registering at Backend Ledger`;

    await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
    const subject = "Transaction Successful!";

    const text = `Hello ${name},

Your transaction of ${amount} to account ${toAccount} was successful.

Thank you for using Backend Ledger!`;

    const html = `
        <p>Hello ${name},</p>
        <p>Your transaction of <strong>${amount}</strong> 
        to account <strong>${toAccount}</strong> was successful.</p>
        <p>Thank you for using Backend Ledger!</p>
    `;

    await sendEmail(userEmail, subject, text, html);
}



async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
    const subject = "Transaction Failed!";

    const text = `Hello ${name},

Unfortunately, your transaction of ${amount} to account ${toAccount} has failed.

Please check your account balance and transaction details before trying again.

Thank you for using Backend Ledger!`;

    const html = `
        <p>Hello ${name},</p>
        <p>Unfortunately, your transaction of <strong>${amount}</strong>
        to account <strong>${toAccount}</strong> has failed.</p>
        <p>Please check your account balance and transaction details before trying again.</p>
        <p>Thank you for using Backend Ledger!</p>
    `;

    await sendEmail(userEmail, subject, text, html);
}


module.exports = {
    sendRegistrationEmail
};

