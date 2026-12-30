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
  add(g,c,cat,...(g==='计量单位'?['jiliangdanwei','jldw','danwei','zuhedanwei']:['sxfh','shuxue']))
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
