import SwiftUI
import AVFoundation

struct HomeView: View {
    @State private var query = ""

    private var results: [Word] {
        let q = query.trimmingCharacters(in: .whitespaces).lowercased()
        guard !q.isEmpty else { return Word.samples }
        return Word.samples.filter {
            $0.vietnamese.lowercased().contains(q)
                || $0.hanzi.contains(q)
                || $0.meaning.contains(q)
        }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    searchField
                    studyCards
                    entryCards
                    wordList
                }
                .padding(.horizontal, 16)
                .padding(.top, 8)
                .padding(.bottom, 24)
            }
            .background(Color(.systemGroupedBackground))
            .navigationTitle("越词斩")
        }
    }

    // MARK: - 查字典搜索框（液态玻璃胶囊）

    private var searchField: some View {
        HStack(spacing: 8) {
            Image(systemName: "magnifyingglass")
                .foregroundStyle(.secondary)
            TextField("查字典：中文 / 越南语", text: $query)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
            if !query.isEmpty {
                Button {
                    query = ""
                } label: {
                    Image(systemName: "xmark.circle.fill")
                        .foregroundStyle(.secondary)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 16)
        .frame(height: 48)
        .glassCapsule()
    }

    // MARK: - 学习 / 复习大卡

    private var studyCards: some View {
        HStack(spacing: 12) {
            bigCard(title: "学习", detail: "Bài 1–16 逐课", systemImage: "book.fill", tint: .blue)
            bigCard(title: "复习", detail: "错题 · 间隔复习", systemImage: "arrow.triangle.2.circlepath", tint: .green)
        }
    }

    private func bigCard(title: String, detail: String, systemImage: String, tint: Color) -> some View {
        Button {
            // TODO: 跳转学习/复习页
        } label: {
            VStack(alignment: .leading, spacing: 10) {
                Image(systemName: systemImage)
                    .font(.title3)
                    .foregroundStyle(tint)
                Text(title)
                    .font(.title3.weight(.semibold))
                    .foregroundStyle(.primary)
                Text(detail)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(16)
            .glassCard()
        }
        .buttonStyle(.plain)
    }

    // MARK: - 汉越词 / AI 课入口

    private var entryCards: some View {
        VStack(spacing: 12) {
            entryRow(title: "汉越词专项", detail: "309 词 · 10 组", systemImage: "character.book.closed.fill", tint: .orange)
            entryRow(title: "AI 课", detail: "12 节场景对话", systemImage: "bubble.left.and.bubble.right.fill", tint: .purple)
        }
    }

    private func entryRow(title: String, detail: String, systemImage: String, tint: Color) -> some View {
        Button {
            // TODO: 跳转对应模块
        } label: {
            HStack(spacing: 12) {
                Image(systemName: systemImage)
                    .foregroundStyle(tint)
                    .frame(width: 28)
                VStack(alignment: .leading, spacing: 2) {
                    Text(title)
                        .font(.body.weight(.medium))
                        .foregroundStyle(.primary)
                    Text(detail)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }
                Spacer()
                Image(systemName: "chevron.right")
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(.tertiary)
            }
            .padding(16)
            .glassCard()
        }
        .buttonStyle(.plain)
    }

    // MARK: - 示例生词（标课号，点喇叭朗读）

    private var wordList: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("生词")
                .font(.headline)

            if results.isEmpty {
                Text("没查到，换个词试试")
                    .foregroundStyle(.secondary)
                    .padding(.vertical, 8)
            } else {
                ForEach(results) { word in
                    wordRow(word)
                }
            }
        }
    }

    private func wordRow(_ word: Word) -> some View {
        HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 8) {
                    Text(word.vietnamese)
                        .font(.body.weight(.semibold))
                    Text(word.lessonLabel)
                        .font(.caption2.weight(.medium))
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2)
                        .background(Color(.tertiarySystemFill), in: Capsule())
                        .foregroundStyle(.secondary)
                }
                Text("\(word.hanzi) · \(word.meaning)")
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
            }
            Spacer()
            Button {
                Speech.shared.speak(word.vietnamese)
            } label: {
                Image(systemName: "speaker.wave.2.fill")
                    .foregroundStyle(Color.accentColor)
            }
            .buttonStyle(.plain)
            .accessibilityLabel("朗读 \(word.vietnamese)")
        }
        .padding(16)
        .glassCard()
    }
}

// MARK: - 朗读（系统越南语语音）

final class Speech {
    static let shared = Speech()
    private let synthesizer = AVSpeechSynthesizer()

    func speak(_ text: String) {
        synthesizer.stopSpeaking(at: .immediate)
        let utterance = AVSpeechUtterance(string: text)
        utterance.voice = AVSpeechSynthesisVoice(language: "vi-VN")
        utterance.rate = 0.45
        synthesizer.speak(utterance)
    }
}

#Preview {
    HomeView()
}
