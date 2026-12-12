/* ==========================================================================
   SONEAR FIT · 索耐尔 24H 智能健身 — Authentic 7-Store & Gongji Store (v2)
   ========================================================================== */

const STORAGE_KEY = 'SONEAR_FIT_REAL_V3';
const CHANNEL_NAME = 'sonear_fit_real_sync_v3';

export function createInitialState() {
  return {
    currentStoreId: 'tinglanwan',
    bossScenario: 'live', // 'live' | 'target_hit' | 'below_breakeven'
    kpiMetricMode: 'value', // 'value' | 'count'

    stores: [
      {
        id: 'tinglanwan',
        name: '龙湖听蓝湾旗舰店',
        phone: '18623065254',
        distance: '0.2km',
        area: '550㎡',
        photo: './assets/v3/store-duplex.jpg',
        address: '重庆市沙坪坝区学智路903号附12号龙湖U城听蓝湾二期',
        desc: '场馆占地550㎡｜家庭式服务理念｜安全私密氛围双层空间｜楼上通透有氧区｜楼下全新器械区｜八角笼满足专业格斗需求｜WOC透明滑梯与少儿攀岩区｜24H刷脸扫码自由进出。',
        crowdCount: 18,
        capacity: 55,
        racksFree: 3,
        racksTotal: 4,
        oxygenOn: true,
        ecoLightMode: true,
        targetRevenue: 125000,
        breakevenLine: 82000,
        membershipRev: 49800,
        ptRev: 64260,
        otherRev: 4400
      },
      {
        id: 'jinfeng',
        name: '金凤软件园店',
        phone: '18523593417',
        distance: '1.8km',
        area: '800㎡',
        photo: './assets/v3/store-flagship.jpg',
        address: '重庆市沙坪坝区虎溪街道学成大道274号（金凤科创园-B1栋1楼）',
        desc: '场馆占地 800㎡｜宽敞明亮｜专为职场人士打造｜上班族在此释放压力｜团操课点燃每周活力｜器械齐全｜24H开放｜干湿分离淋浴间｜刷脸自由进出｜停车方便。',
        crowdCount: 24,
        capacity: 70,
        racksFree: 4,
        racksTotal: 5,
        oxygenOn: true,
        ecoLightMode: true,
        targetRevenue: 138000,
        breakevenLine: 88000,
        membershipRev: 61200,
        ptRev: 69400,
        otherRev: 5200
      },
      {
        id: 'fulifang',
        name: '富力坊店',
        phone: '18623065254',
        distance: '2.6km',
        area: '1300㎡',
        photo: './assets/v3/store-arena.jpg',
        address: '重庆市沙坪坝区虎溪街道大学城中路46号富力坊2楼',
        desc: '场馆占地 1300㎡｜宽敞明亮｜青春气息扑面而来｜每周团课燃爆激情｜独立卫浴贴心呵护｜专业教练｜器械齐全｜24H开放｜宽敞更衣室｜免费饮用水。',
        crowdCount: 36,
        capacity: 95,
        racksFree: 4,
        racksTotal: 6,
        oxygenOn: true,
        ecoLightMode: false,
        targetRevenue: 156000,
        breakevenLine: 98000,
        membershipRev: 74000,
        ptRev: 78500,
        otherRev: 6300
      },
      {
        id: 'weidianyuan',
        name: '微电园旗舰店',
        phone: '17623589243',
        distance: '4.3km',
        area: '480㎡',
        photo: './assets/v3/power-zone.jpg',
        address: '重庆市沙坪坝区永祥路金科天宸3街区2楼,永祥路105号附151号2-1',
        desc: '场馆占地 480㎡｜焕新启程｜新址面积拓展｜器材全面升级｜为会员雕琢舒适健身天地｜专业教练｜充足器材｜24H开放｜宽敞更衣室｜免费淋浴间。',
        crowdCount: 19,
        capacity: 52,
        racksFree: 3,
        racksTotal: 4,
        oxygenOn: true,
        ecoLightMode: true,
        targetRevenue: 118000,
        breakevenLine: 76000,
        membershipRev: 51000,
        ptRev: 61200,
        otherRev: 3800
      },
      {
        id: 'yuandongcheng',
        name: '远东城旗舰店',
        phone: '18580032901',
        distance: '14.2km',
        area: '650㎡',
        photo: './assets/v3/store-court.jpg',
        address: '重庆市江北区观音桥远东城购物中心B馆2楼（星巴克楼上）',
        desc: '场馆占地 650㎡｜进口高端器械｜24H开放｜金牌教练驻场，24H半场篮球随时开战！｜独立私教区与力量自由区科学分区。',
        crowdCount: 29,
        capacity: 68,
        racksFree: 2,
        racksTotal: 4,
        oxygenOn: true,
        ecoLightMode: false,
        targetRevenue: 162000,
        breakevenLine: 105000,
        membershipRev: 73500,
        ptRev: 86400,
        otherRev: 5900
      },
      {
        id: 'ibox',
        name: '观音桥IBOX游乐场店',
        phone: '18996484605',
        distance: '14.8km',
        area: '490㎡',
        photo: './assets/v3/store-gate.jpg',
        address: '重庆市江北区观音桥街道建新北路25号IBOX游乐场2楼正中央',
        desc: '场馆占地 490㎡｜专业教练1对1定制训练方案｜24H开放｜器械充足｜分区科学｜高峰时段零排队｜定期维护保养。',
        crowdCount: 22,
        capacity: 55,
        racksFree: 3,
        racksTotal: 4,
        oxygenOn: true,
        ecoLightMode: true,
        targetRevenue: 135000,
        breakevenLine: 89000,
        membershipRev: 62000,
        ptRev: 66800,
        otherRev: 4100
      },
      {
        id: 'yingjia',
        name: '融恒盈嘉中心店',
        phone: '18996484605',
        distance: '15.1km',
        area: '360㎡',
        photo: './assets/v3/store-flagship.jpg',
        address: '重庆市江北区观音桥步行街2号附6号（盈嘉中心6楼）',
        desc: '场馆占地 360㎡｜核心商圈精品24H智能铁馆｜1对1定制训练方案｜器械充足分区科学｜下楼即达观音桥地铁站。',
        crowdCount: 14,
        capacity: 42,
        racksFree: 2,
        racksTotal: 3,
        oxygenOn: false,
        ecoLightMode: true,
        targetRevenue: 102000,
        breakevenLine: 68000,
        membershipRev: 48200,
        ptRev: 49600,
        otherRev: 2900
      }
    ],

    activities: [
      {
        id: 'act_warm',
        title: '岁末温暖 感恩相伴',
        subtitle: '岁末温暖 感恩相伴——致每一位携手同行的伙伴',
        photo: './assets/v3/activity-lounge.jpg',
        period: '2026.12.01 — 2026.12.31 · 重庆七店同庆',
        detail: '索耐尔坚持每月举办会员社群活动，打破传统健身空间边界。本月到店完成 8 次训练打卡即可在积分商城免费兑换 SNR 大黄蜂限定摇摇杯，老会员携好友体验赠双人 7 天 24H 畅练权益。',
        joined: false
      },
      {
        id: 'act_night',
        title: '24H 城市夜练自律挑战',
        subtitle: '21:30 后错峰入场打卡 · 累计解锁双倍健康积分',
        photo: './assets/v3/store-arena.jpg',
        period: '2026.12.10 — 2027.01.10 · 全城 24H 门禁自动记次',
        detail: '专为职场加班族与高校夜练人群打造：晚间 21:30 至次日清晨 07:00 刷码入场完成训练，每次自动奖励 +30 SNR 健康积分。',
        joined: true
      }
    ],

    courses: [
      {
        id: 'crs_yoga',
        title: '瑜伽课',
        en: 'YOGA',
        photo: './assets/v3/course-yoga.jpg',
        desc: '核心内容：传统哈他与流瑜伽体式结合呼吸控制，强化深层核心肌群与脊柱灵活性，缓解职场久坐肩颈僵硬。',
        schedule: '今日 19:00–19:50 · 龙湖听蓝湾旗舰店',
        coachName: '曾静',
        price: 39,
        spotsLeft: 4,
        joined: false
      },
      {
        id: 'crs_aerial',
        title: '空中瑜伽',
        en: 'AERIAL YOGA',
        photo: './assets/v3/course-aerial.jpg',
        desc: '核心内容：借助专业承重吊床完成零压延展体式，实现脊柱牵引减压、核心控制提升与肩背舒展。',
        schedule: '明日 15:00–15:50 · 富力坊店',
        coachName: '王薇',
        price: 49,
        spotsLeft: 3,
        joined: false
      },
      {
        id: 'crs_pilates',
        title: '普拉提',
        en: 'PILATES',
        photo: './assets/v3/course-pilates.jpg',
        desc: '核心内容：围绕核心床与垫上精准控制，强化骨盆稳定、腹横肌激活与久坐伏案体态重塑。',
        schedule: '今日 20:10–21:00 · 金凤软件园店',
        coachName: '罗红',
        price: 49,
        spotsLeft: 2,
        joined: true
      },
      {
        id: 'crs_spinning',
        title: '动感单车',
        en: 'SPINNING',
        photo: './assets/v3/course-cycle.jpg',
        desc: '核心内容：高强度间歇骑行（HIIT），模拟爬坡与冲刺训练场景，单节高效燃脂 450–550 kcal。',
        schedule: '明日 19:30–20:15 · 富力坊店',
        coachName: '石庆富',
        price: 39,
        spotsLeft: 6,
        joined: false
      },
      {
        id: 'crs_animal',
        title: '动物流',
        en: 'ANIMAL FLOW',
        photo: './assets/v3/course-animal.jpg',
        desc: '核心内容：融合兽式爬行、蟹式伸展与地面自重流动控制，提升全身多关节协调性、核心爆发力与灵活性。',
        schedule: '周日 16:00–16:50 · 远东城旗舰店',
        coachName: '唐恒',
        price: 45,
        spotsLeft: 5,
        joined: false
      }
    ],

    mallProducts: [
      // 服务商城 (cash)
      {
        id: 'mp_month',
        mall: 'service',
        cats: ['recommend', 'hot', 'card'],
        title: '健身月卡（24H不限次）',
        subtitle: '30天全器械畅练 · 刷脸/扫码自由进出 · 零推销',
        price: 298,
        origPrice: 398,
        thumb: './assets/v3/card-vip.jpg',
        badge: '30 DAYS',
        grantDays: 30
      },
      {
        id: 'mp_season',
        mall: 'service',
        cats: ['hot', 'card'],
        title: '【单人24H畅练季卡】',
        subtitle: '90天重庆七店通用 · 含1次7天免费停卡权益',
        price: 698,
        origPrice: 894,
        thumb: './assets/v3/card-vip.jpg',
        badge: '90 DAYS',
        grantDays: 90
      },
      {
        id: 'mp_year',
        mall: 'service',
        cats: ['recommend', 'hot', 'card'],
        title: '【单人24H健身年卡】',
        subtitle: '365天全城七店通用 · 日均仅 ¥6.5',
        price: 2380,
        origPrice: 3380,
        thumb: './assets/v3/card-vip.jpg',
        badge: '365 VIP',
        grantDays: 365
      },
      {
        id: 'mp_pt10',
        mall: 'service',
        cats: ['recommend', 'course'],
        title: '共纪认证 · 10节私教成长小课包',
        subtitle: '完课发送共纪反馈才扣1节 · 含阶段复盘与成长信 · 免场地费',
        price: 2600,
        origPrice: 3000,
        thumb: './assets/v3/power-zone.jpg',
        badge: '10 PT',
        grantLessons: 10
      },
      {
        id: 'mp_pt1',
        mall: 'service',
        cats: ['course'],
        title: '1对1体态评估与力量体验课',
        subtitle: '60分钟身体功能筛查 + 定制周训练处方',
        price: 99,
        origPrice: 260,
        thumb: './assets/v3/course-pilates.jpg',
        badge: '1V1',
        grantLessons: 1
      },
      {
        id: 'mp_gear_bag',
        mall: 'service',
        cats: ['gear'],
        title: 'SNR干湿分离大容量健身包',
        subtitle: '独立鞋仓 + 防水耐磨涂层 · 门店自提',
        price: 129,
        origPrice: 169,
        thumb: './assets/v3/merch-gear.jpg',
        badge: 'SNR'
      },
      {
        id: 'mp_gear_cup',
        mall: 'service',
        cats: ['gear'],
        title: 'SNR大黄蜂摇摇杯 600ml',
        subtitle: '食品级 Tritan + 316不锈钢搅拌球',
        price: 39,
        origPrice: 59,
        thumb: './assets/v3/merch-gear.jpg',
        badge: '600ML'
      },
      // 积分商城 (points)
      {
        id: 'pt_shaker',
        mall: 'points',
        cats: ['recommend', 'hot', 'gear'],
        title: 'SNR大黄蜂摇摇杯',
        subtitle: '签到打卡积分免费兑 · 门店前台/自助柜核销',
        points: 600,
        thumb: './assets/v3/merch-gear.jpg',
        badge: 'GIFT'
      },
      {
        id: 'pt_wrist',
        mall: 'points',
        cats: ['recommend', 'hot', 'gear'],
        title: 'SNR静音炫彩腕力球',
        subtitle: '纯机械自启动 · 强化小臂握力与手腕稳定',
        points: 1200,
        thumb: './assets/v3/power-zone.jpg',
        badge: 'GEAR'
      },
      {
        id: 'pt_bag',
        mall: 'points',
        cats: ['recommend', 'gear'],
        title: 'SNR干湿分离大容量健身包',
        subtitle: '索耐尔定制黑黄徽标款',
        points: 2000,
        thumb: './assets/v3/merch-gear.jpg',
        badge: 'SNR'
      },
      {
        id: 'pt_frisbee',
        mall: 'points',
        cats: ['recommend', 'hot', 'gear'],
        title: 'SNR大黄蜂飞盘',
        subtitle: '175g 标准竞技配重户外飞盘',
        points: 900,
        thumb: './assets/v3/course-animal.jpg',
        badge: '175G'
      },
      {
        id: 'pt_daypass',
        mall: 'points',
        cats: ['card', 'course'],
        title: '24H 单次亲友畅练体验券',
        subtitle: '可转赠好友扫码过闸体验一次',
        points: 500,
        thumb: './assets/v3/card-vip.jpg',
        badge: '1 DAY',
        grantDays: 1
      }
    ],

    cart: [],

    coaches: [
      {
        id: 'c_luo',
        name: '罗红',
        rank: '金',
        isGold: true,
        gender: '♀',
        age: 33,
        weight: '56kg',
        height: '168cm',
        photo: './assets/v3/coach-luo.jpg',
        storeId: 'tinglanwan',
        specialty: '国家职业资格认证私人教练，专注体态矫正、女性塑形与运动营养恢复',
        unitPrice: 260,
        targetValue: 22000,
        actualValue: 24960,
        targetLessons: 85,
        actualLessons: 96,
        renewalRate: 84,
        referrals: [
          { memberRef: '李女士（听蓝湾业主）', note: '体验后购10节小课包' },
          { memberRef: '陈先生', note: '办理单人24H年卡' },
          { memberRef: '赵同学', note: '办理健身月卡' }
        ],
        assistCount: 6,
        disciplineCheck: '通过',
        serviceCheck: '通过',
        evidenceTraces: 36,
        overdueFeedbacks: 0
      },
      {
        id: 'c_shi',
        name: '石庆富',
        rank: '金',
        isGold: true,
        gender: '♂',
        age: 29,
        weight: '83kg',
        height: '187cm',
        photo: './assets/v3/coach-shi.jpg',
        storeId: 'jinfeng',
        specialty: '从业9年、累计上万节私教经验，擅长增肌塑形、拳击体能与减脂突破',
        unitPrice: 260,
        targetValue: 22000,
        actualValue: 23400,
        targetLessons: 85,
        actualLessons: 90,
        renewalRate: 80,
        referrals: [{ memberRef: '金凤园区王工', note: '购10节私教包' }],
        assistCount: 5,
        disciplineCheck: '通过',
        serviceCheck: '通过',
        evidenceTraces: 31,
        overdueFeedbacks: 0
      },
      {
        id: 'c_zeng',
        name: '曾静',
        rank: '银',
        isGold: false,
        gender: '♀',
        age: 32,
        weight: '55kg',
        height: '165cm',
        photo: './assets/v3/coach-zeng.jpg',
        storeId: 'jinfeng',
        specialty: '7年专业教练经验，ICF认证，擅长增肌减脂、产后核心恢复与运动心理引导',
        unitPrice: 240,
        targetValue: 18000,
        actualValue: 19200,
        targetLessons: 75,
        actualLessons: 80,
        renewalRate: 76,
        referrals: [{ memberRef: '周女士', note: '办理季卡' }],
        assistCount: 4,
        disciplineCheck: '通过',
        serviceCheck: '通过',
        evidenceTraces: 26,
        overdueFeedbacks: 0
      },
      {
        id: 'c_tang',
        name: '唐恒',
        rank: '铜',
        isGold: false,
        gender: '♂',
        age: 29,
        weight: '70kg',
        height: '170cm',
        photo: './assets/v3/coach-tang.jpg',
        storeId: 'tinglanwan',
        specialty: '擅长增肌减脂、女子塑形、动物流功能训练与备赛指导',
        unitPrice: 220,
        targetValue: 16000,
        actualValue: 11440,
        targetLessons: 70,
        actualLessons: 52,
        renewalRate: 58,
        referrals: [],
        assistCount: 2,
        disciplineCheck: '通过',
        serviceCheck: '异常',
        evidenceTraces: 15,
        overdueFeedbacks: 2
      },
      {
        id: 'c_liu',
        name: '刘灵',
        rank: '银',
        isGold: false,
        gender: '♂',
        age: 30,
        weight: '74kg',
        height: '172cm',
        photo: './assets/v3/coach-liu.jpg',
        storeId: 'fulifang',
        specialty: '从业6年，国际认证私人教练，擅长增肌塑形、运动拉伸与体态纠正',
        unitPrice: 240,
        targetValue: 18000,
        actualValue: 18720,
        targetLessons: 75,
        actualLessons: 78,
        renewalRate: 74,
        referrals: [{ memberRef: '富力坊张同学', note: '办理月卡' }],
        assistCount: 5,
        disciplineCheck: '通过',
        serviceCheck: '通过',
        evidenceTraces: 24,
        overdueFeedbacks: 0
      },
      {
        id: 'c_wang',
        name: '王薇',
        rank: '金',
        isGold: true,
        gender: '♀',
        age: 37,
        weight: '65kg',
        height: '168cm',
        photo: './assets/v3/coach-wang.jpg',
        storeId: 'weidianyuan',
        specialty: '零基础会员友好型力量塑形、空中瑜伽与臀腿线条雕刻',
        unitPrice: 260,
        targetValue: 20000,
        actualValue: 21320,
        targetLessons: 78,
        actualLessons: 82,
        renewalRate: 81,
        referrals: [{ memberRef: '林女士', note: '购10节小课包' }],
        assistCount: 6,
        disciplineCheck: '通过',
        serviceCheck: '通过',
        evidenceTraces: 29,
        overdueFeedbacks: 0
      }
    ],

    activeMemberId: 'm_shen',
    members: [
      {
        id: 'm_shen',
        name: '沈知夏',
        phoneTail: '0188',
        coachNoteName: '知夏（设计师·伏案肩颈敏感）',
        gender: '女',
        age: 28,
        height: 165,
        weight: 56.4,
        joinedDays: 128,
        points: 1280,
        checkedInToday: false,
        streakDays: 6,
        checkedDaysDec: [1, 2, 4, 6, 8, 10, 11],
        status: 'formal',
        coachId: 'c_luo',
        cardName: '24H 自由健身月卡',
        cardDaysLeft: 23,
        lockerNo: 'A-16',
        totalLessons: 10,
        usedLessons: 7,
        remainingLessons: 3,
        goal: '减脂塑形 + 改善久坐腰背僵硬，稳定每周 3 练习惯',
        caution: '左肩胛下沉控制偏弱，深蹲避免早期大重量塌腰',
        availableTime: '周二/周四 19:30 后，周六下午',
        mentalState: '昨晚睡满 7.4h，精神很稳，腰背轻松很多',
        monthlyCheckins: 9,
        lastGateEntry: '12月11日 19:22 · 龙湖听蓝湾旗舰店刷脸入场',
        targetKcal: 1650,
        waterMl: 1650,
        waterTargetMl: 2200,
        tagText: '剩3节 · 围度睡眠双改善 · 自然续课窗口',
        pointsHistory: [
          { id: 'ph_1', title: '龙湖听蓝湾旗舰店 · 到店训练签到', delta: '+20', time: '2026-12-11 19:23' },
          { id: 'ph_2', title: '完成共纪第7节私教课后打卡', delta: '+30', time: '2026-12-10 20:40' },
          { id: 'ph_3', title: '24H 晚间错峰夜练激励', delta: '+30', time: '2026-12-08 21:45' },
          { id: 'ph_4', title: '开通单人月卡赠礼积分', delta: '+1200', time: '2026-11-18 20:05' }
        ],
        bodyLogs: [
          { date: '11-18', weight: 58.6, waist: 70.0, hip: 92.4, sleep: 6.1 },
          { date: '11-25', weight: 57.9, waist: 68.9, hip: 92.0, sleep: 6.6 },
          { date: '12-02', weight: 57.2, waist: 67.8, hip: 91.8, sleep: 7.0 },
          { date: '12-09', weight: 56.6, waist: 67.0, hip: 91.6, sleep: 7.2 },
          { date: '12-12', weight: 56.4, waist: 66.8, hip: 91.5, sleep: 7.4 }
        ],
        meals: [
          {
            id: 'meal_1',
            time: '08:25',
            items: '全麦欧包 75g · 水煮蛋 2个(110g) · 无糖美式',
            kcal: 345,
            protein: 21.4,
            carbs: 36.2,
            fat: 11.8
          },
          {
            id: 'meal_2',
            time: '12:40',
            items: '香煎鸡胸肉 150g · 杂粮饭 160g · 清炒西兰花 180g',
            kcal: 520,
            protein: 42.5,
            carbs: 54.0,
            fat: 10.6
          }
        ],
        calendarActivities: {
          '2026-12-02': [
            {
              id: 'a1202',
              type: 'pt',
              status: 'done',
              title: '上肢拉与肩胛稳定（第5节）',
              time: '19:30',
              kcalRange: '245–285 kcal',
              exercises: ['弹力带肩胛激活 2×15 · RPE 6', '高位宽握下拉 4×12 · 25kg · RPE 7.5', '坐姿绳索划船 4×12 · 22.5kg · RPE 8'],
              feedback: {
                sentAt: '12-02 20:42',
                summary: '今天状态从容很多，左肩耸肩代偿明显减少，25kg下拉全程能稳住沉肩。',
                progress: '背阔肌发力感清晰建立',
                nextFocus: '下节推进单臂划船抗旋转控制'
              }
            }
          ],
          '2026-12-04': [
            {
              id: 'a1204',
              type: 'self',
              status: 'done',
              title: '24H自主力量 · 臀腿基础巩固',
              time: '20:10',
              kcalRange: '260–300 kcal',
              exercises: ['高脚杯深蹲 4×12 · 12kg', '哑铃罗马尼亚硬拉 4×12 · 24kg']
            }
          ],
          '2026-12-06': [
            {
              id: 'a1206',
              type: 'cardio',
              status: 'done',
              title: '独立有氧 · 坡度快走 35 分钟',
              time: '16:20',
              kcalRange: '210 kcal · 心率平稳'
            }
          ],
          '2026-12-10': [
            {
              id: 'a1210',
              type: 'pt',
              status: 'done',
              title: '背部线条与肩袖稳定（第7节）',
              time: '19:30',
              kcalRange: '255–295 kcal',
              exercises: ['高位宽握下拉 4×12 · 27.5kg · RPE 7.5', '单臂哑铃划船 4×12/侧 · 10kg · RPE 8', '绳索面拉 3×15 · 12.5kg'],
              feedback: {
                sentAt: '12-10 20:39',
                summary: '27.5kg 下拉顺利突破！最棒的是这周连续改稿加班，后背也没再酸痛僵硬。',
                progress: '下拉负荷 +2.5kg 且离心控制极稳',
                nextFocus: '12月12日第8节：上肢推拉协调与核心稳定'
              }
            }
          ],
          '2026-12-12': [
            {
              id: 'a1212',
              type: 'pt',
              status: 'open',
              title: '上肢推拉协调与核心稳定（第8节待上）',
              time: '19:30',
              exercises: ['上斜哑铃推举 4×12 · 8kg×2（计划）', '坐姿窄距划船 4×12 · 25kg（计划）', '平板支撑交替摸肩 3×16（计划）']
            }
          ]
        },
        growthLetters: [
          {
            id: 'gl_1',
            stageTitle: '第1阶段成长信 · 从紧绷疲惫到掌控身体节奏',
            period: '2026.11.18 — 2026.12.11',
            sentAt: '2026-12-11 21:15',
            coachName: '罗红',
            verifiedMetrics: '实测体重 58.6kg → 56.4kg (-2.2kg)｜腰围 70.0cm → 66.8cm (-3.2cm)｜睡眠 6.1h → 7.4h｜完成私教 7 节 + 24H自主训练 5 次',
            content: `知夏：\n\n翻看这 24 天你在索耐尔听蓝湾店留下的真实训练记录，最让我替你开心的不只是体重下降 2.2kg、腰围收紧 3.2cm，而是你这周进馆时说：“改稿到晚上十点，后背居然没像以前那样僵得睡不着。”\n\n刚来时你左肩习惯性耸起，睡眠只有 6 小时出头。我们按每周 2 节私教带训 + 1 次你在 24H 场馆自主巩固的节奏，把高位下拉从 20kg 稳稳推到 27.5kg，睡眠也稳定到了 7.4 小时。\n\n目前 10 节成长小课包还剩 3 节，接下来我们会重点做好独立动作处方的衔接——无论下一阶段你选择继续结伴进阶，还是在索耐尔 24H 场馆更自信地自主训练，这份身体控制力已经是真正属于你的资产。\n\n今晚 19:30 场馆见！`
          }
        ]
      },
      {
        id: 'm_zhou',
        name: '周牧野',
        coachNoteName: '牧野（工程师·晚21点错峰三大项）',
        gender: '男',
        age: 31,
        height: 178,
        weight: 75.3,
        joinedDays: 215,
        points: 2450,
        status: 'formal',
        coachId: 'c_luo',
        cardName: '单人24H健身年卡',
        cardDaysLeft: 284,
        lockerNo: 'B-08',
        totalLessons: 24,
        usedLessons: 8,
        remainingLessons: 16,
        goal: '深蹲突破 120kg，卧推突破 90kg',
        caution: '右腕旧伤，大重量推举需配护腕',
        availableTime: '周一/三/五 21:00 后',
        mentalState: '睡眠 7.1h，状态饱满',
        monthlyCheckins: 12,
        lastGateEntry: '12月11日 21:40 · 龙湖听蓝湾旗舰店扫码入场',
        targetKcal: 2450,
        waterMl: 2400,
        waterTargetMl: 2800,
        tagText: '高频稳定 · 24H晚间错峰铁粉',
        bodyLogs: [
          { date: '11-20', weight: 74.2, waist: 79.5, hip: 96.0, sleep: 6.8 },
          { date: '12-11', weight: 75.3, waist: 79.0, hip: 96.8, sleep: 7.1 }
        ],
        meals: [],
        calendarActivities: {},
        growthLetters: []
      },
      {
        id: 'm_xu',
        name: '许清禾',
        coachNoteName: '清禾（年底财务封账忙·需温和关怀）',
        gender: '女',
        age: 33,
        height: 162,
        weight: 54.2,
        joinedDays: 64,
        points: 680,
        status: 'formal',
        coachId: 'c_tang',
        cardName: '单人24H畅练季卡',
        cardDaysLeft: 46,
        lockerNo: 'A-05',
        totalLessons: 10,
        usedLessons: 5,
        remainingLessons: 5,
        goal: '核心恢复与肩颈舒缓',
        caution: '睡眠不足时禁排高冲击HIIT，优先呼吸与轻抗阻恢复',
        availableTime: '周末上午',
        mentalState: '近11天未到店，年底结账压力较大',
        monthlyCheckins: 2,
        lastGateEntry: '12月01日 10:15 · 龙湖听蓝湾旗舰店',
        targetKcal: 1580,
        waterMl: 1200,
        waterTargetMl: 2000,
        tagText: '连续11天未刷门禁 · 建议非推销关怀',
        bodyLogs: [
          { date: '11-22', weight: 54.5, waist: 68.5, hip: 90.5, sleep: 6.2 },
          { date: '12-01', weight: 54.2, waist: 68.0, hip: 90.4, sleep: 5.9 }
        ],
        meals: [],
        calendarActivities: {},
        growthLetters: []
      }
    ],

    orders: [
      { id: 'SN26120588', cat: '会员卡', status: '已完成', title: '健身月卡（24H不限次）', storeName: '龙湖听蓝湾旗舰店', amount: '¥298.00', date: '2026-12-05 19:10' },
      { id: 'SN26111812', cat: '健身课', status: '待核销', title: '共纪认证 · 10节私教成长小课包（罗红）', storeName: '龙湖听蓝湾旗舰店', amount: '¥2600.00', date: '2026-11-18 20:05' },
      { id: 'SN26120931', cat: '健身器材', status: '已完成', title: 'SNR大黄蜂摇摇杯（积分兑换）', storeName: '龙湖听蓝湾旗舰店', amount: '600 积分', date: '2026-12-09 18:30' }
    ],

    coachTasks: [
      {
        id: 'ct_1',
        coachName: '罗红',
        memberName: '沈知夏',
        time: '今日 · 门店智能参谋推送',
        title: '沈知夏 10节小课包仅剩 3 节（腰围 -3.2cm、睡眠升至 7.4h），建议结合第1阶段《成长信》温和沟通下阶段进阶意愿。',
        done: false
      }
    ],

    iotLogs: [
      { id: 'il_1', time: '13:05', store: '龙湖听蓝湾旗舰店', tag: '门禁正常', text: '会员 沈*夏 刷脸通过一楼 24H 智能闸机，联动唤醒 A-16 更衣柜。' },
      { id: 'il_2', time: '02:15', store: '金凤软件园店', tag: '夜间节能', text: '01:00–05:30 无人区自动切换 35% 节能照度，器械区有人入场即刻全亮。' },
      { id: 'il_3', time: '昨日 22:18', store: '观音桥IBOX游乐场店', tag: '防尾随', text: '双人贴近过闸触发语音温和提醒，同行朋友已现场扫码购 ¥29.9 单次体验卡入场。' }
    ],

    bossChat: [
      {
        role: 'assistant',
        text: '已同步重庆 7 店实时营收、24H 门禁客流与共纪私教存证。龙湖听蓝湾旗舰店本月实绩 ¥118,460（达成率 94.8%，已过盈亏线 +¥36,460），距 100% 目标仅差 ¥6,540。可直接点选下方问题或输入指令。'
      }
    ],

    courseDraft: {
      memberId: 'm_shen',
      date: '2026-12-12',
      title: '上肢推拉协调与核心稳定（第8节）',
      durationMin: 55,
      voiceTranscript: '',
      exercises: [
        { name: '上斜哑铃推举', sets: 4, reps: '12', weight: '8kg×2', rpe: '7.5' },
        { name: '坐姿窄距划船', sets: 4, reps: '12', weight: '25kg', rpe: '8.0' },
        { name: '平板支撑交替摸肩', sets: 3, reps: '16', weight: '自重', rpe: '7.5' }
      ],
      summary: '全程左肩沉肩控制比第5节稳太多，推举与划船节奏非常干净。',
      progress: '窄距划船 25kg 离心扎实，核心抗旋转零晃动',
      nextFocus: '下周二第9节：臀腿铰链巩固 + 24H自主训练处方交接',
      privateNote: '内部备注（仅教练可见）：知夏主动问起下一轮10节课排期，等她看完阶段成长信后顺势沟通。',
      savedAt: ''
    }
  };
}

