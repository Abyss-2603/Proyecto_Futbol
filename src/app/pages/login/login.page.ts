import { Component } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { AuthService } from 'src/services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class LoginPage {
  email = '';
  password = '';
  showErrorMessage = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController
  ) { }

  async presentErrorToast() {
    const toast = await this.toastController.create({
      message: 'Credenciales inválidas',
      duration: 3000,
      position: 'top',
      color: 'light',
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

  onLogin() {
    this.showErrorMessage = false;
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: () => {
        this.showErrorMessage = true;
        this.presentErrorToast();
      }
    });
  }


}