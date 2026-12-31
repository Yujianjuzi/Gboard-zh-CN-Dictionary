require('fs').mkdirSync('预览',{recursive:true})
const fs=require('fs'),{pinyin}=require('./.cache/node_modules/pinyin-pro'),zip=require('./.cache/node_modules/fflate'),read=f=>fs.readFileSync('.cache/'+f,'utf8'),lines=f=>read(f).split(/\r?\n/),chr=String.fromCodePoint
const groups=new Map, ban=new Set(['xq','kxnbs']), labels=new Map
function add(g,c,...ks){
 if(!c||/[一-鿿㐀-䶿豈-﫿]|[\u{20000}-\u{323ff}]/u.test(c))throw Error(c)
 if(!groups.has(g))groups.set(g,new Map)
 const m=groups.get(g)
 if(!m.has(c))m.set(c,new Set)
 for(let k of ks.flat())if(/^[a-z]+$/.test(k)&&!ban.has(k))m.get(c).add(k)
}
require('./.cache/node_modules/pinyin-pro').customPinyin({'伽马':'ga ma','欧米伽':'ou mi ga','伽玛':'ga ma','重升号':'chong sheng hao','重降号':'chong jiang hao','重积分':'chong ji fen','行列式':'hang lie shi','长音符':'chang yin fu'})
const py=s=>pinyin(s,{toneType:'none',type:'array'}).map(x=>x.replace(/ü/g,'v'))
const Glossary=new Map
require('./.cache/node_modules/pinyin-pro').customPinyin({'重做':'chong zuo','上长下':'shang chang xia','下长':'xia chang'})
const normalizeName=require('./名称规范')
function named(g,c,...names){
 names=names.map(n=>n?normalizeName(c,n):n)
 if(!Glossary.has(c))Glossary.set(c,new Set)
 for(let n of names)if(n&&n!==g)Glossary.get(c).add(n)
 for(let s of [g,...names])if(s){
 let parts=py(s),k=parts.join('')
 add(g,c,k,parts.length>1?parts.map(x=>x[0]).join(''):'')
 }}
function series(g,cs,s){let n=s.split(' ');if(n.length!==[...cs].length)throw Error(g);[...cs].forEach((c,i)=>named(g,c,n[i]))}
for(let f of ['annotations','annotationsDerived'])for(let l of lines(f+'.xml')){
 let a=l.match(/cp="([^"]+)"[^>]*type="tts"[^>]*>([^<]+)/)
 if(a)labels.set(a[1],a[2].replace(/[^一-鿿]/g,''))}
for(let l of lines('ids/dictionary.txt').slice(2)){
 let [k,c]=l.split('\t');if(!c||c==='⿼'&&k.startsWith('z'))continue
 add('构字描述',c,k,'gouzimiaoshu','gzms','ids')
 if('⿾⿿〾㇯⬚'.includes(c))add('构字描述',c,'teshujiegou','tsjg')}
add('构字描述','⿼','you','youbaowei','yousan','yousanbaowei','ybw','ysbw')
const data=new Map
for(let l of lines('UnicodeData.txt')){
 let [h,n,t,,,d]=l.split(';');if(!n)continue
 let i=parseInt(h,16);data.set(i,[n,t])
 if(i>=0x2f00&&i<=0x2fd5){
 let han=chr(parseInt(d.split(' ').pop(),16))
 Glossary.set(chr(i),new Set([han]))
 add('康熙部首',chr(i),'kangxi','bushou','kangxibushou','kxbs',py(han),Object.values(pinyin(han,{multiple:true,toneType:'none',type:'array'})).map(x=>x.replace(/ü/g,'v')))}
}
for(let l of lines('old/dictionary.txt').slice(2)){
 let [k,c]=l.split('\t');if(!c||' ⫋⫌≮≯₺ƛµℏ∂∏'.includes(c)||groups.get('构字描述').has(c)||/^(fu|da|jian|yin|shang|xia|biao|te|xu|shi|shangbiao|jdt)$/.test(k))continue
 if(k.length>=2&&k===k.toLowerCase())add('旧版保留',c,k)}
