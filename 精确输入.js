module.exports=({groups,Glossary,py,add,data})=>{
 const exact=new Map()
 function lock(c,...terms){
  const target=[...groups].find(([g,m])=>g!=='旧版保留'&&m.has(c))
  if(!target)throw Error('找不到 '+c)
  for(const term of terms){
   let code=py(term).join('')
   if(exact.has(code)&&exact.get(code)!==c)throw Error('精确码冲突 '+term)
   exact.set(code,c)
   if(!Glossary.has(c))Glossary.set(c,new Set)
   Glossary.get(c).add(term)
   add(target[0],c,code)
  }
 }
 for(let line of require('fs').readFileSync('资料/形近符号.txt','utf8').trim().split(/\r?\n/)){
  const [c,...terms]=line.split(/\s+/)
  lock(c,...terms)
 }
 for(const row of [
  '（）中文圆括号 全角小括号','()半角圆括号 英文小括号','【】黑方头括号','〖〗白方头括号',
  '〔〕实心六角括号','［］全角中括号','[]半角中括号 英文方括号','{}半角花括号','｛｝全角花括号',
  '《》双书名号','〈〉单书名号','“”中文双引号','‘’中文单引号','「」单直角引号 单角引号','『』双直角引号 双角引号',
  '«»双尖引号','‹›单尖引号','⟨⟩数学尖括号','<>半角尖括号'
 ]){
  const pair=row.slice(0,2)
  for(const name of row.slice(2).split(' ')){
   lock(pair,'成对'+name,'一对'+name)
   for(const [i,side] of ['左','右'].entries())lock(pair[i],side+name)
  }
 }
 for(const [c,n] of Object.entries({'⁇':'双问号','⁈':'问叹号','⁉':'叹问号','‼':'双感叹号'}))lock(c,'单字符'+n)
 for(const [wide,thin,name] of [['？','?','问号'],['！','!','感叹号'],['！','!','叹号']]){
  for(const [i,num] of ['两','三'].entries()){
   const n=num+'个'+name
   lock(wide.repeat(i+2),n,'全角'+n,'连续'+n)
   lock(thin.repeat(i+2),'半角'+n,'英文'+n)
  }
 }
 for(const [pair,n] of [['？！','问叹号'],['！？','叹问号'],['？？','双问号'],['！！','双感叹号']]){
  lock(pair,'全角'+n,'连续'+n)
  lock(pair.replace(/？/g,'?').replace(/！/g,'!'),'半角'+n)
 }
 for(const [g,m] of groups)for(const [c,keys] of m)for(const k of [...keys]){
  if(k.includes('shenglve'))add(g,c,k.replace('shenglve','shenglue'))
 }
 for(const [k,c] of [...exact])if(k.includes('shenglve'))exact.set(k.replace('shenglve','shenglue'),c)
 const dirs=['左','上','右','下','左右','上下','左上','右上','右下','左下']
 const base=[...'←↑→↓↔↕↖↗↘↙'],double=[...'⇐⇑⇒⇓⇔⇕⇖⇗⇘⇙']
 const dirTerms=new Map()
 for(let [i,d] of dirs.entries()){
  const s=d+'箭头'
  lock(base[i],s,'向'+s,'普通'+s)
  lock(double[i],d+'双线箭头','双线'+s)
  for(let t of [s,'向'+s]){
   dirTerms.set(t,d)
   const p=py(t)
   add('箭头',base[i],p.map(x=>x[0]).join(''))
  }
  if(i>=6){
   lock(base[i],d+'方箭头')
   exact.set(py(s).map(x=>x[0]).join(''),base[i])
  }
  for(let [c,adj] of [[base[i],'单线'],[double[i],'双线']])lock(c,adj+s)
 }
 const directionNames={'LEFTWARDS':'左','UPWARDS':'上','RIGHTWARDS':'右','DOWNWARDS':'下','LEFT RIGHT':'左右','UP DOWN':'上下','NORTH WEST':'左上','NORTH EAST':'右上','SOUTH EAST':'右下','SOUTH WEST':'左下'}
 for(let c of groups.get('箭头').keys()){
  const desc=data.get(c.codePointAt(0))[0]
  const primary=desc.replace(/^([^ ]+ ){1,4}ABOVE (?=(LEFTWARDS|RIGHTWARDS) ARROW$)/,'').split(/ WITH | FROM | ABOVE | BELOW | OVER | UNDER | ON | OF /)[0]
  const hit=primary.match(/\b(LEFT RIGHT|UP DOWN|NORTH WEST|NORTH EAST|SOUTH WEST|SOUTH EAST|LEFTWARDS|RIGHTWARDS|UPWARDS|DOWNWARDS)\b/)
  if(hit&&/ARROW|HARPOON/.test(desc)){
   const d=directionNames[hit[1]]
   const styles={'TWO HEADED':'双头','DASHED':'虚线','BLACK':'黑色','WHITE':'白色','HEAVY':'粗','LONG':'长','DOTTED STEM':'点线','TRIPLE':'三线','QUADRUPLE':'四线','SQUIGGLE':'曲线','WAVE':'波浪','CIRCLED':'带圈','CURVED':'弯曲','FEATHERED':'羽毛','DOUBLE':'双线'}
   for(const [style,label] of Object.entries(styles)){
    if(!new RegExp('\\b'+style+'\\b').test(primary.replace(/-/g,' ')))continue
    const term=label+d+(/HARPOON/.test(desc)?'鱼叉':'箭头')+'类'
    if(!Glossary.has(c))Glossary.set(c,new Set())
    Glossary.get(c).add(term)
    add('箭头',c,py(term).join(''))
   }
   const category=d+'箭头类'
   if(!Glossary.has(c))Glossary.set(c,new Set())
   Glossary.get(c).add(category)
   add('箭头',c,py(category).join(''),'xiang'+py(category).join(''))
   if(d.includes('上')&&d.length===2&&d!=='上下'||d==='左下'||d==='右下')add('箭头',c,'xiexiangjiantou')
  }
 }
 for(const [c,terms] of Glossary)for(const [term,d] of dirTerms)if(terms.has(term)&&base[dirs.indexOf(d)]!==c){
  terms.delete(term)
  const abbr=py(term).map(x=>x[0]).join('')
  for(let g of ['箭头','表情符号'])groups.get(g).get(c)?.delete(abbr)
 }
 const legacy=groups.get('旧版保留')
 for(let [c,ks] of legacy){
  for(let k of [...ks]){
   if(/^[Ⅰ-Ⅴⅰ-ⅴ①-③⑴-⑶⒈-⒊❶-❸㈠-㈢]$/u.test(c)&&/^(yi|er|san|si|wu|dian|quan|kuo|hei|xiao|han|yuan)$/.test(k))ks.delete(k)
   if('︐︑︒︓︔︕︖︷︸︹︺︿﹀'.includes(c)&&!['sp','shupai'].includes(k))ks.delete(k)
   if('↜↝↰↱↲↴↶↷➸➽'.includes(c)&&['zuo','you'].includes(k))ks.delete(k)
   if('▂▃▄▅▆▇█'.includes(c)&&['jin','tiao'].includes(k))ks.delete(k)
  }
 }
 for(const [c,ks] of Object.entries({'∴':'suo yi','∵':'wei','∈':'shu yu','∉':'bu yu','∑':'qiu he','∥':'ping xing','∝':'zheng bi','∩':'jiao ji','∪':'bing ji','⊂':'bao han','⊃':'bao han','⊆':'bao han','⊇':'bao han','《':'shu ming','》':'shu ming','Ω':'ou mu oumeijia','ω':'oumeijia','▏':'shu kuai','▲':'san','△':'san'})){
  for(let k of ks.split(' '))legacy.get(c)?.delete(k)
 }
 for(const [g,m] of groups)for(const [c,keys] of m){
  for(let k of keys)if(exact.has(k)&&exact.get(k)!==c)keys.delete(k)
 }
 require('fs').writeFileSync('预览/精确码.tsv',['快捷码\t字符\t码位',...[...exact].map(([k,c])=>[k,c,[...c].map(a=>'U+'+a.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ')].join('\t'))].join('\n'))
}

