import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Charge endpoint using old token method
app.post('/api/charge', async (req, res) => {
  try {
    const { token, amount, currency = 'usd', description = 'Booking payment' } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'Token is required' });
    }

    if (!amount || amount < 50) {
      return res.status(400).json({ error: 'Amount must be at least 50 cents' });
    }

    // Create charge
    const charge = await stripe.charges.create({
      amount,
      currency,
      source: token,
      description,
    });

    res.json({
      success: true,
      charge,
    });
  } catch (error) {
    console.error('Error charging card:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