for(let [c,s] of Object.entries({'≮':'不小于','≯':'不大于','<':'小于','>':'大于','∂':'偏导数 偏微分','∏':'连乘','ℏ':'约化普朗克常数','−':'减号','∞':'无穷大 无限 无穷','∧':'逻辑与','∨':'逻辑或','⫋':'真子集','⫌':'真超集'}))named('数学符号',c,...s.split(' '))
named('货币符号','₺','土耳其里拉')
for(let item of '（）圆括号 ()半角括号 【】方头括号 〔〕六角括号 〖〗空心方头括号 ［］全角方括号 []方括号 {}大括号 ｛｝全角大括号 《》书名号 〈〉单书名号 “”双引号 ‘’单引号 「」直角引号 『』双直角引号 〘〙白六角括号 〚〛白方括号 «»双尖引号 ‹›单尖引号 ⟨⟩尖括号 ⟦⟧双方括号 ⌈⌉上取整 ⌊⌋下取整'.split(' ')){
 let p=item.slice(0,2),s=item.slice(2)
 for(let n of s==='圆括号'?[s,'括号']:s==='双引号'?[s,'引号']:[s]){
 named('成对符号',p,n);named('标点符号',p[0],'左'+n);named('标点符号',p[1],'右'+n)}}
for(let item of '……省略号 ——破折号 ...半角省略号 ！！双感叹号 ？？双问号 ？！问叹号 ！？叹问号 ！！！三感叹号 ────────分隔线 ════════双分隔线 ········点分隔线 □□□□□□□□□□空白进度条 ■■■■■■■■■■完整进度条'.split(' ')){let [,c,n]=item.match(/^([^一-鿿]+)(.+)$/);named('重复符号',c,n)}
add('重复符号','……','shengluehao','shenglvehao')
series('箭头','←↑→↓↔↕↖↗↘↙','左 上 右 下 左右 上下 左上 右上 右下 左下'.split(' ').map(s=>s+'箭头').join(' '))
for(let [i,c] of [...'↖↗↘↙'].entries())named('箭头',c,'斜箭头',['左上','右上','右下','左下'][i])
series('八卦','☰☱☲☳☴☵☶☷','乾 兑 离 震 巽 坎 艮 坤')
add('八卦','☰','qian')
series('星座','♈♉♊♋♌♍♎♏♐♑♒♓','白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼')
for(let [i,c] of [...'♈♉♊♋♌♍♎♏♐♑♒♓'].entries())named('星座',c,'十二星座','白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'.split(' ')[i]+'座')
for(let [cs,g] of [['⁰¹²³⁴⁵⁶⁷⁸⁹','上标'],['₀₁₂₃₄₅₆₇₈₉','下标'],['⓪①②③④⑤⑥⑦⑧⑨','带圈数字']])for(let [i,c] of [...cs].entries())named(g,c,g+'零一二三四五六七八九'[i])
for(let [i,c] of [...'αβγδεζηθικλμνξοπρστυφχψω'].entries()){
 let s='阿尔法 贝塔 伽马 德尔塔 艾普西隆 泽塔 伊塔 西塔 约塔 卡帕 拉姆达 缪 纽 克西 奥密克戎 派 柔 西格玛 陶 宇普西隆 斐 希 普西 欧米伽'.split(' ')[i]
 for(let a of [c,c.toUpperCase()])named('希腊字母',a,'希腊',s,(a===c?'小写':'大写')+s)}

