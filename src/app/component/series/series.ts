import { Component, inject, OnInit } from '@angular/core';
import { IBase } from '../../Interfaces/ibase';
import { Database } from '../../Services/database';

@Component({
  selector: 'app-series',
  imports: [],
  templateUrl: './series.html',
  styleUrl: './series.css'
})
export class Series implements OnInit {
private readonly database = inject(Database)
series:IBase[]=[]

ngOnInit(): void {
    this.getser()
}
getser():void
{
  this.database.getSeries().subscribe(
    {
      next:(ress)=> {this.series=ress.results
      },
      error:(ress)=>{console.log(ress);
      }
    })
}
}
