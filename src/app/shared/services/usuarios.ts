import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../../core/api.config';
import { RespuestaApi } from '../../core/api.types';

import { Rol } from '../../core/auth.service';
import { RecursoApi } from '../../core/recurso-api';

export interface Usuario {
  id_usuario: number;
  nombre: string;
  usuario: string;
  correo: string | null;
  cargo: string | null;
  tiene_firma: boolean | number;
  rol: Rol;
  estado: boolean;
  fecha_creacion: string;
}

export interface UsuarioEntrada {
  nombre: string;
  usuario: string;
  /** Obligatoria al crear. Al editar, envíala solo si quieres cambiarla. */
  password?: string;
  correo?: string | null;
  cargo?: string | null;
  rol: Rol;
  estado?: boolean;
}

@Injectable({ providedIn: 'root' })
export class UsuariosService extends RecursoApi<Usuario, UsuarioEntrada> {
  constructor() {
    super('usuarios');
  }

  /** Firma del usuario como imagen PNG (data URI) o null. */
  obtenerFirma(id: number): Observable<RespuestaApi<{ imagen: string | null }>> {
    return this.http.get<RespuestaApi<{ imagen: string | null }>>(`${API_URL}/usuarios/${id}/firma`);
  }

  guardarFirma(id: number, imagen: string): Observable<RespuestaApi<{ imagen: string | null }>> {
    return this.http.put<RespuestaApi<{ imagen: string | null }>>(`${API_URL}/usuarios/${id}/firma`, { imagen });
  }

  quitarFirma(id: number): Observable<RespuestaApi<null>> {
    return this.http.delete<RespuestaApi<null>>(`${API_URL}/usuarios/${id}/firma`);
  }
}
