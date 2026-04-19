import { useState, useEffect, useContext, createContext, useRef } from "react";
const Ctx = createContext(null);
const useStudy = () => useContext(Ctx);
function useDebounce(v, d=300) { const [val,setVal]=useState(v); useEffect(()=>{const t=setTimeout(()=>setVal(v),d);return()=>clearTimeout(t)},[v,d]); return val; }

const SD=[{id:"s1",name:"Mathematics",desc:"Calculus, Algebra",color:"#6366f1",topics:[{id:"t1",name:"Binary Trees",diff:"Hard",status:"In Progress",notes:"Review rotations"},{id:"t2",name:"Graph Algorithms",diff:"Hard",status:"Not Started",notes:""},{id:"t3",name:"Dynamic Programming",diff:"Medium",status:"Completed",notes:"Done"}]},{id:"s2",name:"Computer Science",desc:"OS, Networks",color:"#10b981",topics:[{id:"t4",name:"Process Scheduling",diff:"Medium",status:"Completed",notes:""},{id:"t5",name:"Memory Management",diff:"Hard",status:"Needs Revision",notes:"Page tables unclear"}]},{id:"s3",name:"Physics",desc:"Mechanics, Optics",color:"#f59e0b",topics:[{id:"t6",name:"Kinematics",diff:"Easy",status:"Completed",notes:""},{id:"t7",name:"Optics",diff:"Medium",status:"Not Started",notes:""}]}];
const TD=[{id:"tk1",title:"Solve 10 binary tree problems",subject:"Mathematics",topic:"Binary Trees",deadline:"2025-07-10",priority:"High",status:"Pending"},{id:"tk2",title:"Revise Graph algorithms",subject:"Mathematics",topic:"Graph Algorithms",deadline:"2025-07-08",priority:"High",status:"Pending"},{id:"tk3",title:"Complete DP exercises",subject:"Mathematics",topic:"Dynamic Programming",deadline:"2025-06-30",priority:"Medium",status:"Completed"},{id:"tk4",title:"Read OS chapter 5",subject:"Computer Science",topic:"Process Scheduling",deadline:"2025-07-05",priority:"Low",status:"Completed"},{id:"tk5",title:"Revise Memory Management",subject:"Computer Science",topic:"Memory Management",deadline:"2025-07-12",priority:"High",status:"Revision"}];
const RD=[{id:"r1",topic:"Dynamic Programming",subject:"Mathematics",dueDate:"2025-07-03",done:false},{id:"r2",topic:"Process Scheduling",subject:"Computer Science",dueDate:"2025-07-06",done:false}];

function Provider({children}) {
  const [subs,setSubs]=useState(SD), [tasks,setTasks]=useState(TD), [revs,setRevs]=useState(RD);
  const upd=(set,id,d)=>set(p=>p.map(x=>x.id===id?{...x,...d}:x));
  const rm=(set,id)=>set(p=>p.filter(x=>x.id!==id));
  return <Ctx.Provider value={{subjects:subs,tasks,revisions:revs,
    addSub:s=>setSubs(p=>[...p,{...s,id:"s"+Date.now(),topics:[]}]),
    editSub:(id,d)=>upd(setSubs,id,d), delSub:id=>rm(setSubs,id),
    addTopic:(sid,t)=>setSubs(p=>p.map(s=>s.id===sid?{...s,topics:[...s.topics,{...t,id:"t"+Date.now()}]}:s)),
    editTopic:(sid,tid,d)=>setSubs(p=>p.map(s=>s.id===sid?{...s,topics:s.topics.map(t=>t.id===tid?{...t,...d}:t)}:s)),
    delTopic:(sid,tid)=>setSubs(p=>p.map(s=>s.id===sid?{...s,topics:s.topics.filter(t=>t.id!==tid)}:s)),
    addTask:t=>setTasks(p=>[...p,{...t,id:"tk"+Date.now()}]),
    editTask:(id,d)=>upd(setTasks,id,d), delTask:id=>rm(setTasks,id),
    addRev:r=>setRevs(p=>[...p,{...r,id:"r"+Date.now(),done:false}]),
    toggleRev:id=>setRevs(p=>p.map(r=>r.id===id?{...r,done:!r.done}:r)),
    delRev:id=>rm(setRevs,id),
  }}>{children}</Ctx.Provider>;
}