const ranges=[
[0x21,0x7e,'半角符号'],[0x2000,0x206f,'标点符号'],[0x3001,0x3030,'标点符号'],[0xff01,0xff65,'全角符号'],[0xfe10,0xfe19,'竖排标点'],[0xfe30,0xfe4f,'竖排标点'],[0x2190,0x21ff,'箭头'],[0x27f0,0x27ff,'箭头'],[0x2900,0x297f,'箭头'],[0x2200,0x22ff,'数学符号'],[0x2a00,0x2aff,'数学符号'],[0x27c0,0x27ef,'数学符号'],[0x20a0,0x20cf,'货币符号'],[0x2500,0x257f,'制表符号'],[0x2580,0x259f,'方块元素'],[0x25a0,0x25ff,'几何图形'],[0x2460,0x249b,'数字编号'],[0x2150,0x215f,'分数'],[0x2160,0x2188,'罗马数字'],[0x2600,0x26ff,'杂项符号'],[0x2700,0x27bf,'装饰符号'],[0x2300,0x23ff,'技术符号'],[0x2e80,0x2eff,'补充部首'],[0x31c0,0x31ee,'汉字笔画'],[0x4dc0,0x4dff,'六十四卦'],[0x1d300,0x1d35f,'太玄经符号'],[0x1d360,0x1d37f,'算筹数字'],[0x250,0x2af,'国际音标'],[0xc0,0x24f,'拉丁扩展字母'],[0x1d400,0x1d7ff,'花体字母'],[0x2070,0x207f,'上标'],[0x2080,0x209f,'下标']]
for(let [a,b,g] of ranges)for(let i=a;i<=b;i++){
 let c=chr(i),d=data.get(i)
 if(!d||'CZ'.includes(d[1][0])||i===0x303e||i<0x250&&i>=0xc0&&d[1][0]!=='L'||(i<128||i>=0xff01&&i<=0xff65)&&!/[PS]/.test(d[1][0])||i>=0x3000&&i<=0x3030&&d[1][0]!=='P')continue
 named(g,c,labels.get(c))
 if(g==='国际音标')add(g,c,'yinbiao','yb')
 if(d[0].includes('ARROW'))named('箭头',c,labels.get(c))
}
for(let [c,s] of Object.entries({'，':'逗号','。':'句号','、':'顿号','；':'分号','：':'冒号','？':'问号','！':'感叹号','…':'单省略号','—':'单破折号','·':'间隔号','～':'波浪号'}))named('标点符号',c,s)
for(let [c,s] of Object.entries({'🫫':'裂开的脸','👌':'好的手势','🫹':'向左拇指','🫺':'向右拇指','🫌':'帝王蝶','🫝':'腌黄瓜','🛙':'灯塔','🪋':'流星','📀':'数字光盘','🪌':'橡皮擦','🪍':'抄网','🧬':'脱氧核糖核酸'}))labels.set(c,s)
let idx=-1,sub='',missing=[]
for(let l of lines('emoji-test.txt')){
 if(l.startsWith('# group:'))idx++
 if(l.startsWith('# subgroup:'))sub=l.slice(12)
 if(!l.includes('; fully-qualified'))continue
 let c=l.split(';')[0].trim().split(' ').map(h=>chr(parseInt(h,16))).join(''),n=l.split(/ E\d+\.\d+ /)[1]||''
 if(n.startsWith('family:')||idx===2||/[🏻🏼🏽🏾🏿♀♂]/u.test(c)&&c.includes('\u200d')||/[🏻🏼🏽🏾🏿]/u.test(c)||/\b(man|woman|men|women|girl|boy|father|mother|family:)\b/.test(n))continue
 let g='笑脸情感 人物手势 组件 动物自然 食物饮料 旅行地点 活动 物品 标志 旗帜'.split(' ')[idx],s=labels.get(c.replace(/\ufe0f/g,''))
 if(!s)missing.push(c+' '+n)
 named('表情符号',c,g,s,s&&s.replace(/^旗/,''))
 if(sub==='country-flag')add('表情符号',c,'guoqi','gq')
}
const digits='零一二三四五六七八九'
function num(i){return i<10?digits[i]:(i<20?'':digits[Math.floor(i/10)])+'十'+(digits[i%10]&&i%10?digits[i%10]:'')}
const hexagrams='乾 坤 屯 蒙 需 讼 师 比 小畜 履 泰 否 同人 大有 谦 豫 随 蛊 临 观 噬嗑 贲 剥 复 无妄 大畜 颐 大过 坎 离 咸 恒 遁 大壮 晋 明夷 家人 睽 蹇 解 损 益 夬 姤 萃 升 困 井 革 鼎 震 艮 渐 归妹 丰 旅 巽 兑 涣 节 中孚 小过 既济 未济'.split(' ')
const readings={乾:'qian',屯:'zhun',否:'pi',贲:'bi',小畜:'xiaoxu',大畜:'daxu',解:'xie',夬:'guai',姤:'gou',睽:'kui'}
hexagrams.forEach((s,i)=>{let k=readings[s]||py(s).join('');add('六十四卦',chr(0x4dc0+i),k,k+'gua','guaxiang','yijing')})
for(let [i,s] of '提 弯钩 斜钩 扁斜钩 竖弯 横折折 横折钩 横撇 横折弯钩 竖折弯钩 横折提 横折折撇 横撇弯钩 横折弯 横折折折 捺 横 竖 撇 竖撇 点 横折 横钩 竖折 竖弯折 竖提 竖钩 撇点 撇折 提捺 竖折折 竖弯钩 横斜弯钩 横折折折钩 撇钩 圈 横斜钩 竖折撇'.split(' ').entries()){
 let c=chr(0x31c0+i);named('汉字笔画',c,'笔画',s);add('汉字笔画',c,data.get(c.codePointAt(0))[0].split(' ').pop().toLowerCase())}
