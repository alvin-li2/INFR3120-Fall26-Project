import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './partials/footer/footer';
import { Header } from './partials/header/header';
import { Router } from '@angular/router';


// Importing all Navbars
import { HomeNavbar } from './partials/navbar/home-navbar/home-navbar';
import { ProductNavbar } from './partials/navbar/product-navbar/product-navbar';
import { LoginNavbar } from './partials/navbar/login-navbar/login-navbar';

@Component({
  imports: [RouterOutlet, Footer, Header, HomeNavbar, ProductNavbar, LoginNavbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('HomeHub');
  constructor(public router: Router) {}
}
