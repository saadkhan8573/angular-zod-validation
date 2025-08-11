import { Component } from '@angular/core';
import { DynamicFormComponent } from './dy-form-component/dy-form-component.component';
import { ContactFormComponent } from './form-component/form-component.component';
import { ServiceFormComponentComponent } from './service/service-form-component/service-form-component.component';
import { ZodContactFormComponent } from './zod/zod-auto-form-component/zod-auto-form-component.component';
import { DyStrFormComponentComponent } from './dy/dy-str-form-component/dy-str-form-component.component';
import { TanstackTableComponent } from './table/tanstack-table/tanstack-table.component';
import { StLearningComponent } from './st/st-learning/st-learning.component';

@Component({
  selector: 'app-root',
  imports: [
    ContactFormComponent,
    DynamicFormComponent,
    StLearningComponent,
    TanstackTableComponent,
    ZodContactFormComponent,
    DyStrFormComponentComponent,
    ServiceFormComponentComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'zo-val-app';
}
