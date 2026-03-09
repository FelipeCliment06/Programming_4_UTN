import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Equipo from '../models/Equipo';

@Injectable({
  providedIn: 'root'
})
export class ServiceEquipo {
  
  readonly apiURL='http://localhost:3001/equipos';

  constructor(private http: HttpClient){}

  get(){
    return this.http.get<Equipo[]>(this.apiURL);
  }

  getXid(id:string){
    return this.http.get<Equipo>(`${this.apiURL}/${id}`);
  }

  post(equipo: Equipo){
    return this.http.post<Equipo>(this.apiURL ,equipo);
  }

  put(equipo:Equipo){
    return this.http.put<Equipo>(`${this.apiURL}/${equipo.id}`, equipo);
  }
  

  delete(id: string){
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
  
}
