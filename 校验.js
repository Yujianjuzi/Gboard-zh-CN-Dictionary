const fs=require('fs'),zip=require('./.cache/node_modules/fflate'),assert=require('assert')
const read=f=>fs.readFileSync(f,'utf8').split(/\r?\n/)
const groups=new Map(),cats=new Map(),keys=new Map()
for(let l of read('预览/词条.tsv')){
 let [g,c,...k]=l.split('\t')
 if(!groups.has(g))groups.set(g,[])
 groups.get(g).push([c,k])
 if(!cats.has(c))cats.set(c,[])
 cats.get(c).push(g)
 if(!keys.has(c))keys.set(c,new Set)
 k.forEach(x=>keys.get(c).add(x))
}
const common=new Map()
for(const [g,r] of groups)if(r.length>=3)for(let k of r[0][1])if(r.every(a=>a[1].includes(k))){if(!common.has(g))common.set(g,new Set);common.get(g).add(k)}
const known=new Set('yinbiao yb xila xl jg jiegou baowei bw sp shupai biao shangbiao xiabiao fu ts teshu'.split(' '))
const pending=['分类\t字符\t码位\t快捷码']
let filtered=new Set
for(let [c,ks] of keys){
 if([...ks].every(k=>cats.get(c).some(g=>common.get(g)?.has(k))||(cats.get(c).includes('旧版保留')&&known.has(k)&&k!=='shangbiao'))){
 pending.push([cats.get(c).join('、'),c,[...c].map(a=>'U+'+a.codePointAt(0).toString(16).toUpperCase()).join(' '),[...ks].join(' ')].join('\t'))
 filtered.add(c)}
}
fs.writeFileSync('预览/仅分类码初筛.tsv',pending.join('\n'))
const blocks=read('预览/区块清单.tsv').slice(1).map(l=>l.split('\t'))
assert.equal(blocks.length,353)
const banned=blocks.filter(a=>a[5].startsWith('排除')).map(a=>[parseInt(a[0],16),parseInt(a[1],16)])
const all=new Set,report=[]
function verify(f){
 const z=zip.unzipSync(fs.readFileSync(f))
 assert.deepStrictEqual(Object.keys(z),['dictionary.txt'])
 let lines=zip.strFromU8(z['dictionary.txt']).replace(/\n$/,'').split('\n')
 assert(lines[0].startsWith('# Gboard Dictionary version:2'))
 let entries=lines.slice(2)
 assert.equal(entries.length,new Set(entries).size)
 const local=new Map()
let outputs=new Set
 for(let line of entries){
 assert(/^[a-z]+\t[^\t]+\tzh-CN\t$/.test(line))
 const [k,c,tag]=line.split('\t')
 assert(/^[a-z]+$/.test(k)&&!['xq','kxnbs'].includes(k)&&tag==='zh-CN'&&c.trim())
 assert(!/[🏻🏼🏽🏾🏿]/u.test(c)&&!c.includes('‍🧒'))
 assert(![...c].some(x=>banned.some(([a,b])=>x.codePointAt(0)>=a&&x.codePointAt(0)<=b)))
 if(f==='预览/PersonalDictionary.zip')all.add(k+'\t'+c)
 else assert(all.has(k+'\t'+c))
 if(!local.has(k))local.set(k,new Set)
 local.get(k).add(c)
 outputs.add(c)
 }
 const file=f.split('/').pop()
 if(['PersonalDictionary.zip','精简版.zip'].includes(file)){
  assert.deepStrictEqual(local.get('putonghuadiaozhi'),new Set(['˥˥','˧˥','˨˩˦','˥˩']))
  assert.deepStrictEqual(local.get('diaozhifuhao'),new Set('˥˦˧˨˩'))
  for(const [k,c] of Object.entries({dhyi:'1、',qkershi:'（20）',zhuzhongyinfuhao:'ˈ',lianxieqingchiyinsaicayin:'t͡s'}))assert.deepStrictEqual(local.get(k),new Set([c]),k)
  for(const [k,format] of [['dunhaobianhao',i=>i+'、'],['quanjiaokuohaobianhao',i=>'（'+i+'）']])
   assert.deepStrictEqual(local.get(k),new Set(Array.from({length:20},(_,i)=>format(i+1))),k)
  const levels=['˩','˨','˧','˦','˥']
  assert.deepStrictEqual(local.get('erweidiaozhi'),new Set(levels.flatMap(a=>levels.map(b=>a+b))))
  for(const [k,c] of Object.entries({dzsanwu:'˧˥',diaozhiwuyi:'˥˩',liandufu:'‿',songqifu:'ʰ',yinweixiexian:'//',shupailiudianshengluehao:'︙︙',shupailiudianshenglvehao:'︙︙'}))assert.deepStrictEqual(local.get(k),new Set([c]),k)
  if(file==='PersonalDictionary.zip'){
   const assigned=read('.cache/UnicodeData.txt').map(l=>parseInt(l.split(';')[0],16))
   for(const [start,end,s] of [[0xa720,0xa7ff,'d'],[0xab30,0xab6f,'e'],[0x10780,0x107bf,'f'],[0x1df00,0x1dfff,'g']]){
    const block=new Set(assigned.filter(i=>i>=start&&i<=end).map(i=>String.fromCodePoint(i)))
    for(const code of ['ldkz'+s,'ladingkuozhan'+s])assert.deepStrictEqual(local.get(code),block,code)
   }
   const latinC=new Set(Array.from({length:32},(_,i)=>String.fromCodePoint(0x2c60+i)))
   for(const k of ['ldkzc','ladingkuozhanc'])assert.deepStrictEqual(local.get(k),latinC)
  }
  const shortUnique=new Set([...local].filter(([k,v])=>k.length<=8&&v.size===1).map(([,v])=>[...v][0]))
  for(const c of local.get('kangxi'))assert(shortUnique.has(c),c)
  for(const [start,n,keys] of [[0x1d00,128,['yykz','yuyinkuozhan']],[0x1d80,64,['yykzbc','yuyinkuozhanbuchong']]]){
   const expected=new Set(Array.from({length:n},(_,i)=>String.fromCodePoint(start+i)))
   for(const k of keys)assert.deepStrictEqual(local.get(k),expected,k)
  }
  assert.deepStrictEqual(local.get('xlfh'),new Set('ʹ͵ͺ;΄΅·϶'))
  for(const k of ['keputezimu','kptzm','kepute'])assert.deepStrictEqual(local.get(k),new Set('ϢϣϤϥϦϧϨϩϪϫϬϭϮϯ'))
  assert.deepStrictEqual(local.get('xssdfh'),new Set(Array.from({length:32},(_,i)=>String.fromCodePoint(0xa700+i))))
  assert.deepStrictEqual(local.get('hybs'),new Set('꜀꜁꜂꜃꜄꜅꜆꜇'))
  assert.deepStrictEqual(local.get('xlzmfh'),local.get('xiangliangzimu'))
  assert.deepStrictEqual(local.get('xiangliangzimu'),new Set([...'abcdefghijklmnopqrstuvwxyz'].map(c=>c+'\u20d7')))
  const modifiers=new Set(Array.from({length:80},(_,i)=>String.fromCodePoint(0x2b0+i)))
  for(const k of ['zhanweixiushizimu','zwxszm'])assert.deepStrictEqual(local.get(k),modifiers)
  for(const k of ['xszm','xiushizimu'])for(const c of modifiers)assert(local.get(k).has(c))
  assert.deepStrictEqual(local.get('xiaoxiezhongyinaerfa'),new Set(['ά']))
  const longVowels=new Set([...'iyɨʉɯuɪʏʊeøɘɵɤoəɛœɜɞʌɔæɐaɶɑɒ'].map(c=>c+'ː'))
  assert.deepStrictEqual(local.get('changyuanyin'),longVowels)
  const nasalVowels=new Set([...longVowels].map(c=>(c[0]+'\u0303').normalize('NFC')))
  assert.deepStrictEqual(local.get('bihuayuanyin'),nasalVowels)
  assert.deepStrictEqual(local.get('bihuachangyuanyin'),new Set([...nasalVowels].map(c=>c+'ː')))
  assert.deepStrictEqual(local.get('banchangyuanyin'),new Set([...longVowels].map(c=>c[0]+'ˑ')))
  for(const c of nasalVowels)if(c!==c.normalize('NFD'))assert(![...local.values()].some(v=>v.has(c.normalize('NFD'))))
  const upper=new Set('t͡s t͡sʰ t͡ʂ t͡ʂʰ t͡ɕ t͡ɕʰ t͡ʃ d͡ʒ d͡z d͡ʑ d͡ʐ'.split(' '))
  const lower=new Set([...upper].map(c=>c.replace('͡','͜')))
  for(const key of ['saicayin','secayin']){
   assert.deepStrictEqual(local.get('shanglian'+key),upper)
   assert.deepStrictEqual(local.get('xialian'+key),lower)
   assert.deepStrictEqual(local.get(key),new Set([...upper,...lower,...'ʣʤʥʦʧʨ']))
   assert.deepStrictEqual(local.get('qingchiyin'+key),new Set(['ʦ']))
  }
  const proper=local.get('zuijianzhenfenshu')
  assert.deepStrictEqual(local.get('lvlizi'),new Set(['Al³⁺','Cl⁻']))
  for(const [k,c] of Object.entries({lvyanglizi:'Al³⁺',lvyinlizi:'Cl⁻',eryanghuatan:'CO₂',shuifenzi:'H₂O',chengyishidefusancifang:'×10⁻³',qujiaoji:'∩',qubingji:'∪',cunzaiqieweiyi:'∃!'}))assert.deepStrictEqual(local.get(k),new Set([c]),k)
  for(const c of local.get('shidemi'))assert(local.get('kexuejishufa').has('×'+c))
  assert.deepStrictEqual(local.get('lizishi'),new Set([...local.get('yanglizi'),...local.get('yinlizi')]))
  for(const [k,c] of Object.entries({pingfangmi:'㎡',pingfangmizuhe:'m²',gonglimeixiaoshi:'km/h',qianwashi:'kWh',haokemeisheng:'mg/L',weikemeisheng:'μg/L',haoanshi:'mAh',sheshiduzuhe:'°C',xpingfang:'x²',xdencifang:'xⁿ',shidefusancifang:'10⁻³',shidefushiercifang:'10⁻¹²'}))assert.deepStrictEqual(local.get(k),new Set([c]),file+k)
  for(const [k,n] of Object.entries({zuhedanwei:75,zimumici:28,shidemi:36,kexuejishufa:36,huaxueshi:64}))assert.equal(local.get(k).size,n,k)
  assert.equal(proper.size,45)
  const values=new Set([...proper].map(c=>c.normalize('NFKC')))
  assert.equal(values.size,45)
  for(let b=2;b<=12;b++)for(let a=1;a<b;a++){
   let reduced=true
   for(let i=2;i<=a;i++)if(a%i===0&&b%i===0)reduced=false
   assert.equal(values.has(a+'⁄'+b),reduced)
  }
  for(const [k,c] of Object.entries({erfenzhiyi:'½',qifenzhier:'²⁄₇',shierfenzhiwu:'⁵⁄₁₂',shierfenzhishiyi:'¹¹⁄₁₂'}))assert.deepStrictEqual(local.get(k),new Set([c]),k)
  for(const [k,c] of Object.entries({zuixiaohua:'🗕',zuidahua:'🗖',guanbichuangkou:'🗙',fangdaziti:'🗚',suoxiaoziti:'🗛',jianshu:'🖦',shangbingxiajiao:'⩆',shangjiaoxiabing:'⩇'}))assert.deepStrictEqual(local.get(k),new Set([c]),file+k)
  assert.deepStrictEqual(local.get('celiangjiaojiantou'),new Set('⦨⦩⦪⦫⦬⦭⦮⦯'))
  for(const line of read('资料/补充图标.txt').filter(Boolean)){
   const [name,...items]=line.split(/\s+/)
   for(const item of items)assert(outputs.has([...item][0]),file+name+item)
  }
  for(const [k,c] of Object.entries({lajitong:'🗑️',weixuanzhong:'☐',fangkuangdagou:'☑',xianggangquqi:'🇭🇰',aomenquqi:'🇲🇴',wangyouzou:'🚶‍➡️',wangzuozou:'🚶',sichonggenhao:'𜻟',baoqian:'🙏'}))assert.deepStrictEqual(local.get(k),new Set([c]),file+k)
  for(const k of ['qizi','qizhibiaoqing'])assert.deepStrictEqual(local.get(k),local.get('qizhi'),k)
  for(const k of ['xiangzuorenwubiaoqing','xiangyourenwubiaoqing'])assert.equal(local.get(k).size,6,k)
 }
 if(file==='PersonalDictionary.zip'){
  for(const row of read('预览/精确码.tsv').slice(1).filter(Boolean)){
   const [k,c]=row.split('\t')
   assert.deepStrictEqual(local.get(k),new Set([c]),k)
  }
  assert(local.get('zuojiantoulei').has('↼')&&!local.get('shangjiantoulei').has('↼'))
  for(const c of '↗⇗')assert(local.get('youshangjiantoulei').has(c))
 }
 if(['PersonalDictionary.zip','精简版.zip','数学与货币.zip'].includes(file)){
 for(const [k,c] of Object.entries({ziranshuji:'ℕ',zhengshuji:'ℤ',youlishuji:'ℚ',shishuji:'ℝ',fushuji:'ℂ',tuichu:'⇒',dangqiejindang:'⇔',yingshedao:'↦',zhengwuqiong:'+∞',fuwuqiong:'−∞',erjiepiandao:'∂²',sandu:'∇·',xuandu:'∇×',pinlv:'㎐',dianzu:'Ω',mianji:'㎡',tiji:'㎥',sudu:'㎧',jiasudu:'㎨',dianliu:'㎃',dianya:'㎸',gonglv:'㎾'}))if(c)assert(local.get(k)?.has(c),file+k+c)
 }
 if(['PersonalDictionary.zip','精简版.zip','箭头.zip'].includes(file)){
 for(const [k,c] of Object.entries({kenifanying:'⇌',huaxuepingheng:'⇌',xiangzuowanjiantou:'↩',xiangyouwanjiantou:'↪',changyoujiantou:'⟶'}))assert(local.get(k)?.has(c),file+k+c)
 }
 for(const [k,c] of [['shideyuansu','∈'],['shideziji','⊂'],['youzhuanwanjiantou','↩'],['zuozhuanwanjiantou','↪']])assert(!local.get(k)?.has(c))
 const checks={
 '数学与货币.zip':{chenghao:'×',chuhao:'÷',zhengfuhao:'±',pingfangmi:'㎡',qianke:'㎏',sheshidu:'℃',qianmi:'㎞',haomi:'㎜',meiyuan:'$',piandaoshu:'∂'},
 '常用标点与图标.zip':{shenglvehao:'……',pozhehao:'——',kuohao:'（）',shuminghao:'《》',banquan:'©',shuangyinhao:'“”'},
 '字母与音标.zip':{gama:'γ',daxiegama:'Γ',daxieoumiga:'Ω',vsansheng:'ǚ',daxievsansheng:'Ǚ',mes:'ḿ',daxieasisheng:'À'},
 '数字与排版.zip':{daiquanzhongwenyi:'㊀',kuohaozhongwenshi:'㈩',shieryue:'㋋',sanshiyiri:'㏾',ershisidian:'㍰'},
 '表情与旗帜.zip':{zhongguoguoqi:'🇨🇳',meiguoguoqi:'🇺🇸',xiangyouzoulu:'🚶‍➡️',zoulu:'🚶'},
 '笔画与卦象.zip':{qian:'☰',hengzhe:'㇕',taixuandiyishou:'𝌆'},
 '箭头.zip':{youshang:'↗',youjiantou:'→'},
 '部首与构字.zip':{shui:'⽔',you:'⿼',zuo:'⿷'},
 '花体字母.zip':{cutidaxiea:'𝐀'},
 '棋牌与音乐.zip':{hongzhong:'🀄',sifenyinfu:'𝅘𝅥'}
 }
 for(let [k,c] of Object.entries(checks[file]||{}))assert(local.get(k)?.has(c),file+' 缺少 '+k+' '+c)
 for(let [k,c] of [['jiama','γ'],['oumijia','Ω'],['zuo','⿼'],['gongli','㎜'],['jiaoji','⫋'],['xiaoyu','≮'],['dayu','≯']])assert(!local.get(k)?.has(c),file+k)
 if(file==='PersonalDictionary.zip'){
 for(let [g,k] of Object.entries({'表情符号':'biaoqing','标点符号':'biaodian','音乐符号':'yinyue','数学符号':'shuxue','计量单位':'danwei','箭头':'jt','希腊字母':'xlzm','康熙部首':'bushou','花体字母':'huati'})){
 const expected=new Set(groups.get(g).map(r=>r[0]))
 for(let v of expected)assert(local.get(k)?.has(v),g+' 缺少 '+v)
 }
 }
 report.push([f,outputs.size,entries.length].join('\t'))
}
verify('预览/PersonalDictionary.zip')
for(const [c,k] of Object.entries({'↷':'chongzuo','⏒':'yunlvshangchangxiaduan','⏓':'yunlvshangduanxiachang','⏔':'yunlvshangchangxialiangduan','⏕':'yunlvshangliangduanxiachang','⏖':'yunlvliangduanxianglian'})){
 assert(all.has(k+'\t'+c),k)
}
{
 const byCode=new Map(),unique=new Map()
 for(const row of all){
  const [k,c]=row.split('\t')
  byCode.set(k,byCode.has(k)?null:c)
  if(!unique.has(c))unique.set(c,[])
 }
 for(const [k,c] of byCode)if(c)unique.get(c).push(k)
 const missing=[...unique].filter(([,ks])=>!ks.length).map(([c])=>c)
 const long=[...unique].filter(([,ks])=>!ks.some(k=>k.length<=10)).map(([c])=>c)
 assert(!long.length,'缺少十字母以内独占码 '+long.join(''))
 const base='αβγδεζηθικλμνξοπρστυφχψω',letters=base+base.toUpperCase(),variants='ΆΈΉΊΌΎΏάέήίόύώΪΫϊϋΐΰ',extra='ςϐϑϒϕϖϰϱϴϵϜϝͰͱͲͳͶͷͿϳϏϗϘϙϚϛϞϟϠϡϹϲϷϸϺϻϽͻϾͼϿͽϓϔϼ'+variants
 for(const [k,cs] of Object.entries({
  xlyybt:variants,xilayuanyinbianti:variants,
  xlzm:letters+extra,xilazimu:letters+extra,jcxlzm:letters,xlkz:extra,
  xiladaxie:base.toUpperCase(),xilaxiaoxie:base,
  guhanyubiaodian:'𖿢𖿣',xiaozier:'𖿲𖿳',yangqin:'𖿴𖿵𖿶',jiamingchongfufu:'〱〲〳〴〵',
  chongwenfuhao:'𖿠𖿡𖿣',shangbiaozifu:groups.get('上标').map(r=>r[0]),
  xiabiaozifu:groups.get('下标').map(r=>r[0]),daiquanladingzimu:groups.get('带圈字母').map(r=>r[0])
 })){
  const actual=new Set([...all].filter(row=>row.startsWith(k+'\t')).map(row=>row.split('\t')[1]))
  assert.deepStrictEqual(actual,new Set(cs),k)
 }
 for(const row of read('预览/简码.tsv').slice(1).filter(Boolean)){
  const [c,n,k,full]=row.split('\t')
  assert(byCode.get(k)===c&&byCode.get(full)===c,n+' '+k)
 }
 assert(!missing.length,'缺少独占码 '+missing.join(' '))
 const index=['符号\t最短独占码\t其他独占码']
 for(const [c,ks] of unique){
  ks.sort((a,b)=>a.length-b.length||a.localeCompare(b))
  index.push([c,ks[0],ks.slice(1).join(' ')].join('\t'))
 }
 fs.writeFileSync('预览/独占码速查.tsv',index.join('\n'))
 console.log('独占码覆盖',unique.size)
}
const direct=new Set([...all].map(row=>row.split('\t')[1]))
let count=0
for(let l of read('.cache/BidiBrackets.txt')){
 if(!l.includes('; o #'))continue
 const [a,b]=l.split('; ').slice(0,2).map(x=>String.fromCodePoint(parseInt(x,16)))
 for(let c of [a,b,a+b])assert(direct.has(c),c)
 count++
}
assert.strictEqual(count,65)
console.log('统一码括号配对通过',count)
for(let [k,c] of [['sifenyinfu','𝅘𝅥'],['gaoyinpuhao','𝄞'],['taixuandibashiyishou','𝍖'],['fu','⽗'],['fu','⾩'],['biao','⾽'],['delakema','₯'],['gaodishuxian','₏']]){
 assert(all.has(k+'\t'+c),k)
}
for(let j=0;j<26;j++){
 const ch=String.fromCodePoint(0x1ccd6+j)
 for(let prefix of ['miaobian','kongxin'])assert(all.has(prefix+String.fromCharCode(97+j)+'\t'+ch))
}
assert(!all.has('miaobiancha\t𜳭'))
assert.strictEqual(filtered.size,0,'出现仅有分类码的词条，详见初筛表')
for(let [k,c] of Object.entries({zan:'👍',kuxiao:'😂',youjian:'📧',dingwei:'📍',jiayou:'💪',shubiao:'🖱️',xinxing:'❤️',shenglue:'……',shenglve:'……',suzhoumaziyi:'〡',huama:'〺',quanjiaoliu:'６',heikuanga:'🅰',fangkuangshou:'🈐',lianjie:'🔗',baiqi:'🏳️',jixiangfuhao:'🉤',chengduiyinhao:'“”'})){
 assert(all.has(k+'\t'+c),k+' 缺少 '+c)
}
for(const [k,want] of Object.entries({
 xiaokuohao:['（）','()'],zhongkuohao:['【】','［］','[]'],zuozhongkuohao:['【','［','['],youzhongkuohao:['】','］',']'],
 xiahuaxian:['_','＿'],xiaoshudian:['.'],chengfa:['×'],chufa:['÷'],duihao:['✓'],jiantou:['￩','￪','￫','￬'],qizhi:['🇨🇳','🏴‍☠️'],
 shengluehao:['……'],shenglvehao:['……'],fulushouxicai:[...'🉠🉡🉢🉣🉤🉥'],jiaobiao:['¹','₉']
}))for(let c of want)assert(all.has(k+'\t'+c),k+c)
for(let i=0;i<26;i++)for(let [prefix,base] of [['daiquan',0x24b6],['daiquan',0x24d0],['fangkuang',0x1f130],['heikuang',0x1f170],['kuohao',0x249c],['kuohao',0x1f110]]){
 const k=prefix+String.fromCharCode(97+i)
 assert(all.has(k+'\t'+String.fromCodePoint(base+i)),k)
}
for(let c of '、。，：；！？')assert(!all.has('hao\t'+c))
for(let k of ['xq','kxnbs','kongge'])assert(![...all].some(r=>r.startsWith(k+'\t')))
const content=zip.strFromU8(zip.unzipSync(fs.readFileSync('预览/PersonalDictionary.zip'))['dictionary.txt'])
const light=content.replace(/\n$/,'').split('\n').filter((line,i)=>{
 if(i<2)return true
 let [k,c]=line.split('\t')
 let core=cats.get(c).some(g=>['构字描述','康熙部首'].includes(g))
 const nasal=all.has('bihuayuanyin\t'+c)
 return core||nasal||cats.get(c).includes('数学符号')||(!filtered.has(c)&&!cats.get(c).some(g=>['计算机制图','花体字母','拉丁扩展字母','炼金术符号'].includes(g)))
})
fs.writeFileSync('预览/精简版.zip',zip.zipSync({'dictionary.txt':zip.strToU8(light.join('\n')+'\n')},{mtime:new Date(2026,0,1)}))
const trial={kangxi:214,jg:5,bw:9,shenglvehao:null,pozhehao:null,shuminghao:null,zhongguoguoqi:null,xiangyouzoulu:null,huoshangzhixin:null,msansheng:null,daxiegama:null,pingfangmi:null}
const demo=content.trimEnd().split('\n').slice(0,2)
const guide=['# 手机试用包核对表','','导入前请导出原个人词典留存。试用包只选取综合包中的少数快捷码。候选可见数量及顺序由手机端决定。','','| 快捷码 | 词库内候选数 | 输出内容 |','| --- | ---: | --- |']
for(const [k,n] of Object.entries(trial)){
 const match=[...all].filter(l=>l.startsWith(k+'\t'))
 assert(n?match.length===n:match.length>0,k)
 for(const t of match)demo.push(t+'\tzh-CN\t')
 guide.push('| '+k+' | '+match.length+' | '+(n===214?'全部康熙部首，含 ⼀、⽔、⿕':match.map(l=>l.split('\t')[1]).join('　'))+' |')
}
fs.writeFileSync('预览/手机试用.zip',zip.zipSync({'dictionary.txt':zip.strToU8(demo.join('\n')+'\n')},{mtime:new Date(2026,0,1)}))
fs.writeFileSync('预览/试用核对表.md',guide.join('\n')+'\n\n请使用能分辨康熙部首和普通汉字的字体。若出现方框，可复制到离线查询页核对码位。\n')
verify('预览/手机试用.zip')
verify('预览/精简版.zip')
verify('预览/部首与构字.zip')
for(let f of fs.readdirSync('预览/分类'))if(f.endsWith('.zip'))verify('预览/分类/'+f)
for(let [k,c] of [['hongzhong','🀄'],['shang','⿵'],['you','⿼'],['zuo','⿷'],['qizhi','🇨🇳'],['paobu','🏃'],['xiangqi','🩠']])assert(all.has(k+'\t'+c),k)
assert(!all.has('zuo\t⿼'))
console.log(report.join('\n'),'仅分类码初筛',filtered.size)
fs.writeFileSync('预览/检查结果.tsv',['文件\t输出种数\t映射数',...report].join('\n'))






require('./查询')(all,cats,read)
require('./查询校验')()






