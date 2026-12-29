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
      title: 'Time Sight & The Instant Timeline',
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
          title: 'Speed-Driven Tempo',
          desc: 'Unit Speed determines how quickly each character reaches Step 0. Agile roles such as Assassin (135 SPD) act more frequently than frontline Tanks (100 SPD).',
        },
        {
          title: 'Multi-Action Combinations',
          desc: 'Combine Movement, Instant Class Skills, and Weapon Attacks within a single Paused Instant by managing action Step costs.',
        },
        {
          title: 'Full Tactical Transparency',
          desc: 'Both players view exact turn order, HP, SP, and highlighted action ranges before confirming commands — keeping outcomes skill-based.',
        },
      ],
    },
    classes: {
      eyebrow: '7 UNITS • 6 CLASSES • 12 WEAPONS • 8 TRINKETS',
      title: 'Build Your 5-Unit Tactical Squad',
      subtitle:
        'Assemble 5-unit squads from 7 characters across 6 tactical classes — including the dual-class Slayer (Warrior / Tank) — with distinct Passives, movement patterns, weapons, and Trinkets.',
      starterBadge: 'Unlocked at Login',
      unlockBadge: 'Collectible / Summon',
      passiveLabel: 'Unique Passive',
      moveLabel: 'Movement Skill (0 SP • Instant)',
      classSkillLabel: 'Class Skill',
      weaponsLabel: 'Swappable Weapons',
      patternToggleMove: 'Movement Pattern',
      patternToggleAttack: 'Weapon Range',
      trinketsTitle: 'Universal Trinkets (4th Equipment Slot)',
      trinketsSub: 'Adjust any unit’s tactical range for 10 Instants — prioritize extended attack reach or mobility.',
    },
    modes: {
      eyebrow: 'COMPETITIVE & CAMPAIGN',
      title: '4 Game Modes & 7-Tier Ranked Ladder',
      subtitle:
        'Every PvP and Story match runs on a dedicated game server, ensuring consistent combat rules and reliable synchronization.',
      list: [
        {
          name: 'Ranked PvP (1v1)',
          tag: 'Elo / LP Competitive',
          desc: 'Compete on the 9×7 tactical board with Elo-based matchmaking, +24–25 LP per victory, match replays, and a 0 LP floor.',
        },
        {
          name: 'Unranked PvP',
          tag: 'Casual Practice',
          desc: 'Practice 5-unit compositions, dual-class Slayer builds, weapon loadouts, and Trinket setups against live players without LP risk.',
        },
        {
          name: 'Friendly Match',
          tag: 'Direct Invite',
          desc: 'Add friends, view online status, chat in real time, and send direct Friendly Match invitations.',
        },
        {
          name: 'Story Campaign (Ch.0 – Ch.4)',
          tag: 'PvE vs Server AI',
          desc: 'Follow Varek and Commander Reinhardt from Chapter 0 to Chapter 4: Throne of the Eclipse against tactical server AI.',
        },
      ],
      ladderTitle: 'Climb From Beginner to Union',
      ladderSub: '7 competitive tiers (100 LP each) representing Varek’s progression across the Divine Eye Realm.',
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
          title: 'Sign In with Google',
          desc: 'Authenticate quickly with your Google account and immediately receive 5 starter units, 6 weapons, and 3 Trinkets.',
        },
        {
          num: '03',
          title: 'Complete Chapter 0 & Enter PvP',
          desc: 'Finish the guided Chapter 0 tutorial with Commander Reinhardt, customize your 5-unit squad, and queue for 1v1 Ranked.',
        },
      ],
    },
    fairness: {
      eyebrow: 'FAIR PLAY & ARCHITECTURE',
      title: 'Fair Competition. Server-Validated Combat.',
      subtitle:
        'Built on a dedicated server-authoritative architecture to keep every PvP and Story match consistent, transparent, and fair.',
      cards: [
        {
          title: 'Equal Combat Rules',
          desc: 'In-game purchases never alter combat mechanics. All classes, skills, and passives follow identical rules for every player, with 5 starter units unlocked immediately.',
        },
        {
          title: 'Transparent Summons & Rewards',
          desc: 'Earn Gems through milestone quests (Win 3 matches → 500 Gems; Win 10 matches → Druid unit). Summon rates are published transparently with an 80-pull Pity guarantee.',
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
          a: 'Yes. Both the Story Campaign (Ch.0 – Ch.4) and Ranked 1v1 PvP are free to play. New accounts start with 5 units, 6 weapons, and 3 Trinkets, while Druid and Slayer can be unlocked via quests or in-game Gems.',
        },
        {
          q: 'How long does an average PvP match take?',
          a: 'An average 1v1 PvP match lasts 15–30 minutes (with a 15-second turn timer per ready unit and a 200-second overtime reserve). The Chapter 0 tutorial takes 2–5 minutes.',
        },
        {
          q: 'Can I play with friends?',
          a: 'Yes. Add friends in the social panel, check online availability, chat in real time, and send Friendly Match invitations.',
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
      title: 'Thời Nhãn & Dòng Thời Gian Instant',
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
          title: 'Nhịp Độ Theo Chỉ Số Speed',
          desc: 'Chỉ số Speed quyết định tần suất tướng chạm Step 0. Các tướng cơ động như Sát Thủ (135 SPD) hành động thường xuyên hơn nhóm Đỡ Đòn tuyến đầu (100 SPD).',
        },
        {
          title: 'Phối Hợp Đa Hành Động',
          desc: 'Kết hợp Di chuyển, Kỹ năng Hệ và Tấn công vũ khí trong cùng một Paused Instant thông qua việc cân đối chi phí Step.',
        },
        {
          title: 'Thông Tin Chiến Thuật Minh Bạch',
          desc: 'Cả hai người chơi đều quan sát đầy đủ thứ tự hành động, HP, SP và vùng ảnh hưởng trước khi xác nhận lệnh — đề cao tư duy chiến thuật.',
        },
      ],
    },
    classes: {
      eyebrow: '7 TƯỚNG • 6 HỆ • 12 VŨ KHÍ • 8 TRINKET',
      title: 'Xây Dựng Đội Hình 5 Tướng Chiến Thuật',
      subtitle:
        'Tùy biến đội hình 5 tướng từ 7 nhân vật thuộc 6 hệ chiến thuật — bao gồm tướng đa hệ Slayer (Warrior / Tank) — với nội tại riêng, sơ đồ di chuyển đặc trưng, vũ khí và Trinket linh hoạt.',
      starterBadge: 'Mở Khóa Khi Đăng Nhập',
      unlockBadge: 'Sưu Tầm / Triệu Hồi',
      passiveLabel: 'Nội Tại Độc Quyền',
      moveLabel: 'Kỹ Năng Di Chuyển (0 SP • Instant)',
      classSkillLabel: 'Kỹ Năng Hệ',
      weaponsLabel: 'Vũ Khí Chuyển Đổi',
      patternToggleMove: 'Sơ Đồ Di Chuyển',
      patternToggleAttack: 'Phạm Vi Vũ Khí',
      trinketsTitle: 'Trang Bị Trinket Đa Dụng (Ô Trang Bị Thứ 4)',
      trinketsSub: 'Điều chỉnh phạm vi tác động của tướng trong 10 Instant — ưu tiên mở rộng tầm đánh hoặc tăng độ cơ động.',
    },
    modes: {
      eyebrow: 'ĐẤU TRƯỜNG & CHIẾN DỊCH',
      title: '4 Chế Độ Chơi & Hệ Thống 7 Bậc Rank',
      subtitle:
        'Mọi trận đấu PvP và Cốt truyện đều vận hành trên máy chủ chuyên biệt (Dedicated Server), đảm bảo luật chơi đồng nhất và đồng bộ ổn định.',
      list: [
        {
          name: 'Ranked PvP (1v1)',
          tag: 'Đấu Hạng Elo / LP',
          desc: 'Thi đấu 1v1 trên bàn cờ 9×7 với cơ chế ghép trận theo Elo, nhận +24–25 LP mỗi trận thắng, hỗ trợ xem lại Replay và bảo vệ sàn 0 LP.',
        },
        {
          name: 'Unranked PvP',
          tag: 'Đấu Thường Luyện Tập',
          desc: 'Thử nghiệm đội hình 5 tướng, lối chơi Slayer đa hệ, trang bị vũ khí và Trinket với người chơi thật mà không ảnh hưởng điểm Rank.',
        },
        {
          name: 'Friendly Match',
          tag: 'Mời Bạn Trực Tiếp',
          desc: 'Kết bạn, theo dõi trạng thái trực tuyến, trò chuyện thời gian thực và gửi lời mời đấu giao hữu ngay lập tức.',
        },
        {
          name: 'Story Campaign (Ch.0 – Ch.4)',
          tag: 'PvE Đấu AI Máy Chủ',
          desc: 'Đồng hành cùng Varek và Chỉ huy Reinhardt từ Chương 0 đến Chương 4: Ngai Vàng Nhật Thực đối đầu đội hình AI chiến thuật.',
        },
      ],
      ladderTitle: 'Chinh Phục 7 Bậc Rank Từ Beginner Đến Union',
      ladderSub: '7 bậc xếp hạng (100 LP mỗi bậc) gắn liền với hành trình thống nhất Divine Eye Realm của Varek.',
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
          title: 'Đăng Nhập Bằng Google',
          desc: 'Xác thực nhanh qua tài khoản Google và nhận ngay 5 tướng khởi đầu, 6 vũ khí cùng 3 Trinket để sẵn sàng trải nghiệm.',
        },
        {
          num: '03',
          title: 'Hoàn Thành Chương 0 & Vào PvP',
          desc: 'Hoàn tất màn hướng dẫn Chương 0 cùng Chỉ huy Reinhardt, thiết lập đội hình 5 tướng và tham gia đấu hạng 1v1.',
        },
      ],
    },
    fairness: {
      eyebrow: 'CÔNG BẰNG & KIẾN TRÚC HỆ THỐNG',
      title: 'Thi Đấu Công Bằng. Xác Thực Phía Máy Chủ.',
      subtitle:
        'Xây dựng trên kiến trúc máy chủ chuyên biệt (Server-Authoritative), đảm bảo tính minh bạch và công bằng cho mọi trận đấu.',
      cards: [
        {
          title: 'Luật Chiến Đấu Đồng Nhất',
          desc: 'Các giao dịch trong game không làm thay đổi cơ chế chiến đấu. Mọi lớp tướng, kỹ năng và nội tại đều cân bằng đồng nhất với 5 tướng tặng sẵn ngay khi đăng nhập.',
        },
        {
          title: 'Triệu Hồi & Phần Thưởng Minh Bạch',
          desc: 'Tích lũy Gem qua chuỗi nhiệm vụ mốc (Thắng 3 trận → 500 Gem; Thắng 10 trận → Tướng Druid). Tỷ lệ triệu hồi công khai kèm mốc bảo hiểm Pity 80 lượt.',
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
          a: 'Có. Cả Chiến dịch Cốt truyện (Ch.0 – Ch.4) và Đấu hạng 1v1 PvP đều miễn phí. Tài khoản mới được tặng sẵn 5 tướng khởi đầu, 6 vũ khí và 3 Trinket; các tướng sưu tầm như Druid và Slayer có thể mở khóa qua nhiệm vụ hoặc Gem trong game.',
        },
        {
          q: 'Thời lượng trung bình của một trận PvP là bao lâu?',
          a: 'Trung bình từ 15–30 phút (15 giây cho mỗi lượt tướng sẵn sàng và quỹ 200 giây dự phòng Overtime). Màn hướng dẫn Chương 0 kéo dài khoảng 2–5 phút.',
        },
        {
          q: 'Tôi có thể thi đấu cùng bạn bè không?',
          a: 'Có. Bạn có thể kết bạn trong danh sách xã hội, xem trạng thái trực tuyến, trò chuyện thời gian thực và gửi lời mời Friendly Match.',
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
