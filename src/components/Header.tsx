import { Gamepad2, Instagram, MessageCircle } from 'lucide-react';

const discord = process.env.NEXT_PUBLIC_DISCORD_URL || 'https://discord.gg/ab4gWB8D9x';
const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/marian.officiall_/';

export default function Header() {
  return <header className="sticky top-0 z-30 border-b border-white/[.07] bg-[#080711]/85 backdrop-blur-2xl">
    <div className="container flex h-[72px] items-center justify-between">
      <a href="/" className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-300/20 bg-gradient-to-br from-violet-500 to-blue-500 shadow-[0_0_30px_rgba(139,69,238,.3)]"><Gamepad2 size={21}/></span>
        <span className="font-[Space_Grotesk] text-[15px] font-bold tracking-[.08em]">MARIAN <span className="gradient-text">MARKET.</span></span>
      </a>
      <nav className="hidden items-center gap-8 text-[13px] font-semibold text-white/60 md:flex">
        <a className="transition hover:text-white" href="/#conturi">Conturi</a>
        <a className="transition hover:text-white" href="/#cum-cumperi">Cum cumperi</a>
        <a className="transition hover:text-white" href="/#contact">Contact</a>
      </nav>
      <div className="flex items-center gap-2">
        <a className="btn-secondary !rounded-xl !p-2.5" href={discord} target="_blank" rel="noreferrer" aria-label="Discord"><MessageCircle size={17}/></a>
        <a className="btn-secondary !rounded-xl !p-2.5" href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a>
        <a className="btn-primary hidden !rounded-xl sm:inline-flex" href="/#conturi">Vezi conturile <span aria-hidden>↗</span></a>
      </div>
    </div>
  </header>;
}
