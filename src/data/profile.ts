/**
 * Identity, contact details and Home positioning for Chero Racal.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

import { Target, ChatCircleText, ClipboardText, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  email: string
  location: string
  /** Three service areas shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Chero Racal',
  firstName: 'Chero',
  handle: '@chiroracal',
  role: 'Marketing & Content Coordinator',
  avatarSrc: '/images/chero-racal-portrait.webp',
  email: 'chiroracal@gmail.com',
  location: 'Filipino',
  // Service areas shown on Home's phone layout.
  stats: [
    { value: 'Lead gen', label: 'Prospecting', Icon: Target },
    { value: 'Client care', label: 'Communication', Icon: ChatCircleText },
    { value: 'Admin', label: 'Sales support', Icon: ClipboardText },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'Turning conversations', line2: 'into opportunities.' },
  hero: {
    body: "I'm Chero Racal, a Filipino Marketing & Content Coordinator supporting lead generation, appointment setting, client communication, operations and sales support.",
    portraitSrc: '/images/chero-racal-portrait.webp',
    portraitAlt: 'Chero Racal, Marketing & Content Coordinator.',
  },
  socials: [],
}
