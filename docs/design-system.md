# Design System

The design system ensures the UI remains **consistent, readable, and modern** across the entire application.

The goal is to produce clean interfaces that scale well as the app grows.

---

## Principles

- Clean
- Modern
- Minimal
- Consistent
- Readable

Interfaces should prioritize **clarity and usability over decoration**.

---

## Components

Prefer using **shadcn/ui components** whenever possible.

Common components include:

- Button
- Input
- Card
- Dialog
- Table
- Dropdown
- Form components

Avoid creating custom UI components if a suitable shadcn component exists.

---

## Spacing

Use consistent spacing patterns.

Typical spacing guidelines:

section padding: py-12 → py-20  
card padding: p-6  
grid gaps: gap-4 or gap-6

Maintain clear vertical rhythm between sections.

---

## Border radius

Use soft rounded corners.

cards: rounded-2xl  
buttons: rounded-xl  
inputs: rounded-xl

---

## Typography

Headings:

page title: text-4xl font-bold tracking-tight  
section title: text-2xl font-semibold

Body text:

text-sm  
text-base  
text-muted-foreground

Typography should support **fast scanning and readability**.

---

## Layout patterns

Prefer:

- centered content containers
- simple grid layouts
- vertical stacking
- mobile-first design

Avoid overly complex layouts.

---

## UI states

Important UI elements should support:

- loading states
- empty states
- error states
- success feedback

This improves user clarity and usability.

---

## Visual style

Prefer:

- subtle borders
- soft shadows
- neutral backgrounds
- simple color hierarchy

Avoid:

- excessive gradients
- heavy animations
- visual clutter

---

## Accessibility

All UI should support:

- keyboard navigation
- semantic HTML
- labeled form inputs
- accessible buttons and interactions
