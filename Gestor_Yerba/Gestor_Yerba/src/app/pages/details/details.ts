import { Component, OnInit } from '@angular/core';
import Yerba from '../../models/Yerba';
import { YerbaService } from '../../services/yerba-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  yerba?:Yerba


  constructor(private yerbaSerb:YerbaService,private route:ActivatedRoute){

  }

  ngOnInit(): void {

    const id=this.route.snapshot.params['id']

    this.yerbaSerb.getXid(id).subscribe({
      next:(data)=>{
        this.yerba=data
      },
      error:(error)=>{
        alert(error.message)
      }
    })


    
  }
}
