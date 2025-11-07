'use client';
import useSWR from 'swr';
const API = process.env.NEXT_PUBLIC_API_BASE || '';
const fetcher = (u:string)=>fetch(u).then(r=>r.json());

export default function Home(){
  const { data, mutate } = useSWR(API + '/tickets', fetcher, { refreshInterval: 2000 });
  return (
    <main>
      <h1 style={{fontSize:24, fontWeight:600, marginBottom:12}}>Inbox Ticket</h1>
      <div style={{display:'grid', gap:8}}>
        {data?.items?.map((t:any)=>(
          <div key={t.id} style={{background:'#fff', border:'1px solid #e5e5e5', borderRadius:12, padding:12, display:'flex', justifyContent:'space-between'}}>
            <div>
              <div style={{opacity:.6, fontSize:12}}>{t.categoria}</div>
              <div style={{fontWeight:600}}>{t.titolo}</div>
              <div style={{opacity:.8, fontSize:12}}>{t.descrizione}</div>
            </div>
            <span style={{alignSelf:'center', fontSize:12, background:'#eef2ff', padding:'2px 8px', borderRadius:8}}>{t.stato}</span>
          </div>
        ))}
        {!data && <div>Caricamento...</div>}
      </div>

      <hr style={{margin:'16px 0'}}/>
      <h2>Simula email → ticket</h2>
      <form onSubmit={async (e:any)=>{
        e.preventDefault();
        const form = e.target;
        await fetch(API + '/tickets/ingest/email', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({
            to: form.to.value,
            from: form.from.value,
            subject: form.subject.value,
            text: form.text.value
          })
        });
        form.reset();
        mutate();
      }} style={{display:'grid', gap:8, maxWidth:560}}>
        <input name="to" placeholder="a: comodato@ / chiavi@ / magazzino@ / ordini@" defaultValue="magazzino@iisantonioscarpa.it"/>
        <input name="from" placeholder="mittente (es. mario.rossi@...)" defaultValue="mario.rossi@iisantonioscarpa.it"/>
        <input name="subject" placeholder="oggetto" defaultValue="Richiesta: Penne blu x2"/>
        <textarea name="text" placeholder="corpo email" defaultValue="Reparto: Amministrazione"/>
        <button type="submit">Crea ticket</button>
      </form>
    </main>
  );
}
