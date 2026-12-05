import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'
export default function LiveVisitors(){
  const [visits,setVisits]=useState([]); const [messages,setMessages]=useState([]); const [live,setLive]=useState(false)
  useEffect(()=>{ if(!supabase) return
    supabase.from('visits').select('*').order('created_at',{ascending:false}).limit(50).then(({data})=>setVisits(data||[]))
    supabase.from('messages').select('*').order('created_at',{ascending:false}).limit(50).then(({data})=>setMessages(data||[]))
    const ch=supabase.channel('realtime-visitors')
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'visits'},p=>{setVisits(v=>[p.new,...v].slice(0,50)); setLive(true)})
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},p=>setMessages(m=>[p.new,...m].slice(0,50)))
      .subscribe(s=>setLive(s==='SUBSCRIBED'))
    return ()=>supabase.removeChannel(ch)
  },[])
  if(!supabase) return <div className="card"><h3>Realtime not configured (optional)</h3><p>Add VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY to .env — see README. Contact + WhatsApp/Email still work without it.</p></div>
  return <div><h3>🟢 LIVE — {live?'Connected':'Connecting…'} • {visits.length} recent visits • {messages.length} messages</h3>
    <h4>💬 Latest Messages</h4>{messages.map(m=><div key={m.id} className="card"><strong>{m.name}</strong> • {m.email} • {m.channel}<br/>{m.message}<br/><small>{new Date(m.created_at).toLocaleString()}</small></div>)}
    <h4>👥 Latest Visits</h4><table style={{width:'100%',borderCollapse:'collapse'}}><tbody>{visits.map(v=><tr key={v.id}><td>{new Date(v.created_at).toLocaleString()}</td><td>{v.ip||''}</td><td>{(v.user_agent||'').slice(0,60)}</td><td>{v.referrer||''}</td></tr>)}</tbody></table></div>
}