const isOverdue=t=>t.status!=="Completed"&&new Date(t.deadline)<new Date();
const COLORS=["#6366f1","#f59e0b","#10b981","#ef4444","#3b82f6","#8b5cf6","#ec4899","#14b8a6"];
const BM={High:"bg-high",Medium:"bg-med",Low:"bg-low",Completed:"bg-done",Pending:"bg-pend",Revision:"bg-rev","Not Started":"bg-ns","In Progress":"bg-ip","Needs Revision":"bg-rev",Overdue:"bg-high"};
const Bx=({v})=><span className={"bx "+(BM[v]||"")}>{v}</span>;
const Btn=({c="bg",sm,on,ch})=><button className={`btn ${c}${sm?" bsm":""}`} onClick={on}>{ch}</button>;
const Fg=({l,ch})=><div className="fg"><label>{l}</label>{ch}</div>;
const PH=({t,s})=><><div className="ptitle">{t}</div><div className="psub">{s}</div></>;
const MF=({onClose,onSave})=><><Btn on={onClose} ch="Cancel"/><Btn c="bp" on={onSave} ch="Save"/></>;

const CSS=`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0d0f14;--bg2:#13161e;--bg3:#1c2030;--bd:rgba(255,255,255,0.07);--tx:#e8eaf0;--mt:#7b82a0;--ac:#6366f1;--ac2:#818cf8;--ok:#10b981;--er:#ef4444;--r:14px}
body{background:var(--bg);color:var(--tx);font-family:'DM Sans',sans-serif;min-height:100vh}
.app{display:flex;min-height:100vh}
.side{width:210px;background:var(--bg2);border-right:1px solid var(--bd);display:flex;flex-direction:column;padding:24px 0;position:fixed;top:0;left:0;height:100vh;z-index:100}
.logo{padding:0 20px 24px;font-family:Syne,sans-serif;font-size:18px;font-weight:800;display:flex;align-items:center;gap:8px}.logo span{color:var(--ac2)}
.nav{display:flex;align-items:center;gap:10px;padding:11px 20px;cursor:pointer;color:var(--mt);font-size:14px;border-left:3px solid transparent;transition:all .15s}
.nav:hover{color:var(--tx);background:rgba(99,102,241,.08)}.nav.on{color:var(--ac2);background:rgba(99,102,241,.12);border-left-color:var(--ac)}
.main{margin-left:210px;flex:1;padding:30px}
.ptitle{font-family:Syne,sans-serif;font-size:26px;font-weight:800;margin-bottom:4px}.psub{color:var(--mt);font-size:13px;margin-bottom:24px}
.card{background:var(--bg2);border:1px solid var(--bd);border-radius:var(--r);padding:18px}.card3{background:var(--bg3);border:1px solid var(--bd);border-radius:10px;padding:14px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px}.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.sc{background:var(--bg2);border:1px solid var(--bd);border-radius:var(--r);padding:18px 22px;display:flex;flex-direction:column;gap:5px}
.sl{color:var(--mt);font-size:11px;text-transform:uppercase;letter-spacing:.7px}.sv{font-family:Syne,sans-serif;font-size:30px;font-weight:800}
.btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:8px;border:none;cursor:pointer;font-size:13px;font-weight:500;font-family:'DM Sans',sans-serif;transition:all .15s}
.bp{background:var(--ac);color:#fff}.bp:hover{background:var(--ac2)}.bg{background:transparent;color:var(--mt);border:1px solid var(--bd)}.bg:hover{color:var(--tx)}
.bd2{background:rgba(239,68,68,.1);color:var(--er);border:1px solid rgba(239,68,68,.2)}.bd2:hover{background:rgba(239,68,68,.2)}.bsm{padding:5px 10px;font-size:12px}
input,select,textarea{background:var(--bg3);border:1px solid var(--bd);border-radius:8px;color:var(--tx);padding:8px 12px;font-size:13px;font-family:'DM Sans',sans-serif;outline:none;transition:border .15s;width:100%}
input:focus,select:focus,textarea:focus{border-color:var(--ac)}textarea{resize:vertical;min-height:70px}
label{font-size:12px;color:var(--mt);display:block;margin-bottom:4px}.fr{display:flex;gap:10px}.fg{display:flex;flex-direction:column;gap:4px;flex:1}
.bx{display:inline-block;padding:3px 8px;border-radius:20px;font-size:11px;font-weight:600}
.bg-high{background:rgba(239,68,68,.15);color:#f87171}.bg-med{background:rgba(245,158,11,.15);color:#fbbf24}.bg-low,.bg-done{background:rgba(16,185,129,.15);color:#34d399}
.bg-pend{background:rgba(99,102,241,.15);color:#a5b4fc}.bg-rev{background:rgba(245,158,11,.15);color:#fbbf24}
.bg-ns{background:rgba(100,100,120,.2);color:var(--mt)}.bg-ip{background:rgba(59,130,246,.15);color:#93c5fd}
.tabs{display:flex;gap:4px;background:var(--bg3);border-radius:10px;padding:4px;margin-bottom:18px;flex-wrap:wrap}
.tab{padding:7px 13px;border-radius:7px;font-size:13px;cursor:pointer;color:var(--mt);border:none;background:transparent;font-family:'DM Sans',sans-serif;transition:all .15s}
.tab.on{background:var(--bg2);color:var(--tx);box-shadow:0 2px 8px rgba(0,0,0,.3)}
.sr{position:relative}.si{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--mt);font-size:13px}.sr input{padding-left:34px}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)}
.mo{background:var(--bg2);border:1px solid var(--bd);border-radius:18px;padding:26px;width:100%;max-width:480px;max-height:90vh;overflow-y:auto}
.mh{font-family:Syne,sans-serif;font-size:19px;font-weight:700;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center}
.mf{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}
.tk{background:var(--bg2);border:1px solid var(--bd);border-radius:12px;padding:14px 16px;display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.tc{width:20px;height:20px;border-radius:50%;border:2px solid var(--bd);cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .15s}.tc.ck{background:var(--ok);border-color:var(--ok)}
.frow{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;align-items:center}.frow select{width:auto}
.em{display:flex;flex-direction:column;align-items:center;padding:36px;color:var(--mt);gap:8px}
.cd{width:12px;height:12px;border-radius:50%;flex-shrink:0}
.ai-msg{padding:12px 14px;border-radius:12px;font-size:13px;line-height:1.6;white-space:pre-wrap}
.ai-msg.u{background:rgba(99,102,241,.15);border:1px solid rgba(99,102,241,.2);align-self:flex-end;max-width:85%}.ai-msg.a{background:var(--bg3);border:1px solid var(--bd)}
.qb,.ep{background:var(--bg3);border:1px solid var(--bd);cursor:pointer;color:var(--mt);transition:all .15s;font-family:'DM Sans',sans-serif}.qb:hover,.ep:hover{color:var(--tx);border-color:var(--ac)}
.qb{padding:6px 11px;border-radius:20px;font-size:12px}.ep{padding:9px 12px;border-radius:8px;font-size:13px}
.ring-svg{transform:rotate(-90deg)}.wbar{display:flex;align-items:flex-end;gap:8px;height:80px}
.wb{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%}
.wbg{flex:1;width:100%;background:rgba(255,255,255,.05);border-radius:4px;display:flex;align-items:flex-end;overflow:hidden}.wbf{width:100%;border-radius:4px;transition:height .5s}.wl{font-size:10px;color:var(--mt)}
.cbar{display:flex;flex-direction:column;gap:10px}.cbr{display:flex;align-items:center;gap:10px}
.cbl{font-size:12px;color:var(--mt);width:110px;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cbt{flex:1;background:rgba(255,255,255,.06);border-radius:99px;height:7px}.cbf{height:100%;border-radius:99px;transition:width .5s}.cbp{font-size:12px;color:var(--mt);width:34px;text-align:right}
.rvc{background:var(--bg2);border:1px solid var(--bd);border-radius:12px;padding:14px 16px;display:flex;align-items:center;justify-content:space-between}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:rgba(255,255,255,.1);border-radius:99px}
@media(max-width:860px){.side{width:56px}.logo span,.nav span{display:none}.main{margin-left:56px;padding:18px}.g4{grid-template-columns:1fr 1fr}.g2{grid-template-columns:1fr}}`;

