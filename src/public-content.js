const documentURL='https://firestore.googleapis.com/v1/projects/my-portfolio-5ec25/databases/(default)/documents/portfolio/public'
export function decodeFirestore(v){
 if(!v||typeof v!=='object')return undefined
 if('stringValue' in v)return v.stringValue
 if('booleanValue' in v)return v.booleanValue
 if('integerValue' in v)return Number(v.integerValue)
 if('doubleValue' in v)return v.doubleValue
 if('nullValue' in v)return null
 if('arrayValue' in v)return (v.arrayValue.values||[]).map(decodeFirestore)
 if('mapValue' in v)return Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,val])=>[k,decodeFirestore(val)]))
 return undefined
}
export async function loadPublicContent(signal){
 const response=await fetch(documentURL,{signal,cache:'no-cache',credentials:'omit'})
 if(!response.ok)throw Error('Public portfolio content is unavailable.')
 const content=decodeFirestore((await response.json()).fields?.content)
 return content&&Array.isArray(content.projects)?content:null
}
