import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'src/app/shared/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private authservice : AuthService,
    private tostr : ToastrService
  ) {
    this.loginForm = this.fb.group({
      useremail : ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const loginData = this.loginForm.value;
    this.authservice.post_login(loginData).subscribe({
      next: (res: any) => {
        this.loading = false;
        localStorage.setItem('access_token', res.token);
        localStorage.setItem("User Details", JSON.stringify(res.user));
        if(res.user.role.role == "Inspector"){
        this.router.navigate(['/qatarcustoms-management/new-logs']);
        }else{
        this.router.navigate(['/qatarcustoms-management/new-logs']);
        }
        this.tostr.success('Login Successfully!')
        // if (res.user.role.role === 'superadmin') {
        //   this.router.navigate(['/qatarcustoms-management/users']);
        // } else if (res.role === 'admin') {
        //   this.router.navigate(['/admin/dashboard']);
        // } else {
        //   this.router.navigate(['/user/dashboard']);
        // }
      },
      error: (err) => {
        this.tostr.error(err.error.message)
        this.loading = false;
        this.errorMessage = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}

