import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Mate from '../models/Mate';

@Injectable({
  providedIn: 'root'
})
export class MatesServices {
  apiURL= "http://localhost:3000/mates"

  constructor(private http:HttpClient){}


  get(){
    return this.http.get<Mate[]>(this.apiURL);
  }

  getXid(id:string){
    return this.http.get<Mate>(`${this.apiURL}/${id}`)
  }

  post(mate:Mate){
    return this.http.post<Mate>(this.apiURL,mate)
  }

  put(mate:Mate){
    return this.http.put<Mate>(`${this.apiURL}/${mate.id}`, mate)
  }

  delete(id:string){
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }

}
