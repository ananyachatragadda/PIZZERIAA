  


const nodemailer = require('nodemailer');

// Create the transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'pizzeria.order@gmail.com',
    pass: 'rntq cydj tdjd hceb' // Use environment variables for production!
  }
});

// Send order confirmation email
const sendOrderEmail = async (to, username, items, deliveryAddress, selectedChef, phoneNumber, createdAt) => {
  // Generate HTML list of items
  const itemList = items.map(item =>
    `<li>${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}</li>`
  ).join('');

  // Email HTML content
  const htmlContent = `
    <h2>🍕 Order Confirmation</h2>
    <p>Hi <strong>${username}</strong>,</p>
    <p>Thanks for ordering from our Pizzeria! Here are your order details:</p>
    <ul>${itemList}</ul>
    <p><strong>Delivery Address:</strong> ${deliveryAddress}</p>
    <p><strong>Selected Chef:</strong> ${selectedChef || 'Not selected'}</p>
    <p><strong>Phone Number:</strong> ${phoneNumber}</p>
    <p><strong>Order Time:</strong> ${new Date(createdAt).toLocaleString()}</p>
    <p>We'll deliver your delicious pizza soon! 🍕</p>
  `;

  // Mail configuration
  const mailOptions = {
    from: '"Pizzeria 🍕" <pizzeria.order@gmail.com>', // 👈 Custom display name here
    to,
    subject: '🍕 Your Pizzeria Order Confirmation',
    html: htmlContent
  };

  // Send email
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.response);
  } catch (error) {
    console.error('❌ Email sending failed:', error);
  }
};

module.exports = sendOrderEmail;
