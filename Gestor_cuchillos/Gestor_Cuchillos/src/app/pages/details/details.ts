import { Component, OnInit } from '@angular/core';
import Cuchillo from '../../models/Cuchillo';
import { CuchillosService } from '../../services/cuchillos-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  cuchillo?:Cuchillo;

  constructor(private cuchilloServ:CuchillosService, private route : ActivatedRoute){}

  ngOnInit(): void {
    
  const id=this.route.snapshot.params['id']

  this.cuchilloServ.getXid(id).subscribe({
    next:(data)=>{
      this.cuchillo=data
    },
    error:(error)=>{
      alert(error.message)
    }
  })


  }

}
