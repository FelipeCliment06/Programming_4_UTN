import { Component, OnInit } from '@angular/core';
import Cuchillo from '../../models/Cuchillo';
import { RouterLink } from "@angular/router";
import { CuchillosService } from '../../services/cuchillos-service';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{

  cuchillos:Cuchillo[]=[];


  constructor(private cuchilloServ:CuchillosService){}

  ngOnInit(): void {
    this.getCuchillos();
  }


  getCuchillos(){

    this.cuchilloServ.get().subscribe({
      next:(data)=>{
        this.cuchillos=data
      },
      error:(error)=>{
        alert(error.message
        )
      }
    })

  }


  DeleteCuchillo(id:string){
    if(!confirm("estas seguro de eliminar el cuchillo?")){return}
    
    this.cuchilloServ.delete(id).subscribe({
      next:()=>{
        alert("cuchillo eliminado con exito")
        this.getCuchillos();
      },
      error:(error)=>{
        alert(error.message)
      },
    })

  }

}
