import { createAction, props } from '@ngrx/store';

export const updateContactForm = createAction(
  '[Contact Form] Update Form',
  props<{ field: string; value: string }>()
);
export const submitContactForm = createAction('[Contact Form] Submit Form');
export const submitServiceForm = createAction(
  '[Contact Form] Submit Form',
  props<any>()
);
export const submitSuccess = createAction('[Contact Form] Submit Success');

// contact.state.ts
export interface ContactState {
  formData: { name: string; email: string; message: string };
  isSubmitting: boolean;
  submitError: string;
}

export const initialState: ContactState = {
  formData: { name: '', email: '', message: '' },
  isSubmitting: false,
  submitError: '',
};
