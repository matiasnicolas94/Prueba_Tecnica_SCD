import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Registros } from './registros';
import { RegistroService } from '../../core/services/registro.service';
import { Registro } from '../../models/registro.interface';

describe('Registros', () => {

  let component: Registros;
  let fixture: ComponentFixture<Registros>;

  let registroServiceMock: {
    obtenerRegistros: ReturnType<typeof vi.fn>;
    eliminarRegistro: ReturnType<typeof vi.fn>;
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

    registroServiceMock = {
      obtenerRegistros: vi.fn().mockReturnValue(of([registroPrueba])),
      eliminarRegistro: vi.fn().mockReturnValue(of(registroPrueba))
    };

    await TestBed.configureTestingModule({
      imports: [Registros],
      providers: [
        provideRouter([]),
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

  async function crearComponente(): Promise<void> {
    fixture = TestBed.createComponent(Registros);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('debería crear el componente', async () => {
    await crearComponente();

    expect(component).toBeTruthy();
  });

  it('debería cargar y mostrar los registros', async () => {
    await crearComponente();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(registroServiceMock.obtenerRegistros).toHaveBeenCalled();
    expect(elemento.textContent).toContain('Registro de prueba');
    expect(elemento.textContent).toContain('30-11-2026');
    expect(elemento.textContent).toContain('Total: 1');
  });

  it('debería eliminar un registro cuando se confirma la acción', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    await crearComponente();

    const botonEliminar = fixture.nativeElement.querySelector(
      '.btn-outline-danger'
    ) as HTMLButtonElement;

    botonEliminar.click();

    fixture.detectChanges();

    expect(registroServiceMock.eliminarRegistro).toHaveBeenCalledWith(1);

    expect(fixture.nativeElement.textContent)
      .toContain('No existen registros disponibles.');
  });

  it('debería mostrar un error cuando falla la carga de registros', async () => {
    registroServiceMock.obtenerRegistros.mockReturnValue(
      throwError(() => new Error('Error de conexión'))
    );

    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await crearComponente();

    expect(fixture.nativeElement.textContent)
      .toContain('No fue posible cargar los registros.');
  });

  it('debería mostrar un error cuando falla la eliminación', async () => {
    registroServiceMock.eliminarRegistro.mockReturnValue(
      throwError(() => new Error('Error al eliminar'))
    );

    vi.spyOn(window, 'confirm').mockReturnValue(true);
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await crearComponente();

    const botonEliminar = fixture.nativeElement.querySelector(
      '.btn-outline-danger'
    ) as HTMLButtonElement;

    botonEliminar.click();

    fixture.detectChanges();

    expect(registroServiceMock.eliminarRegistro).toHaveBeenCalledWith(1);

    expect(fixture.nativeElement.textContent)
      .toContain('No fue posible eliminar el registro.');

    expect(component['registros']()).toEqual([registroPrueba]);
  });

  it('no debería eliminar un registro cuando se cancela la confirmación', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);

    await crearComponente();

    const botonEliminar = fixture.nativeElement.querySelector(
      '.btn-outline-danger'
    ) as HTMLButtonElement;

    botonEliminar.click();

    expect(registroServiceMock.eliminarRegistro).not.toHaveBeenCalled();

    expect(component['registros']()).toEqual([registroPrueba]);
  });

});