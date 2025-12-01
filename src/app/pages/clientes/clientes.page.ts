import { Component, OnInit } from '@angular/core';
import { ApiClientesService } from '../../services/api-clientes';
import { MenuController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.page.html',
  styleUrls: ['./clientes.page.scss'],
  standalone: false,
})
export class ClientesPage implements OnInit {

  users: any[] = [];   // lista que viene de la API

  nuevoUsuario = {
    name: '',
    email: ''
  };

  constructor(
    private apiService: ApiClientesService,
    private menu: MenuController,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.menu.close('mainMenu'); // para que no quede abierto el menú
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.apiService.getUsers().subscribe({
      next: (data) => {
        this.users = data; // guardamos los usuarios
      },
      error: (error) => {
        this.mostrarAlerta('Error al obtener los clientes');
        console.error('Error al obtener los usuarios:', error);
      }
    });
  }

  agregarUsuario() {
    if (!this.nuevoUsuario.name || !this.nuevoUsuario.email) {
      this.mostrarAlerta('Debes completar nombre y correo');
      return;
    }

    this.apiService.addUser(this.nuevoUsuario).subscribe({
      next: (response) => {
        this.mostrarAlerta('Cliente agregado correctamente');
        this.users.push(response); // lo agregamos a la lista en pantalla
        // limpiar formulario
        this.nuevoUsuario = { name: '', email: '' };
      },
      error: (error) => {
        this.mostrarAlerta('Error al agregar el cliente');
        console.error('Error al agregar usuario:', error);
      }
    });
  }

  async mostrarAlerta(mensaje: string) {
    const alert = await this.alertController.create({
      header: 'Sweet Moments',
      message: mensaje,
      buttons: ['OK']
    });

    await alert.present();
 }

}