import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { Userprofile } from '../../core/interfaces/userprofile/userprofile';
import { ApiServices } from '../../core/services/api_services/api-services';
import { isPlatformBrowser } from '@angular/common';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-profile',
  imports: [Navbar],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  private readonly apiServices = inject(ApiServices)
  private readonly platformId = inject(PLATFORM_ID)
  token: any;
  userdata: Userprofile | null = null;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      if (localStorage.getItem('token')) {
        this.token = localStorage.getItem('token');
        this.apiServices.myprofile(this.token).subscribe({
          next: (res) => {
            // console.log(res.data.user);
            this.userdata = res.data.user;
            console.log(this.userdata);
          },
          error: (err) => {
            console.log(err);
          }
        })
      }
    };
  }

  onPhotoSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const formData = new FormData();
    formData.append('photo', file);

    this.token = localStorage.getItem('token');
    this.apiServices.UploadProfilePhoto(this.token, formData).subscribe({
      next: (res) => {
        this.userdata = res.data.user;
      },
      error: (err) => { console.log(err); }
    });
  }
}
}
