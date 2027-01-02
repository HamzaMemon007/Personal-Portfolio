import {initializeApp,getApps} from 'firebase/app'
import {getAuth,signInAnonymously} from 'firebase/auth'
import {getFirestore,collection,doc,writeBatch,serverTimestamp,query,orderBy,limit,getDocs,updateDoc,runTransaction,getAggregateFromServer,count,sum,getCountFromServer,where,Timestamp} from 'firebase/firestore'
import {auth,db,config,configured} from './firebase.js'
export async function sendInquiry(subject,message){
 const u=auth?.currentUser
 if(!u?.emailVerified||!u.email)throw Error('Sign in with a verified Google account first.')
 subject=subject.trim();message=message.trim()
 if(subject.length<3||subject.length>100||message.length<10||message.length>2000)throw Error('Enter a subject (3–100 characters) and message (10–2000 characters).')
 const ref=doc(collection(db,'inquiries')),batch=writeBatch(db)
 batch.set(ref,{uid:u.uid,email:u.email,name:(u.displayName||'Visitor').slice(0,120),subject,message,status:'new',createdAt:serverTimestamp()})
 batch.set(doc(db,'inquiryThrottle',u.uid),{lastId:ref.id,updatedAt:serverTimestamp()})
 await batch.commit()
}
export async function listInquiries(){return (await getDocs(query(collection(db,'inquiries'),orderBy('createdAt','desc'),limit(50)))).docs.map(d=>({id:d.id,...d.data()}))}
export async function setInquiryStatus(id,status){await updateDoc(doc(db,'inquiries',id),{status})}
export async function recordVisit(){
 if(!configured)throw Error('Analytics unavailable.')
 const app=getApps().find(a=>a.name==='portfolio-analytics')||initializeApp(config,'portfolio-analytics')
 const a=getAuth(app);await a.authStateReady();const u=a.currentUser||(await signInAnonymously(a)).user
 if(!u.isAnonymous)throw Error('Analytics account unavailable.')
 const ref=doc(getFirestore(app),'analyticsVisits',u.uid)
 await runTransaction(getFirestore(app),async tx=>{
  const prev=await tx.get(ref)
  if(!prev.exists())tx.set(ref,{firstVisit:serverTimestamp(),lastVisit:serverTimestamp(),visits:1})
  else if(Date.now()-prev.data().lastVisit.toMillis()>21*3600000)tx.update(ref,{lastVisit:serverTimestamp(),visits:prev.data().visits+1})
 })
}
export async function analyticsSummary(){
 const col=collection(db,'analyticsVisits')
 const [all,recent]=await Promise.all([getAggregateFromServer(col,{visitors:count(),visits:sum('visits')}),getCountFromServer(query(col,where('lastVisit','>=',Timestamp.fromMillis(Date.now()-7*86400000))))])
 return {...all.data(),recent:recent.data().count}
}
