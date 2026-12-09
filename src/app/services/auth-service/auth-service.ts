import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private apiURL: string = 'http://127.0.0.1:8000/api/';
  isLogged: boolean = false;

  login(user: string, password: string) {
    return this.http.post<{ ok: boolean }>(this.apiURL + 'login/', {
      username: user,
      password: password,
    });
  }
}
