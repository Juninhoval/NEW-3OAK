'use client';
import { useEffect, useState } from 'react';

export default function Admin(){
  const [status,setStatus]=useState('');
  const [form,setForm]=useState({
    green:'#20372C', bronze:'#6D5843', sand:'#E6DDCF',
    title:'CRAFTED FOR GENERATIONS', subtitle:'Timeless design. Precision craftsmanship. Exceptional materials. Built to last a lifetime.',
    phone:'(407) 922-2447', email:'hello@3oakcabinetry.com'
  });
  useEffect(()=>{ const saved=localStorage.getItem('threeOakSettings'); if(saved) setForm(JSON.parse(saved)); },[]);
  function save(){ localStorage.setItem('threeOakSettings', JSON.stringify(form)); setStatus('Saved on this browser. Next sprint will save online with Supabase.'); }
  return <main className="admin">
    <h1 className="serif">Three Oak Admin</h1>
    <p>This is the first admin panel. It edits settings locally now. The next step is Supabase so changes publish online for everyone.</p>
    <div className="admin-card">
      <h2>Brand Colors</h2>
      <div className="color-row">
        <label>Forest Green<input value={form.green} onChange={e=>setForm({...form,green:e.target.value})}/></label>
        <label>Oil Rubbed Bronze<input value={form.bronze} onChange={e=>setForm({...form,bronze:e.target.value})}/></label>
        <label>Sand<input value={form.sand} onChange={e=>setForm({...form,sand:e.target.value})}/></label>
        <label>Logo Upload<input type="file" accept="image/*" /></label>
      </div>
    </div>
    <div className="admin-card">
      <h2>Home Hero</h2>
      <label>Title<textarea value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
      <label>Subtitle<textarea value={form.subtitle} onChange={e=>setForm({...form,subtitle:e.target.value})}/></label>
    </div>
    <div className="admin-card">
      <h2>Contact</h2>
      <label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
      <label>Email<input value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    </div>
    <div className="admin-card">
      <h2>Projects</h2>
      <p>Next sprint: add project name, category, upload photos, publish to homepage.</p>
      <label>Project Name<input placeholder="Lake Nona Kitchen" /></label>
      <label>Category<input placeholder="Kitchen" /></label>
      <label>Photos<input type="file" multiple accept="image/*" /></label>
    </div>
    <button className="save" onClick={save}>Save Settings</button>
    <p>{status}</p>
  </main>
}
