import { Sparkle, Robot, type Icon } from '@/components/slab'
import { profile } from '@/data/profile'

export type StackStatus = 'Live' | 'Internal' | 'Beta'
export type StackLogo = { src: string; name: string }
export type StackNode = {
  id: string
  name: string
  what: string
  stack?: string
  status?: StackStatus
  Icon: Icon
  logos?: StackLogo[]
  children?: StackNode[]
}

const tools: StackNode[] = [
  { id: 'chatgpt', name: 'ChatGPT', what: 'AI tool in Chero’s supported toolkit.', Icon: Robot, logos: [{ src: '/icons/openai.svg', name: 'OpenAI' }] },
  { id: 'claude', name: 'Claude', what: 'AI tool in Chero’s supported toolkit.', Icon: Robot, logos: [{ src: '/icons/anthropic.svg', name: 'Anthropic' }] },
  { id: 'gemini', name: 'Gemini', what: 'AI tool in Chero’s supported toolkit.', Icon: Robot },
  { id: 'grok', name: 'Grok', what: 'AI tool in Chero’s supported toolkit.', Icon: Robot },
]

export const aiStack: StackNode = {
  id: 'root',
  Icon: Sparkle,
  name: profile.name,
  what: 'Supported AI tools listed as part of Chero’s professional toolkit.',
  children: [
    {
      id: 'supported-ai-tools',
      Icon: Robot,
      name: 'AI tools',
      what: 'ChatGPT, Claude, Gemini and Grok.',
      children: tools,
    },
  ],
}
