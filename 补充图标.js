module.exports=({groups,Glossary,add,py,data})=>{
 const used=new Set(),seen=new Set(),records=[]
 const aliases={
  '🗕':'最小化窗口 缩到任务栏 缩小窗口','🗖':'最大化窗口 放大窗口','🗗':'层叠窗口 重叠窗口','🗙':'关闭窗口 窗口关闭',
  '🗚':'放大字体 字号加大 字体变大','🗛':'缩小字体 字号减小 字体变小','🖦':'键鼠 键鼠套装','🖧':'局域网 电脑联网',
  '🖩':'小计算器 口袋计算器','🖴':'机械硬盘 电脑硬盘','🖵':'显示屏 电脑屏幕','🖽':'照片拼贴','🖾':'图片加载失败 图片失效',
  '🗋':'新建文档 空文档','🗀':'关闭的文件夹','🗁':'展开文件夹','🗍':'多张空白页','🗠':'股市图表 股票走势',
  '🕻':'左听筒','🕽':'右听筒','🖁':'翻盖电话','🖄':'快件信封','🕭':'铃铛响','🖎':'左手写字图标',
  '🛇':'禁止标记','🛈':'圆圈信息 信息提示图标','🛲':'内燃机车','🛱':'正面消防车','🕏':'蛇杯 药房标志',
  '🗩':'右对话气泡','🗪':'聊天气泡 双气泡','🗫':'三个气泡','🗬':'左想法气泡','🗭':'右想法气泡'
 }
 for(const m of groups.values())for(const [c,ks] of m){
  seen.add(c)
  for(const k of ks)used.add(k)
 }
 const rows=require('fs').readFileSync('资料/补充图标.txt','utf8').trim().split(/\r?\n/)
 for(const row of rows){
  const [group,...items]=row.split(/\s+/)
  const category=py(group).join('')
  if(used.has(category))throw Error(group)
  used.add(category)
  for(const item of items){
   const [c,...rest]=[...item],name=rest.join('')
   if(!data.has(c.codePointAt(0))||seen.has(c)||!name)throw Error(item)
   seen.add(c)
   const parts=py(name),full=parts.join('')
   if(used.has(full))throw Error('名称冲突 '+item)
   used.add(full)
   records.push({c,group,category,name,parts,full})
  }
 }
 for(const {c,group,category,name,parts,full} of records){
  const codes=[-1,0,parts.length-1,...parts.keys()].map(i=>parts.map((p,j)=>i===j?p:p[0]).join(''))
  const k=codes.find(k=>k.length>=4&&k.length<=10&&!used.has(k))
  if(!k&&full.length>10)throw Error('缺少简码 '+name)
  if(k)used.add(k)
  add('常用图标',c,'changyongtubiao','cytb','tubiao','tubiaofuhao','tbfh',category,full,k||full)
  Glossary.set(c,new Set([group,name]))
 }
 for(const [c,words] of Object.entries(aliases))for(const word of words.split(' ')){
  const k=py(word).join('')
  if(used.has(k))continue
  used.add(k)
  add('常用图标',c,k)
  Glossary.get(c).add(word)
 }
}
