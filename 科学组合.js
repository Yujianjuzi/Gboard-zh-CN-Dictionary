module.exports=({groups,Glossary,add,py})=>{
 const used=new Set(),outputs=new Set(),categories=new Map()
 for(const m of groups.values())for(const [c,keys] of m){
  outputs.add(c)
  for(const k of keys)used.add(k)
 }
 const rows=[]
 function register(g,category,c,terms){
  if(outputs.has(c))throw Error('重复组合 '+c)
  outputs.add(c)
  const cat=py(category).join('')
  if(!categories.has(cat)&&used.has(cat))throw Error('分类冲突 '+category)
  categories.set(cat,category)
  used.add(cat)
  const common={'计量单位':['jiliangdanwei','jldw','danwei','zuhedanwei'],'数学符号':['sxfh','shuxue'],'化学式':['huaxueshi','hxs']}
  add(g,c,cat,...common[g])
  Glossary.set(c,new Set([category]))
  const accepted=[]
  for(const term of terms){
   const p=py(term),key=p.join('')
   if(used.has(key))continue
   add(g,c,key)
   used.add(key)
   Glossary.get(c).add(term)
   accepted.push(p)
  }
  if(!accepted.length)throw Error('缺少名称 '+c)
  rows.push({g,c,accepted})
 }
 for(const line of require('fs').readFileSync('资料/组合单位.txt','utf8').trim().split(/\r?\n/)){
  const [category,...items]=line.split(/\s+/)
  for(const item of items){
   const [,c,n]=item.match(/^([^一-鿿]+)(.+)$/u)
   register('计量单位',category,c,n.split(',').flatMap(s=>[s,s+'组合']))
  }
 }
 for(const x of 'xyzabnt'){
  for(const [exp,name] of [['²','平方'],['³','立方'],['ⁿ','的n次幂'],['⁻¹','的负一次方']]){
   register('数学符号','字母幂次',x+exp,[x+name,x+'的'+({ '²':'二次方','³':'三次方','ⁿ':'n次方','⁻¹':'负一幂'})[exp]])
  }
 }
 for(const n of [1,2,3,4,5,6,7,8,9,10,12,15,18]){
  const num=n<10?'零一二三四五六七八九'[n]:'十'+('零一二三四五六七八九'[n%10].replace('零',''))
  for(const sign of ['','负']){
   const c='10'+(sign?'⁻':'')+[...String(n)].map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')
   register('数学符号','十的幂',c,['十的'+sign+num+'次方','十的'+sign+num+'次幂'])
  }
 }
 for(const line of require('fs').readFileSync('资料/化学式.txt','utf8').trim().split(/\r?\n/)){
  const [group,...items]=line.split(/\s+/)
  for(const item of items){
   const [,c,terms]=item.match(/^([^一-鿿]+)(.+)$/u)
   const names=terms.split(',').flatMap(n=>n.endsWith('化学式')?[n]:[n,n+'化学式'])
   register('化学式',group+'类',c,names)
   if(group.endsWith('离子')){
    add('化学式',c,'lizishi',py(group).join(''))
    if(c==='Al³⁺'||c==='Cl⁻'){
     add('化学式',c,'lvlizi','lvlizihuaxueshi')
     Glossary.get(c).add(c==='Cl⁻'?'氯离子':'铝离子')
    }
   }
  }
 }
 for(let i=1;i<=18;i++){
  const digits='零一二三四五六七八九'
  const number=i<10?digits[i]:'十'+(i===10?'':digits[i%10])
  for(const sign of ['','负']){
   const power='10'+(sign?'⁻':'')+[...String(i)].map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')
   const name='十的'+sign+number+'次方'
   if(!outputs.has(power))register('数学符号','十的幂',power,[name,name.replace('方','幂')])
   register('数学符号','科学计数法','×'+power,['乘以'+name,'乘'+name])
  }
 }
 for(const {g,c,accepted} of rows){
  const options=[]
  for(const p of accepted)for(const i of [-1,0,p.length-1,...p.keys()]){
   const k=p.map((s,j)=>i===j?s:s[0]).join('')
   if(k.length>=4&&k.length<=10&&!used.has(k))options.push(k)
  }
  const k=options.sort((a,b)=>a.length-b.length)[0]
  if(k){used.add(k);add(g,c,k)}
 }
}
