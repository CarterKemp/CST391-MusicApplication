import { Router } from 'express';
import { RowDataPacket } from 'mysql2';
import { db } from '../database/db';

export const tracksRouter = Router();

// GET /tracks => all track records
tracksRouter.get('/', async (_req, res) => {
  try {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM tracks ORDER BY album_id, number, id');
    res.json(rows);
  } catch (error) {
    console.error('GET /tracks:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// GET /tracks/1 => one track
tracksRouter.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id <= 0) { res.status(400).json({ message: 'Invalid track ID' }); return; }
  try {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM tracks WHERE id = ?', [id]);
    if (!rows.length) { res.status(404).json({ message: 'Track not found' }); return; }
    res.json(rows[0]);
  } catch (error) {
    console.error('GET /tracks/:id:', error);
    res.status(500).json({ message: 'Database error' });
  }
});