class SonearV2Store {
  constructor() {
    this.listeners = new Set();
    this.channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null;
    this.state = this._load();

    if (this.channel) {
      this.channel.onmessage = (ev) => {
        if (ev.data?.type === 'SYNC') {
          this.state = this._load();
          this._emit(false);
        }
      };
    }
    window.addEventListener('storage', (ev) => {
      if (ev.key === STORAGE_KEY) {
        this.state = this._load();
        this._emit(false);
      }
    });
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const init = createInitialState();
    this._save(init);
    return init;
  }

  _save(st = this.state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  _emit(broadcast = true) {
    this._save();
    if (broadcast && this.channel) {
      this.channel.postMessage({ type: 'SYNC', ts: Date.now() });
    }
    this.listeners.forEach((fn) => fn(this.state));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  resetDemo() {
    this.state = createInitialState();
    this._emit(true);
  }

  getStore(id = this.state.currentStoreId) {
    return this.state.stores.find((s) => s.id === id) || this.state.stores[0];
  }

  setStore(id) {
    this.state.currentStoreId = id;
    this._emit(true);
  }

  getMember(id = this.state.activeMemberId) {
    return this.state.members.find((m) => m.id === id) || this.state.members[0];
  }

  setActiveMember(id) {
    this.state.activeMemberId = id;
    this.state.courseDraft.memberId = id;
    this._emit(true);
  }

  /* 1. Working Daily Check-In (Fixes broken location failure & broken hearts!) */
  checkInToday() {
    const m = this.getMember('m_shen');
    const st = this.getStore();
    if (m.checkedInToday) return `今日已在 ${st.name} 完成签到（连续 ${m.streakDays} 天）`;
    m.checkedInToday = true;
    m.streakDays += 1;
    if (!m.checkedDaysDec.includes(12)) m.checkedDaysDec.push(12);
    m.points += 20;
    m.pointsHistory.unshift({
      id: 'ph_' + Date.now(),
      title: `${st.name} · 每日到店定位签到`,
      delta: '+20',
      time: '2026-12-12 刚刚'
    });
    this._emit(true);
    return `签到成功！定位：${st.name}，SNR健康账户 +20 积分（当前 ${m.points} 积分）`;
  }

  /* 2. 24H Gate Unlock & Smart Locker */
  unlockGate(method = '24H动态码') {
    const st = this.getStore();
    const m = this.getMember('m_shen');
    st.crowdCount = Math.min(st.capacity, st.crowdCount + 1);
    m.monthlyCheckins += 1;
    const hhmm = new Date().toTimeString().slice(0, 5);
    m.lastGateEntry = `今日 ${hhmm} · ${st.name}${method}过闸`;
    this.state.iotLogs.unshift({
      id: 'il_' + Date.now(),
      time: hhmm,
      store: st.name,
      tag: '实时过闸',
      text: `会员 ${m.name} 使用「${method}」开启 24H 智能门禁入场，更衣柜 ${m.lockerNo} 已联动待命。`
    });
    this._emit(true);
    return `${st.name}闸机已开锁放行！智能更衣柜 ${m.lockerNo} 可直接使用。`;
  }

  /* 3. Dual Mall Cart & Checkout / Points Redemption */
  addToCart(prodId) {
    const prod = this.state.mallProducts.find((p) => p.id === prodId);
    if (!prod) return '';
    const existing = this.state.cart.find((c) => c.prodId === prodId);
    if (existing) existing.qty += 1;
    else this.state.cart.push({ prodId, qty: 1 });
    this._emit(true);
    return `已加入清单：${prod.title}`;
  }

  checkoutCart() {
    if (!this.state.cart.length) return '请先点击商品右侧 + 号加入清单';
    const m = this.getMember('m_shen');
    const st = this.getStore();
    let cashTotal = 0;
    let ptsTotal = 0;
    const titles = [];

    for (const item of this.state.cart) {
      const p = this.state.mallProducts.find((x) => x.id === item.prodId);
      if (!p) continue;
      titles.push(`${p.title}×${item.qty}`);
      if (p.mall === 'points') {
        ptsTotal += (p.points || 0) * item.qty;
      } else {
        cashTotal += (p.price || 0) * item.qty;
      }
    }

    if (ptsTotal > m.points) {
      return `积分不足：需 ${ptsTotal} 积分，当前 SNR健康账户余额 ${m.points} 积分`;
    }

    // Apply grants & revenue
    for (const item of this.state.cart) {
      const p = this.state.mallProducts.find((x) => x.id === item.prodId);
      if (!p) continue;
      if (p.grantDays) m.cardDaysLeft += p.grantDays * item.qty;
      if (p.grantLessons) {
        m.totalLessons += p.grantLessons * item.qty;
        m.remainingLessons += p.grantLessons * item.qty;
        st.ptRev += (p.price || 0) * item.qty;
      } else if (p.mall === 'service') {
        if (p.cats.includes('card')) st.membershipRev += (p.price || 0) * item.qty;
        else st.otherRev += (p.price || 0) * item.qty;
      }
    }

    if (ptsTotal > 0) {
      m.points -= ptsTotal;
      m.pointsHistory.unshift({
        id: 'ph_' + Date.now(),
        title: `积分商城兑换：${titles.join('、')}`,
        delta: `-${ptsTotal}`,
        time: '2026-12-12 刚刚'
      });
    }

    this.state.orders.unshift({
      id: 'SN' + String(Date.now()).slice(-8),
      cat: ptsTotal > 0 && cashTotal === 0 ? '健身器材' : '会员卡',
      status: '已完成',
      title: titles.join(' + '),
      storeName: st.name,
      amount: cashTotal > 0 && ptsTotal > 0 ? `¥${cashTotal} + ${ptsTotal}积分` : ptsTotal > 0 ? `${ptsTotal} 积分` : `¥${cashTotal.toFixed(2)}`,
      date: '2026-12-12 ' + new Date().toTimeString().slice(0, 5)
    });

    this.state.cart = [];
    this._emit(true);
    return `结算成功！订单已写入「我的订单」，权益与门店业绩已实时生效。`;
  }

  /* 4. Course & Activity & 1v1 PT Booking */
  toggleCourseBooking(courseId) {
    const c = this.state.courses.find((x) => x.id === courseId);
    if (!c) return '';
    if (c.joined) {
      c.joined = false;
      c.spotsLeft += 1;
      this._emit(true);
      return `已取消「${c.title}」预约，名额已退回`;
    }
    c.joined = true;
    c.spotsLeft = Math.max(0, c.spotsLeft - 1);
    this.getStore().otherRev += c.price;
    this._emit(true);
    return `已预约「${c.title}」（${c.schedule}），到店刷门禁自动核销`;
  }

  toggleActivityJoin(actId) {
    const a = this.state.activities.find((x) => x.id === actId);
    if (!a) return '';
    a.joined = !a.joined;
    this._emit(true);
    return a.joined ? `报名成功！「${a.title}」已关联您的门禁打卡记录` : `已取消活动报名`;
  }

  bookCoachSlot({ coachId, date, slot, note }) {
    const m = this.getMember('m_shen');
    const c = this.state.coaches.find((x) => x.id === coachId) || this.state.coaches[0];
    if (!m.calendarActivities[date]) m.calendarActivities[date] = [];
    m.calendarActivities[date].push({
      id: 'pt_' + Date.now(),
      type: 'pt',
      status: 'open',
      title: `私教预约 · ${note || '定制训练'}（${c.name}）`,
      time: slot,
      exercises: ['已同步教练共纪工作台备课 · 完课发送反馈后才核销 1 课时']
    });
    this._emit(true);
    return `已预约 ${date.slice(5)} ${slot} ${c.name}教练课程（完课发反馈后扣课，免场地费）`;
  }

  /* 5. Member Gongji Self-Workout, Diet, Water, Body & Profile Edit */
  addSelfWorkout({ date, type, title }) {
    const m = this.getMember();
    if (!m.calendarActivities[date]) m.calendarActivities[date] = [];
    m.calendarActivities[date].push({
      id: 'sw_' + Date.now(),
      type, // 'self' | 'cardio'
      status: 'done',
      title,
      time: '24H场馆打卡',
      kcalRange: type === 'cardio' ? '220 kcal · 不扣私教课时' : '270 kcal · 自主力量不扣课时'
    });
    this._emit(true);
  }

  addMeal({ items, kcal, protein, carbs, fat, waterAdd = 0 }) {
    const m = this.getMember('m_shen');
    m.meals.push({
      id: 'ml_' + Date.now(),
      time: new Date().toTimeString().slice(0, 5),
      items,
      kcal: Number(kcal),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat)
    });
    if (Number(waterAdd) > 0) m.waterMl += Number(waterAdd);
    this._emit(true);
  }

  saveWater(ml) {
    const m = this.getMember('m_shen');
    m.waterMl = Math.max(0, Number(ml) || 0);
    this._emit(true);
  }

  saveBodyAndProfile({ age, height, weight, waist, sleep, mentalState }) {
    const m = this.getMember('m_shen');
    if (age) m.age = Number(age);
    if (height) m.height = Number(height);
    if (weight) m.weight = Number(weight);
    const last = m.bodyLogs[m.bodyLogs.length - 1];
    const nextEntry = {
      date: '12-12',
      weight: weight ? Number(weight) : last.weight,
      waist: waist ? Number(waist) : last.waist,
      hip: last.hip,
      sleep: sleep ? Number(sleep) : last.sleep
    };
    if (last.date === '12-12') m.bodyLogs[m.bodyLogs.length - 1] = nextEntry;
    else m.bodyLogs.push(nextEntry);
    if (mentalState) m.mentalState = mentalState;
    this._emit(true);
  }

  /* 6. Coach Gongji 30s Voice Course Recorder & Growth Letter */
  saveDraftOnly(patch) {
    Object.assign(this.state.courseDraft, patch, { savedAt: new Date().toTimeString().slice(0, 5) });
    this._emit(true);
    return '草稿已保存（保留48小时，未发送给会员，未扣课时）';
  }

  sendCourseFeedback(patch) {
    Object.assign(this.state.courseDraft, patch);
    const d = this.state.courseDraft;
    const m = this.getMember(d.memberId);
    const coach = this.state.coaches.find((c) => c.id === m.coachId) || this.state.coaches[0];

    if (!m.calendarActivities[d.date]) m.calendarActivities[d.date] = [];
    let openPt = m.calendarActivities[d.date].find((a) => a.type === 'pt' && a.status === 'open');
    const exLines = d.exercises.map((e) => `${e.name} ${e.sets}×${e.reps} · ${e.weight} · RPE ${e.rpe}`);
    const fb = {
      sentAt: '12-12 ' + new Date().toTimeString().slice(0, 5),
      summary: d.summary,
      progress: d.progress,
      nextFocus: d.nextFocus
    };

    if (openPt) {
      openPt.status = 'done';
      openPt.title = d.title;
      openPt.kcalRange = '265–310 kcal';
      openPt.exercises = exLines;
      openPt.feedback = fb;
    } else {
      m.calendarActivities[d.date].push({
        id: 'ptd_' + Date.now(),
        type: 'pt',
        status: 'done',
        title: d.title,
        time: '19:30',
        kcalRange: '265–310 kcal',
        exercises: exLines,
        feedback: fb
      });
    }

    if (m.remainingLessons > 0) {
      m.remainingLessons -= 1;
      m.usedLessons += 1;
    }
    coach.actualLessons += 1;
    coach.actualValue += coach.unitPrice;
    coach.evidenceTraces += 1;

    this._emit(true);
    return `课后反馈已送达 ${m.name}！核销 1 课时（剩 ${m.remainingLessons} 节），服务存证与门店课耗同步 +¥${coach.unitPrice}`;
  }

  sendGrowthLetter({ memberId, stageTitle, content }) {
    const m = this.getMember(memberId);
    const coach = this.state.coaches.find((c) => c.id === m.coachId) || this.state.coaches[0];
    const first = m.bodyLogs[0];
    const last = m.bodyLogs[m.bodyLogs.length - 1];
    m.growthLetters.unshift({
      id: 'gl_' + Date.now(),
      stageTitle,
      period: '2026.11.18 — 2026.12.12',
      sentAt: '2026-12-12 ' + new Date().toTimeString().slice(0, 5),
      coachName: coach.name,
      verifiedMetrics: first && last ? `体重 ${first.weight}→${last.weight}kg｜腰围 ${first.waist}→${last.waist}cm｜睡眠 ${first.sleep}→${last.sleep}h` : '阶段实录快照',
      content
    });
    coach.evidenceTraces += 1;
    this._emit(true);
    return `《${stageTitle}》已发送至 ${m.name} 的运动空间！`;
  }

  addReferral({ memberRef, note }) {
    const coach = this.state.coaches[0];
    coach.referrals.unshift({ memberRef, note: note || '已到店体验' });
    this._emit(true);
    return `转介绍「${memberRef}」已同步至门店月度 KPI 汇总表`;
  }

  /* 7. Boss 7-Store Revenue & Dual-Track Commission Matrix */
  getStoreFin(storeId = this.state.currentStoreId) {
    const s = this.getStore(storeId);
    let total = s.membershipRev + s.ptRev + s.otherRev;
    if (storeId === this.state.currentStoreId) {
      if (this.state.bossScenario === 'target_hit') total = Math.max(total, s.targetRevenue + 5200);
      else if (this.state.bossScenario === 'below_breakeven') total = Math.round(s.breakevenLine * 0.88);
    }
    const ratePct = ((total / s.targetRevenue) * 100).toFixed(1);
    return {
      ...s,
      totalActual: total,
      ratePct,
      hitTarget: total >= s.targetRevenue,
      aboveBreakeven: total >= s.breakevenLine,
      breakevenDiff: total - s.breakevenLine,
      targetDiff: s.targetRevenue - total
    };
  }

  computeKpiRows() {
    const fin = this.getStoreFin();
    const byCount = this.state.kpiMetricMode === 'count';
    return this.state.coaches.slice(0, 4).map((c) => {
      const target = byCount ? c.targetLessons : c.targetValue;
      const actual = byCount ? c.actualLessons : c.actualValue;
      const hit = actual >= target;

      let floatText = '0%';
      if (hit && fin.hitTarget) floatText = '+10%';
      else if (hit && !fin.hitTarget) floatText = '+5%';
      else if (!hit && (fin.hitTarget || fin.aboveBreakeven)) floatText = '0%';
      else floatText = '-10%';

      const anomalies = [];
      if (!hit) anomalies.push('个人未达标');
      if (!fin.aboveBreakeven) anomalies.push('门店未过盈亏线');
      if (c.serviceCheck === '异常' || c.overdueFeedbacks > 0) {
        anomalies.push(`服务异常(${c.overdueFeedbacks}节反馈逾期)`);
      }

      const kpiScore = Math.min(
        100,
        (hit ? 15 : 9) + Math.min(5, c.assistCount) + Math.min(25, Math.round(c.renewalRate * 0.29)) + Math.min(10, c.referrals.length * 4) + (c.serviceCheck === '通过' ? 24 : 13) + 20
      );

      return {
        ...c,
        unit: byCount ? '节' : '元',
        target,
        actual,
        hit,
        floatText,
        kpiScore,
        anomalies,
        isAnomaly: anomalies.length > 0
      };
    });
  }

  dispatchTask({ coachName, memberName, title }) {
    this.state.coachTasks.unshift({
      id: 'ct_' + Date.now(),
      coachName,
      memberName,
      time: '刚刚 · 店长/老板端派单',
      title,
      done: false
    });
    this._emit(true);
    return `已推送跟进任务至 ${coachName} 教练的共纪工作台`;
  }

  askBoss(q) {
    const fin = this.getStoreFin();
    const all7 = this.state.stores.reduce((s, x) => s + x.membershipRev + x.ptRev + x.otherRev, 0);
    this.state.bossChat.push({ role: 'user', text: q });
    let ans = '';
    if (q.includes('目标') || q.includes('盈亏')) {
      ans = `${fin.name}当前总实绩 ¥${fin.totalActual.toLocaleString()}（达成率 ${fin.ratePct}%），已过盈亏线 +¥${fin.breakevenDiff.toLocaleString()}，${fin.targetDiff > 0 ? `距 100% 目标差 ¥${fin.targetDiff.toLocaleString()}` : '已超额达成'}。优先跟进沈知夏等 4 位 10节小课包剩 ≤3 节的自然续课会员，即可稳跨 100% 目标线。`;
    } else if (q.includes('异常') || q.includes('截图') || q.includes('教练')) {
      ans = `本月共纪已自动归档 161 条真实带训与复盘记录，无需人事财务人工核对微信群截图。当前仅唐恒 1 人触发异常（个人差 ¥4,560 且有 2 节完课逾 48h 未发课后反馈），可一键派单督办。`;
    } else {
      ans = `重庆七店本月累计营收 ¥${all7.toLocaleString()}，7 店全部处于盈亏平衡线之上。夜间 01:00–05:30 智能感应灯控已覆盖 5 店，预计月省电费约 ¥6,800。`;
    }
    this.state.bossChat.push({ role: 'assistant', text: ans });
    this._emit(true);
  }
}

export const store = new SonearV2Store();
