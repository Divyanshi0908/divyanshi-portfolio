import type { Project } from './types'

// TODO(owner): replace these placeholder URLs with the real repo/demo links.
// Any link whose href still equals a TODO_* constant below is hidden by the
// Projects section rather than rendered — see components/sections/Projects.tsx.
export const TODO_SWASTH_CARE_REPO = 'TODO_SWASTH_CARE_REPO_URL'
export const TODO_BOARDMEET_REPO = 'TODO_BOARDMEET_REPO_URL'
export const TODO_BOARDMEET_DEMO = 'TODO_BOARDMEET_DEMO_URL'

export const projects: Project[] = [
  {
    id: 'swasth-care',
    title: 'Swasth-Care',
    description:
      'Hospital management system with role-based access from the ground up: patients, OPD and IPD flows, bed tracking, labs, billing. A Master role handles ward creation and patient status. JWT auth with protected routing components gating every view.',
    tags: [
      { name: 'React' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'MongoDB' },
      { name: 'JWT' },
      { name: 'Cloudinary' },
    ],
    links: [{ label: 'GitHub', href: TODO_SWASTH_CARE_REPO }],
  },
  {
    id: 'boardmeet',
    title: 'BoardMeet',
    description:
      'Real-time collaborative whiteboard with one-on-one video calling. WebRTC handles the peer connection so media never round-trips a server; Socket.io keeps the canvas synchronised between participants with minimal latency.',
    tags: [{ name: 'React' }, { name: 'WebRTC' }, { name: 'Socket.io' }, { name: 'Node.js' }],
    links: [
      { label: 'GitHub', href: TODO_BOARDMEET_REPO },
      { label: 'Live demo', href: TODO_BOARDMEET_DEMO },
    ],
  },
]
