import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Teacher from '../models/Teacher';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  
  readonly API_URL = "http://localhost:3000/profes"

  constructor(private http : HttpClient){}


  getTeacher(){
    return this.http.get<Teacher[]>(this.API_URL)
  }

  getDetail(id : string){
        return this.http.get<Teacher>(`${this.API_URL}/${id}`)


  }

  postTeacher(t : Teacher){
    return this.http.post<Teacher>(this.API_URL,t)
  }

  deleteTeacher(id: string){
    return this.http.delete<void>(`${this.API_URL}/${id}`)
  }

  updateTeacher(t : Teacher){
    return this.http.put<Teacher>(`${this.API_URL}/${t.id}`, t)
  }


  
}
