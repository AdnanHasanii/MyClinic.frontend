'use client'
import { useState } from 'react'

const C = { mc:'#0a5c6b', mc2:'#0d7a8c', mc3:'#12a89f', mcbg:'#e1f5ee', mctext:'#085041' }
const S = { ff:'Inter,system-ui,sans-serif', bg:'#f5f7fa' }

const DOCTORS = [
  { id:1, in:'DK', name:'Dr. Driton Krasniqi', spec:'Kardiolog',   city:'Prishtinë', rating:4.9, rev:127, av:true,  col:'#0a5c6b', lic:'KS-KARD-2018-0042' },
  { id:2, in:'EM', name:'Dr. Elira Morina',    spec:'Gjinekolog',  city:'Prizren',   rating:4.8, rev:98,  av:true,  col:'#993556', lic:'KS-GJIN-2015-0081' },
  { id:3, in:'BH', name:'Dr. Besnik Hoxha',    spec:'Neurolog',    city:'Preshevë',  rating:4.7, rev:74,  av:false, col:'#534ab7', lic:'SR-NEUR-2016-0034' },
  { id:4, in:'AB', name:'Dr. Arta Berisha',    spec:'Pediatër',    city:'Gjilan',    rating:4.9, rev:143, av:true,  col:'#d85a30', lic:'KS-PEDI-2019-0055' },
  { id:5, in:'RG', name:'Dr. Rinor Gashi',     spec:'Stomatolog',  city:'Pejë',      rating:4.6, rev:62,  av:true,  col:'#0f6e56', lic:'KS-DENT-2017-0093' },
  { id:6, in:'MD', name:'Dr. Mimoza Daci',     spec:'Psikolog',    city:'Shkup',     rating:4.8, rev:89,  av:true,  col:'#7c3aed', lic:'MK-PSIK-2014-0027' },
]

const SPECS = ['','Kardiolog','Gjinekolog','Neurolog','Pediatër','Stomatolog','Psikolog','Oftalmolog','Ortoped','Endokrinolog','Gastroenterolog','Psikiater','Laborator']
const BUSY = ['09:00','09:30','11:30']

