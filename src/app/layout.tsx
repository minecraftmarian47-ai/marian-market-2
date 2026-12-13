import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MARIAN MARKET | Conturi Free Fire',
  description: 'Marketplace pentru conturi Garena Free Fire. Descoperă conturi, vezi detalii și contactează-ne pe Discord sau Instagram.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ro"><body>{children}</body></html>;
}
