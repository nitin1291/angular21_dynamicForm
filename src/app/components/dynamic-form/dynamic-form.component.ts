import { Component, computed, inject, signal, output, effect, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormConfig, FormFieldConfig, FormSubmitResult } from '../../models/form.config.model';
import { FormConfigService } from '../../services/form-config.service';
import { ValidationService } from '../../validation.service';
import { DynamicFieldComponent } from '../dynamic-field/dynamic-field.component';

/**
 * Dynamic Form Component
 * Builds and manages a form entirely from API configuration
 * Uses Angular 21's Signals with toSignal for reactive data flow
 * 
 * NOTE: This version renders fields directly without a child component
 * to avoid timing issues with formGroup binding
 */
@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DynamicFieldComponent],
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.css']
})
export class DynamicFormComponent {
  // Services
  private formConfigService = inject(FormConfigService);
  private validationService = inject(ValidationService);

  // Convert Observable to Signal using toSignal
  private formConfig$ = this.formConfigService.getFormConfig('registration-form');
  formConfig = toSignal(this.formConfig$);

  // Computed signals
  isLoading = computed(() => !this.formConfig());
  fields = computed(() => this.formConfig()?.fields ?? []);

  // Ready state - true when both config AND form are ready
  isReady = signal(false);

  // UI state signals
  showApiConfig = signal(false);
  showDebug = signal(false);
  submitResult = signal<FormSubmitResult | null>(null);

  // FormGroup - regular property, not a signal
  formGroup: FormGroup = new FormGroup({});

  // Output event
  formSubmitted = output<FormSubmitResult>();

  constructor() {
    // Build form when config arrives
    effect(() => {
      const config = this.formConfig();
      if (config) {
        untracked(() => {
          this.buildForm(config.fields);
          this.isReady.set(true);
        });
      }
    });
  }

  /**
   * Builds the FormGroup from field configurations
   */
  private buildForm(fields: FormFieldConfig[]): void {
    const controls: Record<string, FormControl> = {};

    fields.forEach(field => {
      const validators = field.type === 'checkbox'
        ? this.validationService.buildCheckboxValidators(field.validations)
        : this.validationService.buildValidators(field.validations);

      const initialValue = field.type === 'checkbox' ? false : '';
      controls[field.name] = new FormControl(initialValue, validators);
    });

    this.formGroup = new FormGroup(controls);
  }

  /**
   * Toggle API config panel
   */
  toggleApiConfig(): void {
    this.showApiConfig.update(v => !v);
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    this.formGroup.markAllAsTouched();

    if (this.formGroup.valid) {
      const result: FormSubmitResult = {
        success: true,
        data: this.formGroup.value,
        timestamp: new Date()
      };

      this.submitResult.set(result);
      this.formSubmitted.emit(result);
      console.log('Form submitted:', result);
    }
  }

  /**
   * Reset form
   */
  resetForm(): void {
    this.submitResult.set(null);
    this.formGroup.reset();

    this.fields().forEach(field => {
      if (field.type === 'checkbox') {
        this.formGroup.get(field.name)?.setValue(false);
      }
    });
  }
}
