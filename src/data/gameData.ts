export type Lang = 'en' | 'vi';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface SkillSummary {
  name: string;
  description: LocalizedText;
}

export interface ClassKitData {
  classId: number;
  className: LocalizedText;
  frame: string;
  moveSkill: SkillSummary;
  classSkill: SkillSummary;
}

export interface UnitRosterItem {
  uId: number;
  id: string;
  characterName: string;
  name: LocalizedText;
  role: LocalizedText;
  shortTag: LocalizedText;
  summary: LocalizedText;
  portrait: string;
  sprite: string;
  accentColor: string;
  starter: boolean;
  unlockHint?: LocalizedText;
  passive: {
    name: string;
    description: LocalizedText;
  };
  kits: ClassKitData[];
}

export const CLASS_META: Record<
  number,
  {
    name: LocalizedText;
    frame: string;
    moveSkill: SkillSummary;
    classSkill: SkillSummary;
  }
> = {
  1: {
    name: { en: 'Assassin', vi: 'Sát Thủ (Assassin)' },
    frame: '/assets/frames/AssassinFrame.png',
    moveSkill: {
      name: 'Sneaky Steps',
      description: {
        en: 'Leaps across the board in knight-like L-shaped bounds to flank behind enemy lines.',
        vi: 'Nhảy hình chữ L như quân Mã cờ vua để vượt tuyến và áp sát mục tiêu.',
      },
    },
    classSkill: {
      name: 'Limit Break!',
      description: {
        en: 'Instantly refreshes movement within the same Instant for double-leap flanks.',
        vi: 'Lập tức làm mới lượt di chuyển trong cùng Instant để tung chuỗi áp sát bất ngờ.',
      },
    },
  },
  2: {
    name: { en: 'Tank (Paladin)', vi: 'Đỡ Đòn (Tank)' },
    frame: '/assets/frames/TankFrame.png',
    moveSkill: {
      name: 'Tanky Movement',
      description: {
        en: 'Advances steadily along horizontal and vertical lanes to anchor the frontline.',
        vi: 'Di chuyển vững chắc theo trục ngang và dọc để giữ thế trận tuyến đầu.',
      },
    },
    classSkill: {
      name: 'Guard!',
      description: {
        en: 'Swaps positions with a nearby ally to shield them from incoming threats.',
        vi: 'Hoán đổi vị trí với đồng minh kế bên để che chắn và rút đồng đội khỏi nguy hiểm.',
      },
    },
  },
  3: {
    name: { en: 'Warrior (Viking)', vi: 'Chiến Binh (Warrior)' },
    frame: '/assets/frames/FighterFrame.png',
    moveSkill: {
      name: "Warrior's Movement",
      description: {
        en: 'Strides decisively across adjacent side lanes to close in and pressure flanks.',
        vi: 'Bước mạnh sang các ô cột liền kề hai bên để áp sát và gây sức ép liên tục.',
      },
    },
    classSkill: {
      name: 'Push!',
      description: {
        en: 'Shoves a nearby unit back to shatter enemy formations and open team combos.',
        vi: 'Đẩy lùi đơn vị kế bên để phá đội hình đối thủ và mở góc combo cho đồng đội.',
      },
    },
  },
  4: {
    name: { en: 'Archer', vi: 'Xạ Thủ (Archer)' },
    frame: '/assets/frames/ArcherFrame.png',
    moveSkill: {
      name: "Archer's Movement",
      description: {
        en: 'Glides along diagonal lines to kite pursuers and line up clean firing lanes.',
        vi: 'Di chuyển theo đường chéo linh hoạt để giữ khoảng cách và căn góc bắn thoáng.',
      },
    },
    classSkill: {
      name: 'Focused Aim',
      description: {
        en: 'Sharpens sightlines to extend firing reach further across the battlefield.',
        vi: 'Tập trung ngắm bắn để mở rộng tầm ảnh hưởng xa hơn trên toàn bàn cờ.',
      },
    },
  },
  5: {
    name: { en: 'Physician', vi: 'Y Sư (Physician)' },
    frame: '/assets/frames/healerFrame.png',
    moveSkill: {
      name: "Physician's Movement",
      description: {
        en: 'Repositions swiftly along vertical corridors to stay in reach of injured allies.',
        vi: 'Cơ động theo trục dọc bàn cờ để luôn kịp thời hỗ trợ các đồng minh bị thương.',
      },
    },
    classSkill: {
      name: 'Triage!',
      description: {
        en: 'Takes on an ally’s wait time so that teammate becomes ready to act immediately.',
        vi: 'Gánh thay thời gian chờ giúp đồng minh kế bên sẵn sàng hành động ngay lập tức.',
      },
    },
  },
  6: {
    name: { en: 'Druid', vi: 'Pháp Sư Rừng (Druid)' },
    frame: '/assets/frames/DruidFrame.png',
    moveSkill: {
      name: "Druid's Movement",
      description: {
        en: 'Shifts freely across upper and lower rows to control center lanes.',
        vi: 'Di chuyển linh hoạt lên các hàng trên và dưới để kiểm soát khu vực trung tâm.',
      },
    },
    classSkill: {
      name: 'Pull!',
      description: {
        en: 'Yanks a distant unit toward the Druid to break formations and arm sweeping cleaves.',
        vi: 'Kéo đơn vị từ xa lại gần để phá đội hình địch và kích hoạt đòn quét lan.',
      },
    },
  },
};

