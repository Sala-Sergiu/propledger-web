export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'track-rent-payments-without-spreadsheets',
    title: 'How to Track Rent Payments Without Spreadsheets',
    summary: 'Spreadsheets are a common starting point for landlords, but they break down fast. Here is how to move to a structured system.',
    date: 'May 20, 2026',
    readTime: '5 min read',
    content: `
      <p>Most landlords start with a spreadsheet. It feels simple, controllable, and free. But as soon as you have more than two or three tenants, the cracks begin to show.</p>
      <h2>The problem with spreadsheets</h2>
      <p>Spreadsheets don't alert you when rent is late. They don't track lease expiry dates automatically. They require manual updates every month — and one forgotten row means a missed payment slips through.</p>
      <h2>What a structured system gives you</h2>
      <p>A purpose-built rent tracking tool connects tenants, leases, and payment status in one place. You see at a glance who paid, who is late, and what is due next week.</p>
      <h2>Getting started</h2>
      <p>The first step is listing your active tenants and their rent due dates. Once that data is structured, tracking becomes automatic rather than manual.</p>
    `,
  },
  {
    slug: '7-signs-you-need-rent-management-software',
    title: '7 Signs You Need Rent Management Software',
    summary: 'If any of these sound familiar, it is time to stop improvising and start organizing.',
    date: 'May 14, 2026',
    readTime: '4 min read',
    content: `
      <p>Managing rental properties seems manageable at first. But there are clear warning signs that you have outgrown your current system.</p>
      <h2>1. You are not sure who paid this month</h2>
      <p>If you have to check multiple apps or notes to confirm payment status, your system is failing you.</p>
      <h2>2. Lease details live in email</h2>
      <p>When a tenant asks about their lease end date and you have to search through old emails, your data is not organized.</p>
      <h2>3. You rely on memory for due dates</h2>
      <p>Memory is not a system. Rent due dates should be tracked automatically, not remembered.</p>
      <h2>4. Following up on late rent is stressful</h2>
      <p>Without a clear record of what is owed, late payment conversations are harder than they need to be.</p>
      <h2>5. You manage properties across different locations</h2>
      <p>Remote landlords need a central view of all properties, not scattered notes.</p>
      <h2>6. You have no record of past payments</h2>
      <p>Payment history matters for disputes, references, and your own financial overview.</p>
      <h2>7. Onboarding a new tenant takes too long</h2>
      <p>If adding a new tenant means updating multiple systems, the process is too fragmented.</p>
    `,
  },
  {
    slug: 'reduce-late-rent-payments-with-reminders',
    title: 'How to Reduce Late Rent Payments with Better Reminders',
    summary: 'Timely reminders are the simplest way to reduce the number of late payments you deal with each month.',
    date: 'May 8, 2026',
    readTime: '4 min read',
    content: `
      <p>Late payments are often not deliberate. Many tenants simply forget, especially when rent is due on an irregular day of the month.</p>
      <h2>When to send reminders</h2>
      <p>The most effective reminder schedule is three days before the due date, on the due date, and three days after if payment has not been received.</p>
      <h2>What to include in a reminder</h2>
      <p>Keep it simple: the amount due, the due date, and how to pay. A calm, professional tone works better than pressure.</p>
      <h2>Consistency matters</h2>
      <p>Tenants who receive consistent reminders are less likely to let payments slip. The predictability helps both sides.</p>
    `,
  },
  {
    slug: 'what-every-landlord-should-track-for-each-tenant',
    title: 'What Every Landlord Should Track for Each Tenant',
    summary: 'A clear tenant record does not need to be complicated. Here is what actually matters.',
    date: 'April 30, 2026',
    readTime: '5 min read',
    content: `
      <p>Good tenant records are not about collecting data for its own sake. They exist to help you manage the relationship clearly and professionally.</p>
      <h2>Contact details</h2>
      <p>Full name, phone number, and email. Basic, but essential for communication and documentation.</p>
      <h2>Lease details</h2>
      <p>Start date, end date, monthly rent amount, deposit amount, and due day. These are the core terms of every rental agreement.</p>
      <h2>Payment history</h2>
      <p>A record of when each month was paid, how much was received, and whether it was on time. This is critical for resolving disputes.</p>
      <h2>Notes</h2>
      <p>Any relevant context: maintenance requests, communication history, agreed adjustments. Structured notes prevent misunderstandings.</p>
    `,
  },
  {
    slug: 'active-tenants-vs-properties-fairer-pricing',
    title: 'Active Tenants vs Properties: A Fairer Way to Price Landlord Software',
    summary: 'Pricing based on active tenants reflects actual usage more fairly than charging per property.',
    date: 'April 22, 2026',
    readTime: '3 min read',
    content: `
      <p>Most landlord software charges per property. But a landlord with five properties might have two active tenants and three vacant units.</p>
      <h2>Why active tenants make more sense</h2>
      <p>An active tenant is someone currently linked to a live lease. That is the actual unit of work: tracking rent, sending reminders, managing payments.</p>
      <h2>Properties without tenants create no overhead</h2>
      <p>A vacant property requires no rent tracking, no reminders, no payment records. Charging for it does not reflect the actual cost to the platform.</p>
      <h2>A clearer model for landlords</h2>
      <p>PropLedger prices based on active tenants. You can have unlimited properties — you only pay for the tenants actively generating rent obligations.</p>
    `,
  },
  {
    slug: 'manage-rental-properties-like-a-small-business',
    title: 'How to Manage Rental Properties Like a Small Business',
    summary: 'The landlords who manage their portfolios best treat rental income as a business, not a side activity.',
    date: 'April 15, 2026',
    readTime: '6 min read',
    content: `
      <p>There is a significant difference between landlords who keep records informally and those who apply basic business discipline to their rental portfolio.</p>
      <h2>Separate your finances</h2>
      <p>Rental income should flow through a dedicated account. This simplifies tax reporting and gives you a clear picture of profitability.</p>
      <h2>Document everything</h2>
      <p>Lease agreements, payment receipts, maintenance requests — every interaction should be recorded. This protects you legally and financially.</p>
      <h2>Track performance by property</h2>
      <p>Which properties collect on time? Which generate the most late payments? Structured data helps you make better decisions.</p>
      <h2>Use the right tools</h2>
      <p>A spreadsheet is a starting point. But as your portfolio grows, purpose-built tools save time, reduce errors, and give you a clear view of the business.</p>
    `,
  },
];
