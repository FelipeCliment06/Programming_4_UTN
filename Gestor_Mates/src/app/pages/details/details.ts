import { Component, OnInit } from '@angular/core';
import { MatesServices } from '../../services/mates-services';
import { ActivatedRoute } from '@angular/router';
import Mate from '../../models/Mate';
import { routes } from '../../app.routes';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit{

  mate?:Mate;

  constructor(private mateServ:MatesServices, private route:ActivatedRoute){

  }

  ngOnInit(): void {
    
    const id=this.route.snapshot.params['id']

    this.mateServ.getXid(id).subscribe({
      next:(data)=>{
        this.mate=data;

      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }


}
