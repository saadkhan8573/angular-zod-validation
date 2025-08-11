// dynamic-form-validation.service.ts
import { Injectable } from '@angular/core';
import { FormGroup, FormArray } from '@angular/forms';
import { z } from 'zod';
import { Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DynamicFormValidationService {
  private errors: { [key: string]: string | null } = {};
  private displayErrors: { [key: string]: string | null } = {};
  private subscriptions: Subscription[] = [];

  initializeFormValidation<T>(schema: z.ZodObject<any>, form: FormGroup): void {
    this.errors = {};
    this.displayErrors = {};
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];

    const fieldsArray = form.get('fields') as FormArray;
    fieldsArray.controls.forEach((control, index) => {
      const valueControl = control.get('value');
      if (valueControl) {
        this.subscribeToControl(valueControl, `field-${index}`, schema);
      }
    });

    fieldsArray.valueChanges.subscribe(() => {
      this.resubscribeToFields(schema, fieldsArray);
    });
  }

  private subscribeToControl(
    control: any,
    fieldKey: string,
    schema: z.ZodObject<any>
  ): void {
    const sub = control.valueChanges.subscribe((value: any) => {
      this.validateField(schema, fieldKey, value);
      if (control.touched) {
        this.updateDisplayErrors(fieldKey);
      }
    });
    this.subscriptions.push(sub);
  }

  private resubscribeToFields(
    schema: z.ZodObject<any>,
    fieldsArray: FormArray
  ): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];
    fieldsArray.controls.forEach((control, index) => {
      const valueControl = control.get('value');
      if (valueControl) {
        this.subscribeToControl(valueControl, `field-${index}`, schema);
      }
    });
  }

  validateField<T>(schema: z.ZodObject<any>, field: string, value: any): void {
    try {
      schema.shape.fields.element.shape.value.parse(value);
      this.errors[field] = null;
    } catch (error) {
      if (error instanceof z.ZodError) {
        this.errors[field] = error.errors[0].message;
      }
    }
  }

  updateDisplayErrors(field: string): void {
    this.displayErrors[field] = this.errors[field];
  }

  validateAllFields<T>(schema: z.ZodObject<any>, form: FormGroup): boolean {
    try {
      schema.parse(form.value);
      this.errors = {};
      this.displayErrors = {};
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        this.errors = {};
        this.displayErrors = {};
        error.errors.forEach((err) => {
          const fieldPath = err.path.join('-');
          this.errors[fieldPath] = err.message;
          this.displayErrors[fieldPath] = err.message;
        });
        return false;
      }
      return false;
    }
  }

  getDisplayErrors(): { [key: string]: string | null } {
    return { ...this.displayErrors };
  }

  hasErrors(): boolean {
    return Object.values(this.errors).some((error) => error !== null);
  }

  cleanup(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];
    this.errors = {};
    this.displayErrors = {};
  }
}
