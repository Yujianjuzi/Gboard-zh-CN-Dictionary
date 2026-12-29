$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force .cache/ids | Out-Null
Copy-Item 资料/构字原始词条.txt .cache/ids/dictionary.txt
Expand-Archive -LiteralPath PersonalDictionary-7756105208736891092.zip -DestinationPath .cache/old -Force
& ./统一码.ps1 -Offline
foreach($name in 'annotations','annotationsDerived'){
 if(!(Test-Path ".cache/$name.xml")){Invoke-WebRequest "https://raw.githubusercontent.com/unicode-org/cldr/release-48/common/$name/zh.xml" -OutFile ".cache/$name.xml"}
}
if(!(Test-Path .cache/node_modules/fflate) -or !(Test-Path .cache/node_modules/pinyin-pro)){
 npm install --prefix .cache pinyin-pro@3.26.0 fflate@0.8.2 --ignore-scripts --no-audit --no-fund
 if($LASTEXITCODE){throw '依赖安装失败'}
}
node 生成.js
if($LASTEXITCODE){throw '生成失败'}
node 校验.js
if($LASTEXITCODE){throw '校验失败'}

node 打包.js
if($LASTEXITCODE){throw '独立分包校验失败'}

