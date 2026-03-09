import { Component, OnInit } from '@angular/core';
import { LibroServicio } from '../../services/libro-servicio';
import Libro from '../../models/Libro';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{

  libros:Libro[]=[]



  constructor(private libroServ:LibroServicio){}


  ngOnInit(): void {
    this.getLibros()
  }


  getLibros(){

    this.libroServ.get().subscribe({
      next:(data)=>{
        this.libros=data
      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }

  EliminarLibro(id:string){

    this.libroServ.delete(id).subscribe({
      next:()=>{
        alert("estas seguro de eliminar este libro?")
        this.getLibros();
      },
      error:(error)=>{
        alert(error.message)
      },
    })

    

  }

}