export interface UnitVisualMeta {
  uId: number;
  id: string;
  characterName: string;
  name: LocalizedText;
  role: LocalizedText;
  shortTag: LocalizedText;
  summary: LocalizedText;
  portrait: string;
  sprite: string;
  accentColor: string;
  starter: boolean;
  classIds: number[];
  unlockHint?: LocalizedText;
  passive: {
    name: string;
    description: LocalizedText;
  };
}

export const UNIT_VISUAL_META: Record<number, UnitVisualMeta> = {
  1: {
    uId: 1,
    id: 'assassin',
    characterName: 'Vess',
    name: { en: 'Vess · Assassin', vi: 'Vess · Sát Thủ' },
    role: { en: 'High-Speed Burst Striker', vi: 'Sát thương dồn tốc độ cao' },
    shortTag: { en: 'Assassin', vi: 'Sát thủ' },
    summary: {
      en: 'An agile shadow flanker who leaps across the battlefield in L-shaped bounds to slip behind defenses and strike exposed targets.',
      vi: 'Sát thủ bóng đêm cơ động chuyên nhảy chữ L vượt tuyến, luồn ra sau đội hình địch để kết liễu mục tiêu yếu máu.',
    },
    portrait: '/assets/units/portraits/Vess.png',
    sprite: '/assets/units/assassin.png',
    accentColor: '#A855F7',
    starter: true,
    classIds: [1],
    passive: {
      name: 'Ambush',
      description: {
        en: 'Triggers a devastating Critical Hit whenever attacking an enemy directly below.',
        vi: 'Kích hoạt Đòn Chí Mạng khi tấn công kẻ địch nằm ở ô ngay phía dưới.',
      },
    },
  },
  2: {
    uId: 2,
    id: 'tank',
    characterName: 'Osric',
    name: { en: 'Osric · Paladin', vi: 'Osric · Đỡ Đòn' },
    role: { en: 'Frontline Protector', vi: 'Lá chắn tuyến đầu' },
    shortTag: { en: 'Tank', vi: 'Đỡ đòn' },
    summary: {
      en: 'The stalwart iron anchor of your squad, built to absorb heavy bursts and swap positions with vulnerable allies in danger.',
      vi: 'Lá chắn thép vững chắc giữ nhịp tuyến đầu, chống chịu sát thương lớn và hoán đổi vị trí để bảo vệ đồng đội.',
    },
    portrait: '/assets/units/portraits/PaladinOsric.png',
    sprite: '/assets/units/paladin.png',
    accentColor: '#3B82F6',
    starter: true,
    classIds: [2],
    passive: {
      name: 'The Guardian',
      description: {
        en: 'Gains Iron Body when commanded, sharply limiting incoming damage on the next hit.',
        vi: 'Nhận trạng thái Iron Body mỗi khi ra lệnh, chặn đứng sát thương từ đòn đánh kế tiếp.',
      },
    },
  },
  3: {
    uId: 3,
    id: 'warrior',
    characterName: 'Ulf',
    name: { en: 'Ulf · Viking', vi: 'Ulf · Chiến Binh' },
    role: { en: 'Combo Bruiser & Displacer', vi: 'Đấu sĩ tạo combo đẩy lùi' },
    shortTag: { en: 'Warrior', vi: 'Chiến binh' },
    summary: {
      en: 'A relentless frontline raider who builds momentum on the move and shoves foes straight into allied kill zones.',
      vi: 'Chiến binh tuyến giữa dũng mãnh, tích lực sau mỗi bước tiến và đẩy kẻ địch vào vùng dứt điểm của cả đội.',
    },
    portrait: '/assets/units/portraits/VikingUlf.png',
    sprite: '/assets/units/viking.png',
    accentColor: '#EF4444',
    starter: true,
    classIds: [3],
    passive: {
      name: 'Assault',
      description: {
        en: 'Gains 1 Momentum each time he uses his movement skill; 3 stacks convert into Charging Strike to amplify melee damage.',
        vi: 'Nhận 1 tầng Momentum mỗi khi sử dụng kỹ năng di chuyển; đủ 3 tầng chuyển hóa thành Charging Strike giúp tăng sát thương cận chiến.',
      },
    },
  },
  4: {
    uId: 4,
    id: 'archer',
    characterName: 'Tamsin',
    name: { en: 'Tamsin · Archer', vi: 'Tamsin · Xạ Thủ' },
    role: { en: 'Long-Range Marksman', vi: 'Sát thương tầm xa chính xác' },
    shortTag: { en: 'Archer', vi: 'Xạ thủ' },
    summary: {
      en: 'A sharp-eyed crossbow marksman who glides diagonally to hold distance, punishing enemies from afar with escalating precision.',
      vi: 'Xạ thủ nỏ di chuyển chéo linh hoạt để giữ khoảng cách an toàn, cấu rỉa và tung phát bắn xuyên phá từ tầm xa.',
    },
    portrait: '/assets/units/portraits/ArcherTamsin.png',
    sprite: '/assets/units/crossbowman.png',
    accentColor: '#F59E0B',
    starter: true,
    classIds: [4],
    passive: {
      name: 'Steady Aim',
      description: {
        en: 'Charges up with consecutive shots before unleashing a high-impact Piercing Shot.',
        vi: 'Tích điểm qua mỗi phát bắn để tung ra đòn Piercing Shot gây sát thương đột biến.',
      },
    },
  },
  5: {
    uId: 5,
    id: 'physician',
    characterName: 'Corvin',
    name: { en: 'Corvin · Physician', vi: 'Corvin · Y Sư' },
    role: { en: 'Tactical Healer & Tempo Control', vi: 'Hồi máu & điều phối nhịp độ' },
    shortTag: { en: 'Physician', vi: 'Y sư' },
    summary: {
      en: 'The tactical plague-doctor lifeline of the squad, sustaining allies across a wide support zone and accelerating teammates into immediate action.',
      vi: 'Điểm tựa hồi phục trên diện rộng, giữ sinh lực cho đồng đội và đẩy nhanh lượt hành động để lật ngược thế cờ.',
    },
    portrait: '/assets/units/portraits/DocCorvin.png',
    sprite: '/assets/units/physician.png',
    accentColor: '#10B981',
    starter: true,
    classIds: [5],
    passive: {
      name: 'The Physician',
      description: {
        en: 'Recovers energy after every successful heal to keep tempo and sustain flowing.',
        vi: 'Hồi phục năng lượng sau mỗi lần chữa trị thành công để duy trì nhịp hỗ trợ liên tục.',
      },
    },
  },
  6: {
    uId: 6,
    id: 'druid',
    characterName: 'Elowen',
    name: { en: 'Elowen · Druid', vi: 'Elowen · Pháp Sư Rừng' },
    role: { en: 'Area Control & Displacement', vi: 'Khống chế vùng & kéo mục tiêu' },
    shortTag: { en: 'Druid', vi: 'Pháp sư rừng' },
    summary: {
      en: 'A masked woodland mystic who yanks enemies out of formation and sweeps multiple foes at once with nature magic.',
      vi: 'Pháp sư rừng sâu mang mặt nạ cổ, chuyên kéo mục tiêu từ xa để phá đội hình địch và quét sạch nhiều kẻ địch trong một đòn.',
    },
    portrait: '/assets/units/portraits/Elowen.png',
    sprite: '/assets/units/druid.png',
    accentColor: '#22C55E',
    starter: false,
    classIds: [6],
    unlockHint: {
      en: 'Gacha / Win 10 Matches',
      vi: 'Gacha / Thắng 10 Trận',
    },
    passive: {
      name: "Nature's Force",
      description: {
        en: 'Empowers the next staff strike after Pull! to cleave every enemy cell in reach.',
        vi: 'Cường hóa đòn đánh trượng sau khi dùng Pull! để quét toàn bộ kẻ địch trong tầm cùng lúc.',
      },
    },
  },
  7: {
    uId: 7,
    id: 'slayer',
    characterName: 'Rook',
    name: { en: 'Rook · Slayer', vi: 'Rook · Cuồng Chiến' },
    role: {
      en: 'Dual-Class Berserker (Warrior / Tank)',
      vi: 'Cuồng Chiến Đa Hệ (Warrior / Tank)',
    },
    shortTag: { en: 'Dual-Class', vi: 'Đa hệ' },
    summary: {
      en: 'The first Dual-Class unit in Pactkeeper, switching seamlessly between Warrior and Tank styles while growing deadlier every time he is struck.',
      vi: 'Vị tướng Đa Hệ đầu tiên của Pactkeeper, linh hoạt giữa lối đánh Warrior và Tank, càng chịu đòn càng hồi phục và bùng nổ sức mạnh.',
    },
    portrait: '/assets/units/portraits/Rook.png',
    sprite: '/assets/units/slayer.png',
    accentColor: '#F43F5E',
    starter: false,
    classIds: [3, 2],
    unlockHint: {
      en: 'Gacha Rate-Up',
      vi: 'Gacha Rate-Up',
    },
    passive: {
      name: 'The Berserker',
      description: {
        en: 'Taking damage triggers Hot Blooded lifesteal with overheal growth and builds Anger toward unstoppable Fury.',
        vi: 'Chịu sát thương sẽ kích hoạt Hot Blooded hút máu vượt ngưỡng và tích Anger để tiến vào trạng thái Fury hủy diệt.',
      },
    },
  },
};

