import { Database } from './../../Services/database';
import { Component, inject, OnInit } from '@angular/core';
import { IBase } from '../../Interfaces/ibase';

@Component({
  selector: 'app-movies',
  imports: [],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies implements OnInit {
private readonly database= inject(Database)
movies:IBase[]=[]

ngOnInit(): void {
  this.getMovies()
}
getMovies()
{
  this.database.getMovies().subscribe({
    next:(res)=>{this.movies = res.results},
    error:(err)=>{console.log(err)}
  })
  
}
}
