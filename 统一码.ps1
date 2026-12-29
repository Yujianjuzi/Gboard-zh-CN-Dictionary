param([switch]$Offline,[switch]$Refresh)
$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$lock=Get-Content 统一码版本.json -Raw | ConvertFrom-Json
$version=$lock.version
$cache=".cache/ucd-$version"
New-Item -ItemType Directory -Force $cache | Out-Null
$files=@{
 'BidiBrackets.txt'='ucd/BidiBrackets.txt'
 'Blocks.txt'='ucd/Blocks.txt'
 'UnicodeData.txt'='ucd/UnicodeData.txt'
 'emoji-test.txt'='emoji/emoji-test.txt'
 'equiv.txt'='ucd/EquivalentUnifiedIdeograph.txt'
}
function Receive-UnicodeData([string]$release,[string]$folder,[string]$name,[string]$expected){
 $target="$folder/$name"
 if(!$Refresh -and (Test-Path $target) -and $expected -and (Get-FileHash $target).Hash -eq $expected){return}
 $temp="$target.part"
 if(!$Refresh -and $expected -and (Test-Path ".cache/$name") -and (Get-FileHash ".cache/$name").Hash -eq $expected){
  Copy-Item ".cache/$name" $temp -Force
 }else{
  Invoke-WebRequest "https://www.unicode.org/Public/$release/$($files[$name])" -OutFile $temp -TimeoutSec 90 -MaximumRetryCount 2
 }
 if($expected -and (Get-FileHash $temp).Hash -ne $expected){throw "数据校验失败 $name"}
 Move-Item $temp $target -Force
}
foreach($name in $files.Keys){
 if(!$lock.sha256.$name){throw "缺少校验值 $name"}
 Receive-UnicodeData $version $cache $name $lock.sha256.$name
}
if($Offline){
 foreach($name in $files.Keys){Copy-Item "$cache/$name" ".cache/$name" -Force}
 return
}
$info=(Invoke-WebRequest 'https://www.unicode.org/Public/UCD/latest/ucd/ReadMe.txt' -TimeoutSec 30 -MaximumRetryCount 2).Content
if($info -notmatch 'final data files for version (\d+\.\d+\.\d+)'){throw '无法确认统一码正式版'}
$latest=$Matches[1]
Write-Output "词库版本 $version，官方正式版 $latest"
if([version]$latest -lt [version]$version){throw '官方版本低于本地版本，请检查来源'}
$candidate=".cache/ucd-$latest"
if($latest -ne $version){
 New-Item -ItemType Directory -Force $candidate | Out-Null
 foreach($name in $files.Keys){Receive-UnicodeData $latest $candidate $name ''}
}
node 统一码差异.js $cache $candidate
if($LASTEXITCODE){throw '差异检查失败'}