for(let l of lines('equiv.txt')){
 let a=l.match(/^(2E\w\w)(?:\.\.(2E\w\w))?\s*;\s*(\w+)/)
 if(a)for(let i=parseInt(a[1],16);i<=parseInt(a[2]||a[1],16);i++)add('补充部首',chr(i),py(chr(parseInt(a[3],16))))}
for(let [i,s] of [...'¼½¾⅐⅑⅒⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞↉'].entries()){
 let [a,b]='14 12 34 17 19 1十 13 23 15 25 35 45 16 56 18 38 58 78 03'.split(' ')[i]
 named('分数',s,(digits[b]||b)+'分之'+digits[a])}
for(let [base,n,g] of [[0x2460,20,'带圈数字'],[0x2474,20,'括号数字'],[0x2488,20,'带点数字'],[0x2776,10,'黑圈数字'],[0x24eb,10,'黑圈数字'],[0x3251,15,'带圈数字'],[0x32b1,15,'带圈数字'],[0x1d360,9,'算筹个位'],[0x1d369,9,'算筹十位']]){
 for(let j=0;j<n;j++){
 let c=chr(base+j),v=num(j+({9451:11,12881:21,12977:36}[base]||1))
 named('数字编号',c,g,g+v,g.replace('数字','')+v)
 if(g==='带圈数字')named(g,c,'圈'+v)}}
for(let i=0;i<32;i++){
 let n=i%16,s=n<12?num(n+1):['五十','一百','五百','一千'][n-12]
 named('罗马数字',chr(0x2160+i),'罗马'+s,(i<16?'大写':'小写')+'罗马'+s)}
