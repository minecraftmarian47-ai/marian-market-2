import { notFound } from 'next/navigation';
import { ArrowLeft, Instagram, MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

const discord = process.env.NEXT_PUBLIC_DISCORD_URL || 'https://discord.gg/ab4gWB8D9x';
const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/marian.officiall_/';

export default async function ProductPage({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  if (!isSupabaseConfigured) notFound();
  const { data: p } = await supabase.from('products').select('*').eq('id', id).single();
  if (!p) notFound();
  return <><Header/><main className="container min-h-screen py-12"><a href="/#conturi" className="mb-7 inline-flex items-center gap-2 text-sm text-white/55 hover:text-white"><ArrowLeft size={16}/> Înapoi la conturi</a><div className="grid gap-8 lg:grid-cols-2"><div className="space-y-3">{p.images?.length ? p.images.map((src:string,i:number)=><img key={i} src={src} alt={`${p.title} ${i+1}`} className="w-full rounded-2xl border border-white/10 object-cover"/>) : <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-[#171329] text-white/40">Fără fotografii</div>}</div><section className="glass h-fit rounded-2xl p-7"><span className={`rounded-full px-3 py-1 text-xs font-bold ${p.status==='available'?'bg-emerald-400/10 text-emerald-300':'bg-red-400/10 text-red-300'}`}>{p.status==='available'?'Disponibil':'Vândut'}</span><h1 className="mt-5 font-[Space_Grotesk] text-3xl font-bold">{p.title}</h1><p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-white/55">{p.description}</p><div className="mt-6 grid grid-cols-2 gap-3">{p.account_level ? <div className="rounded-xl bg-white/5 p-3"><div className="text-xs text-white/40">Nivel</div><div className="mt-1 font-bold">{p.account_level}</div></div>:null}{p.diamonds ? <div className="rounded-xl bg-white/5 p-3"><div className="text-xs text-white/40">Diamante</div><div className="mt-1 font-bold">{Number(p.diamonds).toLocaleString('ro-RO')}</div></div>:null}</div><div className="mt-7 border-t border-white/10 pt-6"><div className="text-xs text-white/40">Preț</div><div className="mb-5 text-4xl font-black">{Number(p.price).toFixed(2)} €</div>{p.status==='available'?<div className="flex flex-wrap gap-3"><a className="btn-primary" href={`${discord}?`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Cumpără pe Discord</a><a className="btn-secondary" href={instagram} target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram</a></div>:<p className="text-sm font-bold text-red-300">Acest cont este marcat ca vândut.</p>}</div><p className="mt-5 text-xs leading-5 text-white/35">Verifică toate detaliile și disponibilitatea împreună cu vânzătorul înainte de plată.</p></section></div></main></>;
}
