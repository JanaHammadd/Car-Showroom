import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators,ReactiveFormsModule  } from '@angular/forms';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  imageSrc = 'assets/images/site_slider_filename.jpg';
  imageSrc1 = 'assets/images/logo.png';
  showLoginForm: boolean = true;

  form!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      // Define your form controls here
      loginEmail: ['', Validators.required],
      loginPassword: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', Validators.required],
      country: ['', Validators.required],
      city: ['', Validators.required]
    });
  }

  onLoginSubmit() {
    // Handle login form submission
    console.log('Login form submitted');
  }

  onRegisterSubmit() {
    // Handle registration form submission
    console.log('Register form submitted');
  }

  onSubmit() {
    if (this.showLoginForm) {
      this.onLoginSubmit();
    } else {
      this.onRegisterSubmit();
    }
  }

  toggleForms() {
    this.showLoginForm = !this.showLoginForm;
  }

  // Add a separate method for login button
  onLoginButtonClick() {
    this.showLoginForm = true;
  }

  // Add a separate method for signup button
  onSignupButtonClick() {
    this.showLoginForm = false;
  }
}