for(let [a,g] of [[0x207a,'上标'],[0x208a,'下标']])'加 减 等号 左括号 右括号'.split(' ').forEach((s,i)=>named(g,chr(a+i),g+s))
for(let [i,c] of [...'▁▂▃▄▅▆▇█'].entries())named('方块元素',c,'进度条','进度条'+num(i+1))
const fmt={'BOLD':'粗体','ITALIC':'斜体','SCRIPT':'花体','FRAKTUR':'哥特体','DOUBLE-STRUCK':'双线体','SANS-SERIF':'无衬线','MONOSPACE':'等宽体'}
const greekNames='阿尔法 贝塔 伽马 德尔塔 艾普西隆 泽塔 伊塔 西塔 约塔 卡帕 拉姆达 缪 纽 克西 奥密克戎 派 柔 西格玛 陶 宇普西隆 斐 希 普西 欧米伽'
let greek=[...'αβγδεζηθικλμνξοπρστυφχψω']
for(let l of lines('UnicodeData.txt')){
 let [h,n,t,,,d]=l.split(';'),i=parseInt(h,16),c=chr(i||0)
 if(!n)continue
 if(d.startsWith('<font>')&&(i>=0x1d400&&i<0x1d800||i>=0x2100&&i<0x2150)){
 let v=chr(parseInt(d.split(' ')[1],16)),a=n.replace(/^MATHEMATICAL /,'').split(' '),f=''
 while(fmt[a[0]])f+=fmt[a.shift()]
 if(f){
 let b=v.toLowerCase(),p=greek.indexOf(b),s=/[0-9]/.test(v)?digits[v]:p>=0?greekNames.split(' ')[p]:b
 let z=/[0-9]/.test(v)?'数字':v===b?'小写':'大写'
 named('花体字母',c,f,f+z)
 if(/^[a-z]$/.test(s)||p>=0||/[0-9]/.test(v))Glossary.get(c).add(f+z+s)
 if(/^[a-z]$/.test(s)){
  const term=f.replace('无衬线','无衬').replace('粗体','粗').replace('斜体','斜')+z+'拉丁'+s
  Glossary.get(c).add(term)
  add('花体字母',c,py(term).join(''))
 }
 if(/^[a-z]$/.test(s)||p>=0||/[0-9]/.test(v))add('花体字母',c,py(f+z).join('')+py(s).join(''),py(f).join('')+py(s).join(''))
 }}
 if(i>=0xff01&&i<=0xff5e&&groups.get('全角符号').has(c)){
 let v=chr(i-0xfee0),s=labels.get(v)
 if(s)named('全角符号',c,'全角'+s)}
 if(n.startsWith('BOX DRAWINGS ')){
 let parts=n.slice(13).split(' '),words={LIGHT:'细',HEAVY:'粗',DOUBLE:'双',SINGLE:'单',HORIZONTAL:'横',VERTICAL:'竖',DASH:'虚线',TRIPLE:'三',QUADRUPLE:'四',DOWN:'下',UP:'上',LEFT:'左',RIGHT:'右',ARC:'圆角',DIAGONAL:'斜',CROSS:'交叉',UPPER:'上',LOWER:'下'}
 named('制表符号',c,parts.map(p=>words[p]||'').join('')+'线')}
 if(n.includes('ARROW')&&t==='So'&&i>=0x2b00&&i<=0x2bff||i>=0x1f800&&i<=0x1f8ff&&n.includes('ARROW'))named('箭头',c,labels.get(c))
}
for(let [i,s] of '逗号 顿号 句号 冒号 分号 感叹号 问号 左空心方头括号 右空心方头括号 省略号'.split(' ').entries())named('竖排标点',chr(0xfe10+i),'竖排'+s)
for(let [i,s] of '省略号 破折号 短横线 低线 波浪低线 左圆括号 右圆括号 左大括号 右大括号 左六角括号 右六角括号 左方头括号 右方头括号 左书名号 右书名号 左单书名号 右单书名号 左直角引号 右直角引号 左双直角引号 右双直角引号'.split(' ').entries())named('竖排标点',chr(0xfe30+i),'竖排'+s)
for(let [c,s] of Object.entries({'↔':'左右箭头','↕':'上下箭头','↗':'右上方','↘':'右下方','↖':'左上方','↙':'左下方','↺':'逆时针箭头','↻':'顺时针箭头','⇐':'左双箭头','⇒':'右双箭头','⇑':'上双箭头','⇓':'下双箭头','⇔':'双向双箭头','⇕':'上下双箭头'}))named('箭头',c,s)
for(let [c,s] of Object.entries({'✔':'对勾','✓':'打勾','✗':'打叉','✘':'叉号','☐':'空选框','☑':'勾选框','☒':'叉选框','☯':'太极','☢':'辐射','☣':'生物危害','⚠':'警告','⏻':'电源','☂':'雨伞','⚙':'齿轮','⌘':'命令键','⌫':'退格键','⇧':'换挡键','⇪':'大写锁定','⏎':'回车键'}))named('常用图标',c,s)


require('./名称')({groups,data,named,add,chr,py})
const extraNames=new Map()
require('./扩充')({lines,data,groups,chr,named,add,py,digits,labels,extraNames})
for(const [c,ks] of groups.get('表情符号')){
 if(/[🏻🏼🏽🏾🏿]/u.test(c)||c.includes('‍')&&/[♀♂👦👧👨👩🧒]/u.test(c))throw Error(c)
}
require('./配对')({lines,chr,named,groups,add})
require('./专业')({groups,data,named,add,chr,py,extraNames})

require('./常用')({groups,named,add,num,chr,py,data,Glossary})

