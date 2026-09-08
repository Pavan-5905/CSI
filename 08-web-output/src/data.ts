import csiLogo from '../../01-branding/CSI-Logo.png'
import dietLogo from '../../01-branding/DIET-Logo.png'
import bugBash from '../../02-event-posters/Bug-Bash-Arena.jpg'
import eArt from '../../02-event-posters/E-Art.jpg'
import masterGit from '../../02-event-posters/Master-Git-Workshop.png'
import outputQuest from '../../02-event-posters/Output-Quest.jpg'
import sharkTank from '../../02-event-posters/Shark-Tank.jpg'
import songSnap from '../../02-event-posters/SongSnap-Showdown.jpg'
import techMehendi from '../../02-event-posters/Tech-Mehendi.jpg'
import techTambola from '../../02-event-posters/Tech-Tambola.jpg'
import supportingManagementAward from '../../03-achievements/Best-CSI-Supporting-Management-Award.png'
import innovativeResearchAward from '../../03-achievements/Institute-Innovative-Research-Award.png'
import registrationQR from '../../04-registration-and-social/Registration-QR.png'
import nctctMedia from '../../07-nctct/IMG-20260907-WA0028.jpg'

export type SectionMeta = { id: string; number: string; title: string; eyebrow: string; summary: string }

export const sections: SectionMeta[] = [
  ['welcome', '01', 'CSI @ DIET', 'DIET CSI STUDENT CHAPTER', 'More than a membership.'],
  ['college', '02', 'What do you want from college?', 'THE FIRST QUESTION', 'Choose the kind of growth you want to create.'],
  ['why', '03', 'Why are we here?', 'THE GAP', 'College gives you a degree. What gives you the experience?'],
  ['identity', '04', 'Who are you?', 'IDENTITY CHALLENGE', 'You are not just a first-year student.'],
  ['what-is-csi', '05', 'What is CSI?', 'THE PLATFORM', 'A student chapter turns curiosity into action.'],
  ['comparison', '06', 'CSI vs. other professional bodies', 'FIND YOUR FIT', 'Different organizations. Different strengths.'],
  ['diet-csi', '07', 'CSI @ DIET', 'OUR CHAPTER', 'A place to learn, build, connect and lead.'],
  ['what-we-do', '08', 'What we do', 'THE ACTIVITY ECOSYSTEM', 'Many entry points. One shared momentum.'],
  ['events', '09', 'Our events', 'PROOF, NOT PROMISES', 'Poster artwork from the activities our chapter has conducted.'],
  ['nctct', '10', 'NCTCT', 'BEYOND COMPETITIONS', 'Research, industry interaction, paper presentation, project expo and academic collaboration.'],
  ['gain', '11', 'What you gain', 'CAPABILITY FIRST', 'The resume line comes later. The capability comes first.'],
  ['beyond', '12', 'Beyond the classroom', 'PRACTICAL EXPOSURE', 'Experience is built one move at a time.'],
  ['journey', '13', 'Your CSI journey', 'FOUR YEARS, MANY FIRST MOVES', 'Freshers do not need experience. They need a first move.'],
  ['team', '14', 'Meet our team', 'THE PEOPLE WHO MAKE IT MOVE', 'A chapter is built by people who show up for one another.'],
  ['behind', '15', 'Behind every event', 'THE ENGINE', 'Events are the visible layer. Teams are the engine.'],
  ['upcoming', '16', 'Upcoming opportunities', 'WHAT COULD YOU TRY?', 'The next experience can start with a small yes.'],
  ['membership', '17', 'Membership: what changes?', 'THE DIFFERENCE IS PARTICIPATION', 'Membership is not the destination. Participation is.'],
  ['legacy', '18', 'Our legacy, our chapter', 'RECOGNITION', 'Legacy matters. But the next chapter is yours.'],
  ['join', '19', 'Join CSI', 'YOUR FIRST MOVE', 'Start with registration. Continue with action.'],
  ['conclusion', '20', 'Welcome to CSI', 'THE BEGINNING', 'Do not just attend college. Build something people remember.'],
].map(([id, number, title, eyebrow, summary]) => ({ id, number, title, eyebrow, summary }))

