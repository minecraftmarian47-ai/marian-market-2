import AdminPanel from '@/components/AdminPanel';
import Header from '@/components/Header';

export default function AdminPage() {
  return <><Header/><main className="container min-h-screen py-12"><div className="mb-8"><div className="text-xs font-extrabold uppercase tracking-[.25em] text-violet-300">Management</div><h1 className="mt-2 font-[Space_Grotesk] text-4xl font-bold">Panou <span className="gradient-text">ADMIN</span></h1><p className="mt-2 text-sm text-white/45">Autentifică-te pentru a administra catalogul.</p></div><AdminPanel/></main></>;
}