require('./学科')({groups,Glossary,py,add,named})
for(const c of 'ℕℤℚℝℂℍℙℜℑℵ℘⇒⇐⇔⟹⟸⟺↦⟼')named('数学符号',c)
for(const c of groups.get('数学符号').keys())add('数学符号',c,'shuxue')
require('./细分类')({groups,Glossary,py,add,labels})
require('./精确输入')({groups,Glossary,py,add,data})
for(const [i,c] of [...'♳♴♵♶♷♸♹'].entries()){
 const n='一二三四五六七'[i]
 for(const term of [n+'号塑料',n+'号塑料回收标志','塑料回收'+n+'号']){
  const g=[...groups].find(([g,m])=>g!=='旧版保留'&&m.has(c))[0]
  Glossary.get(c).add(term)
  add(g,c,py(term).join(''))
 }
}
for(const [base,prefix] of [[0xff21,'全角大写'],[0xff41,'全角小写'],[0x24b6,'带圈大写'],[0x24d0,'带圈小写'],[0x249c,'括号小写'],[0x1f110,'括号大写'],[0x1f130,'方框大写'],[0x1f150,'黑圈大写'],[0x1f170,'黑框大写']]){
 for(let i=0;i<26;i++)extraNames.set(chr(base+i),new Set([prefix+chr(97+i)]))
}
groups.get('箭头').get('↷').delete('cz')
require('./简码')({groups,Glossary,py,add,extraNames})
const greekGroup=groups.get('希腊字母'),reserved=new Set()
for(const m of groups.values())for(const ks of m.values())for(const k of ks)reserved.add(k)
for(const c of greekGroup.keys()){
 add('希腊字母',c,'jichuxilazimu','jcxlzm',c===c.toUpperCase()?'xiladaxie':'xilaxiaoxie')
}
for(const [i,c] of [...'ςϐϑϒϕϖϰϱϴϵϜϝ'].entries()){
 const n='词尾西格玛 变体贝塔 变体西塔 带钩宇普西隆 变体斐 变体派 变体卡帕 变体柔 大写变体西塔 月形艾普西隆 大写迪伽马 小写迪伽马'.split(' ')[i]
 const p=py(n)
 const ks=[p.join(''),p.map(v=>v[0]).join(''),'xila'+p.join('')]
 if(c==='ϝ')ks.push('xxdigama')
 for(const k of ks)if(!reserved.has(k)){add('希腊字母',c,k);reserved.add(k)}
 add('希腊字母',c,'xila','xilazimu','xlzm','xilakuozhan','xlkz')
 Glossary.set(c,new Set([n,'希腊扩展']))
}
for(const [i,category,n,short] of [
 [0x3031,'假名重复符','竖排假名重复符','spjmcf'],
 [0x3032,'假名重复符','浊音假名重复符','zyjmcf'],
 [0x3033,'假名重复符','假名重复符上半','jmcfsb'],
 [0x3034,'假名重复符','浊音重复符上半','zycfsb'],
 [0x3035,'假名重复符','假名重复符下半','jmcfxb'],
 [0x16fe0,'重文符号','西夏文重文号','xxwcwh'],
 [0x16fe1,'重文符号','女书重文号','nscwh'],
 [0x16fe2,'古汉语标点','古汉语钩号','ghygh'],
 [0x16fe3,'古汉语标点','古汉语重文号','ghycwh'],
 [0x16ff2,'小字儿','简体小字儿','jtxze'],
 [0x16ff3,'小字儿','繁体小字儿','ftxze'],
 [0x16ff4,'扬琴节拍','扬琴慢一拍','yqmyp'],
 [0x16ff5,'扬琴节拍','扬琴慢一拍半','yqmypb'],
 [0x16ff6,'扬琴节拍','扬琴慢两拍','yqmlp']
]){
 const c=chr(i),g=i>=0x16ff4?'音乐符号':i>=0x16ff2?'修饰字母':'补充标点'
 const code=s=>py(s).join('').replace('zhongwen','chongwen')
 if(!data.has(i)||reserved.has(short))throw Error(n)
 Glossary.set(c,new Set([category,n]))
 add(g,c,code(g),py(g).map(x=>x[0]).join(''),code(category),code(n),short)
 if(g==='音乐符号')add(g,c,'yinyue','yangqin')
 if(i===0x16fe3)add(g,c,'chongwenfuhao')
}
for(const [g,k] of [['上标','shangbiaozifu'],['下标','xiabiaozifu'],['带圈字母','daiquanladingzimu']]){
 for(const c of groups.get(g).keys())add(g,c,k)
}
require('./口语')({groups,Glossary,add,py})
require('./补充图标')({groups,Glossary,add,py,data})
require('./常用分数')({groups,Glossary,add,py})
require('./科学组合')({groups,Glossary,add,py})
require('./语言与编号')({groups,Glossary,add,py})
require('./调值与标点')({groups,Glossary,add,py})
require('./音标组合')({groups,Glossary,add,py})
require('./拉丁与部首')({groups,Glossary,add,py})
require('./修饰与希腊')({groups,Glossary,add,py})
require('./语音扩展')({groups,Glossary,add,py})
require('./拉丁扩展')({groups,Glossary,add,py,data})
const out='预览/',save=(f,s)=>fs.writeFileSync(out+f,s)
fs.mkdirSync(out,{recursive:true})
let codes=new Set,rows=new Set,src=[],check=[]
for(let [g,m] of groups){
 console.log(g,m.size)
 for(let [c,ks] of m){
 if(g!=='构字描述'&&groups.get('构字描述').has(c))continue
 if(g!=='构字描述')for(let k of ['jg','jiegou','bw','baowei','ids','gzms'])ks.delete(k)
if(g!=='箭头'&&!groups.get('箭头').has(c))for(let k of ['jt','jiantou'])ks.delete(k)
if(g==='汉字笔画')for(let k of ks)if(k.length===1)ks.delete(k)
if(g!=='表情符号'||!ks.has('qizhi'))ks.delete('qz')
if(g!=='汉字笔画')ks.delete('bihua')
if(!groups.get('表情符号').has(c))ks.delete('bqfh')
if(!ks.size)continue
 for(let a of c)codes.add(a.codePointAt(0))
 src.push([g,c,...ks].join('\t'))
 for(let k of ks)rows.add(k+'\t'+c+'\tzh-CN\t')
 }}
