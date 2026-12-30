export type AppStat = { value: string; label: string }

export type AppProject = {
  name: string
  tagline: string
  description: string
  imageSrc?: string
  imagePosition?: string
  accentColor: string
  stats: AppStat[]
  badge: string
}

export type MobileApp = AppProject

/** Conceptual workflow screens. These are illustrative samples, not shipped products. */
export const mobileApps: MobileApp[] = [
  {
    name: 'Lead follow-up sample',
    tagline: 'Illustrative workflow',
    description: 'A conceptual view of organizing lead notes and follow-up tasks. No client records or results are shown.',
    imageSrc: '/illustrative-workflow.svg',
    imagePosition: '50% 30%',
    accentColor: '#2563EB',
    stats: [],
    badge: 'Illustrative',
  },
  {
    name: 'Appointment sample',
    tagline: 'Illustrative workflow',
    description: 'A conceptual view of booking coordination and appointment reminders.',
    imageSrc: '/illustrative-workflow.svg',
    accentColor: '#7C3AED',
    stats: [],
    badge: 'Illustrative',
  },
  {
    name: 'Admin task sample',
    tagline: 'Illustrative workflow',
    description: 'A conceptual view of organizing recurring tasks and handoff notes.',
    imageSrc: '/illustrative-workflow.svg',
    accentColor: '#16A34A',
    stats: [],
    badge: 'Illustrative',
  },
]

export const webApps: AppProject[] = []
