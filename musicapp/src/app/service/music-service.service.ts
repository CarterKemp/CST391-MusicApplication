import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Album, AlbumDetails, AlbumInput, Artist, CreateResult, Track } from '../models/music.models';

@Injectable({ providedIn: 'root' })
export class MusicServiceService {
  private readonly http = inject(HttpClient);
  private readonly host = 'http://localhost:5000';

  // HttpClient returns Observables; each request completes after a response.
  getAlbums(): Observable<Album[]> { return this.http.get<Album[]>(`${this.host}/albums`); }
  getArtists(): Observable<Artist[]> { return this.http.get<Artist[]>(`${this.host}/artists`); }
  getAlbum(id: number): Observable<AlbumDetails> { return this.http.get<AlbumDetails>(`${this.host}/albums/${id}`); }
  getAlbumsOfArtist(artist: string): Observable<Album[]> { return this.http.get<Album[]>(`${this.host}/albums?artist=${encodeURIComponent(artist)}`); }
  getTracks(albumId: number): Observable<Track[]> { return this.http.get<Track[]>(`${this.host}/albums/${albumId}/tracks`); }
  createAlbum(album: AlbumInput): Observable<CreateResult> { return this.http.post<CreateResult>(`${this.host}/albums`, album); }
  updateAlbum(id: number, album: AlbumInput): Observable<{id:number;message:string}> { return this.http.put<{id:number;message:string}>(`${this.host}/albums/${id}`, album); }
  deleteAlbum(id: number): Observable<{id:number;message:string}> { return this.http.delete<{id:number;message:string}>(`${this.host}/albums/${id}`); }
}
