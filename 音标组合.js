module.exports=({groups,Glossary,add,py})=>{
 const g='国际音标',used=new Set(),existing=new Set()
 for(const m of groups.values())for(const [c,keys] of m){
  existing.add(c)
  for(const k of keys)used.add(k)
 }
 function register(c,name,category,compact){
  if(existing.has(c)&&category!=='bihuayuanyin')throw Error('重复音标 '+c)
  const p=py(name),full=p.join('')
  const variants=[-1,...p.keys()].map(i=>p.map((s,j)=>j===i?s:s[0]).join(''))
  const short=[...variants,compact].find(k=>k&&k.length<=10&&!used.has(k))
  if(!short||used.has(full))throw Error('音标码冲突 '+name)
  used.add(full)
  used.add(short)
  existing.add(c)
  add(g,c,'guojiyinbiao','gjyb','yinbiao','yb',category,full,short)
  if(!Glossary.has(c))Glossary.set(c,new Set)
  Glossary.get(c).add(name)
 }
 const vowels={
  '闭前':'iy','闭央':'ɨʉ','闭后':'ɯu','次闭次前':'ɪʏ','次闭次后':'-ʊ',
  '半闭前':'eø','半闭央':'ɘɵ','半闭后':'ɤo','半开前':'ɛœ','半开央':'ɜɞ','半开后':'ʌɔ',
  '次开前':'æ-','开前':'aɶ','开后':'ɑɒ'
 }
 function vowel(c,stem){
  register(c+'ː',stem+'长元音','changyuanyin')
  const nasal=(c+'\u0303').normalize('NFC')
  const prefix=py(stem).map(s=>s[0]).join('')
  register(nasal,stem+'鼻化元音','bihuayuanyin',prefix+'bh')
  register(nasal+'ː',stem+'鼻化长元音','bihuachangyuanyin',prefix+'bhc')
  register(c+'ˑ',stem+'半长元音','banchangyuanyin',prefix+'bc')
  const name=stem+'元音',key=py(name).join('')
  if(existing.has(c)&&!used.has(key)){
   add(g,c,key)
   used.add(key)
   if(!Glossary.has(c))Glossary.set(c,new Set)
   Glossary.get(c).add(name)
  }
 }
 for(const [position,pair] of Object.entries(vowels))
  for(const [i,c] of [...pair].entries())if(c!=='-')vowel(c,position+(i?'圆唇':'不圆唇'))
 vowel('ə','中央')
 vowel('ɐ','次开央')
 for(const [c,n] of [['d͡ʑ','浊龈腭'],['d͡ʐ','浊卷舌']])
  register(c,'连写'+n+'塞擦音','saicayin')
 const ipa=groups.get(g)
 for(const c of [...ipa.keys()].filter(c=>c.includes('͡'))){
  const name=[...Glossary.get(c)].find(n=>n.startsWith('连写'))
  const below=c.replace('͡','͜')
  register(below,name.replace('连写','下连'),'saicayin')
  add(g,c,'shangliansaicayin','shangliansecayin')
  add(g,below,'xialiansaicayin','xialiansecayin')
 }
 for(const [c,keys] of ipa)if(c.includes('͡')||c.includes('͜')||'ʣʤʥʦʧʨ'.includes(c)){
  add(g,c,'saicayin','secayin')
  for(const k of [...keys])if(k.endsWith('saicayin'))add(g,c,k.replace('saicayin','secayin'))
 }
}
