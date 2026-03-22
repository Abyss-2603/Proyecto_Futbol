import { Component, inject } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, RouterLink]
})
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastController = inject(ToastController);

  username = '';
  email = '';
  password = '';
  showErrorMessage = false;

  constructor() { }

  async presentErrorToast(mensaje: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      position: 'top',
      color: 'danger',
      cssClass: 'error-toast-custom',
      buttons: [
        {
          side: 'start',
          icon: 'close-circle',
          role: 'cancel'
        }
      ]
    });
    await toast.present();
  }

  onRegister() {
    this.showErrorMessage = false;

    if (!this.email.includes('@') || this.password.length < 6 || !this.username) {
      this.showErrorMessage = true;
      this.presentErrorToast('Por favor, rellena todos los campos correctamente.');
      return;
    }

    const userData = {
      username: this.username.trim(),
      email: this.email.trim(),
      password: this.password
    };

    this.authService.register(userData).subscribe({
      next: (res) => {
        console.log('Usuario registrado!', res);
        this.router.navigateByUrl('/login');
      },
      error: (err) => {
        console.error('Error completo:', err);

        let mensaje = 'Error al registrar usuario';

        if (err.status === 400 || err.status === 409) {
          mensaje = err.error?.message || 'El usuario o email ya están registrados';
        }

        this.showErrorMessage = true;
        this.presentErrorToast(mensaje);
      }
    });
  }
}