function Modal({title,onClose,children,footer}) {
  return <div className="ov" onClick={e=>e.target===e.currentTarget&&onClose()}>
    <div className="mo">
      <div className="mh">{title}<Btn sm on={onClose} ch="✕"/></div>
      <div style={{display:"flex",flexDirection:"column",gap:11}}>{children}</div>
      <div className="mf">{footer}</div>
    </div>
  </div>;
}

function Dashboard({go}) {
  const {subjects,tasks,revisions}=useStudy();
  const total=tasks.length, comp=tasks.filter(t=>t.status==="Completed").length;
  const pend=tasks.filter(t=>t.status==="Pending").length, rev=tasks.filter(t=>t.status==="Revision").length;
  const over=tasks.filter(t=>isOverdue(t)).length, pct=total?Math.round(comp/total*100):0;
  const circ=2*Math.PI*52, off=circ-pct/100*circ;
  const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], wd=[3,5,2,7,4,6,comp], mx=Math.max(...wd);
  const SY={fontFamily:"Syne",fontWeight:700};
  return <div>
    <PH t="Dashboard 🫨" s="Your study overview"/>
    <div className="g4" style={{marginBottom:16}}>
      {[["Total Tasks",total,"#818cf8"],["Completed",comp,"#34d399"],["Pending",pend,"#fbbf24"],["Overdue",over,"#f87171"]].map(([l,v,c])=>
        <div key={l} className="sc"><div className="sl">{l}</div><div className="sv" style={{color:c}}>{v}</div></div>)}
    </div>
    <div className="g2" style={{marginBottom:16}}>
      <div className="card">
        <div style={{...SY,marginBottom:12}}>Overall Progress</div>
        <div style={{display:"flex",gap:20,alignItems:"center"}}>
          <svg width="120" height="120" className="ring-svg">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="10"/>
            <circle cx="60" cy="60" r="52" fill="none" stroke="#6366f1" strokeWidth="10" strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"/>
          </svg>
          <div>
            <div style={{fontFamily:"Syne",fontSize:28,fontWeight:800,color:"#818cf8"}}>{pct}%</div>
            <div style={{fontSize:12,color:"var(--mt)"}}>Completed</div>
            {[["✓",comp,"#34d399"],["⏳",pend,"#fbbf24"],["🔄",rev,"#a5b4fc"]].map(([i,v,c])=>
              <div key={i} style={{fontSize:12,color:c,marginTop:4}}>{i} {v} tasks</div>)}
          </div>
        </div>
      </div>
      <div className="card">
        <div style={{...SY,marginBottom:12}}>Weekly Productivity</div>
        <div className="wbar">{days.map((d,i)=>{const h=Math.round(wd[i]/mx*100); return(
          <div key={d} className="wb"><div className="wbg"><div className="wbf" style={{height:h+"%",background:i===6?"#6366f1":"#2d3355"}}/></div><div className="wl">{d}</div></div>
        );})}
        </div>
      </div>
    </div>
    <div className="g2">
      <div className="card">
        <div style={{...SY,marginBottom:14}}>Subject Progress</div>
        <div className="cbar">{subjects.map(s=>{const st=tasks.filter(t=>t.subject===s.name),p=st.length?Math.round(st.filter(t=>t.status==="Completed").length/st.length*100):0; return(
          <div key={s.id} className="cbr"><div className="cbl">{s.name}</div><div className="cbt"><div className="cbf" style={{width:p+"%",background:s.color}}/></div><div className="cbp">{p}%</div></div>
        );})}
        </div>
      </div>
      <div className="card">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={SY}>Upcoming Revisions</div><Btn sm on={()=>go("revision")} ch="All"/>
        </div>
        {revisions.filter(r=>!r.done).slice(0,3).map(r=>(
          <div key={r.id} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid var(--bd)"}}>
            <div><div style={{fontSize:13,fontWeight:500}}>{r.topic}</div><div style={{fontSize:11,color:"var(--mt)"}}>{r.subject} · {r.dueDate}</div></div>
            <Bx v={new Date(r.dueDate)<new Date()?"Overdue":"Pending"}/>
          </div>
        ))}
      </div>
    </div>
  </div>;
}

