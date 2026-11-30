import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { NuevoRegistro, Registro } from '../../models/registro.interface';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {

  private readonly apiUrl = 'http://localhost:3000/registros';

  constructor(private readonly http: HttpClient) {}

  // Obtener todos los registros
  obtenerRegistros(): Observable<Registro[]> {
    return this.http.get<Registro[]>(this.apiUrl);
  }

  // Obtener un registro por su ID
  obtenerRegistroPorId(id: number): Observable<Registro> {
    return this.http.get<Registro>(`${this.apiUrl}/${id}`);
  }

  // Crear un nuevo registro
  crearRegistro(registro: NuevoRegistro): Observable<Registro> {
    return this.http.post<Registro>(this.apiUrl, registro);
  }

  // Actualizar un registro existente
  actualizarRegistro(
    id: number,
    registro: NuevoRegistro
  ): Observable<Registro> {
    return this.http.put<Registro>(`${this.apiUrl}/${id}`, registro);
  }

  // Eliminar un registro
  eliminarRegistro(id: number): Observable<Registro> {
    return this.http.delete<Registro>(`${this.apiUrl}/${id}`);
  }
}