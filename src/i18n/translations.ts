import type { Lang } from '../data/gameData';

export const TRANSLATIONS = {
  en: {
    nav: {
      mechanics: 'Time Sight',
      classes: 'Roster',
      modes: 'Modes & Rank',
      story: 'Lore',
      fairness: 'Fair Play',
      faq: 'FAQ',
      download: 'Download PC',
    },
    hero: {
      badge: 'Windows PC • Free-to-Play',
      titleLine1: 'MASTER TIME.',
      titleLine2: 'COMMAND THE 9×7 GRID.',
      subtitle:
        'Pactkeeper is a 2-player online 2D Strategy RPG built around the Instant Timeline. Pause the battlefield at key moments, chain multi-unit tactics, and compete on a fair server-validated Ranked ladder.',
      ctaPrimary: 'Download Free for PC',
      ctaSub: 'Windows PC',
      ctaSecondary: 'Explore Gallery',
      trust: [
        'Free-to-Play',
        'No Launcher Required',
        'Server-Validated Combat',
        'Google Sign-In',
      ],
      showcaseCaption: 'In-Game Artwork Showcase',
    },
    timeline: {
      eyebrow: 'CORE MECHANIC',
      title: 'Time Sight & Instant Timeline',
      subtitle:
        'Instead of static alternating turns, every unit follows a Speed-driven Step counter. Whenever a unit reaches Step 0, Time Sight pauses the battlefield so you can inspect ranges and execute tactical combinations.',
      stepHint: 'Interactive Preview: Click "Advance 1 Instant" to observe Speed-driven Step progression.',
      advanceBtn: 'Advance 1 Instant',
      resetBtn: 'Reset Timeline',
      readyTag: 'READY — PAUSED INSTANT',
      waitingTag: 'steps left',
      legendMove: 'Blue — Movement Range',
      legendAttack: 'Red — Attack / Skill Range',
      legendBuff: 'Orange — Extended Range (Trinket / Buff)',
      pillars: [
        {
          title: 'Speed-Driven Tempo & TurnClock',
          desc: 'Unit Speed drives how fast each hero reaches Step 0 — agile units like Vess act more often than Osric, with a TurnClock overlay and 10s minimum per turn.',
        },
        {
          title: 'Multi-Action Combinations',
          desc: 'Combine Movement, Instant Class Skills, 1-SP Trinkets (Boots/Heels & range gear), and Weapon Attacks within a single Paused Instant by managing action Step costs.',
        },
        {
          title: 'Full Tactical Transparency',
          desc: 'Both players view exact turn order, HP, SP, Battle Log, Rule Cards, and highlighted action ranges before confirming commands — keeping outcomes purely skill-based.',
        },
      ],
    },
    classes: {
      eyebrow: '7 NAMED UNITS • 6 CLASSES • 12 WEAPONS • 8 TRINKETS',
      title: 'Build Your 5-Unit Tactical Squad',
      subtitle:
        'Assemble 5-unit squads from 7 named heroes — Vess, Osric, Ulf, Tamsin, Corvin, Elowen, and dual-class Rook (Slayer) — with distinct Passives, movement patterns, up to 5-copy weapons, and 1-SP Trinkets.',
      starterBadge: 'Unlocked at Login',
      unlockBadge: 'Collectible / Summon',
      passiveLabel: 'Unique Passive',
      moveLabel: 'Movement Skill (0 SP • Instant)',
      classSkillLabel: 'Class Skill',
      weaponsLabel: 'Swappable Weapons',
      patternToggleMove: 'Movement Pattern',
      patternToggleAttack: 'Weapon Range',
      trinketsTitle: 'Universal Trinkets (4th Equipment Slot)',
      trinketsSub: 'Adjust any unit’s tactical range for 10 Instants at 1 SP — prioritize extended attack reach or mobility.',
    },
    modes: {
      eyebrow: 'COMPETITIVE & CAMPAIGN',
      title: '4 Modes & 7-Tier Ladder',
      subtitle:
        'Every PvP and Story match runs on a dedicated game server, ensuring consistent combat rules and reliable synchronization.',
      list: [
        {
          name: 'Ranked PvP (1v1)',
          tag: 'Elo / LP Competitive',
          desc: 'Battle on the 9×7 board with Elo matchmaking, Match Found unit cards, +24–25 LP wins, Gem rewards, replays, and a 0 LP floor.',
        },
        {
          name: 'Unranked PvP',
          tag: 'Casual Practice',
          desc: 'Test 5-unit squads, dual-class Rook (Slayer) builds, weapons, and Trinkets against live players with zero LP risk.',
        },
        {
          name: 'Friendly Match',
          tag: 'Direct Invite',
          desc: 'Add friends, view online status, chat in real time with the redesigned Friend & Chat UI, and send instant match invites.',
        },
        {
          name: 'Story Map (Ch.0 – Ch.4)',
          tag: '22 Battles vs AI',
          desc: 'Start with the animated Prologue, clear 15 Chapter 0 stages, and advance across the Story Map to Chapter 4.',
        },
      ],
      ladderTitle: 'Climb From Beginner to Union',
      ladderSub: '7 competitive tiers (100 LP each) marking your rise as Pactkeeper across the Divine Eye Realm.',
    },
    story: {
      eyebrow: 'WORLD & LORE',
      title: 'Chronicles of the Divine Eye Realm',
      subtitle:
        'Enter a war-torn realm where anticipating the timeline one Instant ahead decides the outcome of every battle.',
    },
    howItWorks: {
      eyebrow: 'GET STARTED IN MINUTES',
      title: 'How to Start Playing Pactkeeper',
      steps: [
        {
          num: '01',
          title: 'Download the Windows PC Build',
          desc: 'Download the latest Windows PC .zip package, extract it to any folder, and run PACTKEEPER.exe directly without an external launcher.',
        },
        {
          num: '02',
          title: 'Sign In & Name Your Pactkeeper',
          desc: 'Authenticate quickly with Google, enter your Commander name, watch the 4-slide animated Prologue, and receive 5 starter units, 6 weapons, and 3 Trinkets.',
        },
        {
          num: '03',
          title: 'Explore the Story Map & Enter PvP',
          desc: 'Complete Chapter 0’s tactical puzzles & menu lessons with Commander Reinhardt, pick your representative unit, and queue for 1v1 Ranked.',
        },
      ],
    },
    fairness: {
      eyebrow: 'FAIR PLAY & ARCHITECTURE',
      title: 'Fair Play & Server Validation',
      subtitle:
        'Built on a dedicated server-authoritative architecture to keep every PvP and Story match consistent, transparent, and fair.',
      cards: [
        {
          title: 'Equal Combat Rules',
          desc: 'Purchases never alter combat rules. Every class, skill, and passive is identical for all players, with 5 starter units free at login.',
        },
        {
          title: 'Transparent Summons & Quests',
          desc: 'Earn Gems via Daily/Weekly Quests (7-day Mailbox), 7-Day Login, and Win-10 Elowen milestone. 80-pull unit pity & Rate-Up guarantee.',
        },
        {
          title: 'Dedicated Match Validation',
          desc: 'Each match runs on an isolated dedicated server that validates every movement, passive trigger, and damage calculation.',
        },
        {
          title: '60-Second Match Reconnect',
          desc: 'If your connection drops, reopen the client within 60 seconds to restore the live match state directly from the server.',
        },
      ],
      topupNote: 'Optional VND Gem top-up is processed securely via PayOS VietQR.',
      topupBtn: 'Open Top-Up Portal',
      policyBtn: 'Fair Play & Anti-Cheat Policy',
    },
    faq: {
      eyebrow: 'SPECS & FAQ',
      title: 'System Requirements & FAQ',
      specsTitle: 'Windows PC Requirements',
      specs: [
        { label: 'Operating System', value: 'Windows 10 / 11 (64-bit)' },
        { label: 'Package Format', value: 'Portable .zip (No Installer Required)' },
        { label: 'Engine', value: 'Unity 6 (2D PC Client)' },
        { label: 'Controls', value: 'Left-Click (Action) & Right-Click (Inspect)' },
        { label: 'Network', value: 'Stable Broadband Internet (Online Sync)' },
        { label: 'Account', value: 'Google Account Sign-In' },
      ],
      items: [
        {
          q: 'Is Pactkeeper free to play?',
          a: 'Yes. Both the Story Map (Ch.0 – Ch.4, 22 battles) and Ranked 1v1 PvP are free to play. New accounts start with 5 units (Vess, Osric, Ulf, Tamsin, Corvin), 6 weapons, and 3 Trinkets, while Elowen (Druid) and Rook (Slayer) can be unlocked via quests or in-game Gems.',
        },
        {
          q: 'How long do PvP matches and Chapter 0 take?',
          a: 'An average 1v1 PvP match lasts 15–30 minutes (with a minimum 10-second turn guarantee, 15-second base timer, and 200-second overtime reserve). Chapter 0 is split into 15 short Story Map stages (12 tactical puzzles + 3 menu lessons) you can clear at your own pace.',
        },
        {
          q: 'How do Gacha Pity and Daily/Weekly Quests work?',
          a: 'Each player has an individual pity counter: 80 pulls guarantee a unit following the banner’s odds, and if you miss the Rate-Up unit, your next unit pull is guaranteed to be Rate-Up. Daily & Weekly Quests grant Gems, and any unclaimed quest rewards are automatically sent to your Mailbox for 7 days.',
        },
        {
          q: 'Can I play with friends?',
          a: 'Yes. Add friends in the redesigned social panel, check online availability, chat in real time, showcase your representative unit, and send Friendly Match invitations.',
        },
        {
          q: 'What happens if my connection drops mid-match?',
          a: 'Pactkeeper preserves your match for 60 seconds. Relaunching the game within this window automatically synchronizes the current board state from the server.',
        },
        {
          q: 'Are mobile or macOS versions available?',
          a: 'Pactkeeper is currently built for Windows PC (Unity 6) with mouse-driven tactical controls. Additional platforms may be evaluated in future releases.',
        },
      ],
    },
    finalCta: {
      title: 'Ready to Forge Your Pact?',
      subtitle: 'Download the Windows PC client and test your tactical mastery on the 9×7 battlefield.',
      btn: 'Download Pactkeeper for PC',
    },
    footer: {
      tagline: 'A 2D tactical PvP Strategy RPG with server-validated combat.',
      healthNotice: 'Rated 12+. Playing for more than 180 minutes per day may negatively affect your health.',
      capstone: 'FPT University — SEP490 Capstone Project • Group GFA26SE91 • Project FA26SE046',
      team: 'Studio Game Pactkeeper: Nguyen Bach Hiep, Le Vu Van, Vo Hoang Thang, Le Cao Khanh Hoang, Le Nguyen Tuan Khoa',
      supervisor: 'Supervisor: Pham Thanh Tri',
      rights: '© 2026 Pactkeeper / Studio Game Pactkeeper. Built for SEP490.',
      legalTerms: 'Terms of Service',
      legalPrivacy: 'Privacy Policy',
      legalFairPlay: 'Fair Play & Anti-Cheat',
    },
    downloadModal: {
      title: 'Download Pactkeeper (Windows PC)',
      version: 'Windows PC Client (.zip)',
      versionPrefix: 'Latest Release',
      minSupportedLabel: 'Min',
      updatedLabel: 'Updated',
      checkingMsg: 'Checking latest release from the game server...',
      readyMsg: 'Your direct download link is verified and ready.',
      noLinkMsg:
        'The download package is currently being updated. Please check back shortly.',
      patchNotesTitle: 'Patch Notes:',
      stepsTitle: 'Quick Install Guide:',
      steps: [
        'Download and extract the .zip package to any folder on Windows 10/11.',
        'Run PACTKEEPER.exe directly — no separate installer required.',
        'Sign in with Google and complete Chapter 0 to unlock Ranked PvP.',
      ],
      legalPrefix: 'By downloading and playing Pactkeeper, you agree to our',
      legalAnd: 'and',
      legalSuffix: '.',
      directBtn: 'Start Download Now',
      closeBtn: 'Close',
    },
  },
  vi: {
    nav: {
      mechanics: 'Time Sight',
      classes: 'Tướng & Hệ',
      modes: 'Chế Độ & Rank',
      story: 'Cốt Truyện',
      fairness: 'Công Bằng',
      faq: 'Hỏi Đáp',
      download: 'Tải Game PC',
    },
    hero: {
      badge: 'Windows PC • Miễn Phí',
      titleLine1: 'LÀM CHỦ THỜI GIAN.',
      titleLine2: 'ĐỊNH ĐOẠT BÀN CỜ 9×7.',
      subtitle:
        'Pactkeeper là tựa game 2D Chiến Thuật RPG 1v1 trực tuyến xoay quanh Dòng thời gian Instant. Đóng băng trận đấu tại các nhịp quyết định, phối hợp đội hình 5 tướng và thi đấu công bằng trên máy chủ chuyên biệt.',
      ctaPrimary: 'Tải Miễn Phí Cho PC',
      ctaSub: 'Windows PC',
      ctaSecondary: 'Xem Thư Viện Ảnh',
      trust: [
        'Miễn Phí Trải Nghiệm',
        'Giải Nén Chơi Ngay',
        'Xác Thực Phía Máy Chủ',
        'Đăng Nhập Google',
      ],
      showcaseCaption: 'Trình chiếu hình ảnh trong game',
    },
    timeline: {
      eyebrow: 'CƠ CHẾ CỐT LÕI',
      title: 'Thời Nhãn & Dòng Thời Gian',
      subtitle:
        'Thay cho cơ chế luân phiên lượt truyền thống, mỗi tướng sở hữu bộ đếm Step theo chỉ số Speed. Khi một tướng chạm Step 0, Thời Nhãn đóng băng chiến trường để bạn quan sát tầm đánh và triển khai chuỗi chiến thuật.',
      stepHint: 'Xem trước tương tác: Nhấn "Tiến 1 Instant" để theo dõi bộ đếm Step thay đổi theo chỉ số Speed.',
      advanceBtn: 'Tiến 1 Instant',
      resetBtn: 'Đặt lại Timeline',
      readyTag: 'SẴN SÀNG — PAUSED INSTANT',
      waitingTag: 'step nữa',
      legendMove: 'Xanh Dương — Phạm Vi Di Chuyển',
      legendAttack: 'Đỏ — Phạm Vi Tấn Công / Kỹ Năng',
      legendBuff: 'Cam — Phạm Vi Mở Rộng (Trinket / Buff)',
      pillars: [
        {
          title: 'Nhịp Độ Speed & TurnClock',
          desc: 'Chỉ số Speed quyết định tần suất tướng chạm Step 0 — tướng cơ động như Vess hành động nhanh hơn Osric, kèm TurnClock và tối thiểu 10 giây mỗi lượt.',
        },
        {
          title: 'Phối Hợp Đa Hành Động',
          desc: 'Kết hợp Di chuyển, Kỹ năng Hệ, Trinket 1 SP (Boots/Heels & phụ kiện tầm đánh) và Tấn công vũ khí trong cùng một Paused Instant thông qua việc cân đối chi phí Step.',
        },
        {
          title: 'Thông Tin Chiến Thuật Minh Bạch',
          desc: 'Cả hai người chơi đều quan sát đầy đủ thứ tự hành động, HP, SP, Battle Log, Thẻ luật chơi (Rule Cards) và vùng ảnh hưởng trước khi xác nhận lệnh — đề cao tư duy chiến thuật.',
        },
      ],
    },
    classes: {
      eyebrow: '7 NHÂN VẬT • 6 HỆ • 12 VŨ KHÍ • 8 TRINKET',
      title: 'Xây Dựng Đội Hình 5 Tướng Chiến Thuật',
      subtitle:
        'Tùy biến đội hình 5 tướng từ 7 nhân vật có danh tính riêng — Vess, Osric, Ulf, Tamsin, Corvin, Elowen và tướng đa hệ Rook (Slayer) — cùng nội tại độc quyền, vũ khí tối đa 5 bản sao và Trinket 1 SP.',
      starterBadge: 'Mở Khóa Khi Đăng Nhập',
      unlockBadge: 'Sưu Tầm / Triệu Hồi',
      passiveLabel: 'Nội Tại Độc Quyền',
      moveLabel: 'Kỹ Năng Di Chuyển (0 SP • Instant)',
      classSkillLabel: 'Kỹ Năng Hệ',
      weaponsLabel: 'Vũ Khí Chuyển Đổi',
      patternToggleMove: 'Sơ Đồ Di Chuyển',
      patternToggleAttack: 'Phạm Vi Vũ Khí',
      trinketsTitle: 'Trang Bị Trinket Đa Dụng (Ô Trang Bị Thứ 4)',
      trinketsSub: 'Điều chỉnh phạm vi tác động của tướng trong 10 Instant với 1 SP — ưu tiên mở rộng tầm đánh hoặc tăng độ cơ động.',
    },
    modes: {
      eyebrow: 'ĐẤU TRƯỜNG & CHIẾN DỊCH',
      title: '4 Chế Độ & 7 Bậc Xếp Hạng',
      subtitle:
        'Mọi trận đấu PvP và Cốt truyện đều vận hành trên máy chủ chuyên biệt (Dedicated Server), đảm bảo luật chơi đồng nhất và đồng bộ ổn định.',
      list: [
        {
          name: 'Ranked PvP (1v1)',
          tag: 'Đấu Hạng Elo / LP',
          desc: 'Thi đấu 1v1 trên bàn cờ 9×7 với ghép trận Elo, thẻ Tướng đại diện, +24–25 LP & Gem thưởng, Replay và sàn 0 LP.',
        },
        {
          name: 'Unranked PvP',
          tag: 'Đấu Thường',
          desc: 'Thử nghiệm đội hình 5 tướng, Rook (Slayer) đa hệ, vũ khí và Trinket với người chơi thật mà không mất điểm Rank.',
        },
        {
          name: 'Friendly Match',
          tag: 'Mời Bạn Trực Tiếp',
          desc: 'Kết bạn, xem trạng thái online, chat thời gian thực với giao diện Friend & Chat mới và mời đấu giao hữu ngay.',
        },
        {
          name: 'Story Map (Ch.0 – Ch.4)',
          tag: '22 Trận Đấu AI',
          desc: 'Mở màn bằng Prologue hoạt ảnh, vượt 15 màn Chương 0 và tiến bước trên Story Map tới Chương 4.',
        },
      ],
      ladderTitle: 'Chinh Phục 7 Bậc Rank Từ Beginner Đến Union',
      ladderSub: '7 bậc xếp hạng (100 LP mỗi bậc) đánh dấu hành trình khẳng định bản lĩnh Pactkeeper của bạn tại Divine Eye Realm.',
    },
    story: {
      eyebrow: 'THẾ GIỚI & CỐT TRUYỆN',
      title: 'Biên Niên Sử Divine Eye Realm',
      subtitle:
        'Khám phá vùng đất chiến loạn nơi khả năng đọc trước dòng thời gian một nhịp Instant quyết định cục diện trận chiến.',
    },
    howItWorks: {
      eyebrow: 'BẮT ĐẦU TRONG VÀI PHÚT',
      title: 'Hướng Dẫn Bắt Đầu Với Pactkeeper',
      steps: [
        {
          num: '01',
          title: 'Tải Bản Cài Đặt Windows PC',
          desc: 'Tải gói cài đặt Windows PC (.zip) mới nhất, giải nén vào thư mục bất kỳ và chạy trực tiếp PACTKEEPER.exe không cần trình khởi chạy phụ.',
        },
        {
          num: '02',
          title: 'Đăng Nhập & Đặt Tên Pactkeeper',
          desc: 'Xác thực nhanh qua Google, đặt tên chỉ huy, thưởng thức Prologue 4 cảnh hoạt ảnh và nhận ngay 5 tướng khởi đầu, 6 vũ khí cùng 3 Trinket.',
        },
        {
          num: '03',
          title: 'Khám Phá Story Map & Vào PvP',
          desc: 'Hoàn tất các màn puzzle & bài học menu Chương 0 cùng Chỉ huy Reinhardt, chọn Tướng đại diện và tham gia đấu hạng 1v1.',
        },
      ],
    },
    fairness: {
      eyebrow: 'CÔNG BẰNG & KIẾN TRÚC HỆ THỐNG',
      title: 'Công Bằng & Xác Thực Máy Chủ',
      subtitle:
        'Xây dựng trên kiến trúc máy chủ chuyên biệt (Server-Authoritative), đảm bảo tính minh bạch và công bằng cho mọi trận đấu.',
      cards: [
        {
          title: 'Luật Chiến Đấu Đồng Nhất',
          desc: 'Giao dịch trong game không thay đổi luật chiến đấu. Mọi tướng, kỹ năng và nội tại cân bằng đồng nhất với 5 tướng tặng sẵn.',
        },
        {
          title: 'Triệu Hồi & Nhiệm Vụ Minh Bạch',
          desc: 'Nhận Gem từ Nhiệm vụ Ngày/Tuần (Mailbox 7 ngày), Đăng nhập 7 ngày & mốc Thắng 10 → Elowen. Pity 80 lượt & bảo hiểm Rate-Up.',
        },
        {
          title: 'Máy Chủ Chuyên Biệt Bảo Mật',
          desc: 'Mỗi trận đấu vận hành trên một phiên máy chủ độc lập nhằm xác thực toàn bộ nước đi, thứ tự kích hoạt nội tại và tính toán sát thương.',
        },
        {
          title: 'Kết Nối Lại Trong 60 Giây',
          desc: 'Khi kết nối bị gián đoạn giữa trận, bạn chỉ cần mở lại ứng dụng trong vòng 60 giây để đồng bộ nguyên trạng bàn cờ từ máy chủ.',
        },
      ],
      topupNote: 'Cổng nạp Gem bằng VND tùy chọn được xử lý an toàn qua PayOS VietQR.',
      topupBtn: 'Mở Cổng Nạp Gem',
      policyBtn: 'Chính Sách Chơi Công Bằng & Bảo Mật',
    },
    faq: {
      eyebrow: 'CẤU HÌNH & GIẢI ĐÁP',
      title: 'Yêu Cầu Hệ Thống & Câu Hỏi Thường Gặp',
      specsTitle: 'Cấu Hình Windows PC',
      specs: [
        { label: 'Hệ Điều Hành', value: 'Windows 10 / 11 (64-bit)' },
        { label: 'Định Dạng', value: 'Gói .zip giải nén chạy trực tiếp (Không cần cài đặt)' },
        { label: 'Nền Tảng', value: 'Unity 6 (Phiên bản 2D dành cho PC)' },
        { label: 'Điều Khiển', value: 'Chuột Trái (Thao tác) & Chuột Phải (Xem thông tin)' },
        { label: 'Kết Nối', value: 'Internet ổn định (Đồng bộ PvP & Cốt truyện)' },
        { label: 'Tài Khoản', value: 'Đăng nhập bằng tài khoản Google' },
      ],
      items: [
        {
          q: 'Pactkeeper có miễn phí không?',
          a: 'Có. Cả Bản đồ Chiến dịch (Ch.0 – Ch.4, 22 trận) và Đấu hạng 1v1 PvP đều miễn phí. Tài khoản mới được tặng sẵn 5 tướng (Vess, Osric, Ulf, Tamsin, Corvin), 6 vũ khí và 3 Trinket; Elowen (Druid) và Rook (Slayer) có thể mở khóa qua nhiệm vụ hoặc Gem trong game.',
        },
        {
          q: 'Thời lượng trung bình của một trận PvP và Chương 0 là bao lâu?',
          a: 'Trung bình một trận PvP kéo dài 15–30 phút (đảm bảo tối thiểu 10 giây mỗi lượt, 15 giây cơ bản và quỹ 200 giây Overtime). Chương 0 được chia thành 15 màn ngắn trên Story Map (12 puzzle chiến thuật + 3 bài học menu) để bạn làm quen theo nhịp riêng.',
        },
        {
          q: 'Cơ chế Pity Gacha và Nhiệm vụ Ngày/Tuần hoạt động thế nào?',
          a: 'Mỗi người chơi có bộ đếm Pity riêng: mốc 80 lượt đảm bảo nhận 1 tướng theo tỷ lệ banner, và nếu lệch Rate-Up thì tướng tiếp theo chắc chắn là tướng Rate-Up. Nhiệm vụ Ngày & Tuần tặng Gem định kỳ; quà chưa nhận sẽ tự động gửi vào Hộp thư (Mailbox) và lưu trong 7 ngày.',
        },
        {
          q: 'Tôi có thể thi đấu cùng bạn bè không?',
          a: 'Có. Bạn có thể kết bạn trong danh sách xã hội mới, xem trạng thái trực tuyến, trò chuyện thời gian thực, trưng bày Tướng đại diện và gửi lời mời Friendly Match.',
        },
        {
          q: 'Điều gì xảy ra nếu kết nối bị gián đoạn giữa trận?',
          a: 'Hệ thống lưu giữ phiên đấu trong 60 giây. Khi mở lại ứng dụng trong khoảng thời gian này, hệ thống sẽ tự động đồng bộ lại trạng thái bàn cờ hiện tại từ máy chủ.',
        },
        {
          q: 'Game đã hỗ trợ điện thoại hoặc macOS chưa?',
          a: 'Hiện tại Pactkeeper được tối ưu cho Windows PC (Unity 6) với thao tác chuột Trái/Phải. Các nền tảng khác sẽ được xem xét trong các giai đoạn phát triển tiếp theo.',
        },
      ],
    },
    finalCta: {
      title: 'Sẵn Sàng Lập Giao Ước?',
      subtitle: 'Tải phiên bản Windows PC và thể hiện tư duy chiến thuật của bạn trên bàn cờ 9×7.',
      btn: 'Tải Pactkeeper Cho PC',
    },
    footer: {
      tagline: 'Game 2D Chiến Thuật PvP với cơ chế xác thực hoàn toàn phía máy chủ.',
      healthNotice: 'Dành cho người chơi từ 12 tuổi trở lên. Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe.',
      capstone: 'Đại học FPT — Đồ án tốt nghiệp SEP490 • Nhóm GFA26SE91 • Mã dự án FA26SE046',
      team: 'Studio Game Pactkeeper: Nguyễn Bách Hiệp, Lê Vũ Văn, Võ Hoàng Thắng, Lê Cao Khánh Hoàng, Lê Nguyễn Tuấn Khoa',
      supervisor: 'Giảng viên hướng dẫn: Phạm Thành Trí',
      rights: '© 2026 Pactkeeper / Studio Game Pactkeeper. Đồ án SEP490.',
      legalTerms: 'Điều Khoản Sử Dụng',
      legalPrivacy: 'Chính Sách Bảo Mật',
      legalFairPlay: 'Chơi Công Bằng & Bảo Mật',
    },
    downloadModal: {
      title: 'Tải Pactkeeper (Windows PC)',
      version: 'Bản cài đặt Windows PC (.zip)',
      versionPrefix: 'Phiên bản mới nhất',
      minSupportedLabel: 'Tối thiểu',
      updatedLabel: 'Cập nhật',
      checkingMsg: 'Đang kiểm tra phiên bản mới nhất từ máy chủ...',
      readyMsg: 'Đường dẫn tải trực tiếp đã được xác thực và sẵn sàng.',
      noLinkMsg:
        'Gói tải hiện đang được cập nhật. Vui lòng quay lại sau ít phút.',
      patchNotesTitle: 'Ghi chú phiên bản (Patch Notes):',
      stepsTitle: 'Hướng dẫn cài đặt nhanh:',
      steps: [
        'Tải và giải nén gói game (.zip) vào thư mục bất kỳ trên Windows 10/11.',
        'Chạy trực tiếp file PACTKEEPER.exe — không cần cài đặt phụ trợ.',
        'Đăng nhập bằng Google và hoàn thành Chương 0 để mở khóa Đấu hạng PvP.',
      ],
      legalPrefix: 'Khi tải xuống và trải nghiệm Pactkeeper, bạn đồng ý với',
      legalAnd: 'và',
      legalSuffix: 'của chúng tôi.',
      directBtn: 'Bắt Đầu Tải Xuống',
      closeBtn: 'Đóng',
    },
  },
} as const;

export type TranslationDict = (typeof TRANSLATIONS)[Lang];
