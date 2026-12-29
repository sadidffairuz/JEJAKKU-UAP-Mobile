import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
type IconName=keyof typeof Ionicons.glyphMap;
const items:{label:string;route:'/'|'/search'|'/timeline'|'/stats'|'/profile';icon:IconName;active:IconName}[]=[
 {label:'Beranda',route:'/',icon:'home-outline',active:'home'},
 {label:'Jelajah',route:'/search',icon:'compass-outline',active:'compass'},
 {label:'Jurnal',route:'/timeline',icon:'book-outline',active:'book'},
 {label:'Statistik',route:'/stats',icon:'stats-chart-outline',active:'stats-chart'},
 {label:'Profil',route:'/profile',icon:'person-outline',active:'person'},
];
export default function BottomNav(){const router=useRouter();const pathname=usePathname();return <View style={s.wrap}><View style={s.nav}>{items.map(item=>{const selected=pathname===item.route||(item.route==='/timeline'&&pathname.startsWith('/activity'))||(item.route==='/search'&&pathname==='/activity');return <Pressable key={item.route} onPress={()=>router.push(item.route)} style={s.item} accessibilityRole="tab" accessibilityState={{selected}}><View style={[s.iconBox,selected&&s.selected]}><Ionicons name={selected?item.active:item.icon} size={19} color={selected?colors.white:colors.textSecondary}/></View><Text style={[s.label,selected&&s.labelActive]}>{item.label}</Text></Pressable>;})}</View></View>}
const s=StyleSheet.create({wrap:{position:'absolute',left:0,right:0,bottom:0,paddingHorizontal:13,paddingBottom:9,paddingTop:7},nav:{flexDirection:'row',justifyContent:'space-around',backgroundColor:colors.surface,borderRadius:23,paddingVertical:8,borderWidth:1,borderColor:colors.border,elevation:9,shadowColor:colors.primaryDark,shadowOffset:{width:0,height:5},shadowOpacity:.11,shadowRadius:14},item:{flex:1,alignItems:'center',gap:3},iconBox:{width:35,height:30,borderRadius:11,alignItems:'center',justifyContent:'center'},selected:{backgroundColor:colors.primary},label:{fontSize:8,fontWeight:'700',color:colors.textLight},labelActive:{color:colors.primary,fontWeight:'900'}});
