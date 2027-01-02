export const caseStudies={
  mafia:{problem:'Create a replayable social-deduction experience that supports both multiplayer sessions and solo practice.',features:['Real-time multiplayer rooms','Role-based social deduction','Offline practice with bots','Web access and Android release'],approach:'Combine game-state logic with interactive rooms, role management and a consistent game interface.',outcome:'A publicly accessible flagship game. The web game and Android downloads remain available.'},
  bistro:{problem:'Translate a restaurant design concept into a responsive, usable experience.',features:['Searchable menu and category filters','Reservation demo with form validation','Browser-persisted reservation and cancellation','Responsive restaurant interface'],approach:'Build the layout around browsing, menu selection and a simple reservation workflow.',outcome:'A hosted restaurant concept; reservations are illustrative and do not reach a real restaurant.'},
  lyari:{problem:'Turn a laptop catalogue into a clearer shopping experience with a complete demo flow.',features:['Product search and sorting','Brand and category filters','Product detail views','Persistent cart and simulated checkout'],approach:'Separate catalogue state, product presentation and cart calculations to make the storefront usable across screen sizes.',outcome:'A live storefront demonstration. No products are sold and no payment is processed.'},
  ledger:{problem:'Make personal income and expense tracking easier to understand.',features:['Transaction creation and deletion','Balance, income and expense summaries','CSV export','Google sign-in and private Firestore configuration'],approach:'Use React state and calculation helpers for guest mode, with a separate cloud storage path for authenticated users.',outcome:'Guest transaction management is verified; authenticated cloud saving has not been independently verified.'},
  blog:{problem:'Present a developer journal with an editorial workflow without requiring a paid Express server.',features:['Public articles and category filters','Article reader','Google-authenticated editor','Private Firestore publishing configuration'],approach:'Keep the original backend experiment and deliver a standalone Firebase-hosted reader and editor.',outcome:'Public reading is verified. Authenticated publishing is configured but not independently verified.'},
  ai:{problem:'Demonstrate AI integration while avoiding shared API keys or unexpected usage charges.',features:['Interactive sample prompts','Personal Gemini API-key input','Model selection','Conversation reset and error handling'],approach:'Keep curated sample responses explicit and let users connect their own eligible Gemini key for live requests.',outcome:'The public sample playground works. Real generation requires a visitor-provided API key and has not been independently verified.'}
}
export const careerTimeline=[
  {period:'2024',title:'Freelance web development',type:'Experience',description:'Started freelance development work with WordPress and React, including responsive websites and hosting management, as documented in my earlier résumé.'},
  {period:'2025',title:'Intermediate studies — Pre-Engineering',type:'Education',description:'Studied at a government college in Karachi, Pakistan. My earlier résumé listed these studies as ongoing; completion is not recorded here.'},
  {period:'2026',title:'Independent game development',type:'Project',description:'Developed Who Is Mafia?, a social-deduction game with multiplayer rooms, role-based play and Android access.'},
  {period:'2027',title:'Public project releases',type:'Milestone',description:'Published Bistro Bliss, Lyari Zone, Ledger Studio, Dev Notes and Gemini Lab, and consolidated my public developer portfolio.'}
]

export const commands=['help','about','projects','skills','contact','github','cv','clear']
export function terminalResponse(command,content){
 switch(command.trim().toLowerCase()){
  case 'help':return 'Commands: '+commands.join(' · ')
  case 'about':return content.name+' — '+content.headline+'\n'+content.bio
  case 'projects':return content.projects.map(p=>p.title+' — '+p.category+' | '+(p.demo||'Demo unavailable')).join('\n')
  case 'skills':return content.skills.map(g=>g.name+': '+g.skills.join(', ')).join('\n')
  case 'contact':return content.email
  case 'github':return content.github||'GitHub profile not set.'
  case 'cv':return 'Download the résumé from the Career section.'
  default:return 'Unknown command. Type help to explore.'
 }
}
