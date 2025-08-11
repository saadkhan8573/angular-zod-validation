// dynamic-form.component.ts
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  FormArray,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { z } from 'zod';
import { DynamicFormInputComponent } from '../dy-form-input/dy-form-input.component';
import { ErrorMessageComponent } from '../form-error/form-error.component';
import { DynamicFormValidationService } from './d-form-validation.service';

// Schema with FormArray of objects
const dynamicSchema = z.object({
  fields: z.array(
    z.object({
      value: z
        .string()
        .min(1, 'Field cannot be empty')
        .nonempty('Field is required'),
    })
  ),
});

type DynamicFormData = z.infer<typeof dynamicSchema>;

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DynamicFormInputComponent,
    ErrorMessageComponent,
  ],
  template: `
    <div class="form-container">
      <form
        [formGroup]="contactForm"
        (ngSubmit)="onSubmit()"
        class="contact-form"
      >
        <h2>Dynamic Form</h2>

        <div formArrayName="fields">
          @for (control of fields.controls; let i = $index; track i) {
          <div [formGroupName]="i">
            <dynamic-app-input
              [formGroup]="fields.controls[i]"
              [controlName]="'value'"
              [label]="'Field ' + (i + 1)"
              [id]="i.toString()"
              [placeholder]="'Enter field ' + (i + 1)"
              [hasError]="!!validationService.getDisplayErrors()['field-' + i]"
            ></dynamic-app-input>
            <app-error-message
              [errorMessage]="
                validationService.getDisplayErrors()['field-' + i]
              "
            ></app-error-message>
          </div>
          }
        </div>

        <div class="actions">
          <button type="button" (click)="addField()">Add Field</button>
          <button
            type="submit"
            [disabled]="isSubmitting || validationService.hasErrors()"
          >
            {{ isSubmitting ? 'Submitting...' : 'Submit' }}
          </button>
        </div>

        @if (submitError) {
        <div class="error-message">{{ submitError }}</div>
        }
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

      .actions {
        display: flex;
        justify-content: space-between;
        margin-top: 1rem;
      }

      .error-message {
        color: #e74c3c;
        text-align: center;
        font-size: 0.9rem;
        margin-top: 1rem;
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
export class DynamicFormComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  public validationService = inject(DynamicFormValidationService);
  contactForm: FormGroup = this.fb.group({
    fields: this.fb.array([]),
  });
  submitError: string = '';
  isSubmitting: boolean = false;

  constructor() {
    (this.contactForm as any).schema = dynamicSchema;
  }

  // Type the FormArray to contain FormGroups
  get fields(): FormArray<FormGroup> {
    return this.contactForm.get('fields') as FormArray<FormGroup>;
  }

  ngOnInit() {
    this.validationService.initializeFormValidation(
      dynamicSchema,
      this.contactForm
    );
    this.addField();
  }

  ngOnDestroy() {
    this.validationService.cleanup();
  }

  addField() {
    this.fields.push(
      this.fb.group({
        value: [''],
      })
    );
    this.validationService.initializeFormValidation(
      dynamicSchema,
      this.contactForm
    );
  }

  onSubmit() {
    this.submitError = '';
    this.isSubmitting = true;

    this.contactForm.markAllAsTouched();
    const isValid = this.validationService.validateAllFields(
      dynamicSchema,
      this.contactForm
    );

    if (!isValid) {
      this.submitError = 'Please fix the errors above before submitting.';
      this.isSubmitting = false;
      return;
    }

    console.log('Form Submitted!', this.contactForm.value);
    setTimeout(() => {
      this.contactForm.reset();
      this.fields.clear();
      this.addField();
      this.isSubmitting = false;
    }, 1000);
  }
}
