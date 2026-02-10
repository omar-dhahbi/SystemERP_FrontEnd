import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Conges } from 'src/app/Model/conges/conges';

@Injectable({
  providedIn: 'root'
})
export class CongesService {

  constructor(private http: HttpClient) { }
  insertData(data: Conges) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post('http://localhost:8000/api/conge/addConge', data, { headers })
  }

  AcceptCongé(id: number) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.put('http://localhost:8000/api/conge/accepter/' + id, {}, { headers })
  }
  refuseCongé(id: number) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.put('http://localhost:8000/api/conge/refuser/' + id, {}, { headers })
  }


  getResultByUserId(id: number) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/conge/getResultByUserId/' + id, { headers })
  }

  getCongéNotAccepted() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/conge/getCongeNotAccepted', { headers })
  }
  getCongéAccepted() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/conge/getCongeAccepted', { headers })
  }
  getCongéAttente() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get('http://localhost:8000/api/conge/getCongeAttente', { headers })
  }



}
