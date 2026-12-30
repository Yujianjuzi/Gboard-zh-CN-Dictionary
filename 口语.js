module.exports=({groups,Glossary,add,py})=>{
 const taken=new Map(),owner=new Map(),pending=new Map()
 for(const [g,m] of groups)for(const [c,ks] of m){
  if(g!=='旧版保留'&&ks.size&&!owner.has(c))owner.set(c,g)
  for(const k of ks){
   if(!taken.has(k))taken.set(k,new Set())
   taken.get(k).add(c)
  }
 }
 const lines=require('fs').readFileSync('资料/口语.txt','utf8').trim().split(/\r?\n/)
 for(const [c,ks] of groups.get('表情符号')){
  if(!ks.has('qizhi'))continue
  const tags=['旗子','旗帜表情']
  const place=[...(Glossary.get(c)||[])].find(s=>s.startsWith('旗')&&s!=='旗帜'&&s.length>1)
  if(place){
   const name=place.slice(1)
   tags.push(name+'旗帜')
   if(!ks.has('guoqi'))tags.push(name+'旗','地区旗帜')
  }
  if(ks.has('guoqi'))tags.push('国家地区旗帜')
  lines.push([c,...tags].join(' '))
 }
 for(const [base,verbs] of Object.entries({'🚶':'走 走路 步行 行走','🏃':'跑 跑步 奔跑','🧎':'跪 跪下 下跪','🧑‍🦯':'拄盲杖 盲杖行走','🧑‍🦽':'坐手动轮椅','🧑‍🦼':'坐电动轮椅'})){
  for(const dir of ['左','右']){
   const c=base+(dir==='右'?'‍➡️':'')
   const terms=['朝'+dir+'的人','向'+dir+'人物表情']
   for(const verb of verbs.split(' '))terms.push('向'+dir+verb,'往'+dir+verb,'朝'+dir+verb,verb+'向'+dir)
   lines.push([c,...terms].join(' '))
  }
 }
 for(const line of lines){
  const [c,...terms]=line.split(/\s+/)
  if(!owner.has(c))throw Error('未收录 '+c)
  for(const n of terms){
   const p=py(n),full=p.join('')
   if(taken.has(full)&&!taken.get(full).has(c))continue
   if(!Glossary.has(c))Glossary.set(c,new Set())
   Glossary.get(c).add(n)
   add(owner.get(c),c,full)
   const k=p.map(x=>x[0]).join('')
   if(k.length>=3&&!taken.has(k))pending.set(k,pending.has(k)&&pending.get(k)!==c?null:c)
  }
 }
 const keys=new Set()
 for(const m of groups.values())for(const ks of m.values())for(const k of ks)keys.add(k)
 for(const [k,c] of pending)if(c&&!keys.has(k))add(owner.get(c),c,k)
}
