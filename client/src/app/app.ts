import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SuvicharComponent } from './components/suvichar/suvichar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SuvicharComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('client');

}
