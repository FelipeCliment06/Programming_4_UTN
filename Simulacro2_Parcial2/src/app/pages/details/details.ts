import { Component, OnInit } from '@angular/core';
import Producto from '../../model/Producto';
import { ProductoService } from '../../services/producto-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  product?: Producto;

  constructor(private productServ:ProductoService, private route: ActivatedRoute){

  }

  ngOnInit(): void {

    const id=this.route.snapshot.params['id']
    this.productServ.getXid(id).subscribe({
      next:(data)=>{
        this.product=data;
      },
      error:(error)=>{
        alert(error.message)
      },
    })
    
  }

}
