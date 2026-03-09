import { Component, OnInit } from '@angular/core';
import Equipo from '../../models/Equipo';
import { ServiceEquipo } from '../../services/service-equipo';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{

  equipos: Equipo[]=[];

  constructor(private equipoServ: ServiceEquipo){

  }

  ngOnInit(): void {
    this.getEquipos();
  }

  getEquipos(){
    this.equipoServ.get().subscribe({
      next: (data)=>{
        this.equipos=data;
      }, 
      error:(error)=>{
        alert(error.message)
      }
    })
  }

  deleteE(id:string){
    this.equipoServ.delete(id).subscribe({
      next: ()=> {
        this.getEquipos()
      },
      error:(error)=>{
        alert(error.message);
      }
    });
  }
}
