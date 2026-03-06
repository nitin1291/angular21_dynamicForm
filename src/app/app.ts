import { Component } from '@angular/core';
import { DynamicFormComponent } from './components/dynamic-form/dynamic-form.component';
import { FormSubmitResult } from './models/form.config.model';

/**
 * Root App Component
 * Demonstrates the usage of the dynamic form system
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DynamicFormComponent],
  template: `
    <div class="app-container">
      <!-- Header -->
      <header class="app-header">
        <div class="header-badge">
          <span class="badge-dot"></span>
          Angular 21 Interview Demo
        </div>
        <h1>API-Driven Dynamic Forms</h1>
        <p>Form fields, types & validations all come from API response</p>
      </header>

      <!-- Form Card -->
      <main class="form-card">
        <app-dynamic-form (formSubmitted)="onFormSubmitted($event)" />
      </main>

      <!-- Footer -->
      <footer class="app-footer">
        💡 Click "API Form Configuration Response" to see the mock API data driving this form
      </footer>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2.5rem 1.25rem;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      box-sizing: border-box;
    }

    .app-container {
      max-width: 600px;
      margin: 0 auto;
    }

    /* Header */
    .app-header {
      text-align: center;
      margin-bottom: 2rem;
      color: white;
    }

    .header-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255, 255, 255, 0.15);
      padding: 0.5rem 1rem;
      border-radius: 100px;
      margin-bottom: 1rem;
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .badge-dot {
      width: 0.5rem;
      height: 0.5rem;
      background: #4ade80;
      border-radius: 50%;
    }

    .app-header h1 {
      font-size: 2.25rem;
      font-weight: 700;
      margin: 0 0 0.5rem;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .app-header p {
      opacity: 0.9;
      font-size: 1rem;
      margin: 0;
    }

    /* Form Card */
    .form-card {
      background: white;
      border-radius: 1.5rem;
      padding: 2.5rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    }

    /* Footer */
    .app-footer {
      text-align: center;
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.8125rem;
      margin-top: 1.5rem;
    }

    /* Responsive */
    @media (max-width: 640px) {
      :host {
        padding: 1.5rem 1rem;
      }

      .app-header h1 {
        font-size: 1.75rem;
      }

      .form-card {
        padding: 1.5rem;
        border-radius: 1rem;
      }
    }
  `]
})
export class AppComponent {
  /**
   * Handle form submission event from dynamic form
   */
  onFormSubmitted(result: FormSubmitResult): void {
    console.log('Form submitted from app component:', result);

    // Here you would typically:
    // - Send data to your backend API
    // - Show a toast notification
    // - Navigate to another page
    // - Update application state
  }
}
