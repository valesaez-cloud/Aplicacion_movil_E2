import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
//import { DataservicesService } from '../services/dataservices';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  email: string = '';
  password: string = '';

  constructor(
    private alertController: AlertController,
    private router: Router,
//  private dataServices: DataservicesService
  ) {}

  ngOnInit() {}

  private validarEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    return emailRegex.test(email);
  }

  private async alerta(header: string, message: string) {
    const alert = await this.alertController.create({
      header, message, buttons: ['OK']
    });
    await alert.present();
    await alert.onDidDismiss();
  }

  async login() {
    if (!this.email) { return this.alerta('Error', 'El campo de correo no puede estar vacío.'); }
    if (!this.validarEmail(this.email)) { return this.alerta('Error', 'El formato del correo es inválido.'); }
    if (!this.password) { return this.alerta('Error', 'El campo de contraseña no puede estar vacío.'); }
    if (this.password.length < 6) { return this.alerta('Error', 'La contraseña debe tener mínimo 6 caracteres.'); }


  // bloquear despues

  await this.alerta('Listo', 'Inicio de sesión exitoso');
  localStorage.setItem('usuarioActivo', 'true');

  // desbloquear despues
  
  /*const ok = await this.dataServices.loginUser(this.email, this.password);

    if (!ok) {
      return this.alerta('Error', 'Correo o contraseña incorrectos.');
    }
      */

    // Si las credenciales son correctas:
  await this.alerta('Listo', 'Inicio de sesión exitoso');
  localStorage.setItem('usuarioActivo', 'true');

  // limpia campos antes de salir
  const usuario = this.email;
  localStorage.setItem('sm_user', usuario);
  
  //limpia
  this.email = '';
  this.password = '';
  this.router.navigate(['/home'], {
    
  });
  }
}