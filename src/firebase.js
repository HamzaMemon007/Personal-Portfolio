import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, doc, getDoc, collection, getDocs, query, orderBy, limit, runTransaction, serverTimestamp } from 'firebase/firestore'
const env=import.meta.env
export const config={apiKey:env.VITE_FIREBASE_API_KEY,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID}
export const configured=Object.values(config).every(Boolean) && config.projectId==='my-portfolio-5ec25'
const app=configured?initializeApp(config):null
export const auth=app?getAuth(app):null
export const db=app?getFirestore(app):null
export function watchUser(fn){return auth?onAuthStateChanged(auth,fn):()=>{}}
export async function login(){if(!auth)throw Error('Firebase is not configured.');return signInWithPopup(auth,new GoogleAuthProvider())}
export async function logout(){if(auth) return signOut(auth)}
export async function isAdmin(uid){if(!db)return false;return (await getDoc(doc(db,'admins',uid))).exists()}
export async function loadContent(){if(!db)return null;const snap=await getDoc(doc(db,'portfolio','public'));return snap.exists()?snap.data().content:null}
export async function saveContent(content,expected){if(!db)throw Error('Firebase is not configured.');const ref=doc(db,'portfolio','public'),rev=doc(collection(db,'portfolioRevisions'));await runTransaction(db,async tx=>{const old=await tx.get(ref);const raw=old.exists()?old.data().content:null;if(expected!==undefined){const {normalizeContent}=await import('./content.js');const stable=v=>JSON.stringify(v,(_,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x);if(stable(normalizeContent(raw))!==stable(expected))throw Error('Published content changed. Reload before publishing.')}tx.set(ref,{content,updatedAt:serverTimestamp()});tx.set(rev,{content,createdAt:serverTimestamp(),uid:auth.currentUser.uid})})}
export async function listRevisions(){if(!db)return [];return (await getDocs(query(collection(db,'portfolioRevisions'),orderBy('createdAt','desc'),limit(20)))).docs.map(d=>({id:d.id,...d.data()}))}
