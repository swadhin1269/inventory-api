import express from 'express';

type Notification = { id: number; recipient: string; message: string; createdAt: string };

const app = express();
const port = Number(process.env.PORT) || 3006;
let nextId = 1;
const notifications: Notification[] = [];

app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'notification-service', status: 'UP' }));
app.get('/notifications', (_req, res) => res.json(notifications));
app.post('/notifications', (req, res) => {
  const { recipient, message } = req.body as Partial<Notification>;
  if (typeof recipient !== 'string' || typeof message !== 'string') {
    return res.status(400).json({ error: 'recipient and message are required' });
  }
  const notification: Notification = { id: nextId++, recipient, message, createdAt: new Date().toISOString() };
  notifications.push(notification);
  return res.status(202).json({ accepted: true, notification });
});

app.listen(port, () => console.log(`notification-service listening on ${port}`));
