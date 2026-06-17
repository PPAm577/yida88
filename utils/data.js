// 星座核心数据与算法
// 所有运势、星盘、塔罗数据均在此文件，无后端依赖

const ZODIAC = [
  { name: '白羊座', emoji: '♈', date: '3.21-4.19', element: '火', guardian: '火星', stone: '钻石', color: '#e63946', trait: '热情冲动，勇敢直率' },
  { name: '金牛座', emoji: '♉', date: '4.20-5.20', element: '土', guardian: '金星', stone: '祖母绿', color: '#2d6a4f', trait: '稳重务实，追求安定' },
  { name: '双子座', emoji: '♊', date: '5.21-6.21', element: '风', guardian: '水星', stone: '玛瑙', color: '#457b9d', trait: '聪慧善变，好奇心强' },
  { name: '巨蟹座', emoji: '♋', date: '6.22-7.22', element: '水', guardian: '月亮', stone: '珍珠', color: '#7b2d8e', trait: '温柔敏感，重情重义' },
  { name: '狮子座', emoji: '♌', date: '7.23-8.22', element: '火', guardian: '太阳', stone: '红宝石', color: '#e76f51', trait: '自信大方，领导欲强' },
  { name: '处女座', emoji: '♍', date: '8.23-9.22', element: '土', guardian: '水星', stone: '蓝宝石', color: '#264653', trait: '细致完美，善于分析' },
  { name: '天秤座', emoji: '♎', date: '9.23-10.23', element: '风', guardian: '金星', stone: '蛋白石', color: '#e9c46a', trait: '优雅和谐，追求平衡' },
  { name: '天蝎座', emoji: '♏', date: '10.24-11.22', element: '水', guardian: '冥王星', stone: '黄玉', color: '#6a040f', trait: '深沉神秘，意志坚定' },
  { name: '射手座', emoji: '♐', date: '11.23-12.21', element: '火', guardian: '木星', stone: '绿松石', color: '#f4a261', trait: '自由乐观，热爱冒险' },
  { name: '摩羯座', emoji: '♑', date: '12.22-1.19', element: '土', guardian: '土星', stone: '石榴石', color: '#343a40', trait: '踏实坚忍，目标明确' },
  { name: '水瓶座', emoji: '♒', date: '1.20-2.18', element: '风', guardian: '天王星', stone: '紫水晶', color: '#7209b7', trait: '独立创新，特立独行' },
  { name: '双鱼座', emoji: '♓', date: '2.19-3.20', element: '水', guardian: '海王星', stone: '海蓝宝', color: '#48cae4', trait: '浪漫多情，直觉敏锐' }
];

// 根据生日算星座index
function getZodiacIndex(month, day) {
  const dates = [
    [1, 20], [2, 19], [3, 21], [4, 20], [5, 21], [6, 22],
    [7, 23], [8, 23], [9, 23], [10, 24], [11, 23], [12, 22]
  ];
  // 0=摩羯 1=水瓶 ... 需要特殊处理跨年
  for (let i = 11; i >= 0; i--) {
    if (month > dates[i][0] || (month === dates[i][0] && day >= dates[i][1])) {
      return (i + 1) % 12;
    }
  }
  return 9; // 摩羯
}

// 简单哈希
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h) + str.charCodeAt(i);
    h = h & h;
  }
  return Math.abs(h);
}

