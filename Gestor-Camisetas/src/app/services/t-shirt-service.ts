import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Jersey from '../models/Jersey';

@Injectable({
  providedIn: 'root'
})
export class TShirtService {

  readonly apiUrl = "http://localhost:3000/jerseys";

  constructor(private http:HttpClient) {}


  get(){
    return this.http.get<Jersey[]>(this.apiUrl);
  }

  getXid(id : string){
    return this.http.get<Jersey>(`${this.apiUrl}/${id}`);
  }

  post(jersey:Jersey){
    return this.http.post<Jersey>(this.apiUrl,jersey)
  }

  put(jersey:Jersey){
    return this.http.put<Jersey>(`${this.apiUrl}/${jersey.id}`,jersey);
  }

  delete(id:string){
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  
}
