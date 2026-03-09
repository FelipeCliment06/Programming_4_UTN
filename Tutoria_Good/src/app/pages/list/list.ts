import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../servicio/http-service';
import Teacher from '../../models/Teacher';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List implements OnInit{


  listado !: Teacher []

  constructor(private http : HttpService){}

  ngOnInit(): void {
    this.listado = []
    this.getTeachers()
  }

  getTeachers(){
    this.http.getTeacher().subscribe({
      next: (data) => {this.listado = data},
      error: (e) => {alert('che, salio mal')}
    })
  }

}
