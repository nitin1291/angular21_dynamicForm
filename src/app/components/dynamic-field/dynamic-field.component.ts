import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, ControlContainer, FormGroupDirective } from '@angular/forms';
import { FormFieldConfig } from '../../models/form.config.model';
import { ValidationService } from '../../validation.service';

/**
 * Dynamic Field Component
 * Renders the appropriate input type based on API field configuration
 * 
 * Uses ControlContainer to access parent FormGroup - this is the Angular way
 * to share form context between parent and child components
 */
@Component({
  selector: 'app-dynamic-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  // This is the KEY - viewProviders allows child to access parent's FormGroup
  viewProviders: [
    {
      provide: ControlContainer,
      useExisting: FormGroupDirective
    }
  ],
  templateUrl: './dynamic-field.component.html',
  styleUrls: ['./dynamic-field.component.css']
})
export class DynamicFieldComponent {
  // Input - only need the field config, not the form!
  @Input({ required: true }) field!: FormFieldConfig;

  // Inject services
  private validationService = inject(ValidationService);
  private controlContainer = inject(ControlContainer);

  /**
   * Get the parent FormGroup
   */
  private get formGroup() {
    return this.controlContainer.control as import('@angular/forms').FormGroup;
  }

  /**
   * Get the FormControl for this field
   */
  private get control() {
    return this.formGroup?.get(this.field.name);
  }

  /**
   * Check if field is required
   */
  isRequired(): boolean {
    return this.validationService.isRequired(this.field);
  }

  /**
   * Check if field has error and is touched
   */
  hasError(): boolean {
    return !!(this.control?.invalid && this.control?.touched);
  }

  /**
   * Get error message
   */
  getErrorMessage(): string | null {
    return this.validationService.getErrorMessage(this.control ?? null, this.field);
  }
}
