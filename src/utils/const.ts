export const themes = [
  {
    id: "default",
    defaultColor: "#39393a",
    name: "默认（秋风同款）",
    src: "https://s3.qiufeng.blue/muji/1616691252491.jpg",
    isColor: true,
    defaultUrl: "https://s3.qiufeng.blue/muji/template/template1.pdf",
  },
  {
    id: "blue",
    defaultColor: "#5974D4",
    name: "极简色",
    src: "https://s3.qiufeng.blue/muji/1616691336866.jpg",
    isColor: true,
    defaultUrl: "https://s3.qiufeng.blue/muji/template/template2.pdf",
  },
  {
    id: "orange",
    defaultColor: "#39393a",
    name: "朝阳黄",
    src: "https://s3.qiufeng.blue/muji/1616691364694.jpg",
    isColor: false,
    defaultUrl: "https://s3.qiufeng.blue/muji/template/template3.pdf",
  },
  // {
  //   id: "pupple",
  //   defaultColor: "#36448f",
  //   name: "全彩风",
  //   src: "https://s3.qiufeng.blue/muji/WechatIMG2705.jpg",
  //   isColor: true,
  //   defaultUrl: 'https://s3.qiufeng.blue/muji/template/template4.pdf',
  // },
];

export const LOCAL_STORE = {
  MD_RESUME: "md-resume-v2",
  MD_COUNT: "md-count",
  MD_THEME: "md-theme",
  MD_COLOR: "md-color",
  MD_THEME_LIST: "md-theme-list",
  MD_UPDATE_LOG: "md-update-log",
  MD_HISTORY: "md-history",
};

export const INIT_COLOR =
  localStorage.getItem(LOCAL_STORE.MD_COLOR) || "#39393a";

document.body.style.setProperty("--bg", INIT_COLOR);

export const UPDATE_LOG_VERSION = 4;

export const INIT_CONTENT = `
# 刘铠源 - 计算机视觉算法实习生

::: left
中国矿业大学（北京） / 人工智能 / 本科在读 / 2028届

GPA 3.59/4.0 · 加权平均分 85.78 · 专业排名 18/105（前 17.1%）

求职方向：智能驾驶感知、机器人视觉、嵌入式视觉算法

:::

::: right
![证件照](https://lky333333333.github.io/resume/photos/liu-kaiyuan-id.png)

北京 · 随时到岗

学期每周 3 天 · 寒暑假全职 · 实习 3 个月

[icon:phone 19083194483](tel:19083194483)

[icon:email 19083194483@163.com](mailto:19083194483@163.com)

:::

## 教育背景

### 中国矿业大学（北京） · 人工智能 · 2024.09–2028.06（预计）

主修课程：机器学习、深度学习、计算机视觉、自动控制原理、信号与系统

## 项目经历

### 第二十八届中国机器人及人工智能大赛（2026） · 全地形协同机器人
\`K210\` \`STM32F103\` \`ATmega328P\` \`UART\` \`PID\` · 队员（3人团队） · 北京市一等奖 / 全国三等奖

- 负责自主车视觉识别、PID 差速循迹、四舵机机械臂控制，以及遥控车端控制程序，配合完成双车协同分拣系统联调。
- **最终上场方案｜无神经网络视觉识别**：基于 K210 使用 RGB 颜色阈值与 LAB 亮度校验分割目标，结合圆度、紧凑度、长宽比、周长-面积复杂度、灰度纹理方差和 Y 形明暗特征，通过决策树识别 7 类目标。
- **探索验证｜K210 KPU 自学习特征分类**：加载预训练特征模型构建 7 类样本特征库，设置置信度阈值、物块连续 3 帧确认和料盒 500ms 冷却机制，通过 UART 以 \`K:<类别>\` 格式输出结果。
- 基于三路光电传感器和 PID 实现路径循迹，参数为 \`Kp=33, Ki=0, Kd=1.5\`，支持直角弯识别、脱轨搜线和栅格/路口状态切换，以有限状态机组织抓取、搬运、投放流程。
- 使用 STM32F103 输出 4 路 50Hz PWM（750–2250μs），按预设舵机角度序列控制底座、大臂、小臂和夹爪，完成抓取、抬升、搬运、匹配料盒与释放；实现遥控车蓝牙指令、扫码读取、OLED 显示、双电机及四舵机控制。

### “青笺”学院学生会宣传部推文工作空间
\`JavaScript\` \`Node.js Serverless\` \`Vercel\` \`Vercel Blob\` \`Resend\` · 主导开发并编写核心代码 · [在线项目](https://cumtb-aimedia.top/)

- 使用 AI 辅助开发，主导需求拆解、核心代码实现、联调与上线，项目已部署运行。
- 实现邮箱验证码与激活码注册登录、角色与用户管理、个人模型配置、风格库、Word/照片素材注入和流式生成。
- 兼容 OpenAI Chat Completions、OpenAI Responses、Anthropic Messages 三种协议；使用 scrypt 哈希密码和验证码，使用 AES-256-GCM 加密模型 API Key 与激活码。

## 校园经历

### 人工智能学院学生会 · 主席 · 2026.09–至今
统筹学院学生会工作，协调部门分工与活动执行。

### 人工智能学院宣传部 · 负责人 · 2025.09–2026.06
负责活动摄影与公众号“人者见智”运营，累计发布推文 100+ 篇，新增关注 400+ 人。

## 技能证书

- **编程与嵌入式**：Python（CanMV/MicroPython）、C/C++（Arduino、STM32 HAL）、K210、STM32F103、ATmega328P、UART/I2C、PWM、PID、状态机
- **Web 与工具**：JavaScript、Node.js、Vercel、Git/GitHub，熟练使用 AI 编程与 Agent 工具辅助开发调试
- **英语**：CET-4、CET-6

`;

