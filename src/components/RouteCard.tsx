import { useEffect, useRef } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { distanceInMeters } from '../services/trackingService';
import type { Coordinates } from '../types/location';
import { colors } from '../constants/colors';

const html = `<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<div id="m" style="position:fixed;inset:0"></div>
<script>
var m=L.map('m',{zoomControl:false}).setView([-7.92,112.6],15),line,dot,timer;
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(m);
function draw(p){
  if(!p.length)return; clearInterval(timer);
  if(!line){line=L.polyline([],{color:'#D96B32',weight:6}).addTo(m);dot=L.circleMarker(p[0],{radius:9,color:'#fff',fillColor:'#173F35',fillOpacity:1}).addTo(m);}
  var a=p[p.length-2]||p[0],b=p[p.length-1],i=0;
  timer=setInterval(function(){i++;var c=[a[0]+(b[0]-a[0])*i/20,a[1]+(b[1]-a[1])*i/20];
    line.setLatLngs(p.slice(0,-1).concat([c]));dot.setLatLng(c);m.panTo(c,{animate:false});if(i>=20)clearInterval(timer);},50);
}
</script>`;

export default function RouteCard({ route, startedAt }: { route: Coordinates[]; startedAt: number }) {
  const web = useRef<WebView>(null);
  const card = useRef<View>(null);
  const draw = () => web.current?.injectJavaScript(`draw(${JSON.stringify(route.map((p) => [p.latitude, p.longitude]))});true;`);
  useEffect(() => { draw(); }, [route]);
  const km = route.slice(1).reduce((t, p, i) => t + distanceInMeters(route[i], p), 0) / 1000;
  const minutes = Math.round((Date.now() - startedAt) / 60000);
  const share = async () => {
    try {
      await Sharing.shareAsync(await captureRef(card, { format: 'png' }));
    } catch {
      Alert.alert('Gagal membagikan', 'Coba lagi.');
    }
  };
  return (
    <View style={{ marginTop: 16 }}>
      <View ref={card} collapsable={false} style={{ backgroundColor: colors.primary, borderRadius: 20, padding: 12 }}>
        <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16, marginBottom: 8 }}>JEJAKKU</Text>
        <View style={{ height: 260, borderRadius: 14, overflow: 'hidden' }}>
          <WebView ref={web} originWhitelist={['*']} source={{ html, baseUrl: 'https://jejakku.app' }} onLoadEnd={draw} androidLayerType="software" />
        </View>
        <Text style={{ color: '#fff', fontWeight: '800', marginTop: 10 }}>{km.toFixed(2)} km  •  {minutes} menit  •  {route.length} titik</Text>
      </View>
      <Pressable onPress={share} style={{ backgroundColor: colors.accent, borderRadius: 14, padding: 14, marginTop: 10, alignItems: 'center' }}>
        <Text style={{ color: '#fff', fontWeight: '800' }}>Bagikan Jejak</Text>
      </Pressable>
    </View>
  );
}
