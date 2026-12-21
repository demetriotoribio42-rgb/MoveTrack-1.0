import React from 'react';
import {Text,View,Pressable,StyleSheet} from 'react-native';
import {colors,card} from './theme';
export function Panel({children}:{children:React.ReactNode}){return <View style={card}>{children}</View>}
export function Label({children}:{children:React.ReactNode}){return <Text style={styles.label}>{children}</Text>}
export function Big({children}:{children:React.ReactNode}){return <Text style={styles.big}>{children}</Text>}
export function Button({title,onPress,secondary=false,disabled=false}:{title:string;onPress:()=>void;secondary?:boolean;disabled?:boolean}){return <Pressable disabled={disabled} onPress={onPress} style={[styles.button,secondary&&{backgroundColor:'#294557'},disabled&&{opacity:.45}]}><Text style={styles.buttonText}>{title}</Text></Pressable>}
export const styles=StyleSheet.create({page:{flex:1,backgroundColor:colors.bg,padding:18},title:{fontSize:28,fontWeight:'800',color:colors.text,marginBottom:18},label:{color:colors.muted,fontSize:14,marginBottom:8},big:{color:colors.text,fontSize:30,fontWeight:'800'},text:{color:colors.text,fontSize:16},button:{backgroundColor:'#087c60',padding:15,borderRadius:14,alignItems:'center',marginVertical:6},buttonText:{color:'#fff',fontWeight:'800',fontSize:16}});
