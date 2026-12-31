module.exports=({groups,Glossary,add,py,data})=>{
 const used=new Set(),owners=new Map()
 for(const [g,m] of groups)for(const [c,keys] of m){
  if(g!=='旧版保留')owners.set(c,g)
  for(const k of keys)used.add(k)
 }
 const words=new Map(`ACCENT音符 AIN艾因 ALEF阿列夫 ALPHA阿尔法 ALVEOLAR齿龈 AND和 ANGLICANA英式 ARCHAIC古 BAR横线 BARRED带横 BASELINE基线 BELT腰带 BENT弯 BETA贝塔 BILABIAL双唇 BLACKLETTER哥特体 BOTTOM底部 BREVE短音符 BROKEN断开 CEDILLA软音钩 CHI希 CIRCUMFLEX抑扬 CLICK搭嘴音 CLOSED闭口 COLON冒号 COMMA逗号 CROSSED-TAIL交叉尾 CROSSING交叉 CUATRILLO夸特里略 CURL卷曲 D-ETH迪埃德 D-LEZH迪勒日 DENTAL齿 DESCENDER下伸部 DESCENDING下降 DEZH德日 DIAGONAL对角 DIGRAPH二合字母 DIPHTHONG双元音 DOT点 DOTLESS无点 DOUBLE双 EGYPTOLOGICAL埃及学 ENG恩格 EPIGRAPHIC碑铭体 EQUALS等号 ESH埃什 ESH-H埃什h ETH埃德 EZH埃日 FENG芬 FISHHOOK鱼钩 FLOURISH花饰 FRICATIVE擦音 GAMMA伽马 GLOTTAL喉 GREEK希腊 HALF半 HANDLE柄 HENG亨 HIGH高 HOOK钩 HORIZONTAL水平 HORN角 INSULAR岛体 INVERTED倒置 IOTIFIED腭化 LAMBDA拉姆达 LATERAL边 LAZY横卧 LEFT左 LEG腿 LENIS弱 LETTER字母 LEZH勒日 LIGATURE连字 LONG长 LONGA长体 LOOP环 LOOPED带环 LOW低 LOWER下 LUNATE月牙 MID-HEIGHT中位 MIDDLE中部 NOTCH缺口 OBLIQUE倾斜 OLD古 OMEGA欧米伽 OPEN开口 OPEN-O开口o OVERLAY覆盖 PALATAL腭 PHARYNGEAL咽 PHI斐 PHONOTYPIC音标体 PIGTAIL辫尾 POLISH波兰 PSI普西 RAISED上移 RAMS羊 RETROFLEX卷舌 REVERSED反向 REVERSED-SCHWA反向中央元音 RIGHT右 RING圈 ROTUNDA圆体 ROUNDTOP圆顶 SAKHA萨哈 SALTILLO萨尔蒂约 SCOTS苏格兰 SCRIPT手写体 SCRUPLE斯克鲁普尔 SERIF衬线 SHORT短 SIDEWAYS横置 SIGMOID曲线形 SIGN符号 SINOLOGICAL汉学 SLASH斜线 SMALL小写 SPLIT分裂 SQUAT扁体 SQUIRREL松鼠 STEM竖干 STIRRUP马镫 STOP塞音 STRESS重音 STRETCHED拉长 STROKE划 SUBSCRIPT下标 SUPERSCRIPT上标 SWASH花尾 T-THETA提西塔 TACK钉符 TAIL尾 TESH特什 THETA西塔 THORN索恩 THROUGH穿过 TIE连线 TILDE波浪线 TONE调 TOP顶部 TOPBAR顶横 TRESILLO特雷西略 TRIANGULAR三角 TRILL颤音 TURNED旋转 UPSILON宇普西隆 VEND文德 VISIGOTHIC西哥特 VOICED浊 VOLAPUK沃拉普克 WITHOUT无 WYNN温 YAT雅特`.split(' ').map(t=>t.match(/^([A-Z-]+)(.+)$/).slice(1)))
 function translate(s){
  return s.split(' ').map(w=>words.get(w)||w.toLowerCase().replace(/-/g,'')).join('')
 }
 function label(n){
  const stem=n.replace(/^MODIFIER BREVE/,'修饰 BREVE').replace(/^LATIN SMALL LIGATURE/,'小写 LIGATURE').replace(/^LATIN SUBSCRIPT SMALL LETTER/,'拉丁下标小写').replace(/^LATIN SMALL CAPITAL LETTER /,'小型大写 ').replace(/^LATIN (SMALL|CAPITAL) LETTER /,(_,v)=>v==='SMALL'?'小写 ':'大写 ')
   .replace(/^LATIN EPIGRAPHIC LETTER /,'碑铭体 ').replace(/^LATIN LETTER /,'').replace(/^GREEK LETTER /,'希腊 ')
   .replace(/^MODIFIER LETTER /,'修饰 ').replace(/SMALL CAPITAL /,'小型大写 ').replace(/CAPITAL /,'大写 ').replace(/SMALL /,'小写 ')
   .replace(/(PIGTAIL|NOTCH) AT BOTTOM/g,'BOTTOM $1').replace('SUBSCRIPT 小写 LETTER','下标小写')
  const [base,...features]=stem.split(' WITH ')
  return translate(base)+features.map(x=>'带'+translate(x)).join('')
 }
 function entry(g,c,name,keys,section){
  const p=py(name).map((v,i)=>name[i]==='调'?'diao':name[i]==='重'?'zhong':v)
  const raw=p.join(''),full=used.has(raw)?'lading'+raw:raw
  const initials=p.map(s=>s[0]).join('')
  const options=[initials,...p.map((s,i)=>initials.slice(0,i)+s+initials.slice(i+1))]
  const compact=initials.replace(/^xsxx/,'xs').replace('ehzm','eh').replace('xxdx','xd')
  options.push(compact)
  if(compact.length>10)for(let i=1;i<=9;i++)options.push(compact.slice(0,i)+compact.slice(i-10))
  for(let i=0;i<p.length;i++)options.push((section+initials.slice(0,2)+p[i]+initials.slice(-3)).slice(0,10))
  const short=options.find(k=>k.length>=3&&k.length<=10&&!used.has(k))
  if(!short||used.has(full)||!/^[a-z]+$/.test(full))throw Error('编码冲突 '+c+' '+name+' '+full)
  used.add(full);used.add(short)
  add(g,c,...keys,full,short)
  Glossary.set(c,new Set([full===raw?name:'拉丁'+name]))
 }
 for(const [start,end,s] of [[0xa720,0xa7ff,'d'],[0xab30,0xab6f,'e'],[0x10780,0x107bf,'f'],[0x1df00,0x1dfff,'g']]){
  const cat=['ladingkuozhan'+s,'ldkz'+s]
  for(let i=start;i<=end;i++){
   if(!data.has(i))continue
   const c=String.fromCodePoint(i)
   if(owners.has(c)){add(owners.get(c),c,...cat);continue}
   entry('拉丁扩展字母',c,label(data.get(i)[0]),[...cat,'ladingkuozhanzimu','ldkzzm','ladingkuozhan'],s)
  }
 }
 const tones='阴平 阳平 阴上 阳上 阴去 阳去 阴入 阳入'.split(' ').map(n=>n+'调号')
 for(const shape of ['带点','带点左杆','左杆'])for(const level of ['超高','高','中','低','超低'])tones.push(shape+level+'调符')
 tones.push(...'点竖线 点斜线 点横线 右下角形 上移上箭头 上移下箭头 上移叹号 上移倒叹号 低位倒叹号'.split(' '))
 tones.forEach((n,i)=>entry('修饰字母',String.fromCodePoint(0xa700+i),n,['xiushishengdiaofuhao','xssdfh',...(i<8?['hanyubasheng','hybs']:[])],''))
 for(const c of 'abcdefghijklmnopqrstuvwxyz'){
  entry('数学符号',c+'\u20d7','向量'+c,['sxfh','shuxue','xiangliangzimu','xlzmfh'],'')
 }
}
