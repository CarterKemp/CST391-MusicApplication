import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MusicServiceService } from '../service/music-service.service';
import { AlbumInput } from '../models/music.models';
@Component({selector:'app-create-album',standalone:true,imports:[FormsModule,RouterLink],templateUrl:'./create-album.html'})
export class CreateAlbum {
  album:AlbumInput={title:'',artist:'',year:2024,image:null,description:null};
  error='';saving=false;
  private music=inject(MusicServiceService); private router=inject(Router);
  submit():void {this.error='';this.saving=true;this.music.createAlbum(this.album).subscribe({next:response=>this.router.navigate(['/albums',response.id]),error:()=>{this.error='Could not create album. Check the form and MusicAPI.';this.saving=false;}});}
}
