module.exports=function({lines,data,groups,chr,named,add,py,digits,labels,extraNames}){
// 按码位区块筛选，组合序列由表情清单处理。
for(let [i,[n]] of data){
 let m=n.match(/^(SEPARATED )?BLOCK (QUADRANT|SEXTANT|OCTANT)-([0-9]+)$/)
 if(!m)continue
 let g=(m[1]?'分离':'')+({QUADRANT:'四',SEXTANT:'六',OCTANT:'八'}[m[2]])+'分块'
 let v=[...m[3]].map(t=>digits[t]).join('')
 named('计算机制图',chr(i),g)
 add('计算机制图',chr(i),py(g+v).join(''))
 extraNames.set(chr(i),new Set([g+v]))
}
const category = new Map(Object.entries({
 'Supplemental Punctuation':'补充标点','Small Form Variants':'小型标点','Miscellaneous Mathematical Symbols-B':'数学符号',
 'Miscellaneous Symbols and Arrows':'杂项图形','Miscellaneous Symbols and Arrows Extended':'杂项图形',
 'Miscellaneous Symbols Supplement':'杂项图形','Geometric Shapes Extended':'几何图形','Ornamental Dingbats':'装饰符号',
 'Mahjong Tiles':'麻将','Playing Cards':'扑克牌','Domino Tiles':'多米诺骨牌','Chess Symbols':'棋类符号',
 'Musical Symbols':'音乐符号','Musical Symbols Supplement':'音乐符号','Alchemical Symbols':'炼金术符号',
 'Symbols for Legacy Computing':'计算机制图','Symbols for Legacy Computing Supplement':'计算机制图',
 'Control Pictures':'控制符图形','Optical Character Recognition':'光学识别符号',
 'Latin Extended Additional':'拉丁扩展字母','Enclosed Alphanumerics':'带圈字符','Letterlike Symbols':'类字母符号'
}))

for(let l of lines('Blocks.txt')){
 let a=l.match(/^(\w+)\.\.(\w+); (.+)/);if(!a)continue
 const block=a[3],g=category.get(block)
 if(!g)continue
 for(let i=parseInt(a[1],16);i<=parseInt(a[2],16);i++){
 let d=data.get(i);if(!d||!/^[LSNP]/.test(d[1]))continue
 let c=chr(i),n=d[0]
 if(i===0x2b1a)continue
 if(block==='Enclosed Alphanumerics'&&i<0x249c)continue
 if(n.includes('ARROW'))named('箭头',c,labels.get(c))
 else named(g,c,labels.get(c))
 if(g==='补充标点'||g==='小型标点')named('标点符号',c)
 }}
const mahjong=['东风','南风','西风','北风','红中','发财','白板']
for(let unit of ['万','条','筒'])for(let i=1;i<=9;i++)mahjong.push(digits[i]+unit)
mahjong.push('梅','兰','竹','菊','春','夏','秋','冬','百搭','牌背')
mahjong.forEach((s,i)=>named('麻将',chr(0x1f000+i),s,'麻将'+s,s.replace('条','索').replace('筒','饼')))
for(let i=0;i<100;i++){
 let j=i%50,dir=i<50?'横':'竖',s=j?digits[Math.floor((j-1)/7)]+digits[(j-1)%7]:'牌背'
 named('多米诺骨牌',chr(0x1f030+i),'骨牌','骨牌'+s,dir+'骨牌'+s)}
for(let [i,s] of [...'帅仕相马车炮兵将士象马车炮卒'].entries()){
 let c=chr(0x1fa60+i),side=i<7?'红':'黑'
 named('中国象棋',c,'象棋',side+s,'象棋'+s)
 if(s==='车')add('中国象棋',c,(i<7?'hong':'hei')+'ju')}
for(let [i,s] of '王 后 车 象 马 兵 王 后 车 象 马 兵'.split(' ').entries())named('国际象棋',chr(0x2654+i),(i<6?'白':'黑')+s)
for(let [i,s] of ['黑桃','红桃','方片','梅花'].entries())for(let [j,v] of '一 二 三 四 五 六 七 八 九 十 杰克 骑士 皇后 国王'.split(' ').entries()){
 let c=chr(0x1f0a1+i*16+j);named('扑克牌',c,s,s+v)
 if(j===0||j>=10)add('扑克牌',c,py(s).join('')+'a23456789tjnqk'[j])}
for(let [i,s] of ['红','黑','白'].entries())named('扑克牌',chr(0x1f0bf+16*i),'小丑',s+'色小丑')
for(let [g,list] of Object.entries({
'音乐符号':'♩四分音符 ♪八分音符 ♫双八分音符 ♬双十六分音符 ♭降号 ♮还原号 ♯升号 𝄞高音谱号 𝄢低音谱号 𝄡中音谱号 𝄐延长记号 𝄆左反复记号 𝄇右反复记号',
'数学符号':'∃存在 ∄不存在 ∀任意 ∇梯度 ∆增量 ∎证毕 ∐余积 ∓负正号 ∔点加号 ∕除法斜线 ∖差集 ∗星号 ∘复合运算 ∙点乘 ∛立方根 ∜四次根 ∟直角 ∠角 ∡有向角 ∢立体角 ∣整除 ∤不整除 ∦不平行 ∧合取 ∨析取 ∬二重积分 ∭三重积分 ∮围道积分 ∯闭合曲面积分 ∰闭合体积分 ∶比号 ∷比例号 ∼相似 ≡恒等于 ≢不恒等于 ≪远小于 ≫远大于 ⊂真子集 ⊃真超集 ⊆子集 ⊇超集 ⊄非真子集 ⊅非真超集 ⊈非子集 ⊉非超集 ⊕直和 ⊗张量积 ⊻异或 ⋅点积 ⋯中省略号 ⋮竖省略号 ⋰右上省略号 ⋱右下省略号 ¬逻辑非 ‰千分号 ‱万分号 ′角分 ″角秒',
'标点符号':'‽问叹号 ⁇双问号 ⁈问叹号 ⁉叹问号 ‼双叹号 •项目符号 ‣三角项目符号 ※参考号 ⁂星花号 †剑号 ‡双剑号 ‖双竖线 〰波浪线',
'货币符号':'$美元 ¥人民币 £英镑 €欧元 ₩韩元 ₿比特币 ₹印度卢比 ₽卢布 ₫越南盾 ₴乌克兰格里夫纳 ₪新谢克尔 ฿泰铢',
'常用图标':'✓对勾 ✓勾号 ✓正确 ✗错误 ⏸暂停 ⏹停止 ▶播放 ⏩快进 ⏪快退 ⏏弹出 ♀女性 ♂男性 ☮和平 ☎电话 ☏电话机 ☀太阳 ☁云 ☃雪人 ☾月亮 ♠黑桃 ♥红桃 ♦方块 ♣梅花',
'成对符号':'⦅⦆双圆括号 ﹙﹚小圆括号 ﹛﹜小花括号 ﹝﹞小六角括号 ︵︶竖排圆括号 ︽︾竖排书名号 ﹁﹂竖排直角引号 ﹃﹄竖排双直角引号 〝〞双撇引号',
'重复符号':'……省略号 ……六点省略号 ——双破折号 ？？？三问号 ……！省略号叹号'
}))for(let item of list.split(' ')){
 let [,c,s]=item.match(/^([^一-鿿]+)(.*)$/u);named(g,c,s)}
for(let [c,ks] of groups.get('拉丁扩展字母')){
 let b=c.normalize('NFD'),a=b[0]
 if(!/^[a-zA-Z]$/.test(a))continue
 let accent=[...b.slice(1)].map(x=>({'̀':'重音','́':'尖音','̂':'扬抑','̃':'波浪','̄':'长音','̆':'短音','̇':'上点','̈':'分音','̉':'上钩','̊':'上圈','̋':'双尖音','̌':'抑扬','̣':'下点','̧':'软音','̨':'反尾','̛':'角','̱':'下横线','̥':'下圈','̰':'下波浪','̭':'下折角'})[x])
 let v=a.toLowerCase(),z=a===v?'小写':'大写'
 add('拉丁扩展字母',c,'lading'+v,py(z).join('')+v)
 if(accent.length&&accent.every(Boolean))add('拉丁扩展字母',c,py(z+accent.join('')).join('')+v)
 if(accent.length&&accent.every(Boolean))extraNames.set(c,new Set([z+accent.join('')+v]))
}
for(let [i,s] of [...'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'].entries()){
 let k='aeiouv'[Math.floor(i/4)]+['yisheng','ersheng','sansheng','sisheng'][i%4]
 named('拼音声调',s,'声调');add('拼音声调',s,k)}
for(let [i,s] of [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].entries()){
 named('带圈字母',chr(0x24b6+i));named('带圈字母',chr(0x24d0+i))
 for(let [start,k] of [[0x24b6,'daxie'],[0x24d0,'xiaoxie'],[0x249c,'kuohao']])add('带圈字符',chr(start+i),(k==='kuohao'?'':'daiquan')+k+s.toLowerCase())}
for(let [i,[n]] of data)if(i>=0x1f800&&i<=0x1f8ff&&n.includes('HARPOON'))named('箭头',chr(i),'鱼叉箭头')
for(let [c,s] of Object.entries({'🏃':'跑步','🏃‍➡️':'向右跑步','🚶':'走路','🚶‍➡️':'向右走路','🧎':'跪下','🧎‍➡️':'向右跪下','🧑‍🦯':'拄盲杖','🧑‍🦯‍➡️':'向右拄盲杖','🧑‍🦼':'电动轮椅','🧑‍🦼‍➡️':'向右电动轮椅','🧑‍🦽':'手动轮椅','🧑‍🦽‍➡️':'向右手动轮椅'}))named('表情符号',c,s,s.startsWith('向右')?'面向右方':'面向左方')
for(let [c,s] of Object.entries({'ə':'中央元音','ʃ':'清龈后擦音','ʒ':'浊龈后擦音','ŋ':'软腭鼻音','θ':'清齿擦音','ð':'浊齿擦音','æ':'次开前不圆唇元音','ɪ':'次闭次前不圆唇元音','ʊ':'次闭次后圆唇元音','ɲ':'硬腭鼻音','ʔ':'声门塞音','ʈ':'清卷舌塞音','ɖ':'浊卷舌塞音','ɳ':'卷舌鼻音','ɕ':'清龈腭擦音','ʑ':'浊龈腭擦音','ʂ':'清卷舌擦音','ʐ':'浊卷舌擦音','ɥ':'圆唇硬腭近音','ɚ':'卷舌中央元音'}))named('国际音标',c,'音标',s)
for(const [i,s] of ['倒转数字二','倒转数字三'].entries())named('数字编号',chr(0x218a+i),s)
for(let [c,ks] of groups.get('箭头')){
 let n=data.get(c.codePointAt(0))[0],dirs={'LEFTWARDS':'向左','RIGHTWARDS':'向右','UPWARDS':'向上','DOWNWARDS':'向下','LEFT RIGHT':'左右','UP DOWN':'上下','NORTH EAST':'右上','NORTH WEST':'左上','SOUTH WEST':'左下','SOUTH EAST':'右下','CLOCKWISE':'顺时针','ANTICLOCKWISE':'逆时针'}
 for(let [p,s] of Object.entries(dirs))if((' '+n+' ').includes(' '+p+' '))named('箭头',c,s+'箭头')
 for(let [p,s] of Object.entries({'DOUBLE ARROW':'双线箭头','DASHED':'虚线箭头','CIRCULAR':'循环箭头','HARPOON':'鱼叉箭头','CURVED':'弯箭头','WAVE':'波浪箭头','TRIANGLE':'三角箭头'}))if(n.includes(p))named('箭头',c,s)}


}



