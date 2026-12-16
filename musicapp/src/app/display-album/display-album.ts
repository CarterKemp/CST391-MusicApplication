import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AlbumDetails } from '../models/music.models';
import { MusicServiceService } from '../service/music-service.service';
@Component({selector:'app-display-album',standalone:true,imports:[RouterLink],templateUrl:'./display-album.html'})
export class DisplayAlbum implements OnInit {
  album:AlbumDetails|null=null;error='';busy=false;
  private route=inject(ActivatedRoute); private router=inject(Router); private music=inject(MusicServiceService);
  ngOnInit():void { const id=Number(this.route.snapshot.paramMap.get('id')); this.music.getAlbum(id).subscribe({next:a=>this.album=a,error:()=>this.error='Album could not be loaded.'}); }
  remove():void { if(!this.album || !confirm(`Delete ${this.album.title}?`))return; this.busy=true;this.music.deleteAlbum(this.album.id).subscribe({next:()=>this.router.navigate(['/albums']),error:()=>{this.error='Delete failed.';this.busy=false;}}); }
}
