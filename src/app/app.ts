import { Component, signal } from '@angular/core';
import { TravelFormComponent } from './registerForm/travel-form-component/travel-form-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TravelFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TravelRegistrer');
}
