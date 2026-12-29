// 仅收录具有宽度的间隔符，单独构建，避免不可见输出混入主词库。
const fs=require('fs'),assert=require('assert').strict,z=require('./.cache/node_modules/fflate')
const py=s=>require('./.cache/node_modules/pinyin-pro').pinyin(s,{toneType:'none',separator:''})
const items=[
 [0x3000,'全角空格','中文空格','汉字空格'],
 [0xa0,'不换行空格','不间断空格','硬空格'],
 [0x2002,'半方空格','半宽空格'],
 [0x2003,'全方空格','全身空格'],
 [0x2004,'三分之一空格','三分空格'],
 [0x2005,'四分之一空格','四分空格'],
 [0x2006,'六分之一空格','六分空格'],
 [0x2007,'数字空格','数字等宽空格'],
 [0x2008,'标点空格'],
 [0x2009,'窄空格','细空格'],
 [0x200a,'发丝空格','极窄空格'],
 [0x202f,'窄不换行空格','窄不间断空格'],
 [0x205f,'中等数学空格','数学空格']
]
const file='导入包/可选空格.zip'
let lines=fs.readFileSync('资料/构字原始词条.txt','utf8').split(/\r?\n/).slice(0,2)
const expected=new Set()
for(let [n,...words] of items){
 let c=String.fromCodePoint(n)
 assert(/^\p{Zs}$/u.test(c))
 for(let k of ['teshukongge','kongge',...words.map(py)]){
  assert(/^[a-z]+$/.test(k))
  expected.add(k+'\t'+c+'\tzh-CN\t')
 }}
const bytes=z.strToU8([...lines,...expected,''].join('\n'))
fs.writeFileSync(file,z.zipSync({'dictionary.txt':bytes},{mtime:new Date(2026,0,1)}))
const archive=z.unzipSync(fs.readFileSync(file))
assert.deepEqual(Object.keys(archive),['dictionary.txt'])
assert.deepEqual(archive['dictionary.txt'],bytes)
fs.writeFileSync('预览/空格对照.tsv',['码位\t中文名称\t快捷码',...items.map(([i,...s])=>['U+'+i.toString(16).toUpperCase().padStart(4,'0'),s.join('、'),s.map(py).join('、')].join('\t'))].join('\n'))
console.log('独立空格包',items.length,expected.size)
