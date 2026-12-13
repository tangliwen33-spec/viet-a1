import Foundation

struct Word: Identifiable, Hashable {
    let id = UUID()
    let vietnamese: String
    let hanzi: String        // 汉字词
    let sinoVietnamese: String // 汉越读音
    let meaning: String
    let lesson: Int?         // Bài 几课，nil = 常用

    var lessonLabel: String {
        if let lesson { return "Bài \(lesson)" }
        return "常用"
    }

    static let samples: [Word] = [
        Word(vietnamese: "báo chí", hanzi: "报纸", sinoVietnamese: "báo chí", meaning: "报纸、报刊", lesson: 7),
        Word(vietnamese: "học tập", hanzi: "学习", sinoVietnamese: "học tập", meaning: "学习", lesson: 3),
        Word(vietnamese: "gia đình", hanzi: "家庭", sinoVietnamese: "gia đình", meaning: "家庭", lesson: 5),
        Word(vietnamese: "công việc", hanzi: "工作", sinoVietnamese: "công việc", meaning: "工作、事情", lesson: 14),
    ]
}
