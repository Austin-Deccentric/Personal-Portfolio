// Single source for the stack page. Screens first: Austin works across the whole app.
export interface StackGroup {
  name: string;
  desc: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    name: 'Screens',
    desc: 'What people see and click.',
    items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'Astro'],
  },
  {
    name: 'Server and data',
    desc: 'The API and where the data lives.',
    items: ['Python', 'FastAPI', 'SQLModel', 'SQLAlchemy', 'Pydantic', 'PostgreSQL', 'Redis', 'Alembic'],
  },
  {
    name: 'Shipping',
    desc: 'Getting it online and keeping it there.',
    items: ['Docker', 'Linux', 'Git', 'Render', 'Vercel', 'Netlify', 'Neon'],
  },
  {
    name: 'Checking it works',
    desc: 'Tests and checks that run before anything goes live.',
    items: ['pytest', 'Playwright', 'axe-core', 'Ruff', 'ESLint'],
  },
  {
    name: 'AI',
    desc: 'Used in VoiceDesk.',
    items: ['Language model APIs', 'Speech-to-text', 'Swappable model providers'],
  },
  {
    name: 'Learning next',
    desc: '',
    items: ['Agentic AI', 'Cloud infrastructure', 'Data pipelines'],
  },
];
