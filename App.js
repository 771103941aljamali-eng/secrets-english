
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const WORDS = [
  {en:'Apple', ar:'تفاحة', cat:'Words'}, {en:'Book', ar:'كتاب', cat:'Words'},
  {en:'Cat', ar:'قطة', cat:'Animals'}, {en:'Dog', ar:'كلب', cat:'Animals'},
  {en:'Hello', ar:'مرحبا', cat:'Sentences'}, {en:'Thank you', ar:'شكرا لك', cat:'Sentences'},
  {en:'One', ar:'واحد', cat:'Numbers'}, {en:'Two', ar:'اثنان', cat:'Numbers'},
];
const LETTERS = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];

export default function App(){
  const [lang,setLang]=useState(null);
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [signed,setSigned]=useState(false);
  const [section,setSection]=useState('Home');
  const [search,setSearch]=useState('');

  if(!lang){
    return (
      <View style={styles.container}>
        <Text style={styles.logo}>📖 E</Text>
        <Text style={styles.title}>أسرار اللغة الإنجليزية</Text>
        <Text style={styles.subtitle}>Secrets of English</Text>
        <Text style={styles.desc}>تعلم الإنجليزية من الصفر للاحتراف</Text>
        <TouchableOpacity style={styles.btn} onPress={()=>setLang('ar')}><Text style={styles.btnText}>العربية - Arabic</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn2} onPress={()=>setLang('en')}><Text style={styles.btnText}>English - الإنجليزية</Text></TouchableOpacity>
        <StatusBar style="light" />
      </View>
    );
  }
  if(!signed){
    return (
      <View style={styles.container}>
        <Text style={styles.title}>أسرار اللغة الإنجليزية</Text>
        <Text style={styles.subtitle}>Secrets of English</Text>
        <Text style={styles.label}>الاسم / Name</Text>
        <TextInput style={styles.input} placeholder="اكتب اسمك" value={name} onChangeText={setName} />
        <Text style={styles.label}>رقم الهاتف / Phone</Text>
        <TextInput style={styles.input} placeholder="771103941" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
        <TouchableOpacity style={styles.btn} onPress={()=>{ if(name.trim() && phone.trim()) setSigned(true); }}><Text style={styles.btnText}>دخول / Continue</Text></TouchableOpacity>
        <Text style={styles.small}>بدون كود تحقق - يتم حفظ اسمك في التطبيق</Text>
        <StatusBar style="light" />
      </View>
    );
  }
  const filtered = WORDS.filter(w => w.en.toLowerCase().includes(search.toLowerCase()) || w.ar.includes(search));
  return (
    <View style={{flex:1, backgroundColor:'#0f0c2e'}}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>أسرار اللغة الإنجليزية</Text>
        <Text style={styles.headerSub}>Secrets of English | أهلا {name} 👋</Text>
      </View>
      <View style={styles.menu}>
        {['Home','Letters','Numbers','Words','Sentences','Animals','Quiz','Translation','Developer'].map(s=>(
          <TouchableOpacity key={s} style={[styles.chip, section===s && styles.chipActive]} onPress={()=>setSection(s)}><Text style={styles.chipText}>{s}</Text></TouchableOpacity>
        ))}
      </View>
      <ScrollView style={{padding:16}}>
        {section==='Home' && (<><Text style={styles.h2}>مرحبا {name} 👋</Text><Text style={styles.p}>اختر قسم من الأعلى: حروف، أرقام، كلمات، جمل، حيوانات، اختبار، ترجمة.</Text><Text style={styles.h2}>كلمة اليوم</Text><View style={styles.card}><Text style={styles.cardTitle}>Hello - مرحبا</Text><Text style={styles.p}>اضغط على أي كلمة لسماع نطقها - Tap to pronounce</Text></View></>)}
        {section==='Letters' && (<><Text style={styles.h2}>الحروف Letters</Text><View style={styles.grid}>{LETTERS.map(l=><View key={l} style={styles.letter}><Text style={styles.letterText}>{l}</Text></View>)}</View></>)}
        {section==='Numbers' && (<><Text style={styles.h2}>الأرقام Numbers</Text>{['One - واحد','Two - اثنان','Three - ثلاثة','Four - أربعة','Five - خمسة','Six - ستة','Seven - سبعة','Eight - ثمانية','Nine - تسعة','Ten - عشرة'].map(n=><View key={n} style={styles.card}><Text style={styles.cardTitle}>{n}</Text></View>)}</>)}
        {(section==='Words'||section==='Sentences'||section==='Animals') && (<><Text style={styles.h2}>{section}</Text><TextInput style={styles.input} placeholder="بحث / Search..." value={search} onChangeText={setSearch} />{filtered.map((w,i)=><View key={i} style={styles.card}><Text style={styles.cardTitle}>{w.en} - {w.ar}</Text><Text style={styles.p}>{w.cat}</Text></View>)}</>)}
        {section==='Quiz' && (<><Text style={styles.h2}>اختبار Quiz</Text><View style={styles.card}><Text style={styles.cardTitle}>What is Apple in Arabic?</Text><Text style={styles.p}>A) تفاحة ✅  B) كتاب  C) قطة</Text></View><View style={styles.card}><Text style={styles.cardTitle}>What is Cat in Arabic?</Text><Text style={styles.p}>A) كلب  B) قطة ✅  C) تفاحة</Text></View></>)}
        {section==='Translation' && (<><Text style={styles.h2}>الترجمة Translation</Text><TextInput style={styles.input} placeholder="اكتب بالعربي أو إنجليزي..." /><View style={styles.card}><Text style={styles.cardTitle}>مثال: كتاب = Book</Text></View></>)}
        {section==='Developer' && (<><Text style={styles.h2}>المطور Developer</Text><View style={styles.card}><Text style={styles.cardTitle}>محمد سلطان الجمالي</Text><Text style={styles.p}>هاتف: 771103941</Text></View><TouchableOpacity style={[styles.btn,{backgroundColor:'#25D366'}]} onPress={()=>Linking.openURL('https://whatsapp.com/channel/0029VbBQZO6545un4xJJm72m')}><Text style={styles.btnText}>قناة الواتساب الرسمية 📲</Text></TouchableOpacity></>)}
      </ScrollView>
      <StatusBar style="light" />
    </View>
  );
}
const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#0f0c2e', alignItems:'center', justifyContent:'center', padding:20},
  logo:{fontSize:70}, title:{fontSize:28, fontWeight:'bold', color:'#fff', textAlign:'center', marginTop:10},
  subtitle:{fontSize:20, color:'#c4b5fd', marginTop:4}, desc:{color:'#fff', opacity:0.8, marginVertical:14, textAlign:'center'},
  btn:{backgroundColor:'#7c3aed', padding:14, borderRadius:12, width:'100%', marginTop:10, alignItems:'center'},
  btn2:{backgroundColor:'#2563eb', padding:14, borderRadius:12, width:'100%', marginTop:10, alignItems:'center'},
  btnText:{color:'#fff', fontWeight:'bold', fontSize:16}, label:{color:'#fff', alignSelf:'flex-start', marginTop:14, marginBottom:6},
  input:{backgroundColor:'#fff', width:'100%', padding:12, borderRadius:10, marginBottom:8},
  small:{color:'#fff', opacity:0.7, marginTop:10, textAlign:'center'},
  header:{backgroundColor:'#1e1b4b', padding:20, paddingTop:44}, headerTitle:{color:'#fff', fontSize:22, fontWeight:'bold', textAlign:'center'}, headerSub:{color:'#c4b5fd', textAlign:'center', marginTop:4},
  menu:{flexDirection:'row', flexWrap:'wrap', padding:10, gap:6, backgroundColor:'#0f0c2e'},
  chip:{backgroundColor:'#312e81', paddingHorizontal:12, paddingVertical:7, borderRadius:20}, chipActive:{backgroundColor:'#7c3aed'}, chipText:{color:'#fff', fontWeight:'bold'},
  h2:{color:'#fff', fontSize:20, fontWeight:'bold', marginBottom:10}, p:{color:'#e5e7eb', lineHeight:22},
  card:{backgroundColor:'#fff', padding:14, borderRadius:12, marginBottom:10}, cardTitle:{fontSize:17, fontWeight:'bold', color:'#111827'},
  grid:{flexDirection:'row', flexWrap:'wrap', gap:8}, letter:{backgroundColor:'#fff', width:52, height:52, borderRadius:10, alignItems:'center', justifyContent:'center'}, letterText:{fontSize:22, fontWeight:'bold'}
});