function Subjects() {
  const {subjects,addSub,editSub,delSub,addTopic,editTopic,delTopic}=useStudy();
  const [sm,setSm]=useState(false),[tm,setTm]=useState(null),[esid,setEsid]=useState(null),[etid,setEtid]=useState(null);
  const [sf,setSf]=useState({name:"",desc:"",color:"#6366f1"}),[tf,setTf]=useState({name:"",diff:"Medium",status:"Not Started",notes:""});
  const [q,setQ]=useState(""); const dq=useDebounce(q);
  const openS=(s=null)=>{setSf(s?{name:s.name,desc:s.desc,color:s.color}:{name:"",desc:"",color:"#6366f1"});setEsid(s?.id||null);setSm(true);};
  const openT=(sid,t=null)=>{setTf(t?{name:t.name,diff:t.diff,status:t.status,notes:t.notes}:{name:"",diff:"Medium",status:"Not Started",notes:""});setEtid(t?.id||null);setTm(sid);};
  const saveS=()=>{if(!sf.name.trim())return;esid?editSub(esid,sf):addSub(sf);setSm(false);};
  const saveT=()=>{if(!tf.name.trim())return;etid?editTopic(tm,etid,tf):addTopic(tm,tf);setTm(null);};
  const fil=subjects.filter(s=>s.name.toLowerCase().includes(dq.toLowerCase())||s.topics.some(t=>t.name.toLowerCase().includes(dq.toLowerCase())));
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
      <PH t="Subjects " s="Manage subjects & topics"/><Btn c="bp" on={()=>openS()} ch="+ Subject"/>
    </div>
    <div className="sr" style={{maxWidth:320,marginBottom:16}}><span className="si">🔍</span><input placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)}/></div>
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      {fil.map(s=>(
        <div key={s.id} style={{background:"var(--bg2)",border:"1px solid var(--bd)",borderRadius:14,overflow:"hidden"}}>
          <div style={{height:4,background:s.color}}/>
          <div style={{padding:"16px 18px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div><div style={{fontFamily:"Syne",fontWeight:700,fontSize:15,display:"flex",alignItems:"center",gap:8}}><div className="cd" style={{background:s.color}}/>{s.name}</div><div style={{fontSize:12,color:"var(--mt)",marginTop:2}}>{s.desc}</div></div>
              <div style={{display:"flex",gap:6}}><Btn sm on={()=>openT(s.id)} ch="+ Topic"/><Btn sm on={()=>openS(s)} ch="✏️"/><Btn sm c="bd2" on={()=>delSub(s.id)} ch="🗑"/></div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {s.topics.filter(t=>!dq||t.name.toLowerCase().includes(dq.toLowerCase())).map(t=>(
                <div key={t.id} className="card3" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div><div style={{fontSize:13,fontWeight:500}}>{t.name}</div><div style={{fontSize:11,color:"var(--mt)"}}>{t.notes||"No notes"}</div></div>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}><Bx v={t.status}/><span style={{fontSize:11,color:"var(--mt)",background:"var(--bg2)",padding:"2px 8px",borderRadius:20}}>{t.diff}</span><Btn sm on={()=>openT(s.id,t)} ch="✏️"/><Btn sm c="bd2" on={()=>delTopic(s.id,t.id)} ch="🗑"/></div>
                </div>
              ))}
              {!s.topics.length&&<div style={{fontSize:13,color:"var(--mt)",padding:"6px 0"}}>No topics yet.</div>}
            </div>
          </div>
        </div>
      ))}
    </div>
    {sm&&<Modal title={esid?"Edit Subject":"Add Subject"} onClose={()=>setSm(false)} footer={<MF onClose={()=>setSm(false)} onSave={saveS}/>}>
      <Fg l="Name *" ch={<input value={sf.name} onChange={e=>setSf(p=>({...p,name:e.target.value}))} placeholder="e.g. Mathematics"/>}/>
      <Fg l="Description" ch={<input value={sf.desc} onChange={e=>setSf(p=>({...p,desc:e.target.value}))} placeholder="Brief description"/>}/>
      <Fg l="Color" ch={<div style={{display:"flex",gap:8,marginTop:4}}>{COLORS.map(c=><div key={c} onClick={()=>setSf(p=>({...p,color:c}))} style={{width:26,height:26,borderRadius:"50%",background:c,cursor:"pointer",border:sf.color===c?"3px solid #fff":"3px solid transparent"}}/>)}</div>}/>
    </Modal>}
    {tm&&<Modal title={etid?"Edit Topic":"Add Topic"} onClose={()=>setTm(null)} footer={<MF onClose={()=>setTm(null)} onSave={saveT}/>}>
      <Fg l="Topic Name *" ch={<input value={tf.name} onChange={e=>setTf(p=>({...p,name:e.target.value}))} placeholder="e.g. Binary Trees"/>}/>
      <div className="fr">
        <Fg l="Difficulty" ch={<select value={tf.diff} onChange={e=>setTf(p=>({...p,diff:e.target.value}))}><option>Easy</option><option>Medium</option><option>Hard</option></select>}/>
        <Fg l="Status" ch={<select value={tf.status} onChange={e=>setTf(p=>({...p,status:e.target.value}))}><option>Not Started</option><option>In Progress</option><option>Completed</option><option>Needs Revision</option></select>}/>
      </div>
      <Fg l="Notes" ch={<textarea value={tf.notes} onChange={e=>setTf(p=>({...p,notes:e.target.value}))} placeholder="Add notes..."/>}/>
    </Modal>}
  </div>;
}

