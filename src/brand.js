export const origin='https://my-portfolio-5ec25.web.app'
export const projectRoutes={
 mafia:'who-is-mafia',bistro:'bistro-bliss',ai:'gemini-lab',lyari:'lyari-zone',ledger:'ledger-studio',blog:'dev-notes'
}
export const projectPath=p=>projectRoutes[p.id]?'/projects/'+projectRoutes[p.id]+'/':''
export const releases=[
 {date:"2027-01-02",version:"V7",title:"Cinematic welcome & precise previews",body:"Branded entry screen, lightweight page transitions, uncropped project screenshots and full-size case-study previews."},
 {date:'2027-01-02',version:'V6',title:'Developer brand & discoverability',body:'Individual project case studies, searchable HTML pages, Urdu portfolio, keyboard navigation, and installable portfolio shell.'},
 {date:'2027-01-02',version:'V5',title:'Portfolio management',body:'Career timeline, CV, GitHub activity, private inquiry inbox, privacy-conscious visitor counts and developer terminal.'},
 {date:'2027-01-01',version:'V4',title:'Project showcase',body:'Cinematic developer identity, featured project carousel, category filters and live project demos.'}
]
export const urdu={
 headline:'گیم اور سافٹ ویئر ڈیولپر',
 bio:'میں حمزہ میمن ہوں، کراچی، پاکستان سے ایک خود سیکھا ہوا ڈیولپر۔ میں React، JavaScript اور Firebase کے ساتھ گیمز، ویب ایپلیکیشنز اور انٹرایکٹو تجربات بناتا ہوں۔',
 tagline:'گیمز بنانا۔ بہترین ڈیجیٹل تجربات تیار کرنا۔',
 descriptions:{mafia:'ملٹی پلیئر سماجی پہیلی گیم جس میں کردار، حکمت عملی اور کمپیوٹر مخالفین شامل ہیں۔',bistro:'ریستوران کی ایک ویب سائٹ کا نمونہ، جس میں مینو، فلٹر اور ریزرویشن کی سہولت ہے۔',ai:'جیمنی اے پی آئی کے ساتھ انٹرایکٹو پرامپٹ اسٹوڈیو اور نمونہ گفتگو۔',lyari:'الیکٹرانکس کی آن لائن دکان کا نمونہ، مصنوعات کی تلاش اور کارٹ کے ساتھ۔',ledger:'آمدنی، اخراجات اور مالی ریکارڈ کے لیے React ڈیش بورڈ۔',blog:'مضامین پڑھنے اور لکھنے کے لیے ڈیولپر بلاگ کا نمونہ۔'}
}
