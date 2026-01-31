import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:5001/api/auth';
    private tokenKey = 'auth_token';
    private userKey = 'auth_user';

    constructor(private http: HttpClient, private router: Router) { }

    register(user: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/register`, user).pipe(
            tap((res: any) => this.setSession(res))
        );
    }

    login(credentials: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
            tap((res: any) => this.setSession(res))
        );
    }

    uploadResume(file: File): Observable<any> {
        const formData = new FormData();
        formData.append('resume', file);

        return this.http.post(`${this.apiUrl}/upload-resume`, formData).pipe(
            tap((res: any) => {
                const user = this.getUser();
                if (user) {
                    user.resume = res.resumePath;
                    localStorage.setItem(this.userKey, JSON.stringify(user));
                }
            })
        );
    }

    private setSession(authResult: any) {
        localStorage.setItem(this.tokenKey, authResult.token);
        localStorage.setItem(this.userKey, JSON.stringify(authResult.user));
    }

    logout() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
        this.router.navigate(['/login']);
    }

    public isLoggedIn(): boolean {
        return !!localStorage.getItem(this.tokenKey);
    }

    public getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    public getUser(): any {
        const user = localStorage.getItem(this.userKey);
        return user ? JSON.parse(user) : null;
    }
}
