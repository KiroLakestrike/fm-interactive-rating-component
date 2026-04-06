import { Component, signal } from '@angular/core';
import { RatingModal } from './rating-modal/rating-modal';

@Component({
  selector: 'app-root',
  imports: [RatingModal],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('fm-interactive-rating-component');


}
