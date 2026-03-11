import { Component, inject, PLATFORM_ID } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import { ApiServices } from '../../core/services/api_services/api-services';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const newPass = control.get('newPassword')?.value;
  const confirmPass = control.get('confirmPassword')?.value;
  return newPass === confirmPass ? null : { mismatch: true };
}

@Component({
  selector: 'app-change-password',
  imports: [Navbar,ReactiveFormsModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css',
})

export class ChangePassword{
  private readonly apiServices = inject(ApiServices);
  private readonly platformId = inject(PLATFORM_ID);
  token: any;
  successMessage: string = '';
  errorMessage: string = '';

  changePasswordForm = new FormGroup({
    password: new FormControl('', [Validators.required]),
    newPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)
    ]),
    confirmPassword: new FormControl('', [Validators.required])
  }, { validators: passwordMatchValidator });

  get password() { return this.changePasswordForm.get('password'); }
  get newPassword() { return this.changePasswordForm.get('newPassword'); }
  get confirmPassword() { return this.changePasswordForm.get('confirmPassword'); }

  onSubmit() {
    if (this.changePasswordForm.invalid) {
      this.changePasswordForm.markAllAsTouched();
      return;
    }

    if (isPlatformBrowser(this.platformId)) {
      this.token = localStorage.getItem('token');
      const { password, newPassword } = this.changePasswordForm.value;

      this.apiServices.changePassword(this.token, { password, newPassword }).subscribe({
        next: (res) => {
          this.successMessage = 'Password updated successfully!';
          this.errorMessage = '';
          this.changePasswordForm.reset();
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Something went wrong.';
          this.successMessage = '';
        }
      });
    }
  }
}