let blocks=['起点\t终点\t区块原名\t已分配码位（含私用和代理）\t输出涉及码位\t状态'],assigned=new Set,first
for(let [i,[n]] of data){if(n.endsWith('First>'))first=i;if(n.endsWith('Last>'))for(let j=first;j<i;j++)assigned.add(j);assigned.add(i)}
for(let l of lines('Blocks.txt')){
 let a=l.match(/^(\w+)\.\.(\w+); (.+)/);if(!a)continue
 let total=0,num=0;for(let i=parseInt(a[1],16);i<=parseInt(a[2],16);i++){total+=assigned.has(i);num+=codes.has(i)}
 blocks.push([...a.slice(1),total,num,/CJK (Unified|Compatibility) Ideographs|Private Use|Surrogates/.test(a[3])?'排除':num===total?'已覆盖全部已分配码位':num?'部分收录':/Combining|Controls|Variation Selectors|Specials/.test(a[3])?'不单独输入':/Braille/.test(a[3])?'排除盲文':/Latin Extended|Greek Extended|Numbers|Numerals|Symbols|Punctuation|Notation|Forms|Music/.test(a[3])?'暂缓，专用或历史字符':'暂缓，其他文字系统'].join('\t'))}
save('区块清单.tsv',blocks.join('\n'))
save('名称对照.tsv',['字符\t码位\t中文检索词（含自动生成别名）\t统一码原名',...[...new Set(src.map(l=>l.split('\t')[1]))].map(c=>[c,[...c].map(v=>'U+'+v.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' '),[...(Glossary.get(c)||[])].join('、'),[...c].map(v=>data.get(v.codePointAt(0))?.[0]).join(' + ')].join('\t'))].join('\n'))
save('词条.tsv',src.join('\n'))
save('表情待核.txt',missing.join('\n'))
const dict=lines('ids/dictionary.txt').slice(0,2).join('\n')+'\n'+[...rows].join('\n')+'\n'
for(let [k,n] of Object.entries({kangxi:214,bushou:214,kangxibushou:214,kxbs:214,jg:5,bw:9,ids:19,xq:0,kxnbs:0,xlzm:113,jcxlzm:48,xlkz:65})){
 if([...rows].filter(r=>r.split('\t')[0]===k).length!==n)throw Error(k)}
