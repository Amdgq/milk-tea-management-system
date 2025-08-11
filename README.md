# 悦茶时光 - 奶茶店管理系统

一个美观简约的奶茶店管理系统，采用纯前端技术开发。

## 功能特色

### 🎯 核心管理模块
- **仪表盘** - 实时营业数据展示，包含今日营业额、订单数量、会员统计等
- **产品管理** - 奶茶产品的增删改查，支持图片展示和价格管理
- **订单管理** - 订单状态跟踪（待制作→制作中→已完成），支持状态筛选
- **会员管理** - 会员信息维护、积分管理、等级体系
- **库存管理** - 原料库存监控，低库存预警
- **报表统计** - 销售数据分析和产品销量排行

### 🎨 界面设计亮点
- **现代渐变配色** - 采用紫色渐变主题，视觉效果优雅
- **响应式布局** - 支持桌面和移动设备访问
- **卡片式设计** - 信息展示清晰，层次分明
- **动画效果** - 页面切换和交互都有流畅的动画
- **图标系统** - 使用Font Awesome图标，界面更加直观

### ⚡ 交互功能
- **页面导航** - 侧边栏快速切换各功能模块
- **实时更新** - 模拟数据实时刷新
- **状态管理** - 订单状态可视化操作
- **通知系统** - 操作反馈提示
- **模态框** - 添加产品等功能的弹窗界面
- **键盘快捷键** - 支持Ctrl+数字键快速导航

## 技术栈

- **HTML5** - 页面结构
- **CSS3** - 样式设计（渐变、动画、响应式）
- **JavaScript** - 交互逻辑
- **Font Awesome** - 图标库

## 快速开始

1. 克隆项目到本地
```bash
git clone https://github.com/Amdgq/milk-tea-management-system.git
cd milk-tea-management-system
```

2. 启动本地服务器
```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx serve .
```

3. 在浏览器中访问 `http://localhost:8000`

## 项目结构

```
milk-tea-management-system/
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # 脚本文件
└── README.md           # 项目说明
```

## 待开发功能

### 🔐 用户认证系统
- [ ] 管理员登录页面
- [ ] 用户名密码验证
- [ ] 会话管理
- [ ] 登录状态保持

### 📸 产品管理增强
- [ ] 产品图片上传功能
- [ ] 图片预览和管理
- [ ] 产品信息编辑功能
- [ ] 产品分类管理

### 👥 会员管理完善
- [ ] 会员信息编辑功能
- [ ] 会员等级调整
- [ ] 积分充值记录
- [ ] 会员消费历史

### 📦 库存管理系统
- [ ] 添加新库存功能
- [ ] 库存阈值自定义设置
- [ ] 库存预警配置
- [ ] 进货记录管理

### 📊 销售报表可视化
- [ ] Chart.js图表集成
- [ ] 销售趋势图
- [ ] 产品销量饼图
- [ ] 收入统计柱状图

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- GitHub: [@Amdgq](https://github.com/Amdgq)
- 项目链接: [https://github.com/Amdgq/milk-tea-management-system](https://github.com/Amdgq/milk-tea-management-system)

---

⭐ 如果这个项目对您有帮助，请给它一个星标！