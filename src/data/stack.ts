import type { StackGroup } from './types'

export const stackGroups: StackGroup[] = [
  { label: 'Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript'] },
  { label: 'Backend', items: ['Spring Boot', 'Node.js', 'REST APIs', 'FastAPI'] },
  { label: 'Frontend', items: ['React.js', 'Redux', 'HTML', 'CSS', 'SCSS'] },
  {
    label: 'Generative AI',
    items: [
      'LLMs',
      'LangChain',
      'LangGraph',
      'RAG',
      'AI agents',
      'Vector databases',
      'Prompt engineering',
      'Claude Code',
    ],
    featured: true,
  },
  { label: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { label: 'Cloud & tooling', items: ['AWS', 'Terraform', 'Git', 'GitHub', 'Postman', 'LangSmith'] },
  { label: 'Foundations', items: ['Data structures', 'Operating systems', 'OOP', 'DBMS'] },
]
