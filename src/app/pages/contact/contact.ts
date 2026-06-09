import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  tenants: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
})
export class ContactComponent {
  form: ContactForm = { name: '', email: '', tenants: '', message: '' };
  readonly submitted = signal(false);

  onSubmit(): void {
    this.submitted.set(true);
  }
}
