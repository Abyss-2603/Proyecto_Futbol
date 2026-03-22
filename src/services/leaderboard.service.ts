import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { User } from '../models/User';

@Injectable({ providedIn: 'root' })
export class LeaderboardService {
    constructor(private http: HttpClient) { }

    getTopUsers() {
        return this.http.get<User[]>(`${environment.apiUrl}/leaderboard`);
    }
}