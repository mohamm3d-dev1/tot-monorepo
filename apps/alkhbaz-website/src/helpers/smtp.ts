'use server';
import nodemailer from 'nodemailer';

export interface EmailData {
  firstName?: string;
  lastName?: string;
  email?: string;
  message: string;
  phone: string;
  [key: string]: any;
}

export interface BookingData {
  firstName?: string;
  lastName?: string;
  phone: string;

  [key: string]: any;
}

const smtpServer = process.env.SMTP_SERVER;
const smtpPort = Number(process.env.SMTP_PORT);
const smtpUser = process.env.EMAIL_USER;
const smtpPass = process.env.EMAIL_PASS;
const contactUsTo = process.env.CONTACT_US_TO_EMAIL;
const customizeTo = process.env.CUSTOMIZE_DESIGN_TO_EMAIL;
const cateringTo = process.env.CATERING_TO_EMAIL;
const siteDomain = process.env.STORE_FRONT_DOMAIN;

const transporter = nodemailer.createTransport({
  host: smtpServer,
  port: smtpPort,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
});
const addLine = (label: string, value?: string | number) => (value ? `${label}: ${value}\n` : '');

export async function sendContactEmail(data: EmailData) {
  try {
    const { firstName, lastName, email, message = 'Contact', phone } = data;

    const text = `A new lead had submitted the contact form alkhbaz website, Please check the lead details below:
    ${addLine('Name', `${firstName} ${lastName}`)}
    ${addLine('Phone', phone)}${addLine('Email', email)}
    ${addLine('Message', message)}`;

    const html = `<!doctype html>
 <html ⚡4email>
  <head>
    <meta charset="UTF-8" />
    <title>Contact Form Submission</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        padding: 20px;
        color: #333;
      }
      .container {
        max-width: 600px;
        margin: auto;
        background-color: #ffffff;
        padding: 20px;
        border-radius: 6px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
      }
      .logo {
        text-align: center;
        margin-bottom: 20px;
      }
      .logo img {
        max-height: 60px;
      }
      h2 {
        color: #211452BF;
        border-bottom: 1px solid #CDCDCD;
        padding-bottom: 10px;
      }
      p {
        margin: 8px 0;
      }
      .label {
        font-weight: bold;
        margin-right: 5px;
      }
      .footer {
        border-top: 1px solid #CDCDCD;
        margin-top: 30px;
        padding-top: 15px;
        font-size: 14px;
        color: #666;
        text-align: center;
      }
      .footer .contact-line {
        margin: 5px 0;
      }
      .footer .contact-icon {
        display: inline-block;
        margin-right: 6px;
        color: #211452BF;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="logo">
        <img src="https://alkhbaz.totplatform.net/assets/website/footer/logo.svg" alt="Alkhbaz Logo" />
      </div>

      <h2>New Contact Form Submission</h2>
      <p><span class="label">Name:</span> ${firstName} ${lastName}</p>
      <p><span class="label">Phone:</span> ${phone}</p>
      <p><span class="label">Email:</span> ${email}</p>
      <p><span class="label">Message:</span></p>
      <p>${message}</p>

      <div class="footer">
        <div class="contact-line">
          📞 <strong>+201205977776</strong>
        </div>
        <div class="contact-line">
          ✉️ <strong>${contactUsTo}</strong>
        </div>
      </div>
    </div>
  </body>
</html>
`;
    // Email options
    const mailOptions = {
      from: smtpUser, // The email used to send the email
      to: contactUsTo, // The email provided in the form
      subject: 'New Contact Form Submission',
      text,
      html,
    };
    // verify connection configuration
    transporter.verify(function (error, success) {
      if (error) {
        console.log('verify error ==>', JSON.stringify(error));
      } else {
        console.log('verify Server is ready to take our messages ===>', JSON.stringify(success));
      }
    });

    const restult = await transporter.sendMail(mailOptions);
    console.log('email result ====>', JSON.stringify(restult));
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

export async function sendBookDesign(data: BookingData) {
  try {
    const {
      firstName,
      lastName,
      phone,
      region,
      city,
      building,
      floor,
      flat,
      address,
      size,
      details,
      date,
      time,
      image,
      type,
    } = data;

    const text = `A new book design submission was received on ${siteDomain}.
  ${addLine('Name', `${firstName} ${lastName}`)}${addLine('Phone', phone)}${addLine('Region', region)}${addLine('City', city)}${addLine('Building', building)}${addLine('Floor', floor)}${addLine('Flat', flat)}${addLine('Address', address)}${addLine('Size', size)}${addLine('Date', date)}${addLine('Time', time)}${addLine('Type', type)} ${addLine('Details', details)}${image && typeof image === 'object' ? addLine('Image', image.name || '') : ''}`;

    const html = `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Book Design Submission</title>
    <style>
      body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; color: #333; }
      .container { max-width: 700px; margin: auto; background: #fff; padding: 20px; border-radius: 6px; }
      h2 { color: #211452BF; border-bottom: 1px solid #CDCDCD; padding-bottom: 10px; }
      .row { margin: 8px 0; }
      .label { font-weight: bold; margin-right: 6px; }
      .footer { border-top: 1px solid #CDCDCD; margin-top: 30px; padding-top: 15px; font-size: 14px; color: #666; text-align: center; }
      .logo {
        text-align: center;
        margin-bottom: 20px;
      }
      .logo img {
        max-height: 60px;
      }
    </style>
  </head>
  <body>
    <div class="container">
    <div class="logo">
        <img src="https://alkhbaz.totplatform.net/assets/website/footer/logo.svg" alt="Alkhbaz Logo" />
      </div>
      <h2>New Book Design Submission</h2>
      <div class="row"><span class="label">Name:</span> ${firstName} ${lastName}</div>
      <div class="row"><span class="label">Phone:</span> ${phone}</div>
      <div class="row"><span class="label">Type:</span> ${type}</div>
      <div class="row"><span class="label">Region:</span> ${region}</div>
      <div class="row"><span class="label">Area:</span> ${city}</div>
      <div class="row"><span class="label">Building:</span> ${building}</div>
      <div class="row"><span class="label">Floor:</span> ${floor}</div>
      <div class="row"><span class="label">Flat:</span> ${flat}</div>
      <div class="row"><span class="label">Address:</span> ${address}</div>
      <div class="row"><span class="label">Size:</span> ${size}</div>
      <div class="row"><span class="label">Date:</span> ${date}</div>
      <div class="row"><span class="label">Time:</span> ${time}</div>
      <div class="row"><span class="label">Details:</span> ${details}</div>
      ${image && typeof image === 'object' && image.data ? `<div class="row"><span class="label">Image:</span><br/><img src="cid:book_design_image" alt="${image.name || 'image'}" style="max-width:320px;max-height:320px;border-radius:6px;"/></div>` : ''}

      <div class="footer">
        <div class="contact-line">📞 <strong>+201205977776</strong></div>
        <div class="contact-line">✉️ <strong>${contactUsTo}</strong></div>
      </div>
    </div>
  </body>
</html>`;

    const attachments: any[] = [];
    if (image && typeof image === 'object' && image.data) {
      attachments.push({
        filename: image.name || 'image',
        content: Buffer.from(image.data, 'base64'),
        contentType: image.type || 'application/octet-stream',
        cid: 'book_design_image',
      });
    }

    const mailOptions: any = {
      from: smtpUser,
      to: customizeTo,
      subject: 'New Book Design Submission',
      text,
      html,
      attachments: attachments.length ? attachments : undefined,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending book design email:', error);
    return false;
  }
}

export async function sendBookCatering(data: BookingData) {
  try {
    const {
      firstName,
      lastName,
      phone,
      region,
      city,
      building,
      floor,
      flat,
      address,
      details,
      date,
      time,
      notes,
    } = data;

    const text = `A new book catering submission was received on ${siteDomain}.
  ${addLine('Name', `${firstName} ${lastName}`)}${addLine('Phone', phone)}${addLine('Region', region)}${addLine('City', city)}${addLine('Building', building)}${addLine('Floor', floor)}${addLine('Flat', flat)}${addLine('Address', address)}${addLine('Date', date)}${addLine('Time', time)}${addLine('Details', details)}`;

    const html = `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Book Catering Submission</title>
    <style>
      body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; color: #333; }
      .container { max-width: 700px; margin: auto; background: #fff; padding: 20px; border-radius: 6px; }
      h2 { color: #211452BF; border-bottom: 1px solid #CDCDCD; padding-bottom: 10px; }
      .row { margin: 8px 0; }
      .label { font-weight: bold; margin-right: 6px; }
      .footer { border-top: 1px solid #CDCDCD; margin-top: 30px; padding-top: 15px; font-size: 14px; color: #666; text-align: center; }
      .logo {
        text-align: center;
        margin-bottom: 20px;
      }
      .logo img {
        max-height: 60px;
      }
    </style>
  </head>
  <body>
    <div class="container">
    <div class="logo">
        <img src="https://alkhbaz.totplatform.net/assets/website/footer/logo.svg" alt="Alkhbaz Logo" />
      </div>
      <h2>New Book Catering Submission</h2>
      <div class="row"><span class="label">Name:</span> ${firstName} ${lastName}</div>
      <div class="row"><span class="label">Phone:</span> ${phone}</div>
      <div class="row"><span class="label">Region:</span> ${region}</div>
      <div class="row"><span class="label">Area:</span> ${city}</div>
      <div class="row"><span class="label">Building:</span> ${building}</div>
      <div class="row"><span class="label">Floor:</span> ${floor}</div>
      <div class="row"><span class="label">Flat:</span> ${flat}</div>
      <div class="row"><span class="label">Address:</span> ${address}</div>
      <div class="row"><span class="label">Date:</span> ${date}</div>
      <div class="row"><span class="label">Time:</span> ${time}</div>
      <div class="row"><span class="label">Details:</span> ${details}</div>
      ${notes ? `<div class="row"><span class="label">Notes:</span> ${notes}</div>` : ''}

      <div class="footer">
        <div class="contact-line">📞 <strong>+201205977776</strong></div>
        <div class="contact-line">✉️ <strong>${contactUsTo}</strong></div>
      </div>
    </div>
  </body>
</html>`;

    const mailOptions: any = {
      from: smtpUser,
      to: cateringTo,
      subject: 'New Book Catering Submission',
      text,
      html,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending book catering email:', error);
    return false;
  }
}
