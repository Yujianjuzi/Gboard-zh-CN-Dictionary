module.exports=function({names,data,groups,named,chr,add,py}){
const fs=require('fs')
for(let a of fs.readFileSync('资料/形状词.txt','utf8').trim().split(/\s+/)){
 const [,k,v]=a.match(/^([A-Z]+)(.+)$/)
 names.set(k,v)
}
for(let i=0;i<=10;i++)names.set(String(i),'零一二三四五六七八九十'[i])
const custom=new Map(fs.readFileSync('资料/专用检索词.txt','utf8').split(/\r?\n/).filter(Boolean).map(l=>l.split(' ')))
for(let g of ['数学符号','计算机制图','音乐符号','技术符号','杂项图形','拉丁扩展字母','装饰符号','几何图形','杂项符号','箭头']){
 for(const [c,ks] of groups.get(g)){
 if([...c].length!==1)continue
  let desc=data.get(c.codePointAt(0))[0]
 if(g==='计算机制图'){
 let m=desc.match(/^OUTLINED LATIN CAPITAL LETTER ([A-Z])$/)
 if(m){let k=m[1].toLowerCase();ks.delete('miaobiancha');ks.delete('mbc');named(g,c,'描边字母');add(g,c,'miaobian'+k,'kongxin'+k);continue}
 let t=desc.match(/^LARGE TYPE PIECE STEM-(\d+)$/)
 if(t){named(g,c,'大字竖干'+[...t[1]].map(n=>'零一二三四五六七八九'[n]).join(''));continue}
 let v=desc.match(/^LARGE TYPE PIECE (.+) OF ([A-Z])([ ]WITH CROSSBAR)?$/)
 if(v){let p={'UPPER HALF VERTEX':'上半顶点','LOWER HALF VERTEX':'下半顶点','CENTRE':'中段','VERTEX':'顶点'}[v[1]]
 if(p){let k=v[2].toLowerCase();add(g,c,'dazi'+k+py(p+(v[3]?'带横杠':'')).join(''));continue}}
 }
 if(custom.has(c)){named(g,c,...custom.get(c).split('、'));continue}
 if(ks.size>2)continue
 let n=data.get(c.codePointAt(0))[0].replace(/^MUSICAL SYMBOL /,'').replace(/^APL FUNCTIONAL SYMBOL /,'').replace(/^LARGE TYPE PIECE /,'大字部件 ').replace(/GO-KART/g,'卡丁车').replace(/N-ARY/g,'多元').replace(/SANS-SERIF/g,'无衬线').replace(/STICK FIGURE/g,'火柴人').replace(/FLYING SAUCER/g,'飞碟').replace(/QUARTER NOTE/g,'四分音符').replace(/(LESS|GREATER) THAN/g,'$1').replace(/EQUAL TO/g,'EQUAL').replace(/DOES NOT/g,'NOT').replace(/ OF /g,' ').replace(/LATIN CAPITAL LETTER /g,'拉丁大写 ').replace(/THREE QUARTERS/g,'四分之三').replace(/ONE (EIGHTH|THIRD|TWELFTH)/g,'$1').replace(/ONE QUARTER/g,'四分之一')
 let words=n.split(/[ -]/).map(w=>names.get(w)||(/^[一-龥]+$/.test(w)?w:''))
 if(words.some(w=>!w))continue
 let s=words.join('').replace(/([上下左右]+)向/g,'向$1').replace(/([上下左右前后]+)朝向/g,'朝$1').replace(/(左|右)(上|下)象限/g,'$1$2象限').replace(/方形括号/g,'方括号').replace(/实心实心/g,'实心').replace(/方形方形/g,'方形').replace(/(上|下)(左|右)/g,'$2$1').replace('逻辑门或','或门').replace('逻辑门和','与门').replace('逻辑门倒置输出','反相输出逻辑门')
 if(s.length>=2)named(g,c,s)
 }
}
}



