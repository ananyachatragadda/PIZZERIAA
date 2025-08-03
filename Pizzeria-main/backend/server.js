const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const url = 'mongodb://localhost:27017';
const dbName = 'pizzeria';
const SECRET_KEY = "yourSecretKey"; // Use .env in production

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

const client = new MongoClient(url);
let db;

// Connect to MongoDB
client.connect()
  .then(() => {
    console.log('✅ Connected to MongoDB');
    db = client.db(dbName);
  })
  .catch(error => console.error('❌ MongoDB Connection Error:', error));

// =======================
// 🍕 INGREDIENTS
// =======================
app.get('/ingredients', async (req, res) => {
  try {
    const ingredients = await db.collection('ingredients').find({}).toArray();
    res.status(200).json(ingredients);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching ingredients' });
  }
});

// =======================
// 🍕 PIZZAS
// =======================
app.get('/pizzas', async (req, res) => {
  try {
    const pizzas = await db.collection('pizzaList').find({}).toArray();
    res.status(200).json(pizzas);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching pizzas' });
  }
});

// =======================
// 👨‍🍳 CHEFS
// =======================
app.get('/chefs', async (req, res) => {
  try {
    const chefs = await db.collection('chefs').find({}).toArray();
    res.status(200).json(chefs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch chefs' });
  }
});

// =======================
// 🛒 CART
// =======================
app.get('/cartdetails', async (req, res) => {
  try {
    const cartItems = await db.collection('cart').find({}).toArray();
    res.status(200).json(cartItems);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching cart items' });
  }
});

app.post('/addtocart', async (req, res) => {
  const pizzaItem = req.body;
  try {
    const cart = db.collection('cart');
    pizzaItem.price = parseInt(pizzaItem.price);
    const existing = await cart.findOne({ id: pizzaItem.id });

    let result;
    if (existing) {
      result = await cart.updateOne({ id: pizzaItem.id }, { $inc: { quantity: pizzaItem.quantity } });
    } else {
      result = await cart.insertOne(pizzaItem);
    }

    res.status(201).json({ message: 'Pizza added to cart', id: result.insertedId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

app.post('/deleteitem', async (req, res) => {
  const itemId = req.body.id;
  try {
    await db.collection('cart').deleteOne({ id: itemId });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Unable to delete' });
  }
});



app.post('/inc', async (req, res) => {
  const item = req.body;
  try {
    await db.collection('cart').updateOne({ id: item.id }, { $inc: { quantity: 1 } });
    res.status(200).json({ message: 'Incremented successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Increment failed' });
  }
});

app.post('/dec', async (req, res) => {
  const item = req.body;
  try {
    await db.collection('cart').updateOne({ id: item.id }, { $inc: { quantity: -1 } });
    res.status(200).json({ message: 'Decremented successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Decrement failed' });
  }
});

app.post('/clearcart', async (req, res) => {
  try {
    await db.collection('cart').deleteMany({});
    res.status(200).json({ message: 'Cart cleared successfully' });
  } catch (error) {
    console.error("❌ Error clearing cart:", error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});



app.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  // Simple email validation function
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    const users = db.collection('users');
    const existingUser = await users.findOne({ $or: [{ username }, { email }] });

    if (existingUser) {
      return res.status(400).json({ error: 'Username or email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await users.insertOne({ username, email, password: hashedPassword });

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const users = db.collection('users');
    const user = await users.findOne({ username });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// =======================
// 🔑 PASSWORD RESET
// =======================

// Forgot password - Generate token
app.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  try {
    const user = await db.collection('users').findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'Email not found' });
    }

    const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: '15m' });
    await db.collection('users').updateOne({ email }, { $set: { resetToken: token } });

    const resetLink = `http://localhost:3000/reset-password/${token}`;
    console.log(`📨 Reset link: ${resetLink}`);

    res.json({
      message: 'Reset link sent (dev)',
      token,
      resetLink
    });

  } catch (error) {
    console.error("❌ Forgot password error:", error);
    res.status(500).json({ error: 'Failed to send reset link' });
  }
});


// Reset password
app.post('/reset-password', async (req, res) => {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    return res.status(400).json({ error: 'Token and new password are required' });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    const email = decoded.email;

    const user = await db.collection('users').findOne({ email, resetToken: token });
    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired token' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.collection('users').updateOne(
      { email },
      { $set: { password: hashedPassword }, $unset: { resetToken: '' } }
    );

    console.log(`✅ Password reset successful for ${email}`);
    res.json({ message: 'Password reset successful' });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(400).json({ error: 'Invalid or expired token' });
  }
});




app.post('/checkout', async (req, res) => {
  const { username, items, selectedChef, deliveryAddress, phoneNumber } = req.body;

  if (!username || !Array.isArray(items)) {
    return res.status(400).json({ error: 'Missing required order data' });
  }

  try {
    const user = await db.collection('users').findOne({ username });
    if (!user || !user.email) {
      return res.status(404).json({ error: 'User email not found' });
    }

    const order = {
      username,
      items,
      selectedChef: selectedChef || null,
      deliveryAddress: deliveryAddress.trim(),
      phoneNumber: phoneNumber.trim(),
      createdAt: new Date(),
      status:"Processing"
    };

    await db.collection('orders').insertOne(order);
    await db.collection('cart').deleteMany({});

    // ✅ Send email
    await sendOrderEmail(user.email, username, items, deliveryAddress,phoneNumber,order.createdAt);

    res.status(200).json({ message: 'Order placed and confirmation email sent!' });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

app.post('/checkout', async (req, res) => {
  try {
    console.log("🔥 Checkout called with data:", req.body);

    const { username, items, selectedChef, deliveryAddress, phoneNumber } = req.body;

    if (!username || !items || !deliveryAddress || !phoneNumber) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const user = await db.collection('users').findOne({ username });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const order = {
      username,
      items,
      selectedChef: selectedChef || null,
      deliveryAddress: deliveryAddress.trim(),
      phoneNumber: phoneNumber.trim(),
      createdAt: new Date(),
    };

    await db.collection('orders').insertOne(order);
    await db.collection('cart').deleteMany({});

    try {
      await sendOrderEmail(
        user.email,
        username,
        items,
        deliveryAddress,
        phoneNumber,
        order.createdAt
      );
    } catch (emailErr) {
      console.error("📧 Email failed:", emailErr.message);
    }

    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    console.error("🔥 Checkout failed:", error.message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});







// Email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'shinymyadaram@gmail.com',
    pass: 'xgxo tirm pdcn ffep', // use Gmail App Password here
  },
});

// Send order confirmation
async function sendOrderEmail(toEmail, username, items, deliveryAddress, phoneNumber, createdAt) {
  const itemList = items.map(item => `${item.name} x${item.quantity}`).join('<br>');
  const mailOptions = {
    from: 'shinymyadaram@gmail.com',
    to: toEmail,
    subject: '🍕 Your Pizzeria Order Confirmation',
    html: `
      <h2>Hi ${username},</h2>
      <p>Thanks for ordering from our Pizzeria!</p>
      <p><strong>Delivery Address:</strong> ${deliveryAddress}</p>
      <p><strong>Phone Number:</strong> ${phoneNumber}</p>
      <p><strong>Order Time:</strong> ${new Date(createdAt).toLocaleString()}</p>
      <p><strong>Your Order:</strong></p>
      <p>${itemList}</p>
      <p>We'll deliver your delicious pizza soon! 🍕</p>
    `,
  };

  await transporter.sendMail(mailOptions);
}


app.get('/orders/:username', async (req, res) => {
  const { username } = req.params;
  console.log("Looking for orders of username:", username);
  try {
    const orders = await db.collection('orders')
      .find({ username: { $regex: `^${username}$`, $options: 'i' } }) // case-insensitive match
      .sort({ createdAt: -1 })
      .toArray();

    res.status(200).json(orders);
  } catch (error) {
    console.error("Order fetch error:", error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});



// =======================
// 🚚 ORDER TRACKING
// =======================
app.get('/track/:username', async (req, res) => {
  const { username } = req.params;

  try {
    const orders = await db.collection('orders')
      .find({ username })
      .sort({ createdAt: -1 })
      .toArray();

    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders for tracking:", error);
    res.status(500).json({ error: 'Failed to fetch tracked orders' });
  }
});




app.post('/clearorders', async (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username is required' });

  try {
    await db.collection('orders').deleteMany({ username });
    res.status(200).json({ message: 'Order history cleared successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to clear orders' });
  }
});

// =======================
// 🚀 START SERVER
// =======================
app.listen(4500, () => {
  console.log('🚀 Server running at http://localhost:4500');
});