const assets: Record<string, string> = {
  '01-branding/CSI-Logo.png': csiLogo,
  '01-branding/DIET-Logo.png': dietLogo,
  '02-event-posters/Bug-Bash-Arena.jpg': bugBash,
  '02-event-posters/E-Art.jpg': eArt,
  '02-event-posters/Master-Git-Workshop.png': masterGit,
  '02-event-posters/Output-Quest.jpg': outputQuest,
  '02-event-posters/Shark-Tank.jpg': sharkTank,
  '02-event-posters/SongSnap-Showdown.jpg': songSnap,
  '02-event-posters/Tech-Mehendi.jpg': techMehendi,
  '02-event-posters/Tech-Tambola.jpg': techTambola,
  '03-achievements/Best-CSI-Supporting-Management-Award.png': supportingManagementAward,
  '03-achievements/Institute-Innovative-Research-Award.png': innovativeResearchAward,
  '04-registration-and-social/Registration-QR.png': registrationQR,
  '07-nctct/IMG-20260907-WA0028.jpg': nctctMedia,
}

export const asset = (file: string) => assets[file]

export const events = [
  { name: 'E-Art', image: eArt, category: 'Creative' },
  { name: 'Bug Bash Arena', image: bugBash, category: 'Technical' },
  { name: 'Tech Mehendi', image: techMehendi, category: 'Creative' },
  { name: 'SongSnap Showdown', image: songSnap, category: 'Community' },
  { name: 'Output Quest', image: outputQuest, category: 'Technical' },
  { name: 'Shark Tank', image: sharkTank, category: 'Entrepreneurship' },
  { name: 'Tech Tambola', image: techTambola, category: 'Community' },
  { name: 'Master Git Workshop', image: masterGit, category: 'Technical' },
]

export const awards = [
  { name: 'Best CSI Supporting Management Award', image: supportingManagementAward },
  { name: 'Institute Innovative Research Award', image: innovativeResearchAward },
]

export const team = [
  ['Chairman', 'Sri Dadi Ratnakar'], ['Principle', 'Dr. R. Vaikunta Rao'], ['Convenor (CSE)', 'Dr. K. Sujatha'],
  ['Faculty Coordinator', 'Mrs. P. Kanaka Maha Lakshmi'], ['Faculty Coordinator', 'Mrs. CH. Gunna Maha Lakshmi'],
  ['Student Chair', 'Pavan Kumar Ketha'], ['President', 'Deva Harsha Gummidi'], ['Secretary', 'Pravennela Pilla'],
  ['Publicity Lead', 'Sravani N'], ['Media Lead', 'Venkata Tarun Kumar Gonthini'], ['Photography', 'Yalala Hemanth'],
  ['Event Analyst', 'Tejesh Sai Charan Peddapudi'], ['Event Organizer', 'Jasmitha Malla'], ['Event Organizer', 'Sanjana Althi'],
  ['Event Organizer', 'Harika Pragada'], ['Event Organizer', 'Bhagya Sri Ellapu'], ['Treasurer', 'Surendra Chinni'],
  ['Designer', 'Karthik Kumar Palle'], ['Publicity', 'Akshaya Kodukula'], ['Publicity', 'Neeraja Karri'],
  ['Publicity', 'Bhavya Sri A'], ['Publicity', 'Poorna Chandar D'], ['Publicity', 'Harsha Vardhan K'], ['Publicity', 'Jaswant N'],
].map(([role, name]) => ({ role, name }))

export const officialLinks = {
  registration: 'https://forms.gle/TAz69cLP4kZ2xWJTA',
  facebook: 'https://www.facebook.com/csi.diet',
  instagram: 'https://www.instagram.com/diet.csi/',
  website: 'https://diet.edu.in/pb_csi',
}
