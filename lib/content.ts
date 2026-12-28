import career from '../content/career.json' with { type: 'json' };
import projectPages from '../content/projects.json' with { type: 'json' };

export type Point = { h: string; t: string; id?: string };
export type Job = { slug: string; company: string; headline: string; dates: string; summary: string; roles: { title: string; dates: string; points: Point[] }[] };
export type Project = { slug: string; title: string; summary: string; context: string; source?: string; sourceLabel?: string; sections: { h: string; p: string[]; table?: string[][]; figure?: string }[] };

export const jobs = career as Job[];
export const projects = projectPages as Project[];

export const site = {
  name: 'Will Chanania',
  url: 'https://willchanania.com',
  role: 'Principal Customer Success Engineer',
  pitch: 'I help enterprise clients get their integrations working and keep them that way, and I build the automation and AI that catch problems before clients have to call.',
  linkedin: 'https://www.linkedin.com/in/will-chanania',
  github: 'https://github.com/wchanania',
};

export const education = [
  { school: 'New York University, Tandon School of Engineering', detail: 'M.S. in Computer Science, AI/ML concentration, expected 2027. Certificate with Distinction from the NYU Bridge course' },
  { school: 'Bucknell University', detail: 'B.A. in Computer Science and Anthropology, 2016. Dean’s List, computer science teaching assistant' },
];

export const tools = [
  ['Languages', 'Python, JavaScript, Ruby, SQL, Java, PHP, Bash, PowerShell'],
  ['Automation and AI', 'MCP, n8n, Retool, Workato, Matik'],
  ['Operations', 'Datadog, Sentry, SumoLogic, Docker, Kubernetes, Jenkins, GitHub Actions, AWS'],
  ['Data', 'MongoDB, MySQL, Snowflake'],
  ['Access control', 'Genetec, Genea, CCure, AMAG, DSX, SALTO'],
];

// How the home page introduces the customer-facing side of the career.
export const customers = [
  { h: 'Enterprise clients', t: 'I’m a primary technical contact for commercial real estate clients. I moved 13 of them to new infrastructure in about two months, working with each client’s IT team on the outreach, the scheduling, and the server work.', href: '/career/vts/', where: 'VTS' },
  { h: 'Showing up in person', t: 'To solve a long-standing hardware problem at a key client’s building, I went there several times, until we had a fix that lasted. The relationship came out stronger.', href: '/career/vts/', where: 'VTS' },
  { h: 'When something breaks', t: 'I step in right away and stay until it’s fixed. I resolved one enterprise client’s escalation in under a week, and I’ve met with a client’s executives to explain what failed and how we’d prevent a repeat.', href: '/career/vts/', where: 'VTS' },
  { h: 'White-glove support', t: 'I supported more than 200 partners and 1,000 staff at one law firm, then 600 people at another, where I trained partners one on one.', href: '/career/davis-polk/', where: 'Davis Polk' },
  { h: 'Front-line support', t: 'I helped web hosting customers by phone, chat, and email, and had the highest average satisfaction score of any support representative during my time there.', href: '/career/inmotion-hosting/', where: 'InMotion Hosting' },
];

// Facts for the assistant that have no page of their own.
export const background = [
  'When he automates client support, he first works out which cases can be automated and which need a human touch.',
  'When he troubleshoots for a customer, he looks for the long-term problem as well as the immediate one. If he does not know an answer, he says so and finds the person who does.',
  'He likes teaching: he has mentored teammates, trained new hires, and trained law firm partners one on one.',
  'He has worked directly with customers in every role: web hosting customers, law firm partners, insurance customers, small-business owners, and now enterprise commercial real estate clients.',
  'He says clients and coworkers trust him because they can tell he is looking out for them.',
  'He taught himself n8n, Workato, and Retool.',
  'He double majored in computer science and anthropology because he believes understanding human behavior is critical to building technology that solves real problems.',
];

export const interests = 'Chess, Raspberry Pi tinkering, space, and Liverpool FC';

export const featured = [
  { href: '/projects/failing-integrations/', title: 'Finding failing integrations', where: 'VTS', text: 'I went looking for client integrations that were failing unnoticed, traced the causes, and built the dashboard that tracks the repairs.', result: '150+ found, 40+ resolved in 3 months', tech: ['React', 'SQL', 'Python', 'Retool'] },
  { href: '/projects/support-agent/', title: 'AI support agent', where: 'VTS', text: 'A Claude agent that investigates support issues across Jira, Zendesk, Datadog, Sentry, Confluence, and the production codebase.', result: '62% less investigation time', tech: ['Claude', 'MCP'] },
  { href: '/projects/eden-trading-post/', title: 'Eden Trading Post', where: 'Personal project', text: 'A platform that identifies, prices, and sells trading cards on eBay. I labeled the dataset and trained the vision model that finds the parts of each card.', result: 'In production since May 2026', tech: ['YOLOv8', 'CLIP', 'Python', 'FastAPI', 'React', 'PostgreSQL'] },
  { href: '/career/vts/#pipeline', title: 'Support automation pipeline', where: 'VTS', text: 'One pipeline connects Zendesk, Jira, and Slack to create tickets, route escalations, assign squads, and keep statuses in sync.', result: 'Runs 200+ times a day', tech: ['n8n', 'Workato', 'Retool'] },
  { href: '/career/clearcover/', title: 'Support platform', where: 'Clearcover', text: 'A web app that brought 11+ APIs together and automated more than 20 support processes.', result: '30% fewer bug escalations', tech: ['Flask', 'Docker', 'Kubernetes', 'AWS'] },
  { href: '/projects/grid-outage-risk/', title: 'Power grid outage risk', where: 'NYU', text: 'A team platform that predicts county-level outage risk across the U.S. I built the dashboard framework and the Spark analysis layer.', result: '526,000 outages analyzed', tech: ['Spark', 'MongoDB', 'Streamlit'] },
  { href: '/projects/studyvibes/', title: 'StudyVibes', where: 'NYU', text: 'A web app where students find, join, and organize study sessions, with attendee limits, shared resources, and email reminders.', result: '37 of 41 commits', tech: ['Flask', 'MySQL', 'JavaScript'] },
];

// Pages the assistant may point visitors to.
export const pages: Record<string, string> = {
  '/career/': 'Career',
  '/projects/': 'Projects',
  '/resume/': 'Resume',
  '/freelance/': 'Freelance',
  '/contact/': 'Contact',
  ...Object.fromEntries(jobs.map((j) => [`/career/${j.slug}/`, j.company])),
  ...Object.fromEntries(projects.map((p) => [`/projects/${p.slug}/`, p.title])),
};
