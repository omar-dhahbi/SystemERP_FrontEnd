import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  public loginstatussubject = new Subject<boolean>();
  constructor(private http: HttpClient) { }
  login(data: any) {
    return this.http.post('http://localhost:8000/api/auth/login', data)
  }
  register(data: FormData) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post('http://localhost:8000/api/auth/register', data, { headers })
  }
  SetToken(token: string) {
    localStorage.setItem('token', token);
    return true
  }
  updatePassword(id: number, data: any) {
    return this.http.put('http://localhost:8000/api/auth/updatepassword/' + id, data);
  }
  IsLoggedIn() {
    let tokenStr = localStorage.getItem('token')
    if (tokenStr == undefined || tokenStr == '' || tokenStr == null) {
      return false
    }
    else {
      return true
    }
  }
  logout() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post('http://localhost:8000/api/auth/logout', {}, { headers });
  }
  getUserByid(id: number) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/auth/User/' + id, { headers })
  }
  getToken() {
    return localStorage.getItem('token')
  }
  setUser(user: any) {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("id", user.id);
  }
  getUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    } else {
      this.logout();
      return null;
    }
  }
  forgetPassword(email: any) {
    return this.http.put('http://localhost:8000/api/auth/restarpasword/' + email, null);
  }
  setRole(role: string) {
    localStorage.setItem('role', role);
    return true;
  }
  getRole() {
    return localStorage.getItem('role');

  }
  VerifEmail(id: number) {
    return this.http.put('http://localhost:8000/api/auth/verifMail/' + id, null);
  }

  updateUser(id: number, data: any) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post('http://localhost:8000/api/auth/updateUser/' + id, data, { headers });
  }

  absence() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/auth/absence', { headers });
  }

  updatePassword1(id: number, data: any) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.put('http://localhost:8000/api/auth/updatepassword1/' + id, data, { headers });
  }
  getData() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/auth/employees', { headers });
  }

  ouvrirSeassion() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post('http://localhost:8000/api/auth/ouvrir-session', {}, { headers })
  }
  fermerSession() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post('http://localhost:8000/api/auth/fermer-session', {}, { headers })
  }
  statUser() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/auth/statUser', { headers });
  }


}
