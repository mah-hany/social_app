import { Component, OnInit,inject, PLATFORM_ID  } from '@angular/core';
import { FlowbiteService } from '../../core/services/flowbite-service/flowbite-service';
import { initFlowbite } from 'flowbite';
import { Navbar } from '../navbar/navbar';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { ApiServices } from '../../core/services/api_services/api-services';
import { Userprofile } from '../../core/interfaces/userprofile/userprofile';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-home',
  imports: [Navbar, RouterOutlet, RouterLink,RouterLinkActive,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(private flowbiteService: FlowbiteService) {}

    private readonly apiServices = inject(ApiServices)
    private readonly platformId = inject(PLATFORM_ID)
    token: any
    userdata: Userprofile | null = null;
    newPostBody: string = '';
    newPostPrivacy: string = 'public';
    selectedImage: File | null = null;
 
  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

    if (isPlatformBrowser(this.platformId)) {
       if (localStorage.getItem('token')) {
         this.token = localStorage.getItem('token');
         this.apiServices.myprofile(this.token).subscribe({
           next: (res) => {
             this.userdata = res.data.user;
           },
           error: (err) => {
             console.log(err);
           }
         })
       }
     };
  
  }
  onImageSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    this.selectedImage = input.files[0];
    this.imagePreviewUrl = URL.createObjectURL(this.selectedImage); // ✅ set once
  }
 }

 imagePreviewUrl: string = '';

 createPost() {
  if (!this.newPostBody.trim() && !this.selectedImage) return;

  const formData = new FormData();
  formData.append('body', this.newPostBody.trim() || '.'); // ✅ send '.' if image-only
  if (this.selectedImage) {
    formData.append('image', this.selectedImage);
  }

  if (isPlatformBrowser(this.platformId)) {
    this.token = localStorage.getItem('token');
    this.apiServices.createpost(this.token, formData).subscribe({
      next: (res) => {
        this.newPostBody = '';
        this.newPostPrivacy = 'public';
        this.selectedImage = null;
        this.imagePreviewUrl = '';
      },
      error: (err) => { console.log(err); }
    });
  }
 }
}



