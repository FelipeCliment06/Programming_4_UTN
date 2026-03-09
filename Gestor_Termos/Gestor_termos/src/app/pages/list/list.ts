import { Component, OnInit } from '@angular/core';
import { TermosService } from '../../services/termos-service';
import Termo from '../../models/Termo';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{



  termos:Termo[]=[];

  hasId?:string;


  constructor(private termoServ:TermosService){}


  ngOnInit(): void {
    this.getTermos()
  }

  getTermos(){
    this.termoServ.get().subscribe({
      next:(data)=>{
        this.termos=data;
      },
      error:(error)=>{
        alert(error.message)
      }
    })
  }


  deleteTermo(id:string){

    if(!confirm("estas seguro de eliminar el termo?")){return}

    this.termoServ.delete(id).subscribe({
      next:()=>{
        alert("eliminado con exito");
        this.getTermos();
      },
      error:(error)=>{
        alert(error.message)
      }
    })


  }

}
