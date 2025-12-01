import { Component } from '@angular/core';
import { MenuController} from '@ionic/angular';
import { Router } from '@angular/router';



@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private menu: MenuController, private router: Router) {}

  cerrarSesion() {
  console.log('Sesión cerrada');
  localStorage.removeItem('usuarioActivo');   // limpiar sesión
  this.menu.close('mainMenu');
  this.router.navigate(['/login']);           // volver al login

  
}
}
