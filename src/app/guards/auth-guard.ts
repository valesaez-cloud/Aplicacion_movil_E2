import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const sesionActiva = localStorage.getItem('usuarioActivo') === 'true';

    if (!sesionActiva) {
      this.router.navigate(['/login']); // si no hay sesión, vuelve al login
      return false;
    }

    return true; // deja pasar a la ruta protegida
  }
}