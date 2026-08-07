import type { Profile, StatItem } from './types'

// Owner note: this copy (hero lede + about paragraphs) is a draft.
// Edit the strings below to sound like you.
export const profile: Profile = {
  firstName: 'Divyanshi',
  lastName: 'Sengar',
  role: 'Software developer',
  location: 'Bengaluru, India',
  email: 'divyanshii0983@gmail.com',
  emailSubject: 'Hello Divyanshi',
  phone: '+91 63869 85749',
  linkedin: 'https://linkedin.com/in/divyanshi-sengar-37aa54311/',
  github: 'https://github.com/Divyanshi0908',
  resumeUpdated: 'August 2026',
  heroEyebrow: 'Software developer · Bengaluru, India',
  heroLede:
    'I build production systems and AI-assisted internal tooling — a multi-tenant booking engine, an automated evaluation pipeline. Comfortable owning a problem end to end in fast-moving, low-process environments.',
  aboutParagraphs: [
    'I like the part of the job where a problem is still shapeless — where nobody has decided yet what the system should even be.',
    "Most of my work so far has been on systems where correctness actually costs something: money moving through a booking flow, one tenant's data sitting next to another's, a grading decision a student will read. That shapes how I build. I reach for the boring guarantee — a signed payload, a foreign key, a lock — before I reach for the clever abstraction.",
    "The other half is AI tooling. I've spent this year building with LLMs as components rather than demos: pipelines with review gates, structured outputs, and a plan for what happens when the model is wrong. I'm finishing a B.Tech in CSE with an AI and ML specialisation, and I'm looking for backend or AI-engineering work where I get to own something end to end.",
  ],
}

export const stats: StatItem[] = [
  { value: '8.59', label: 'CGPA out of 10' },
  { value: '2', label: 'Systems in production' },
  { value: '2', label: 'National wins' },
  { value: '2026', label: 'B.Tech CSE, AI & ML' },
]
