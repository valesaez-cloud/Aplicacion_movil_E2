import { Injectable } from '@angular/core';
import { SQLite, SQLiteObject } from '@awesome-cordova-plugins/sqlite/ngx';


@Injectable({
  providedIn: 'root'
})
export class DataservicesService {

  private dbInstance!: SQLiteObject;
  private isNative: boolean = true; 

  constructor(private sqlite: SQLite) {
    this.initializeDatabase();
  }

  // 1. Crear / abrir la BD
  async initializeDatabase() {
    try {
      this.dbInstance = await this.sqlite.create({
        name: 'sweetmoments.db',
        location: 'default',
      });
      console.log('BD Sweet Moments inicializada');
      await this.createTables();
    } catch (error) {
      console.error('Error al inicializar BD:', error);
    }
  }

  // 2. Crear tabla con tus campos
  async createTables() {
    const sql = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        correo TEXT UNIQUE,
        telefono TEXT,
        password TEXT
      )
    `;
    await this.dbInstance.executeSql(sql, []);
    console.log('Tabla users creada correctamente');
  }

  // 3. Registrar Usuario en SQLite
  async registerUser(nombre: string, correo: string, telefono: string, password: string): Promise<boolean> {

    if (!this.isNative || !this.dbInstance) {
      console.log('Modo navegador: simulamos registro ok');
      return true;
    }

    try {
      const sql = `
        INSERT INTO users (nombre, correo, telefono, password)
        VALUES (?, ?, ?, ?)
      `;
      await this.dbInstance.executeSql(sql, [nombre, correo, telefono, password]);
      console.log('Usuario registrado correctamente en SQLite');
      return true;

    } catch (error) {
      console.error('Error al registrar usuario:', error);
      return false;
    }
  }

  // 4. Login - Validar usuario
  async loginUser(correo: string, password: string): Promise<boolean> {
    try {
      const sql = `
        SELECT * FROM users
        WHERE correo = ? AND password = ?
      `;
      const result = await this.dbInstance.executeSql(sql, [correo, password]);
      return result.rows.length > 0;

    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      return false;
    }
  }
}