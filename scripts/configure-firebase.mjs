import fs from 'node:fs'
const c=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).result.sdkConfig
if(c.projectId!=='my-portfolio-5ec25'||c.appId!=='1:61758688491:web:123cd7798ef0cc849842ae')throw Error('Wrong Firebase project or app. Deployment aborted.')
const keys={apiKey:'VITE_FIREBASE_API_KEY',authDomain:'VITE_FIREBASE_AUTH_DOMAIN',projectId:'VITE_FIREBASE_PROJECT_ID',appId:'VITE_FIREBASE_APP_ID'}
if(Object.keys(keys).some(k=>!c[k]))throw Error('Missing configuration')
fs.writeFileSync('.env.local',Object.entries(keys).map(([k,v])=>v+'='+c[k]).join('\n')+'\n')