// 基于种子的伪随机 0-1
function seededRandom(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

// 生成运势数据
function generateFortune(zodiacIndex, dateOffset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + dateOffset);
  const dateStr = `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
  const base = hash(dateStr + zodiacIndex);

  const overall = 60 + Math.floor(seededRandom(base) * 40);
  const love = 50 + Math.floor(seededRandom(base + 1) * 50);
  const career = 50 + Math.floor(seededRandom(base + 2) * 50);
  const wealth = 50 + Math.floor(seededRandom(base + 3) * 50);
  const health = 60 + Math.floor(seededRandom(base + 4) * 40);

  const luckyNum = 1 + Math.floor(seededRandom(base + 5) * 49);
  const luckyNum2 = 1 + Math.floor(seededRandom(base + 6) * 49);
  const colors = ['红色', '橙色', '金色', '绿色', '蓝色', '紫色', '粉色', '白色', '银色', '棕色'];
  const colorIdx = Math.floor(seededRandom(base + 7) * colors.length);
  const directions = ['正东', '东南', '正南', '西南', '正西', '西北', '正北', '东北'];
  const dirIdx = Math.floor(seededRandom(base + 8) * directions.length);

  // 速配星座（排除自己）
  const matchIdx = (zodiacIndex + 2 + Math.floor(seededRandom(base + 9) * 8)) % 12;

  // 运势文案库
  const overallTexts = [
    '今日星象和谐，诸事顺遂，适合推进重要计划。保持积极心态，好运自来。',
    '行星相位带来变化，上午宜静心思考，下午可大胆行动。注意人际沟通。',
    '月亮与金星呈吉相，情感丰沛，创意涌现。把握灵感，可能有意想不到的收获。',
    '水星逆行影响仍在，注意细节和沟通。避免冲动决策，三思而后行。',
    '木星带来扩张能量，事业和财运均有上升空间。适合社交和拓展人脉。',
    '土星带来考验，需要耐心和坚持。困难是暂时的，坚持就是胜利。',
    '今日能量充沛，行动力强。适合处理积压事务，效率极高。',
    '海王星带来直觉力，相信内心的声音。艺术创作灵感旺盛。',
    '火星与冥王星联动，意志力超强。适合攻克难题，但要避免过度强势。',
    '天王星带来意外惊喜，保持开放心态。变化中藏着机遇，灵活应对。',
    '金星入庙，人际关系和感情运势走高。适合约会和社交活动。',
    '太阳照耀命宫，自信光芒四射。今日是你的主场，勇敢展现自我。'
  ];

  const loveTexts = [
    '单身者桃花运旺，可能遇到心动之人；有伴者感情甜蜜，适合制造浪漫惊喜。',
    '感情中需要多一些包容，不要因小事争执。倾听比表达更重要。',
    '暧昧关系可能明朗化，勇敢表达心意。已有伴侣的人适合深度交流。',
    '今日适合独处反思感情需求，不必急于行动，静待缘分。',
    '魅力值爆表，异性缘极佳。社交场合中可能收获意外桃花。',
    '感情稳定中见温馨，平淡的陪伴是最长情的告白。',
    '旧人可能出现，勾起回忆。理性面对，不必沉溺过往。',
    '与伴侣默契十足，一个眼神就能懂彼此。单身者朋友可能牵线。',
    '感情中有小波折，但恰恰是深入了解彼此的契机。',
    '浪漫氛围浓厚，适合表白或约会。大胆说出你的心声。',
    '对方可能需要你的关心，一个温暖的问候胜过千言万语。',
    '直觉在爱情中很准，今天相信第一感觉，它不会骗你。'
  ];

  const careerTexts = [
    '工作中可能有贵人相助，遇到困难别硬撑，适当求助反而赢得尊重。',
    '创意思维活跃，适合头脑风暴和方案策划。提出的想法可能被采纳。',
    '执行力强，适合推进搁置的项目。但要注意团队协作，不要单打独斗。',
    '注意职场人际，可能有小人暗箭。保持低调，做好自己的事。',
    '适合学习新技能或考取证书，投资自己回报最大。',
    '可能有出差或调动机会，变化中藏着成长的契机。',
    '工作效率极高，上午适合处理核心事务，下午可规划未来方向。',
    '团队合作顺遂，你的协调能力会被看见和认可。',
    '上级可能交予重要任务，压力与机遇并存，好好把握。',
    '灵感如泉涌，适合创作类工作。机械性工作容易走神。',
    '财运与工作挂钩，可能有奖金或加薪的好消息。',
    '保持耐心，看似没有进展的事情正在暗中推进。'
  ];

  // 宜忌
  const yiPool = ['签约', '出行', '约会', '告白', '面试', '投资', '搬家', '聚会', '运动', '学习', '购物', '健身', '谈判', '社交', '创作', '冥想', '旅行', '祈福'];
  const jiPool = ['争吵', '借贷', '熬夜', '冲动消费', '做重大决定', '加班', '吃辣', '远行', '赌博', '抱怨', '拖延', '暴饮暴食', '跳槽', '借贷', '酗酒'];
  const yiStart = Math.floor(seededRandom(base + 10) * yiPool.length);
  const jiStart = Math.floor(seededRandom(base + 11) * jiPool.length);
  const yi = [yiPool[yiStart], yiPool[(yiStart + 3) % yiPool.length], yiPool[(yiStart + 7) % yiPool.length]];
  const ji = [jiPool[jiStart], jiPool[(jiStart + 4) % jiPool.length], jiPool[(jiStart + 9) % jiPool.length]];

  // 财运文案
  const wealthTexts = [
    '正财运平稳，工资收入有保障。偏财运一般，不宜冒险投机，稳健理财为佳。',
    '财运亨通，可能有意外之财入账。适合洽谈合作，签约顺遂。',
    '花销较大，注意控制冲动消费。量入为出，避免借贷。',
    '投资运势不错，但需做好调研再出手。长线优于短线。',
    '财运平淡，没有大进大出。适合制定理财计划，为未来做准备。',
    '偏财运佳，可能收到红包或中奖。但别贪心，见好就收。',
    '金钱流动频繁，注意记账。有人可能向你借钱，谨慎对待。',
    '财星高照，适合谈加薪或开拓新收入渠道。商机藏在细节中。',
    '购物欲强，容易买到不需要的东西。延迟满足，24小时后再决定。',
    '合作生财，与人联手比单打独斗更有收获。注意合同细节。',
    '收入稳定，适合储蓄。小钱不花大钱不来，该投资自己的别犹豫。',
    '财运波折，可能有临时支出。保持现金流充裕，以备不时之需。'
  ];

  // 健康文案
  const healthTexts = [
    '精力充沛，适合运动和户外活动。注意防晒和补水。',
    '身体略感疲劳，注意休息。早睡早起，避免熬夜。',
    '肠胃需要呵护，饮食清淡为主。少吃生冷，多喝温水。',
    '情绪影响身体，注意心理调适。冥想和深呼吸有帮助。',
    '骨骼和关节需注意，运动前做好热身。避免久坐。',
    '免疫力尚可，但别掉以轻心。多摄入维C，保持作息规律。',
    '睡眠质量是关键，睡前远离手机。一杯热牛奶助好眠。',
    '眼睛容易疲劳，减少屏幕时间。多做眼保健操，远眺绿色。',
    '心血管状态良好，适合有氧运动。但别过度，循序渐进。',
    '皮肤状态波动，注意保湿和清洁。少熬夜，多喝水。',
    '肩颈僵硬，注意办公姿势。定时拉伸，做做颈椎操。',
    '整体状态不错，但小病别硬扛。身体信号不容忽视。'
  ];

  // 今日提醒
  const tips = [
    '今天适合整理思绪，把心里想说的话写下来，可能会有新的启发。',
    '给远方的朋友发条消息吧，你们的联系比你想象中更重要。',
    '穿一件让你开心的衣服出门，好心情是最好的风水。',
    '午后不妨散步15分钟，呼吸新鲜空气，灵感自然来。',
    '今天适合做减法——丢掉不需要的东西，心里也会轻松许多。',
    '别忘了喝水！随身带个水杯，小习惯带来大改变。',
    '今天的你适合听一首新歌，音乐能改变一整天的氛围。',
    '给家人打个电话，即使没什么特别的事，听听声音也很温暖。',
    '尝试做一件小冒险——换条路回家，或点一道没吃过的菜。',
    '睡前写下三件今天感恩的事，幸福感会慢慢积累。',
    '今天的幸运时刻在下午3点左右，重要的事情安排在这个时段。',
    '安静独处一会儿，和自己对话，你最需要听到的答案就在心里。'
  ];

  return {
    overall,
    love,
    career,
    wealth,
    health,
    luckyNumbers: [luckyNum, luckyNum2],
    luckyColor: colors[colorIdx],
    luckyDirection: directions[dirIdx],
    matchZodiac: matchIdx,
    overallText: overallTexts[zodiacIndex],
    loveText: loveTexts[zodiacIndex],
    careerText: careerTexts[zodiacIndex],
    wealthText: wealthTexts[zodiacIndex],
    healthText: healthTexts[zodiacIndex],
    yi,
    ji,
    tip: tips[zodiacIndex],
    date: `${d.getMonth()+1}月${d.getDate()}日`
  };
}

// ========== 星盘数据 ==========
// 月亮星座简化计算（真实计算需星历表，此处用算法近似）
const MOON_SIGNS = [
  '月亮白羊座：情感直接热烈，情绪来得快去得也快。内心充满勇气，但容易冲动。',
  '月亮金牛座：情感稳定深厚，需要安全感和物质保障。享受感官愉悦，品味不凡。',
  '月亮双子座：情感丰富善变，需要智识刺激和交流。思维敏捷，但可能缺乏深度。',
  '月亮巨蟹座：情感细腻敏感，家庭和亲近的人是情感支柱。直觉力强，记忆力好。',
  '月亮狮子座：情感热烈大方，需要被关注和赞美。创造力强，有戏剧化倾向。',
  '月亮处女座：情感含蓄内敛，通过服务和关心表达爱。注重细节，追求完美。',
  '月亮天秤座：情感优雅和谐，需要伴侣和美感。追求关系平衡，不喜欢冲突。',
  '月亮天蝎座：情感深沉浓烈，占有欲和洞察力极强。爱恨分明，感情刻骨铭心。',
  '月亮射手座：情感自由乐观，需要空间和冒险。哲学性强，不喜欢被束缚。',
  '月亮摩羯座：情感克制务实，通过责任和成就表达爱。坚忍不拔，目标明确。',
  '月亮水瓶座：情感独立理性，需要自由和友谊。不走寻常路，人道主义精神。',
  '月亮双鱼座：情感丰富梦幻，共情能力和直觉超强。艺术天赋高，容易感动。'
];

function generateAstro(birthday) {
  const parts = birthday.split('-');
  const year = parseInt(parts[0]);
  const month = parseInt(parts[1]);
  const day = parseInt(parts[2]);

  // 太阳星座
  const sunIndex = getZodiacIndex(month, day);

  // 月亮星座（简化算法：基于出生日期偏移）
  const moonIndex = (sunIndex + Math.floor(hash(birthday) % 12)) % 12;

  // 上升星座（简化算法：基于出生年偏移）
  const ascIndex = (sunIndex + 3 + (year % 4)) % 12;

  return {
    sunSign: sunIndex,
    moonSign: moonIndex,
    ascSign: ascIndex,
    sunDesc: `太阳${ZODIAC[sunIndex].name}：${ZODIAC[sunIndex].trait}。太阳星座代表你的核心自我、意志力和生命能量。这是你最本质的性格底色。`,
    moonDesc: MOON_SIGNS[moonIndex],
    ascDesc: `上升${ZODIAC[ascIndex].name}：你给外界的印象是${ZODIAC[ascIndex].trait.replace('，', '，显得')}。上升星座代表你的外在面具、第一印象和行为模式。`,
    element: ZODIAC[sunIndex].element,
    guardian: ZODIAC[sunIndex].guardian,
    stone: ZODIAC[sunIndex].stone,
    trait: ZODIAC[sunIndex].trait
  };
}

// ========== 塔罗牌数据 ==========
const TAROT_MAJOR = [
  { id: 0, name: '愚者', upright: '新的开始，自由冒险，天真无畏。你正站在人生的转折点，前方的路充满无限可能。放下包袱，勇敢踏出第一步。', reverse: '鲁莽冲动，不计后果，缺乏计划。提醒你需要审慎思考，冒险不等于冒失。', advice: '保持初心，但也要脚踏实地。' },
  { id: 1, name: '魔术师', upright: '创造力和行动力兼备，你有能力将想法变为现实。善于利用现有资源，掌控全局。', reverse: '才能被浪费，欺骗与操控。可能是缺乏自信或方向不清。', advice: '相信自己的能力，主动创造。' },
  { id: 2, name: '女祭司', upright: '直觉敏锐，内在智慧指引方向。适合冥想反思，答案就在你心中。', reverse: '忽视直觉，过度理性或情绪化。需要平衡感性与理性。', advice: '倾听内心的声音，它知道答案。' },
  { id: 3, name: '女皇', upright: '丰盈与滋养，创造力旺盛。感情和物质都有收获，享受生活的馈赠。', reverse: '过度依赖，创造力受阻。需要学会独立和自我滋养。', advice: '感恩已有的，同时培育新的可能。' },
  { id: 4, name: '皇帝', upright: '权威与秩序，掌控力强。适合建立规则和结构，领导力得到体现。', reverse: '专制独断，过度控制。需要放松掌控，允许自然流动。', advice: '用力量守护而非控制。' },
  { id: 5, name: '教皇', upright: '传统智慧指引，贵人出现。适合寻求导师或遵循可靠的方法论。', reverse: '打破常规，质疑权威。需要独立思考，找到属于自己的路。', advice: '尊重传统，但不被其束缚。' },
  { id: 6, name: '恋人', upright: '重大选择与深层连结。感情中面临关键抉择，需要聆听内心真实的渴望。', reverse: '选择困难，关系失衡。可能在不合适的选项间犹豫不决。', advice: '用心而非仅用脑做选择。' },
  { id: 7, name: '战车', upright: '意志坚定，胜利在望。凭借决心和控制力克服障碍，目标可成。', reverse: '方向迷失，内心冲突。可能过于执着而忽视了灵活变通。', advice: '坚持方向，但灵活调整策略。' },
  { id: 8, name: '力量', upright: '内在力量与勇气，以柔克刚。不是蛮力而是耐力和温柔征服困难。', reverse: '自我怀疑，缺乏信心。需要重新连接内在的力量源泉。', advice: '温柔对待自己，你比你以为的更强大。' },
  { id: 9, name: '隐者', upright: '独处反思，内在探索。暂时远离喧嚣，在寂静中找到真理之光。', reverse: '过度孤僻，逃避现实。独处是手段而非目的。', advice: '给自己空间思考，但不要封闭自己。' },
  { id: 10, name: '命运之轮', upright: '命运转折，好运降临。变化即将发生，顺势而为可获丰厚回报。', reverse: '运势低迷，逆境考验。但低谷之后必有回升，保持信心。', advice: '顺境不骄，逆境不馁，一切在轮转。' },
  { id: 11, name: '正义', upright: '公平公正，因果报应。付出的终将收获，正义终将到来。', reverse: '不公偏颇，逃避责任。需要直面真相，承担应尽的责任。', advice: '做对的事，即使无人注视。' },
  { id: 12, name: '倒吊人', upright: '换位思考，牺牲与等待。暂停行动，从不同角度看问题会有新发现。', reverse: '无谓牺牲，固执己见。需要判断坚持是否有价值。', advice: '换个角度看，困境可能暗藏转机。' },
  { id: 13, name: '死神', upright: '结束与重生，旧的不去新的不来。是时候放下过去，拥抱蜕变。', reverse: '抗拒改变，恐惧结束。需要接受终结是新的开始。', advice: '放手，是为了更好地前行。' },
  { id: 14, name: '节制', upright: '平衡调和，适度而行。在极端间找到中庸之道，内外和谐。', reverse: '失衡过度，缺乏耐心。需要节制欲望，回归平衡。', advice: '中庸之道，过犹不及。' },
  { id: 15, name: '恶魔', upright: '诱惑与束缚，物质执念。可能是某种成瘾或依赖在限制你的自由。', reverse: '挣脱束缚，重获自由。开始看清并放下不健康的执念。', advice: '审视什么在控制你，然后选择自由。' },
  { id: 16, name: '高塔', upright: '突变与崩塌，固有结构被打破。虽然痛苦，但旧的必须倒下，新的才能建立。', reverse: '灾难避免，恐惧改变。可能幸运地避开了冲击，但也错过了重建的机会。', advice: '废墟之上，可以建造更坚固的城堡。' },
  { id: 17, name: '星星', upright: '希望与指引，困境后的光明。保持信心，宇宙在暗中眷顾着你。', reverse: '希望渺茫，信心缺失。需要重新连接内心的星光。', advice: '即使在最暗的夜，也有星光指引。' },
  { id: 18, name: '月亮', upright: '幻象与潜意识，事物并非表面所见。直觉敏锐但需辨别真实与幻觉。', reverse: '真相浮现，恐惧消散。迷雾正在散去，看清真实面貌。', advice: '相信直觉，但用理性验证。' },
  { id: 19, name: '太阳', upright: '光明与成功，一切向好。充满活力与自信，未来光明无限。', reverse: '暂时乌云，乐观过度。快乐是真实的，但不要忽视现实问题。', advice: '尽情绽放，你是光本身。' },
  { id: 20, name: '审判', upright: '觉醒与召唤，内心深处的声音不可忽视。重大的觉醒时刻到来。', reverse: '自我否定，拒绝成长。需要正视内心的召唤。', advice: '回应内心的召唤，这是一次重生。' },
  { id: 21, name: '世界', upright: '圆满与完成，一个重要周期即将画上句号。收获成果，准备迎接新篇章。', reverse: '功亏一篑，尚未完成。需要坚持到底，不要在终点前放弃。', advice: '你已经走得很远，最后一程更要精彩。' }
];

function drawTarot(topic) {
  const topicSeed = { 'love': 1, 'career': 2, 'wealth': 3, 'general': 4 }[topic] || 0;
  const today = new Date();
  const dateSeed = hash(`${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`);

  // 抽3张不重复的牌
  const drawn = [];
  let seed = dateSeed + topicSeed;
  while (drawn.length < 3) {
    seed = hash(String(seed));
    const idx = seed % 22;
    if (!drawn.includes(idx)) {
      drawn.push(idx);
    }
  }

  // 每张牌50%概率逆位
  const cards = drawn.map((idx, i) => {
    const isReversed = seededRandom(dateSeed + topicSeed + i * 7) > 0.6;
    return {
      ...TAROT_MAJOR[idx],
      isReversed,
      position: ['过去', '现在', '未来'][i]
    };
  });

  const topicNames = { love: '爱情', career: '事业', wealth: '财运', general: '综合' };

  return {
    topic: topicNames[topic] || '综合',
    cards,
    summary: `在${topicNames[topic] || '综合'}方面，过去${cards[0].isReversed ? '逆位' : '正位'}的「${cards[0].name}」暗示了${cards[0].isReversed ? cards[0].reverse.substring(0, 8) : cards[0].upright.substring(0, 8)}的影响；现在「${cards[1].name}」${cards[1].isReversed ? '逆位' : '正位'}提醒你${cards[1].advice}；未来「${cards[2].name}」${cards[2].isReversed ? '逆位' : '正位'}预示${cards[2].isReversed ? '需要调整方向' : '光明在前方'}。`
  };
}

// ========== 心理测试数据 ==========
const QUIZZES = [
  {
    id: 'mbti',
    title: '你的MBTI人格是什么？',
    cover: '🧠',
    desc: '16种人格类型，测出最真实的你',
    questions: [
      { q: '聚会中你通常——', opts: ['主动社交认识新朋友', '和熟悉的人待在一起'] },
      { q: '做决定时你更依赖——', opts: ['逻辑和客观分析', '感受和价值观'] },
      { q: '周末你更喜欢——', opts: ['出门探索新事物', '宅家享受安静时光'] },
      { q: '面对任务你倾向于——', opts: ['先行动再调整', '先规划再执行'] },
      { q: '你更在意——', opts: ['效率和结果', '过程和感受'] },
      { q: '你的思考方式更——', opts: ['具体务实', '抽象发散'] }
    ],
    results: [
      { type: 'ENFP', title: '竞选者', desc: '热情洋溢的自由灵魂，充满创造力和想象力。你善于发现可能性，感染身边的人，但有时会三分钟热度。', emoji: '🌟' },
      { type: 'INTJ', title: '建筑师', desc: '独立思考的战略家，有远见和执行力。你追求效率和完美，但有时显得过于冷淡。', emoji: '🏰' },
      { type: 'INFP', title: '调停者', desc: '理想主义的治愈者，内心丰富而深邃。你追求真善美，有强大的共情力，但容易理想化。', emoji: '🦋' },
      { type: 'ENTJ', title: '指挥官', desc: '天生的领导者，果断高效。你有强大的组织力和决策力，但有时会忽略他人感受。', emoji: '⚡' }
    ]
  },
  {
    id: 'love-style',
    title: '你的爱情风格是什么？',
    cover: '💕',
    desc: '测出你在感情中的真实模样',
    questions: [
      { q: '暗恋一个人你会——', opts: ['默默关注，等待时机', '想办法制造偶遇和接触'] },
      { q: '吵架后你通常——', opts: ['先冷静，等情绪平复', '必须马上说清楚'] },
      { q: '你觉得最好的表白方式——', opts: ['写一封深情的信', '当面直说'] },
      { q: '伴侣空间你——', opts: ['需要各自独处时间', '恨不得24小时在一起'] },
      { q: '你更容易被——', opts: ['温柔体贴打动', '才华能力吸引'] }
    ],
    results: [
      { type: '守护型', title: '默默守护者', desc: '你的爱深沉而内敛，不善言辞但行动力满分。你会默默记住对方喜好，在细节里倾注爱意。', emoji: '🛡️' },
      { type: '火焰型', title: '热烈追求者', desc: '你的爱如同烈火，热情且直接。一旦认定就会全力以赴，但要注意给对方呼吸空间。', emoji: '🔥' },
      { type: '月光型', title: '温柔月光', desc: '你的爱如月光般柔和，浪漫且富有诗意。你重视精神共鸣，渴望灵魂伴侣。', emoji: '🌙' },
      { type: '星辰型', title: '自由星辰', desc: '你的爱如星辰般璀璨又独立，你既深情又自由。最理想的关系是各自闪耀又互相照耀。', emoji: '✨' }
    ]
  },
  {
    id: 'personality',
    title: '你骨子里有多野？',
    cover: '🐯',
    desc: '测出你隐藏的叛逆指数',
    questions: [
      { q: '有人告诉你规则是这样——', opts: ['遵守规则', '为什么不能那样？'] },
      { q: '深夜突然想做的事——', opts: ['翻个身继续睡', '出门走走看夜景'] },
      { q: '别人都走大路时你——', opts: ['跟着走大路', '想试试小路'] },
      { q: '被质疑时你——', opts: ['解释和证明自己', '爱信不信'] },
      { q: '你对"不可能"的反应——', opts: ['确实不太可能', '谁说不可能？'] }
    ],
    results: [
      { type: '乖乖虎', title: '温柔的反叛者', desc: '表面温顺守规矩，内心有自己的一套逻辑。你的叛逆不是对抗，而是温和地走自己的路。', emoji: '🐱' },
      { type: '猛虎', title: '天生的破局者', desc: '你天生不甘平庸，规则对你来说只是建议。你敢想敢做，活出别人不敢活的样子。', emoji: '🐯' },
      { type: '飞虎', title: '自由灵魂', desc: '你不叛逆也不顺从，你只是自由。外界标签与你无关，你活在自己定义的宇宙里。', emoji: '🦅' },
      { type: '卧虎', title: '深藏不露', desc: '你把锋芒藏在温和外表下，关键时刻才展露真正的力量。最可怕的叛逆，是无声的。', emoji: '🐉' }
    ]
  },
  {
    id: 'fortune-type',
    title: '你的吸金体质有多强？',
    cover: '💰',
    desc: '测出你与金钱的缘分',
    questions: [
      { q: '发工资后第一件事——', opts: ['存起来', '犒劳自己'] },
      { q: '看到打折商品——', opts: ['比比价再决定', '先买了再说'] },
      { q: '朋友找你借钱——', opts: ['视情况借', '不太愿意'] },
      { q: '你更相信——', opts: ['稳扎稳打积累财富', '机会来了就要抓住'] },
      { q: '你对金钱的态度——', opts: ['够用就好', '越多越好'] }
    ],
    results: [
      { type: '聚宝盆', title: '天生聚财', desc: '你天生有理财天赋，钱到你手里就跑不掉。稳健投资是你的强项，时间会证明你的选择。', emoji: '🏺' },
      { type: '摇钱树', title: '赚钱小能手', desc: '你有敏锐的商业嗅觉，总能在别人看不到的地方发现机会。收入渠道多元是你的特点。', emoji: '🌳' },
      { type: '流水账', title: '入不敷出艺术家', desc: '钱到你手里就像流水，但你享受生活的每一分。你的财富不在银行卡，在体验和回忆里。', emoji: '🌊' },
      { type: '守财龙', title: '低调的富豪命', desc: '你不显山露水，但暗中积蓄了可观的财富。你的财运在后半生会大爆发。', emoji: '🐉' }
    ]
  }
];

function calculateQuiz(quizId, answers) {
  const quiz = QUIZZES.find(q => q.id === quizId);
  if (!quiz) return null;

  // 计算选择A和B的数量
  let countA = 0;
  answers.forEach(a => { if (a === 0) countA++; });

  // 根据A选项数量分档
  const ratio = countA / answers.length;
  let resultIdx;
  if (ratio >= 0.75) resultIdx = 0;
  else if (ratio >= 0.5) resultIdx = 1;
  else if (ratio >= 0.25) resultIdx = 2;
  else resultIdx = 3;

  return quiz.results[resultIdx];
}

module.exports = {
  ZODIAC,
  getZodiacIndex,
  generateFortune,
  generateAstro,
  drawTarot,
  QUIZZES,
  calculateQuiz,
  hash,
  seededRandom
};
