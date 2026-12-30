export type FunnelTag = 'Lead Capture' | 'Booking' | 'Checkout' | 'Website'

export type Funnel = {
  file: string
  label: string
  tag: FunnelTag
  desc: string
  dir?: 'funnels' | 'samples'
}

const workflowSample = (n: string, label: string, tag: FunnelTag): Funnel => ({
  file: `workflow-sample-${n}.html`,
  label,
  tag,
  desc: `Illustrative workflow sample for ${label.toLowerCase()}. Concept only; it contains no client data or claimed results.`,
})

export const gymFunnel: Funnel[] = [
  workflowSample('01', 'Lead research', 'Lead Capture'),
  workflowSample('02', 'Outreach preparation', 'Lead Capture'),
  workflowSample('03', 'Follow-up tracking', 'Lead Capture'),
]

export const bookingFunnel: Funnel[] = [
  workflowSample('04', 'Booking request', 'Booking'),
  workflowSample('05', 'Appointment coordination', 'Booking'),
  workflowSample('06', 'Appointment follow-up', 'Booking'),
]

const serviceCategories = [
  'Lead generation',
  'Appointment setting',
  'Instagram DM management',
  'Client communication',
  'Sales support',
  'Administrative support',
]

export const websiteFunnel: Funnel[] = serviceCategories.map((category, index) => ({
  file: `service-sample-${String(index + 1).padStart(2, '0')}.html`,
  label: `${category} · illustrative`,
  tag: 'Website',
  desc: `Illustrative sample for ${category.toLowerCase()}. This conceptual screen is not client work.`,
  dir: 'samples',
}))

export const tagColors: Record<FunnelTag, string> = {
  'Lead Capture': '#8b5cf6',
  Booking: '#ec4899',
  Checkout: '#f59e0b',
  Website: '#FF7A1A',
}
