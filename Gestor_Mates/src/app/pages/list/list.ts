import { Component, OnInit } from '@angular/core';
import Mate from '../../models/Mate';
import { RouterLink } from "@angular/router";
import { MatesServices } from '../../services/mates-services';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {

  mates:Mate[]=[]

  constructor(private mateServ:MatesServices){}

  ngOnInit(): void {
    this.getMates();
  }


  getMates(){
    this.mateServ.get().subscribe({
      next:(data)=>{
        this.mates=data
      },
      error:(error)=>{
        alert(error.message)
      }
    })
  }

  deleteMates(id:string){
    if(!confirm("estas seguro de eliminar este mate?")){return}
    this.mateServ.delete(id).subscribe({
      next:()=>{
        alert("mate eliminado con exito")
        this.getMates();
      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }


}

