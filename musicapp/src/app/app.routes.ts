import { Routes } from '@angular/router';
import { AlbumList } from './album-list/album-list';
import { ArtistList } from './artist-list/artist-list';
import { DisplayAlbum } from './display-album/display-album';
import { CreateAlbum } from './create-album/create-album';
import { EditAlbum } from './edit-album/edit-album';
export const routes: Routes = [
  { path: '', component: AlbumList },
  { path: 'albums', component: AlbumList },
  { path: 'albums/:id', component: DisplayAlbum },
  { path: 'artists', component: ArtistList },
  { path: 'create-album', component: CreateAlbum },
  { path: 'edit-album/:id', component: EditAlbum },
  { path: '**', redirectTo: '' }
];
