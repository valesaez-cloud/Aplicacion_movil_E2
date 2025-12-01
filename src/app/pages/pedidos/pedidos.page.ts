import { Component, OnInit } from '@angular/core';
import { ApiPedidosService } from '../../services//api-pedidos';


@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
  standalone: false
})
export class PedidosPage implements OnInit {

  pedidos: any[] = [];

  constructor(private apiPedidos: ApiPedidosService) {}

  ngOnInit() {
    this.cargarPedidos();
  }

  cargarPedidos() {
  this.apiPedidos.getPostres().subscribe(res => {
    this.pedidos = res.meals;
  });
  }
}