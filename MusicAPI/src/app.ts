import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { db } from './database/db';
import { logger } from './middleware/logger.middleware';
import { albumsRouter } from './albums/albums.routes';
import { artistsRouter } from './artists/artists.routes';
import { tracksRouter } from './tracks/tracks.routes';

const app = express();
const port = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());
app.use(logger);

app.get('/', (_req, res) => res.json({ message: 'MusicAPI is running!' }));
app.use('/albums', albumsRouter);
app.use('/artists', artistsRouter);
app.use('/tracks', tracksRouter);
app.use((_req, res) => { res.status(404).json({ message: 'Route not found.' }); });

async function start() {
  try {
    await db.query('SELECT 1');
    console.log('MySQL connection successful!');
    app.listen(port, () => console.log(`MusicAPI listening at http://localhost:${port}`));
  } catch (error) {
    console.error('Could not connect to MySQL. Check your .env settings:', error);
    process.exitCode = 1;
    await db.end();
  }
}

void start();
