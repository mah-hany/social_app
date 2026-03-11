import { Component, inject ,OnInit} from '@angular/core';
import {  AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiServices } from '../../../core/services/api_services/api-services';
import { FlowbiteService } from '../../../core/services/flowbite-service/flowbite-service';
import { initFlowbite } from 'flowbite';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register  implements OnInit{

  private readonly apiServices = inject(ApiServices)
  private readonly router = inject(Router)

  constructor(private flowbiteService: FlowbiteService) {
  }

  ngOnInit(): void {
       this.flowbiteService.loadFlowbite((flowbite) => {
         initFlowbite();
    });
  }

 registerform :FormGroup =new FormGroup({
  name:new FormControl(null , [Validators.required]),
  username:new FormControl(null , [Validators.required]),
  email:new FormControl(null , [Validators.required , Validators.email]),
  dateOfBirth:new FormControl(null , [Validators.required]),
  gender:new FormControl(null , [Validators.required]),
  password:new FormControl(null , [Validators.required , Validators.minLength(6),Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)]),
  rePassword:new FormControl(null , [Validators.required  ]),
   },{validators:this.confirmpassword});
  errormassager: string='';
  sucessmassager: string='';
  sucessflage= false; 
  errorflage= false;
  submit(){
    if (this.registerform.valid) {
    //  this.registerform.markAllAsTouched();
     this.apiServices.singup(this.registerform.value).subscribe({
      next: (res)=>{
        console.log(res)
        this.sucessmassager = res.message;
        this.sucessflage = true;
        this.errorflage = false;
        this.registerform.reset();
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err)=>{
        this.errormassager = err.error.message;
        this.errorflage = true;
        this.sucessflage = false;
      }
     }); 
     return;
    }
  console.log(this.registerform);
  }

  confirmpassword(gp:AbstractControl){
    //1. password value
    const password = gp.get('password')?.value;
    //2. rePassword value
    const rePassword = gp.get('rePassword')?.value;
    //3. compare them
    if(password === rePassword){
      return null;
    }
    if(password !== rePassword){
      return { mismatch: true };
    }
    return null;
  }
}
