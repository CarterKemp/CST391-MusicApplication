import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Album } from '../models/music.models';
import { MusicServiceService } from '../service/music-service.service';
@Component({selector:'app-album-list',standalone:true,imports:[RouterLink],templateUrl:'./album-list.html'})
export class AlbumList implements OnInit {
  albums: Album[]=[]; error=''; loading=true;
  private music = inject(MusicServiceService);
  private route = inject(ActivatedRoute);
  ngOnInit(): void { this.route.queryParamMap.subscribe(params => { this.loading=true; this.error=''; const artist=params.get('artist'); const request=artist ? this.music.getAlbumsOfArtist(artist) : this.music.getAlbums(); request.subscribe({next: albums=>{this.albums=albums;this.loading=false;},error:()=>{this.error='Could not load albums. Start MusicAPI on port 5000.';this.loading=false;}}); }); }
}
