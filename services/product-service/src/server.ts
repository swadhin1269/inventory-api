import express from 'express';

type Product = { id: number; name: string; price: number; quantity: number };

const app = express();
const port = Number(process.env.PORT) || 3002;
let nextId = 3;
const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 1200, quantity: 10 },
  { id: 2, name: 'Mouse', price: 700, quantity: 25 }
];

app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'product-service', status: 'UP' }));
app.get('/products', (_req, res) => res.json(products));
app.get('/products/:id', (req, res) => {
  const product = products.find((entry) => entry.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  return res.json(product);
});
app.post('/products', (req, res) => {
  const { name, price, quantity } = req.body as Partial<Omit<Product, 'id'>>;
  if (typeof name !== 'string' || typeof price !== 'number' || !Number.isFinite(price) ||
      typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 0) {
    return res.status(400).json({ error: 'name, numeric price, and integer quantity are required' });
  }
  const product: Product = { id: nextId++, name, price, quantity };
  products.push(product);
  return res.status(201).json(product);
});

app.listen(port, () => console.log(`product-service listening on ${port}`));
