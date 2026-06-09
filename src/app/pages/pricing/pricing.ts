import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PricingPlan {
  name: string;
  price: string;
  tenants: string;
  features: string[];
  highlighted: boolean;
}

@Component({
  selector: 'app-pricing',
  imports: [RouterLink],
  templateUrl: './pricing.html',
})
export class PricingComponent {
  readonly plans: PricingPlan[] = [
    {
      name: 'Starter',
      price: '€9',
      tenants: 'Up to 3 active tenants',
      features: ['Tenant and lease records', 'Rent status tracking', 'Basic reminders'],
      highlighted: false,
    },
    {
      name: 'Growth',
      price: '€19',
      tenants: 'Up to 10 active tenants',
      features: ['Everything in Starter', 'Overdue tracking', 'Stripe payment readiness', 'Priority roadmap access'],
      highlighted: true,
    },
    {
      name: 'Business',
      price: '€39',
      tenants: 'Up to 25 active tenants',
      features: ['Everything in Growth', 'Advanced payment overview', 'Support center', 'Portfolio-level reporting preview'],
      highlighted: false,
    },
    {
      name: 'Scale',
      price: '€79',
      tenants: 'Up to 60 active tenants',
      features: ['Everything in Business', 'Full portfolio reporting', 'Dedicated support'],
      highlighted: false,
    },
  ];
}
