import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage {

  userNombre: string = ''; // Aquí guardaremos el correo
    ngOnInit() {
    // Aquí agregas esta línea
      const storedUser = localStorage.getItem('sm_registered_user');
        if (storedUser) {
        const userData = JSON.parse(storedUser);
        this.userNombre = userData.nombre ||'';}

    }
  sabores = ['Vainilla', 'Chocolate', 'Frutilla', 'Avellana', 'Limón'];

  constructor(private router: ActivatedRoute) {}


  }
