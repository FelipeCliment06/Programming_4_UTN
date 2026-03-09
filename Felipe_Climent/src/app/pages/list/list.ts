import { Component, OnInit } from '@angular/core';
import Rutina from '../../models/Rutina';
import { RutinaService } from '../../services/rutina-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{

  rutinas: Rutina[]=[]



  constructor(private rutinaServ:RutinaService){}

  ngOnInit(): void {
    this.getRutinas();
  }


  getRutinas(){
    this.rutinaServ.get().subscribe({
      next:(data)=>{
        this.rutinas=data
      },
      error:(error)=>{
        alert(error)
      }
    })
  }
}
