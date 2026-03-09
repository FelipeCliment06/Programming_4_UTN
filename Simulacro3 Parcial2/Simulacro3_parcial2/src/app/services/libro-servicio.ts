import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Libro from '../models/Libro';

@Injectable({
  providedIn: 'root'
})
export class LibroServicio {
  apiURL="http://localhost:3000/libros";

  constructor(private http: HttpClient){}


  get(){
    return this.http.get<Libro[]>(this.apiURL)
  }

  getXid(id:string){
    return this.http.get<Libro>(`${this.apiURL}/${id}`)
  }

  post(libro:Libro){
    return this.http.post<Libro>(this.apiURL,libro)
  }

  put(libro: Libro){
    return this.http.put<Libro>(`${this.apiURL}/${libro.id}`, libro)
  }

  delete(id:string){
    return this.http.delete<void>(`${this.apiURL}/${id}`)
  }

}
