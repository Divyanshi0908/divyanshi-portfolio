export interface Tag {
  name: string
  highlight?: boolean
}

export interface Link {
  label: string
  href: string
}

export interface Spec {
  label: string
  detail: string
}

export interface WorkItem {
  id: string
  title: string
  problem: string
  specs: Spec[]
  tags: Tag[]
  links?: Link[]
}

export interface Project {
  id: string
  title: string
  description: string
  tags: Tag[]
  links: Link[]
}

export interface StackGroup {
  label: string
  items: string[]
  featured?: boolean
}

export interface EducationItem {
  period: string
  degree: string
  institution: string
  detail: string
}

export interface Award {
  year: string
  title: string
  description: string
}

export interface StatItem {
  value: string
  label: string
}

export interface Profile {
  firstName: string
  lastName: string
  role: string
  location: string
  email: string
  emailSubject: string
  phone: string
  linkedin: string
  github: string
  resumeUpdated: string
  heroEyebrow: string
  heroLede: string
  aboutParagraphs: string[]
}
