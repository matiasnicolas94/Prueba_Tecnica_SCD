import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Registro } from '../../models/registro.interface';
import { RegistroService } from '../../core/services/registro.service';

@Component({
  selector: 'app-registros',
  imports: [RouterLink],
  templateUrl: './registros.html',
  styleUrl: './registros.css'
})
export class Registros implements OnInit {

  protected readonly registros = signal<Registro[]>([]);
  protected readonly cargando = signal(true);
  protected readonly mensajeError = signal<string | null>(null);

  constructor(
    private readonly registroService: RegistroService
  ) {}

  ngOnInit(): void {
    this.registroService.obtenerRegistros().subscribe({
      next: (registros) => {
        this.registros.set(registros);
        this.cargando.set(false);
      },
      error: (error: unknown) => {
        console.error('Error al obtener registros:', error);
        this.mensajeError.set('No fue posible cargar los registros.');
        this.cargando.set(false);
      }
    });
  }
  protected formatearFecha(fecha: string): string {
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}-${mes}-${anio}`;
  }
  protected eliminarRegistro(registro: Registro): void {

  const confirmar = window.confirm(
    `¿Estás seguro de eliminar el registro ${registro.id}?`
  );

  if (!confirmar) {
    return;
  }

  this.registroService.eliminarRegistro(registro.id).subscribe({
    next: () => {
      this.registros.update(registros =>
        registros.filter(item => item.id !== registro.id)
      );
    },
    error: (error: unknown) => {
      console.error('Error al eliminar registro:', error);
      this.mensajeError.set('No fue posible eliminar el registro.');
    }
  });
}
}