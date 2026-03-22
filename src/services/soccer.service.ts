import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Match } from '../models/Match';
import { Team } from '../models/Team';

@Injectable({ providedIn: 'root' })
export class SoccerService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    getMatches() {
        return this.http.get<Match[]>(`${this.apiUrl}/matches`);
    }

    getStandings() {
        return this.http.get<Team[]>(`${this.apiUrl}/league/standings`);
    }

    getMatchDetails(id: string) {
        return this.http.get<Match>(`${this.apiUrl}/matches/${id}`);
    }
}