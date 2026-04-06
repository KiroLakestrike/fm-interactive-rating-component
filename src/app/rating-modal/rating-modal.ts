import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';

interface RatingData {
  rating: string;
}

@Component({
  selector: 'app-rating-modal',
  imports: [FormField],
  templateUrl: './rating-modal.html',
  styleUrl: './rating-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatingModal {
  formSubmitted:boolean = false;
  ratingModel: WritableSignal<RatingData> = signal<RatingData>({
    rating: '',
  });

  ratingForm = form(this.ratingModel, (schemaPath) => {
    required(schemaPath.rating);
  });

  protected onSubmit($event: SubmitEvent) {
    $event.preventDefault();
    this.formSubmitted = true
  }
}
