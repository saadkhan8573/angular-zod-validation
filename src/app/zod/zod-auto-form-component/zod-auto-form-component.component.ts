// contact-form.component.ts
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { z } from 'zod';
import { Subscription } from 'rxjs';
import { InputComponent } from '../zod-auto-form-input/zod-auto-form-input.component';
import { TextareaComponent } from '../zod-auto-text-area/zod-auto-text-area.component';
import { ErrorMessageComponent } from '../zod-auto-form-error/zod-auto-form-error.component';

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
  selector: 'zod-auto-app-contact-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    TextareaComponent,
    ErrorMessageComponent,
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
          [hasError]="!!errors['name']"
          (blur)="validateField('name')"
        ></app-input>
        <zod-app-error-message
          [errorMessage]="errors['name']"
        ></zod-app-error-message>

        <app-input
          [formGroup]="contactForm"
          controlName="email"
          label="Email"
          type="email"
          id="email"
          placeholder="Enter your email"
          [hasError]="!!errors['email']"
          (blur)="validateField('email')"
        ></app-input>
        <zod-app-error-message
          [errorMessage]="errors['email']"
        ></zod-app-error-message>

        <app-textarea
          [formGroup]="contactForm"
          controlName="message"
          label="Message"
          id="message"
          placeholder="Your message here"
          [hasError]="!!errors['message']"
          (blur)="validateField('message')"
        ></app-textarea>
        <zod-app-error-message
          [errorMessage]="errors['message']"
        ></zod-app-error-message>

        <div class="submit-section">
          @if (submitError) {
          <div class="error-message">{{ submitError }}</div>
          }
          <button type="submit" [disabled]="isSubmitting || hasErrors()">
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
export class ZodContactFormComponent implements OnInit {
  contactForm: FormGroup;
  submitError: string = '';
  isSubmitting: boolean = false;
  errors: { [key: string]: string | null } = {
    name: null,
    email: null,
    message: null,
  };
  private subscriptions: Subscription[] = [];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: [''],
      email: [''],
      message: [''],
    });
  }

  ngOnInit() {
    // Automate validation for each field using valueChanges
    Object.keys(this.contactForm.controls).forEach((field) => {
      const control = this.contactForm.get(field);
      if (control) {
        const sub = control.valueChanges.subscribe((value) => {
          this.validateField(field as keyof ContactFormData);
        });
        this.subscriptions.push(sub);
      }
    });
  }

  ngOnDestroy() {
    // Clean up subscriptions
    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }

  validateField(field: keyof ContactFormData) {
    const value = this.contactForm.get(field)?.value;
    try {
      contactSchema.shape[field].parse(value);
      this.errors[field] = null;
    } catch (error) {
      if (error instanceof z.ZodError) {
        this.errors[field] = error.errors[0].message;
      }
    }
  }

  validateAllFields() {
    try {
      contactSchema.parse(this.contactForm.value);
      this.errors = { name: null, email: null, message: null };
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        this.errors = { name: null, email: null, message: null };
        error.errors.forEach((err) => {
          const field = err.path[0] as keyof ContactFormData;
          this.errors[field] = err.message;
        });
        return false;
      }
      return false;
    }
  }

  hasErrors(): boolean {
    return Object.values(this.errors).some((error) => error !== null);
  }

  onSubmit() {
    this.submitError = '';
    this.isSubmitting = true;

    this.contactForm.markAllAsTouched();
    const isValid = this.validateAllFields();

    if (!isValid) {
      this.submitError = 'Please fix the errors above before submitting.';
      this.isSubmitting = false;
      return;
    }

    setTimeout(() => {
      console.log('Form Submitted!', this.contactForm.value);
      this.contactForm.reset();
      this.errors = { name: null, email: null, message: null };
      this.isSubmitting = false;
    }, 1000);
  }
}
