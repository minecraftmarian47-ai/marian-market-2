import { ArrowUpRight, Gem, ShieldCheck } from 'lucide-react';
import type { Product } from '@/lib/types';

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0];
  return <article className="glass card-hover overflow-hidden rounded-2xl">
    <a href={`/cont/${product.id}`} className="block">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#302052] to-[#11172c]">
        {image ? <img src={image} alt={product.title} className="h-full w-full object-cover transition duration-500 hover:scale-105"/> :
          <div className="grid h-full place-items-center"><div className="text-center"><Gem className="mx-auto mb-2 text-violet-300" size={38}/><span className="text-xs font-bold tracking-[.25em] text-white/40">FREE FIRE ACCOUNT</span></div></div>}
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${product.status === 'available' ? 'bg-emerald-400/15 text-emerald-300' : 'bg-red-400/15 text-red-300'}`}>{product.status === 'available' ? 'Disponibil' : 'Vândut'}</span>
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-3"><h3 className="font-[Space_Grotesk] text-lg font-bold">{product.title}</h3><ArrowUpRight className="shrink-0 text-violet-300" size={18}/></div>
        <p className="line-clamp-2 min-h-10 text-sm leading-5 text-white/50">{product.description || 'Vezi detaliile contului și galeria foto.'}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/55">
          {product.account_level ? <span className="rounded-lg bg-white/5 px-2.5 py-1">Nivel {product.account_level}</span> : null}
          {product.diamonds ? <span className="rounded-lg bg-white/5 px-2.5 py-1">{product.diamonds.toLocaleString('ro-RO')} diamante</span> : null}
          <span className="rounded-lg bg-white/5 px-2.5 py-1"><ShieldCheck className="mr-1 inline" size={12}/> Detalii verificate de vânzător</span>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
          <div><span className="text-xs text-white/40">Preț</span><div className="text-2xl font-extrabold text-white">{Number(product.price).toFixed(2)} €</div></div>
          <span className="btn-primary !px-4 !py-2.5 text-sm">Detalii</span>
        </div>
      </div>
    </a>
  </article>;
}
