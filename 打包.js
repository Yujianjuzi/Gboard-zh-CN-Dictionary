const fs=require('fs'),z=require('./.cache/node_modules/fflate'),assert=require('assert').strict
const dir='导入包/', sub=dir+'分类/'
fs.mkdirSync(sub,{recursive:true})
const scheme={
 '康熙部首与构字':'康熙部首 构字描述',
 '补充部首与笔画':'补充部首 汉字笔画',
 '标点与成对符号':'成对符号 重复符号 标点符号 小型标点 竖排标点 补充标点',
 '希腊字母与音标':'希腊字母 希腊符号 科普特字母 国际音标 语音扩展',
 '拼音与拉丁字母':'拼音声调 拼音字母 拉丁扩展字母 修饰字母',
 '上下标与花体字母':'上标 下标 花体字母',
 '箭头':'箭头',
 '货币与单位':'货币符号 计量单位',
 '数学与分数':'数学符号 分数',
 '数字与日期':'带圈数字 数字编号 罗马数字 时间符号 组合汉字符号 算筹数字 带圈字母 带圈字符',
 '卦象':'八卦 六十四卦 太玄经符号 星座',
 '棋牌与音乐':'中国象棋 国际象棋 棋类符号 麻将 多米诺骨牌 扑克牌 音乐符号',
 '表情、星座与旗帜':'表情符号',
 '几何与制表':'几何图形 制表符号 方块元素 杂项图形',
 '计算机制图':'计算机制图',
 '图标与装饰':'常用图标 装饰符号 杂项符号',
 '技术与专业符号':'技术符号 控制符图形 光学识别符号 炼金术符号 类字母符号 化学式',
 '其他全角半角符号':'半角符号 全角符号'
}
const owners=new Map,files=new Map
for(const [name,cats] of Object.entries(scheme)){
 files.set(name,[])
 for(let g of cats.split(' '))owners.set(g,name)
}
const membership=new Map
for(let line of fs.readFileSync('预览/词条.tsv','utf8').trimEnd().split('\n')){
 let [g,c]=line.split('\t')
 if(g==='旧版保留')continue
 assert(owners.has(g),g)
 if(!membership.has(c))membership.set(c,new Set)
 membership.get(c).add(g)
}
const owner=new Map
for(let [c,cats] of membership){
 let choice=cats.has('表情符号')?'表情符号':[...owners.keys()].find(g=>cats.has(g))
 owner.set(c,owners.get(choice))
}
function unpack(buf){
 const obj=z.unzipSync(buf)
 assert.deepEqual(Object.keys(obj),['dictionary.txt'])
 const txt=z.strFromU8(obj['dictionary.txt'])
 assert(txt.endsWith('\t\n'))
 const [a,b,...rows]=txt.slice(0,-1).split('\n')
 assert.equal(a,'# Gboard Dictionary version:2')
 assert.equal(b,'# Gboard Dictionary format:shortcut\tword\tlanguage_tag\tpos_tag')
 assert.equal(rows.length,new Set(rows).size)
 for(const l of rows)assert(/^[a-z]+\t[^\t\r\n]+\tzh-CN\t$/.test(l))
 return {header:[a,b],rows}
}
const main=fs.readFileSync('预览/PersonalDictionary.zip'),{header,rows}=unpack(main)
for(let l of rows){
 let c=l.split('\t')[1]
 assert(owner.has(c),c)
 files.get(owner.get(c)).push(l)
}
const joined=new Set,seen=new Set,report=['文件\t输出种数\t映射数']
for(const [name,part] of files){
 assert(part.length,name)
 let archive=z.zipSync({'dictionary.txt':z.strToU8(header.concat(part).join('\n')+'\n')},{mtime:new Date(2026,0,1)})
 const path=sub+name+'.zip'
 fs.writeFileSync(path,archive)
 const actual=unpack(fs.readFileSync(path)).rows
 assert.deepEqual(actual,part)
 let chars=new Set()
 for(let l of actual){
  let c=l.split('\t')[1]
  assert(!seen.has(c),c)
  chars.add(c);joined.add(l)
 }
 for(const c of chars)seen.add(c)
 report.push([name,chars.size,actual.length].join('\t'))
}
assert.deepEqual(joined,new Set(rows))
assert.equal(seen.size,membership.size)
fs.writeFileSync(dir+'PersonalDictionary.zip',main)
const lite=fs.readFileSync('预览/精简版.zip')
for(const l of unpack(lite).rows)assert(joined.has(l))
fs.writeFileSync(dir+'精简版.zip',lite)
fs.writeFileSync('预览/分包检查.tsv',report.join('\n'))
console.log(report.join('\n'),'\n合并校验通过',seen.size,joined.size)



require('./空格')
