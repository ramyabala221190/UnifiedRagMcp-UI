import { Component } from '@angular/core';
import { Navigation } from '../navigation/navigation';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Navigation,RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
