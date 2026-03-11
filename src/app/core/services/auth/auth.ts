import { Injectable , inject, PLATFORM_ID } from '@angular/core';
import { ApiServices } from '../api_services/api-services';
import { Userprofile } from '../../interfaces/userprofile/userprofile';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly apiServices = inject(ApiServices)
  private readonly platformId = inject(PLATFORM_ID)

  token: any;
  userdata!: Userprofile ;

 playdata() {
    if (isPlatformBrowser(this.platformId)) {
      if (localStorage.getItem('token')) {
        this.token = localStorage.getItem('token');
        this.apiServices.myprofile(this.token).subscribe({
          next: (res) => {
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
}
