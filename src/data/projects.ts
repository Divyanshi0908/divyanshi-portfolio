import type { Project } from './types'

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
    links: [{ label: 'GitHub', href: 'https://github.com/Divyanshi0908/SwasthCare' }],
  },
  {
    id: 'boardmeet',
    title: 'BoardMeet',
    description:
      'Real-time collaborative whiteboard with one-on-one video calling. WebRTC handles the peer connection so media never round-trips a server; Socket.io keeps the canvas synchronised between participants with minimal latency.',
    tags: [{ name: 'React' }, { name: 'WebRTC' }, { name: 'Socket.io' }, { name: 'Node.js' }],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/terror-akshat/FOSS-HACK-2025-Team-Elite-Kanpur',
      },
      { label: 'Live demo', href: 'https://charming-chebakia-38d373.netlify.app/' },
    ],
  },
]
