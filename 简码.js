module.exports=({groups,Glossary,py,add,extraNames})=>{
 const table=[]
 function record(map,key,c){
  if(!map.has(key))map.set(key,c)
  else if(map.get(key)!==c)map.set(key,null)
 }
 function generate(names){
 const used=new Map(),best=new Map(),proposals=new Map()
 for(const m of groups.values())for(const [c,ks] of m)for(const k of ks)record(used,k,c)
 for(const [k,c] of used)if(c)best.set(c,Math.min(best.get(c)||Infinity,k.length))
 const choices=[]
 for(const [g,m] of groups)for(const [c,ks] of m){
  if(g==='旧版保留'||!(best.get(c)>6))continue
  for(const n of names.get(c)||[]){
   const p=py(n),full=p.join('')
   if(!ks.has(full)||used.get(full)!==c||p.length<2)continue
   for(const pos of [-1,p.length-1,0,...p.slice(1,-1).map((_,i)=>i+1)]){
    const k=p.map((v,i)=>i===pos?v:v[0]).join('')
    if(!/^[a-z]{4,}$/.test(k)||k.length+2>best.get(c)||used.has(k)||k===full)continue
    record(proposals,k,c)
    choices.push({c,g,n,k,full,pos})
   }
  }
 }
 const done=new Set()
 choices.sort((a,b)=>a.k.length-b.k.length||Number(a.pos!==-1)-Number(b.pos!==-1))
 for(const {c,g,n,k,full,pos} of choices){
  if(done.has(c)||proposals.get(k)!==c)continue
  done.add(c)
  add(g,c,k)
  const mode=pos===-1?'首字母':pos===0?'首字全拼':pos===py(n).length-1?'末字全拼':'第'+(pos+1)+'字全拼'
  table.push([c,n,k,full,mode].join('\t'))
 }
 }
 generate(Glossary)
 for(const [i,c] of [...'𜸡𜸯𜸰𜸱𜸲𜸳𜸴𜹁𜹂'].entries()){
  const term='大字'+('m上半顶点 k中段 m下半顶点 w上半顶点 x中段 y中段 z中段带横杠 v顶点 w下半顶点'.split(' ')[i])
  extraNames.set(c,new Set([term]))
 }
 generate(extraNames)
 // 骨牌的零和六、三和四首字母相同，两个点数均保留全拼。
 const occupied=new Map()
 for(const m of groups.values())for(const [c,ks] of m)for(const k of ks)record(occupied,k,c)
 for(const [c,ks] of groups.get('多米诺骨牌')){
  if([...ks].some(k=>k.length<=10&&occupied.get(k)===c))continue
  for(const n of Glossary.get(c)||[]){
   if(!/^[横竖]骨牌[零一二三四五六]{2}$/.test(n))continue
   const p=py(n),full=p.join(''),k=p.slice(0,3).map(x=>x[0]).join('')+p.slice(3).join('')
   if(occupied.get(full)!==c||occupied.has(k))continue
   add('多米诺骨牌',c,k)
   occupied.set(k,c)
   table.push([c,n,k,full,'点数全拼'].join('\t'))
  }
 }
 for(const [c,terms] of extraNames){
  if(!Glossary.has(c))Glossary.set(c,new Set())
  for(const n of terms)Glossary.get(c).add(n)
 }
 const shortNames=new Map()
 function offer(c,n){
  if(!shortNames.has(c))shortNames.set(c,new Set())
  shortNames.get(c).add(n)
 }
 for(const [c,terms] of Glossary)for(const n of terms){
  let t=n.replace(/^无衬线粗体斜体/,'无衬粗斜').replace(/^无衬线粗体/,'无衬粗')
   .replace(/^(上左|上右|下左|下右)方块斜/,'$1斜').replace(/中心至/,'中至').replace(/至下中心$/,'至下中').replace(/至上中心$/,'至上中')
   .replace(/十六分之一方块$/,'十六分块').replace(/四分之三(.)四分之一方块$/,'三份$1一份块')
   .replace(/^装饰(反白)?带圈无衬线数字/,'无衬$1圈').replace(/^牙科符号细/,'牙科').replace(/和横带/,'横带')
   .replace(/空心方形内含实心/,'方框内黑').replace(/空心菱形内含实心/,'菱框内黑')
   .replace(/三分之一空心向右食指/,'三分之一右指')
  if(t!==n)offer(c,t)
 }
 for(const [cs,terms] of [
  ['⼮⾇⾹⾿⿉⿋⿌⿎⿏','三拐部 舛字部 香字部 鬯字部 黍字部 黹字部 黽字部 鼓字部 鼠字部'],
  ['⿸⿹','左上包围符 右上包围符'],
  ['▣▦▧▨▩◈◉◕◙','方中方块 方格填充 反斜线方块 正斜线方块 交叉斜线方块 菱中菱形 圆中黑点 缺左上圆 黑方白圈'],
  ['🟺🟻🟼','下半平分方框 上半平分方框 十字平分方框'],
  ['❏❐❛❝❟❠','右下影方框 右上影方框 粗左单引号 粗左双引号 粗低单引号 粗低双引号'],
  ['𜱫𜱬𜱭𜱮','左缺口黑圆 上缺口黑圆 右缺口黑圆 下缺口黑圆'],
  ['🭨🭩🭪🭫','下缺三角块 上缺三角块 右缺三角块 左缺三角块'],
  ['𜻟𜻴𜻵','四重根号 莱布尼茨约分一 莱布尼茨约分二'],
  ['🀱🁣','横牌双零 竖牌双零'],
  ['💹🇬🇸','日元上涨 南乔治亚旗']
 ])terms.split(' ').forEach((n,i)=>offer([...cs][i],n))
 const planned=new Map()
 for(const [c,ns] of shortNames)for(const n of ns)record(planned,py(n).join(''),c)
 for(const [g,m] of groups)for(const [c,ks] of m){
  if(!shortNames.has(c)||g==='旧版保留'||[...ks].some(k=>k.length<=10&&occupied.get(k)===c))continue
  for(const n of shortNames.get(c)){
   const full=py(n).join('')
   if(occupied.has(full)||planned.get(full)!==c)continue
   add(g,c,full)
   occupied.set(full,c)
   if(!Glossary.has(c))Glossary.set(c,new Set())
   Glossary.get(c).add(n)
  }
 }
 generate(shortNames)
 require('./短名称')({groups,Glossary,py,add,table})
 require('fs').writeFileSync('预览/简码.tsv',['符号\t名称\t简码\t全拼\t输入方式',...table].join('\n'))
}
