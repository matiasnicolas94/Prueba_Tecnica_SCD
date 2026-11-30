import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { RegistroService } from './registro.service';
import { NuevoRegistro, Registro } from '../../models/registro.interface';

describe('RegistroService', () => {

  let service: RegistroService;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:3000/registros';

  const registroPrueba: Registro = {
    id: 1,
    fecha: '2026-11-30',
    texto: 'Registro de prueba',
    entero: 100,
    decimal: 25.5,
    booleano: true
  };

  const nuevoRegistro: NuevoRegistro = {
    fecha: '2026-11-30',
    texto: 'Nuevo registro',
    entero: 200,
    decimal: 35.75,
    booleano: false
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(RegistroService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería obtener todos los registros', () => {
    let respuesta: Registro[] = [];

    service.obtenerRegistros().subscribe(registros => {
      respuesta = registros;
    });

    const solicitud = httpMock.expectOne(apiUrl);

    expect(solicitud.request.method).toBe('GET');

    solicitud.flush([registroPrueba]);

    expect(respuesta).toEqual([registroPrueba]);
  });

  it('debería obtener un registro por su ID', () => {
    let respuesta: Registro | null = null;

    service.obtenerRegistroPorId(1).subscribe(registro => {
      respuesta = registro;
    });

    const solicitud = httpMock.expectOne(`${apiUrl}/1`);

    expect(solicitud.request.method).toBe('GET');

    solicitud.flush(registroPrueba);

    expect(respuesta).toEqual(registroPrueba);
  });

  it('debería crear un registro', () => {
    let respuesta: Registro | null = null;

    service.crearRegistro(nuevoRegistro).subscribe(registro => {
      respuesta = registro;
    });

    const solicitud = httpMock.expectOne(apiUrl);

    expect(solicitud.request.method).toBe('POST');
    expect(solicitud.request.body).toEqual(nuevoRegistro);

    solicitud.flush(registroPrueba);

    expect(respuesta).toEqual(registroPrueba);
  });

  it('debería actualizar un registro existente', () => {
    let respuesta: Registro | null = null;

    service.actualizarRegistro(1, nuevoRegistro).subscribe(registro => {
      respuesta = registro;
    });

    const solicitud = httpMock.expectOne(`${apiUrl}/1`);

    expect(solicitud.request.method).toBe('PUT');
    expect(solicitud.request.body).toEqual(nuevoRegistro);

    solicitud.flush(registroPrueba);

    expect(respuesta).toEqual(registroPrueba);
  });

  it('debería eliminar un registro', () => {
    let respuesta: Registro | null = null;

    service.eliminarRegistro(1).subscribe(registro => {
      respuesta = registro;
    });

    const solicitud = httpMock.expectOne(`${apiUrl}/1`);

    expect(solicitud.request.method).toBe('DELETE');

    solicitud.flush(registroPrueba);

    expect(respuesta).toEqual(registroPrueba);
  });

});
