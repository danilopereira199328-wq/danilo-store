import express from 'express';
import cors from 'cors';
import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post('/create-checkout-session', async (req, res) => {
  const { cart } = req.body;

  if (!Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ error: 'O carrinho está vazio ou inválido.' });
  }

  try {
    const line_items = cart.map((item) => {
      const name = String(item.nome || item.name || 'Produto');
      const rawPrice = String(item.preco ?? item.price ?? 0).replace(',', '.');
      const unitPrice = Number(rawPrice);
      const quantity = Math.max(1, parseInt(item.quantity ?? item.quantidade ?? 1, 10) || 1);

      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        throw new Error(`Preço inválido para o produto "${name}".`);
      }

      const product_data = { name };
      if (item.descricao || item.description) {
        product_data.description = String(item.descricao || item.description);
      }

      return {
        price_data: {
          currency: 'eur',
          product_data,
          unit_amount: Math.round(unitPrice * 100),
        },
        quantity,
      };
    });

    const origin = req.headers.origin || 'http://localhost:8090';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      allowed_payment_method_types: ['card'],
      line_items,
      success_url: `${origin}/danilo-store/#/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/danilo-store/#/cart`,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Erro no Stripe:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('🚀 Danilo Store Backend está online!');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Stripe server na porta ${PORT}`));