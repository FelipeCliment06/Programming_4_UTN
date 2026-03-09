import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../services/producto-service';
import { RouterLink } from "@angular/router";
import Producto from '../../model/Producto';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {

  products:Producto[]=[];

  constructor(private productServ: ProductoService){}

  ngOnInit(): void {
    this.getProductos()
  }



  getProductos(){
    this.productServ.get().subscribe({
      next:(data)=>{
        this.products=data
      },
      error:(error)=>{
        alert(error.messge)
      }
    })
  }
  
  
  deleteProduct(id:string){
    if(!confirm("estas seguro de eliminar este producto?")){return}
    
    this.productServ.delete(id).subscribe({
      next:()=>{
        alert("Product eliminado")
        this.getProductos()
      },
      error:(error)=>{
        alert(error.messge)
      },
    })

  }

}
