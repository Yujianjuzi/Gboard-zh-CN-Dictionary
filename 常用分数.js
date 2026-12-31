module.exports=({groups,Glossary,add,py})=>{
 const numbers='零 一 二 三 四 五 六 七 八 九 十 十一 十二'.split(' ')
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const typeset=(n,alphabet)=>[...String(n)].map(i=>alphabet[i]).join('')
 const used=new Set()
 for(const m of groups.values())for(const keys of m.values())for(const k of keys)used.add(k)
 const fractions=groups.get('分数')
 for(let b=2;b<=12;b++)for(let a=1;a<b;a++){
  if(gcd(a,b)!==1)continue
  const name=numbers[b]+'分之'+numbers[a],p=py(name),full=p.join('')
  const previous=[...fractions].find(([,keys])=>keys.has(full))
  const c=previous?previous[0]:typeset(a,'⁰¹²³⁴⁵⁶⁷⁸⁹')+'⁄'+typeset(b,'₀₁₂₃₄₅₆₇₈₉')
  const group='分母'+numbers[b],label=previous?'单字符分数':'组合分数'
  if(!previous){
   if(used.has(full))throw Error(name)
   const first=py(numbers[b]),last=py(numbers[a]),abbr=arr=>arr.map(x=>x[0]).join('')
   const key=[first.join('')+'fz'+last.join(''),abbr(first)+'fz'+last.join(''),first.join('')+'fz'+abbr(last)].find(k=>k.length<=10&&!used.has(k))
   if(!key)throw Error('分数简码冲突 '+name)
   used.add(key)
   add('分数',c,full,key,'fenshu','fs')
   Glossary.set(c,new Set([name]))
   if(a===1)add('分数',c,'danweifenshu')
  }
  for(const term of [group,label,'最简真分数']){
   Glossary.get(c).add(term)
   add('分数',c,py(term).join(''))
  }
 }
}
