import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  protected readonly wrongCredentials = signal(false);

  login() {
    if (this.form.invalid) {
      alert('Campos requeridos');
      return;
    }
    const { username, password } = this.form.getRawValue();

    if (this.auth.login(username, password)) {
      this.router.navigateByUrl('/nuestra-cartelera');
    } else {
      this.wrongCredentials.set(true);
      setTimeout(() => {
        this.wrongCredentials.set(false);
      }, 2000);
    }

  }

}
