import { Component, OnInit } from '@angular/core';
import Equipo from '../../models/Equipo';
import { ServiceEquipo } from '../../services/service-equipo';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  equipo?: Equipo;

  constructor(private equipoServ : ServiceEquipo, private route : ActivatedRoute){}


  ngOnInit(): void {
    const id = this.route.snapshot.params['id']
    this.equipoServ.getXid(id).subscribe({
      next: (data)=>{
        this.equipo=data
      },
      error: (error)=>{
        alert(error.message)
      }
    })
    
  }

}