export default function Home() {
  const [search, setSearch]   = useState('')
  const [spec, setSpec]       = useState('')
  const [modal, setModal]     = useState(false)
  const [doc, setDoc]         = useState(null)
  const [slot, setSlot]       = useState('10:00')
  const [done, setDone]       = useState(false)
  const [reason, setReason]   = useState('')

  const docs = DOCTORS.filter(d =>
    (!search || d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.spec.toLowerCase().includes(search.toLowerCase()) ||
      d.city.toLowerCase().includes(search.toLowerCase())) &&
    (!spec || d.spec === spec)
  )

  function openBook(d) { setDoc(d); setModal(true); setDone(false); setSlot('10:00'); setReason('') }
  function confirm() {
    setDone(true)
    setTimeout(() => setModal(false), 2500)
  }

  const btn = (label, href, primary=true) => (
    <a href={href} style={{display:'inline-block',padding:'11px 26px',borderRadius:10,fontSize:14,fontWeight:600,
      background:primary?C.mc:'transparent',color:primary?'#fff':C.mc,
      border:primary?'none':`1.5px solid ${C.mc}`,cursor:'pointer'}}>
      {label}
    </a>
  )

  return (
    <div style={{fontFamily:S.ff, background:S.bg, minHeight:'100vh', color:'#1a1a1a'}}>

      {/* ── NAV ── */}
      <nav style={{background:'#fff',borderBottom:'1px solid #eee',padding:'0 32px',height:58,display:'flex',alignItems:'center',justifyContent:'space-between',position:'sticky',top:0,zIndex:100,boxShadow:'0 1px 4px rgba(0,0,0,0.04)'}}>
        <a href="/" style={{fontSize:20,fontWeight:700,color:C.mc,letterSpacing:'-0.5px'}}>
          My<span style={{color:C.mc3}}>Clinic</span>
        </a>
        <div style={{display:'flex',gap:4}}>
          {[['Kryefaqja','#hero'],['Mjekët','#doctors'],['Harta','#map'],['Planet','#plans']].map(([l,h])=>(
            <a key={l} href={h} style={{padding:'7px 14px',borderRadius:8,fontSize:13,color:'#555',fontWeight:500}}>{l}</a>
          ))}
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <a href="/login"    style={{padding:'8px 16px',borderRadius:8,fontSize:13,border:'1px solid #eee',color:'#333',fontWeight:500}}>Hyr</a>
          <a href="/register" style={{padding:'8px 16px',borderRadius:8,fontSize:13,background:C.mc,color:'#fff',fontWeight:600}}>Regjistrohu</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div id="hero" style={{background:`linear-gradient(155deg,${C.mc} 0%,${C.mc2} 50%,#0a8f8c 100%)`,padding:'80px 32px 88px',textAlign:'center',color:'#fff'}}>
        <div style={{fontSize:11,fontWeight:600,letterSpacing:'0.1em',textTransform:'uppercase',opacity:0.7,marginBottom:18}}>
          Kosovë · Preshevë · Bujanoc · Medvegjë · Maqedoni
        </div>
        <h1 style={{fontSize:44,fontWeight:700,lineHeight:1.15,marginBottom:18,letterSpacing:'-0.5px',maxWidth:640,margin:'0 auto 18px'}}>
          Gjej mjekun e duhur,<br/>
          <span style={{color:'#a8f0e8'}}>shpejt dhe lehtë</span>
        </h1>
        <p style={{fontSize:16,opacity:0.85,maxWidth:500,margin:'0 auto 36px',lineHeight:1.65}}>
          Platforma e parë dixhitale shëndetësore për rajonin — lidhu me specialistë të verifikuar, rezervo online, merr raportet direkt.
        </p>
        <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}>
          <a href="#doctors" style={{padding:'13px 30px',borderRadius:11,background:'#fff',color:C.mc,fontWeight:700,fontSize:15}}>🔍 Kërko mjek</a>
          <a href="/register" style={{padding:'13px 30px',borderRadius:11,background:'rgba(255,255,255,0.15)',color:'#fff',fontWeight:600,fontSize:15,border:'1.5px solid rgba(255,255,255,0.35)'}}>Regjistrohu falas</a>
        </div>
        <div style={{display:'flex',gap:48,justifyContent:'center',marginTop:56,flexWrap:'wrap'}}>
          {[['120+','Mjekë të verifikuar'],['15','Specialitete'],['4','Shtete'],['5 000+','Pacientë aktivë']].map(([n,l])=>(
            <div key={l} style={{textAlign:'center'}}>
              <div style={{fontSize:30,fontWeight:700,color:'#a8f0e8'}}>{n}</div>
              <div style={{fontSize:12,opacity:0.7,marginTop:4}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SEARCH ── */}
      <div style={{background:'#fff',borderBottom:'1px solid #eee',padding:'20px 32px'}}>
        <div style={{maxWidth:760,margin:'0 auto',display:'flex',border:'1px solid #ddd',borderRadius:12,overflow:'hidden'}}>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Kërko mjek, specialist, qytet..."
            style={{flex:1,padding:'13px 16px',border:'none',outline:'none',fontSize:14,color:'#333'}}/>
          <select value={spec} onChange={e=>setSpec(e.target.value)}
            style={{padding:'13px 14px',border:'none',borderLeft:'1px solid #eee',background:'transparent',fontSize:13,color:'#666',minWidth:170,cursor:'pointer',outline:'none'}}>
            <option value="">Të gjitha specialitetet</option>
            {SPECS.filter(Boolean).map(s=><option key={s} value={s}>{s}</option>)}
          </select>
          <button onClick={()=>{}} style={{padding:'13px 22px',background:C.mc,color:'#fff',border:'none',cursor:'pointer',fontSize:14,fontWeight:600}}>
            Kërko
          </button>
        </div>
        <div style={{maxWidth:760,margin:'10px auto 0',display:'flex',gap:8,flexWrap:'wrap'}}>
          {['','Kardiolog','Gjinekolog','Neurolog','Pediatër','Stomatolog','Psikolog','Laborator'].map((s,i)=>(
            <span key={i} onClick={()=>setSpec(s)}
              style={{padding:'5px 13px',borderRadius:20,fontSize:12,border:'1px solid #ddd',cursor:'pointer',fontWeight:500,
                background:spec===s?C.mcbg:'#fff',color:spec===s?C.mctext:'#666'}}>
              {s||'Të gjitha'}
            </span>
          ))}
        </div>
      </div>

      {/* ── DOCTORS ── */}
      <div id="doctors" style={{maxWidth:1100,margin:'0 auto',padding:'48px 32px'}}>
        <div style={{fontSize:11,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.08em',color:C.mc,marginBottom:8}}>Mjekët</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:24}}>
          <div style={{fontSize:26,fontWeight:700}}>Të verifikuar, me vlerësim të lartë</div>
          <div style={{fontSize:13,color:'#888'}}>{docs.length} mjekë të gjetur</div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))',gap:16}}>
          {docs.map(d=>(
            <div key={d.id} onClick={()=>openBook(d)}
              style={{background:'#fff',border:'1px solid #eee',borderRadius:14,padding:22,cursor:'pointer',transition:'box-shadow .2s'}}>
              <div style={{width:54,height:54,borderRadius:'50%',background:d.col,display:'flex',alignItems:'center',justifyContent:'center',fontSize:19,fontWeight:700,color:'#fff',marginBottom:14}}>
                {d.in}
              </div>
              <div style={{fontSize:15,fontWeight:700,marginBottom:3}}>{d.name}</div>
              <div style={{fontSize:13,color:C.mc,fontWeight:600,marginBottom:7}}>{d.spec}</div>
              <div style={{fontSize:12,color:'#888',marginBottom:3}}>⭐ {d.rating} · {d.rev} vlerësime</div>
              <div style={{fontSize:12,color:'#888',marginBottom:3}}>📍 {d.city}</div>
              <div style={{fontSize:11,color:'#aaa',marginBottom:12}}>Lic: {d.lic}</div>
              <span style={{fontSize:11,padding:'3px 10px',borderRadius:20,fontWeight:600,
                background:d.av?'#d1fae5':'#fef3c7',color:d.av?'#065f46':'#92400e'}}>
                {d.av?'● I lirë sot':'● E zënë sot'}
              </span>
              <button onClick={e=>{e.stopPropagation();openBook(d)}}
                style={{display:'block',width:'100%',marginTop:14,padding:'10px',borderRadius:9,background:C.mc,color:'#fff',border:'none',cursor:'pointer',fontSize:13,fontWeight:600}}>
                Rezervo termin
              </button>
            </div>
          ))}
          {docs.length===0 && (
            <div style={{gridColumn:'1/-1',textAlign:'center',padding:60,color:'#aaa',fontSize:14}}>
              Asnjë mjek nuk u gjet. Provo terma të tjera.
            </div>
          )}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div style={{background:'#f0f9f8',padding:'56px 32px'}}>
        <div style={{maxWidth:1000,margin:'0 auto',textAlign:'center'}}>
          <div style={{fontSize:11,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.08em',color:C.mc,marginBottom:8}}>Si funksionon</div>
          <div style={{fontSize:26,fontWeight:700,marginBottom:40}}>Thjeshtë, shpejt, i sigurt</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:28}}>
            {[['1','Kërko mjekun','Filtro sipas specialitetit, qytetit ose vlerësimit'],
              ['2','Rezervo terminin','Zgjidh orarin dhe konfirmo online, pa telefonata'],
              ['3','Shko tek mjeku','Merr email konfirmimin dhe mos harro orarin'],
              ['4','Merr raportin','Mjeku dërgon raportin direkt në email-in tënd']].map(([n,t,s])=>(
              <div key={n} style={{padding:'28px 20px',background:'#fff',borderRadius:14,border:'1px solid #e0f2ee'}}>
                <div style={{width:46,height:46,borderRadius:'50%',background:C.mc,color:'#fff',fontSize:18,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}>{n}</div>
                <div style={{fontSize:15,fontWeight:700,marginBottom:7}}>{t}</div>
                <div style={{fontSize:13,color:'#666',lineHeight:1.65}}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAP ── */}
      <div id="map" style={{maxWidth:1100,margin:'0 auto',padding:'48px 32px'}}>
        <div style={{fontSize:11,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.08em',color:C.mc,marginBottom:8}}>Harta</div>
        <div style={{fontSize:26,fontWeight:700,marginBottom:20}}>Gjej mjekë afër teje</div>
        <div style={{display:'flex',gap:8,marginBottom:16,flexWrap:'wrap'}}>
          {['Të gjitha','Prishtinë','Prizren','Preshevë','Gjilan','Pejë','Shkup','Bujanovc'].map(c=>(
            <span key={c} style={{padding:'6px 14px',borderRadius:20,fontSize:12,border:'1px solid #ddd',cursor:'pointer',background:c==='Të gjitha'?C.mcbg:'#fff',color:c==='Të gjitha'?C.mctext:'#666',fontWeight:500}}>
              {c}
            </span>
          ))}
        </div>
        <div style={{background:'#e8f4f6',borderRadius:16,height:320,position:'relative',overflow:'hidden',border:'1px solid #d0e8ec'}}>
          <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(10,92,107,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(10,92,107,0.06) 1px,transparent 1px)',backgroundSize:'40px 40px'}}/>
          <div style={{position:'absolute',height:3,background:'rgba(255,255,255,0.7)',top:'38%',width:'100%'}}/>
          <div style={{position:'absolute',height:3,background:'rgba(255,255,255,0.6)',top:'62%',width:'100%'}}/>
          <div style={{position:'absolute',width:3,background:'rgba(255,255,255,0.7)',left:'32%',height:'100%'}}/>
          <div style={{position:'absolute',width:3,background:'rgba(255,255,255,0.6)',left:'65%',height:'100%'}}/>
          {[{col:'#0a5c6b',t:'25%',l:'28%',lbl:'Dr. Krasniqi · Prishtinë'},
            {col:'#993556',t:'52%',l:'60%',lbl:'Dr. Morina · Prizren'},
            {col:'#534ab7',t:'65%',l:'40%',lbl:'Dr. Hoxha · Preshevë'},
            {col:'#d85a30',t:'38%',l:'72%',lbl:'Lab. Vita · Gjilan'}].map((p,i)=>(
            <div key={i}>
              <div onClick={()=>{}} style={{position:'absolute',width:34,height:34,borderRadius:'50% 50% 50% 0',transform:'rotate(-45deg)',background:p.col,top:p.t,left:p.l,cursor:'pointer',boxShadow:'0 2px 8px rgba(0,0,0,0.2)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                <span style={{transform:'rotate(45deg)',fontSize:14}}>🏥</span>
              </div>
              <div style={{position:'absolute',background:'#fff',borderRadius:8,padding:'5px 10px',fontSize:11,fontWeight:600,color:'#333',boxShadow:'0 1px 6px rgba(0,0,0,0.1)',whiteSpace:'nowrap',top:`calc(${p.t} - 32px)`,left:p.l}}>
                {p.lbl}
              </div>
            </div>
          ))}
          <div style={{position:'absolute',bottom:12,left:12,background:'#fff',borderRadius:10,padding:'10px 14px',fontSize:11,color:'#666',boxShadow:'0 1px 6px rgba(0,0,0,0.1)'}}>
            <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:4}}><div style={{width:10,height:10,borderRadius:'50%',background:'#0a5c6b'}}/> Mjek / Specialist</div>
            <div style={{display:'flex',alignItems:'center',gap:6}}><div style={{width:10,height:10,borderRadius:'50%',background:'#d85a30'}}/> Laborator klinik</div>
          </div>
        </div>
      </div>

      {/* ── PLANS ── */}
      <div id="plans" style={{background:'#fff',padding:'56px 32px'}}>
        <div style={{maxWidth:820,margin:'0 auto',textAlign:'center'}}>
          <div style={{fontSize:11,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.08em',color:C.mc,marginBottom:8}}>Planet</div>
          <div style={{fontSize:30,fontWeight:700,marginBottom:10}}>I qartë, i drejtë</div>
          <div style={{fontSize:15,color:'#777',marginBottom:40}}>Pacientët regjistrohen falas. Mjekët paguajnë 120€/vit.</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,maxWidth:700,margin:'0 auto'}}>
            {[{name:'Pacient',sub:'Për klientë dhe pacientë',price:'0€',per:'/ pa limit',
               feats:['Kërko mjekë dhe specialistë','Rezervo termine online','Merr raporte mjekësore','Harta interaktive','Njoftim automatik me email'],
               btn:'Regjistrohu falas',href:'/register',feat:false},
              {name:'Mjek / Specialist',sub:'Abonim vjetor profesional',price:'120€',per:'/ vit',
               feats:['Profil i plotë profesional','Dashboard me termin','Raporte automatike me email','Pagesa online me kartë','Statistika dhe analitikë','Nr. licensës i verifikuar'],
               btn:'Abono tani →',href:'/register',feat:true}
            ].map(p=>(
              <div key={p.name} style={{background:p.feat?'#f0f9f8':'#fff',border:p.feat?`2px solid ${C.mc}`:'1px solid #eee',borderRadius:16,padding:30,position:'relative',textAlign:'left'}}>
                {p.feat && <div style={{position:'absolute',top:-13,left:20,background:C.mc,color:'#fff',fontSize:11,fontWeight:700,padding:'4px 14px',borderRadius:20}}>⭐ Më i Popullarizuari</div>}
                <div style={{fontSize:17,fontWeight:700,marginTop:p.feat?8:0,marginBottom:4}}>{p.name}</div>
                <div style={{fontSize:13,color:'#888',marginBottom:16}}>{p.sub}</div>
                <div style={{fontSize:34,fontWeight:800,color:C.mc,marginBottom:20}}>{p.price} <span style={{fontSize:14,fontWeight:400,color:'#999'}}>{p.per}</span></div>
                <div style={{marginBottom:24}}>
                  {p.feats.map(f=>(
                    <div key={f} style={{display:'flex',alignItems:'center',gap:9,fontSize:13,color:'#555',padding:'5px 0'}}>
                      <span style={{color:C.mc,fontWeight:700}}>✓</span> {f}
                    </div>
                  ))}
                </div>
                <a href={p.href} style={{display:'block',textAlign:'center',padding:'12px',borderRadius:10,background:p.feat?C.mc:'#fff',color:p.feat?'#fff':C.mc,border:p.feat?'none':`1.5px solid ${C.mc}`,fontWeight:700,fontSize:14}}>
                  {p.btn}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{background:'#1a1a1a',color:'#aaa',padding:'44px 32px 28px'}}>
        <div style={{maxWidth:1100,margin:'0 auto'}}>
          <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr',gap:48,marginBottom:36}}>
            <div>
              <div style={{fontSize:22,fontWeight:700,color:'#fff',marginBottom:10}}>My<span style={{color:C.mc3}}>Clinic</span></div>
              <div style={{fontSize:13,lineHeight:1.7,maxWidth:280}}>Platforma dixhitale shëndetësore për Kosovë, Preshevë, Bujanoc, Medvegjë dhe Maqedoninë e Veriut.</div>
            </div>
            <div>
              <div style={{fontSize:11,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.07em',color:'#666',marginBottom:14}}>Platforma</div>
              {['Kërko mjek','Harta','Planet','Kontakt'].map(l=><div key={l} style={{fontSize:13,marginBottom:9,cursor:'pointer'}}>{l}</div>)}
            </div>
            <div>
              <div style={{fontSize:11,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.07em',color:'#666',marginBottom:14}}>Gjuha</div>
              {['🇦🇱 Shqip','🇬🇧 English','🇩🇪 Deutsch','🇷🇸 Srpski'].map(l=><div key={l} style={{fontSize:13,marginBottom:9,cursor:'pointer'}}>{l}</div>)}
            </div>
          </div>
          <div style={{paddingTop:20,borderTop:'1px solid #333',display:'flex',justifyContent:'space-between',fontSize:12,color:'#555'}}>
            <span>© 2025 MyClinic. Të gjitha të drejtat e rezervuara.</span>
            <span>🔒 SSL e siguruar · v1.0.0</span>
          </div>
        </div>
      </footer>

      {/* ── BOOKING MODAL ── */}
      {modal && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.5)',zIndex:200,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div style={{background:'#fff',borderRadius:18,width:'100%',maxWidth:480,padding:30,maxHeight:'90vh',overflowY:'auto'}}>
            {done ? (
              <div style={{textAlign:'center',padding:'40px 0'}}>
                <div style={{fontSize:52,marginBottom:16}}>✅</div>
                <div style={{fontSize:20,fontWeight:700,color:C.mc,marginBottom:8}}>Termini u rezervua!</div>
                <div style={{fontSize:14,color:'#666'}}>Email konfirmimi do të dërgohet së shpejti.</div>
              </div>
            ) : doc && (
              <>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:22}}>
                  <div style={{fontSize:18,fontWeight:700}}>Rezervo termin</div>
                  <button onClick={()=>setModal(false)} style={{background:'none',border:'none',fontSize:22,cursor:'pointer',color:'#aaa',lineHeight:1}}>✕</button>
                </div>
                <div style={{display:'flex',gap:14,padding:16,background:'#f5f7fa',borderRadius:12,marginBottom:20}}>
                  <div style={{width:48,height:48,borderRadius:'50%',background:doc.col,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,fontSize:17,flexShrink:0}}>{doc.in}</div>
                  <div>
                    <div style={{fontSize:15,fontWeight:700}}>{doc.name}</div>
                    <div style={{fontSize:13,color:C.mc,fontWeight:600}}>{doc.spec} · {doc.city}</div>
                    <div style={{fontSize:11,color:'#aaa',marginTop:2}}>Lic: {doc.lic}</div>
                  </div>
                </div>
                <div style={{fontSize:13,fontWeight:600,marginBottom:10,color:'#444'}}>Oraret e lira — Sot</div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,marginBottom:18}}>
                  {['09:00','09:30','10:00','10:30','11:00','11:30','13:00','13:30','14:00','14:30','15:00','15:30'].map(t=>{
                    const busy = BUSY.includes(t)
                    const sel  = slot===t
                    return (
                      <div key={t} onClick={()=>!busy&&setSlot(t)}
                        style={{padding:'9px 4px',textAlign:'center',borderRadius:9,fontSize:12,fontWeight:500,cursor:busy?'not-allowed':'pointer',border:'1px solid',
                          borderColor:sel?C.mc:busy?'#eee':'#ddd',
                          background:busy?'#f8f8f8':sel?C.mc:'#fff',
                          color:busy?'#ccc':sel?'#fff':'#333',
                          textDecoration:busy?'line-through':'none'}}>
                        {t}
                      </div>
                    )
                  })}
                </div>
                <div style={{marginBottom:16}}>
                  <div style={{fontSize:12,fontWeight:600,color:'#666',marginBottom:7}}>Arsyeja e vizitës (opsionale)</div>
                  <textarea value={reason} onChange={e=>setReason(e.target.value)}
                    placeholder="Kontroll i rregullt, dhimbje, konsultë..."
                    style={{width:'100%',padding:'10px 12px',border:'1px solid #eee',borderRadius:9,fontSize:13,resize:'none',height:72,outline:'none'}}/>
                </div>
                <button onClick={confirm}
                  style={{width:'100%',padding:'13px',borderRadius:11,background:C.mc,color:'#fff',border:'none',cursor:'pointer',fontSize:15,fontWeight:700}}>
                  Konfirmo terminin · {slot} →
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