export const ROSTER_UNITS: UnitRosterItem[] = Object.values(UNIT_VISUAL_META)
  .sort((a, b) => a.uId - b.uId)
  .map((meta) => ({
    uId: meta.uId,
    id: meta.id,
    characterName: meta.characterName,
    name: meta.name,
    role: meta.role,
    shortTag: meta.shortTag,
    summary: meta.summary,
    portrait: meta.portrait,
    sprite: meta.sprite,
    accentColor: meta.accentColor,
    starter: meta.starter,
    unlockHint: meta.unlockHint,
    passive: meta.passive,
    kits: meta.classIds.map((classId) => {
      const kit = CLASS_META[classId] ?? CLASS_META[3];
      return {
        classId,
        className: kit.name,
        frame: kit.frame,
        moveSkill: kit.moveSkill,
        classSkill: kit.classSkill,
      };
    }),
  }));

export const RANK_TIERS = [
  { name: 'Beginner', lp: '0 – 99 LP', color: '#94A3B8', badge: 'I' },
  { name: 'Master', lp: '100 – 199 LP', color: '#38BDF8', badge: 'II' },
  { name: 'Captain', lp: '200 – 299 LP', color: '#34D399', badge: 'III' },
  { name: 'Pactkeeper', lp: '300 – 399 LP', color: '#F5C451', badge: 'IV' },
  { name: 'Warlord', lp: '400 – 499 LP', color: '#FB923C', badge: 'V' },
  { name: 'Grand Commander', lp: '500 – 599 LP', color: '#F43F5E', badge: 'VI' },
  { name: 'Union', lp: '600+ LP', color: '#E879F9', badge: 'VII' },
];

