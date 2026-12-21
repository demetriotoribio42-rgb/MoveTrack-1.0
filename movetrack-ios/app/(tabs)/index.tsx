import {useCallback,useState} from 'react';
import {ScrollView,Text,View} from 'react-native';
import {useFocusEffect,useRouter} from 'expo-router';
import {getWorkouts,Workout,duration} from '../../src/workouts';
import {Panel,Label,Big,Button,styles} from '../../src/ui';
export default function Home(){const [list,setList]=useState<Workout[]>([]);const router=useRouter();useFocusEffect(useCallback(()=>{getWorkouts().then(setList).catch(()=>{});},[]));const meters=list.reduce((s,w)=>s+w.meters,0),seconds=list.reduce((s,w)=>s+w.seconds,0);return <ScrollView style={styles.page}><Text style={styles.title}>MoveTrack 🏃</Text><Panel><Label>Distancia acumulada</Label><Big>{(meters/1000).toFixed(2)} km</Big></Panel><Panel><Label>Tiempo de actividad</Label><Big>{duration(seconds)}</Big></Panel><Panel><Label>Entrenamientos guardados</Label><Big>{list.length}</Big></Panel><Button title="Iniciar entrenamiento" onPress={()=>router.navigate('/entrenar')}/><Text style={[styles.label,{marginTop:18}]}>Tus datos se guardan localmente en este iPhone.</Text></ScrollView>}
