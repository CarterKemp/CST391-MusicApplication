import { Router } from 'express';
import { RowDataPacket } from 'mysql2';
import { db } from '../database/db';

export const artistsRouter = Router();

// GET /artists => [{ "artist": "The Beatles" }]
artistsRouter.get('/', async (_req, res) => {
  try {
    const [rows] = await db.query<RowDataPacket[]>('SELECT DISTINCT artist FROM albums ORDER BY artist');
    res.json(rows);
  } catch (error) {
    console.error('GET /artists:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// GET /artists/The%20Beatles/albums
artistsRouter.get('/:artist/albums', async (req, res) => {
  try {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM albums WHERE artist = ? ORDER BY id', [req.params.artist]);
    res.json(rows);
  } catch (error) {
    console.error('GET /artists/:artist/albums:', error);
    res.status(500).json({ message: 'Database error' });
  }
});
