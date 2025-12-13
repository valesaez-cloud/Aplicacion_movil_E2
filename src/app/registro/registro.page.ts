import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
//import { DataservicesService } from '../services/dataservices';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false
})
export class RegistroPage implements OnInit {

  nombre: string = '';
  email: string = '';
  telefono: string ='';
  password: string = '';
  password2: string = '';
  acepta: boolean = false;


  readonly minLen = 6;

  constructor(
    private alertCtrl: AlertController,
    private router: Router,
    //private dataServices: DataservicesService
  ) {}

  ngOnInit() {}

  async mostrarAlerta(header: string, message: string) {
    const a = await this.alertCtrl.create({ header, message, buttons: ['OK'] });
    await a.present();
  }

  validarEmail(correo: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    return re.test(correo);
  }

  get formInvalido(): boolean {
    return (
      !this.nombre.trim() ||
      !this.email.trim() ||
      !this.telefono.trim() ||
      !this.password.trim() ||
      !this.password2.trim() ||
      !this.validarEmail(this.email) ||
      this.password.length < this.minLen ||
      this.password2 !== this.password ||
      !this.acepta
    );
  }
  
  async registrar() {
    // Validaciones con mensajes claros:
    if (!this.nombre.trim()) { await this.mostrarAlerta('Falta nombre', 'Ingresa tu nombre'); return; }
    if (!this.email.trim()) { await this.mostrarAlerta('Falta correo', 'Ingresa tu correo'); return; }
    if (!this.validarEmail(this.email)) { await this.mostrarAlerta('Correo inválido', 'Revisa el formato del correo'); return; }
    if (!this.telefono.trim()) { await this.mostrarAlerta('Falta telefono', 'Ingresa tu telefono'); return; }    
    if (!this.password.trim()) { await this.mostrarAlerta('Falta contraseña', 'Ingresa una contraseña'); return; }
    if (this.password.length < this.minLen) { await this.mostrarAlerta('Contraseña corta', 'Debe tener al menos ${this.minLen} caracteres'); return; }
    if (!this.password2.trim()) { await this.mostrarAlerta('Falta confirmación', 'Repite tu contraseña'); return; }
    if (this.password2 !== this.password) { await this.mostrarAlerta('No coinciden', 'Las contraseñas no coinciden'); return; }
    if (!this.acepta) { await this.mostrarAlerta('Términos', 'Debes aceptar los términos para continuar'); return; }


    // Bloquear despues
    const user = { nombre: this.nombre, email: this.email };
    localStorage.setItem('sm_registered_user', JSON.stringify(user));

    // Desbloquear Despues

   /* const success = await this.dataServices.registerUser(
    this.nombre,
    this.email,
    this.telefono,
    this.password
  );

  if (success) {
    const user = { nombre: this.nombre, email: this.email };
    localStorage.setItem('sm_registered_user', JSON.stringify(user));

    await this.mostrarAlerta('Cuenta creada', 'Ahora puedes iniciar sesión');
    this.router.navigate(['/login']);
    
  } else {
    await this.mostrarAlerta('Error', 'El correo ya está registrado');
  }
    */
}
}
