import express, { Request, Response } from 'express';
import { User } from './types.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const users: User[] = [
  {
    id: '1',
    name: 'Mariana',
  },
  {
    id: '2',
    name: 'Isabella',
  },
  {
    id: '3',
    name: 'Juan',
  },
  {
    id: '4',
    name: 'Majo',
  },
  {
    id: '5',
    name: 'Oscar',
  },
];

app.put('/users/:id', (req: Request, res: Response) => {
  const id = req.params.id;
  const user = users.find((user) => user.id === id);

  if (!req.body.name) {
    return res.status(400).json({ error: 'Missing data' });
  }

  if (user) {
    return res.status(202).json({ data: (user.name = req.body.name), message: 'user updated' });
  }
  return res.status(404).json({ error: 'No user found' });
});

app.delete('/users/:id', (req: Request, res: Response) => {
  const id = req.params.id;
  const user = users.find((user) => user.id === id);

  if (!user) {
    res.status(404).json({ error: 'No user found' });
  }

  const newUsers = users.filter((user) => user.id !== id);

  res
    .status(200)
    .json({ data: newUsers, message: `user deleted ${user?.name}` });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on http://localhost:${PORT}`);
});