function Tasks() {
  const {subjects,tasks,addTask,editTask,delTask}=useStudy();
  const [tab,setTab]=useState("All"),[modal,setModal]=useState(false),[eid,setEid]=useState(null);
  const [q,setQ]=useState(""); const dq=useDebounce(q);
  const [fS,setFS]=useState(""),[fP,setFP]=useState(""),[sort,setSort]=useState("deadline");
  const [f,setF]=useState({title:"",subject:"",topic:"",deadline:"",priority:"Medium",status:"Pending"});
  const up=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  const topics=subjects.find(s=>s.name===f.subject)?.topics||[];
  const TABS=["All","Pending","Completed","Overdue","Revision"];
  const cnt={All:tasks.length,Pending:tasks.filter(t=>t.status==="Pending").length,Completed:tasks.filter(t=>t.status==="Completed").length,Overdue:tasks.filter(t=>isOverdue(t)).length,Revision:tasks.filter(t=>t.status==="Revision").length};
  const openE=t=>{setF({title:t.title,subject:t.subject,topic:t.topic,deadline:t.deadline,priority:t.priority,status:t.status});setEid(t.id);setModal(true);};
  const save=()=>{if(!f.title.trim())return;eid?editTask(eid,f):addTask(f);setModal(false);};
  const list=tasks.filter(t=>{
    if(tab==="Pending"&&t.status!=="Pending")return false;
    if(tab==="Completed"&&t.status!=="Completed")return false;
    if(tab==="Overdue"&&!isOverdue(t))return false;
    if(tab==="Revision"&&t.status!=="Revision")return false;
    if(fS&&t.subject!==fS)return false; if(fP&&t.priority!==fP)return false;
    if(dq&&!t.title.toLowerCase().includes(dq.toLowerCase())&&!t.topic.toLowerCase().includes(dq.toLowerCase()))return false;
    return true;
  }).sort((a,b)=>sort==="deadline"?new Date(a.deadline)-new Date(b.deadline):sort==="priority"?({High:0,Medium:1,Low:2}[a.priority]-{High:0,Medium:1,Low:2}[b.priority]):a.subject.localeCompare(b.subject));
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
      <PH t="Tasks 🥵" s="Manage your study tasks"/><Btn c="bp" on={()=>{setF({title:"",subject:"",topic:"",deadline:"",priority:"Medium",status:"Pending"});setEid(null);setModal(true);}} ch="+ Task"/>
    </div>
    <div className="frow">
      <div className="sr" style={{flex:1,maxWidth:260}}><span className="si">🔍</span><input placeholder="Search tasks..." value={q} onChange={e=>setQ(e.target.value)}/></div>
      <select value={fS} onChange={e=>setFS(e.target.value)} style={{width:140}}><option value="">All Subjects</option>{subjects.map(s=><option key={s.id}>{s.name}</option>)}</select>
      <select value={fP} onChange={e=>setFP(e.target.value)} style={{width:120}}><option value="">All Priority</option><option>High</option><option>Medium</option><option>Low</option></select>
      <select value={sort} onChange={e=>setSort(e.target.value)} style={{width:130}}><option value="deadline">By Date</option><option value="priority">By Priority</option><option value="subject">By Subject</option></select>
    </div>
    <div className="tabs">{TABS.map(t=><button key={t} className={"tab"+(tab===t?" on":"")} onClick={()=>setTab(t)}>{t} <span style={{opacity:.5,fontSize:11}}>({cnt[t]})</span></button>)}</div>
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      {!list.length?<div className="em"><div style={{fontSize:32,opacity:.3}}>📋</div><div>No tasks found</div></div>
      :list.map(t=>(
        <div key={t.id} className="tk">
          <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
            <div className={"tc"+(t.status==="Completed"?" ck":"")} onClick={()=>editTask(t.id,{status:t.status==="Completed"?"Pending":"Completed"})}>
              {t.status==="Completed"&&<span style={{color:"#fff",fontSize:10}}>✓</span>}
            </div>
            <div>
              <div style={{fontSize:14,fontWeight:500,textDecoration:t.status==="Completed"?"line-through":"none",color:t.status==="Completed"?"var(--mt)":"inherit"}}>{t.title}</div>
              <div style={{fontSize:12,color:"var(--mt)",marginTop:2}}>{t.subject}{t.topic?" · "+t.topic:""} · {t.deadline||"No date"}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:6,flexShrink:0,alignItems:"center"}}><Bx v={t.priority}/><Bx v={isOverdue(t)?"Overdue":t.status}/><Btn sm on={()=>openE(t)} ch="✏️"/><Btn sm c="bd2" on={()=>delTask(t.id)} ch="🗑"/></div>
        </div>
      ))}
    </div>
    {modal&&<Modal title={eid?"Edit Task":"Add Task"} onClose={()=>setModal(false)} footer={<MF onClose={()=>setModal(false)} onSave={save}/>}>
      <Fg l="Title *" ch={<input value={f.title} onChange={up("title")} placeholder="e.g. Solve 10 binary tree problems"/>}/>
      <div className="fr">
        <Fg l="Subject" ch={<select value={f.subject} onChange={e=>setF(p=>({...p,subject:e.target.value,topic:""}))}><option value="">Select</option>{subjects.map(s=><option key={s.id}>{s.name}</option>)}</select>}/>
        <Fg l="Topic" ch={<select value={f.topic} onChange={up("topic")}><option value="">Select</option>{topics.map(t=><option key={t.id}>{t.name}</option>)}</select>}/>
      </div>
      <div className="fr">
        <Fg l="Deadline" ch={<input type="date" value={f.deadline} onChange={up("deadline")}/>}/>
        <Fg l="Priority" ch={<select value={f.priority} onChange={up("priority")}><option>Low</option><option>Medium</option><option>High</option></select>}/>
      </div>
      <Fg l="Status" ch={<select value={f.status} onChange={up("status")}><option>Pending</option><option>Completed</option><option>Revision</option></select>}/>
    </Modal>}
  </div>;
}

