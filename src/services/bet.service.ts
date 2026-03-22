import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Apuestas } from '../models/Apuestas';

@Injectable({ providedIn: 'root' })
export class BetService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    placeBet(bet: Apuestas) {
        return this.http.post(`${this.apiUrl}/bets`, bet);
    }

    getUserBets() {
        return this.http.get<Apuestas[]>(`${this.apiUrl}/bets/my-bets`);
    }
}