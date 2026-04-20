# Food Rating App

一个基于 Expo + React Native 的食品配料分析应用。用户可以通过拍照、从相册选择图片，或手动输入配料表，对食品进行基础健康评分，并查看添加剂风险、营养因素和历史记录。

## 功能

- 拍照或从相册导入食品包装图片
- 手动输入配料表文本
- 根据配料、添加剂、营养信息进行健康评分
- 展示风险因素和正向因素
- 查看添加剂详情
- 保存本地分析历史记录
- 内置评分规则测试

## 技术栈

- Expo
- React Native
- TypeScript
- React Navigation
- Zustand
- AsyncStorage

## 项目结构

```text
food-rating-app/
├── App.tsx
├── src/
│   ├── components/    # 复用 UI 组件
│   ├── data/          # 添加剂数据
│   ├── screens/       # 页面
│   ├── services/      # 分析服务
│   ├── stores/        # Zustand 状态管理
│   ├── types/         # 类型定义
│   └── utils/         # 评分与解析逻辑
├── tests/             # 核心规则测试
└── README.md
```

## 本地运行

先安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run start
```

也可以直接启动指定平台：

```bash
npm run ios
npm run android
npm run web
```

## 可用脚本

```bash
npm run start
npm run ios
npm run android
npm run web
npm run typecheck
npm test
```

## 评分逻辑说明

当前评分主要由以下几个维度组成：

- 添加剂风险
- 营养信息
- 加工程度
- 其他正向因素（如有机、非转基因）

核心规则位于：

- `src/utils/scoring.ts`
- `src/data/additives.ts`

## 测试

项目目前为评分逻辑补充了轻量测试，覆盖：

- 从完整包装文本中提取配料
- 忽略产品名和营养成分对评分的污染
- 高风险添加剂识别

运行测试：

```bash
npm test
```

## 当前限制

- 云端 AI 分析接口尚未真正接入，当前仍以 mock 逻辑和本地规则为主
- OCR / 图片识别流程仍是占位实现
- 设置页尚未补齐，`apiKey` 和云端分析开关目前已有状态结构，但还没有完整 UI

## 后续可优化方向

- 接入真实 OCR 服务
- 接入真实 AI 分析 API
- 增加设置页与 API Key 管理
- 完善测试覆盖率
- 优化评分模型与配料识别准确率

## Git 提交流程

日常开发推荐：

```bash
git add .
git commit -m "feat: your change"
git push
```

## License

当前未添加 License，如需开源发布，建议补充 MIT License 或按你的实际需求选择。