function Revision() {
  const {subjects,revisions,addRev,toggleRev,delRev}=useStudy();
  const [modal,setModal]=useState(false),[f,setF]=useState({topic:"",subject:"",dueDate:""});
  const allT=subjects.flatMap(s=>s.topics.map(t=>({...t,sName:s.name})));
  const save=()=>{if(!f.topic||!f.dueDate)return;addRev(f);setModal(false);setF({topic:"",subject:"",dueDate:""});};
  const SY={fontFamily:"Syne",fontWeight:700};
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
      <PH t="Revision Planner 🤬" s="Plan your revision sessions"/><Btn c="bp" on={()=>setModal(true)} ch="+ Schedule"/>
    </div>
    <div className="card" style={{marginBottom:16}}>
      <div style={{...SY,marginBottom:10}}>📌 Suggested Revisions</div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {allT.filter(t=>t.status==="Needs Revision"||t.status==="Completed").slice(0,4).map(t=>(
          <div key={t.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 12px",background:"var(--bg3)",borderRadius:10,border:"1px solid var(--bd)"}}>
            <div><span style={{fontSize:13,fontWeight:500}}>{t.name}</span><span style={{fontSize:12,color:"var(--mt)",marginLeft:8}}>{t.sName}</span></div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}><Bx v={t.status}/><Btn sm on={()=>{setF({topic:t.name,subject:t.sName,dueDate:new Date(Date.now()+3*864e5).toISOString().split("T")[0]});setModal(true);}} ch="Schedule"/></div>
          </div>
        ))}
      </div>
    </div>
    {[["Scheduled",revisions.filter(r=>!r.done)],["Completed",revisions.filter(r=>r.done)]].map(([label,list])=>
      list.length>0&&<div key={label} className="card" style={{marginBottom:12}}>
        <div style={{...SY,marginBottom:12}}>{label} ({list.length})</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {list.map(r=>(
            <div key={r.id} className="rvc" style={{opacity:r.done?0.6:1}}>
              <div><div style={{fontSize:13,fontWeight:500,textDecoration:r.done?"line-through":"none"}}>{r.topic}</div><div style={{fontSize:11,color:"var(--mt)"}}>{r.subject} · {r.dueDate}</div></div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                {!r.done&&new Date(r.dueDate)<new Date()&&<Bx v="Overdue"/>}
                <Btn sm on={()=>toggleRev(r.id)} ch={r.done?"↩":"✓"}/><Btn sm c="bd2" on={()=>delRev(r.id)} ch="🗑"/>
              </div>
            </div>
          ))}
        </div>
      </div>
    )}
    {modal&&<Modal title="Schedule Revision" onClose={()=>setModal(false)} footer={<MF onClose={()=>setModal(false)} onSave={save}/>}>
      <Fg l="Topic *" ch={<input value={f.topic} onChange={e=>setF(p=>({...p,topic:e.target.value}))} placeholder="e.g. Binary Trees"/>}/>
      <Fg l="Subject" ch={<select value={f.subject} onChange={e=>setF(p=>({...p,subject:e.target.value}))}><option value="">Select</option>{subjects.map(s=><option key={s.id}>{s.name}</option>)}</select>}/>
      <Fg l="Date *" ch={<input type="date" value={f.dueDate} onChange={e=>setF(p=>({...p,dueDate:e.target.value}))}/>}/>
    </Modal>}
  </div>;
}

