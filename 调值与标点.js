module.exports=({groups,Glossary,add,py})=>{
 const used=new Set(),owners=new Map()
 for(const [g,m] of groups)for(const [c,keys] of m){
  if(g!=='旧版保留')owners.set(c,g)
  for(const k of keys)used.add(k)
 }
 const common={
  国际音标:'guojiyinbiao gjyb yinbiao yb',
  成对符号:'chengduifuhao cdfh peiduifuhao chengduibiaodian cdbd chengdui',
  重复符号:'chongfufuhao cffh chongfubiaodian cfbd chongfu'
 }
 function put(c,g,name,short,category){
  const existing=owners.get(c)
  const full=py(name).map((s,i)=>name[i]==='调'?'diao':s).join('')
  for(const k of [full,short]){
   if(used.has(k)||k.length<2)throw Error('快捷码冲突 '+name+' '+k)
   used.add(k)
  }
  add(existing||g,c,full,short,...(existing?[]:common[g].split(' ')),...(category?[category]:[]))
  if(full.includes('lve'))add(existing||g,c,full.replace('lve','lue'))
  if(!Glossary.has(c))Glossary.set(c,new Set)
  Glossary.get(c).add(name)
 }
 const tones='˩˨˧˦˥',digits='一二三四五',codes=['yi','er','san','si','wu']
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)
  put(tones[i]+tones[j],'国际音标','调值'+digits[i]+digits[j],'dz'+codes[i]+codes[j],'erweidiaozhi')
 for(const row of [
  '‿ 连读符号 liandufu','ˈ 主重音 zhuzhy','ˌ 次重音 cizhy','ː 音长标记 ycbj','ˑ 半长音 bchangy',
  'ʰ 送气符号 songqifu','ʷ 唇化符号 chunhuafu','ʲ 腭化符号 ehuafu','ˠ 软腭化符号 rehfh','ˤ 咽化符号 yanhuafu',
  '˞ 卷舌化符号 jshfh','ˀ 喉塞音上标 hsysb','ⁿ 鼻腔除阻 biqcz','ˡ 边音除阻 bianycz'
 ]){
  const [c,n,k]=row.split(' ')
  put(c,'国际音标',n,k,'yinbiaobiaoji')
 }
 for(const row of [
  '// 音位斜线 ywxx','[] 语音方括号 yyfkuoh','⟨⟩ 正字法尖括号 zzfjkh','〝〟 低位双撇引号 dwspyh',
  '„“ 低高双引号 dgsyh','‚‘ 低高单引号 dgdyh','»« 反向双尖引号 fxsjyh','›‹ 反向单尖引号 fxdjyh',
  '『……』 双直角引号省略号 szjyhslh','‘……’ 单引号省略号 dyhslh','〔……〕 六角括号省略号 ljkhslh',
  '“？” 引号问号 yhwenh','“！” 引号感叹号 yhgth','“。” 引号句号 yhjuh','（？） 括号问号 khwenh','（！） 括号感叹号 khgth'
 ]){
  const [c,n,k]=row.split(' ')
  put(c,'成对符号',n,k)
 }
 for(const row of ['︙︙ 竖排六点省略号 spldslh','⋯⋯ 居中六点省略号 jzldslh','——？ 破折号问号 pzhwh','——？！ 破折号问叹号 pzhwth','……！？ 省略号叹问号 slhtwh','———— 四连破折号 slpzh']){
  const [c,n,k]=row.split(' ')
  put(c,'重复符号',n,k)
 }
}
