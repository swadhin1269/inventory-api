import express from 'express';

type Warehouse = { id: string; name: string; location: string };

const app = express();
const port = Number(process.env.PORT) || 3005;
const warehouses: Warehouse[] = [
  { id: 'warehouse-1', name: 'Central Warehouse', location: 'North' },
  { id: 'warehouse-2', name: 'Harbor Warehouse', location: 'South' }
];

app.get('/health', (_req, res) => res.json({ service: 'warehouse-service', status: 'UP' }));
app.get('/warehouses', (_req, res) => res.json(warehouses));
app.get('/warehouses/:id', (req, res) => {
  const warehouse = warehouses.find((entry) => entry.id === req.params.id);
  if (!warehouse) return res.status(404).json({ error: 'Warehouse not found' });
  return res.json(warehouse);
});

app.listen(port, () => console.log(`warehouse-service listening on ${port}`));
