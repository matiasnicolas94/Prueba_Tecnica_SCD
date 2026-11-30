import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { RegistroDetalle } from './registro-detalle';
import { RegistroService } from '../../core/services/registro.service';
import { Registro } from '../../models/registro.interface';

describe('RegistroDetalle', () => {

  let component: RegistroDetalle;
  let fixture: ComponentFixture<RegistroDetalle>;

  let idParametro: string | null;

  let registroServiceMock: {
    obtenerRegistroPorId: ReturnType<typeof vi.fn>;
  };

  const registroPrueba: Registro = {
    id: 1,
    fecha: '2026-11-30',
    texto: 'Registro de prueba',
    entero: 100,
    decimal: 25.5,
    booleano: true
  };

  beforeEach(async () => {
    idParametro = '1';

    registroServiceMock = {
      obtenerRegistroPorId: vi.fn().mockReturnValue(of(registroPrueba))
    };

    await TestBed.configureTestingModule({
      imports: [RegistroDetalle],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => idParametro
              }
            }
          }
        },
        {
          provide: RegistroService,
          useValue: registroServiceMock
        }
      ]
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('debería crear el componente', () => {
    fixture = TestBed.createComponent(RegistroDetalle);
    component = fixture.componentInstance;

    expect(component).toBeTruthy();
  });

  it('debería cargar correctamente un registro', async () => {
    fixture = TestBed.createComponent(RegistroDetalle);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(registroServiceMock.obtenerRegistroPorId)
      .toHaveBeenCalledWith(1);

    expect(component['registro']()).toEqual(registroPrueba);

    expect(fixture.nativeElement.textContent)
      .toContain('Registro de prueba');
  });

  it('debería mostrar un error cuando el identificador no es válido', () => {
    idParametro = 'abc';

    fixture = TestBed.createComponent(RegistroDetalle);
    component = fixture.componentInstance;

    fixture.detectChanges();

    expect(registroServiceMock.obtenerRegistroPorId)
      .not.toHaveBeenCalled();

    expect(fixture.nativeElement.textContent)
      .toContain('El identificador del registro no es válido.');
  });

  it('debería mostrar un error cuando no encuentra el registro', async () => {
    registroServiceMock.obtenerRegistroPorId.mockReturnValue(
      throwError(() => new Error('Registro no encontrado'))
    );

    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    fixture = TestBed.createComponent(RegistroDetalle);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(registroServiceMock.obtenerRegistroPorId)
      .toHaveBeenCalledWith(1);

    expect(fixture.nativeElement.textContent)
      .toContain('No fue posible encontrar el registro solicitado.');
  });

});