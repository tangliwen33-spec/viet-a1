import SwiftUI

/// Liquid Glass 封装。
/// - iOS 26+：用系统 `glassEffect`（真液态玻璃，折射+动态高光）。
/// - iOS 26 以下：回退到系统 Material 毛玻璃。
/// 部署目标设为 iOS 26 时，可直接删掉回退分支。
extension View {
    /// 胶囊形玻璃（搜索框、按钮）
    @ViewBuilder
    func glassCapsule() -> some View {
        if #available(iOS 26.0, *) {
            self.glassEffect(.regular.interactive(), in: .capsule)
        } else {
            self.background(.ultraThinMaterial, in: Capsule())
        }
    }

    /// 卡片形玻璃（大圆角矩形）
    @ViewBuilder
    func glassCard(cornerRadius: CGFloat = 20) -> some View {
        if #available(iOS 26.0, *) {
            self.glassEffect(.regular, in: .rect(cornerRadius: cornerRadius))
        } else {
            self.background(
                .regularMaterial,
                in: RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
            )
        }
    }
}

/// 一组相邻玻璃元素的外层容器示例（iOS 26+ 用 GlassEffectContainer 统一渲染/融合）。
/// 首页暂时没用到，之后做浮动工具栏时用它包住按钮组。
struct GlassGroup<Content: View>: View {
    var spacing: CGFloat = 16
    @ViewBuilder var content: Content

    var body: some View {
        if #available(iOS 26.0, *) {
            GlassEffectContainer(spacing: spacing) {
                content
            }
        } else {
            content
        }
    }
}
