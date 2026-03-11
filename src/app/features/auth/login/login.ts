import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import {  FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FlowbiteService } from '../../../core/services/flowbite-service/flowbite-service';
import { initFlowbite } from 'flowbite';
import { ApiServices } from '../../../core/services/api_services/api-services';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{
 constructor(private flowbiteService: FlowbiteService) {
 }
 private readonly apiServices = inject(ApiServices)
 private readonly platformId = inject(PLATFORM_ID)
  private readonly router = inject(Router)

 loginform :FormGroup =new FormGroup({
  email:new FormControl(null , [Validators.required , Validators.email]),
  password:new FormControl(null , [Validators.required ]),
 });
  token:any;
  errormassager: string='';
  sucessmassager: string='';
  ngOnInit(): void {
     this.flowbiteService.loadFlowbite((flowbite) => {
       initFlowbite();
    });
    if(isPlatformBrowser(this.platformId)){
      if(localStorage.getItem('token')){
        this.token = localStorage.getItem('token');
      //  console.log(this.token)
      }
    };
  }

  sucessflage= false;
  errorflage= false;
  submit(){
    if (this.loginform.valid) {
    //  this.loginform.markAllAsTouched();
     this.apiServices.singin(this.loginform.value).subscribe({
      next: (res)=>{
        // console.log(res)
        localStorage.setItem('token', res.data.token);
        this.sucessmassager = res.message;
        this.sucessflage = true;
        this.errorflage = false;
        setTimeout(() => {
          this.router.navigate(['/home/feed']);
        }, 2000);
      },
      error: (err)=>{
        this.errormassager = err.error.message;
        this.errorflage = true;
        this.sucessflage = false;
      },
     }); 
     return;
    }
   this.loginform.reset();
  }
}
