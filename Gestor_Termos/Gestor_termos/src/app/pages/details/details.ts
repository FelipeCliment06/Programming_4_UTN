import { Component, OnInit } from '@angular/core';
import Termo from '../../models/Termo';
import { TermosService } from '../../services/termos-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {


  termo?:Termo


  constructor(private termoServ: TermosService, private route: ActivatedRoute){}

  ngOnInit(): void {
    
    const id=this.route.snapshot.params['id']

    this.termoServ.getXid(id).subscribe({
      next:(data)=>{
        this.termo=data;
      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }


}
