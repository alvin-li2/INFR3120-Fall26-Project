import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './partials/footer/footer';
import { Header } from './partials/header/header';
import { MainNav } from './partials/main-nav/main-nav';

@Component({
  imports: [RouterOutlet, Footer, Header, MainNav],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('HomeHub');
}
