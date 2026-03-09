import { Component, OnInit } from '@angular/core';
import Rutina from '../../models/Rutina';
import { RutinaService } from '../../services/rutina-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { routes } from '../../app.routes';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  rutina?:Rutina

  constructor(private rutinaServ:RutinaService, private route:ActivatedRoute, private router: Router){}

  ngOnInit(): void {
    
    const id= this.route.snapshot.params['id']

    this.rutinaServ.getXid(id).subscribe({
      next:(data)=>{
        this.rutina=data
      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }


  deleteRutina(id:string){

    if(!confirm("Estas seguro de eliminar la rutina?")){return}

    this.rutinaServ.delete(id).subscribe({
      next:()=>{
        alert("rutina eliminada con exito")
        this.router.navigate(['/list'])
      },
      error:(error)=>{
        alert(error.message)
      }
    })

  }

}