export const HERO_SLIDES = [
  {
    src: '/assets/showcase/Background_Image_MainMenu.png',
    tag: 'MAIN MENU',
    caption: {
      en: 'Divine Eye Realm — Tactical Command Hub',
      vi: 'Divine Eye Realm — Đại Sảnh Chiến Thuật',
    },
  },
  {
    src: '/assets/banners/slayer_promo.png',
    tag: 'RATE-UP EVENT',
    caption: {
      en: 'Slay em all! — Limited Rate-Up Banner for Rook (Slayer)',
      vi: 'Slay em all! — Sự Kiện Triệu Hồi Rate-Up Tướng Rook (Slayer)',
    },
  },
  {
    src: '/assets/story/bg_c0_pactkeeper_awaken.png',
    tag: 'PROLOGUE',
    caption: {
      en: 'Awakening of Time Sight — Forge the Forbidden Pact',
      vi: 'Thức Tỉnh Thời Nhãn — Lập Giao Ước Thời Gian',
    },
  },
  {
    src: '/assets/story/bg_c0_heavenly_eye.png',
    tag: 'TIME SIGHT',
    caption: {
      en: 'The Heavenly Eye — Halt Time at Every Paused Instant',
      vi: 'Thiên Nhãn — Đóng Băng Thời Gian Ở Từng Paused Instant',
    },
  },
  {
    src: '/assets/story/bg_c0_reinhardt_briefing.png',
    tag: 'CHAPTER 0–1',
    caption: {
      en: "Commander Reinhardt's Tactical Drills & Story Map",
      vi: 'Huấn Luyện Chiến Thuật Cùng Chỉ Huy Reinhardt & Bản Đồ Chiến Dịch',
    },
  },
  {
    src: '/assets/showcase/chapter3.png',
    tag: 'CHAPTER 3',
    caption: {
      en: "The Forest Pact — Elowen & the Unifier's Trial",
      vi: 'Giao Ước Rừng Sâu — Thử Thách Của Elowen & Người Thống Nhất',
    },
  },
  {
    src: '/assets/showcase/chapter4.png',
    tag: 'CHAPTER 4',
    caption: {
      en: 'Throne of the Eclipse — Face the Slayer Sovereign',
      vi: 'Ngai Vàng Nhật Thực — Đối Đầu Boss Slayer Sovereign',
    },
  },
];

