import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../Services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginFormObj: FormGroup = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", [Validators.required, Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)])
  });

  responseErrorMessage = "";
  isLoading = false;

  constructor(private userService: UserService, private router: Router) { }

  handleLogin() {
    if (this.loginFormObj.valid) {
      this.isLoading = true;

      this.userService.signIn(this.loginFormObj.value).subscribe({
        next: (response) => {
          this.isLoading = false;

          // ✅ تخزين التوكن
          localStorage.setItem("userToken", response.token);

          // ✅ تأخير بسيط عشان نتأكد التوكن اتسجل قبل التنقل
          setTimeout(() => {
            this.router.navigate(["/home"]);
          }, 0);
        },

        error: (err) => {
          this.isLoading = false;
          this.responseErrorMessage = err.error.message || 'Something went wrong';
        }
      });
    }
  }
}
