# 📖 互动小说章节编辑器

一个专为互动小说创作者设计的可视化编辑器，支持分支剧情、角色变量管理、章节节点可视化等功能。

![版本](https://img.shields.io/badge/version-1.0.0-blue)
![技术栈](https://img.shields.io/badge/技术栈-React%20%2B%20TipTap%20%2B%20ReactFlow-green)

## ✨ 功能特性

### 📝 富文本编辑器
- 基于 TipTap 的富文本编辑体验
- 支持加粗、斜体、标题、列表、引用等格式
- 实时预览编辑效果

### 🗺️ 可视化大纲
- 使用 ReactFlow 实现节点图谱
- 支持拖拽创建和连接节点
- 多种节点类型：开始、场景、选择、条件、结局
- 右键菜单快速创建节点

### 🔀 分支剧情系统
- 可视化分支选项编辑
- 条件判断支持（基于变量）
- 选项显示条件配置

### 🔧 变量系统
- 支持字符串、数字、布尔三种类型
- 节点进入/离开时自动修改变量
- 变量条件判断支持多种运算符

### 📦 素材管理
- 角色、物品、地点、笔记四种素材类型
- 标签系统便于分类
- 搜索和筛选功能

### 📚 版本历史
- 保存章节快照
- 一键回滚到任意版本
- 版本描述和对比

### 📤 导出功能
- JSON 格式（完整数据）
- Markdown 格式（纯文本）
- HTML 格式（网页预览）

### 💾 数据持久化
- localStorage 自动保存
- 手动保存项目文件
- 导入/导出 JSON 文件

## 🚀 快速开始

### 环境要求
- Node.js >= 18
- npm >= 9

### 本地开发

```bash
# 克隆项目
git clone <repository-url>
cd novel-editor

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000 开始使用。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### Docker 部署

```bash
# 构建 Docker 镜像
docker build -t novel-editor .

# 运行容器
docker run -d -p 80:80 novel-editor
```

访问 http://localhost 即可使用。

## 📁 项目结构

```
novel-editor/
├── src/
│   ├── components/          # 组件目录
│   │   ├── common/          # 通用组件
│   │   ├── editor/          # 编辑器组件
│   │   ├── outline/         # 大纲/图谱组件
│   │   ├── material/        # 素材管理组件
│   │   ├── version/         # 版本管理组件
│   │   └── export/          # 导出组件
│   ├── stores/              # 状态管理
│   ├── hooks/               # 自定义 Hooks
│   ├── utils/               # 工具函数
│   ├── types/               # TypeScript 类型
│   ├── data/                # 示例数据
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
├── public/                  # 静态资源
├── Dockerfile               # Docker 配置
├── nginx.conf               # Nginx 配置
├── package.json             # 项目依赖
├── tsconfig.json            # TypeScript 配置
├── vite.config.ts           # Vite 配置
└── tailwind.config.js       # Tailwind 配置
```

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **状态管理**: Zustand + persist 中间件
- **样式方案**: Tailwind CSS
- **富文本编辑**: TipTap / ProseMirror
- **节点图谱**: ReactFlow
- **图标**: Lucide React
- **日期处理**: date-fns

## 📖 使用指南

### 创建新项目
1. 在欢迎界面点击"新建项目"
2. 输入项目名称
3. 开始创作你的第一个章节

### 添加节点
1. 切换到"大纲"标签
2. 在图谱区域右键点击
3. 选择要创建的节点类型
4. 拖拽调整节点位置
5. 连接节点创建分支

### 编辑节点内容
1. 点击节点选中
2. 在右侧编辑面板修改标题和内容
3. 添加分支选项
4. 配置变量操作

### 管理素材
1. 切换到"素材"标签
2. 创建角色、物品、地点等素材
3. 为素材添加标签便于分类

### 保存版本
1. 切换到"版本"标签
2. 点击"保存版本"
3. 输入版本名称和描述
4. 随时可回滚到历史版本

### 导出作品
1. 切换到"导出"标签
2. 选择导出格式（JSON/Markdown/HTML）
3. 预览或直接下载文件

## 🔮 后续扩展建议

### 功能增强
- [ ] 多语言支持
- [ ] 深色主题
- [ ] 协作编辑
- [ ] 实时预览模式
- [ ] 音效/背景音乐管理
- [ ] 图片素材上传

### 技术优化
- [ ] 性能优化（大数据量场景）
- [ ] 键盘快捷键完善
- [ ] 移动端适配
- [ ] PWA 支持
- [ ] 云端同步

### 编辑器增强
- [ ] 更多 TipTap 扩展
- [ ] 自定义节点样式
- [ ] 批量操作节点
- [ ] 自动布局算法
- [ ] 节点模板库

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

Made with ❤️ for interactive fiction creators
