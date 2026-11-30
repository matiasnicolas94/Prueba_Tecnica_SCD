export interface Registro {
  id: number;
  fecha: string;
  texto: string;
  entero: number;
  decimal: number;
  booleano: boolean;
}

export type NuevoRegistro = Omit<Registro, 'id'>;