// 比较两个实际压缩包，保留表情选择符和连接符。
const fs=require('fs'),zip=require('./.cache/node_modules/fflate'),git=require('child_process')
const [base='v2.0',target='导入包/PersonalDictionary.zip']=process.argv.slice(2)
function load(source){
 const bytes=fs.existsSync(source)?fs.readFileSync(source):git.execFileSync('git',['show','--end-of-options',source+':导入包/PersonalDictionary.zip'],{maxBuffer:16777216})
 const dict=zip.strFromU8(zip.unzipSync(bytes)['dictionary.txt'])
 const codes=new Map(),chars=new Set()
 for(const line of dict.split(/\r?\n/).slice(2).filter(Boolean)){
  const [k,c]=line.split('\t')
  if(!codes.has(k))codes.set(k,new Set())
  codes.get(k).add(c)
  chars.add(c)
 }
 return {codes,chars}
}
const a=load(base),b=load(target),rows=['变化\t输入码\t字符\t码位\t原候选数\t新候选数']
let conflicts=0,added=0,removed=0
for(const k of [...new Set([...a.codes.keys(),...b.codes.keys()])].sort()){
 const x=a.codes.get(k)||new Set(),y=b.codes.get(k)||new Set()
 if(x.size===1&&y.size>1)conflicts++
 function log(type,c){
  const cp=[...c].map(v=>'U+'+v.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ')
  rows.push([type,k,c,cp,x.size,y.size].join('\t'))
 }
 for(const c of x)if(!y.has(c)){log('移除',c);removed++}
 for(const c of y)if(!x.has(c)){log('新增',c);added++}
}
fs.writeFileSync('预览/词库差异.tsv',rows.join('\n')+'\n')
const count=(a,b)=>[...a.chars].filter(c=>!b.chars.has(c)).length
console.log('新增输出',count(b,a),'移除输出',count(a,b),'新增映射',added,'移除映射',removed,'独占变重码',conflicts)
