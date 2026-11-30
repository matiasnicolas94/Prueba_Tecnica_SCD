import { Component, OnInit, signal } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators
} from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { RegistroService } from '../../core/services/registro.service';
import { NuevoRegistro } from '../../models/registro.interface';

@Component({
  selector: 'app-registro-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro-form.html',
  styleUrl: './registro-form.css'
})
export class RegistroForm implements OnInit {

  protected readonly formulario;

  protected readonly hoy = new Date().toISOString().split('T')[0];

  // Estados reactivos
  protected readonly esEdicion = signal(false);
  protected readonly cargando = signal(false);
  protected readonly guardando = signal(false);
  protected readonly mensajeError = signal<string | null>(null);

  protected idRegistro: number | null = null;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly registroService: RegistroService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.formulario = this.formBuilder.nonNullable.group({
      fecha: [this.hoy, Validators.required],
      texto: ['', [Validators.required, Validators.maxLength(200)]],
      entero: [0, [Validators.required, Validators.pattern(/^-?\d+$/)]],
      decimal: [0, [Validators.required]],
      booleano: [true, Validators.required]
    });
  }

  ngOnInit(): void {

    const idParametro = this.route.snapshot.paramMap.get('id');

    if (!idParametro) {
      return;
    }

    const id = Number(idParametro);

    if (!Number.isInteger(id) || id <= 0) {
      this.mensajeError.set('El identificador del registro no es válido.');
      return;
    }

    this.esEdicion.set(true);
    this.idRegistro = id;
    this.cargando.set(true);

    this.registroService.obtenerRegistroPorId(id).subscribe({

      next: (registro) => {

        this.formulario.patchValue({
          fecha: registro.fecha,
          texto: registro.texto,
          entero: registro.entero,
          decimal: registro.decimal,
          booleano: registro.booleano
        });

        this.cargando.set(false);
      },

      error: (error: unknown) => {

        console.error('Error al cargar registro:', error);

        this.mensajeError.set(
          'No fue posible encontrar el registro solicitado.'
        );

        this.cargando.set(false);
      }

    });
  }

  protected guardar(): void {

    if (this.formulario.invalid || this.guardando()) {
      this.formulario.markAllAsTouched();
      return;
    }

    const registro: NuevoRegistro = this.formulario.getRawValue();

    this.guardando.set(true);
    this.mensajeError.set(null);

    const solicitud = this.esEdicion() && this.idRegistro !== null
      ? this.registroService.actualizarRegistro(this.idRegistro, registro)
      : this.registroService.crearRegistro(registro);

    solicitud.subscribe({

      next: () => {
        this.router.navigate(['/registros']);
      },

      error: (error: unknown) => {

        console.error('Error al guardar registro:', error);

        this.mensajeError.set(
          this.esEdicion()
            ? 'No fue posible actualizar el registro.'
            : 'No fue posible guardar el registro.'
        );

        this.guardando.set(false);
      }

    });
  }
}