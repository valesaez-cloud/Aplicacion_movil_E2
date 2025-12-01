import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiClientesService {

  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) { }

  // Obtener usuarios (GET)
  getUsers(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Agregar usuario (POST) - cuando tengas formulario de registro
  addUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }
}