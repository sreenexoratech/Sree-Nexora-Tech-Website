import type { TeamMember } from '../types';
import naveenPhoto from '../assets/team-naveen.jpg';
import logithPhoto from '../assets/team-logith.jpg';
import annSweetllinPhoto from '../assets/team-ann-sweetllin.jpg';
import aliceSahayaPhoto from '../assets/team-alice-sahaya.jpg';
import akshayaPhoto from '../assets/team-akshaya.jpg';

export const teamMembersData: TeamMember[] = [
  {
    id: 'naveen-s',
    name: 'Naveen S',
    role: 'Web & Software Developer',
    department: 'Engineering',
    photo: naveenPhoto,
    summary:
      'Building responsive web interfaces, scalable full-stack applications, and reliable enterprise software modules.'
  },
  {
    id: 'logith-s',
    name: 'Logith S',
    role: 'Web & Software Developer',
    department: 'Engineering',
    photo: logithPhoto,
    summary:
      'Engineering performant web applications, backend workflows, and customized business software solutions.'
  },
  {
    id: 'ann-g-sweetllin-lincy',
    name: 'Ann G Sweetllin Lincy',
    role: 'Web & Software Developer',
    department: 'Engineering',
    photo: annSweetllinPhoto,
    summary:
      'Crafting clean frontend experiences, modular software components, and dependable client-ready web platforms.'
  },
  {
    id: 'alice-sahaya-anbarasi-s',
    name: 'Alice Sahaya Anbarasi S',
    role: 'Business Development Executive',
    department: 'Business Development',
    photo: aliceSahayaPhoto,
    summary:
      'Driving client partnerships, enterprise discovery, and tailored solution alignment for growing organizations.'
  },
  {
    id: 'akshaya-m',
    name: 'Akshaya M',
    role: 'Digital Marketing',
    department: 'Digital Marketing',
    photo: akshayaPhoto,
    summary:
      'Managing brand visibility, search growth, and performance-driven digital marketing campaigns for client success.'
  }
];
