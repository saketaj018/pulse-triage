const median = xs => {
  const s = [...xs].sort((a,b)=>a-b)
  return (s[Math.floor(s.length/2)]+s[Math.ceil(s.length/2)-1])/2
}
function inspect(values, threshold=4) {
  const base = values.slice(0,60), center = median(base)
  const scale = Math.max(1,1.4826*median(base.map(x=>Math.abs(x-center))))
  const scores = values.map(x=>(x-center)/scale)
  const first = scores.findIndex((x,i)=>i>=60 && x>threshold && scores[i+1]>threshold && scores[i+2]>threshold)
  return {first,limit:center+scale*threshold,peak:Math.max(...scores.slice(60))}
}
function simulate(mode,threshold) {
  return ['Database','Checkout','Gateway'].map((name,j)=>{
    const start = [[74,79,83],[200,72,78],[200,200,200]][mode][j]
    const values = Array.from({length:120},(_,i)=>Math.round(32+31*j+4*Math.sin(i*2+j)+3*Math.cos(i*.45)+(i>=start && i<105 ? (115-18*j)*(1-Math.exp(-(i-start+1)/5)):0)+(i===66?55:0)))
    return {name,values,...inspect(values,threshold)}
  })
}
if(typeof module!=='undefined') module.exports={inspect,simulate}
