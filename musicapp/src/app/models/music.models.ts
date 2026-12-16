// These interfaces match the REST API's JSON fields.
export interface Artist { artist: string; }
export interface Track { id: number; album_id: number; title: string; number: number; video_url: string | null; lyrics: string | null; }
export interface Album { id: number; title: string; artist: string; year: number; image: string | null; description: string | null; }
export interface AlbumDetails extends Album { tracks: Track[]; }
export type AlbumInput = Omit<Album, 'id'>;
export interface CreateResult { id: number; message: string; }
