import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Registro } from '../../models/registro.interface';
import { RegistroService } from '../../core/services/registro.service';

@Component({
  selector: 'app-registro-detalle',
  imports: [RouterLink],
  templateUrl: './registro-detalle.html',
  styleUrl: './registro-detalle.css'
})
export class RegistroDetalle implements OnInit {

  protected readonly registro = signal<Registro | null>(null);
  protected readonly cargando = signal(true);
  protected readonly mensajeError = signal<string | null>(null);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly registroService: RegistroService
  ) {}

  ngOnInit(): void {

    const idParametro = this.route.snapshot.paramMap.get('id');
    const id = Number(idParametro);

    if (!idParametro || !Number.isInteger(id) || id <= 0) {
      this.mensajeError.set('El identificador del registro no es válido.');
      this.cargando.set(false);
      return;
    }

    this.registroService.obtenerRegistroPorId(id).subscribe({
      next: (registro) => {
        this.registro.set(registro);
        this.cargando.set(false);
      },
      error: (error: unknown) => {
        console.error('Error al consultar registro:', error);
        this.mensajeError.set('No fue posible encontrar el registro solicitado.');
        this.cargando.set(false);
      }
    });
  }

  protected formatearFecha(fecha: string): string {
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}-${mes}-${anio}`;
  }
}