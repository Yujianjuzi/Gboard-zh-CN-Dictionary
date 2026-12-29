const fs=require('fs'),[base,next]=process.argv.slice(2)
function load(dir){
 const read=f=>fs.readFileSync(dir+'/'+f+'.txt','utf8').split(/\r?\n/)
 const rows=new Map()
 for(const file of ['Blocks','UnicodeData','emoji-test','BidiBrackets','equiv']){
  const start=rows.size
  let first
  for(const raw of read(file)){
   const line=raw.split('#')[0].trim()
   if(!line)continue
   const [id,...fields]=line.split(';').map(s=>s.trim())
   if(file==='emoji-test'&&fields[0]!=='fully-qualified')continue
   if(!/^[0-9A-F. ]+$/.test(id)||!fields.length)throw Error(file+' 数据异常')
   if(file==='UnicodeData'&&fields[0].endsWith(', First>')){first=parseInt(id,16);continue}
   if(file==='UnicodeData'&&fields[0].endsWith(', Last>')){
    if(first===undefined)throw Error(id)
    for(let i=first;i<=parseInt(id,16);i++)rows.set(file+'\t'+i.toString(16).toUpperCase().padStart(4,'0'),fields.join(';'))
    first=undefined
   }else rows.set(file+'\t'+id,fields.join(';'))
  }
  if(first!==undefined||rows.size===start)throw Error(file+' 数据不完整')
 }
 return rows
}
const a=load(base),b=base===next?a:load(next),report=['变化\t来源\t码位或序列\t原值\t新值']
for(const [k,v] of b)if(a.get(k)!==v)report.push([a.has(k)?'修改':'新增',k,a.get(k)||'',v].join('\t'))
for(const [k,v] of a)if(!b.has(k))report.push(['移除',k,v,''].join('\t'))
const output='统一码差异-'+base.split('-').pop()+'-'+next.split('-').pop()+'.tsv'
fs.writeFileSync(output,report.join('\n')+'\n')
console.log(output,report.length-1,'项变化')
