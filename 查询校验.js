// 直接运行生成页面的检索逻辑，最小化模拟结果列表和分页控件。
module.exports=()=>{
 const fs=require('fs'),vm=require('vm'),assert=require('assert').strict
 const nodes={},make=()=>({value:'',children:[],append(...xs){this.children.push(...xs)},add(){},replaceChildren(){this.children=[]}})
 const script=fs.readFileSync('预览/离线查询.html','utf8').split('<script>')[1].split('</script>')[0]
 vm.runInNewContext(script,{document:{querySelector(k){return nodes[k]=make()},createElement:make},Option:function(){}},{timeout:10000})
 const input=nodes['#q']
 for(const [q,c] of [['CO2','CO₂'],['Fe3+','Fe³⁺'],['Ca(OH)2','Ca(OH)₂'],['*10^-3','×10⁻³'],['x^2','x²'],['2/7','²⁄₇'],['wǎng yòu zǒu','🚶‍➡️'],['U+2F00','⼀']]){
  input.value=q
  input.oninput()
  assert.equal(nodes.main.children[0]?.children[0].textContent,c,q)
 }
 input.value='kangxi'
 input.oninput()
 nodes.button.onclick()
 nodes.button.onclick()
 assert.equal(nodes.main.children.length,214)
}
