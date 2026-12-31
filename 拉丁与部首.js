module.exports=({groups,Glossary,add,py})=>{
 const used=new Map()
 for(const m of groups.values())for(const [c,ks] of m)for(const k of ks){
  if(!used.has(k))used.set(k,new Set())
  used.get(k).add(c)
 }
 const labels=[
  '大写双横l','小写双横l','大写带中波浪线l','大写带划p','大写带尾r','小写带划a','小写带斜划t',
  '大写带下伸部h','小写带下伸部h','大写带下伸部k','小写带下伸部k','大写带下伸部z','小写带下伸部z',
  '大写拉丁阿尔法','大写带钩m','大写旋转a','大写旋转阿尔法','小写带右钩v','大写带钩w','小写带钩w',
  '小写带卷曲v','大写半个h','小写半个h','小写无尾斐','小写带缺口e','小写旋转带尾r','小写内下圈o',
  '小型大写旋转e','下标j','上标大写v','大写花尾s','大写花尾z'
 ]
 for(const [i,name] of labels.entries()){
  const c=String.fromCodePoint(0x2c60+i)
  const g=c==='ⱼ'?'下标':c==='ⱽ'?'上标':'拉丁扩展字母'
  add(g,c,'ladingkuozhanc','ldkzc')
  if(c==='ⱼ')continue
  const p=py(name),key=p.join('')
  const short=[-1,...p.keys()].map(i=>p.map((s,j)=>i===j?s:s[0]).join('')).find(k=>k.length<=10&&!used.has(k))
  if(!short||used.has(key))throw Error('拉丁字母码冲突 '+name+' '+key)
  used.set(key,new Set([c]))
  used.set(short,new Set([c]))
  add(g,c,key,short,...(c==='ⱽ'?['shangbiao','sb','jiaobiao','jb','shangbiaozifu']:['ladingkuozhanzimu','ldkzzm','ladingkuozhan']))
  Glossary.set(c,new Set([name,'拉丁扩展C']))
 }
 const strokes=['','yi','er','san','si','wu','liu','qi','ba','jiu','shi','shiyi','shier','shisan','shisi','shiwu','shiliu','shiqi']
 for(const [c,ks] of groups.get('康熙部首')){
  if([...ks].some(k=>k.length<=8&&used.get(k).size===1))continue
  const n=strokes.slice(1).find(s=>ks.has(s+'huabushou'))
  const full=[...ks].find(k=>k.endsWith(n+'hua'))
  if(!full)throw Error('部首笔画 '+c)
  const stem=full.slice(0,-n.length-3)
  const short=[n,n.replace(/^shi(?=.)/,'s')].map(s=>stem+s+'h').find(k=>!used.has(k)&&k.length<=8)
  if(!short)throw Error('部首简码 '+c)
  add('康熙部首',c,short)
  used.set(short,new Set([c]))
 }
}
