// dynamic-form-input.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { DynamicFormValidationService } from '../dy-str-form-component/dy-form-validation.service';

@Component({
  selector: 'dynamic-app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-group">
      <label [for]="id">{{ label }}</label>
      <input
        [type]="type"
        [id]="id"
        [formControl]="control"
        [placeholder]="placeholder"
        [class.invalid]="hasError"
        (blur)="onBlur()"
      />
    </div>
  `,
  styles: [
    `
      .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
      }

      label {
        color: #34495e;
        font-weight: 600;
        font-size: 0.9rem;
      }

      input {
        padding: 0.8rem;
        border: 2px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        transition: all 0.3s ease;
      }

      input:focus {
        outline: none;
        border-color: #3498db;
        box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
      }

      input.invalid {
        border-color: #e74c3c;
      }
    `,
  ],
})
export class DyStrFormInputComponent {
  @Input({ required: true }) control!: FormControl;
  @Input() label: string = 'Field';
  @Input() type: string = 'text';
  @Input() id: string = '';
  @Input() placeholder: string = 'Enter value';
  @Input() hasError: boolean = false;

  constructor(private validationService: DynamicFormValidationService) {}

  onBlur() {
    this.control.markAsTouched();
    this.validationService.validateField(
      (this.control.parent?.parent as any)?.schema,
      `field-${this.id}`,
      this.control.value
    );
    this.validationService.updateDisplayErrors(`field-${this.id}`);
  }
}
