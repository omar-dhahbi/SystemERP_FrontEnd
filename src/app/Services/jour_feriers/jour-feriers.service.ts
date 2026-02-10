import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JourFeriers } from 'src/app/Model/jour_feriers/jour-feriers';


@Injectable({
  providedIn: 'root'
})
export class JourFeriersService {

  constructor(private http: HttpClient) { }
  storeData(data: JourFeriers) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post('http://localhost:8000/api/JourFerier/store', data, { headers })
  }
  getAllData(pays: string) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.get(`http://localhost:8000/api/JourFerier/index/${pays}`, { headers });
  }

}
