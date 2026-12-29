module.exports=({groups,add,named,chr,py,num,data,Glossary})=>{
const fs=require('fs')
function alias(c,...terms){
 const g=[...groups.keys()].find(g=>g!=='旧版保留'&&groups.get(g).has(c))
 if(!g)throw Error('没有对应字符 '+c)
 if(!Glossary.has(c))Glossary.set(c,new Set)
 for(const s of terms){
  Glossary.get(c).add(s)
  const p=py(s)
  add(g,c,p.join(''),p.length>1?p.map(x=>x[0]).join(''):'')
 }
}
for(const l of fs.readFileSync('资料/常用别名.txt','utf8').trim().split(/\r?\n/)){
 const terms=l.trim().split(/\s+/)
 const symbols=terms.pop().match(/[\u{1f1e6}-\u{1f1ff}]{2}|.\ufe0f?(?:\u200d.\ufe0f?)*/gu)
 for(const c of symbols)alias(c,...terms)
}
require('./图符')({named,groups,chr,add,py,data})
for(const [base,count,g,prefix] of [
 [0xff10,10,'全角符号','全角数字'],[0x1f101,10,'数字编号','逗号数字'],
 [0x3021,9,'数字编号','苏州码子'],[0x3248,8,'数字编号','黑框圈数']
]){
 for(let j=0;j<count;j++){
  let value=num(base===0x3021?j+1:base===0x3248?(j+1)*10:j)
  let c=chr(base+j)
  named(g,c,prefix,prefix+value)
  if(base===0xff10)alias(c,'全角'+value)
  if(base===0x3021)alias(c,'花码','苏州码','杭州数字','花码'+value)
 }}
for(let i=1;i<=3;i++)named('数字编号',chr(0x3037+i),'苏州码子','杭州数字','花码','苏州码','苏州码子'+num(i*10),'花码'+num(i*10))
for(const [g,line] of Object.entries({
 '标点符号':'〒邮政标记 〓缺字符号 〶带圈邮政标记 〷电报换行分隔符 〼升记号 〽段落交替符',
 '数字编号':'🄀带点零 🄋无衬线圈零 🄌无衬线黑圈零 🄍斜线圈零',
 '箭头':'￩半角左箭头 ￪半角上箭头 ￫半角右箭头 ￬半角下箭头 🄎带圈逆时针箭头',
 '货币符号':'￠全角美分 ￡全角英镑 ￦全角韩元',
 '全角符号':'￢全角逻辑非 ￣全角长音符 ￤全角断竖线',
 '半角符号':'￨半角竖线 ￭半角黑方块 ￮半角空心圆',
 '组合汉字符号':'㉄带圈问 ㉅带圈幼 ㉆带圈文 ㉇带圈琴 🉠团福 🉡团禄 🉢团寿 🉣团喜 🉤团双喜 🉥团财',
 '常用图标':'🄏非商业性使用 🄯著佐权 🅭知识共享 🅮放弃版权 🅯署名 🆊禁止停车 🆏黑框洗手间 🅏方框洗手间 🆧高动态范围 🆨高解析度 🆩无损 🆫超高清 🆬视频点播',
 '重复符号':'!!半角双感叹号 ??半角双问号 !!!半角三感叹号 ???半角三问号 ?!半角问叹号 !?半角叹问号 ~~双波浪线 ～～全角双波浪线 ……？省略号问号 ……？！省略号问叹号 ——！破折号叹号 ***三星号 ···三中点 ……省略 ——破折 ——破折号 --双连字符 ---三连字符 ……！省略号感叹号 ！！！三叹号 ……？省略问号 ……！省略叹号',
 '成对符号':'「…」直角引号三点 「……」直角引号省略号 “……”引号省略号 （……）括号省略号 【……】方头括号省略号 《……》书名号省略号 《〈〉》双层书名号 “‘’”双层引号 「『』」双层直角引号'
})){
 for(const s of line.split(' ')){
  let [c,n]=s.split(/(?<=[^一-龥])(?=[一-龥])/u)

  named(g,c,n)
 }}
for(let [i,n] of ['福','禄','寿','喜','双喜','财'].entries())
 alias(chr(0x1f260+i),'吉祥符号','吉祥图案','福禄寿喜财',n,'圆形'+n)
for(let [i,n] of [...'本三二安点打盗胜败'].entries())named('组合汉字符号',chr(0x1f240+i),'六角括号'+n)
for(let [base,g,label,code] of [
 [0xff21,'全角符号','全角大写','quanjiaodaxie'],[0xff41,'全角符号','全角小写','quanjiaoxiaoxie'],
 [0x1f110,'带圈字符','括号大写','kuohaodaxie'],[0x1f130,'带圈字符','方框大写','fangkuang'],
 [0x1f150,'带圈字符','黑圈大写','heiquan'],[0x1f170,'带圈字符','黑框大写','heikuang']
]){
 for(let i=0;i<26;i++){
 const c=chr(base+i),k=String.fromCharCode(97+i)
 if(!data.has(base+i))throw Error(c)
 named(g,c,label+'字母')
 add(g,c,code+k,code)
 if(base===0xff21||base===0xff41)add(g,c,'quanjiao'+k,'quanjiaozimu')
 if(base===0x1f110)add(g,c,'kuohao'+k,'kuohaozimu')
 }
}
for(const [names,cs] of [
 ['心形、桃心','♥♡💓💗💖💕'],['分隔线、分界线','──────── ════════ ········'.split(' ')],
 ['省略、省略点',['……','…','...']],['破折、长横线',['——','—']],['书名、书名号对',['《》','〈〉']],
 ['引号、成对引号',['“”','‘’','「」','『』']],['括号、成对括号',['（）','()','[]','【】','{}']],
 ['方括号',['【】','[]','［］']],['花括号',['{}','｛｝']],['双引号',['“”','""']],['单引号',["''",'‘’']],
 ['空心三角形、三角形','△▽◁▷'],['实心三角形、三角形','▲▼◀▶'],['倒三角、倒三角形','▽▼'],
 ['圆圈、圆形','○●◎◉'],['空心圆、圈','○◯'],['方块、方形','□■▢'],['菱形','◇◆'],['五角星、五角星形','★☆'],
 ['百分比、百分号','%％'],['千分、千分比','‰'],['万分、万分比','‱'],['正负、加减号','±'],['摄氏、温度','℃'],['华氏、温度','℉'],
 ['勾、正确符号','✓✔'],['叉、错误符号','✗✘✖'],['不等、不等号','≠'],['约等、近似等于','≈'],['无穷、无限大','∞'],
 ['右箭、向右','→⇒➜'],['左箭、向左','←⇐'],['上箭、向上','↑⇑'],['下箭、向下','↓⇓'],['双向、双向箭头','↔↕⇔⇕'],
 ['进度、进度条','▁▂▃▄▅▆▇█'],['八卦符号、卦象','☰☱☲☳☴☵☶☷'],
 ['版权符号、版权标记','©®℗™'],['邮编、邮政编码','〒'],
 ['四则运算','+−×÷'],['根号、开方','√∛∜'],['积分、积分号','∫∬∭∮∯∰'],
 ['常用标点','，。！？；：、'],['方向箭头','←→↑↓↖↗↘↙']
]){
 for(const c of cs)alias(c,...names.split('、'))
}
for(const g of ['上标','下标'])for(const c of groups.get(g).keys())alias(c,'角标')
for(const [g,s] of [['花体字母','花体字'],['带圈数字','圈数'],['带圈数字','圈号'],['星座','黄道十二宫'],['成对符号','配对符号']])
 for(let c of groups.get(g).keys())add(g,c,py(s).join(''))
require('./常用叫法')({alias,groups,named,add})
}
