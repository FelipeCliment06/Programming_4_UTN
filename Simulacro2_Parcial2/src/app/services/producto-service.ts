import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Producto from '../model/Producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  
  readonly apiUrl="http://localhost:3000/productos"

  constructor(private http:HttpClient){}

  get(){
    return  this.http.get<Producto[]>(this.apiUrl)
  }

  getXid(id:string){
    return this.http.get<Producto>(`${this.apiUrl}/${id}`)
  }

  post(product: Producto){
    return this.http.post<Producto>(this.apiUrl, product)
  }

  put(product:Producto){
    return this.http.put<Producto>(`${this.apiUrl}/${product.id}`,product)
  }

  
  delete(id:string){
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }
}
