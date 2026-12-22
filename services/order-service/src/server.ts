import express from 'express';

type Order = { id: number; productId: number; quantity: number; status: 'created' };

const app = express();
const port = Number(process.env.PORT) || 3003;
let nextId = 1;
const orders: Order[] = [];

app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'order-service', status: 'UP' }));
app.get('/orders', (_req, res) => res.json(orders));
app.get('/orders/:id', (req, res) => {
  const order = orders.find((entry) => entry.id === Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  return res.json(order);
});
app.post('/orders', (req, res) => {
  const { productId, quantity } = req.body as Partial<Pick<Order, 'productId' | 'quantity'>>;
  if (typeof productId !== 'number' || !Number.isInteger(productId) ||
      typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ error: 'productId and positive integer quantity are required' });
  }
  const order: Order = { id: nextId++, productId, quantity, status: 'created' };
  orders.push(order);
  return res.status(201).json(order);
});

app.listen(port, () => console.log(`order-service listening on ${port}`));
