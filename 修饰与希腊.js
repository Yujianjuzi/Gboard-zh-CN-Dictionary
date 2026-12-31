module.exports=({groups,Glossary,add,py})=>{
 const used=new Map(),owners=new Map()
 for(const [g,m] of groups)for(const [c,ks] of m){
  if(g!=='旧版保留')owners.set(c,g)
  for(const k of ks)used.set(k,used.has(k)&&used.get(k)!==c?null:c)
 }
 function register(g,c,name,codes){
  const p=py(name).map((v,i)=>name[i]==='调'?'diao':name[i]==='重'?'zhong':v),full=p.join('')
  const short=[-1,...p.keys()].map(i=>p.map((v,j)=>i===j?v:v[0]).join('')).find(k=>k.length<=10&&!used.has(k))
  if(owners.has(c)||used.has(full)||!short)throw Error('名称冲突 '+c+name+' '+full)
  add(g,c,...codes,full,short)
  used.set(full,c)
  used.set(short,c)
  Glossary.set(c,new Set([name]))
 }
 const labels=`ʱ带钩小写h ʴ旋转小写r ʵ带钩旋转小写r ʶ倒置小型大写r ʹ单撇 ʺ双撇 ʻ旋转逗号 ʼ撇号 ʽ反向逗号 ʾ右半环 ʿ左半环
 ˁ反向喉塞音 ˂左箭头尖 ˃右箭头尖 ˄上箭头尖 ˅下箭头尖 ˆ抑扬符 ˇ倒帽符 ˉ长音线 ˊ尖音符 ˋ重音符 ˍ低位长音线 ˎ低位重音符 ˏ低位尖音符
 ˒居中右半环 ˓居中左半环 ˔上钉符 ˕下钉符 ˖加号 ˗减号 ˘短音符 ˙上点 ˚上圈 ˛反尾钩 ˜小波浪号 ˝双尖音符 ˟交叉重音符
 ˪阴去声符 ˫阳去声符 ˬ浊音符 ˭不送气符 ˮ双撇号 ˯低位下箭头尖 ˰低位上箭头尖 ˱低位左箭头尖 ˲低位右箭头尖 ˳低位圆圈
 ˴中位重音符 ˵中位双重音符 ˶中位双尖音符 ˷低位波浪号 ˸上移冒号 ˹高调开始 ˺高调结束 ˻低调开始 ˼低调结束 ˽架形符 ˾开口架形符 ˿低位左箭头`
 const codes=['zhanweixiushizimu','zwxszm']
 for(const token of labels.split(/\s+/))register('修饰字母',token[0],'修饰'+token.slice(1),[...codes,'xiushizimu','xszm'])
 for(const [c,g] of owners)if(c.length===1&&c>='ʰ'&&c<='˿')add(g,c,...codes,'xiushizimu','xszm')
 const names=['阿尔法','艾普西隆','伊塔','约塔','奥密克戎','宇普西隆','欧米伽']
 for(const c of 'ΆΈΉΊΌΎΏάέήίόύώΪΫϊϋΐΰ'){
  const [base,...marks]=c.normalize('NFD')
  const accent=(marks.includes('\u0308')?'分音':'')+(marks.includes('\u0301')?'重音':'')
  const name=(base===base.toUpperCase()?'大写':'小写')+accent+names['αεηιουω'.indexOf(base.toLowerCase())]
  register('希腊字母',c,name,['xila','xilazimu','xlzm','xilakuozhan','xlkz','xilayuanyinbianti','xlyybt'])
 }
 for(const [g,prefix,initial] of [['上标','shangbiao','sb'],['下标','xiabiao','xb']]){
  for(const [c,keys] of groups.get(g)){
   const full=[...keys].find(k=>k.startsWith(prefix)&&k.length===prefix.length+1)
   if(!full||[...keys].some(k=>k.length<=6&&used.get(k)===c))continue
   const k=[initial,'j'+initial,prefix.slice(0,-4)+'b'].map(s=>s+full.slice(-1)).find(k=>!used.has(k))
   if(k){add(g,c,k);used.set(k,c)}
  }
 }
}
