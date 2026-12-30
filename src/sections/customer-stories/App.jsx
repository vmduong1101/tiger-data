import {useState,useEffect,useRef} from 'react';
const stories=[
 {company:'CERN',asset:'cern',name:'Martin Zemko',role:'Software Engineer',category:'science research',link:'how-cern-powers-ground-breaking-physics-with-timescaledb',quote:<>We observed significant {'\n'}speed-ups, from <strong>10x to 40x</strong>, depending on the query, range, and data frequency.</>},
 {company:'Speedcast',asset:'speedcast',name:'Kevin Otten',role:'Director of Technical Architecture',category:'telecommunications',link:'how-speedcast-built-a-global-communications-network-on-tiger-lake',quote:<>Tiger Lake is the architecture we wish we had from <strong>day one</strong>.</>},
 {company:'Plexigrid',asset:'plexigrid',name:'Enrique Riesgo',role:'Chief Software Engineer',category:'energy & environment',link:'from-4-databases-to-1-how-plexigrid-replaced-influxdb-got-350x-faster-queries-tiger-data',quote:<>Hypercore has been a big win for us, <strong>excellent performance</strong>.</>},
 {company:'Flowco',asset:'flowco',name:'Matt Owens',role:'Principal Software Engineer',category:'energy & environment',link:'how-flogistix-by-flowco-reduced-infrastructure-management-costs-by-66-with-tiger-data',quote:<>Tiger Data has <strong>increased our velocity</strong> to ship our roadmap faster.&nbsp;</>}
];
function Logo({index}){return <img className={`logo logo-${index}`} src={`https://assets.21st.dev/42nd/studio/daf0fa84cedb650b6f00466a66c2548c41ad8a637caa8fcebeb461559c6bc26f/assets/logo-${index}.svg`} alt={stories[index].company}/>}
export default function App(){
 const [active,setActive]=useState(0),[display,setDisplay]=useState(0),[fading,setFading]=useState(false),[paused,setPaused]=useState(false);const swap=useRef();
 function select(i){if(i===active)return;clearTimeout(swap.current);setActive(i);setFading(true);swap.current=setTimeout(()=>{setDisplay(i);setFading(false)},250)}
 useEffect(()=>{if(paused)return;const timer=setInterval(()=>select((active+1)%4),5000);return()=>clearInterval(timer)},[active,paused]);
 useEffect(()=>()=>clearTimeout(swap.current),[]);
 const s=stories[display];
 return <main><section className="customer-stories" aria-label="Customer stories">
  <div className="section-top"><p className="eyebrow">// In the wild</p><div className="story-tabs" role="tablist" aria-label="Customer stories" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>{stories.map((s,i)=><button key={s.company} role="tab" aria-selected={active===i} aria-controls="story" onClick={()=>select(i)} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const next=(i+(e.key==='ArrowRight'?1:3))%4;select(next);e.currentTarget.parentElement.children[next].focus()}}}><Logo index={i}/></button>)}</div></div>
  <div id="story" role="tabpanel" className={`story-copy ${fading?'fading':''}`}><div className="quote-block"><svg className="quote-mark" viewBox="0 0 60 45" aria-hidden="true"><path d="M15 7.5V0H22.5V7.5H15ZM52.5 7.5V0H60V7.5H52.5ZM37.5 45V15H45V7.5H52.5V30H60V45H37.5ZM0 45V15H7.5V7.5H15V30H22.5V45H0Z"/></svg><div className="quotes">{stories.map((story,i)=><p key={i} aria-hidden={display!==i} className={display===i?'visible':''}>{story.quote}</p>)}</div></div>
  <div className="attribution"><div className="person"><span className="person-name">{s.name}</span><div className="person-role"><span>{s.role}, </span><span className="company">{s.company}</span></div></div><Logo index={display}/></div>
  <div className="story-bottom"><span className="category">{s.category}</span><a href={`https://www.tigerdata.com/blog/${s.link}`}>Learn how <span className="arrow"><svg viewBox="0 0 256 256"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg></span></a></div></div>
  <div className="story-images">{stories.map((s,i)=><picture key={s.asset} style={{opacity:active===i?1:0}}><source media="(max-width:1023px)" srcSet={`https://assets.21st.dev/42nd/studio/daf0fa84cedb650b6f00466a66c2548c41ad8a637caa8fcebeb461559c6bc26f/assets/${s.asset}_mobile.avif`}/><img src={`https://assets.21st.dev/42nd/studio/daf0fa84cedb650b6f00466a66c2548c41ad8a637caa8fcebeb461559c6bc26f/assets/${s.asset}_desktop.avif`} alt={`Image for ${s.company}`}/></picture>)}</div>
 </section></main>
}
