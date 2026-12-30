// 用最终导入包建立双向索引，离线查询不依赖网络。
module.exports=function(all,cats,read){
const fs=require('fs'),index=new Map()
for(const row of all){
 const [k,c]=row.split('\t')
 if(!index.has(c))index.set(c,[])
 index.get(c).push(k)
}
const best=new Map(read('预览/独占码速查.tsv').slice(1).filter(Boolean).map(line=>line.split('\t')))
const payload=read('预览/名称对照.tsv').slice(1).filter(Boolean).map(line=>{
 const [c,cp,n]=line.split('\t')
 if(!index.get(c)?.includes(best.get(c)))throw Error('缺少独占码 '+c)
 return [c,cp,n,index.get(c),cats.get(c),best.get(c)]
})
const json=JSON.stringify(payload).replace(/</g,'\\u003c')
const page=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>中文符号词库 · 离线查询</title>
<style>
body{background:#f5f6f3;color:#193b35;font:16px/1.65 system-ui;margin:0 auto;max-width:960px;padding:20px}
h1{font-size:26px;margin-bottom:4px}p{margin:4px 0 14px}header{position:sticky;top:0;background:#f5f6f3;padding:10px 0}
input,select,button{font:inherit;border:1px solid #abc2b9;border-radius:10px;padding:9px;background:white;color:inherit;max-width:100%;box-sizing:border-box}
input{flex:1;min-width:0}nav{display:flex;gap:8px;flex-wrap:wrap}button{cursor:pointer}small{display:block;color:#52665f;margin-top:8px}
article{background:white;padding:14px;margin:8px 0;border-radius:12px;display:grid;grid-template-columns:minmax(72px,20%) 1fr;gap:12px;overflow-wrap:anywhere}
b{font-size:30px;align-self:center;text-align:center}button:hover{background:#e7f2ed}main{user-select:text}
strong{display:block;color:#12654a;margin-bottom:4px}details{font-size:14px}summary{cursor:pointer}summary:hover{text-decoration:underline}
@media(max-width:540px){nav>*{width:100%}input{flex-basis:100%}body{padding:12px}}
</style><h1>中文符号词库</h1><p>输入符号、中文名称、拼音或码位。每项优先显示综合包内最短的独占码，展开可查看其他输入方式。</p>
<header><nav><input id="q" type="search" placeholder="试试 ⿼、康熙部首、jt 或 U+2F00" aria-label="搜索"><select id="g" aria-label="分类"><option value="">全部分类</option></select></nav><small id="count" aria-live="polite"></small></header>
<main></main><button hidden>显示更多</button>
<script>
const rows=${json}, q=document.querySelector('#q'),g=document.querySelector('#g'),more=document.querySelector('button'),list=document.querySelector('main')
for(const name of new Set(rows.flatMap(r=>r[4])))g.add(new Option(name,name))
let matches=[],pos=0
function show(){
 for(const [c,cp,n,keys,groups,short] of matches.slice(pos,pos+80)){
 const a=document.createElement('article'),b=document.createElement('b'),d=document.createElement('div'),s=document.createElement('small')
 b.textContent=c
 const title=document.createElement('strong'),other=document.createElement('details'),label=document.createElement('summary')
 title.textContent='独占码 '+short
 const rest=keys.filter(k=>k!==short)
 label.textContent='其他输入方式（'+rest.length+'）'
 other.append(label,rest.join(' · '))
 s.textContent=[n,groups.join('、'),cp].filter(Boolean).join('　')
 d.append(title,s)
 if(rest.length)d.append(other)
 a.append(b,d);list.append(a)
 }
 pos+=80;more.hidden=pos>=matches.length
}
function search(){
 const raw=q.value.trim(),t=raw.toLowerCase()
 const key=t.normalize('NFD').replace(/u\\u0308/g,'v').replace(/[\\u0300\\u0301\\u0304\\u030c\\s']/g,'')
 const fraction=/^[0-9]+ *[⁄/] *[0-9]+$/.test(t)?t.replace(/ /g,'').replace('/','⁄'):''
 const ascii=raw.replace(/\\s+/g,'').replace(/^[xX*](?=10\\^)/,'×').replace(/\\^/g,'').replace(/−/g,'-')
 const exact=[],others=[]
 for(const row of rows){
  const [c,cp,n,k,gs]=row
  if(g.value&&!gs.includes(g.value))continue
  const formula=gs.includes('化学式')||/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]/.test(c)
  if(t&&(c===raw||cp.toLowerCase()===t||n.split('、').includes(raw)||(fraction&&c.normalize('NFKC')===fraction)||(formula&&ascii===c.normalize('NFKC').replace(/−/g,'-'))))exact.push(row)
  else if(!t||k.includes(key)||cp.toLowerCase().split(' ').includes(t)||n.includes(raw)||gs.some(s=>s.includes(raw)))others.push(row)
 }
 matches=exact.concat(others)
 list.replaceChildren();pos=0;document.querySelector('#count').textContent=matches.length+' 种输出 · 共 '+rows.length+' 种';show()
}
more.onclick=show;q.oninput=search;g.onchange=search;search()
</script></html>`
fs.writeFileSync('预览/离线查询.html',page)
}
