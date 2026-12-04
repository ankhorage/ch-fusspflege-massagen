'use client';
import { useEffect,useState } from 'react';
import { useTheme } from 'next-themes';
/*** Select design and color mode independently. */
export default function Controls({locale}:{locale:'de'|'en'}) {
 const [design,setDesign]=useState('natural');const [mounted,setMounted]=useState(false);const {theme,setTheme}=useTheme();
 useEffect(()=>{const saved=localStorage.getItem('design');if(saved&&['natural','elegance','care'].includes(saved))setDesign(saved);setMounted(true);},[]);
 useEffect(()=>{if(mounted){document.documentElement.dataset.design=design;localStorage.setItem('design',design);}},[design,mounted]);
 return <div className="flex flex-wrap items-center gap-3"><label>Design <select value={design} onChange={e=>setDesign(e.target.value)}><option value="natural">A · Natural Wellness</option><option value="elegance">B · Soft Elegance</option><option value="care">C · Modern Care</option></select></label><label>{locale==='de'?'Darstellung':'Appearance'} <select value={mounted?theme??'system':'system'} onChange={e=>setTheme(e.target.value)}><option value="system">System</option><option value="light">{locale==='de'?'Hell':'Light'}</option><option value="dark">{locale==='de'?'Dunkel':'Dark'}</option></select></label></div>;
}