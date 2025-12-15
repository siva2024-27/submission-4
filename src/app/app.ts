import { Component, signal } from '@angular/core';
import { email } from '@angular/forms/signals';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 collegename="Amal jyothi college of engineering"
  person={
    name:'Sivaganga',
    email:'sivaganga@123',
    contactno:'77777777',
  }
  protected readonly title = signal('Project2');
}
