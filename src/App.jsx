import { useEffect, useState } from 'react'
import { profile, stats, skills, experience, projects, certifications } from './data.js'
import { supabase } from './supabase.js'
import LiveVisitors from './LiveVisitors.jsx'

export default function App(){
  const [filter,setFilter]=useState('All'); const [openExp,setOpenExp]=useState(0); const [formStatus,setFormStatus]=useState(''); const [visitCount,setVisitCount]=useState(null)
  useEffect(()=>{ // Track visit — Supabase if configured, else localStorage count
    const payload={ page: window.location.pathname, referrer: document.referrer||'direct', language: navigator.language, screen: `${window.screen.width}x${window.screen.height}`, user_agent: navigator.userAgent }
    if(supabase){ supabase.from('visits').insert(payload).then(()=>{}); supabase.from('visits').select('id',{count:'exact',head:true}).then(({count})=>setVisitCount(count)) }
    else { const n=(Number(localStorage.getItem('myVisits')||0)+1); localStorage.setItem('myVisits',n); setVisitCount(n) }
  },[])
  const cats=['All','E-commerce','AI','HealthTech','Enterprise']; const shown=filter==='All'?projects:projects.filter(p=>p.category===filter)
  const onContact=async(e)=>{
    e.preventDefault(); const d=new FormData(e.currentTarget)
    const payload={ name:String(d.get('name')||''), email:String(d.get('email')||''), message:String(d.get('message')||''), channel:String(d.get('channel')||'whatsapp') }
    const text=`Hi Ashok, I visited your portfolio.\n\nName: ${payload.name}\nEmail: ${payload.email}\nMessage: ${payload.message}`
    const whatsappUrl=`https://wa.me/919987360453?text=${encodeURIComponent(text)}`
    const mailtoUrl=`mailto:akashok0766@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from '+payload.name)}&body=${encodeURIComponent(text)}`
    setFormStatus('Sending…')
    // 1) Save for Ashok (Supabase realtime if configured)
    if(supabase) await supabase.from('messages').insert(payload).catch(()=>{})
    // 2) Send YOU a real email via FormSubmit — NO API key needed, free. First time, FormSubmit sends YOU a confirmation email — click it once to activate.
    try{ await fetch('https://formsubmit.co/ajax/akashok0766@gmail.com',{ method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'}, body: JSON.stringify({ name:payload.name, email:payload.email, message:payload.message, channel:payload.channel, _subject:`Portfolio enquiry from ${payload.name} — via ${payload.channel}`, _template:'table' }) }) }catch{}
    // 3) Open the channel the visitor chose
    if(payload.channel==='email'){ window.location.href=mailtoUrl; setFormStatus('✅ Sent! Ashok got an email copy instantly. Also opening your email app as backup.') }
    else { window.open(whatsappUrl,'_blank'); setFormStatus('✅ Sent! Ashok got an email copy instantly. Also opening WhatsApp — just tap Send there.') }
  }
  return <div>
    <header className="nav"><a className="logo" href="#top"><img src="/profile.jpg" alt="" style={{width:36,height:36,borderRadius:'50%',objectFit:'cover',verticalAlign:'middle',marginRight:8}}/>AK<span>.</span></a><nav className="nav-links">{['About','Skills','Experience','Projects','Support','Contact','Admin'].map(x=><a key={x} href={'#'+x.toLowerCase()}>{x}</a>)}<a className="btn small" href={profile.coffee} target="_blank" rel="noreferrer">☕ Support</a></nav></header>
    <section className="hero" id="top"><img className="avatar-img" src="/profile.jpg" alt="Ashok Kumar"/><p className="eyebrow">{profile.followers} • {profile.location}</p><h1>{profile.name}</h1><h2>{profile.role}</h2><p className="tagline">{profile.tagline}</p><p>{visitCount!==null?`👥 ${visitCount} visitors`:''}</p><div className="cta"><a className="btn" href="#projects">View Projects</a><a className="btn outline" href="#contact">Contact Me</a><a className="btn coffee" href={profile.coffee} target="_blank" rel="noreferrer">☕ Buy Me a Coffee</a></div><div className="links"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={`mailto:${profile.email}`}>{profile.email}</a></div><div className="stats">{stats.map(s=><div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>)}</div></section>
    <section className="section" id="about"><h2 className="section-title">About</h2><p className="lead">I turn complex business problems into fast, simple, and reliable apps that people love to use.</p><p>
    a Technical Lead with 7+ years of experience building web and mobile apps for big global brands like Verizon, Safran, YETI, Avnet, L’Oréal, and Cipla.

What I do:

Build apps in React, React Native & TypeScript — web, Android & iOS
Lead teams of up to 30 engineers — from idea → launch → scale
Add AI features like chatbots & smart search using OpenAI & Gemini
Results I’ve delivered:
30% faster development • 22% fewer app crashes • 25% faster launches • App rating improved from 3.8 → 4.4

In short: If you have an idea, I can design it, build it, launch it, and make it grow.

</p><p>Expert in React.js, React Native, TypeScript, Micro-Frontends, Redux / Recoil / TanStack Query. Improved dev efficiency 30%, reduced crash rates 22%, cut deployment time 25%. Leading teams up to 30 engineers. AI / LLM integration with OpenAI & Gemini.</p></section>
    <section className="section" id="skills"><h2 className="section-title">Technical Skills</h2><div className="grid">{Object.entries(skills).map(([g,items])=><div key={g} className="card"><h3>{g}</h3><div className="pills">{items.map(i=><span key={i} className="pill">{i}</span>)}</div></div>)}</div></section>
    <section className="section" id="experience"><h2 className="section-title">Experience</h2><div className="timeline">{experience.map((e,i)=><div key={e.company} className="exp"><button className="exp-head" onClick={()=>setOpenExp(openExp===i?-1:i)}><div><strong>{e.role}</strong><span>{e.company} • {e.location}</span></div><span>{e.period} {openExp===i?'−':'+'}</span></button>{openExp===i&&<ul>{e.points.map(p=><li key={p}>{p}</li>)}</ul>}</div>)}</div></section>
    <section className="section" id="projects"><h2 className="section-title">Key Projects</h2><div className="filters">{cats.map(c=><button key={c} className={filter===c?'filter active':'filter'} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="grid">{shown.map(p=><article key={p.title} className="card"><span className="badge">{p.category} • {p.period}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="pills">{p.tags.map(t=><span key={t} className="pill small">{t}</span>)}</div></article>)}</div></section>
    <section className="section" id="support"><h2 className="section-title">Support My Work</h2><div className="support"><p>If my work helped you, you can support me with a coffee.</p><a className="btn coffee large" href={profile.coffee} target="_blank" rel="noreferrer">☕ Buy Me a Coffee</a><p className="muted">buymeacoffee.com/0766</p><div className="amounts">{[100,250,500].map(a=><a key={a} className="btn outline" href={profile.coffee} target="_blank" rel="noreferrer">₹{a}</a>)}</div></div></section>
    <section className="section" id="certifications"><h2 className="section-title">Certifications & Education</h2><ul className="certs">{certifications.map(c=><li key={c}>✓ {c}</li>)}</ul><h3>Education</h3><p><strong>B.Sc. in Information Technology</strong> — Mumbai University (2018)</p><h3>Achievements</h3><ul><li>Led teams up to 30+ engineers</li><li>Deployment +25% & dev +30% through MFE & CI/CD</li><li>Load time -28%, crash rate -22%, ANRs -25%</li><li>App Store rating 3.8 → 4.4</li></ul></section>
    <section className="section" id="contact"><h2 className="section-title">Contact</h2><div className="contact"><p><strong>Email:</strong> {profile.email}</p><p><strong>Phone:</strong> {profile.phone}</p><p><strong>LinkedIn:</strong> <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/ashok-kumar-25152a100</a></p>
      <form onSubmit={onContact}><input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Your email" required/><textarea name="message" placeholder="Your message" rows="4" required/>
      <div className="radio-group"><label><input type="radio" name="channel" value="whatsapp" defaultChecked/> 💬 WhatsApp</label><label><input type="radio" name="channel" value="email"/> ✉️ Email</label></div>
      <p className="muted">Choose WhatsApp or Email above — Send will deliver by that channel.</p><button className="btn" type="submit">Send Message</button>{formStatus&&<p>{formStatus}</p>}</form></div></section>
    {/* <section className="section" id="admin"><h2 className="section-title">👥 Live Visitors — Admin Only</h2><LiveVisitors/></section> */}
    <footer>© 2026 {profile.name} • Built with Vite + React (no Bun) • <a href={profile.coffee} target="_blank" rel="noreferrer">☕ Support me</a></footer>
  </div>
}
