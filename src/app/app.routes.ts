import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Movies } from './component/movies/movies';
import { Series } from './component/series/series';
import { Welcome } from './welcome/welcome';
import { Home } from './home/home';

export const routes: Routes = 
[
    {path:"",component:Welcome},
    {path:"home",component:Home},
    {path:"movies",component:Movies},
    {path:"series",component:Series},
    {path:"**", component:Welcome}
];
