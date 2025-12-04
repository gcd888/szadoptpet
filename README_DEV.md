# 深圳宠物领养中心网站

## 项目结构

```
szadoptpet/
├── src/
│   ├── views/           # HTML模板文件
│   │   ├── index.html   # 主页面
│   │   ├── header.html  # 头部导航
│   │   ├── up.html      # 轮播图、最新消息、领养须知
│   │   ├── middle.html  # 待领养和已领养宠物
│   │   ├── down.html    # 小常识、关于我们
│   │   └── footer.html  # 页脚信息
│   ├── css/             # CSS样式文件
│   │   ├── base.css     # 基础样式
│   │   ├── header.css   # 头部样式
│   │   ├── up.css       # 轮播区域样式
│   │   ├── middle.css   # 中间区域样式
│   │   ├── down.css     # 底部区域样式
│   │   ├── footer.css   # 页脚样式
│   │   └── index.css    # 主页面样式
│   ├── js/              # JavaScript文件
│   │   ├── i18n.js      # 国际化功能
│   │   ├── header.js    # 头部功能
│   │   ├── up.js        # 轮播功能
│   │   ├── middle.js    # 宠物列表功能
│   │   ├── down.js      # 小常识和关于我们功能
│   │   ├── footer.js    # 页脚功能
│   │   └── i18n.js     # 主页面初始化
│   ├── img/             # 图片资源
│   │   └── pic/         # 页面图片
│   ├── mock/            # 模拟数据
│   │   ├── cn/          # 中文数据
│   │   └── en/          # 英文数据
│   └── i18n/            # 国际化配置
│       ├── lang_cn.json # 中文语言包
│       └── lang_en.json # 英文语言包
├── doc/                 # 参考文档
└── public/              # 公共资源
```

## 功能特性

1. **模块化设计**：页面分为头部、轮播区、宠物列表、信息区、页脚等独立模块
2. **国际化支持**：支持中文和英文切换
3. **动态数据**：使用JSON文件存储宠物信息、新闻、领养须知等数据
4. **响应式设计**：适配不同屏幕尺寸
5. **轮播功能**：自动轮播展示待领养宠物

## 运行方法

### 方法1：使用Node.js (推荐)

1. 安装Node.js (如果尚未安装)
2. 在项目根目录运行：
   ```bash
   npm install
   npm start
   ```
3. 打开浏览器访问：http://localhost:8080/src/views/index.html

### 方法2：使用Python

1. 在项目根目录运行：
   ```bash
   # Python 3
   python -m http.server 8080
   
   # Python 2
   python -m SimpleHTTPServer 8080
   ```
2. 打开浏览器访问：http://localhost:8080/src/views/index.html

### 方法3：直接打开文件

直接在浏览器中打开 `src/views/index.html` 文件（可能存在跨域问题）

## 数据说明

- `mock/cn/` 和 `mock/en/` 目录分别包含中文和英文的数据文件
- `cat.json` 和 `dog.json` 包含宠物信息
- `news.json` 包含最新消息
- `notice.json` 包含领养须知
- `tips.json` 包含小常识
- `about.json` 包含关于我们信息
- `footer.json` 包含页脚联系信息

## 国际化

网站支持中英文切换，点击页面右上角的语言链接即可切换语言。所有文本内容都会相应更新。

## 注意事项

- 由于使用了Fetch API加载JSON数据，建议通过HTTP服务器运行项目
- 图片路径相对于HTML文件位置
- 所有模块都是独立加载的，便于维护和扩展
