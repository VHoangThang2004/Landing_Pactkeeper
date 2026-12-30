import type { LocalizedText } from './gameData';

export type ChronicleCategory = 'patch' | 'event' | 'dev';

export interface ChronicleArticle {
  id: string;
  category: ChronicleCategory;
  date: string;
  featured?: boolean;
  isLive?: boolean;
  image: string;
  title: LocalizedText;
  summary: LocalizedText;
  body: { en: string[]; vi: string[] };
}

export const CHRONICLES: ChronicleArticle[] = [
  {
    id: 'v0917-story-map-portraits-gacha-social',
    category: 'dev',
    date: '2026-12-29',
    featured: true,
    image: '/assets/story/bg_c0_pactkeeper_awaken.png',
    title: {
      en: 'Milestone v0.915 – v0.917: Animated Prologue, Story Map, 7 Unit Portraits, Gacha 2.0 & Social Overhaul',
      vi: 'Cột Mốc v0.915 – v0.917: Prologue Hoạt Ảnh, Story Map, 7 Chân Dung Tướng, Gacha 2.0 & Social Mới',
    },
    summary: {
      en: 'Major progression and UI milestone: 4-slide animated Prologue, Story Map with 15-stage Chapter 0 & 5-battle Chapter 1, full portraits for all 7 units (including Elowen & Rook), clearer Gacha pity rules, Daily/Weekly Quests, and redesigned Ranking & Friend/Chat UI.',
      vi: 'Cột mốc nâng cấp toàn diện về nội dung & giao diện: Prologue 4 cảnh hoạt ảnh, Bản đồ Chiến dịch với Chương 0 (15 màn) & Chương 1 (5 trận), trọn bộ 7 chân dung tướng (gồm Elowen & Rook), luật Pity Gacha rõ ràng, Nhiệm vụ Ngày/Tuần và giao diện Ranking/Bạn bè mới.',
    },
    body: {
      en: [
        'Animated Prologue & Story Map: Chapter 0 opens with a rebuilt 4-slide animated Visual Novel prologue and expands to 15 stages (12 tactical puzzles + 3 menu lessons for Gacha, Lineup, and Equipment), while Chapter 1 expands to 5 battles. The new Story Map replaces the old progress list with scenic chapter roads and clear Win/Lose Battle Rules.',
        'All 7 Unit Portraits & Gacha 2.0: Elowen (Druid) and Rook (Slayer) join Vess, Osric, Ulf, Tamsin, and Corvin with official full-card Unit Art. The Gacha screen features an icon-grid rates panel grouped by tier, mailbox envelope reveals, Skip toggle, and transparent per-player pity rules: 80 pulls guarantee a unit, and missing the featured unit guarantees the next unit is Rate-Up.',
        'Quests, Events & Social Polish: Daily and Weekly Quests now send unclaimed rewards to your Mailbox for 7 days (with mail deletion support), joined by 7-Day Login event tabs, Profile Representative Units on the Match Found screen, rebuilt Match Result & Loading screens, and redesigned Ranking and Friend/Chat layouts.',
      ],
      vi: [
        'Prologue Hoạt Ảnh & Story Map: Chương 0 mở màn bằng Prologue 4 cảnh hoạt ảnh hoàn toàn mới và mở rộng thành 15 màn (12 puzzle chiến thuật + 3 bài học menu Gacha, Đội hình, Trang bị), còn Chương 1 mở rộng lên 5 trận. Giao diện Bản đồ Chiến dịch (Story Map) mới thay thế danh sách tiến độ cũ với chặng đường trực quan và thanh luật Thắng/Thua rõ ràng.',
        'Trọn Bộ 7 Chân Dung Tướng & Gacha 2.0: Elowen (Druid) và Rook (Slayer) hoàn thiện bộ chân dung chính thức cùng Vess, Osric, Ulf, Tamsin và Corvin. Màn hình Gacha bổ sung bảng tỷ lệ dạng lưới icon theo bậc, hiệu ứng mở phong bì thư, nút Skip và quy tắc Pity minh bạch theo từng người chơi: 80 lượt đảm bảo nhận 1 tướng, và nếu lệch Rate-Up thì tướng tiếp theo chắc chắn là tướng Rate-Up.',
        'Nhiệm Vụ, Sự Kiện & Giao Diện Xã Hội: Ra mắt Nhiệm vụ Ngày & Tuần tự động chuyển quà chưa nhận vào Hộp thư (lưu 7 ngày, hỗ trợ xóa thư), tab sự kiện Đăng nhập 7 ngày, chọn Tướng đại diện hiển thị ở màn Match Found, làm mới màn Kết quả/Loading cùng giao diện Bảng xếp hạng và Bạn bè/Chat.',
      ],
    },
  },
  {
    id: 'v0913-ui-maintenance-onboarding-update',
    category: 'patch',
    date: '2026-12-22',
    featured: true,
    image: '/assets/showcase/Background_Image_MainMenu.png',
    title: {
      en: 'Patch v0.913: Rebuilt Unit Config, Mailbox Gacha Reveal, Chapter 0 Overhaul & Scheduled Maintenance',
      vi: 'Bản Cập Nhật v0.913: Làm Mới Unit Config, Gacha Phong Bì Thư, Chương 0 Mới & Hệ Thống Bảo Trì',
    },
    summary: {
      en: 'Major UX/combat polish featuring flip-card Unit Config, TurnClock pause overlay, Battle Log, rebuilt Chapter 0 coaching, 5-copy gear cap, X2 First Top-Up, and Mailbox maintenance Gem rewards.',
      vi: 'Nâng cấp toàn diện giao diện & trải nghiệm chiến đấu: Unit Config thẻ lật, TurnClock & Battle Log, hướng dẫn Chương 0 mới, giới hạn 5 bản sao trang bị, X2 nạp đầu và quà Gem bảo trì qua Hộp thư.',
    },
    body: {
      en: [
        'Battle & UI Overhaul: Unit Config has been rebuilt with flip cards and class card art; Gacha summons now feature an animated mailbox envelope reveal; and matches gain a TurnClock pause overlay, Battle Log, Rule Cards, Skill Point bar, and unified hover tooltips.',
        'Combat Balance & Onboarding: Chapter 0 onboarding has been redesigned with animated Reinhardt coaching and custom story maps. Warrior’s Assault passive now converts 3 Momentum stacks into Charging Strike, trinkets cost 1 SP, and every turn guarantees at least 10 seconds.',
        'Live Ops & Economy: Weapon and trinket ownership caps are raised to 5 copies, X2 First Top-Up bonuses apply per package, single-active-session protection guards accounts across devices, and scheduled maintenance now delivers Gem compensation directly to your in-game Mailbox.',
      ],
      vi: [
        'Làm mới giao diện & chiến đấu: Màn hình Unit Config được thiết kế lại dạng thẻ lật kèm artwork hệ tướng; mở Gacha chuyển sang hiệu ứng phong bì thư; trận đấu bổ sung TurnClock khi đóng băng thời gian, Battle Log, thẻ luật chơi, thanh SP và tooltip đồng nhất.',
        'Cân bằng & Hướng dẫn Chương 0: Màn mở đầu Chương 0 được thiết kế lại cùng hội thoại động của Reinhardt và bản đồ Story tùy chỉnh. Nội tại Assault của Warrior nay tích 3 tầng Momentum để chuyển hóa thành Charging Strike, Trinket tiêu tốn 1 SP và mỗi lượt luôn đảm bảo tối thiểu 10 giây.',
        'Vận hành & Kinh tế: Nâng giới hạn sở hữu vũ khí/trinket lên 5 bản sao, áp dụng thưởng X2 nạp lần đầu theo từng gói, bảo vệ đăng nhập đơn thiết bị và gửi quà Gem bồi thường bảo trì trực tiếp vào Hộp thư (Mailbox).',
      ],
    },
  },
  {
    id: 'slayer-rate-up-event',
    category: 'event',
    date: '2026-11-29',
    featured: true,
    image: '/assets/banners/slayer_promo.png',
    title: {
      en: 'Limited Banner "Slay em all!" — Rate-Up for Dual-Class Rook (Slayer)',
      vi: 'Sự Kiện Banner "Slay em all!" — Tăng Tỷ Lệ Triệu Hồi Rook (Slayer) Đa Hệ',
    },
    summary: {
      en: 'Summon the Dual-Class berserker Rook (Slayer — Warrior & Tank variants) with 3.92% total rate-up, 80-pull unit pity, and missed rate-up guarantee.',
      vi: 'Triệu hồi tướng Cuồng Chiến đa hệ Rook (Slayer — biến thể Warrior & Tank) với tổng tỷ lệ Rate-Up 3.92%, mốc bảo hiểm 80 lượt và bảo hiểm lệch Rate-Up.',
    },
    body: {
      en: [
        'Rook (Slayer) joins the Pactkeeper roster as our first Dual-Class unit, capable of fielding either Warrior or Tank class kits while carrying the unique server-hooked passive: The Berserker.',
        'Whenever Rook takes damage, he gains 1-Instant Hot Blooded (lifesteal equal to damage dealt, permanently raising Max HP on overheal) and stacks Anger — converting 2 Anger stacks into permanent ×2 Fury.',
        'The limited-time "Slay em all!" banner boosts both Slayer (Warrior) and Slayer (Tank) drop rates to 1.96% each (3.92% combined), with 160 Gems per Single Pull and 1,500 Gems per 10-Pull. Reaching 80 pulls guarantees a unit following banner odds, and if you miss the Rate-Up unit, your next unit pull is guaranteed to be Rate-Up.',
      ],
      vi: [
        'Rook (Slayer) gia nhập đội hình Pactkeeper với tư cách vị tướng Đa Hệ đầu tiên, có thể sử dụng bộ kỹ năng của cả Warrior hoặc Tank kết hợp nội tại độc quyền The Berserker.',
        'Mỗi khi chịu sát thương, Rook kích hoạt Hot Blooded trong 1 Instant (hút máu bằng sát thương gây ra — hồi quá giới hạn sẽ tăng vĩnh viễn Max HP) và tích Anger — đủ 2 tầng chuyển hóa thành Fury ×2 sát thương vĩnh viễn.',
        'Banner giới hạn "Slay em all!" tăng tỷ lệ rơi cho cả Slayer (Warrior) và Slayer (Tank) lên 1.96% mỗi dạng (tổng 3.92%), chi phí 160 Gem/lượt đơn và 1.500 Gem/10 lượt. Mốc 80 lượt đảm bảo nhận 1 tướng theo tỷ lệ banner, và nếu lệch Rate-Up thì tướng tiếp theo chắc chắn là tướng Rate-Up.',
      ],
    },
  },
  {
    id: 'chapter-4-gacha-replay-update',
    category: 'patch',
    date: '2026-11-29',
    featured: true,
    image: '/assets/showcase/chapter4.png',
    title: {
      en: 'Major Update: Chapter 4 Boss, Revamped Gacha UI, Replay & Auto-Update',
      vi: 'Cập Nhật Lớn: Chương 4 Boss Slayer, Giao Diện Gacha Mới, Replay & Tự Kiểm Tra Phiên Bản',
    },
    summary: {
      en: 'Challenge the Slayer Sovereign in Chapter 4: Throne of the Eclipse, preview Gacha pools in-client, review battle stats & replays, and chat with friends in real time.',
      vi: 'Chinh phục boss Slayer Sovereign tại Chương 4: Ngai Vàng Nhật Thực, xem trước phần thưởng Gacha, xem lại Replay & thống kê sau trận, cùng tính năng Friend Chat real-time.',
    },
    body: {
      en: [
        'Chapter 4 (Throne of the Eclipse) is live! Face a multi-unit server AI squad led by the Slayer Sovereign boss flanked by a Royal Guard Paladin and Shadow Flanker Assassin.',
        'The Gacha screen has been completely redesigned with in-game banner previews, mailbox envelope reveal animations, and live server drop-rate transparency.',
        'New competitive quality-of-life upgrades include Match Replay support, detailed post-match battle & loadout stats, real-time Friend Chat, and automatic client version verification against /api/system/version.',
      ],
      vi: [
        'Chiến dịch Chương 4 (Ngai Vàng Nhật Thực) đã mở! Đối đầu đội hình AI đa tướng do boss Slayer Sovereign dẫn đầu cùng Hộ Vệ Paladin và Sát Thủ cánh.',
        'Giao diện Gacha được làm mới hoàn toàn với tính năng xem trước (Preview) phần thưởng, hiệu ứng triệu hồi phong bì thư và minh bạch tỷ lệ trực tiếp từ máy chủ.',
        'Bổ sung loạt nâng cấp trải nghiệm thi đấu: xem lại Replay trận đấu, bảng thống kê sát thương & trang bị sau trận, Friend Chat real-time và tự động kiểm tra bản cập nhật mới qua /api/system/version.',
      ],
    },
  },
  {
    id: 'story-campaign-guide',
    category: 'dev',
    date: '2026-11-25',
    featured: true,
    image: '/assets/story/bg_c0_reinhardt_briefing.png',
    title: {
      en: 'Dev Diary: Designing Time Sight, Paused-Instants & the Story Map (Ch.0 – Ch.4)',
      vi: 'Nhật Ký Dev: Thiết Kế Time Sight, Paused-Instant & Bản Đồ Chiến Dịch (Ch.0 – Ch.4)',
    },
    summary: {
      en: 'How every Story encounter runs on the real PvP combat server — teaching Guard! swaps, Limit Break! double leaps, Triage! step transfers, and anti-Slayer kiting across 22 battles.',
      vi: 'Cách mọi màn cốt truyện vận hành trên chính combat server PvP — rèn luyện hoán đổi Guard!, nhảy đôi Limit Break!, chuyển Step Triage! và khắc chế Slayer qua 22 trận chiến.',
    },
    body: {
      en: [
        'Unlike scripted tutorials, every Pactkeeper Story battle runs on the same dedicated combat server as Ranked PvP, with deterministic passive resolution and server-validated skill ranges.',
        'Commander Reinhardt introduces practical tactics across Chapters 0–4: 15 onboarding stages in Chapter 0 (12 puzzles + 3 menu lessons), 5 tactical trials in Chapter 1, plus Chapters 2–4 mastering Triage!, Elowen’s Pull! cleaves, and ranged spacing against Rook’s Hot Blooded.',
        'Every stage on the Story Map displays explicit Win and Lose Battle Rules so you can plan your exact Instant budget before deploying.',
      ],
      vi: [
        'Mọi màn chơi Cốt truyện của Pactkeeper đều vận hành trên chính máy chủ chiến đấu của Ranked PvP, đảm bảo thứ tự kích hoạt nội tại và phạm vi kỹ năng đồng nhất.',
        'Chỉ huy Reinhardt hướng dẫn các tình huống chiến thuật thực tế từ Chương 0 đến Chương 4: 15 màn nhập môn ở Chương 0 (12 puzzle + 3 bài học menu), 5 trận thử thách ở Chương 1, cùng Chương 2–4 làm chủ Triage!, combo Pull! của Elowen và giữ khoảng cách khắc chế Hot Blooded của Rook.',
        'Mỗi chặng trên Story Map đều hiển thị rõ thanh luật Thắng/Thua giúp bạn tính toán chính xác quỹ Instant trước khi ra trận.',
      ],
    },
  },
  {
    id: 'ranked-elo-ladder',
    category: 'event',
    date: '2026-11-18',
    image: '/assets/story/bg_c0_heavenly_eye.png',
    title: {
      en: 'Ranked 1v1 PvP Ladder: Climb 7 Tiers From Beginner to Union',
      vi: 'Đấu Trường Ranked 1v1 PvP: Chinh Phục 7 Bậc Rank Từ Beginner Đến Union',
    },
    summary: {
      en: 'Compete on the 9×7 tactical arena with K=32 Elo scoring, +24–25 LP wins, 0 LP hard floor, and dynamic ±100 LP matchmaking.',
      vi: 'Đọ trí trên bàn cờ 9×7 với hệ thống Elo K=32, thắng +24–25 LP, bảo vệ sàn 0 LP và ghép trận công bằng ±100 LP.',
    },
    body: {
      en: [
        'Every Ranked PvP match runs on an isolated dedicated game server so both players compete under identical, tamper-resistant rules.',
        'Players start at 0 LP (Beginner) and advance every 100 LP through Master, Captain, Pactkeeper, Warlord, Grand Commander, and Union (600+ LP).',
        'Milestone Rewards are active: Win 3 matches for 500 Gems, or Win 10 matches to unlock the Druid unit (Elowen) for free — alongside Daily & Weekly Quests.',
      ],
      vi: [
        'Mỗi trận Ranked PvP vận hành trên một phiên máy chủ chuyên biệt độc lập, đảm bảo luật chơi minh bạch và công bằng.',
        'Người chơi khởi đầu từ 0 LP (Beginner) và thăng hạng mỗi 100 LP qua Master, Captain, Pactkeeper, Warlord, Grand Commander đến bậc cao nhất Union (600+ LP).',
        'Chuỗi phần thưởng mốc đang mở: Thắng 3 trận nhận 500 Gem, thắng 10 trận mở khóa miễn phí tướng Druid (Elowen) — song hành cùng Nhiệm vụ Ngày & Tuần.',
      ],
    },
  },
  {
    id: 'fair-play-economy',
    category: 'dev',
    date: '2026-11-12',
    image: '/assets/story/bg_c0_pactkeeper_awaken.png',
    title: {
      en: 'Fair Play Commitment: Zero Pay-to-Win & Transparent Gacha Rates',
      vi: 'Cam Kết Công Bằng: Không Pay-to-Win & Minh Bạch Tỷ Lệ Gacha',
    },
    summary: {
      en: 'New accounts receive 5 starter units, 6 weapons, and 3 trinkets on first login. Paid items never alter combat rules.',
      vi: 'Tài khoản mới nhận sẵn 5 tướng khởi đầu, 6 vũ khí và 3 trinket ngay lần đăng nhập đầu tiên. Không có gói nạp nào thay đổi luật chiến đấu.',
    },
    body: {
      en: [
        'Pactkeeper is built around pure tactical mastery. Every class passive, movement pattern, and combat rule is 100% identical for free and paying players.',
        'Duplicate Gacha pulls automatically convert into Gems (30 / 80 / 150 Gems by tier), and optional Gem top-ups in VND are verified cleanly via PayOS VietQR.',
      ],
      vi: [
        'Pactkeeper đặt tư duy chiến thuật lên hàng đầu. Mọi nội tại lớp, kiểu di chuyển và luật giao tranh đều công bằng 100% cho mọi người chơi.',
        'Vật phẩm Gacha trùng tự động quy đổi thành Gem (30 / 80 / 150 Gem theo bậc), và cổng nạp Gem VND tùy chọn được xác thực an toàn qua PayOS VietQR.',
      ],
    },
  },
];

