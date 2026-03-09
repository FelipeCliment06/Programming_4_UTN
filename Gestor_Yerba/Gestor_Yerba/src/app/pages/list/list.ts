import { Component, OnInit } from '@angular/core';
import Yerba from '../../models/Yerba';
import { YerbaService } from '../../services/yerba-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {

  yerbas:Yerba[]=[]


  constructor(private yerbaServ:YerbaService){}

  ngOnInit(): void {
    this.getYerbas()

  }

  getYerbas(){
    this.yerbaServ.get().subscribe({
      next:(data)=>{
        this.yerbas=data
      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }

  deleteYerba(id:string){

    if(!confirm("Estas seguro de eliminar la yerba?")){return}

    this.yerbaServ.delete(id).subscribe({
      next:()=>{
        alert("yerba eliminada con exito")
        this.getYerbas();
      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }

}
