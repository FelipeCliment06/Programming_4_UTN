import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Termo from '../models/Termo';

@Injectable({
  providedIn: 'root',
})
export class TermosService {
  
  apiURL="http://localhost:3000/termos"

  constructor(private http: HttpClient  ){}


  get(){
    return this.http.get<Termo[]>(this.apiURL)
  }

  getXid(id:string){
    return this.http.get<Termo>(`${this.apiURL}/${id}`)
  }


  post(termo:Termo){
    return this.http.post<Termo>(this.apiURL,termo)
  }

  put(termo:Termo){
    return this.http.put<Termo>(`${this.apiURL}/${termo.id}`,termo)
  }

  delete(id:string){
    return this.http.delete<void>(`${this.apiURL}/${id}`)
  }

}