export const TUTORIALS_GUIDE = `
## 1.标题层级该怎么写？

木及简历可以写出很多漂亮的主题简历，但是同时我们也 Markdown 扩展了一些额外的解析规则，因此也会对写法有一定的规范。

建议在写简历过程中，使用**一级标题**来写在开头，常用来描述整体的主旨与标题，常用的就是，求职者的姓名 + 求职岗位的模式

例如: 

\\# 秋风 - 前端工程师

这样不仅能能让面试官一眼就看到你这份简历的用途，因为在实际过程中，有很多同学没有很好地注明投递的方向，很容易造成投递方向错误。

在写内容过程中，建议使用**二级标题**来写。

例如: 

\\## 教育背景 

\\## 工作经验

\\## 项目经验

\\## 基础技能

![1615716349000](https://s3.qiufeng.blue/blog/1615716349000.jpg)



## 2.如何写左右结构？
由于在 Markdown 中直接写左右结构比较困难，因此我们扩展了 Markdown 的基础语法。这个抒写语法，对于 Markdown 重度使用者也不是什么高级的语法， VuePress、React官网等各大社区网站中都有用到。

示例:

![WechatIMG30782](https://s3.qiufeng.blue/blog/WechatIMG30782.png)


## 3.换主题颜色？

在部分模板中，你可以通过更换自己所喜欢的主题色。

点击预览的右上方按钮，可以进行更换主题色景。

![1615716042526](https://s3.qiufeng.blue/blog/1615716042526.jpg)

注意，只有标记可换色的模板才可以进行更换主题色。

![1615716378016](https://s3.qiufeng.blue/blog/1615716378016.jpg)


## 4.遇到生成失败问题

建议重新点击导出 pdf，如果遇到 5 次以上可不使用，建议咨询客服。

## 5.客服咨询

你在使用中有任何问题，可以添加技术客服微信（qiufengblue）进行咨询，技术客服会拉你进入讨论群，讨论群中包含且不限于，本项目的未来发展、问题解答以及功能更新。


`;

export const UPDATE_CONTENT = `
由于产品正在建设初期，希望广大网友能够多多提供一些建议，你们的建议使我们前进的动力。
<img src="https://s3.qiufeng.blue/blog/1618197167151.jpg" style="width:200px" />

## 2021.04.17
- 增加简历模板中心
- 更新 logo
- 优化首页排版方式
- 优化编辑模式预览模式的切换
- 增加历史记录

## 2021.03.28
- 修复因center标签引起的渲染位置错误
- 修改了list列表的拆分方式
- 修复了引插入图片引起导出不一致情况
- 修复渐变主题下的导出不一致情况

## 2021.03.22
- 修复 tag 的间距问题
- 增加预览功能，预览可查看导出后的排版样式

## 2021.03.20
- 修复导出pdf后，在mac下复制错乱问题
- 增加固定A4大小预览
- 增加内置渲染插件
- 增加更新提示
- 增加一页纸导出模式

## 2021.03.16
- 优化主题的间距样式
- 导出后的增加边距

## 2021.03.15 
- 支持多套模板切换主题
- 支持快捷icon输入
- 支持导出pdf
- 支持 markdown 导入/导出
- 加入使用教程说明

`;
