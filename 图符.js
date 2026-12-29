module.exports=({named,groups,chr,add,py,data})=>{
const extras={
 '🄪':'六角括号大写S','🄫':'带圈斜体C','🄬':'带圈斜体R','🄭':'带圈CD','🄮':'带圈WZ',
 '🅊':'方框HV','🅋':'方框MV','🅌':'方框SD','🅍':'方框SS','🅎':'方框PPV',
 '🅪':'上标MC','🅫':'上标MD','🅬':'上标MR','🆋':'黑框IC','🆌':'黑框PA','🆍':'黑框SA','🆐':'方框DJ',
 '🆛':'方框三维','🆜':'第二屏幕','🆝':'方框二K','🆞':'方框四K','🆟':'方框八K','🆠':'五点一声道','🆡':'七点一声道','🆢':'二十二点二声道',
 '🆣':'方框六十P','🆤':'方框一百二十P','🆥':'方框小写D','🆦':'方框HC','🆪':'方框SHV','🆭':'掩膜作品符号','🆮':'友引符号'
}
for(let [c,s] of Object.entries(extras)){
 const [_,name,k]=s.match(/^([^A-Z]+)([A-Z]*)$/)
 if(!k)named('带圈字符',c,name)
 else{
 named('带圈字符',c,name+'字母')
 add('带圈字符',c,py(name).join('')+k.toLowerCase())
 }
}
for(let i=0x1f210;i<=0x1f23b;i++){
 let c=chr(i)
 if(!data.get(i)[0].startsWith('SQUARED CJK'))continue
 let s=c.normalize('NFKC').replace(/[無後終販遊満営]/g,x=>'无后终贩游满营'['無後終販遊満営'.indexOf(x)])
 if(groups.get('表情符号').has(c+'️'))c+='️'
 named('组合汉字符号',c,'方框汉字','方框'+s,'方框字'+s)
}
named('组合汉字符号','🉐','带圈得','优惠','划算')
named('组合汉字符号','🉑','带圈可','允许')
named('组合汉字符号','🈀','平假名方框其他')
named('组合汉字符号','🈓','片假名方框德')
named('常用图标','〄','日本工业标准符号')
named('常用图标','〠','邮政笑脸')
named('常用图标','ª','阴性序数符号')
named('常用图标','º','阳性序数符号')
for(let [c,keys] of Object.entries({'……':['shenglue','shengluehao'],'…':['shenglue','danshengluehao'],'...':['shenglue','banjiaoshengluehao'],'——':['changheng'],'（）':['yuankuohao','ykh'],'《》':['shuming','smh'],'“”':['shuangyinhao','syh'],'‘’':['danyinhao','dyh']})){
 add(c==='…'?'标点符号':['——','……','...'].includes(c)?'重复符号':'成对符号',c,keys)
}
for(let [c,s] of Object.entries({'❤️':'爱心 红桃 心形 桃心','💯':'满分 一百分 百分百','😅':'汗 冒汗 尴尬笑','🥲':'笑中带泪','👍':'大拇指 拇指 厉害','👎':'差评','🫡':'敬礼','😁':'龇牙','🤔':'疑问 考虑','🤭':'偷笑','😴':'晚安 睡眠','🤗':'拥抱 抱抱','🫂':'拥抱 抱抱','🥳':'庆祝 派对','💡':'灵感 想法 灯泡','🔍':'搜 搜索','⚠️':'注意事项','📌':'重点 标记','📍':'导航 坐标','📝':'笔记 记录 备忘录','🗑️':'回收站','🔑':'密钥','🖥️':'台式机 显示器','📶':'信号','🛜':'无线 无线网 无线网络','🔋':'电量 电池','🕊️':'和平鸽','🇨🇳':'中国旗帜','🏳️‍🌈':'彩虹旗'})){
 if(!groups.get('表情符号').has(c))throw Error(c)
 named('表情符号',c,...s.split(' '))
}
}

