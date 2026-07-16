import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiResponse, Character } from '../models/character.interface';

@Injectable({
    providedIn: 'root'
})
export class DragonBallService {
    // URL del API de Dragon Ball
    private API_URL = 'https://dragonball-api.com/api/characters';

    // Se inyecta el servicio HttpClient para realizar solicitudes HTTP
    constructor(private http: HttpClient) { }

    // Metodo para obtener el listado 
    getCharacters(page: number = 1, search: string = ''): Observable<ApiResponse | Character[]> {
        let URL = this.API_URL;

        if (search) {
            // Si hay búsqueda, usamos el nombre
            URL += `?name=${search}`;
        } else if (page === 1) {
            // Para la carga inicial, usamos la ruta limpia como en tu navegador
            URL += `?limit=8`;
        } else {
            // Para las siguientes páginas
            URL += `?page=${page}&limit=8`;
        }

        return this.http.get<any>(URL).pipe(
            catchError(this.handleError)
        );
    }

    // Metodo para obtener un personaje por su ID
    getCharacterById(id: number): Observable<Character> {
        return this.http.get<Character>(`${this.API_URL}/${id}`).pipe(
            catchError(this.handleError)
        );
    }

    // Metodo para manejar errores de la API
    private handleError(error: HttpErrorResponse) { 
        let error_message = 'Ha ocurrido un error desconocido';

        if (error.error instanceof ErrorEvent) {
            // Error del lado del cliente
            error_message = `Error: ${error.error.message}`;
        } else {
            // Error del lado del servidor
            error_message = `Error ${error.status}: ${error.message}`;
        }

        return throwError(() => new Error(error_message));
    }
}