for(let [g,m] of groups)for(let [c,ks] of m)if(g==='康熙部首'&&ks.size<5)throw Error(c)
const index=new Map,reverse=new Map
for(const row of rows){
 const [k,c]=row.split('\t')
 if(!index.has(k))index.set(k,new Set)
 index.get(k).add(c)
 if(!reverse.has(c))reverse.set(c,new Set)
 reverse.get(c).add(k)
}
for(const [k,c] of Object.entries({youshang:'↗',shui:'⽔',you:'⿼',zhongguo:'🇨🇳',cutidaxiea:'𝐀',quanershiyi:'㉑',qiangua:'䷀',hengzhe:'㇕',shenglvehao:'……',pozhehao:'——'}))if(!index.get(k)?.has(c))throw Error(k)
let review=['符号\t现有快捷码']
for(let [c,keys] of reverse)if(![...keys].some(k=>index.get(k).size===1))review.push([c,...keys].join('\t'))
save('无独占码.tsv',review.join('\n'))
console.log('无独占码',review.length-1,'独占',reverse.size-review.length+1)
let buf=zip.zipSync({'dictionary.txt':zip.strToU8(dict)},{mtime:new Date(2026,0,1)})
save('PersonalDictionary.zip',buf)
if(zip.strFromU8(zip.unzipSync(buf)['dictionary.txt'])!==dict)throw Error()
console.log('统计',blocks.length-1,rows.size,new Set(src.map(l=>l.split('\t')[1])).size,missing.length)
for(let k of ['jg','bw','kangxi','kxbs','xq','kxnbs','jt','xlzm','qz']) console.log(k,[...rows].filter(l=>l.startsWith(k+'\t')).length)


let core=[...rows].filter(r=>['康熙部首','构字描述'].some(g=>groups.get(g).has(r.split('\t')[1])))
let small=dict.split('\n').slice(0,2).concat(core).join('\n')+'\n'
let z=zip.zipSync({'dictionary.txt':zip.strToU8(small)},{mtime:new Date(2026,0,1)})
if(zip.strFromU8(zip.unzipSync(z)['dictionary.txt'])!==small)throw Error()
save('部首与构字.zip',z)
console.log(core.length)



const packs={
 '常用标点与图标':'成对符号 重复符号 标点符号 半角符号 全角符号 常用图标',
 '字母与音标':'拼音声调 希腊字母 希腊符号 科普特字母 国际音标 语音扩展 拉丁扩展字母',
 '棋牌与音乐':'中国象棋 国际象棋 麻将 多米诺骨牌 扑克牌 音乐符号',
 '数学与货币':'数学符号 货币符号 分数 计量单位',
 '数字与排版':'时间符号 组合汉字符号 数字编号 带圈数字 罗马数字 分数 上标 下标 成对符号 重复符号 标点符号 竖排标点 制表符号 方块元素',
 '笔画与卦象':'汉字笔画 八卦 六十四卦 太玄经符号',
 '表情与旗帜':'表情符号',
 '箭头':'箭头',
 '花体字母':'花体字母'
}
fs.mkdirSync(out+'分类',{recursive:true})
for(let [name,gs] of Object.entries(packs)){
 let set=new Set(gs.split(' ').flatMap(g=>[...groups.get(g).keys()]))
 let r=[...rows].filter(l=>set.has(l.split('\t')[1]))
 let text=dict.split('\n').slice(0,2).concat(r).join('\n')+'\n'
 let pkg=zip.zipSync({'dictionary.txt':zip.strToU8(text)},{mtime:new Date(2026,0,1)})
 if(zip.strFromU8(zip.unzipSync(pkg)['dictionary.txt'])!==text)throw Error(name)
 save('分类/'+name+'.zip',pkg)
 console.log(name,set.size,r.length)
}

















