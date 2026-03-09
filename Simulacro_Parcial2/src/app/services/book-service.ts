import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Book from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  
  readonly apiURL='http://localhost:3000/books';

  constructor(private http: HttpClient){}

  get(){
    return this.http.get<Book[]>(this.apiURL);
  }

  getXid(id: string){
    return this.http.get<Book>(`${this.apiURL}/${id}`);
  }

  post(book:Book){
    return this.http.post<Book>(this.apiURL, book);
  }

  put(book: Book){
    return this.http.put<Book>(`${this.apiURL}/${book.id}`, book);
  }

  delete(id:string){
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }


}
