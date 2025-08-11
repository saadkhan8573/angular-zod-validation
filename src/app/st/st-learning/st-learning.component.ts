import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Required for async pipe
import { Store } from '@ngrx/store';
import {
  ContactState,
  submitContactForm,
  updateContactForm,
} from '../../store/contact.actions';

@Component({
  selector: 'app-st-contact-form',
  standalone: true, // Add this since it’s standalone
  imports: [CommonModule], // Import CommonModule for async pipe
  template: `
    <input
      id="simple-input"
      [value]="(formData$ | async)?.name || ''"
      (input)="onInputChange($event)"
      placeholder="Type here..."
    />
    <button (click)="submit()">Submit</button>
  `,
})
export class StLearningComponent {
  private store: Store<{ contact: ContactState }> = inject(
    Store<{ contact: ContactState }>
  );

  // Selectors for reactive state
  formData$ = this.store.select((state) => state.contact.formData);
  isSubmitting$ = this.store.select((state) => state.contact.isSubmitting);
  submitError$ = this.store.select((state) => state.contact.submitError);

  onInputChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.store.dispatch(updateContactForm({ field: 'name', value }));
  }

  updateField(field: string, value: string) {
    this.store.dispatch(updateContactForm({ field, value }));
  }

  submit() {
    this.formData$.subscribe((value: any) => console.log(value, 'Banka Ustad'));
    this.store.dispatch(submitContactForm());
  }
}
