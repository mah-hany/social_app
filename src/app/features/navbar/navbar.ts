import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { FlowbiteService } from '../../core/services/flowbite-service/flowbite-service';
import { initFlowbite } from 'flowbite';
import { ApiServices } from '../../core/services/api_services/api-services';
import { isPlatformBrowser } from '@angular/common';
import { Userprofile } from '../../core/interfaces/userprofile/userprofile';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  constructor(private flowbiteService: FlowbiteService) { }
  private readonly apiServices = inject(ApiServices)
  private readonly platformId = inject(PLATFORM_ID)

  token: any;
  userdata!: Userprofile;
 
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

  singout(){
      localStorage.removeItem('token');
  }

}
