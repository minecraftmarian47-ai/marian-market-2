"use client";
import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { Product } from '@/lib/types';

const empty = { title:'', description:'', price:'', category:'Conturi Free Fire', images:'', account_level:'', diamonds:'', status:'available' as 'available'|'sold' };

export default function AdminPanel() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [user,setUser]=useState<string|null>(null); const [products,setProducts]=useState<Product[]>([]);
  const [form,setForm]=useState(empty); const [editing,setEditing]=useState<string|null>(null);
  const [message,setMessage]=useState(''); const [busy,setBusy]=useState(false);

  async function load() { const {data}=await supabase.from('products').select('*').order('created_at',{ascending:false}); setProducts((data||[]) as Product[]); }
  useEffect(()=>{ if(!isSupabaseConfigured)return; supabase.auth.getSession().then(({data})=>{setUser(data.session?.user.email||null); if(data.session)load();}); const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,session)=>{setUser(session?.user.email||null); if(session)load();}); return ()=>subscription.unsubscribe(); },[]);

  async function login(e:React.FormEvent) { e.preventDefault(); setBusy(true);setMessage(''); const {error}=await supabase.auth.signInWithPassword({email,password}); setBusy(false);setMessage(error?.message||'Autentificat.'); }
  async function save(e:React.FormEvent) {
    e.preventDefault(); setBusy(true);setMessage('');
    const payload={title:form.title,description:form.description,price:Number(form.price),category:form.category,
      images:form.images.split('\\n').map(s=>s.trim()).filter(Boolean),account_level:form.account_level?Number(form.account_level):null,
      diamonds:form.diamonds?Number(form.diamonds):null,status:form.status};
    const result=editing?await supabase.from('products').update(payload).eq('id',editing):await supabase.from('products').insert(payload);
    setBusy(false); if(result.error){setMessage(result.error.message);return;} setMessage('Produs salvat.');setForm(empty);setEditing(null);load();
  }
  function edit(p:Product){setEditing(p.id);setForm({title:p.title,description:p.description,price:String(p.price),category:p.category,images:(p.images||[]).join('\\n'),account_level:p.account_level?String(p.account_level):'',diamonds:p.diamonds?String(p.diamonds):'',status:p.status});window.scrollTo({top:0,behavior:'smooth'});}
  async function remove(id:string){if(!confirm('Ștergi acest cont?'))return;const {error}=await supabase.from('products').delete().eq('id',id);setMessage(error?.message||'Produs șters.');load();}
  async function logout(){await supabase.auth.signOut();setUser(null);}

  if(!isSupabaseConfigured)return <div className="glass rounded-2xl p-6 text-sm text-amber-200">Configurează NEXT_PUBLIC_SUPABASE_URL și NEXT_PUBLIC_SUPABASE_ANON_KEY în Vercel înainte de a folosi ADMIN.</div>;
  if(!user)return <form onSubmit={login} className="glass max-w-md space-y-4 rounded-2xl p-6"><h2 className="text-xl font-bold">Autentificare ADMIN</h2><label className="block text-sm text-white/60">Email<input className="field mt-2" type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label className="block text-sm text-white/60">Parolă<input className="field mt-2" type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="btn-primary w-full" disabled={busy}>{busy?'Se conectează...':'Intră în panou'}</button>{message&&<p className="text-sm text-rose-300">{message}</p>}<p className="text-xs leading-5 text-white/35">Creează utilizatorul ADMIN din Supabase Authentication. Nu activa înregistrarea publică.</p></form>;

  return <div className="grid gap-7 lg:grid-cols-[.9fr_1.1fr]"><section className="glass h-fit rounded-2xl p-6"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-bold">{editing?'Editează cont':'Adaugă cont'}</h2><button onClick={logout} className="text-xs text-violet-300">Deconectare</button></div><form onSubmit={save} className="space-y-3"><input className="field" placeholder="Titlu cont" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/><textarea className="field min-h-28" placeholder="Descriere, skin-uri, bundle-uri, Evo Guns..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/><div className="grid grid-cols-2 gap-3"><input className="field" type="number" min="0" step="0.01" placeholder="Preț (€)" required value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/><select className="field" value={form.status} onChange={e=>setForm({...form,status:e.target.value as 'available'|'sold'})}><option value="available">Disponibil</option><option value="sold">Vândut</option></select><input className="field" type="number" placeholder="Nivel (opțional)" value={form.account_level} onChange={e=>setForm({...form,account_level:e.target.value})}/><input className="field" type="number" placeholder="Diamante (opțional)" value={form.diamonds} onChange={e=>setForm({...form,diamonds:e.target.value})}/></div><textarea className="field min-h-24" placeholder={'URL-uri imagini, câte unul pe linie\\nhttps://...'} value={form.images} onChange={e=>setForm({...form,images:e.target.value})}/><button className="btn-primary w-full" disabled={busy}>{busy?'Se salvează...':editing?'Salvează modificările':'Publică acest cont'}</button>{editing&&<button type="button" className="btn-secondary w-full" onClick={()=>{setEditing(null);setForm(empty)}}>Anulează editarea</button>}{message&&<p className="text-sm text-violet-200">{message}</p>}</form></section><section className="glass rounded-2xl p-6"><h2 className="mb-5 text-xl font-bold">Produse ({products.length})</h2><div className="space-y-3">{products.map(p=><div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[.025] p-4"><div><div className="font-bold">{p.title}</div><div className="mt-1 text-xs text-white/45">{Number(p.price).toFixed(2)} € · {p.status==='available'?'Disponibil':'Vândut'}</div></div><div className="flex gap-2"><button className="btn-secondary !px-3 !py-2 text-xs" onClick={()=>edit(p)}>Editează</button><button className="rounded-xl border border-red-400/20 px-3 py-2 text-xs font-bold text-red-300" onClick={()=>remove(p.id)}>Șterge</button></div></div>)}{!products.length&&<p className="text-sm text-white/40">Nu ai adăugat încă produse.</p>}</div></section></div>;
}
