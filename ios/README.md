# 越词斩 iOS 原生版（SwiftUI 骨架）

iOS 26 Liquid Glass 原生骨架：底部 TabBar 是系统液态玻璃（透镜滑动、拖动跟随由系统实现），
首页搜索框和卡片用系统 `glassEffect`。词库/题库/记录还没搬，先看效果和手感。

## 需要什么

- Mac + **Xcode 26**（iOS 26 SDK 才能编译 `glassEffect` / `GlassEffectContainer`）
- iPhone 系统 **iOS 26**
- 你自己的苹果签名证书（自己签名安装）

## 打开项目（二选一）

### 方法一：XcodeGen 生成工程（推荐）

```bash
brew install xcodegen   # 没装才需要
cd yuecizhan-ios
xcodegen generate
open YueCiZhan.xcodeproj
```

### 方法二：手动建工程

1. Xcode 新建 iOS App 工程，Interface 选 SwiftUI，语言 Swift，名字 YueCiZhan
2. 把本目录 `YueCiZhan/` 下的 Swift 文件拖进工程（勾选 Copy items if needed）
3. 删掉模板自带的 `ContentView.swift` 和 App 文件（避免两个 `@main`）
4. Deployment Target 设 iOS 26.0

## 签名并真机运行

1. iPhone 用数据线连 Mac，手机上点「信任」
2. Xcode 打开工程，左侧选中 YueCiZhan target → Signing & Capabilities
3. Team 选你的签名证书对应的团队，Bundle Identifier 改成你证书能签的（默认 `com.tangliwen.yuecizhan`，冲突就改后缀）
4. 顶部设备选你的 iPhone，点 ▶ Run
5. 首次运行若手机提示未信任开发者：设置 → 通用 → VPN 与设备管理 → 信任你的证书

## 文件结构

```
yuecizhan-ios/
├── project.yml                  # XcodeGen 工程配置（部署目标 iOS 26）
├── README.md
└── YueCiZhan/
    ├── YueCiZhanApp.swift       # @main 入口
    ├── Models/
    │   └── Word.swift           # 生词模型 + 示例词条（带课号）
    └── Views/
        ├── RootView.swift       # 底部 TabView（系统液态玻璃 TabBar）
        ├── HomeView.swift       # 首页：查字典/学习复习/汉越词/AI课/生词朗读
        └── GlassStyle.swift     # glassEffect 封装 + 低版本 Material 回退
```

## 说明

- `glassEffect(_:in:)`、`.regular.interactive()`、`GlassEffectContainer(spacing:)` 是 iOS 26 SDK 的真实 API；
  代码里用 `#available(iOS 26.0, *)` 包裹并提供 Material 回退，部署目标 iOS 26 时回退分支不会走。
- TabView 的液态玻璃外观在用 iOS 26 SDK 编译时由系统自动提供，不需要额外代码；
  若想关掉可用 Info.plist 的 `UIDesignRequiresCompatibility`（本项目没开）。
- 示例词条：báo chí（Bài 7）、học tập（Bài 3）、gia đình（Bài 5）、công việc（Bài 14），课号为示例占位，
  搬真实词库时按教材校对。
- 朗读用系统 `AVSpeechSynthesizer` 越南语语音（vi-VN），效果取决于手机语音包；
  后续可换在线河内读音。
- 本骨架未在真机/Xcode 编译验证（生成环境无 Mac），首次打开若有报错把截图发回来修。
