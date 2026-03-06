import { Injectable } from '@angular/core';
import { ValidatorFn, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ValidationConfig, FormFieldConfig } from './models/form.config.model';

/**
 * Service to build Angular validators from API validation config
 * This is the core of the dynamic form system - it translates
 * API validation rules into Angular's validator functions
 */

@Injectable({
    providedIn: 'root'
})

export class ValidationService {
    /**
     * Builds an array of Angular validators from API validation config
     * @param validations - Array of validation rules from API
     * @returns Array of Angular ValidatorFn
     */

    buildValidators(validations?: ValidationConfig[]): ValidatorFn[] {
        if (!validations || validations.length === 0) {
            return [];
        }
        return validations.map(validation => this.mapToValidator(validation));
    }

    /**
     * Maps a single API validation rule to an Angular validator
     */
    private mapToValidator(validation: ValidationConfig): ValidatorFn {
        switch (validation.type) {
            case 'required':
                return Validators.required;

            case 'minLength':
                return Validators.minLength(validation.value as number);

            case 'maxLength':
                return Validators.maxLength(validation.value as number);

            case 'min':
                return Validators.min(validation.value as number);

            case 'max':
                return Validators.max(validation.value as number);

            case 'email':
                return Validators.email;

            case 'pattern':
                return Validators.pattern(validation.value as string);

            default:
                // Return a validator that always passes for unknown types
                console.warn(`Unknown validation type: ${validation.type}`);
                return Validators.nullValidator;
        }
    }

    /**
 * Gets the appropriate error message for a control based on its current errors
 * @param control - The form control to check
 * @param field - The field configuration containing validation messages
 * @returns The error message to display, or null if no errors
 */
    getErrorMessage(control: AbstractControl | null, field: FormFieldConfig): string | null {
        if (!control || !control.errors || !field.validations) {
            return null;
        }

        // Map Angular error keys to our validation types
        const errorTypeMap: Record<string, string> = {
            'required': 'required',
            'minlength': 'minLength',
            'maxlength': 'maxLength',
            'min': 'min',
            'max': 'max',
            'email': 'email',
            'pattern': 'pattern'
        };

        // Find the first error and return its message
        for (const errorKey of Object.keys(control.errors)) {
            const validationType = errorTypeMap[errorKey];
            if (validationType) {
                const validation = field.validations.find(v => v.type === validationType);
                if (validation) {
                    return validation.message;
                }
            }
        }

        // Fallback generic message
        return 'This field is invalid';
    }

    /**
 * Checks if a field is required based on its validation config
 */
    isRequired(field: FormFieldConfig): boolean {
        return field.validations?.some(v => v.type === 'required') ?? false;
    }

    /**
     * Custom validator for checkbox required (must be checked)
     * Standard required validator doesn't work well for checkboxes
     */
    requiredTrue(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            return control.value === true ? null : { required: true };
        };
    }

    /**
     * Builds validators specifically for checkbox fields
     * Handles the special case where checkbox must be checked (like terms acceptance)
     */
    buildCheckboxValidators(validations?: ValidationConfig[]): ValidatorFn[] {
        if (!validations || validations.length === 0) {
            return [];
        }

        return validations.map(validation => {
            if (validation.type === 'required') {
                return this.requiredTrue();
            }
            return this.mapToValidator(validation);
        });
    }
}