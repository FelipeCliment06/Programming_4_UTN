import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { HttpService } from '../../servicio/http-service';
import Teacher from '../../models/Teacher';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {

  teacher !: Teacher

  constructor(private route : ActivatedRoute, private http: HttpService){

  }

  ngOnInit(): void {
    this.teacher={id:'', name: '', age:0, description:''}
    const id = this.route.snapshot.params['id']
    this.http.getDetail(id).subscribe({
      next : (data)=>{ this.teacher=data},
      error: (e) => {alert('salio mal')}
    })
  }



}
