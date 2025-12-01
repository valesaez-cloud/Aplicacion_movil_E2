import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

type Producto = {
  id: string;
  categoria: 'pasteles' | 'postres' | 'chocolates' | 'tartaletas';
  nombre: string;
  desc: string;
  precio: number;
  img: string;
  badge?: 'Nuevo' | 'Popular' | '';
  badgeColor?: 'pill-green' | 'pill-rose' | 'pill-amber' | 'pill-cocoa';
};

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
  styleUrls: ['./categorias.page.scss'],
  standalone: false
})
export class CategoriasPage implements OnInit {

  query = '';
  categoriaActiva: 'pasteles' | 'postres' | 'chocolates' | 'tartaletas' | 'todas' = 'todas';

  categorias = [
    { key: 'todas',      label: 'Todas' },
    { key: 'pasteles',   label: 'Pasteles' },
    { key: 'postres',    label: 'Postres' },
    { key: 'chocolates', label: 'Chocolates' },
    { key: 'tartaletas', label: 'Tartaletas' },
  ] as { key:any, label:string }[];

  productos: Producto[] = [
    { id:'p1', categoria:'pasteles', nombre:'Torta Frutos Rojos', desc:'Bizcocho vainilla, crema y berries.',
      precio:18990, img:'assets/img/pasteles.jpg', badge:'Popular', badgeColor:'pill-green' },
    { id:'p2', categoria:'postres', nombre:'Vasos Tiramisú', desc:'Capas de mascarpone y café.',
      precio:4990, img:'assets/img/postres.jpg', badge:'Nuevo', badgeColor:'pill-rose' },
    { id:'p3', categoria:'chocolates', nombre:'Trufas Cacao', desc:'70% cacao, suaves y cremosas.',
      precio:6990, img:'assets/img/chocolates.jpg', badge:'Popular', badgeColor:'pill-cocoa' },
    { id:'p4', categoria:'tartaletas', nombre:'Tartaleta Frutal', desc:'Crema pastelera y fruta fresca.',
      precio:7990, img:'assets/img/tartaletas.jpg', badge:'Nuevo', badgeColor:'pill-amber' },
    // agrega más si quieres
  ];

  visibles: Producto[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.applyFilters();
  }

  selectCategoria(key: any) {
    this.categoriaActiva = key;
    this.applyFilters();
  }

  applyFilters() {
    const q = this.query.trim().toLowerCase();
    let list = [...this.productos];

    if (this.categoriaActiva !== 'todas') {
      list = list.filter(p => p.categoria === this.categoriaActiva);
    }
    if (q) {
      list = list.filter(p => (p.nombre + ' ' + p.desc).toLowerCase().includes(q));
    }
    this.visibles = list;
  }

  verProducto(p: Producto) {
    // aquí navegas a una vista de detalle (si la creas)
    this.router.navigate(['/productos', p.id], { state: { item: p } });
  }
}