function AITools() {
  const {subjects}=useStudy();
  const [msgs,setMsgs]=useState([{role:"assistant",content:"👋 Hi! Ask me to generate summaries, practice questions, or flashcards for any topic!"}]);
  const [input,setInput]=useState(""),[loading,setLoading]=useState(false),[sel,setSel]=useState("");
  const ref=useRef(null);
  const allT=subjects.flatMap(s=>s.topics.map(t=>`${s.name}: ${t.name}`));
  useEffect(()=>{if(ref.current)ref.current.scrollTop=ref.current.scrollHeight;},[msgs]);
  async function send(txt) {
    const text=txt||input; if(!text.trim()||loading)return;
    setInput(""); setLoading(true);
    const nm=[...msgs,{role:"user",content:text}]; setMsgs(nm);
    try {
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:"You are an AI Study Assistant. Help students with topic summaries, practice questions, and flashcards. Be concise and educational.",messages:nm.map(m=>({role:m.role,content:m.content}))})});
      const d=await res.json();
      setMsgs(p=>[...p,{role:"assistant",content:d.content?.map(c=>c.text||"").join("\n")||"Error"}]);
    } catch { setMsgs(p=>[...p,{role:"assistant",content:"⚠️ Connection error."}]); }
    setLoading(false);
  }
  const quick=type=>send({Summary:`Summarize: ${sel||"Binary Trees"}`,Questions:`5 practice questions for: ${sel||"Binary Trees"}`,Flashcards:`5 flashcards (Q:/A:) for: ${sel||"Binary Trees"}`}[type]);
  const EX=["Generate a summary for Binary Search Trees","Create 5 practice questions on Dynamic Programming","Make flashcards for Graph algorithms","Explain BFS vs DFS","Common mistakes in Kinematics?"];
  const SY={fontFamily:"Syne",fontWeight:700};
  return <div>
    <PH t="AI Assistant 🤖" s="Summaries, questions & flashcards powered by AI"/>
    <div className="g2" style={{gap:20}}>
      <div className="card" style={{display:"flex",flexDirection:"column",gap:10}}>
        <div style={SY}>Chat with AI</div>
        <select value={sel} onChange={e=>setSel(e.target.value)}><option value="">Select topic (optional)</option>{allT.map(t=><option key={t}>{t}</option>)}</select>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{["Summary","Questions","Flashcards"].map(m=><button key={m} className="qb" onClick={()=>quick(m)}>📝 {m}</button>)}</div>
        <div ref={ref} style={{display:"flex",flexDirection:"column",gap:10,maxHeight:380,overflowY:"auto"}}>
          {msgs.map((m,i)=><div key={i} className={"ai-msg "+(m.role==="user"?"u":"a")}>{m.content}</div>)}
          {loading&&<div className="ai-msg a" style={{color:"var(--mt)"}}>⏳ Generating...</div>}
        </div>
        <div style={{display:"flex",gap:8}}>
          <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask anything..." onKeyDown={e=>e.key==="Enter"&&send()} style={{flex:1}}/>
          <Btn c="bp" on={()=>send()} ch={loading?"...":"Send"}/>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        <div className="card">
          <div style={{...SY,marginBottom:10}}>🥶 Example Prompts</div>
          <div style={{display:"flex",flexDirection:"column",gap:7}}>{EX.map(p=><div key={p} className="ep" onClick={()=>send(p)}>{p}</div>)}</div>
        </div>
        <div className="card">
          <div style={{...SY,marginBottom:10}}>😋 Your Subjects</div>
          {subjects.map(s=>(
            <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid var(--bd)"}}>
              <div className="cd" style={{background:s.color}}/><span style={{fontSize:13}}>{s.name}</span>
              <span style={{fontSize:11,color:"var(--mt)",marginLeft:"auto"}}>{s.topics.length} topics</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>;
}

const NAV=[["dashboard","🐔","Dashboard"],["subjects","🦖","Subjects"],["tasks","🎀","Tasks"],["revision","👻","Revision"],["ai-tools","⚒️","AI Tools"]];
export default function App() {
  const [page,setPage]=useState("dashboard");
  const pages={dashboard:<Dashboard go={setPage}/>,subjects:<Subjects/>,tasks:<Tasks/>,revision:<Revision/>,"ai-tools":<AITools/>};
  return <Provider><style>{CSS}</style>
    <div className="app">
      <aside className="side">
        <div className="logo">🪱 <span>padhloAI</span></div>
        {NAV.map(([id,icon,label])=><div key={id} className={"nav"+(page===id?" on":"")} onClick={()=>setPage(id)}><span>{icon}</span><span>{label}</span></div>)}
      </aside>
      <main className="main">{pages[page]}</main>
    </div>
  </Provider>;
}