import express from 'express';

type Supplier = { id: number; name: string; email: string };

const app = express();
const port = Number(process.env.PORT) || 3004;
let nextId = 2;
const suppliers: Supplier[] = [{ id: 1, name: 'Example Supply Co.', email: 'orders@example.com' }];

app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'supplier-service', status: 'UP' }));
app.get('/suppliers', (_req, res) => res.json(suppliers));
app.get('/suppliers/:id', (req, res) => {
  const supplier = suppliers.find((entry) => entry.id === Number(req.params.id));
  if (!supplier) return res.status(404).json({ error: 'Supplier not found' });
  return res.json(supplier);
});
app.post('/suppliers', (req, res) => {
  const { name, email } = req.body as Partial<Supplier>;
  if (typeof name !== 'string' || typeof email !== 'string') {
    return res.status(400).json({ error: 'name and email are required' });
  }
  const supplier: Supplier = { id: nextId++, name, email };
  suppliers.push(supplier);
  return res.status(201).json(supplier);
});

app.listen(port, () => console.log(`supplier-service listening on ${port}`));
