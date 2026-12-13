import SwiftUI

/// 根视图：底部 TabView。
/// iOS 26 SDK 编译时，系统 TabBar 自动采用 Liquid Glass 液态玻璃，
/// 选中透镜滑动、拖动跟随都是系统行为，不需要自己实现。
struct RootView: View {
    var body: some View {
        TabView {
            Tab("首页", systemImage: "house.fill") {
                HomeView()
            }
            Tab("学习", systemImage: "book.fill") {
                PlaceholderView(title: "学习", subtitle: "按 Bài 1–16 逐课学习")
            }
            Tab("复习", systemImage: "arrow.triangle.2.circlepath") {
                PlaceholderView(title: "复习", subtitle: "错题本与间隔复习")
            }
            Tab("我的", systemImage: "person.fill") {
                PlaceholderView(title: "我的", subtitle: "记录、导出与设置")
            }
        }
    }
}

struct PlaceholderView: View {
    let title: String
    let subtitle: String

    var body: some View {
        NavigationStack {
            VStack(spacing: 8) {
                Text(title)
                    .font(.title2.weight(.semibold))
                Text(subtitle)
                    .foregroundStyle(.secondary)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Color(.systemGroupedBackground))
            .navigationTitle(title)
        }
    }
}

#Preview {
    RootView()
}
