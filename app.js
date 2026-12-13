const $ = id=>document.getElementById(id)
const colors=['#55e4c1','#bea5ff','#ffbc73']
let report
function render(){
 const m=$('mode').selectedIndex, n=Number($('limit').value)
 const r=simulate(m,n), lead=r.filter(x=>x.first>=0).sort((a,b)=>a.first-b.first)[0]
 $('num').textContent=n+'×'
 $('status').textContent='INCIDENT REVIEW / 120 MINUTES'
 $('result').textContent=lead?'Investigate '+lead.name+' first':'No sustained anomaly'
 $('hint').textContent=lead?'First breach at minute '+lead.first+'. Check '+(lead.name==='Database'?'slow queries and connection pool saturation.':'release history and upstream spans.'):'The brief spike at minute 66 cleared before the third sample.'
 const lines=r.map(x=>x.values),names=r.map(x=>x.name),unit='p95 latency · ms',time='minute'
 const metrics=r.map(x=>x.first<0?'Clear':'From '+x.first+' min')
 report={scenario:$('mode').value,threshold:n,data:r}
 const max=Math.ceil(Math.max(...lines.flat())/50)*50
 const last=lines[0].length-1
 let svg='<svg viewBox="0 0 820 290" role="img" aria-label="'+unit+' by '+time+'" fill="#adc0d6" font-size="16"><text x="48" y="18">'+unit+'</text>'
 for(let i=0;i<=4;i++){
   const y=240-i*50
   svg+='<path d="M48 '+y+'H800" stroke="#31425b"/><text x="5" y="'+(y+5)+'">'+Math.round(i*max/4)+'</text><text text-anchor="middle" x="'+(56+i*177)+'" y="272">'+time+' '+Math.round(last*i/4)+'</text>'
 }
 lines.forEach((values,j)=>{
   const points=values.map((v,i)=>(48+i*752/last)+','+(240-v*200/max)).join(' ')
   svg+='<polyline fill="none" stroke="'+colors[j]+'" stroke-width="3" points="'+points+'"/>'
 })
 $('chart').innerHTML=svg+'</svg>'
 $('stats').innerHTML=names.map((name,i)=>'<div style="color:'+colors[i]+'">● '+name+'<strong>'+metrics[i]+'</strong></div>').join('')
}
$('mode').onchange=$('limit').oninput=render
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
 a.download='report.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
render()
