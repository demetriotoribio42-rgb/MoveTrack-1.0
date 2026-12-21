import AsyncStorage from '@react-native-async-storage/async-storage';
export type Sport = 'Caminar'|'Correr'|'Ciclismo'|'Senderismo';
export type Point = {latitude:number;longitude:number;timestamp:number};
export type Workout = {id:string;sport:Sport;startedAt:string;seconds:number;meters:number;points:Point[]};
const KEY='movetrack.workouts.v1';
export async function getWorkouts():Promise<Workout[]>{const raw=await AsyncStorage.getItem(KEY);if(!raw)return [];try{const data=JSON.parse(raw);return Array.isArray(data)?data:[]}catch{return []}}
export async function saveWorkout(w:Workout){const all=await getWorkouts();await AsyncStorage.setItem(KEY,JSON.stringify([w,...all]));}
export async function removeWorkout(id:string){const all=await getWorkouts();await AsyncStorage.setItem(KEY,JSON.stringify(all.filter(w=>w.id!==id)));}
export function distance(a:Point,b:Point){const r=6371000,rad=Math.PI/180,dLat=(b.latitude-a.latitude)*rad,dLon=(b.longitude-a.longitude)*rad;const x=Math.sin(dLat/2)**2+Math.cos(a.latitude*rad)*Math.cos(b.latitude*rad)*Math.sin(dLon/2)**2;return 2*r*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));}
export function duration(seconds:number){return `${Math.floor(seconds/3600).toString().padStart(2,'0')}:${Math.floor(seconds%3600/60).toString().padStart(2,'0')}:${Math.floor(seconds%60).toString().padStart(2,'0')}`;}
export function pace(meters:number,seconds:number){if(meters<10)return '--';const s=seconds/(meters/1000);return `${Math.floor(s/60)}:${Math.floor(s%60).toString().padStart(2,'0')} min/km`;}
