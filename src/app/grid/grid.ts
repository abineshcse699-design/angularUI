import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './grid.html',
  styleUrls: ['./grid.css']
})
export class Grid {
  products=[

    {sku:1,name:'iphone',price:889.9,image:'./pai.jpg'},

    {sku:1,name:'iphone',price:889.9,image:'./pai.jpg'},

    {sku:1,name:'iphone',price:889.9,image:'./pai.jpg'},

  ]


}
