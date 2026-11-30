import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi
} from 'vitest';

import { RegistroForm } from './registro-form';
import { RegistroService } from '../../core/services/registro.service';
import { Registro } from '../../models/registro.interface';

describe('RegistroForm', () => {

  let component: RegistroForm;
  let fixture: ComponentFixture<RegistroForm>;

  let idParametro: string | null;

  let registroServiceMock: {
    obtenerRegistroPorId: ReturnType<typeof vi.fn>;
    crearRegistro: ReturnType<typeof vi.fn>;
    actualizarRegistro: ReturnType<typeof vi.fn>;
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

    idParametro = null;

    registroServiceMock = {
      obtenerRegistroPorId: vi.fn().mockReturnValue(of(registroPrueba)),
      crearRegistro: vi.fn().mockReturnValue(of(registroPrueba)),
      actualizarRegistro: vi.fn().mockReturnValue(of(registroPrueba))
    };

    await TestBed.configureTestingModule({
      imports: [RegistroForm],
      providers: [
        provideRouter([]),
        {
          provide: RegistroService,
          useValue: registroServiceMock
        },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => idParametro
              }
            }
          }
        }
      ]
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  async function crearComponente(): Promise<void> {
    fixture = TestBed.createComponent(RegistroForm);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('debería crear el componente', async () => {

    await crearComponente();

    expect(component).toBeTruthy();

  });

  it('debería mostrar un error cuando el texto está vacío', async () => {

    await crearComponente();

    const formulario = fixture.nativeElement.querySelector(
      'form'
    ) as HTMLFormElement;

    formulario.dispatchEvent(
      new Event('submit', {
        bubbles: true,
        cancelable: true
      })
    );

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .toContain('El texto es obligatorio.');

  });

  it('no debería permitir textos superiores a 200 caracteres', async () => {

    await crearComponente();

    const campoTexto = fixture.nativeElement.querySelector(
      '#texto'
    ) as HTMLInputElement;

    campoTexto.value = 'A'.repeat(201);
    campoTexto.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    expect(
      (fixture.nativeElement.querySelector(
        'button[type="submit"]'
      ) as HTMLButtonElement).disabled
    ).toBe(true);

  });

  it('debería crear un registro correctamente', async () => {

    await crearComponente();

    const router = TestBed.inject(Router);

    vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component['formulario'].patchValue({
      texto: 'Nuevo registro de prueba',
      entero: 250,
      decimal: 35.75
    });

    component['guardar']();

    await fixture.whenStable();

    expect(registroServiceMock.crearRegistro).toHaveBeenCalled();

    expect(router.navigate).toHaveBeenCalledWith(['/registros']);

  });

  it('debería actualizar un registro existente', async () => {

    idParametro = '1';

    const router = TestBed.inject(Router);

    vi.spyOn(router, 'navigate').mockResolvedValue(true);

    await crearComponente();

    expect(registroServiceMock.obtenerRegistroPorId)
      .toHaveBeenCalledWith(1);

    expect(component['formulario'].getRawValue().texto)
      .toBe('Registro de prueba');

    component['formulario'].patchValue({
      texto: 'Registro editado desde prueba',
      entero: 500,
      decimal: 75.50
    });

    component['guardar']();

    await fixture.whenStable();

    expect(registroServiceMock.actualizarRegistro)
      .toHaveBeenCalledWith(
        1,
        expect.objectContaining({
          texto: 'Registro editado desde prueba',
          entero: 500,
          decimal: 75.50
        })
      );

    expect(router.navigate).toHaveBeenCalledWith(['/registros']);

  });

  it('debería mostrar un error cuando el identificador no es válido', async () => {

    idParametro = 'abc';

    await crearComponente();

    expect(registroServiceMock.obtenerRegistroPorId)
      .not.toHaveBeenCalled();

    expect(fixture.nativeElement.textContent)
      .toContain('El identificador del registro no es válido.');

  });

  it('debería mostrar un error cuando falla la carga del registro', async () => {

    idParametro = '1';

    registroServiceMock.obtenerRegistroPorId.mockReturnValue(
      throwError(() => new Error('Error de conexión'))
    );

    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await crearComponente();

    expect(registroServiceMock.obtenerRegistroPorId)
      .toHaveBeenCalledWith(1);

    expect(fixture.nativeElement.textContent)
      .toContain('No fue posible encontrar el registro solicitado.');

  });

  it('no debería permitir un número decimal en el campo entero', async () => {

    await crearComponente();

    component['formulario'].patchValue({
      texto: 'Registro de prueba',
      entero: 12.5,
      decimal: 25.5
    });

    expect(component['formulario'].invalid).toBe(true);

  });

  it('debería mostrar un error cuando falla la creación', async () => {

    registroServiceMock.crearRegistro.mockReturnValue(
      throwError(() => new Error('Error al crear'))
    );

    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await crearComponente();

    component['formulario'].patchValue({
      texto: 'Nuevo registro',
      entero: 200,
      decimal: 35.75
    });

    component['guardar']();

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .toContain('No fue posible guardar el registro.');

    expect(component['guardando']()).toBe(false);

  });

  it('debería mostrar un error cuando falla la actualización', async () => {

    idParametro = '1';

    registroServiceMock.actualizarRegistro.mockReturnValue(
      throwError(() => new Error('Error al actualizar'))
    );

    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await crearComponente();

    component['formulario'].patchValue({
      texto: 'Registro actualizado',
      entero: 300,
      decimal: 45.75
    });

    component['guardar']();

    await fixture.whenStable();
    fixture.detectChanges();

    expect(registroServiceMock.actualizarRegistro)
      .toHaveBeenCalledWith(
        1,
        expect.objectContaining({
          texto: 'Registro actualizado'
        })
      );

    expect(fixture.nativeElement.textContent)
      .toContain('No fue posible actualizar el registro.');

    expect(component['guardando']()).toBe(false);

  });

});