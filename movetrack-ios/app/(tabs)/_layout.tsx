import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {colors} from '../../src/theme';
const icons:Record<string,any>={index:'home',entrenar:'fitness',rutas:'map',estadisticas:'stats-chart',ajustes:'settings'};
export default function TabsLayout(){return <Tabs screenOptions={({route})=>({headerStyle:{backgroundColor:colors.bg},headerTintColor:colors.text,tabBarStyle:{backgroundColor:colors.card,borderTopColor:colors.card},tabBarActiveTintColor:colors.green,tabBarInactiveTintColor:colors.muted,tabBarIcon:({color,size})=><Ionicons name={icons[route.name]} size={size} color={color}/>})}><Tabs.Screen name="index" options={{title:'Inicio'}}/><Tabs.Screen name="entrenar" options={{title:'Entrenar'}}/><Tabs.Screen name="rutas" options={{title:'Rutas'}}/><Tabs.Screen name="estadisticas" options={{title:'Progreso'}}/><Tabs.Screen name="ajustes" options={{title:'Ajustes'}}/></Tabs>}
