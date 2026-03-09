import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Cuchillo from '../models/Cuchillo';

@Injectable({
  providedIn: 'root'
})
export class CuchillosService {

  apiURL="http://localhost:3000/cuchillos";

  constructor(private http:HttpClient){}

  get(){
    return this.http.get<Cuchillo[]>(this.apiURL);
  }

  getXid(id:string){
    return this.http.get<Cuchillo>(`${this.apiURL}/${id}`);
  }

  post(cuchi:Cuchillo){
    return this.http.post<Cuchillo>(this.apiURL,cuchi);
  }

  put(cuchi:Cuchillo){
    return this.http.put<Cuchillo>(`${this.apiURL}/${cuchi.id}`, cuchi)
  }

  delete(id:string){
    return this.http.delete<void>(`${this.apiURL}/${id}`)
  }

}
