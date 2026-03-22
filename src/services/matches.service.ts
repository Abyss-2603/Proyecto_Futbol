import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class MatchesService {
    private apiUrl = 'https://futbol-api-376506-20261220-122510-76666f666f6e.ew.gateway.dev/api/matches';
    private http = inject(HttpClient);

    constructor() { }

    getMatches(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }
}