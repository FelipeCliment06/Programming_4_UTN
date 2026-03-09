import { Component, OnInit } from '@angular/core';
import Jersey from '../../models/Jersey';
import { TShirtService } from '../../services/t-shirt-service';
import {RouterLink } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{

  jerseys:Jersey[]=[]

  constructor(private jerseyServ:TShirtService){}

  ngOnInit(): void {
    this.getJersey()
  }


  getJersey(){
    this.jerseyServ.get().subscribe({
      next:(data)=>{
        this.jerseys=data
      },
      error:(error)=>{
        alert(error.message)
      }
    })
  }

  deleteJersey(id:string){
    if(!confirm("Are you sure to delete this jersey")){return}
    this.jerseyServ.delete(id).subscribe({
      next:()=>{
        alert("jersey deleted succefully")
        this.getJersey();
      },
      error:(error)=>{
        alert(error.message)
      },
    })

  }





}
