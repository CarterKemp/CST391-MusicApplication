USE music;
SELECT COUNT(*) AS AlbumCount FROM albums;
SELECT COUNT(*) AS TrackCount FROM tracks;
SELECT * FROM albums ORDER BY id LIMIT 5;
SELECT * FROM tracks WHERE album_id = 1 ORDER BY number;
