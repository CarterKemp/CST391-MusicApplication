
import {
  Component,
  OnInit,
  ChangeDetectorRef,
  inject
} from '@angular/core';

import { ActivatedRoute, RouterLink } from '@angular/router';
import { Album } from '../models/music.models';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-album-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './album-list.html'
})
export class AlbumList implements OnInit {

  albums: Album[] = [];
  error = '';
  loading = true;

  private music = inject(MusicServiceService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.loading = true;
      this.error = '';

      const artist = params.get('artist');

      this.music.getAlbums().subscribe({
        next: (albums: Album[]) => {
          this.albums = artist
            ? albums.filter(a => a.artist === artist)
            : albums;

          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Failed to load albums:', err);
          this.error = 'Unable to load albums.';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    });
  }
}
