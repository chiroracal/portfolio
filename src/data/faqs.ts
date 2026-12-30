export type QA = { q: string; a: string }

/**
 * The questions people ask before they email. One list, used by the FAQ
 * accordion on the Contact view (and the legacy long-scroll FAQ section).
 * Five practical questions: the accordion sits in a
 * fixed panel and more than that pushes the email row off the plate.
 */
export const FAQS: QA[] = [
  {
    q: 'What do you do?',
    a: 'I support businesses with lead generation, appointment setting, Instagram DM management, client communication, sales support and administration.',
  },
  {
    q: 'How fast can you start?',
    a: 'Availability and a possible start date depend on the request. Email me with the tasks and timing you have in mind so we can discuss fit.',
  },
  {
    q: 'How much do you charge?',
    a: 'Pricing is not listed here. Please share the scope you have in mind and we can discuss an arrangement before work begins.',
  },
  {
    q: 'Where are you based?',
    a: 'I’m a Filipino Virtual Assistant. Please include your preferred working hours in your message so we can check schedule fit.',
  },
  {
    q: 'What happens after I write?',
    a: 'Email me with a short description of the support you need. I’ll follow up to clarify the request, availability and next steps.',
  },
]
