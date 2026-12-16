import { Router, Request, Response } from 'express';
import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { db } from '../database/db';

export const albumsRouter = Router();

interface AlbumInput {
  title: string;
  artist: string;
  year: number;
  image: string | null;
  description: string | null;
}

function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function parseAlbumInput(body: unknown): AlbumInput | null {
  if (!body || typeof body !== 'object') return null;
  const input = body as Record<string, unknown>;
  if (typeof input.title !== 'string' || !input.title.trim() || input.title.length > 100) return null;
  if (typeof input.artist !== 'string' || !input.artist.trim() || input.artist.length > 100) return null;
  const year = Number(input.year);
  if (!Number.isInteger(year) || year < 1 || year > 9999) return null;
  if (input.image != null && (typeof input.image !== 'string' || input.image.length > 300)) return null;
  if (input.description != null && (typeof input.description !== 'string' || input.description.length > 500)) return null;
  return {
    title: input.title.trim(),
    artist: input.artist.trim(),
    year,
    image: typeof input.image === 'string' && input.image.trim() ? input.image.trim() : null,
    description: typeof input.description === 'string' && input.description.trim() ? input.description.trim() : null
  };
}

// GET /albums and GET /albums?artist=The%20Beatles
albumsRouter.get('/', async (req: Request, res: Response) => {
  try {
    const artist = typeof req.query.artist === 'string' ? req.query.artist : null;
    const [rows] = artist
      ? await db.query<RowDataPacket[]>('SELECT * FROM albums WHERE artist = ? ORDER BY id', [artist])
      : await db.query<RowDataPacket[]>('SELECT * FROM albums ORDER BY id');
    res.json(rows);
  } catch (error) {
    console.error('GET /albums:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// GET /albums/1; includes tracks in album details.
albumsRouter.get('/:id', async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (!id) { res.status(400).json({ message: 'Invalid album ID' }); return; }
  try {
    const [albums] = await db.query<RowDataPacket[]>('SELECT * FROM albums WHERE id = ?', [id]);
    if (!albums.length) { res.status(404).json({ message: 'Album not found' }); return; }
    const [tracks] = await db.query<RowDataPacket[]>('SELECT * FROM tracks WHERE album_id = ? ORDER BY number, id', [id]);
    res.json({ ...albums[0], tracks });
  } catch (error) {
    console.error('GET /albums/:id:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// GET /albums/1/tracks
albumsRouter.get('/:id/tracks', async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (!id) { res.status(400).json({ message: 'Invalid album ID' }); return; }
  try {
    const [albums] = await db.query<RowDataPacket[]>('SELECT id FROM albums WHERE id = ?', [id]);
    if (!albums.length) { res.status(404).json({ message: 'Album not found' }); return; }
    const [tracks] = await db.query<RowDataPacket[]>('SELECT * FROM tracks WHERE album_id = ? ORDER BY number, id', [id]);
    res.json(tracks);
  } catch (error) {
    console.error('GET /albums/:id/tracks:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// POST /albums
albumsRouter.post('/', async (req: Request, res: Response) => {
  const album = parseAlbumInput(req.body);
  if (!album) { res.status(400).json({ message: 'Provide title, artist, valid year, and optional image/description' }); return; }
  try {
    const [result] = await db.execute<ResultSetHeader>(
      'INSERT INTO albums (title, artist, year, image, description) VALUES (?, ?, ?, ?, ?)',
      [album.title, album.artist, album.year, album.image, album.description]
    );
    res.status(201).json({ id: result.insertId, message: 'Album created successfully.' });
  } catch (error) {
    console.error('POST /albums:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// PUT /albums/14
albumsRouter.put('/:id', async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (!id) { res.status(400).json({ message: 'Invalid album ID' }); return; }
  const album = parseAlbumInput(req.body);
  if (!album) { res.status(400).json({ message: 'Provide title, artist, valid year, and optional image/description' }); return; }
  try {
    const [result] = await db.execute<ResultSetHeader>(
      'UPDATE albums SET title = ?, artist = ?, year = ?, image = ?, description = ? WHERE id = ?',
      [album.title, album.artist, album.year, album.image, album.description, id]
    );
    if (!result.affectedRows) { res.status(404).json({ message: 'Album not found' }); return; }
    res.json({ id, message: 'Album updated successfully.' });
  } catch (error) {
    console.error('PUT /albums/:id:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// DELETE /albums/14; MySQL foreign key also deletes its tracks.
albumsRouter.delete('/:id', async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (!id) { res.status(400).json({ message: 'Invalid album ID' }); return; }
  try {
    const [result] = await db.execute<ResultSetHeader>('DELETE FROM albums WHERE id = ?', [id]);
    if (!result.affectedRows) { res.status(404).json({ message: 'Album not found' }); return; }
    res.json({ id, message: 'Album deleted successfully.' });
  } catch (error) {
    console.error('DELETE /albums/:id:', error);
    res.status(500).json({ message: 'Database error' });
  }
});
