<div align="center">

# 谷歌键盘（Gboard）中文符号词库

用拼音输入特殊符号。输入 `sheshidu` 或 `ssd`，在候选栏里选择 **℃**。

**[下载 1.0 版词库（压缩包）](https://github.com/Yujianjuzi/Gboard-zh-CN-Dictionary/releases/download/v1.0/PersonalDictionary-7756105208736891092.zip)**　·　[导入方法](#导入方法)　·　[常用符号](#常用符号)　·　[历史版本](https://github.com/Yujianjuzi/Gboard-zh-CN-Dictionary/releases)

</div>

## 导入方法

1. 用手机下载上方的词库压缩包，保留 `.zip` 格式，无需解压。
2. 打开谷歌键盘设置，依次选择 **词典 → 个人词典 → 中文**。
3. 点击右上角的 **⋮**，选择 **导入**，再选中刚下载的压缩包。
4. 导入完成后，切换到中文拼音键盘，输入 `youjiantou`，看看候选栏中是否出现 **→**。

> 请下载上方的词库压缩包。仓库打包下载的文件还包含说明文档，不能直接作为词库导入。

## 常用符号

| 符号 | 名称 | 全拼 | 简码 |
| :---: | --- | --- | --- |
| ℃ | 摄氏度 | `sheshidu` | `ssd` |
| ¥ | 人民币 | `renminbi` | `rmb` |
| € | 欧元 | `ouyuan` | `oy` |
| ← | 左箭头 | `zuojiantou` | `zjt` |
| → | 右箭头 | `youjiantou` | `yjt` |
| ≈ | 约等于 | `yuedengyu` | `ydy` |
| ≠ | 不等于 | `budengyu` | `bdy` |
| √ | 根号 | `genhao` | `gh` |
| ∞ | 无穷大 | `wuqiongda` | `wqd` |
| π | 圆周率 | `yuanzhoulv` | `pai` |
| ★ | 五角星 | `wujiaoxing` | `wjx` |
| ♥ | 爱心 | `aixin` | `ax` |

同一个简码可能对应多个符号。例如，乘号 **×** 和除号 **÷** 都可以用 `ch` 输入。想缩小候选范围，可以分别输入 `chenghao` 和 `chuhao`。

## 词库与贡献

1.0 版收录 **1,199 条快捷码映射**，对应 **312 种不同的输出内容**（含空格）。同一个符号可以有多个快捷码。

欢迎在现有词库的基础上修改并提交合并请求。编辑压缩包内的 `dictionary.txt` 时，请保留文件头和原有列顺序，各列用制表符分隔。

| 快捷码 | 输出内容 | 语言标记 | 词性标记 |
| --- | --- | --- | --- |
| `ssd` | ℃ | `zh-CN` | 留空 |

初版词库由谷歌双子座（Gemini 3 Pro）生成。项目采用[麻省理工学院许可证（MIT）](LICENSE)。
