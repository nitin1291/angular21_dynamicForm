import { Injectable, signal } from '@angular/core';
import { Observable, of, delay, finalize } from 'rxjs';
import { FormConfig } from '../models/form.config.model';
import { Form } from '@angular/forms';

/**
 * Service to fetch form configuration from API
 * In production, this would make HTTP calls to your backend
 */
@Injectable({
    providedIn: 'root'
})

export class FormConfigService {
    // Signal to track loading state
    readonly isLoading = signal(false);

    /**
   * Fetches form configuration from API
   * This simulates an API call - replace with HttpClient in production
   */
    getFormConfig(formId: string): Observable<FormConfig> {
        this.isLoading.update(() => true); // Set loading state to true

        // Mock API response - this would come from your backend in a real application
        const mockConfig: FormConfig = {
            formId,
            formTitle: 'User Registration',
            formDescription: 'Dynamic form built from API configuration',
            fields: [{
                name: 'fullName',
                type: 'text',
                label: 'Full Name',
                placeholder: 'Enter your full name',
                validations: [
                    { type: 'required', message: 'Full Name is required' },
                    { type: 'minLength', value: 3, message: 'Name must be at least 3 characters' },
                    { type: 'maxLength', value: 50, message: 'Name cannot exceed 50 characters' }
                ]
            },
            {
                name: 'email',
                type: 'email',
                label: 'Email Address',
                placeholder: 'you@example.com',
                validations: [
                    { type: 'required', message: 'Email is required' },
                    { type: 'email', message: 'Please enter a valid email address' }
                ]
            },
            {
                name: 'age',
                type: 'number',
                label: 'Age',
                placeholder: 'Your age',
                validations: [
                    { type: 'required', message: 'Age is required' },
                    { type: 'min', value: 18, message: 'You must be at least 18 years old' },
                    { type: 'max', value: 120, message: 'Please enter a valid age' }
                ]
            },
            {
                name: 'country',
                type: 'dropdown',
                label: 'Country',
                options: ['', 'India', 'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France'],
                validations: [
                    { type: 'required', message: 'Please select a country' }
                ]
            },
            {
                name: 'primarySkill',
                type: 'dropdown',
                label: 'Primary Skill',
                options: ['', 'Angular', 'React', 'Vue', 'Node.js', 'Python', 'Java', '.NET'],
                validations: [
                    { type: 'required', message: 'Please select your primary skill' }
                ]
            },
            {
                name: 'bio',
                type: 'textarea',
                label: 'Short Bio',
                placeholder: 'Tell us about yourself...',
                validations: [
                    { type: 'maxLength', value: 500, message: 'Bio cannot exceed 500 characters' }
                ]
            },
            {
                name: 'newsletter',
                type: 'checkbox',
                label: 'Subscribe to newsletter',
                validations: []
            },
            {
                name: 'terms',
                type: 'checkbox',
                label: 'I agree to the terms and conditions',
                validations: [
                    { type: 'required', message: 'You must accept the terms and conditions' }
                ]
            }
            ]
        };
        // Simulate network delay
        return of(mockConfig).pipe(
            delay(800), // Simulate 1 second delay
            // Finalize to reset loading state after observable completes
            // This ensures loading state is updated regardless of success or error
            finalize(() => this.isLoading.update(() => false))
        );
    }

    /**
     * Example of fetching a different form configuration
     * Demonstrates how the same service can serve multiple form types
     */
    getContactFormConfig(): Observable<FormConfig> {
        const contactConfig: FormConfig = {
            formId: 'contact-form',
            formTitle: 'Contact Us',
            formDescription: 'Send us a message',
            fields: [
                {
                    name: 'name',
                    type: 'text',
                    label: 'Your Name',
                    placeholder: 'Enter your name',
                    validations: [
                        { type: 'required', message: 'Name is required' }
                    ]
                },
                {
                    name: 'email',
                    type: 'email',
                    label: 'Email',
                    placeholder: 'your@email.com',
                    validations: [
                        { type: 'required', message: 'Name is required' },
                        { type: 'email', message: 'Invalid email format' }

                    ]
                },
                {
                    name: 'subject',
                    type: 'dropdown',
                    label: 'Subject',
                    options: ['', 'General Inquiry', 'Support', 'Feedback', 'Partnership'],
                    validations: [
                        { type: 'required', message: 'Please select a subject' }
                    ]
                },
                {
                    name: 'message',
                    type: 'textarea',
                    label: 'Message',
                    placeholder: 'Your message...',
                    validations: [
                        { type: 'required', message: 'Name is required' },
                        { type: 'minLength', value: 10, message: 'Message must be at least 10 characters' }
                    ]
                }
            ]
        };
        return of(contactConfig).pipe(
            delay(500) // Simulate 1 second delay
        );
    }
}