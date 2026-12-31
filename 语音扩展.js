module.exports=({groups,Glossary,add,py})=>{
 const used=new Set(),owners=new Map()
 for(const [g,m] of groups)for(const [c,keys] of m){
  if(g!=='旧版保留')owners.set(c,g)
  for(const k of keys)used.add(k)
 }
 const codes={上标:'shangbiao sb shangbiaozifu jiaobiao jb',下标:'xiabiao xb xiabiaozifu jiaobiao jb',语音扩展:'yuyinkuozhanzifu yykzzf'}
 function range(start,labels,prefix='',g='语音扩展'){
  for(const [i,label] of labels.split(' ').entries()){
   const n=start+i,c=String.fromCodePoint(n)
   const cat=n<0x1d80?['yuyinkuozhan','yykz']:['yuyinkuozhanbuchong','yykzbc']
   if(owners.has(c)){
    if(owners.get(c)!==g)throw Error('分类不符 '+c)
    add(g,c,...cat)
    continue
   }
   const name=prefix+label,p=py(name),full=p.join('')
   const short=[-1,...p.keys()].map(i=>p.map((v,j)=>i===j?v:v[0]).join('')).find(k=>k.length>=3&&k.length<=10&&!used.has(k))
   if(used.has(full)||!short)throw Error('名称冲突 '+c+name+' '+full)
   used.add(full)
   used.add(short)
   add(g,c,...cat,...codes[g].split(' '),full,short)
   Glossary.set(c,new Set([name,n<0x1d80?'语音扩展':'语音扩展补充']))
  }
 }
 range(0x1d00,'小型大写a 小型大写ae 旋转ae 小型大写带横b 小型大写c 小型大写d 小型大写埃德 小型大写e 旋转开口e 旋转小写i 小型大写j 小型大写k 小型大写带划l 小型大写m 小型大写反向n 小型大写o')
 range(0x1d10,'小型大写开口o 横置o 横置开口o 横置带划o 旋转oe 小型大写ou 上半圆o 下半圆o 小型大写p 小型大写反向r 小型大写旋转r 小型大写t 小型大写u 横置u 横置双点u 横置旋转m')
 range(0x1d20,'小型大写v 小型大写w 小型大写z 小型大写埃日 浊喉擦音 拉丁艾因 小型大写伽马 小型大写拉姆达 小型大写派 小型大写柔 小型大写普西 小型大写西里尔埃尔')
 range(0x1d2c,'a ae b 带横b d e 反向e g h i j k l m n 反向n o ou p r t u w','上标大写','上标')
 range(0x1d43,'a 旋转a 阿尔法 旋转ae b d e 中央元音 开口e 旋转开口e g 旋转i k m 恩格 o 开口o 上半圆o 下半圆o p t u 横置u 旋转m v 艾因 贝塔 伽马 德尔塔 斐 希','上标','上标')
 range(0x1d62,'i r u v 贝塔 伽马 柔 斐 希','下标','下标')
 range(0x1d6b,'小写连字ue')
 range(0x1d6c,'b d f m n p r 鱼钩r s t z','带中波浪线')
 range(0x1d77,'旋转小写g 修饰西里尔恩 岛体g 删除线th 小型大写带划i 带划约塔 带划小写p 小型大写带划u 带划宇普西隆')
 range(0x1d80,'b d f g k l m n p r s 埃什 v x z','带腭钩')
 range(0x1d8f,'a 阿尔法','带卷舌钩')
 range(0x1d91,'带钩带尾d')
 range(0x1d92,'e 开口e 反向开口e 中央元音 i 开口o 埃什 u 埃日','带卷舌钩')
 range(0x1d9b,'旋转阿尔法 c 卷曲c 埃德 反向开口e f 带划无点j 手写g 旋转h 带划i 约塔 小型大写i 小型大写带划i 交叉尾j 卷舌钩l 腭钩l 小型大写l 带钩m 长腿旋转m 左钩n 卷舌钩n','上标','上标')
 range(0x1db0,'小型大写n 带横o 斐音 带钩s 埃什 腭钩t 带横u 宇普西隆 小型大写u 带钩v 旋转v z 卷舌钩z 卷曲z 埃日 西塔','上标','上标')
}
