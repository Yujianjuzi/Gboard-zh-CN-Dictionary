module.exports=({groups,Glossary,add,py})=>{
 const used=new Set(),outputs=new Set()
 for(const m of groups.values())for(const [c,keys] of m){
  outputs.add(c)
  for(const k of keys)used.add(k)
 }
 function entry(c,category,name,short,number=false){
  if(outputs.has(c))throw Error('重复输出 '+c)
  outputs.add(c)
  const syllables=t=>py(t).map((v,i)=>t[i]==='调'?'diao':v)
  const p=syllables(name),full=p.join('')
  const key=[short,...[-1,...p.keys()].map(i=>p.map((s,j)=>i===j?s:s[0]).join(''))]
   .find(k=>k&&k.length>=4&&k.length<=10&&!used.has(k))
  if(!key||used.has(full))throw Error('快捷码冲突 '+name+' '+full)
  used.add(key)
  used.add(full)
  const common=number?['数字编号','shuzibianhao','szbh']:['国际音标','guojiyinbiao','gjyb','yinbiao','yb']
  add(common[0],c,...common.slice(1),syllables(category).join(''),full,key)
  if(category==='塞擦音'){
   const alias=full.replace('saicayin','secayin')
   if(!used.has(alias)){add(common[0],c,alias);used.add(alias)}
   add(common[0],c,'secayin')
  }
  Glossary.set(c,new Set([category,name]))
 }
 for(const [category,list] of Object.entries({
  音标标记:'ˈ主重音符号 ˌ次重音符号 ː长音符号 ˑ半长音符号',
  调值符号:'˥调值五 ˦调值四 ˧调值三 ˨调值二 ˩调值一',
  普通话调值:'˥˥阴平调值 ˧˥阳平调值 ˨˩˦上声调值 ˥˩去声调值',
  塞擦音:'t͡s清齿龈塞擦音 t͡sʰ送气齿龈塞擦音 t͡ʂ清卷舌塞擦音 t͡ʂʰ送气卷舌塞擦音 t͡ɕ清龈腭塞擦音 t͡ɕʰ送气龈腭塞擦音 t͡ʃ清龈后塞擦音 d͡ʒ浊龈后塞擦音 d͡z浊齿龈塞擦音',
  送气塞音:'pʰ送气双唇塞音 tʰ送气齿龈塞音 kʰ送气软腭塞音',
  成音节辅音:'n̩成音节齿龈鼻音 m̩成音节双唇鼻音 l̩成音节边音 ŋ̍成音节软腭鼻音'
 }))for(const item of list.split(' ')){
  const [,c,name]=item.match(/^([^一-龥]+)(.+)$/)
  entry(c,category,category==='塞擦音'?'连写'+name:name)
 }
 const digits='零一二三四五六七八九'
 for(let i=1;i<=20;i++){
  const n=i===20?'二十':i<10?digits[i]:'十'+(i===10?'':digits[i%10])
  const code=py(n).join('')
  entry(i+'、','顿号编号','顿号编号'+n,'dh'+code,true)
  entry('（'+i+'）','全角括号编号','全角括号编号'+n,'qk'+code,true)
 }
}
