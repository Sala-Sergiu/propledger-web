# PropLedger Landing Page V1 — Implementation Prompt

You are a senior Angular frontend engineer and product-minded UI designer.

Build the first version of the public marketing website for PropLedger.

## Product context

PropLedger is a SaaS product for small landlords.

It helps landlords manage:
- properties
- tenants
- lease details
- rent due dates
- monthly rent status
- overdue balances
- rent reminders
- future Stripe-based rent payments

The product is not a generic real estate platform. It is focused on rent tracking and tenant/lease organization for small landlords.

The core message is:

"Know who paid, who is late, and what needs your attention."

## Target audience

Small landlords managing approximately 1–25 active tenants.

Examples:
- individual landlords
- landlords with a few apartments
- landlords renting rooms
- diaspora landlords managing properties remotely
- small rental portfolio owners currently using Excel, WhatsApp, notes and memory

## Tech requirements

Use:
- Angular latest stable version
- TypeScript
- Tailwind CSS
- Angular routing
- Standalone components
- Responsive design

Do not use:
- Angular Material
- Bootstrap
- NgRx
- external UI component libraries
- backend calls
- authentication logic

Use static/mock content only.

## Routes to create

Create these public routes:

- `/` — homepage
- `/pricing` — pricing page
- `/blog` — blog listing page
- `/blog/:slug` — individual blog article page using static mock data
- `/contact` — early access/contact page

If needed, create placeholder content for routes that are not fully implemented yet.

## Layout

Create a public marketing layout with:

- top navigation
- main content area
- footer

Navbar items:
- Features
- Pricing
- Blog
- Contact
- Login
- Join early access

The Login link can point to `https://app.propledger.com` or be a placeholder for now.

The primary CTA should be:
"Join early access"

Do not use "Start free trial" yet, because the application is not live.

## Homepage sections

Build the homepage with the following sections:

### 1. Hero section

Headline:

"Rent tracking for landlords who are tired of spreadsheets."

Subheadline:

"PropLedger helps you organize tenants, leases, rent payments and overdue balances in one calm workspace."

Primary CTA:
"Join early access"

Secondary CTA:
"View pricing"

Add small supporting text:

"Built for small landlords managing active tenants, leases and rent reminders."

Include a polished SaaS dashboard preview mockup on the right or below.

### 2. Problem section

Title:

"Still tracking rent across Excel, WhatsApp and memory?"

Show 4 problem cards:

- You don’t know who paid this month.
- Lease details are scattered.
- Late payments are hard to follow up.
- Tenant information lives in too many places.

### 3. Solution section

Title:

"PropLedger gives every tenant, lease and payment a clear place."

Description:

"Create properties, add tenants, define lease terms and track each monthly rent obligation from a simple dashboard."

### 4. Dashboard preview section

Create a visual dashboard mockup with sample KPI cards:

- Active tenants: 8
- Expected this month: €3,200
- Collected: €2,400
- Overdue: €400
- Due soon: 3 payments

Also include a small sample table:

Tenant | Property | Due date | Status

Rows:
- Ion Popescu | Apartment 2 rooms | June 5 | Paid
- Maria Ionescu | Central Studio | June 5 | Overdue
- Andrei Stan | House Room 1 | June 10 | Upcoming

### 5. Feature pillars section

Create 6 feature cards:

1. Tenant records  
   "Keep tenant contact details, lease status and payment history organized."

2. Lease tracking  
   "Store rent amount, due day, contract period, deposit and status."

3. Rent dashboard  
   "See expected rent, collected rent and overdue balances at a glance."

4. Payment reminders  
   "Send tenants reminders before rent is due and follow up when payments are late."

5. Stripe payments  
   "Let tenants pay securely through Stripe while landlords receive money through their own connected account."

6. Support center  
   "Get help directly from PropLedger when something needs attention."

### 6. How it works section

Create 5 simple steps:

1. Create your rental workspace
2. Add properties and tenants
3. Set lease terms and rent due dates
4. Track payments and overdue balances
5. Send reminders and collect rent securely

### 7. Pricing preview section

Show 3 pricing cards:

Starter — €9/month
- Up to 3 active tenants
- Tenant and lease records
- Rent status tracking
- Basic reminders

Growth — €19/month
- Up to 10 active tenants
- Everything in Starter
- Overdue tracking
- Stripe payment readiness
- Priority roadmap access

Business — €39/month
- Up to 25 active tenants
- Everything in Growth
- Advanced payment overview
- Support center
- Portfolio-level reporting preview

Add this line:

"Plans are based on active tenants, not properties."

Add a link/button:
"View full pricing"

### 8. Trust and transparency section

Title:

"Transparent tools for transparent rent management."

Content points:

- No hidden tenant fees.
- No surprise enrollments.
- Payments are planned through Stripe.
- Your rental data is organized by workspace.
- PropLedger helps organize records, but does not provide legal advice.

### 9. FAQ section

Add FAQ items:

1. Who is PropLedger for?
2. How are active tenants counted?
3. Can I add properties without active tenants?
4. Do tenants need an account?
5. Can I collect rent online?
6. What happens if I cancel my subscription?
7. Does PropLedger replace legal advice?

### 10. Final CTA

Title:

"Ready to manage rent like a business?"

Text:

"Join the early access list and help shape PropLedger before launch."

Button:
"Join early access"

## Pricing page

Create a dedicated `/pricing` page with these plans:

Starter — €9/month
Up to 3 active tenants

Growth — €19/month
Up to 10 active tenants

Business — €39/month
Up to 25 active tenants

Scale — €79/month
Up to 60 active tenants

Add note:

"Need more than 60 active tenants? Contact us."

Add explanation:

"An active tenant is a tenant linked to an active lease. Archived tenants, past tenants and properties without active leases do not count toward your plan limit."

## Blog page

Create `/blog` with 6 static blog article cards:

1. How to Track Rent Payments Without Spreadsheets
2. 7 Signs You Need Rent Management Software
3. How to Reduce Late Rent Payments with Better Reminders
4. What Every Landlord Should Track for Each Tenant
5. Active Tenants vs Properties: A Fairer Way to Price Landlord Software
6. How to Manage Rental Properties Like a Small Business

Create `/blog/:slug` with simple static mock article content. It is acceptable to use one shared article template and display content based on slug.

## Contact page

Create `/contact` as an early access page.

Fields:
- Full name
- Email
- Number of active tenants
- Message

No backend integration yet. On submit, show a local success message.

CTA text:

"Tell us about your rental portfolio and we’ll notify you when PropLedger is ready."

## Visual design

Use a warm, premium SaaS style.

Suggested Tailwind direction:
- background: stone/zinc/slate dark tones
- cards: warm gray / cream / stone
- accent: amber/gold
- success: emerald
- warning/overdue: rose
- text: off-white and muted gray

The site should feel:
- trustworthy
- calm
- organized
- business-like
- modern

Avoid:
- excessive animations
- childish gradients
- generic corporate blue
- clutter
- fake testimonials
- fake logos
- unrealistic claims

## Output expectations

Before editing files, first provide:
1. proposed file/folder structure
2. component breakdown
3. implementation plan

After that, implement the landing website in small, clean steps.

Acceptance criteria:
- The app builds successfully.
- The homepage route works.
- Pricing route works.
- Blog route works.
- Blog detail route works.
- Contact route works.
- The website is responsive.
- The design follows the warm dark/amber SaaS style.
- No backend calls are made.
- No external UI libraries are added.
