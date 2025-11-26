import { Component, signal } from '@angular/core';
import {  RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { Grid } from './grid/grid';


@Component({
  selector: 'app-root',
  imports: [Navbar,Hero,Grid],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('angularprac');
  url1="./assets/.jpg"
}
