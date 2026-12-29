module.exports=({groups,data,named,add,chr,py,extraNames})=>{
function span(g,i,end,names){
 const items=names.split(' ')
 if(items.length!==end-i+1)throw Error(g+' '+items.length+' '+(end-i+1))
 items.forEach((s,j)=>{if(s!=='-'&&groups.get(g).has(chr(i+j)))named(g,chr(i+j),s)})}
span('音乐符号',0x1d100,0x1d126,'单小节线 双小节线 终止线 反向终止线 虚小节线 短小节线 左反复记号 右反复记号 反复点 从记号处反复 从头反复 反复标记 尾声记号 重复音型一 重复音型二 重复音型三 延长记号 下延长记号 换气记号 休止记号 花括连谱号 方括连谱号 一线谱 二线谱 三线谱 四线谱 五线谱 六线谱 六弦指板 四弦指板 高音谱号 高八度高音谱号 低八度高音谱号 中音谱号 低音谱号 高八度低音谱号 低八度低音谱号 鼓谱号一 鼓谱号二')
span('音乐符号',0x1d129,0x1d145,'多小节休止符 重升号 重降号 上行降号 下行降号 上行还原号 下行还原号 上行升号 下行升号 四分之一升号 四分之一下降号 四四拍 二二拍 升高八度 降低八度 升高十五度 降低十五度 多休止符 全休止符 二分休止符 四分休止符 八分休止符 十六分休止符 三十二分休止符 六十四分休止符 一百二十八分休止符 叉形符头 加号符头 圈叉符头')
span('音乐符号',0x1d15c,0x1d164,'二全音符 全音符 二分音符 四分音符 八分音符 十六分音符 三十二分音符 六十四分音符 一百二十八分音符')
span('炼金术符号',0x1f700,0x1f71f,'第五元素 空气 火元素 土元素 水元素 硝酸 王水 王水二 生命之水 生命之水二 醋 醋二 醋三 硫 硫哲学符号 黑硫 升汞 升汞二 升汞三 朱砂 盐 硝石 矾 矾二 岩盐 岩盐二 金 银 铁矿 铁矿二 铁红 金属铁')
span('炼金术符号',0x1f720,0x1f73f,'铜矿 铁铜矿 铜升华物 铜红 铜红二 锑酸铜 锑酸铜盐 铜盐升华物 铜绿 锡矿 铅矿 锑矿 锑升华物 锑盐 锑盐升华物 锑醋 金属锑 金属锑二 金属锭 金属锭二 金属锭三 金属锭四 碱 碱二 白铁矿 氯化铵 砷 雄黄 雄黄二 雌黄 铋矿 酒石')
span('炼金术符号',0x1f740,0x1f75f,'酒石二 生石灰 硼砂 硼砂二 硼砂三 明矾 油 精气 酊剂 树胶 蜡 粉末 煅灰 炉甘石 残渣 朱庇特权杖 双蛇杖 三叉戟 带星三叉戟 磁石 肥皂 尿液 马粪 灰烬 草木灰 砖 砖粉 汞齐 层叠 层叠二 升华 沉淀')
span('炼金术符号',0x1f760,0x1f773,'蒸馏 溶解 溶解二 提纯 腐败 坩埚 坩埚二 坩埚三 坩埚四 坩埚五 蒸馏器 水浴 蒸汽浴 曲颈瓶 小时 夜晚 昼夜 月份 半打兰 半盎司')
span('炼金术符号',0x1f774,0x1f77f,'福点 掩星 月食 灶神星二 义神星二 健神星二 帕耳忒诺珀二 妊神星 鸟神星 共工星 夸奥尔 亡神星')
span('光学识别符号',0x2440,0x244a,'识别钩形 识别椅形 识别叉形 识别倒叉形 识别带扣 识别领结 分行识别码 支票金额 识别横线 客户账号 双反斜杠')
span('控制符图形',0x2427,0x2429,'方格删除图形 矩形格删除图形 中灰删除图形')
span('棋类符号',0x1fa48,0x1fa4d,'白等距跳子 黑等距跳子 中立等距跳子 白等距跳子旋转九十度 黑等距跳子旋转九十度 中立等距跳子旋转九十度')
span('棋类符号',0x1fa54,0x1fa57,'白古代棋士 白古代棋象 黑古代棋士 黑古代棋象')
const names=new Map(Object.entries({
 'BLACK':'实心','WHITE':'空心','LARGE':'大','SMALL':'小','VERY':'特','MEDIUM':'中','SQUARE':'方形','CIRCLE':'圆','TRIANGLE':'三角形','DIAMOND':'菱形','RECTANGLE':'矩形','ELLIPSE':'椭圆','LOZENGE':'菱形','PARALLELOGRAM':'平行四边形','PENTAGON':'五边形','HEXAGON':'六边形','OCTAGON':'八边形','STAR':'星','ASTERISK':'星号','CROSS':'十字','HEAVY':'粗','LIGHT':'细','UP':'上','DOWN':'下','LEFT':'左','RIGHT':'右','UPPER':'上','LOWER':'下','POINTING':'向','HALF':'半','BLOCK':'方块','VERTICAL':'竖','HORIZONTAL':'横','DIAGONAL':'斜','LINE':'线','LINES':'线','WITH':'带','WITHOUT':'无','AND':'和','IN':'内','INSIDE':'在内','CIRCLED':'带圈','DOT':'点','DOTS':'点','CENTRE':'中心','CENTER':'中心','MIDDLE':'中','PIECE':'片','TOP':'顶','BOTTOM':'底','TWO':'二','THREE':'三','FOUR':'四','FIVE':'五','SIX':'六','SEVEN':'七','EIGHT':'八','NINE':'九','TEN':'十','TWELVE':'十二','SIXTEEN':'十六','POINTED':'角','SPOKED':'辐','OUTLINED':'描边','OUTLINE':'轮廓','DOUBLE':'双','TRIPLE':'三重','DOTTED':'点状','PLUS':'加号','MINUS':'减号','SIGN':'符号','MARK':'记号','ORNAMENT':'装饰','FLOWER':'花','FLORAL':'花形','LEAF':'叶','FILL':'填充','TRIANGULAR':'三角','QUADRANT':'象限','SHADE':'阴影','DARK':'深','ARC':'弧','RING':'环','MALTESE':'马耳他','CHECK':'对勾','DASH':'横线','TO':'至','SLASH':'斜线','BULLSEYE':'靶心','ROUNDED':'圆角','CURVED':'弯曲','INVERSE':'反色','NEGATIVE':'反白','BAR':'杠','WAVE':'波浪','WAVY':'波浪','BULLET':'项目符号','OPEN':'开口','CENTRED':'居中','SMALLER':'较小','DIAGONALS':'对角线','NOTEHEAD':'符头','MOON':'月形','ROUND':'圆形','VOID':'空白','CLUSTER':'音簇','PARENTHESIS':'括号','NULL':'空','EQUAL':'等于','EQUALS':'等号','NOT':'非','GREATER':'大于','LESS':'小于','OR':'或','SLANTED':'倾斜','ABOVE':'上方','BELOW':'下方','ANGLE':'角','SUBSET':'子集','SUPERSET':'超集','UNION':'并集','INTERSECTION':'交集','OPERATOR':'运算符','BRACKET':'括号','OVERBAR':'上横线','UNDERBAR':'下横线','TILDE':'波浪线','INTEGRAL':'积分','PRODUCT':'乘积','MULTIPLICATION':'乘号','REVERSED':'反向','SHORT':'短','LONG':'长','PARALLEL':'平行','LOGICAL':'逻辑','STROKE':'划线','TACK':'钉形','TURNSTILE':'推导符','SIMILAR':'相似','EQUIVALENT':'等价','CLOSED':'闭合','DOWNWARDS':'向下','UPWARDS':'向上','LEFTWARDS':'向左','RIGHTWARDS':'向右','SOLIDUS':'斜线','PERPENDICULAR':'垂直','SQUARED':'方框','ALMOST':'近似','HARPOON':'鱼叉','ARROW':'箭头','NORMAL':'正规','SUBGROUP':'子群','PRECEDES':'先于','SUCCEEDS':'后于','APOSTROPHE':'撇号','QUOTATION':'引号','COMMA':'逗号','COLON':'冒号','SEMICOLON':'分号','QUESTION':'问号','EXCLAMATION':'感叹号','INVERTED':'倒置','PUNCTUATION':'标点','HYPHEN':'连字符','DAGGER':'剑号','OBLIQUE':'斜体','BROKEN':'断','CURLY':'花形','PILCROW':'段落号','QUILL':'羽形','HALFBRACKET':'半括号','OMISSION':'省略','SIXTEENTH':'十六分之一','EIGHTH':'八分之一','QUARTER':'四分之一','ONE':'一','DINGBAT':'装饰','SYMBOL':'符号','LEGACY':'旧式','COMPUTING':'计算机'
}))
for(let g of ['几何图形','杂项图形','数学符号','计算机制图','装饰符号','补充标点','箭头','技术符号','音乐符号','杂项符号']){
 for(let [c,ks] of groups.get(g)){
 if([...c].length!==1||ks.size>2)continue
 let n=data.get(c.codePointAt(0))[0].replace(/^MUSICAL SYMBOL /,'').replace(/(LESS|GREATER) THAN/g,'$1').replace(/EQUAL TO/g,'EQUAL')
 let words=n.split(/[ -]/)
 if(!words.every(w=>names.has(w)))continue
 let s=words.map(w=>names.get(w)).join('').replace(/([上下左右]+)向/g,'向$1').replace(/一(八分之一|十六分之一|四分之一)/g,'$1').replace('方形括号','方括号')
 if(s.length>=2)named(g,c,s)
 }}
for(let [g,cs] of [['拉丁扩展字母',groups.get('拉丁扩展字母')],['国际音标',groups.get('国际音标')]]){
 for(let [c,ks] of cs){
 const n=data.get(c.codePointAt(0))[0]
 let a=n.match(/^LATIN (CAPITAL|SMALL) LETTER (TURNED |REVERSED |OPEN |INVERTED |DOTLESS |LONG )?([A-Z]{1,3})(?: WITH (STROKE|HOOK|CURL|MIDDLE TILDE|BAR|RETROFLEX HOOK|CARON|ACUTE|TAIL|LOOP|TOPBAR|DIAGONAL STROKE))?$/)
 if(!a)continue
 let dict={'TURNED':'旋转','REVERSED':'反向','OPEN':'开口','INVERTED':'倒置','DOTLESS':'无点','LONG':'长','STROKE':'带划','HOOK':'带钩','CURL':'带卷','MIDDLE TILDE':'带中波浪线','BAR':'带横','RETROFLEX HOOK':'带卷舌钩','CARON':'带抑扬符','ACUTE':'带尖音符','TAIL':'带尾','LOOP':'带环','TOPBAR':'带顶横','DIAGONAL STROKE':'带斜划'}
 let p=(a[1]==='SMALL'?'xiaoxie':'daxie'),q=py((dict[(a[2]||'').trim()]||'')+(dict[a[4]]||'')).join(''),letter=a[3].toLowerCase()
 add(g,c,p+q+letter,(g==='国际音标'?'yinbiao':'lading')+q+letter)
 if(q){
  const desc=(dict[(a[2]||'').trim()]||'')+(dict[a[4]]||'')+letter
  if(!extraNames.has(c))extraNames.set(c,new Set())
  extraNames.get(c).add((a[1]==='SMALL'?'小写':'大写')+desc)
  extraNames.get(c).add((g==='国际音标'?'音标':'拉丁')+desc)
 }
 }}
require('./形状')({names,data,groups,named,chr,add,py})
}