export const STORY_CHAPTERS = [
  {
    id: 'c0',
    chapterId: 0,
    tag: 'Chapter 0',
    stagesLabel: { en: '15 Stages', vi: '15 Màn' },
    title: { en: 'The Covenant of Time', vi: 'Giao Ước Thời Gian' },
    image: '/assets/story/bg_c0_pactkeeper_awaken.png',
    summary: {
      en: 'Open with a 4-slide animated Prologue as your ambushed squad makes a pact with the Heavenly Eye. Name your Pactkeeper and master 12 bite-sized tactical puzzles plus 3 guided menu lessons (Gacha, Lineup, and Equipment) on the new Story Map.',
      vi: 'Khởi đầu bằng đoạn Prologue 4 cảnh hoạt ảnh khi đội quân của bạn bị phục kích và lập giao ước với Thiên Nhãn. Tự đặt tên Pactkeeper và chinh phục 12 màn puzzle chiến thuật cùng 3 bài học menu (Gacha, Đội hình, Trang bị) trên Bản đồ Chiến dịch mới.',
    },
  },
  {
    id: 'c1',
    chapterId: 1,
    tag: 'Chapter 1',
    stagesLabel: { en: '5 Battles', vi: '5 Trận Chiến' },
    title: { en: 'The Iron Wall', vi: 'Bức Tường Sắt' },
    image: '/assets/story/bg_c0_reinhardt_briefing.png',
    summary: {
      en: 'Commander Reinhardt leads you through 5 escalating Story Map battles — from The Red Eye and Hold the Line to Pick Your Team and the final Iron Wall Exam — drilling Guard! swaps, diagonal Archer calibration, and Focus Fire.',
      vi: 'Chỉ huy Reinhardt dẫn dắt bạn qua 5 trận chiến liên hoàn trên Story Map — từ The Red Eye, Hold the Line, Pick Your Team đến bài thi tốt nghiệp The Iron Wall — rèn luyện hoán đổi Guard!, căn góc bắn chéo và dồn sát thương.',
    },
  },
  {
    id: 'c2',
    chapterId: 2,
    tag: 'Chapter 2',
    stagesLabel: { en: '2 Battles', vi: '2 Trận Chiến' },
    title: { en: 'Long Reach in the Mire', vi: 'Tầm Đánh Vượt Đầm Lầy' },
    image: '/assets/story/bg_c0_ambush.png',
    summary: {
      en: 'Master Corvin’s Half-Instant Triage! step-transfer and reach-boosting Trinkets across two tactical mire encounters to out-range heavily armored sentinels.',
      vi: 'Làm chủ kỹ năng Half-Instant Triage! của Y Sư Corvin cùng các trang bị Trinket mở rộng tầm đánh qua hai trận đầm lầy để vượt qua tuyến phòng thủ giáp nặng.',
    },
  },
  {
    id: 'c3',
    chapterId: 3,
    tag: 'Chapter 3',
    stagesLabel: { en: '2 Battles', vi: '2 Trận Chiến' },
    title: { en: 'The Forest Pact', vi: 'Giao Ước Rừng Sâu' },
    image: '/assets/showcase/chapter3.png',
    summary: {
      en: "Unleash Elowen's Pull! + Nature's Force cleave across two woodland trials and execute a single-instant lethal combo against the Corrupt Tactician.",
      vi: 'Giải phóng combo Pull! + đánh lan Nature’s Force của Druid Elowen qua hai thử thách rừng sâu và tung pha dứt điểm trong 1 Instant hạ gục Corrupt Tactician.',
    },
  },
  {
    id: 'c4',
    chapterId: 4,
    tag: 'Chapter 4',
    stagesLabel: { en: 'Boss Stage', vi: 'Màn Boss' },
    title: { en: 'Throne of the Eclipse', vi: 'Ngai Vàng Nhật Thực' },
    image: '/assets/showcase/chapter4.png',
    summary: {
      en: 'Confront the Sovereign of the Broken Pact flanked by a Royal Guard Paladin and Shadow Flanker Assassin. Counter Rook’s Hot Blooded lifesteal with Push! and ranged spacing before Anger triggers permanent ×2 Fury.',
      vi: 'Đối đầu Sovereign of the Broken Pact cùng Hộ Vệ Paladin và Sát Thủ cánh. Khắc chế nội tại The Berserker của Rook bằng kỹ năng đẩy lùi Push! và giữ khoảng cách tầm xa trước khi Anger kích hoạt trạng thái Fury ×2 vĩnh viễn.',
    },
  },
];
