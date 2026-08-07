import type { WorkItem } from './types'

export const currentRole = {
  title: 'Software Developer · Kickdrum, Bengaluru',
  period: 'Jan 2026 — present',
}

export const workItems: WorkItem[] = [
  {
    id: 'booking-platform',
    title: 'Multi-tenant hotel booking platform',
    problem:
      'Hotels lose 15–25% in commission per booking through third-party OTAs; this engine lets them sell direct — search, dynamic pricing with promo codes, checkout, cancellation, multiple brands off one deployment.',
    specs: [
      {
        label: 'TENANT ISOLATION',
        detail:
          'Enforced at three layers — URL routing, application-level query scoping, and database foreign keys — so no single mistake leaks one brand’s data into another’s.',
      },
      {
        label: 'CONCURRENCY',
        detail:
          'Optimistic locking plus idempotency keys prevent double-booking the same room when two guests check out on the same inventory simultaneously.',
      },
      {
        label: 'PRICE INTEGRITY',
        detail:
          'Cost breakdowns are HMAC-signed before reaching the client and re-verified server-side on submission, so a tampered payload can’t buy a room cheap.',
      },
      {
        label: 'AVAILABILITY',
        detail:
          'Two AWS availability zones with Multi-AZ RDS failover, SQS and Lambda decoupling notifications from the booking path, CI/CD with zero-downtime rolling deploys.',
      },
    ],
    tags: [
      { name: 'Java', highlight: true },
      { name: 'Spring Boot', highlight: true },
      { name: 'PostgreSQL', highlight: true },
      { name: 'AWS' },
      { name: 'RDS Multi-AZ' },
      { name: 'SQS' },
      { name: 'Lambda' },
      { name: 'CI/CD' },
    ],
  },
  {
    id: 'kdu-grading',
    title: 'KDU grading pipeline',
    problem:
      'Program leads graded every submission by hand and wrote every rubric from scratch per cohort. Shipped from zero-durability prototype to crash-safe production in a single sprint.',
    specs: [
      {
        label: 'EVALUATION',
        detail:
          'Claude Code scores submissions across four axes — functionality, code quality, edge-case handling, requirement coverage — returning structured marks with personalised feedback.',
      },
      {
        label: 'RUBRIC GENERATION',
        detail:
          'A multi-stage blueprint-to-rubric pipeline turns an assignment brief into a graded rubric, with human-in-the-loop review gates before it touches real students.',
      },
      {
        label: 'INGESTION',
        detail:
          'Pulls directly from GitHub pull requests with file filtering, so the model reads the submission and not the scaffolding around it.',
      },
      {
        label: 'HANDOFF',
        detail:
          'Every architecture tradeoff documented alongside the code, so the system can be picked up and extended without a walkthrough.',
      },
    ],
    tags: [
      { name: 'React', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'Claude Code' },
      { name: 'AWS' },
      { name: 'LangSmith' },
      { name: 'GitHub API' },
    ],
  },
]
