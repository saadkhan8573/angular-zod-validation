// contact-form.component.ts
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { z } from 'zod';
import { FormValidationService } from './form-validation.service';
import { ServiceFormTextAreaComponent } from '../service-form-text-area/service-form-text-area.component';
import { ServiceFormInputComponent } from '../service-form-input/service-form-input.component';
import { ServiceFormErrorComponent } from '../service-form-error/service-form-error.component';
import { Store } from '@ngrx/store';
import { ContactState, submitServiceForm } from '../../store/contact.actions';

// Define Zod schema
const contactSchema = z.object({
  name: z
    .string()
    .min(3, 'Minimum 3 characters required')
    .nonempty('Name is required'),
  email: z.string().email('Invalid email format').nonempty('Email is required'),
  message: z
    .string()
    .min(10, 'Minimum 10 characters required')
    .nonempty('Message is required'),
});

type ContactFormData = z.infer<typeof contactSchema>;

@Component({
  selector: 'service-app-contact-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ServiceFormInputComponent,
    ServiceFormTextAreaComponent,
    ServiceFormErrorComponent,
  ],
  template: `
    <div class="form-container">
      <form
        [formGroup]="contactForm"
        (ngSubmit)="onSubmit()"
        class="contact-form"
      >
        <h2>Contact Us</h2>

        <app-input
          [formGroup]="contactForm"
          controlName="name"
          label="Full Name"
          id="name"
          placeholder="Enter your full name"
          [hasError]="!!validationService.getDisplayErrors()['name']"
        ></app-input>
        <service-app-error-message
          [errorMessage]="validationService.getDisplayErrors()['name']"
        ></service-app-error-message>

        <app-input
          [formGroup]="contactForm"
          controlName="email"
          label="Email"
          type="email"
          id="email"
          placeholder="Enter your email"
          [hasError]="!!validationService.getDisplayErrors()['email']"
        ></app-input>
        <service-app-error-message
          [errorMessage]="validationService.getDisplayErrors()['email']"
        ></service-app-error-message>

        <app-textarea
          [formGroup]="contactForm"
          controlName="message"
          label="Message"
          id="message"
          placeholder="Your message here"
          [hasError]="!!validationService.getDisplayErrors()['message']"
        ></app-textarea>
        <service-app-error-message
          [errorMessage]="validationService.getDisplayErrors()['message']"
        ></service-app-error-message>

        <div class="submit-section">
          @if (submitError) {
          <div class="error-message">{{ submitError }}</div>
          }
          <button type="submit" [disabled]="isSubmitting">
            <!-- [disabled]="isSubmitting || validationService.hasErrors()" -->
            {{ isSubmitting ? 'Submitting...' : 'Submit' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [
    `
      .form-container {
        max-width: 500px;
        margin: 2rem auto;
        padding: 2rem;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        border-radius: 15px;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
      }

      .contact-form {
        display: flex;
        flex-direction: column;
      }

      h2 {
        text-align: center;
        color: #2c3e50;
        margin-bottom: 2rem;
        font-family: 'Arial', sans-serif;
      }

      .submit-section {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .error-message {
        color: #e74c3c;
        text-align: center;
        font-size: 0.9rem;
      }

      button {
        padding: 0.8rem 2rem;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
        width: 200px;
      }

      button:hover:not(:disabled) {
        background: #2980b9;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
      }

      button:disabled {
        background: #bdc3c7;
        cursor: not-allowed;
        opacity: 0.7;
      }
    `,
  ],
})
export class ServiceFormComponentComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private store: Store<{ contact: ContactState }> = inject(
    Store<{ contact: ContactState }>
  );

  // Selectors for reactive state
  public validationService = inject(FormValidationService); // Public for template access
  formData$ = this.store.select((state) => state.contact.formData);
  contactForm = this.fb.group({
    name: [''],
    email: [''],
    message: [''],
  });
  // contactForm: FormGroup;
  submitError: string = '';
  isSubmitting: boolean = false;

  constructor() {
    // Attach schema to form group for child components to access
    (this.contactForm as any).schema = contactSchema;
  }

  ngOnInit() {
    // Initialize validation with schema and form
    this.validationService.initializeFormValidation(
      contactSchema,
      this.contactForm
    );
  }

  ngOnDestroy() {
    // Cleanup subscriptions when component is destroyed
    this.validationService.cleanup();
  }

  onSubmit() {
    this.submitError = '';
    this.isSubmitting = true;

    this.contactForm.markAllAsTouched();
    const isValid = this.validationService.validateAllFields(
      contactSchema,
      this.contactForm
    );

    if (!isValid) {
      this.submitError = 'Please fix the errors above before submitting.';
      this.isSubmitting = false;
      return;
    }

    this.store.dispatch(submitServiceForm(this.contactForm.value));

    this.formData$.subscribe((val) => console.log({ banka: val }));

    setTimeout(() => {
      console.log('Form Submitted!', this.contactForm.value);
      this.contactForm.reset();
      this.isSubmitting = false;
    }, 1000);
  }
}
