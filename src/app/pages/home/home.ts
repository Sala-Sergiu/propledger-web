import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FaqItem {
  question: string;
  answer: string;
  open: boolean;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class HomeComponent {
  readonly problems = [
    { icon: '?', text: "You don't know who paid this month." },
    { icon: '📂', text: 'Lease details are scattered.' },
    { icon: '⏰', text: 'Late payments are hard to follow up.' },
    { icon: '📱', text: 'Tenant information lives in too many places.' },
  ];

  readonly features = [
    { title: 'Tenant records', description: 'Keep tenant contact details, lease status and payment history organized.' },
    { title: 'Lease tracking', description: 'Store rent amount, due day, contract period, deposit and status.' },
    { title: 'Rent dashboard', description: 'See expected rent, collected rent and overdue balances at a glance.' },
    { title: 'Payment reminders', description: 'Send tenants reminders before rent is due and follow up when payments are late.' },
    { title: 'Stripe payments', description: 'Let tenants pay securely through Stripe while you receive money through your own connected account.' },
    { title: 'Support center', description: 'Get help directly from PropLedger when something needs attention.' },
  ];

  readonly steps = [
    'Create your rental workspace',
    'Add properties and tenants',
    'Set lease terms and rent due dates',
    'Track payments and overdue balances',
    'Send reminders and collect rent securely',
  ];

  readonly faqs: FaqItem[] = [
    { question: 'Who is PropLedger for?', answer: 'PropLedger is designed for small landlords managing 1 to 25 active tenants. Whether you rent apartments, rooms, or houses, PropLedger helps you organize tenants, leases and rent status in one place.', open: false },
    { question: 'How are active tenants counted?', answer: 'An active tenant is a tenant linked to an active lease. Archived tenants, past tenants and properties without active leases do not count toward your plan limit.', open: false },
    { question: 'Can I add properties without active tenants?', answer: 'Yes. You can add unlimited properties. You only pay for tenants with active leases.', open: false },
    { question: 'Do tenants need an account?', answer: 'No. Tenants do not need a PropLedger account. Landlords manage everything. Tenants may receive reminders or payment links depending on the plan.', open: false },
    { question: 'Can I collect rent online?', answer: 'Stripe-based online rent collection is planned as part of the Growth and Business plans. The feature is in development and will be available at launch.', open: false },
    { question: 'What happens if I cancel my subscription?', answer: 'You can cancel at any time. Your data remains accessible during the billing period. After cancellation, your workspace moves to read-only mode.', open: false },
    { question: 'Does PropLedger replace legal advice?', answer: 'No. PropLedger helps you organize rental records, track payments and manage tenant information. It does not provide legal advice. For legal questions, consult a qualified professional.', open: false },
  ];

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
