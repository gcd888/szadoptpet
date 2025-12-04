# 深圳市宠物领养之家网站项目

## 项目简介
本项目参考深圳市宠物领养之家官方网站 [http://www.szadoptpet.com/](http://www.szadoptpet.com/) 开发，是一个宠物领养信息展示平台，致力于为流浪动物寻找温暖的家。

## 技术栈
- **前端框架**: HTML5 + CSS3 + JavaScript
- **JavaScript库**: jQuery 1.11.2

## 项目结构
```
szadoptpet/
├── public/                 # 公共资源
│   ├── 404.html           # 404页面
│   └── favicon.ico        # 网站图标
├── src/                   # 源代码目录
│   ├── css/               # 样式文件
│   │   ├── base.css       # 基础样式
│   │   ├── center.css     # 中部区域样式
│   │   ├── footer.css     # 页脚样式
│   │   ├── header.css     # 头部样式
│   │   └── index.css      # 首页样式
│   ├── i18n/              # 国际化文件
│   │   ├── lang_cn.json   # 中文语言包
│   │   └── lang_en.json   # 英文语言包
│   ├── img/               # 图片资源
│   │   ├── icon/          # 图标
│   │   └── pic/           # 图片
│   │       ├── product/   # 产品图片
│   │       │   ├── cat/   # 猫咪图片
│   │       │   └── dog/   # 狗狗图片
│   │       └── bg.jpg     # 背景图片
│   ├── js/                # JavaScript文件
│   │   ├── vendor/        # 第三方库
│   │   │   ├── jquery-1.11.2.min.js
│   │   │   └── modernizr-2.8.3.min.js
│   │   ├── middle.js      # 中部区域功能
│   │   ├── footer.js      # 页脚功能
│   │   ├── header.js      # 头部功能
│   │   ├── i18n.js       # 首页功能
│   │   ├── up.js       # 北部区域功能
│   │   └── down.js       # 南部区域功能
│   ├── mock/              # 模拟数据
│   │   ├── cn/            # 中文数据
│   │   │   ├── about.json # 关于我们
│   │   │   ├── cat.json   # 猫咪数据
│   │   │   ├── dog.json   # 狗狗数据
│   │   │   ├── footer.json # 页脚数据
│   │   │   ├── news.json  # 新闻数据
│   │   │   ├── notice.json # 通知数据
│   │   │   └── tips.json  # 小常识数据
│   │   └── en/            # 英文数据
│   │       └── (同上结构)
│   └── views/             # 视图文件
│       ├── center.html    # 中部区域
│       ├── footer.html    # 页脚
│       ├── header.html    # 头部
│       ├── index.html     # 首页
│       ├── north.html     # 北部区域
│       └── south.html     # 南部区域
├── .editorconfig          # 编辑器配置
├── .gitignore            # Git忽略文件
└── README.md             # 项目说明
```

## 主要功能

### 1. 多语言支持
- 支持中英文双语切换
- 动态加载语言包
- 自动更新页面内容

### 2. 宠物展示
- 猫咪和狗狗分类展示
- 轮播图展示待领养宠物
- 详细的宠物信息（品种、年龄、状态等）

### 3. 响应式搜索
- 头部搜索框功能
- 支持回车键搜索

### 4. 交互功能
- 联系方式点击拨号（移动端）
- 地址点击跳转地图
- QQ群号复制功能

### 5. 内容管理
- 动态加载最新消息
- 领养须知展示
- 宠物小常识信息

## 特色功能

### 轮播图系统
- 自动轮播待领养宠物
- 支持手动切换
- 响应式设计

### 国际化导航
- 导航链接自动添加语言参数
- 支持中英文URL参数
- 无缝语言切换体验

### 联系方式管理
- 动态生成联系方式
- 点击拨号功能
- 多联系方式支持

## 开发说明




### 数据格式
所有数据使用JSON格式，支持动态加载和更新：
```json
{
  "title": "标题",
  "content": "内容",
  "more_url": "详情链接"
}
```

### 浏览器支持
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 贡献指南
欢迎提交Issue和Pull Request来帮助改进项目。

## 许可证
本项目基于深圳市宠物领养之家官网内容开发，仅供学习和参考使用。

## 联系方式
- 官网: [http://www.szadoptpet.com/](http://www.szadoptpet.com/)
- 电话: 0755-86035169
- QQ群: 26563144
