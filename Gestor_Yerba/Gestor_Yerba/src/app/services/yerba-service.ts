import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Yerba from '../models/Yerba';

@Injectable({
  providedIn: 'root',
})
export class YerbaService {

  apiURL="http://localhost:3000/yerbas";


  constructor(private http: HttpClient){}

  get(){
    return this.http.get<Yerba[]>(this.apiURL)
  }

  getXid(id:string){
    return this.http.get<Yerba>(`${this.apiURL}/${id}`)
  }

  post(yerba:Yerba){
    return this.http.post<Yerba>(this.apiURL,yerba)
  }

  put(yerba:Yerba){
    return this.http.put<Yerba>(`${this.apiURL}/${yerba.id}`,yerba)
  }

  delete(id:string){
    return this.http.delete<void>(`${this.apiURL}/${id}`)
  }
  
}
