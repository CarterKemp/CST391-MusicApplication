import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Artist } from '../models/music.models';
import { MusicServiceService } from '../service/music-service.service';
@Component({selector:'app-artist-list',standalone:true,imports:[RouterLink],templateUrl:'./artist-list.html'})
export class ArtistList implements OnInit {
 artists:Artist[]=[]; error='';
 private music=inject(MusicServiceService);
 ngOnInit():void {this.music.getArtists().subscribe({next:x=>this.artists=x,error:()=>this.error='Unable to load artists.'});}
}
