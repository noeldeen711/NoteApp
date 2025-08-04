import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../Services/user.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule , RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent  {

  private readonly userService = inject(UserService)
  private readonly router = inject(Router)

  RegisterFormObj:FormGroup = new FormGroup ({
    name : new FormControl ("" , [Validators.required , Validators.minLength(4) , Validators.maxLength(20)]), 
    email : new FormControl ("" , [Validators.required , Validators.email]), 
    password : new FormControl ("" , [Validators.required ,  Validators.pattern(/^[A-Z][a-z][0-9]{3,}$/)]), 
    age : new FormControl ("" , [Validators.required] ),
    phone : new FormControl ("" , [Validators.required]), 
  })


  responseErrorMessage = ""

  isLoading = false


  handleSignUp(){
    if(this.RegisterFormObj.valid){

      this.isLoading = true
       this.userService.signUp(this.RegisterFormObj.value).subscribe({
      next:(response)=>{
        this.isLoading = false
        this.router.navigate(["/signin"])
      },

      error:(err)=>{
        this.isLoading = false
        this.responseErrorMessage = err.error.message
      }
    })

    }
  }


}
