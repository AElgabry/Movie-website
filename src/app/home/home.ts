import { IBase } from '../Interfaces/ibase';
import { Database } from './../Services/database';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
private readonly database = inject(Database)
all:IBase[]=[]

ngOnInit(): void {
    this.getAll()
}

getAll():void
{
  this.database.getDatabase().subscribe({
    next:(ress)=>{this.all=ress.results},
    error:(ress)=>{console.log(ress);
    }
  })
}
}
