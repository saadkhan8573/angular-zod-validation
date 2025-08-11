import { createReducer, on } from '@ngrx/store';
import * as ContactActions from './contact.actions';
import { initialState } from './contact.actions';

export const contactReducer = createReducer(
  initialState,
  on(ContactActions.updateContactForm, (state, { field, value }) => ({
    ...state,
    formData: { ...state.formData, [field]: value },
  })),
  on(ContactActions.submitContactForm, (state) => ({
    ...state,
    isSubmitting: true,
    submitError: '',
  })),
  on(ContactActions.submitSuccess, (state) => ({
    ...state,
    formData: { name: '', email: '', message: '' },
    isSubmitting: false,
  })),
  on(ContactActions.submitServiceForm, (state, payload: any) => ({
    ...state,
    formData: payload,
    isSubmitting: false,
  }))
);
