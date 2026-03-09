import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Rutina from '../models/Rutina';

@Injectable({
  providedIn: 'root',
})
export class RutinaService {

  apiURL="http://localhost:3000/routines"

  constructor(private http:HttpClient){}


  get(){
    return this.http.get<Rutina[]>(this.apiURL)
  }

  getXid(id:string){
    return this.http.get<Rutina>(`${this.apiURL}/${id}`)
  }

  post(rutina: Rutina){
    return this.http.post<Rutina>(this.apiURL,rutina)
  }

  put(rutina:Rutina){
    return this.http.put<Rutina>(`${this.apiURL}/${rutina.id}`, rutina)
  }
  
    delete(id:string){
    return this.http.delete<void>(`${this.apiURL}/${id}`)
  }

}
