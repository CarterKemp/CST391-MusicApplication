import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MusicServiceService } from '../service/music-service.service';
import { AlbumInput } from '../models/music.models';
@Component({selector:'app-edit-album',standalone:true,imports:[FormsModule,RouterLink],templateUrl:'./edit-album.html'})
export class EditAlbum implements OnInit {
  id=0;album:AlbumInput|null=null;error='';saving=false;
  private music=inject(MusicServiceService);private route=inject(ActivatedRoute);private router=inject(Router);
  ngOnInit():void {this.id=Number(this.route.snapshot.paramMap.get('id'));this.music.getAlbum(this.id).subscribe({next:a=>this.album={title:a.title,artist:a.artist,year:a.year,image:a.image,description:a.description},error:()=>this.error='Album could not be loaded.'});}
  submit():void {if(!this.album)return;this.saving=true;this.music.updateAlbum(this.id,this.album).subscribe({next:()=>this.router.navigate(['/albums',this.id]),error:()=>{this.error='Update failed. Check MusicAPI.';this.saving=false;}});}
}
