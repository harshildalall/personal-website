export const sections = ['About', 'Work', 'Leadership', 'Contact'] as const;
export type Section = typeof sections[number];
export interface Experience { company: string; role: string; year: string; date: string; logo: string; href: string; description?: string; }
export const work: Experience[] = [
 {company:'Google',role:'Incoming APM Intern',year:'2027',date:'Summer 2027',logo:'google.svg',href:'https://about.google/'},
 {company:'Talentfoot',role:'AI Product Manager Intern',description:'AI agents for executive recruiting',year:'2026',date:'Jun 2026 – Present',logo:'talentfoot.webp',href:'https://talentfoot.com/'},
 {company:'Snapchat',role:'Co-Project Manager, Product & Software',description:'Content personalization and creator incentives for Spotlight',year:'2026',date:'Mar – Jun 2026',logo:'snapchat.svg',href:'https://www.snapchat.com/'},
 {company:'Uber',role:'Product Management & Research',description:'Catering workflows for the Uber Eats app',year:'2026',date:'Jan – Apr 2026',logo:'uber.svg',href:'https://www.ubereats.com/'}
];
export const leadership: Experience[] = [
 {company:'Product Space at UCLA',role:'Internal Vice President',description:'Leading community growth and product development',year:'2026',date:'Apr 2026 – Present',logo:'product-space.webp',href:'https://www.productspaceucla.org/'},
 {company:'UConsulting',role:'AI & Data Science Committee Director',description:'Building AI tools and recruiting infrastructure',year:'2026',date:'Sep 2025 – Present',logo:'uconsulting.webp',href:'https://www.uconsultingla.com/'}
];
export const contact = [ {label:'Email',href:'mailto:harshildalal@ucla.edu',icon:'email'}, {label:'LinkedIn',href:'https://linkedin.com/in/harshildalall',icon:'linkedin'}, {label:'GitHub',href:'https://github.com/harshildalall',icon:'github'} ] as const;
