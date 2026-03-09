import { Component, OnInit } from '@angular/core';
import Libro from '../../models/Libro';
import { LibroServicio } from '../../services/libro-servicio';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit{


  libro?:Libro

  constructor(private libroServ:LibroServicio, private route:ActivatedRoute){}

  ngOnInit(): void {
  
    const id= this.route.snapshot.params['id']

    this.libroServ.getXid(id).subscribe({
      next:(data)=>{
        this.libro=data
      },
      error:(error)=>{
        alert(error.message)
      },
    })
    
  }


}
