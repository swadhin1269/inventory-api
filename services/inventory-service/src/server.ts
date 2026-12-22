import express from 'express';

type InventoryItem = { sku: string; warehouseId: string; quantity: number };

const app = express();
const port = Number(process.env.PORT) || 3001;
const inventory: InventoryItem[] = [
  { sku: 'keyboard-001', warehouseId: 'warehouse-1', quantity: 10 },
  { sku: 'mouse-001', warehouseId: 'warehouse-1', quantity: 25 }
];

app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'inventory-service', status: 'UP' }));
app.get('/inventory', (_req, res) => res.json(inventory));
app.get('/inventory/:sku', (req, res) => {
  const item = inventory.find((entry) => entry.sku === req.params.sku);
  if (!item) return res.status(404).json({ error: 'Inventory item not found' });
  return res.json(item);
});
app.put('/inventory/:sku', (req, res) => {
  const item = inventory.find((entry) => entry.sku === req.params.sku);
  if (!item) return res.status(404).json({ error: 'Inventory item not found' });
  if (!Number.isInteger(req.body.quantity) || req.body.quantity < 0) {
    return res.status(400).json({ error: 'quantity must be a non-negative integer' });
  }
  item.quantity = req.body.quantity;
  return res.json(item);
});

app.listen(port, () => console.log(`inventory-service listening on ${port}`));
