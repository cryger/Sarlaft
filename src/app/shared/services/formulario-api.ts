import { Observable } from 'rxjs';

import { API_URL } from '../../core/api.config';
import { RespuestaApi } from '../../core/api.types';
import { RecursoApi } from '../../core/recurso-api';

export type EstadoFormulario = 'Pendiente' | 'Aprobado' | 'Rechazado';

/** Firma electrónica del Oficial de Cumplimiento (solo en formatos aprobados). */
export interface FirmaAprobacion {
  nombre: string;
  cargo: string;
  fecha: string;
  huella: string;
  integra: boolean;
  imagen: string | null; // data:image/png;base64,...
}

/** Campos que comparten transacciones, ausencias y reportes ROS. */
export interface FormularioBase {
  consecutivo: string;
  id_declarante?: number | null;
  fecha_registro: string;
  ip: string | null;
  estado: EstadoFormulario;
  usuario_revision: number | null;
  fecha_revision: string | null;
  fecha_aprobacion: string | null;
  archivo_pdf: string | null;
  declarante_nombre?: string | null;
  declarante_tipo_documento?: string | null;
  declarante_documento?: string | null;
  declarante_telefono?: string | null;
  declarante_correo?: string | null;
  declarante_direccion?: string | null;
  declarante_cargo?: string | null;
  declarante_dependencia?: string | null;
  revisor_nombre?: string | null;
  firma?: FirmaAprobacion | null;
}

export abstract class FormularioApi<T, TEntrada> extends RecursoApi<T, TEntrada> {
  /** Solo administradores. Para rechazar es obligatorio indicar el motivo. */
  revisar(id: number, estado: EstadoFormulario, observacion?: string): Observable<RespuestaApi<T>> {
    return this.http.patch<RespuestaApi<T>>(`${API_URL}/${this.ruta}/${id}/revision`, {
      estado,
      observacion,
    });
  }
}