export interface LoreCodexEntry {
  id: string;
  tag: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: string;
  isPortrait?: boolean;
  description: LocalizedText;
}

export const LORE_CODEX: LoreCodexEntry[] = [
  {
    id: 'time-sight',
    tag: 'DIVINE GIFT',
    title: { en: 'Time Sight (The Heavenly Eye)', vi: 'Thời Nhãn (Thiên Nhãn)' },
    subtitle: { en: 'Halt Time at Every Paused Instant', vi: 'Đóng băng chiến trường tại mỗi Paused Instant' },
    icon: '/assets/ui/OpenedEye.png',
    description: {
      en: 'Bestowed when the sky splits open at the brink of defeat, Time Sight freezes chaotic warfare whenever a unit reaches Step 0. In battle, the TurnClock and Ready Bar reflect your Time Sight — revealing exact turn order and action ranges before any command is committed.',
      vi: 'Món quà từ khế ước khi bầu trời tách mở giữa lằn ranh sinh tử, Thời Nhãn đóng băng chiến trường hỗn loạn mỗi khi một vị tướng chạm Step 0. Trong trận đấu, TurnClock và thanh Ready Bar chính là tầm nhìn Thời Nhãn — hé lộ chính xác thứ tự hành động và tầm đánh trước khi khóa lệnh.',
    },
  },
  {
    id: 'the-pactkeeper',
    tag: 'PROTAGONIST',
    title: { en: 'The Pactkeeper (You)', vi: 'Người Giữ Giao Ước (Bạn)' },
    subtitle: { en: 'Commander Sworn to End the Endless War', vi: 'Chỉ Huy Lập Lời Thề Chấm Dứt Chiến Tranh' },
    icon: '/assets/ui/pactkeeper_logo.png',
    description: {
      en: 'Caught in a merciless ambush where over half your squad falls, you refuse to retreat and accept the Heavenly Eye’s forbidden contract: command over frozen time in exchange for an oath to end the war. Every Ranked tier — from Beginner to Union — marks your rise across the realm.',
      vi: 'Giữa cuộc phục kích khốc liệt khiến hơn nửa đội hình gục ngã, bạn từ chối rút lui và chấp nhận khế ước cấm với Thiên Nhãn: nắm quyền điều khiển thời gian để đổi lấy lời thề chấm dứt cuộc chiến. Mỗi bậc xếp hạng từ Beginner đến Union đánh dấu hành trình khẳng định bản lĩnh chỉ huy của bạn.',
    },
  },
  {
    id: 'reinhardt',
    tag: 'MENTOR',
    title: { en: 'Commander Reinhardt', vi: 'Chỉ Huy Reinhardt' },
    subtitle: { en: 'Master of Grid Formations', vi: 'Bậc Thầy Đội Hình Bàn Cờ' },
    icon: '/assets/skills/Shield.png',
    description: {
      en: 'A veteran tactician who guides you from the training yard through the Story Map — drilling Guard! swaps, diagonal Archer lines, Half-Instant Triage! step transfers, and multi-unit Focus Fire on the 9×7 battlefield.',
      vi: 'Vị chỉ huy lão luyện đồng hành từ bãi tập Chương 0 đến các chặng trên Story Map — rèn giũa bạn từ hoán đổi Guard!, căn góc bắn chéo, chuyển Step bằng Triage! đến pha dồn sát thương nhiều tướng trên bàn cờ 9×7.',
    },
  },
  {
    id: 'slayer-sovereign',
    tag: 'CH.4 RIVAL',
    title: { en: 'Rook · The Slayer Sovereign', vi: 'Rook · Bạo Chúa Nhật Thực' },
    subtitle: { en: 'Wielder of The Berserker Pact', vi: 'Chủ Nhân Giao Ước Cuồng Chiến' },
    icon: '/assets/units/portraits/Rook.png',
    isPortrait: true,
    description: {
      en: 'Ruler of the Throne of the Eclipse and master of both Warrior and Tank arts. Striking him without a follow-up plan fuels his Hot Blooded overheal and stacks Anger toward permanent ×2 Fury.',
      vi: 'Kẻ thống trị Ngai Vàng Nhật Thực, tinh thông cả hai hệ Warrior và Tank. Tấn công hắn thiếu tính toán sẽ kích hoạt Hot Blooded hút máu vượt ngưỡng và tích Anger hóa Fury ×2 sát thương vĩnh viễn.',
    },
  },
];
