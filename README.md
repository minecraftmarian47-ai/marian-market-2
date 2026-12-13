# MARIAN MARKET

Marketplace Next.js pentru conturi Free Fire, cu design Purple Premium, catalog public și panou ADMIN.

## 1. Instalare locală
```bash
npm install
cp .env.example .env.local
npm run dev
```

## 2. Configurează Supabase
1. Creează un proiect la https://supabase.com.
2. Deschide SQL Editor și rulează conținutul din `supabase/schema.sql`.
3. În Project Settings → API copiază Project URL și anon/public key.
4. Pune valorile în `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. În Authentication → Users creează manual utilizatorul ADMIN. Nu activa sign-ups publice.
6. În Storage creează un bucket public numit `account-images`. Pentru început, formularul ADMIN acceptă URL-uri de imagini; încărcarea directă în Storage poate fi adăugată ulterior.

## 3. Deploy pe Vercel
1. Urcă proiectul pe GitHub.
2. Importă repository-ul în https://vercel.com.
3. Adaugă variabilele de mediu din `.env.example` în Project Settings → Environment Variables.
4. Deploy.

## 4. Administrare
Deschide `/admin`, conectează-te cu utilizatorul creat în Supabase și adaugă conturile. Imaginile se introduc ca URL-uri, câte unul pe linie.

## Securitate importantă
- Nu pune niciodată `SUPABASE_SERVICE_ROLE_KEY` în variabile `NEXT_PUBLIC_*` sau în codul din browser.
- Pentru un singur administrator, creează manual utilizatorul în Supabase și dezactivează înregistrările publice.
- Politicile SQL din exemplu permit utilizatorilor autentificați să modifice produsele. Pentru un site public cu mai mulți utilizatori autentificați, înlocuiește-le cu o politică bazată pe rol/admin.
- Verifică legalitatea și drepturile de transfer ale fiecărui cont și respectă regulile jocului și platformelor folosite.
