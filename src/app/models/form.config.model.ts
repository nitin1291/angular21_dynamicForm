// ============================================
// FORM CONFIGURATION MODELS
// These interfaces define the structure of the API response
// ============================================

/**
 * Validation rule configuration from API
 */

export interface ValidationConfig {
    type: 'required' | 'minLength' | 'maxLength' | 'min' | 'max' | 'email' | 'pattern';
    value?: number | string;
    message: string;
}

/**
 * Individual field configuration from API
 */
export interface FormFieldConfig {
    name: string;
    type: 'text' | 'email' | 'number' | 'dropdown' | 'checkbox' | 'textarea';
    label: string;
    placeholder?: string;
    options?: string[]; // For dropdowns
    validations?: ValidationConfig[];
}

/**
 * Complete from configuration from API
 */
export interface FormConfig {
    formId: string;
    formTitle: string;
    formDescription?: string;
    fields: FormFieldConfig[];
}

/**
 * Form submission result
 */
export interface FormSubmitResult {
    success: boolean;
    data: Record<string, unknown>;
    timestamp: Date;
}
