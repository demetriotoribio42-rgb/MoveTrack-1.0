import {useCallback,useState} from 'react';
import {ScrollView,Text} from 'react-native';
import {useFocusEffect} from 'expo-router';
import {getWorkouts,Workout,pace,duration} from '../../src/workouts';
import {Panel,Label,Big,styles} from '../../src/ui';
export default function Stats(){const [list,setList]=useState<Workout[]>([]);useFocusEffect(useCallback(()=>{getWorkouts().then(setList).catch(()=>{})},[]));const now=Date.now(),week=list.filter(w=>now-new Date(w.startedAt).getTime()<7*86400000),meters=week.reduce((s,w)=>s+w.meters,0),seconds=week.reduce((s,w)=>s+w.seconds,0);return <ScrollView style={styles.page}><Text style={styles.title}>Mi progreso</Text><Label>Últimos 7 días</Label><Panel><Label>Distancia</Label><Big>{(meters/1000).toFixed(2)} km</Big></Panel><Panel><Label>Tiempo</Label><Big>{duration(seconds)}</Big></Panel><Panel><Label>Ritmo medio ponderado</Label><Big>{pace(meters,seconds)}</Big></Panel><Panel><Label>Sesiones</Label><Big>{week.length}</Big></Panel><Label>El pulso se añadirá tras validar los datos disponibles en Apple Salud.</Label></ScrollView>}
