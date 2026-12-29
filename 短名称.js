module.exports=({groups,Glossary,py,add,table})=>{
 const used=new Set(),owner=new Map()
 for(const [g,m] of groups)for(const [c,ks] of m){
  for(const k of ks)used.add(k)
  if(g!=='旧版保留'&&ks.size&&!owner.has(c))owner.set(c,g)
 }
 function entry(c,n){
  const g=owner.get(c),p=py(n),full=p.join('')
  if(!g)throw Error(c)
  const options=[]
  for(let mask=0;mask<2**p.length;mask++){
   const indices=[]
   const k=p.map((x,i)=>{
    if(x.length>1&&(mask&(1<<i))){indices.push(i+1);return x}
    return x[0]
   }).join('')
   if(/^[a-z]{4,10}$/.test(k)&&!used.has(k)&&k!==full)options.push([k,indices])
  }
  options.sort((a,b)=>a[1].length-b[1].length||a[0].length-b[0].length)
  if(!options.length||used.has(full)){throw Error('待调整 '+c+n)}
  const [k,indices]=options[0]
  used.add(k);used.add(full)
  add(g,c,k,full)
  if(!Glossary.has(c))Glossary.set(c,new Set())
  Glossary.get(c).add(n)
  table.push([c,n,k,full,indices.length?'第'+indices.join('、')+'字全拼':'首字母'].join('\t'))
 }
 for(const line of require('fs').readFileSync('资料/短名称.txt','utf8').trim().split(/\r?\n/)){
  const [cs,...terms]=line.split(/\s+/),chars=terms.length===1?[cs]:cs.includes(',')?cs.split(','):[...cs]
  if(chars.length!==terms.length)throw Error(line)
  chars.forEach((c,i)=>entry(c,terms[i]))
 }
 for(const [cs,corner,start] of [['🭇🭈🭉🭊','右下','下'],['🭌🭍🭎🭏','左下','上'],['🭝🭞🭟🭠','左上','下'],['🭢🭣🭤🭥','右上','上']]){
  ;[...cs].forEach((c,i)=>entry(c,corner+start+(i%2?'左':'中')+'至'+(i<2?start:start==='上'?'下':'上')+'中右'))
 }
}


