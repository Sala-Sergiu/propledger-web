# PropLedger Web — Copilot Instructions

PropLedger Web is the public marketing website for PropLedger, a SaaS product for small landlords.

## Product positioning

PropLedger helps small landlords organize tenants, lease details, rent due dates, payment status and overdue balances without relying on spreadsheets, WhatsApp messages and memory.

The main value proposition is:

"Know who paid, who is late, and what needs your attention."

## Tech stack

- Angular latest stable version
- TypeScript
- Tailwind CSS
- Angular routing
- Public marketing website
- Static/prerender-friendly pages where appropriate
- No backend integration yet
- No authentication implementation yet
- No external UI component libraries unless explicitly requested

## Coding style

- Use modern Angular patterns.
- Prefer standalone components.
- Keep components small and focused.
- Use clear feature-based structure.
- Keep code DRY, KISS and readable.
- Avoid overengineering.
- Avoid NgRx for this project.
- Avoid Angular Material unless explicitly requested.
- Use semantic HTML where possible.
- Keep accessibility in mind.
- Use responsive layouts from the start.

## Design direction

The visual style should feel:
- calm
- trustworthy
- business-like
- modern
- premium but not flashy

Preferred design language:
- warm dark / stone background
- cream or warm gray cards
- amber/gold accents
- emerald for positive/paid states
- rose/red for overdue/error states
- clean spacing
- polished SaaS look

Avoid:
- generic blue corporate design
- crypto-like visuals
- childish gradients
- cluttered dashboards
- fake overly-hyped startup copy

## Current scope

Build only the public marketing website first.

Target routes:
- /
- /pricing
- /blog
- /blog/:slug
- /contact

The private dashboard app will live later on app.propledger.com and is not part of this implementation yet.
