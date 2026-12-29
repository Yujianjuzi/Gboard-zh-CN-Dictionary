module.exports=({groups,named,add,num,chr,py,data,Glossary})=>{
function entries(g,text){
 for(const item of text.split(/\s+/).filter(Boolean)){
 const [c,...tail]=[...item]
 named(g,c,...tail.join('').split('、'))
 }}
entries('数学符号','+加号、正号 -减号、连字符 =等号、等于 ±正负号 ×乘号、乘以 ÷除号、除以 %百分号 ＋全角加号 －全角减号 ＝全角等号 ＜全角小于号 ＞全角大于号 ％全角百分号 ≤小于或等于 ≥大于或等于 ≮不小于 ≯不大于 ∂偏导、偏导符号 ∏连乘积 ∇倒三角算子 ∑求和、求和号 √平方根 ∴所以 ∵因为 ∞无穷 ∨逻辑或 ∧逻辑与 ∠角度 ∩交集 ∪并集 ∈属于 ∉不属于 ∅空集 ⊆包含于 ⊇包含 ⊂真包含于 ⊃真包含 ⊥垂直 ∥平行 ㏑自然对数 ㏒对数')
entries('标点符号','§章节号 ¶段落号 々叠字符、重复号 〆结束符 〻竖排叠字符 …单省略号 —单破折号 ！叹号 、顿号 ～浪纹号 ¡倒感叹号 ¿倒问号 ·中点、间隔号 ¦断竖线 ¨分音符 ¯长音符 ´尖音符 ¸软音符')
entries('常用图标','©版权、版权符号 ®注册商标、注册 ™商标 ℗录音版权 ☑已勾选 ☐未勾选 ☒打叉框 ✓对号、对勾 ✔打勾、对号 ✗叉号 ✘打叉 ♥爱心、红心 ★实心五角星 ☆空心五角星 ⌘命令键 ⌥选项键 ⇧上档键 ⇪大写锁定键 ⌫退格键 ⌦删除键 ⎋退出键 ⏎回车键')
entries('货币符号','¢美分 ¤通用货币符号 ￥全角人民币 ＄全角美元')
entries('计量单位','°度、度数、角度 °度号 ℃摄氏度 ℉华氏度 ′角分 ″角秒 µ微、微符号 Ω欧姆 K开尔文 Å埃、埃米 ‰千分号 ‱万分号')
entries('时间符号','㏂上午 ㏘下午')
entries('数字编号','〇零、中文零')
const units=[
'皮安 纳安 微安 毫安 千安 千字节 兆字节 吉字节 卡路里 千卡 皮法 纳法 微法 微克 毫克 千克',
'赫兹 千赫兹 兆赫兹 吉赫兹 太赫兹 微升 毫升 分升 千升 飞米 纳米 微米 毫米 厘米 千米 平方毫米',
'平方厘米 平方米 平方千米 立方毫米 立方厘米 立方米 立方千米 米每秒 米每二次方秒 帕斯卡 千帕 兆帕 吉帕 弧度 弧度每秒 弧度每二次方秒',
'皮秒 纳秒 微秒 毫秒 皮伏 纳伏 微伏 毫伏 千伏 兆伏 皮瓦 纳瓦 微瓦 毫瓦 千瓦 兆瓦',
'千欧 兆欧 - 贝可勒尔 立方厘米 坎德拉 库仑每千克 - 分贝 戈瑞 公顷 马力 英寸 - 大写千米 节',
'流明 - - 勒克斯 毫巴 密耳 摩尔 酸碱度 - 百万分率 - 球面度 希沃特 韦伯 伏特每米 安培每米']
units.forEach((l,i)=>{
 let names=l.split(' ')
 if(names.length!==16)throw Error(l)
 names.forEach((n,j)=>{if(n!=='-')named('计量单位',chr(0x3380+16*i+j),n)})
})
entries('计量单位','㎏公斤 ㎞公里 ㎡平米 ㎥立方米、立方 ㎢平方公里 ㎖毫升 ㎨米每秒平方 ㎝公分')
for(let [start,count,first,g,suffix] of [[0x32c0,12,1,'月份','月'],[0x33e0,31,1,'日期','日'],[0x3358,25,0,'整点','点']]){
 for(let j=0;j<count;j++){
 const c=chr(start+j),s=num(first+j)+suffix
 named('时间符号',c,g,s,g+s)
 if(g==='整点')named('时间符号',c,num(first+j)+'点钟')
 }}
for(let [i,len,pre] of [[0x3220,36,'括号'],[0x3280,49,'带圈']]){
 for(let j=0;j<len;j++){
 let c=chr(i+j),s=c.normalize('NFKC').replace(/[()]/g,'').replace(/[財労監資協適優項]/g,a=>'财劳监资协适优项'['財労監資協適優項'.indexOf(a)])
 named('组合汉字符号',c,pre+'汉字',pre+s,pre+'汉字'+s)
 if(j<10)named('数字编号',c,pre+'中文数字',pre+'中文'+s)
 }}
const legacy=groups.get('旧版保留')
for(let [c,k] of Object.entries({'Å':'aiai aa ai changdu','†':'zhengwen zw zheng','‡':'zhengwen zw zheng','₪':'xiekear xke kear','₴':'wukelangelifu wklglf gelifu','☯':'bagua bg ba','⿼':'zuo','æ':'meihua','ŋ':'bi','ʃ':'qu','ʊ':'wu','ʒ':'ri','ð':'yao','θ':'yao'})){
 for(let x of k.split(' '))legacy.get(c)?.delete(x)
}
entries('希腊字母','γ伽马 Γ大写伽马')
for(let c of 'γΓ')add('希腊字母',c,'gama',c==='γ'?'xiaoxiegama':'daxiegama')
add('下标','ᵧ','xiabiaogama')
for(let [c,s] of groups.get('表情符号')){
 if(s.has('guoqi'))for(let k of [...s]){
 if(k.startsWith('qi')&&s.has(k.slice(2))&&k.length>3)add('表情符号',c,k.slice(2)+'guoqi',k.slice(2)+'qi')
 }}
const tones=['yi','er','san','si'],toneNames=['yinping','yangping','shangsheng','qusheng']
for(let [base,set] of Object.entries({a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',v:'ǖǘǚǜ',n:'n̄ńňǹ',m:'m̄ḿm̌m̀'})){
 let forms=[...set.normalize('NFD').matchAll(/[^\u0300-\u036f][\u0300-\u036f]+/gu)].map(m=>m[0].normalize('NFC'))
 if(forms.length!==4)throw Error(base)
 for(let [i,c] of forms.entries()){
  let t=tones[i]+'sheng'
  for(let upper of [false,true]){
   let v=upper?c.toUpperCase().normalize('NFC'):c,k=upper?'daxie':'xiaoxie'
   named('拼音声调',v)
   add('拼音声调',v,'shengdiao','pinyin',k+base+t,k+base+toneNames[i])
   if(!upper)add('拼音声调',v,base+t,base+toneNames[i],base+['ys','es','ss','ss'][i],t+base)
  }
 }
}
for(let [c,k] of [['ü','v'],['ê','e']]){
 for(let v of [c,c.toUpperCase()]){
 named('拼音字母',v,c==='ü'?'两点乌':'带帽鹅')
 add('拼音字母',v,'pinyin',(v===c?'xiaoxie':'daxie')+k+(c==='ê'?'daimao':''))
 }}
require('./日常')({groups,add,named,chr,py,num,data,Glossary})
const aliases={'标点符号':'标点','数学符号':'数学','表情符号':'表情','音乐符号':'音乐','花体字母':'花体','货币符号':'货币','计量单位':'单位','成对符号':'成对','常用图标':'图标','罗马数字':'罗马','国际音标':'音标','几何图形':'几何','汉字笔画':'笔画','时间符号':'时间','拉丁扩展字母':'拉丁扩展','重复符号':'重复'}
for(let [g,s] of Object.entries(aliases))for(let c of groups.get(g).keys())add(g,c,py(s).join(''))
for(let [g,cs] of Object.entries({'键盘按键':'⌘⌥⇧⇪⌫⌦⎋⏎','基础运算':'+−×÷=±','比较符号':'<>≤≥≈≠≡≮≯','集合符号':'∈∉∩∪⊆⊇⊂⊃∅','基础箭头':'←↑→↓↔↕↖↗↘↙','循环箭头':'↺↻⟳⟲','双线箭头':'⇐⇑⇒⇓⇔⇕','音符':'♩♪♫♬𝅝𝅗𝅥𝅘𝅥𝅘𝅥𝅮𝅘𝅥𝅯𝅘𝅥𝅰𝅘𝅥𝅱𝅘𝅥𝅲'})){
 for(let c of cs)add('键盘按键'===g?'常用图标':g.endsWith('箭头')?'箭头':g==='音符'?'音乐符号':'数学符号',c,py(g).join(''),py(g).map(x=>x[0]).join(''))
}
}


