import { Component } from '@angular/core';
import { Lista } from './lista/lista';
import { Ogloszenia } from './ogloszenia/ogloszenia';
import { Form } from './form/form'
@Component({
  
  selector: 'app-root',
  imports: [Lista,Ogloszenia,Form],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = "Aplikacja"
}
