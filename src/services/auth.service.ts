import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { User, AuthResponse } from '../models/User';
import { Preferences } from '@capacitor/preferences';
import { Observable, from } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    register(user: User): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/register`, user);
    }

    login(credentials: { email: string; password: string }): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
            switchMap(res => from(this.saveUserData(res)))
        );
    }

    private async saveUserData(res: AuthResponse): Promise<AuthResponse> {
        if (res.token) {
            await Preferences.set({ key: 'token', value: res.token });
            await Preferences.set({ key: 'user', value: JSON.stringify(res.user) });
        }
        return res;
    }

    async getToken(): Promise<string | null> {
        const { value } = await Preferences.get({ key: 'token' });
        return value;
    }

    async logout() {
        await Preferences.remove({ key: 'token' });
        await Preferences.remove({ key: 'user' });
    }
}