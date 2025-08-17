import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Movies } from "./component/movies/movies";
import { Navbar } from "./navbar/navbar";
import { Series } from "./component/series/series";
import { Welcome } from './welcome/welcome';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Movies, Navbar, Series, Welcome],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
