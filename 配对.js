module.exports=({lines,chr,named,groups,add})=>{
let names=new Map()
for(let item of '༺藏文引括号 ༼藏文数括号 ᚛欧甘羽标 ⁽上标括号 ₍下标括号 〈指向角括号 ❨装饰圆括号 ❪扁圆装饰括号 ❬装饰尖括号 ❮粗尖引号 ❰粗尖括号 ❲细六角括号 ❴装饰花括号 ⟅曲袋分隔符 ⟪双尖括号 ⟬空心六角括号 ⟮扁圆括号 ⦃空心花括号 ⦇映像括号 ⦉绑定括号 ⦋带下划线方括号 ⦍上角带钩方括号 ⦏下角带钩方括号 ⦑带点尖括号 ⦓弧形小于括号 ⦕双弧形大于括号 ⦗黑六角括号 ⧘波形围栏 ⧚双波形围栏 ⧼弯尖括号 ⸢上半方括号 ⸤下半方括号 ⸦侧向弯括号 ⸨双圆括号 ⹕单划方括号 ⹗双划方括号 ⹙上半圆括号 ⹛下半圆括号 ⹢中圈圆括号 ⸂替换括号 ⸄点状替换括号 ⸉转置括号 ⸌上标省略括号 ⸜低位释义括号 ⸠羽形竖线'.split(' '))names.set(item[0],item.slice(1))
const pairs=lines('BidiBrackets.txt').filter(l=>l.includes('; o #')).map(l=>l.split('; ').slice(0,2).map(h=>chr(parseInt(h,16))))
for(let a of '⸂⸄⸉⸌⸜⸠')pairs.push([a,chr(a.codePointAt(0)+1)])
for(let [a,b] of pairs){
 let s=names.get(a)
 if(s){
 named('成对符号',a+b,s)
 named('标点符号',a,'左'+s)
 named('标点符号',b,'右'+s)
 }
 if(!groups.get('成对符号').has(a+b))throw Error('漏收 '+a+b)
}
for(let item of '⸀直角替换标记 ⸁点状直角替换标记 ⸆上标插入记号 ⸇带点上标插入记号 ⸈带点转置记号 ⸋上标方块 ⸎编校卷尾符 ⸏分段横线 ⸐分叉段落线 ⸑反向分叉段落线 ⸒古希腊分隔号 ⸓点状校勘号 ⸔向下锚形符 ⸕向上锚形符 ⸘倒问叹号 ⸙棕榈枝 ⸚带分音符连字符 ⸪上二下一点 ⸫上一下二点 ⸰环形点 ⸱分词中点 ⸲倒逗号 ⸳高点 ⸴高逗号 ⸵倒分号 ⸶左护手剑号 ⸷右护手剑号 ⸸倒剑号 ⸹上半节号 ⸺二字宽破折号 ⸻三字宽破折号 ⸼速记句号 ⸾波浪竖线 ⸿章节号 ⹂低位反双引号 ⹃左翘横线 ⹄双悬停号 ⹅倒低位卡维卡 ⹆上下卡维卡 ⹇低位卡维卡 ⹈带点低位卡维卡 ⹉叠逗号 ⹌中世纪逗号 ⹍分段号 ⹎高位点号 ⹏康沃尔诗行分隔号 ⹐带右横十字 ⹑带左横十字 ⹒大写泰罗连词符 ⹓中世纪叹号 ⹔中世纪问号 ⹠波浪感叹号 ⹡倒波浪感叹号'.split(' '))named('补充标点',item[0],item.slice(1))
for(let item of 'ℇ欧拉常数 ℈斯克鲁普 ℎ普朗克常数 ℔磅符号 ℠服务商标 ℥盎司 Ω欧姆 K开尔文 Å埃 ℻传真 ⅊地界线 ⅋倒与号 ⅌每单位号 ⅍股份公司 ⅏撒玛利亚来源标记'.split(' '))named('类字母符号',item[0],item.slice(1))
for(let item of 'ℌgetidaxieh ℑgetidaxiei ℘huatidaxiep ℜgetidaxier ℨgetidaxiez ℭgetidaxiec ℺xuanzhuandaxieq ⅁daozhidaxieg ⅂daozhidaxiel ⅃fanxiangdaxiel ⅄daozhidaxiey ⅎdaozhixiaoxief'.split(' '))add('类字母符号',item[0],item.slice(1))
}
