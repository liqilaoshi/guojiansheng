import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Sparkles,
  Headphones,
  FileText,
  Award,
  CheckCircle2,
  Volume2,
  VolumeX,
  Briefcase,
  ChevronRight,
  HelpCircle,
  Check,
  RefreshCw,
  Eye,
  EyeOff,
  Languages,
  AlertTriangle,
  Clock,
  DollarSign,
  MapPin,
  UserCheck,
  Play,
  Pause,
  RotateCcw,
  Square,
  ShieldAlert,
  GraduationCap,
  BarChart3
} from 'lucide-react';

// External listening audio URL for the "打工与兼职" listening dialogue
const LISTENING_AUDIO_URL = 'https://liqilaoshi.github.io/guojiansheng/conversation.mp3';

// ==========================================
// DATA DEFINITIONS (FROM 打工 Moodle PPT)
// ==========================================

const VOCAB_LIST = [
  {
    ch: '兼职',
    py: 'jiānzhí',
    pos: 'V / N',
    en: 'part-time job / to work part-time',
    example: '我想找一份兼职。',
    examplePy: 'Wǒ xiǎng zhǎo yī fèn jiānzhí.',
    exampleEn: 'I want to find a part-time job.',
    tip: 'Can be used as both a Verb and a Noun (一份兼职 ✅).'
  },
  {
    ch: '打工',
    py: 'dǎgōng',
    pos: 'V only',
    en: 'to work a part-time / temporary job',
    example: '周末我去咖啡店打工。',
    examplePy: 'Zhōumò wǒ qù kāfēidiàn dǎgōng.',
    exampleEn: 'On weekends I go work part-time at a coffee shop.',
    tip: '⚠️ Exam Trap: Verb only! Never say "找一个打工" ❌.'
  },
  {
    ch: '挣钱 / 赚钱',
    py: 'zhèngqián / zhuànqián',
    pos: 'V-O',
    en: 'to earn money / make money',
    example: '父母挣钱多不容易啊！',
    examplePy: 'Fùmǔ zhèngqián duō bù róngyì a!',
    exampleEn: 'How hard it is for parents to earn money!',
    tip: 'Commonly paired with 生活费 (living expenses) or 零用钱 (pocket money).'
  },
  {
    ch: '减轻负担',
    py: 'jiǎnqīng fùdān',
    pos: 'V-O',
    en: 'to lighten / ease the burden',
    example: '找工作挣钱来减轻父母的负担。',
    examplePy: 'Zhǎo gōngzuò zhèngqián lái jiǎnqīng fùmǔ de fùdān.',
    exampleEn: 'Find a job to earn money in order to ease parents\' burden.',
    tip: '减轻 pairs with abstract nouns: 减轻压力 / 减轻负担 / 减轻痛苦.'
  },
  {
    ch: '经济压力',
    py: 'jīngjì yālì',
    pos: 'N',
    en: 'financial pressure',
    example: '父母供我上大学，我有经济压力。',
    examplePy: 'Fùmǔ gōng wǒ shàng dàxué, wǒ yǒu jīngjì yālì.',
    exampleEn: 'My parents support me through college, so I have financial pressure.',
    tip: '⚠️ Exam Trap: 压力 is a Noun. Say "压力很大" ✅, never "很压力" ❌.'
  },
  {
    ch: '积累工作经验',
    py: 'jīlěi gōngzuò jīngyàn',
    pos: 'V-O',
    en: 'to accumulate / gain work experience',
    example: '大学生兼职可以积累工作经验。',
    examplePy: 'Dàxuéshēng jiānzhí kěyǐ jīlěi gōngzuò jīngyàn.',
    exampleEn: 'College students working part-time can gain work experience.',
    tip: 'Key Reading & Listening reason why students work part-time.'
  },
  {
    ch: '待遇',
    py: 'dàiyù',
    pos: 'N',
    en: 'pay, wages, and benefits / treatment',
    example: '这家店工资高，待遇好。',
    examplePy: 'Zhè jiā diàn gōngzī gāo, dàiyù hǎo.',
    exampleEn: 'This shop offers high pay and good benefits.',
    tip: 'Often seen in recruitment ads (招聘广告).'
  },
  {
    ch: '招聘 / 面试',
    py: 'zhāopìn / miànshì',
    pos: 'V / N',
    en: 'to recruit / job interview',
    example: '明天上午我有咖啡店的面试。',
    examplePy: 'Míngtiān shàngwǔ wǒ yǒu kāfēidiàn de miànshì.',
    exampleEn: 'Tomorrow morning I have an interview at the coffee shop.',
    tip: 'Boss = 招聘 (recruit); Applicant = 求职者 (job seeker).'
  },
  {
    ch: '花钱大手大脚',
    py: 'huāqián dàshǒudàjiǎo',
    pos: 'Idiom',
    en: 'to spend money extravagantly / wastefully',
    example: '她花钱总是大手大脚，月底零用钱不够花。',
    examplePy: 'Tā huāqián zǒngshì dàshǒudàjiǎo, yuèdǐ língyòngqián bú gòu huā.',
    exampleEn: 'She always spends money carelessly, so her pocket money runs out by month-end.',
    tip: 'Often causes someone to borrow money (跟别人借钱).'
  },
  {
    ch: '啃老',
    py: 'kěnlǎo',
    pos: 'V (Slang)',
    en: 'to live off one\'s parents (as an adult)',
    example: '毕业后应该自己工作，不能啃老。',
    examplePy: 'Bìyè hòu yīnggāi zìjǐ gōngzuò, bù néng kěnlǎo.',
    exampleEn: 'After graduation one should work independently, not live off parents.',
    tip: 'Related idiom: 衣来伸手，饭来张口 (be spoon-fed / lazy).'
  },
  {
    ch: '衣来伸手，饭来张口',
    py: 'yī lái shēn shǒu, fàn lái zhāng kǒu',
    pos: 'Idiom',
    en: 'to be completely spoon-fed / lazy and dependent',
    example: '大学生不能做“衣来伸手，饭来张口”的人。',
    examplePy: 'Dàxuéshēng bù néng zuò "yī lái shēn shǒu, fàn lái zhāng kǒu" de rén.',
    exampleEn: 'College students shouldn\'t be lazy people who wait to be fed and clothed.',
    tip: 'Used in arguments supporting why students should work part-time.'
  },
  {
    ch: '辞职',
    py: 'cízhí',
    pos: 'V',
    en: 'to resign / quit a job',
    example: '如果成绩不好，我就马上辞职。',
    examplePy: 'Rúguǒ chéngjì bù hǎo, wǒ jiù mǎshàng cízhí.',
    exampleEn: 'If my grades drop, I will quit the job right away.',
    tip: 'Appears in the main listening dialogue between son and mom.'
  }
];

const PROFESSIONS = [
  { ch: '服务员', py: 'fúwùyuán', en: 'waiter / server' },
  { ch: '快递员', py: 'kuàidìyuán', en: 'delivery courier' },
  { ch: '英文家教', py: 'Yīngwén jiājiào', en: 'English tutor' },
  { ch: '收银员', py: 'shōuyínyuán', en: 'cashier' },
  { ch: '店员', py: 'diànyuán', en: 'shop assistant' },
  { ch: '工程师', py: 'gōngchéngshī', en: 'engineer' },
  { ch: '程序员', py: 'chéngxùyuán', en: 'programmer' },
  { ch: '真人NPC', py: 'zhēnrén NPC', en: 'live-action NPC actor' },
  { ch: '护士 / 医生', py: 'hùshi / yīshēng', en: 'nurse / doctor' },
  { ch: '厨师', py: 'chúshī', en: 'chef' },
  { ch: '理发师', py: 'lǐfàshī', en: 'hairdresser' },
  { ch: '律师 / 会计', py: 'lǜshī / kuàijì', en: 'lawyer / accountant' }
];

const GRAMMAR_POINTS = [
  {
    id: 'jianzhi-dagong',
    title: '1. 兼职 vs 打工 (Part-time Job)',
    pinyin: 'jiānzhí (V/N) vs dǎgōng (V only)',
    meaningEn: 'Both mean working part-time, but 兼职 can be a Noun or Verb, while 打工 is strictly a Verb.',
    pattern: '找一份/一个兼职 (✅)  |  去打工 / 打工挣钱 (✅)  |  找一个打工 (❌)',
    trapEn: 'Exam Trap: Never put a measure word (一个/一份) before 打工!',
    examples: [
      { ch: '周末我去咖啡店打工 / 兼职。', py: 'Zhōumò wǒ qù kāfēidiàn dǎgōng / jiānzhí.', en: 'On weekends I go work part-time at a coffee shop.' },
      { ch: '我想在学校附近找一个兼职。', py: 'Wǒ xiǎng zài xuéxiào fùjìn zhǎo yī gè jiānzhí.', en: 'I want to find a part-time job near school.' }
    ],
    exercise: {
      questionEn: 'Which sentence is grammatically INCORRECT?',
      questionCh: '下面哪句话是错误的？',
      options: [
        'A. 周末我去打工。',
        'B. 我想找一个兼职。',
        'C. 我想找一个打工。',
        'D. 大学生做兼职可以积累经验。'
      ],
      answer: 2,
      explainEn: '打工 is a Verb only, so it cannot follow a measure word like "一个" (找一个打工 ❌).'
    }
  },
  {
    id: 'v1-lai-v2',
    title: '2. Verb 1 + 来 + Verb 2 (Purpose)',
    pinyin: 'Action (V1) + lái + Purpose (V2)',
    meaningEn: 'Indicates doing Action 1 in order to achieve Purpose 2 (similar to 为了).',
    pattern: 'Subject + [Action V1] + 来 + [Purpose V2]',
    trapEn: 'Order matters! Put the method/action BEFORE 来, and the goal/purpose AFTER 来.',
    examples: [
      { ch: '张天明想找工作挣钱来减轻父母的负担。', py: 'Zhāng Tiānmíng xiǎng zhǎo gōngzuò zhèngqián lái jiǎnqīng fùmǔ de fùdān.', en: 'Zhang Tianming wants to find a job to earn money in order to lighten his parents\' burden.' },
      { ch: '我多参加户外运动来减轻学习压力。', py: 'Wǒ duō cānjiā hùwài yùndòng lái jiǎnqīng xuéxí yālì.', en: 'I do more outdoor sports in order to reduce study pressure.' }
    ],
    exercise: {
      questionEn: 'Choose the most logical completion:',
      questionCh: '因为父母经济压力很大，所以我周末找兼职____。',
      options: [
        'A. 来挣生活费',
        'B. 来玩电脑游戏',
        'C. 来花钱大手大脚',
        'D. 来熬夜'
      ],
      answer: 0,
      explainEn: 'Finding a part-time job (V1) is done in order to earn living expenses (来挣生活费 V2).'
    }
  },
  {
    id: 'rhetorical-question',
    title: '3. 反问句：不是……吗？(Rhetorical Question)',
    pinyin: 'Bú shì... ma? (Expressing doubt / reminder)',
    meaningEn: 'Uses a question form to emphasize an obvious fact or expose a contradiction ("Aren\'t you...? / Wasn\'t it...?").',
    pattern: 'Subject + 不是 + [Known Fact] + 吗？',
    trapEn: 'Does NOT ask for information—it reminds the listener of a fact they already know!',
    examples: [
      { ch: 'A: 他是模特吗？ B: 他不是运动员吗？', py: 'A: Tā shì mótè ma? B: Tā bú shì yùndòngyuán ma?', en: 'A: Is he a fashion model? B: Isn\'t he an athlete?!' },
      { ch: 'A: 我不喜欢运动。 B: 你不是想减肥吗？', py: 'A: Wǒ bù xǐhuan yùndòng. B: Nǐ bú shì xiǎng jiǎnféi ma?', en: 'A: I don\'t like exercise. B: Didn\'t you say you want to lose weight?!' }
    ],
    exercise: {
      questionEn: 'Expose Speaker A\'s contradiction ("拆穿游戏"):',
      questionCh: 'A: “我每天都早睡早起。”\nB: “____？昨晚两点你还在发朋友圈呢！”',
      options: [
        'A. 你不是经常熬夜吗',
        'B. 你早睡早起吗',
        'C. 你喜欢睡觉吗',
        'D. 你几点起床'
      ],
      answer: 0,
      explainEn: '"你不是经常熬夜吗？" (Don\'t you often stay up late?!) directly exposes Speaker A\'s lie.'
    }
  },
  {
    id: 'shoudao-homophone',
    title: '4. 受到 vs 收到 (Homophone Trap)',
    pinyin: 'shòudào (abstract) vs shōudào (concrete)',
    meaningEn: 'Both pronounce "shòu/shōu dào" (to receive). 受到 takes abstract concepts; 收到 takes physical objects.',
    pattern: '受到 + 欢迎 / 影响 / 教育 (Abstract)  |  收到 + 礼物 / 一封信 / 微信 (Concrete)',
    trapEn: 'Exam Trap: 受到影响 (be influenced) & 受到欢迎 (be welcomed) ALWAYS use 受到!',
    examples: [
      { ch: '张天明到了新学校，受到了大家的热烈欢迎。', py: 'Zhāng Tiānmíng dào le xīn xuéxiào, shòudào le dàjiā de rèliè huānyíng.', en: 'When Zhang Tianming arrived at the new school, he received everyone\'s warm welcome.' },
      { ch: '我在淘宝上买的东西到了，我收到了包裹。', py: 'Wǒ zài Táobǎo shàng mǎi de dōngxi dào le, wǒ shōudào le bāoguǒ.', en: 'What I bought on Taobao arrived; I received the package.' }
    ],
    exercise: {
      questionEn: 'Select the correct character for the abstract noun "教育 (education)":',
      questionCh: '父母努力挣钱，希望孩子能____良好的教育。',
      options: [
        'A. 收到',
        'B. 受到',
        'C. 说到',
        'D. 找到'
      ],
      answer: 1,
      explainEn: '教育 (education) is an abstract noun, so we must use 受到 (shòudào).'
    }
  },
  {
    id: 'yali-jianqing',
    title: '5. 压力 (Noun) & 减轻 (Collocations)',
    pinyin: 'yālì (pressure - Noun) & jiǎnqīng (lighten - Verb)',
    meaningEn: '压力 is a noun, NOT an adjective. Use 有压力 or 压力很大. 减轻 means to lessen abstract burdens.',
    pattern: '有压力 / 压力很大 / 给sb.压力  |  减轻 + 压力 / 负担 / 痛苦',
    trapEn: 'Exam Trap: "*很压力" is WRONG! Say "压力很大" or "很有压力".',
    examples: [
      { ch: '高考前，他的老师给了他很大的压力。', py: 'Gāokǎo qián, tā de lǎoshī gěi le tā hěn dà de yālì.', en: 'Before the college entrance exam, his teacher put a lot of pressure on him.' },
      { ch: '找到工作以后，他的经济压力减轻了不少。', py: 'Zhǎodào gōngzuò yǐhòu, tā de jīngjì yālì jiǎnqīng le bùshǎo.', en: 'After finding a job, his financial pressure lessened quite a bit.' }
    ],
    exercise: {
      questionEn: 'Fix the grammatical error in "快要考试了，我最近很压力。":',
      questionCh: '下面哪句话是正确的？',
      options: [
        'A. 我最近很压力。',
        'B. 我最近压力很大。',
        'C. 我最近非常压力。',
        'D. 我最近太压力了。'
      ],
      answer: 1,
      explainEn: 'Because 压力 is a noun, degree adverbs like 很 cannot go directly before it. Say 压力很大.'
    }
  },
  {
    id: 'shihe-heshi',
    title: '6. 适合 (Verb) vs 合适 (Adjective)',
    pinyin: 'shìhé (Verb: takes object) vs héshì (Adj: no object)',
    meaningEn: 'Both mean "suitable / to suit", but 适合 is a transitive verb (A 适合 B), while 合适 is an adjective (A 对 B 很合适).',
    pattern: '这份工作 + 适合 + 我 (Verb)  |  这份工作 + 对我很 + 合适 (Adj)',
    trapEn: 'Exam Trap: Never put an object after 合适 (*这份工作很合适我 ❌)!',
    examples: [
      { ch: '这个专业不适合你，你还是选别的专业吧。', py: 'Zhè gè zhuānyè bú shìhé nǐ, nǐ háishi xuǎn bié de zhuānyè ba.', en: 'This major doesn\'t suit you; you\'d better choose another major.' },
      { ch: '我觉得周末做快递员对我比较合适。', py: 'Wǒ juéde zhōumò zuò kuàidìyuán duì wǒ bǐjiào héshì.', en: 'I think working as a courier on weekends is relatively suitable for me.' }
    ],
    exercise: {
      questionEn: 'Fill in the blank (Notice there is NO object after the blank):',
      questionCh: '这种家具适合家里用，放在办公室不____。',
      options: [
        'A. 适合',
        'B. 合适',
        'C. 受到',
        'D. 压力'
      ],
      answer: 1,
      explainEn: 'At the end of the clause with no object following it, use the adjective 合适.'
    }
  },
  {
    id: 'yingxiang',
    title: '7. 影响 (Verb & Noun: A 对 B 有影响)',
    pinyin: 'yǐngxiǎng (to influence / an influence)',
    meaningEn: 'Can act as a Verb (A 影响 B) or a Noun (A 对 B 有很大影响).',
    pattern: 'Verb: 兼职会影响学习  |  Noun: 兼职对学习有（很大的）影响',
    trapEn: 'Pay attention to the preposition 对 when 影响 is used as a noun!',
    examples: [
      { ch: '睡觉的时间不够会影响身体健康。', py: 'Shuìjiào de shíjiān bú gòu huì yǐngxiǎng shēntǐ jiànkāng.', en: 'Not having enough sleep time will affect physical health.' },
      { ch: '经常玩手机对眼睛有很大的影响。', py: 'Jīngcháng wán shǒujī duì yǎnjing yǒu hěn dà de yǐngxiǎng.', en: 'Playing on the phone frequently has a huge impact on the eyes.' }
    ],
    exercise: {
      questionEn: 'Complete the noun pattern "A 对 B 有影响":',
      questionCh: '妈妈担心周末打工____儿子的学习有影响。',
      options: [
        'A. 跟',
        'B. 对',
        'C. 给',
        'D. 把'
      ],
      answer: 1,
      explainEn: 'The fixed structure is "A 对 B 有影响" (A has an influence on B).'
    }
  },
  {
    id: 'connectors-exclamations',
    title: '8. 高频连词与感叹句 (Connectors & Exclamations)',
    pinyin: '不是…就是… / 不是…而是… / 难怪…原来… / 多+Adj+啊！',
    meaningEn: 'Essential reading/listening inference structures for habits, corrections, realizations, and exclamations.',
    pattern: '不是A，就是B (Either A or B) | 不是A，而是B (Not A, but B) | 难怪…，原来… | 多 + Adj + 啊！',
    trapEn: 'Exam Trap: Never use 很 with 多! ("*很多高啊" ❌ -> "多高啊！" ✅)',
    examples: [
      { ch: '她周末不是去图书馆，就是去咖啡店打工。', py: 'Tā zhōumò bú shì qù túshūguǎn, jiùshì qù kāfēidiàn dǎgōng.', en: 'On weekends she either goes to the library or works at the coffee shop.' },
      { ch: '我找的兼职不是教英文，而是遛狗！', py: 'Wǒ zhǎo de jiānzhí bú shì jiāo Yīngwén, érshì liùgǒu!', en: 'The part-time job I found is not teaching English, but walking dogs!' },
      { ch: '难怪她昨天跟我借钱，原来钱又花完了！', py: 'Nánguài tā zuótiān gēn wǒ jièqián, yuánlái qián yòu huāwán le!', en: 'No wonder she borrowed money from me yesterday—turns out she spent all hers again!' }
    ],
    exercise: {
      questionEn: 'Which exclamatory sentence is grammatically CORRECT?',
      questionCh: '看到长城那么壮观，你想感叹（exclaim），应该怎么说？',
      options: [
        'A. 长城很多长啊！',
        'B. 长城多很长啊！',
        'C. 长城多长啊！',
        'D. 长城多非常长啊！'
      ],
      answer: 2,
      explainEn: '多 already means "how/so", so never combine it with 很 or 非常. Say "长城多长啊！".'
    }
  }
];

const LISTENING_DIALOGUE = [
  { speaker: '儿子', role: 'Son', ch: '妈妈，我想和您商量一件事。', py: 'Māma, wǒ xiǎng hé nín shāngliang yī jiàn shì.', en: 'Mom, I want to discuss something with you.' },
  { speaker: '妈妈', role: 'Mom', ch: '什么事？你说吧。', py: 'Shénme shì? Nǐ shuō ba.', en: 'What is it? Go ahead.' },
  { speaker: '儿子', role: 'Son', ch: '我想周末去学校旁边的咖啡店兼职，做服务员。', py: 'Wǒ xiǎng zhōumò qù xuéxiào pángbiān de kāfēidiàn jiānzhí, zuò fúwùyuán.', en: 'I want to work part-time on weekends at the coffee shop next to school as a waiter.' },
  { speaker: '妈妈', role: 'Mom', ch: '做服务员？为什么要去打工？你现在的学习不忙吗？', py: 'Zuò fúwùyuán? Wèishénme yào qù dǎgōng? Nǐ xiànzài de xuéxí bù máng ma?', en: 'Be a waiter? Why go work part-time? Aren\'t your studies busy right now?' },
  { speaker: '儿子', role: 'Son', ch: '我想赚一点零用钱。而且，我想积累一些工作经验。', py: 'Wǒ xiǎng zhuàn yīdiǎn língyòngqián. Érqiě, wǒ xiǎng jīlěi yīxiē gōngzuò jīngyàn.', en: 'I want to earn a little pocket money. Also, I want to gain some work experience.' },
  { speaker: '妈妈', role: 'Mom', ch: '但是，做兼职会影响你的学习。大二的课程越来越难了，你的成绩最重要。', py: 'Dànshì, zuò jiānzhí huì yǐngxiǎng nǐ de xuéxí. Dà-èr de kèchéng yuèláiyuè nán le, nǐ de chéngjì zuì zhòngyào.', en: 'However, doing a part-time job will affect your studies. Sophomore courses are getting harder; your grades are most important.' },
  { speaker: '儿子', role: 'Son', ch: '妈妈，您别担心。我只有周末兼职，平时我会努力学习的。', py: 'Māma, nín bié dānxīn. Wǒ zhǐyǒu zhōumò jiānzhí, píngshí wǒ huì nǔlì xuéxí de.', en: 'Mom, don\'t worry. I only work on weekends; on weekdays I will study hard.' },
  { speaker: '妈妈', role: 'Mom', ch: '周末去打工，还有时间复习和休息吗？', py: 'Zhōumò qù dǎgōng, hái yǒu shíjiān fùxí hé xiūxi ma?', en: 'If you work on weekends, will you still have time to review and rest?' },
  { speaker: '儿子', role: 'Son', ch: '我会安排好时间。因为周六周日不上课，所以我想用这两天去工作。', py: 'Wǒ huì ānpái hǎo shíjiān. Yīnwèi zhōuliù zhōurì bú shàngkè, suǒyǐ wǒ xiǎng yòng zhè liǎng tiān qù gōngzuò.', en: 'I will manage my time well. Since there are no classes on Saturday and Sunday, I want to use those two days to work.' },
  { speaker: '妈妈', role: 'Mom', ch: '可是，打工很累的。你一边学习，一边打工，身体会受不了的。', py: 'Kěshì, dǎgōng hěn lèi de. Nǐ yībiān xuéxí, yībiān dǎgōng, shēntǐ huì shòubuliǎo de.', en: 'But working is exhausting. Studying while working part-time—your body won\'t be able to handle it.' },
  { speaker: '儿子', role: 'Son', ch: '妈妈，我年轻，我不怕累。而且，我不想总是靠你们。', py: 'Māma, wǒ niánqīng, wǒ bú pà lèi. Érqiě, wǒ bù xiǎng zǒngshì kào nǐmen.', en: 'Mom, I\'m young, I\'m not afraid of being tired. Besides, I don\'t want to always rely on you.' },
  { speaker: '妈妈', role: 'Mom', ch: '你还是个学生，现在最重要的是学习。如果你因为兼职学习成绩变差了，怎么办？', py: 'Nǐ háishi gè xuésheng, xiànzài zuì zhòngyào de shì xuéxí. Rúguǒ nǐ yīnwèi jiānzhí xuéxí chéngjì biàn chà le, zěnme bàn?', en: 'You are still a student; right now studying is most important. What if your grades drop because of the part-time job?' },
  { speaker: '儿子', role: 'Son', ch: '如果期末考试我的成绩不好，我就不做了。这样可以吗？', py: 'Rúguǒ qīmò kǎoshì wǒ de chéngjì bù hǎo, wǒ jiù bú zuò le. Zhèyàng kěyǐ ma?', en: 'If my final exam grades are bad, I\'ll stop doing it. Is that okay?' },
  { speaker: '妈妈', role: 'Mom', ch: '你真的能做到吗？', py: 'Nǐ zhēnde néng zuòdào ma?', en: 'Can you really keep that promise?' },
  { speaker: '儿子', role: 'Son', ch: '我保证，学习是第一位的。如果成绩不好，我就马上辞职。', py: 'Wǒ bǎozhèng, xuéxí shì dì-yī wèi de. Rúguǒ chéngjì bù hǎo, wǒ jiù mǎshàng cízhí.', en: 'I promise, studying comes first. If my grades are bad, I will resign immediately.' },
  { speaker: '妈妈', role: 'Mom', ch: '好吧。你长大了，兼职的事你自己做主吧。但是你要记住你说的话，不能影响学习。', py: 'Hǎo ba. Nǐ zhǎngdà le, jiānzhí de shì nǐ zìjǐ zuòzhǔ ba. Dànshì nǐ yào jìzhù nǐ shuō de huà, bù néng yǐngxiǎng xuéxí.', en: 'Alright. You\'ve grown up, you can make your own decision about the part-time job. But remember what you said: it must not affect your studies.' },
  { speaker: '儿子', role: 'Son', ch: '谢谢妈妈！您放心吧，我一定会努力的！', py: 'Xièxie māma! Nín fàngxīn ba, wǒ yīdìng huì nǔlì de!', en: 'Thank you, Mom! Don\'t worry, I will definitely work hard!' }
];

const LISTENING_QUESTIONS = [
  {
    id: 'lq1',
    qCh: '1. 儿子想去哪里做兼职？',
    qEn: 'Where does the son want to do a part-time job?',
    options: [
      'A. 学校图书馆 (School library)',
      'B. 学校旁咖啡店 (Coffee shop next to school)',
      'C. 家附近的超市 (Supermarket near home)',
      'D. 学校旁的餐厅 (Restaurant next to school)'
    ],
    answer: 1,
    explanation: '儿子说：“我想周末去学校旁边的咖啡店兼职，做服务员。” (He wants to work at the coffee shop next to the school.)'
  },
  {
    id: 'lq2',
    qCh: '2. 儿子为什么要去打工？',
    qEn: 'Why does the son want to work part-time?',
    options: [
      'A. 想赚零用钱 (Wants to earn pocket money & gain experience)',
      'B. 想买新手机 (Wants to buy a new phone)',
      'C. 想练习中文 (Wants to practice Chinese)',
      'D. 想出去旅游 (Wants to go traveling)'
    ],
    answer: 0,
    explanation: '儿子说：“我想赚一点零用钱。而且，我想积累一些工作经验。” (Earn pocket money + gain work experience.)'
  },
  {
    id: 'lq3',
    qCh: '3. 妈妈开始时不同意主要因为什么？',
    qEn: 'Why did the mom initially disagree?',
    options: [
      'A. 怕影响学习 (Afraid it will affect his studies)',
      'B. 怕孩子太累 (Afraid he is only tired)',
      'C. 怕浪费时间 (Afraid of wasting time)',
      'D. 怕老板不好 (Afraid the boss is bad)'
    ],
    answer: 0,
    explanation: '妈妈一听到就说：“但是，做兼职会影响你的学习。大二的课程越来越难了，你的成绩最重要。”'
  },
  {
    id: 'lq4',
    qCh: '4. 儿子什么时候去打工？',
    qEn: 'When will the son work part-time?',
    options: [
      'A. 下课以后 (After classes)',
      'B. 周六周日 (Saturday & Sunday)',
      'C. 每天晚上 (Every evening)',
      'D. 周末晚上 (Weekend evenings only)'
    ],
    answer: 1,
    explanation: '儿子说：“因为周六周日不上课，所以我想用这两天去工作。”'
  },
  {
    id: 'lq5',
    qCh: '5. 妈妈最后为什么同意？',
    qEn: 'Why did the mom finally agree?',
    options: [
      'A. 家里经济压力大 (Family financial pressure is high)',
      'B. 儿子说自己做主 (Son insisted on deciding himself)',
      'C. 儿子说身体很好 (Son said he is very healthy)',
      'D. 儿子保证不影响学习 (Son promised it won\'t affect his studies)'
    ],
    answer: 3,
    explanation: '儿子保证如果期末考试成绩不好就马上辞职，妈妈才同意并叮嘱“不能影响学习”。'
  }
];

const MOMENTS_DETECTIVE = [
  {
    user: '玛丽 (Mary)',
    postCh: '“今天太高兴了！” (图片：HSK 考试成绩单 100分)',
    postEn: '"So happy today!" (Image: HSK Exam Score Report - 100 points)',
    inferenceCh: '难怪玛丽今天这么高兴，原来她HSK考了100分！',
    inferenceEn: 'No wonder Mary is so happy today—turns out she scored 100 on the HSK!'
  },
  {
    user: '路人 (Passerby)',
    postCh: '“这家店门口排了很长的队！” (招牌：今日半价)',
    postEn: '"There is a huge line outside this shop!" (Sign: Half Price Today)',
    inferenceCh: '怪不得这么多人排队，原来今天所有东西都半价！',
    inferenceEn: 'No wonder so many people are lining up—turns out everything is half price today!'
  },
  {
    user: '大卫 (David)',
    postCh: '“今天太倒霉了！” (图片：自行车轮胎破了)',
    postEn: '"So unlucky today!" (Image: Flat bicycle tire)',
    inferenceCh: '难怪大卫今天迟到了，原来他的自行车坏了！',
    inferenceEn: 'No wonder David was late today—turns out his bicycle broke!'
  }
];

const APPLICANTS = [
  {
    name: '安娜 (Anna)',
    role: '学生 (Student)',
    avatar: '👩🏻‍🎓',
    traitsCh: ['周末有空', '会英语和简单中文', '想练习中文'],
    traitsEn: ['Free on weekends', 'Speaks English & basic Chinese', 'Wants to practice Chinese'],
    bestMatch: '咖啡店服务员 (Coffee Shop Waiter)'
  },
  {
    name: '麦克 (Mike)',
    role: '学生 (Student)',
    avatar: '👨🏼‍🎓',
    traitsCh: ['来自英国 (母语英语)', '每天晚上有空', '想买华为手机 (需要较高工资)'],
    traitsEn: ['From the UK (Native English)', 'Free every evening', 'Wants to buy a Huawei phone (needs good pay)'],
    bestMatch: '英文家教 / 餐厅服务员 (English Tutor / Restaurant Server)'
  },
  {
    name: '小林 (Xiaolin)',
    role: '学生 (Student)',
    avatar: '👦🏻',
    traitsCh: ['周六周日有空', '会中文和英文', '想赚零花钱'],
    traitsEn: ['Free Sat & Sun', 'Speaks Chinese & English', 'Wants to earn pocket money'],
    bestMatch: '超市收银员 / 咖啡店服务员 (Cashier / Coffee Shop)'
  }
];

const JOB_POSTINGS = [
  {
    title: '咖啡店服务员',
    titleEn: 'Coffee Shop Waiter',
    time: '周末 10:00—18:00 (Weekends)',
    pay: '25元 / 小时 (25 RMB/hr)',
    reqCh: '会简单中文',
    reqEn: 'Speaks basic Chinese',
    icon: '☕'
  },
  {
    title: '餐厅服务员',
    titleEn: 'Restaurant Server',
    time: '每天 18:00—22:00 (Daily Evenings)',
    pay: '30元 / 小时 (30 RMB/hr)',
    reqCh: '会英语更好',
    reqEn: 'English is a plus',
    icon: '🍽️'
  },
  {
    title: '超市收银员',
    titleEn: 'Supermarket Cashier',
    time: '周六周日 9:00—17:00 (Sat & Sun)',
    pay: '22元 / 小时 (22 RMB/hr)',
    reqCh: '认真、会数钱',
    reqEn: 'Careful, good at counting money',
    icon: '🛒'
  },
  {
    title: '英文家教',
    titleEn: 'English Tutor',
    time: '一周四次，一次一小时 (4x/week, 1hr)',
    pay: '100元 / 小时 (100 RMB/hr)',
    reqCh: '母语是英文，跟10岁小孩练口语',
    reqEn: 'Native English speaker, practice speaking with 10yo kid',
    icon: '📚'
  },
  {
    title: '真人NPC（部落野人）',
    titleEn: 'Live-Action NPC (Tribal Character)',
    time: '9.18-10.8 (20天) 8:30-17:30',
    pay: '200元/天，包三餐 (20天共4000元)',
    reqCh: '宁波镇海九龙湖，和游客互动合影，不需要会跳舞',
    reqEn: 'Scenic spot in Ningbo, interact/take photos with tourists, no dancing required',
    icon: '🎭'
  }
];

const MOCK_EXAM_QUESTIONS = [
  {
    id: 1,
    category: '词汇与语法 (Vocab & Grammar)',
    qCh: '下列哪句话是正确的？',
    qEn: 'Which of the following sentences is grammatically correct?',
    options: [
      'A. 暑假我想找一个打工。',
      'B. 父母挣钱很多不容易啊！',
      'C. 大学生兼职可以减轻父母的经济压力。',
      'D. 我最近很压力，晚上睡不好觉。'
    ],
    answer: 2,
    explainEn: 'C is completely correct! A wrongly uses "一个打工"; B wrongly combines 很 + 多; D wrongly treats noun 压力 as an adjective.'
  },
  {
    id: 2,
    category: '同音词辨析 (Homophone Trap)',
    qCh: '他帮助了很多同学，在学校里____了大家的欢迎。',
    qEn: 'He helped many classmates and received everyone\'s welcome at school.',
    options: ['A. 收到', 'B. 受到', 'C. 说到', 'D. 找到'],
    answer: 1,
    explainEn: '欢迎 (welcome) is an abstract noun, so we use 受到 (shòudào).'
  },
  {
    id: 3,
    category: '词性辨析 (Part of Speech)',
    qCh: '我觉得做英文家教对我非常____，因为我喜欢教小孩。',
    qEn: 'I think being an English tutor is very suitable for me because I like teaching kids.',
    options: ['A. 适合', 'B. 合适', 'C. 影响', 'D. 减轻'],
    answer: 1,
    explainEn: 'Pattern: A 对 B 很合适 (Adjective). 适合 is a verb and takes an object directly (适合我).'
  },
  {
    id: 4,
    category: '句式逻辑 (Sentence Pattern)',
    qCh: '张天明觉得应该多参加户外运动____学习压力。',
    qEn: 'Zhang Tianming feels he should do more outdoor sports in order to ease study pressure.',
    options: ['A. 来减轻', 'B. 减轻来', 'C. 原来减轻', 'D. 难怪减轻'],
    answer: 0,
    explainEn: 'V1 + 来 + V2 expresses purpose: do V1 in order to V2 (参加户外运动来减轻压力).'
  },
  {
    id: 5,
    category: '阅读推理 (Reading Inference)',
    qCh: '安娜周末有空，会英语和简单中文，最想练习中文。哪份工作最适合她？',
    qEn: 'Anna is free on weekends, speaks English & basic Chinese, and wants to practice Chinese. Which job fits best?',
    options: [
      'A. 英文家教 (100元/小时，母语是英文)',
      'B. 咖啡店服务员 (周末10:00-18:00，会简单中文)',
      'C. 餐厅服务员 (每天18:00-22:00)',
      'D. 超市收银员 (周六周日，会数钱)'
    ],
    answer: 1,
    explainEn: 'Coffee shop waiter requires weekend availability and basic Chinese, allowing Anna to practice Chinese with customers.'
  },
  {
    id: 6,
    category: '阅读细节 (Reading Detail)',
    qCh: '根据“真人NPC”招聘广告，下面哪一项是正确的？',
    qEn: 'According to the Live-Action NPC recruitment ad, which statement is TRUE?',
    options: [
      'A. 每天工资100元，不包吃饭',
      'B. 要求应聘者一定要会跳舞',
      'C. 工作20天一共可以挣4000元，还包三餐',
      'D. 工作地点在北京的咖啡店'
    ],
    answer: 2,
    explainEn: 'The ad states: 200元/天，包三餐，20天一共4000元，不需要会跳舞，地点在宁波。'
  },
  {
    id: 7,
    category: '习惯与事实 (Habit vs Fact)',
    qCh: '丽莎周末的安排很固定，她____去遛狗，____去教英文。',
    qEn: 'Lisa\'s weekend schedule is very predictable; she either walks dogs or teaches English.',
    options: [
      'A. 不是……而是……',
      'B. 不是……就是……',
      'C. 难怪……原来……',
      'D. 一边……一边……'
    ],
    answer: 1,
    explainEn: '不是A，就是B describes two predictable/alternating habits ("either A or B").'
  },
  {
    id: 8,
    category: '事实纠正 (Fact Correction)',
    qCh: '那个牌子上写的____“中国很行”，____“中国银行”！',
    qEn: 'What is written on that sign is NOT "China Very Capable", BUT "Bank of China"!',
    options: [
      'A. 不是……就是……',
      'B. 不是……而是……',
      'C. 受到……影响……',
      'D. 不仅……而且……'
    ],
    answer: 1,
    explainEn: '不是A，而是B negates false condition A and affirms true fact B.'
  },
  {
    id: 9,
    category: '语境推理 (Context Inference)',
    qCh: '____她昨天跟室友借钱，____她平时花钱总是大手大脚，把零用钱花完了！',
    qEn: 'No wonder she borrowed money from her roommate yesterday—turns out she always spends carelessly!',
    options: [
      'A. 原来……难怪……',
      'B. 难怪……原来……',
      'C. 因为……所以……',
      'D. 虽然……但是……'
    ],
    answer: 1,
    explainEn: '难怪 + [Surprising Result], 原来 + [Newly Discovered Reason].'
  },
  {
    id: 10,
    category: '听力核心 (Listening Core)',
    qCh: '在课文听力中，儿子向妈妈保证什么以后，妈妈才同意他周末兼职？',
    qEn: 'In the listening dialogue, what did the son promise before his mom agreed to his weekend job?',
    options: [
      'A. 把工资全部交给妈妈',
      'B. 如果期末考试成绩不好，就马上辞职',
      'C. 每天只工作一个小时',
      'D. 以后不再向家里要任何钱'
    ],
    answer: 1,
    explainEn: 'The son promised: “如果期末考试我的成绩不好，我就马上辞职。”'
  },
  {
    id: 11,
    category: '名词搭配 (Collocation)',
    qCh: '玩手机时间太长____眼睛有很大的影响。',
    qEn: 'Playing on the phone for too long has a big impact on the eyes.',
    options: ['A. 给', 'B. 对', 'C. 跟', 'D. 为'],
    answer: 1,
    explainEn: 'Fixed pattern: A 对 B 有影响.'
  },
  {
    id: 12,
    category: '文化成语 (Cultural Idiom)',
    qCh: '我们应该学会独立，不能做一个“____”的啃老族。',
    qEn: 'We should learn to be independent and not become lazy adults who rely on parents.',
    options: [
      'A. 花钱大手大脚',
      'B. 衣来伸手，饭来张口',
      'C. 积累工作经验',
      'D. 减轻经济压力'
    ],
    answer: 1,
    explainEn: '“衣来伸手，饭来张口” describes someone lazy who waits to be fed and clothed.'
  }
];

// ==========================================
// SPEECH HELPER (WEB SPEECH API)
// ==========================================
function speakChinese(text, rate = 1.0, pitch = 1.0, onEndCallback = null) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEndCallback) onEndCallback();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = rate;
  utterance.pitch = pitch;
  if (onEndCallback) {
    utterance.onend = onEndCallback;
    utterance.onerror = onEndCallback;
  }
  window.speechSynthesis.speak(utterance);
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  // Global Beginner Helpers: Defaulting to TRUE so beginners immediately see English & Pinyin
  const [showEnglishUI, setShowEnglishUI] = useState(true);
  const [showPinyin, setShowPinyin] = useState(true);

  // Progress State
  const [masteredGrammar, setMasteredGrammar] = useState([]);
  const [examBestScore, setExamBestScore] = useState(null);

  const toggleMastered = (id) => {
    setMasteredGrammar((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* Persistent Top Header */}
      <header className="bg-gradient-to-r from-indigo-800 via-blue-700 to-teal-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3.5 sm:px-6 lg:px-8 flex flex-col lg:flex-row justify-between items-center gap-3">
          {/* Brand & Topic Title */}
          <div className="flex items-center space-x-3">
            <div className="bg-white/15 p-2.5 rounded-2xl backdrop-blur-md border border-white/20">
              <Briefcase className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-wide">
                  汉语自习工作坊：打工与兼职
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 bg-amber-400 text-slate-900 text-[10px] font-extrabold rounded-md uppercase">
                  Listening & Reading Prep
                </span>
              </div>
              {showEnglishUI && (
                <p className="text-xs text-blue-100 font-medium">
                  Chinese Self-Study Hub: Part-Time Jobs & Working While Studying
                </p>
              )}
            </div>
          </div>

          {/* Right Controls: Global Bilingual & Pinyin Toggles + Progress */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {/* Global English Helper Toggle */}
            <button
              onClick={() => setShowEnglishUI(!showEnglishUI)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition shadow-sm ${
                showEnglishUI
                  ? 'bg-amber-400 text-slate-900 border-amber-300'
                  : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
              }`}
              title="Toggle English translations & instructions across the entire app"
            >
              <Languages className="w-4 h-4" />
              <span>EN 英文提示: {showEnglishUI ? 'ON' : 'OFF'}</span>
            </button>

            {/* Global Pinyin Toggle */}
            <button
              onClick={() => setShowPinyin(!showPinyin)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition shadow-sm ${
                showPinyin
                  ? 'bg-emerald-400 text-slate-900 border-emerald-300'
                  : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
              }`}
              title="Toggle Pinyin pronunciation guides"
            >
              {showPinyin ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span>拼音 Pinyin: {showPinyin ? 'ON' : 'OFF'}</span>
            </button>

            {/* Progress Badge */}
            <div className="bg-slate-900/30 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 flex items-center space-x-2 text-xs">
              <span className="text-blue-200">
                语法 {showEnglishUI && '(Grammar)'}:
              </span>
              <span className="font-extrabold text-amber-300">
                {masteredGrammar.length}/{GRAMMAR_POINTS.length}
              </span>
              {examBestScore !== null && (
                <span className="pl-2 border-l border-white/20 text-emerald-300 font-bold">
                  模考 Best: {examBestScore}/12
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-900/25 border-t border-white/10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-2 sm:px-6 flex overflow-x-auto no-scrollbar">
            {[
              { id: 'overview', ch: '词汇与概览', en: 'Vocab & Overview', icon: BookOpen },
              { id: 'grammar', ch: '核心语法与陷阱', en: 'Grammar & Traps', icon: Sparkles },
              { id: 'listening', ch: '听力特训模拟', en: 'Listening Exam', icon: Headphones },
              { id: 'reading', ch: '阅读与招聘匹配', en: 'Reading & Jobs', icon: FileText },
              { id: 'exam', ch: '综合自测模考', en: 'Mock Exam (12Q)', icon: Award }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 text-xs sm:text-sm font-bold whitespace-nowrap border-b-2 transition-all ${
                    isActive
                      ? 'border-amber-400 text-amber-300 bg-white/10'
                      : 'border-transparent text-blue-100 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <div className="text-left">
                    <div>{tab.ch}</div>
                    {showEnglishUI && (
                      <div className="text-[10px] font-normal opacity-85">{tab.en}</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === 'overview' && (
          <OverviewTab
            showEnglishUI={showEnglishUI}
            showPinyin={showPinyin}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'grammar' && (
          <GrammarTab
            showEnglishUI={showEnglishUI}
            showPinyin={showPinyin}
            mastered={masteredGrammar}
            onToggleMastered={toggleMastered}
          />
        )}
        {activeTab === 'listening' && (
          <ListeningTab showEnglishUI={showEnglishUI} showPinyin={showPinyin} />
        )}
        {activeTab === 'reading' && (
          <ReadingTab showEnglishUI={showEnglishUI} showPinyin={showPinyin} />
        )}
        {activeTab === 'exam' && (
          <ExamTab
            showEnglishUI={showEnglishUI}
            showPinyin={showPinyin}
            onSaveScore={(score) =>
              setExamBestScore((prev) => (prev === null || score > prev ? score : prev))
            }
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-5 border-t border-slate-700 mt-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs space-y-1">
          <p className="text-slate-300 font-medium">
            汉语听说读写自习系统 · 单元主题：打工与兼职 (Part-time Jobs & Working While Studying)
          </p>
          {showEnglishUI && (
            <p className="text-slate-400">
              Designed for beginner-friendly self-study & Listening/Reading exam preparation. Toggle "EN 英文提示" anytime to test pure Chinese reading!
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// TAB 1: OVERVIEW & CORE VOCABULARY
// ==========================================
function OverviewTab({ showEnglishUI, showPinyin, onNavigate }) {
  const [speechRate, setSpeechRate] = useState(1.0);
  const [playingWord, setPlayingWord] = useState(null);

  const handlePlayVocab = (text, id) => {
    setPlayingWord(id);
    speakChinese(text, speechRate, 1.0, () => setPlayingWord(null));
  };

  return (
    <div className="space-y-8">
      {/* Exam Goal Banner */}
      <div className="bg-gradient-to-r from-indigo-700 via-blue-700 to-teal-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-400 text-slate-900 rounded-full text-xs font-extrabold">
            <GraduationCap className="w-4 h-4" />
            <span>听力与阅读考试通关指南 {showEnglishUI && '· Listening & Reading Exam Prep'}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
            主题：大学生兼职与打工
            {showEnglishUI && (
              <span className="block text-base sm:text-lg font-medium text-blue-100 mt-1">
                Topic: College Students Working Part-Time (Reasons, Job Hunting & Debates)
              </span>
            )}
          </h2>

          <p className="text-sm text-blue-100 leading-relaxed">
            本单元重点考查：大学生兼职的原因（挣生活费、减轻父母经济压力、积累工作经验）、求职招聘信息阅读，以及高频易错词辨析。
            {showEnglishUI && (
              <span className="block mt-1 text-white/90">
                Focus: Reasons students work part-time, reading recruitment ads, and high-frequency grammar traps tested in Listening & Reading exams.
              </span>
            )}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('grammar')}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold rounded-xl text-xs sm:text-sm shadow-md transition flex items-center space-x-2"
            >
              <span>1. 攻克8大语法陷阱 {showEnglishUI && '(Grammar Traps)'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('listening')}
              className="px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white font-bold rounded-xl text-xs sm:text-sm backdrop-blur-md border border-white/20 transition flex items-center space-x-2"
            >
              <Headphones className="w-4 h-4" />
              <span>2. 听力真题训练 {showEnglishUI && '(Listening Practice)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Why Students Work Part-Time Summary Cards */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-800">
              常考背景知识：大学生兼职的原因与影响
            </h3>
            {showEnglishUI && (
              <p className="text-xs text-slate-500">
                Core Exam Background: Why do students work part-time & how does it affect them?
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <div className="font-bold text-emerald-900 text-sm flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>支持兼职的原因 {showEnglishUI && '(Pros / Purposes)'}</span>
            </div>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5">
              <li>
                • <strong>挣生活费 / 零用钱</strong>{' '}
                {showEnglishUI && <span className="text-slate-500">(Earn living expenses / pocket money)</span>}
              </li>
              <li>
                • <strong>减轻父母的经济压力和负担</strong>{' '}
                {showEnglishUI && <span className="text-slate-500">(Lighten parents' financial burden)</span>}
              </li>
              <li>
                • <strong>积累工作经验，锻炼自己</strong>{' '}
                {showEnglishUI && <span className="text-slate-500">(Gain work experience & self-improvement)</span>}
              </li>
              <li>
                • <strong>不做“啃老族”（衣来伸手，饭来张口）</strong>{' '}
                {showEnglishUI && <span className="text-slate-500">(Avoid living lazily off parents)</span>}
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="font-bold text-amber-900 text-sm flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>父母担心的坏处 {showEnglishUI && '(Cons / Concerns)'}</span>
            </div>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5">
              <li>
                • <strong>可能会影响学习，导致成绩变差</strong>{' '}
                {showEnglishUI && <span className="text-slate-500">(May affect studies & lower grades)</span>}
              </li>
              <li>
                • <strong>一边学习一边打工，身体会受不了</strong>{' '}
                {showEnglishUI && <span className="text-slate-500">(Exhausting physically)</span>}
              </li>
              <li>
                • <strong>没有足够的时间复习和休息</strong>{' '}
                {showEnglishUI && <span className="text-slate-500">(Not enough time to review & rest)</span>}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Audio Vocabulary Cards */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center space-x-2">
              <Volume2 className="w-5 h-5 text-indigo-600" />
              <span>核心高频词汇表 {showEnglishUI && '(Interactive Audio Flashcards)'}</span>
            </h3>
            {showEnglishUI && (
              <p className="text-xs text-slate-500">
                Click the speaker button on any card to hear Mandarin pronunciation and example sentences.
              </p>
            )}
          </div>

          {/* Speech Speed Control */}
          <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold">
            <span className="text-slate-500">语速 {showEnglishUI && '(Speed)'}:</span>
            <button
              onClick={() => setSpeechRate(0.75)}
              className={`px-2.5 py-1 rounded-lg transition ${
                speechRate === 0.75 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              0.75x 慢速 {showEnglishUI && 'Slow'}
            </button>
            <button
              onClick={() => setSpeechRate(1.0)}
              className={`px-2.5 py-1 rounded-lg transition ${
                speechRate === 1.0 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              1.0x 正常 {showEnglishUI && 'Normal'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {VOCAB_LIST.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[10px] font-bold mb-1">
                      {item.pos}
                    </span>
                    <h4 className="text-xl font-extrabold text-slate-800">{item.ch}</h4>
                    {showPinyin && (
                      <div className="text-xs text-indigo-600 font-semibold">{item.py}</div>
                    )}
                  </div>
                  <button
                    onClick={() => handlePlayVocab(`${item.ch}。${item.example}`, idx)}
                    className={`p-2.5 rounded-xl transition ${
                      playingWord === idx
                        ? 'bg-amber-400 text-slate-900 animate-pulse'
                        : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white'
                    }`}
                    title="Listen to word & example"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                {showEnglishUI && (
                  <div className="text-xs font-bold text-slate-700 mt-2 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                    {item.en}
                  </div>
                )}
              </div>

              <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                <div className="text-xs font-medium text-slate-800">{item.example}</div>
                {showPinyin && <div className="text-[11px] text-slate-500">{item.examplePy}</div>}
                {showEnglishUI && <div className="text-[11px] text-slate-500 italic">{item.exampleEn}</div>}
                {showEnglishUI && item.tip && (
                  <div className="text-[11px] text-amber-800 bg-amber-50 px-2 py-1 rounded-md border border-amber-100 mt-1">
                    {item.tip}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profession Vocabulary Brainstorm */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h3 className="text-base font-bold text-slate-800">
          职业词汇库 {showEnglishUI && '(Professions & Part-time Roles)'}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {PROFESSIONS.map((prof, idx) => (
            <button
              key={idx}
              onClick={() => speakChinese(prof.ch, speechRate)}
              className="p-2.5 text-left bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 rounded-xl transition group"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-800 group-hover:text-indigo-700">
                  {prof.ch}
                </span>
                <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600" />
              </div>
              {showPinyin && <div className="text-[11px] text-indigo-600">{prof.py}</div>}
              {showEnglishUI && <div className="text-[10px] text-slate-500">{prof.en}</div>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TAB 2: CORE GRAMMAR & USAGE TRAPS
// ==========================================
function GrammarTab({ showEnglishUI, showPinyin, mastered, onToggleMastered }) {
  const [selected, setSelected] = useState(GRAMMAR_POINTS[0]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelectGrammar = (item) => {
    setSelected(item);
    setSelectedOption(null);
    setSubmitted(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Navigation List */}
      <div className="lg:col-span-5 space-y-2.5">
        <div className="mb-2">
          <h3 className="text-lg font-bold text-slate-800">
            8大考试重点与易错点
          </h3>
          {showEnglishUI && (
            <p className="text-xs text-slate-500">
              Select a grammar point or word distinction to review rules and practice.
            </p>
          )}
        </div>

        {GRAMMAR_POINTS.map((item) => {
          const isMastered = mastered.includes(item.id);
          const isCurrent = selected.id === item.id;
          return (
            <div
              key={item.id}
              onClick={() => handleSelectGrammar(item)}
              className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between ${
                isCurrent
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
              }`}
            >
              <div className="pr-2">
                <div className="font-bold text-sm">{item.title}</div>
                {showPinyin && (
                  <div className={`text-xs mt-0.5 ${isCurrent ? 'text-indigo-200' : 'text-slate-500'}`}>
                    {item.pinyin}
                  </div>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMastered(item.id);
                }}
                className={`p-2 rounded-xl flex-shrink-0 transition ${
                  isMastered
                    ? isCurrent
                      ? 'bg-amber-400 text-slate-900'
                      : 'bg-emerald-100 text-emerald-700'
                    : isCurrent
                    ? 'bg-indigo-700 text-indigo-300 hover:text-white'
                    : 'bg-slate-100 text-slate-400 hover:text-slate-600'
                }`}
                title="Mark as mastered"
              >
                <CheckCircle2 className="w-5 h-5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Right Detail & Quiz Card */}
      <div className="lg:col-span-7">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          {/* Header */}
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-800">{selected.title}</h2>
              {showPinyin && <p className="text-xs font-semibold text-indigo-600 mt-0.5">{selected.pinyin}</p>}
            </div>

            <button
              onClick={() => onToggleMastered(selected.id)}
              className={`self-start sm:self-auto flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                mastered.includes(selected.id)
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {mastered.includes(selected.id)
                  ? `已掌握 ${showEnglishUI ? '(Mastered)' : ''}`
                  : `标记已掌握 ${showEnglishUI ? '(Mark Done)' : ''}`}
              </span>
            </button>
          </div>

          {/* English Meaning & Formula */}
          <div className="space-y-3">
            {showEnglishUI && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                <div className="text-[11px] font-bold text-slate-400 uppercase mb-1">
                  Explanation (英文解析)
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{selected.meaningEn}</p>
              </div>
            )}

            <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-100">
              <div className="text-[11px] font-bold text-indigo-500 uppercase mb-1">
                句型结构 {showEnglishUI && '(Sentence Formula)'}
              </div>
              <p className="text-sm font-bold text-indigo-900">{selected.pattern}</p>
            </div>

            {showEnglishUI && selected.trapEn && (
              <div className="bg-rose-50 p-3.5 rounded-2xl border border-rose-200 flex items-start space-x-2.5">
                <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-rose-800 font-medium leading-relaxed">
                  {selected.trapEn}
                </div>
              </div>
            )}
          </div>

          {/* Audio Examples */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-slate-800">
              经典例句 {showEnglishUI && '(Example Sentences — Click to Listen)'}
            </h4>
            {selected.examples.map((ex, idx) => (
              <div
                key={idx}
                onClick={() => speakChinese(ex.ch, 0.9)}
                className="p-3.5 bg-slate-50 hover:bg-indigo-50/50 rounded-2xl border border-slate-200/80 cursor-pointer transition flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="font-bold text-slate-800 text-sm">{ex.ch}</div>
                  {showPinyin && <div className="text-xs text-indigo-600">{ex.py}</div>}
                  {showEnglishUI && <div className="text-xs text-slate-500">{ex.en}</div>}
                </div>
                <Volume2 className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-1" />
              </div>
            ))}
          </div>

          {/* Instant Self-Check Mini Quiz */}
          <div className="border-t border-slate-100 pt-4 space-y-3">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-4 h-4 text-amber-500" />
              <h4 className="text-sm font-bold text-slate-800">
                随堂小测验 {showEnglishUI && '(Quick Self-Check)'}
              </h4>
            </div>

            <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/80 space-y-3">
              <div>
                <p className="text-sm font-bold text-slate-800 whitespace-pre-line">
                  {selected.exercise.questionCh}
                </p>
                {showEnglishUI && (
                  <p className="text-xs text-slate-600 mt-1">{selected.exercise.questionEn}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {selected.exercise.options.map((opt, idx) => {
                  const isCorrect = idx === selected.exercise.answer;
                  const isPicked = selectedOption === idx;
                  let style = 'bg-white border-slate-200 text-slate-700 hover:border-indigo-400';
                  if (submitted) {
                    if (isCorrect) style = 'bg-emerald-600 text-white border-emerald-600 font-bold';
                    else if (isPicked) style = 'bg-rose-600 text-white border-rose-600';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedOption(idx);
                        setSubmitted(true);
                      }}
                      className={`p-3 text-left rounded-xl border text-xs sm:text-sm transition ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed ${
                    selectedOption === selected.exercise.answer
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                      : 'bg-rose-100 text-rose-900 border border-rose-200'
                  }`}
                >
                  <div className="font-bold mb-0.5">
                    {selectedOption === selected.exercise.answer
                      ? '✅ 回答正确！ (Correct!)'
                      : '❌ 再想想！ (Not quite right)'}
                  </div>
                  {showEnglishUI && <div>{selected.exercise.explainEn}</div>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TAB 3: LISTENING EXAM PRACTICE
// ==========================================
function ListeningTab({ showEnglishUI, showPinyin }) {
  // HTML5 Audio Player state for external MP3
  const audioRef = useRef(null);
  const [isPlayingMp3, setIsPlayingMp3] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [audioError, setAudioError] = useState(false);
  const [audioReady, setAudioReady] = useState(false);

  // Backup speechSynthesis line-by-line reader state
  const [isPlayingTts, setIsPlayingTts] = useState(false);
  const [currentLineIdx, setCurrentLineIdx] = useState(-1);
  const [showTranscript, setShowTranscript] = useState(false); // Hidden by default for authentic listening exam practice

  const [answers, setAnswers] = useState({});
  const [graded, setGraded] = useState(false);

  const stopTtsRef = useRef(false);

  // Format seconds into MM:SS
  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Clean up audio & speechSynthesis on unmount
  useEffect(() => {
    return () => {
      stopTtsRef.current = true;
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Sync playbackRate with HTML5 audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Stop TTS if user starts MP3 playback
  const stopTtsReader = () => {
    stopTtsRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingTts(false);
    setCurrentLineIdx(-1);
  };

  // Toggle Play / Pause on the primary MP3 audio player
  const toggleMp3Play = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    stopTtsReader();

    if (isPlayingMp3) {
      audioEl.pause();
      setIsPlayingMp3(false);
      return;
    }

    try {
      audioEl.playbackRate = playbackRate;
      await audioEl.play();
      setIsPlayingMp3(true);
      setAudioError(false);
    } catch (err) {
      console.error('MP3 playback error:', err);
      setAudioError(true);
      setIsPlayingMp3(false);
    }
  };

  // Replay MP3 from 00:00
  const replayMp3 = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    stopTtsReader();
    audioEl.currentTime = 0;
    setCurrentTime(0);
    try {
      audioEl.playbackRate = playbackRate;
      await audioEl.play();
      setIsPlayingMp3(true);
      setAudioError(false);
    } catch (err) {
      console.error('MP3 replay error:', err);
      setAudioError(true);
      setIsPlayingMp3(false);
    }
  };

  // Seek along the MP3 timeline
  const handleSeek = (e) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  // Optional fallback line-by-line TTS reader if external MP3 fails or user wants line cues
  const playTtsFallback = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (audioRef.current && isPlayingMp3) {
      audioRef.current.pause();
      setIsPlayingMp3(false);
    }
    window.speechSynthesis.cancel();
    stopTtsRef.current = false;
    setIsPlayingTts(true);

    let index = 0;
    const playNext = () => {
      if (stopTtsRef.current || index >= LISTENING_DIALOGUE.length) {
        setIsPlayingTts(false);
        setCurrentLineIdx(-1);
        return;
      }
      const line = LISTENING_DIALOGUE[index];
      setCurrentLineIdx(index);
      const utterance = new SpeechSynthesisUtterance(line.ch);
      utterance.lang = 'zh-CN';
      utterance.rate = playbackRate;
      utterance.pitch = line.speaker === '妈妈' ? 1.25 : 0.9;
      utterance.onend = () => {
        index += 1;
        setTimeout(playNext, 300);
      };
      utterance.onerror = () => {
        setIsPlayingTts(false);
        setCurrentLineIdx(-1);
      };
      window.speechSynthesis.speak(utterance);
    };

    playNext();
  };

  const score = LISTENING_QUESTIONS.reduce(
    (acc, q) => (answers[q.id] === q.answer ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-8">
      {/* Hidden HTML5 Audio Element bound to external conversation MP3 */}
      <audio
        ref={audioRef}
        src={LISTENING_AUDIO_URL}
        preload="metadata"
        onLoadedMetadata={() => {
          if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
            setDuration(audioRef.current.duration);
          }
          setAudioReady(true);
          setAudioError(false);
        }}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onPlay={() => setIsPlayingMp3(true)}
        onPause={() => setIsPlayingMp3(false)}
        onEnded={() => {
          setIsPlayingMp3(false);
          setCurrentTime(duration || 0);
        }}
        onError={() => {
          setAudioError(true);
          setIsPlayingMp3(false);
        }}
      />

      {/* Audio Player & Exam Control Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-bold">
              听力真题模拟 {showEnglishUI && '· Listening Exam Simulation (MP3)'}
            </span>
            <h2 className="text-xl font-extrabold text-slate-800 mt-2">
              对话主题：儿子和妈妈商量周末去咖啡店兼职
            </h2>
            {showEnglishUI && (
              <p className="text-xs text-slate-500 mt-0.5">
                Listen to the MP3 conversation between a college student and his mom, then answer the 5 exam questions below.
              </p>
            )}
          </div>

          {/* Script Visibility Toggle */}
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="self-start flex items-center space-x-1.5 px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
          >
            {showTranscript ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>
              {showTranscript
                ? `隐藏听力原文 ${showEnglishUI ? '(Hide Script)' : ''}`
                : `查看听力原文 ${showEnglishUI ? '(Show Script)' : ''}`}
            </span>
          </button>
        </div>

        {/* Dedicated MP3 Audio Player Deck */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/90 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Play/Pause & Replay Buttons */}
            <div className="flex items-center space-x-2.5">
              <button
                onClick={toggleMp3Play}
                className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition"
              >
                {isPlayingMp3 ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>暂停录音 {showEnglishUI && '(Pause MP3)'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>播放全段录音 {showEnglishUI && '(Play MP3)'}</span>
                  </>
                )}
              </button>

              <button
                onClick={replayMp3}
                className="flex items-center space-x-1.5 px-3.5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold rounded-xl text-xs transition"
                title="Replay from beginning"
              >
                <RotateCcw className="w-4 h-4" />
                <span>重播 {showEnglishUI && '(Replay)'}</span>
              </button>
            </div>

            {/* Playback Speed Selector */}
            <div className="flex items-center space-x-1.5 bg-white p-1 rounded-xl border border-slate-200 text-xs font-bold self-start sm:self-auto">
              <span className="px-2 text-slate-400">
                倍速 {showEnglishUI && '(Speed)'}:
              </span>
              {[0.75, 1.0, 1.25].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setPlaybackRate(rate)}
                  className={`px-2.5 py-1.5 rounded-lg transition ${
                    playbackRate === rate
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          {/* Seek Bar & Time Readout */}
          <div className="space-y-1.5">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={Math.min(currentTime, duration || 100)}
              onChange={handleSeek}
              aria-label="Audio progress slider"
              className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span>
                {formatTime(currentTime)} / {duration ? formatTime(duration) : '--:--'}
              </span>
              <span className="truncate max-w-[65%] sm:max-w-none">
                {audioError
                  ? '⚠️ 外部音频加载失败 (External MP3 unavailable)'
                  : audioReady
                  ? '🎵 已连接课程 MP3 音频 (conversation.mp3)'
                  : '⏳ 准备加载 MP3 音频 (conversation.mp3)'}
              </span>
            </div>
          </div>

          {/* Fallback TTS Reader if MP3 fails or learner wants line-by-line voice */}
          {audioError && (
            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900">
              <div>
                <div className="font-bold">
                  无法直接播放外部 MP3 {showEnglishUI && '(Unable to load external MP3)'}
                </div>
                {showEnglishUI && (
                  <div className="text-amber-800 mt-0.5">
                    You can still practice with the built-in Mandarin voice reader below or open the MP3 link directly.
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2 flex-shrink-0">
                {!isPlayingTts ? (
                  <button
                    onClick={playTtsFallback}
                    className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition"
                  >
                    启用备用朗读 {showEnglishUI && '(Backup Voice)'}
                  </button>
                ) : (
                  <button
                    onClick={stopTtsReader}
                    className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg transition flex items-center space-x-1"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>停止朗读 {showEnglishUI && '(Stop)'}</span>
                  </button>
                )}
                <a
                  href={LISTENING_AUDIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-white border border-amber-300 text-amber-900 font-bold rounded-lg hover:bg-amber-100 transition"
                >
                  打开 MP3 链接
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Collapsible Transcript */}
        {showTranscript && (
          <div className="border-t border-slate-100 pt-4 space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {LISTENING_DIALOGUE.map((line, idx) => (
              <div
                key={idx}
                onClick={() =>
                  speakChinese(line.ch, playbackRate, line.speaker === '妈妈' ? 1.25 : 0.9)
                }
                className={`p-3 rounded-2xl border cursor-pointer transition flex items-start space-x-3 ${
                  currentLineIdx === idx
                    ? 'bg-amber-50 border-amber-300 shadow-sm'
                    : 'bg-slate-50 border-slate-100 hover:border-indigo-200'
                }`}
              >
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex-shrink-0 ${
                    line.speaker === '妈妈'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {line.speaker}
                </span>
                <div className="flex-1 space-y-0.5">
                  <div className="text-sm font-bold text-slate-800">{line.ch}</div>
                  {showPinyin && <div className="text-xs text-indigo-600">{line.py}</div>}
                  {showEnglishUI && <div className="text-xs text-slate-500">{line.en}</div>}
                </div>
                <Volume2 className="w-4 h-4 text-slate-400 flex-shrink-0 mt-1" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5 Listening Multiple-Choice Questions */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-800">
              听力选择题 {showEnglishUI && '(Listening Comprehension Questions)'}
            </h3>
            {showEnglishUI && (
              <p className="text-xs text-slate-500">
                Choose the best answer based on the audio dialogue above.
              </p>
            )}
          </div>
          {graded && (
            <div className="px-4 py-1.5 bg-emerald-100 text-emerald-800 rounded-xl font-extrabold text-sm">
              得分 Score: {score} / {LISTENING_QUESTIONS.length}
            </div>
          )}
        </div>

        <div className="space-y-5">
          {LISTENING_QUESTIONS.map((q) => (
            <div key={q.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
              <div>
                <div className="font-bold text-slate-800 text-sm sm:text-base">{q.qCh}</div>
                {showEnglishUI && <div className="text-xs text-slate-500 mt-0.5">{q.qEn}</div>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, idx) => {
                  const isPicked = answers[q.id] === idx;
                  const isCorrect = q.answer === idx;
                  let btnClass = 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300';

                  if (graded) {
                    if (isCorrect) btnClass = 'bg-emerald-600 text-white border-emerald-600 font-bold';
                    else if (isPicked) btnClass = 'bg-rose-600 text-white border-rose-600';
                  } else if (isPicked) {
                    btnClass = 'bg-indigo-600 text-white border-indigo-600 font-bold';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => !graded && setAnswers({ ...answers, [q.id]: idx })}
                      className={`p-3 text-left rounded-xl border text-xs sm:text-sm transition ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {graded && (
                <div className="text-xs bg-white p-3 rounded-xl border border-slate-200 text-slate-700">
                  <span className="font-bold text-indigo-700">解析 {showEnglishUI && '(Explanation)'}：</span>
                  {q.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setGraded(true);
              setShowTranscript(true);
            }}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow transition"
          >
            提交并核对答案 {showEnglishUI && '(Submit & Check)'}
          </button>
          {graded && (
            <button
              onClick={() => {
                setAnswers({});
                setGraded(false);
              }}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition flex items-center space-x-1.5"
            >
              <RefreshCw className="w-4 h-4" />
              <span>重新练习 {showEnglishUI && '(Reset)'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Bonus Listening/Reading Inference: Moments Detective */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            附加训练：朋友圈神探推理 {showEnglishUI && '(Short Inference: 难怪……，原来……)'}
          </h3>
          {showEnglishUI && (
            <p className="text-xs text-slate-500">
              In Listening & Reading exams, you often hear a clue and must infer the reason using "难怪……，原来……". Click to listen!
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOMENTS_DETECTIVE.map((item, idx) => (
            <div
              key={idx}
              onClick={() => speakChinese(item.inferenceCh, 0.9)}
              className="p-4 bg-slate-50 hover:bg-indigo-50/40 rounded-2xl border border-slate-200 cursor-pointer transition space-y-2.5"
            >
              <div className="text-xs font-extrabold text-indigo-700">{item.user}</div>
              <div className="p-3 bg-white rounded-xl border border-slate-100 text-xs space-y-1">
                <div className="font-bold text-slate-800">{item.postCh}</div>
                {showEnglishUI && <div className="text-slate-500">{item.postEn}</div>}
              </div>
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs space-y-1">
                <div className="font-bold text-emerald-900 flex items-center justify-between">
                  <span>推理结论 {showEnglishUI && '(Inference)'}:</span>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                </div>
                <div className="font-bold text-slate-800">{item.inferenceCh}</div>
                {showEnglishUI && <div className="text-emerald-800">{item.inferenceEn}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TAB 4: READING COMPREHENSION & JOB MATCHING
// ==========================================
function ReadingTab({ showEnglishUI, showPinyin }) {
  const [matchAnswers, setMatchAnswers] = useState({ anna: '', mike: '', xiaolin: '', npcPay: '' });
  const [checked, setChecked] = useState(false);

  const results = {
    anna: matchAnswers.anna === 'coffee',
    mike: matchAnswers.mike === 'tutor',
    xiaolin: matchAnswers.xiaolin === 'cashier',
    npcPay: matchAnswers.npcPay === '4000'
  };

  return (
    <div className="space-y-8">
      {/* Part 1: Student Job-Seeker Cards (求职卡) */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
            阅读理解训练 {showEnglishUI && '· Reading Comprehension: Job Matching'}
          </span>
          <h2 className="text-xl font-extrabold text-slate-800 mt-2">
            第一步：阅读三张“求职卡” {showEnglishUI && '(Step 1: Read the 3 Student Profiles)'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {APPLICANTS.map((person, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{person.avatar}</span>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base">{person.name}</h3>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    {person.role}
                  </span>
                </div>
              </div>
              <ul className="space-y-1.5 pt-1">
                {person.traitsCh.map((trait, tIdx) => (
                  <li key={tIdx} className="text-xs sm:text-sm text-slate-800">
                    • <span className="font-bold">{trait}</span>
                    {showEnglishUI && (
                      <span className="block text-[11px] text-slate-500 pl-3">
                        {person.traitsEn[tIdx]}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Recruitment Ads (招聘卡) */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800">
            第二步：阅读五则“招聘广告” {showEnglishUI && '(Step 2: Read the 5 Recruitment Postings)'}
          </h2>
          {showEnglishUI && (
            <p className="text-xs text-slate-500">
              Pay close attention to working hours, hourly/daily pay, and language requirements!
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {JOB_POSTINGS.map((job, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-indigo-100 bg-indigo-50/30 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{job.icon}</span>
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-lg">
                    {job.pay}
                  </span>
                </div>
                <h3 className="font-extrabold text-slate-800 text-base mt-2">{job.title}</h3>
                {showEnglishUI && <div className="text-xs font-semibold text-indigo-600">{job.titleEn}</div>}
              </div>

              <div className="space-y-1.5 text-xs border-t border-indigo-100 pt-2.5">
                <div className="flex items-center space-x-1.5 text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                  <span>{job.time}</span>
                </div>
                <div className="flex items-start space-x-1.5 text-slate-700">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">{job.reqCh}</div>
                    {showEnglishUI && <div className="text-slate-500">{job.reqEn}</div>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 3: Interactive Reading Comprehension Questions */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <h3 className="text-lg font-bold text-slate-800">
          第三步：阅读匹配与细节问答 {showEnglishUI && '(Step 3: Answer Reading Comprehension Questions)'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Q1: Anna */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="text-sm font-bold text-slate-800">
              1. 哪份兼职最适合“安娜”？
              {showEnglishUI && <span className="block text-xs font-normal text-slate-500">Which job best suits Anna?</span>}
            </div>
            <select
              value={matchAnswers.anna}
              onChange={(e) => setMatchAnswers({ ...matchAnswers, anna: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-medium"
            >
              <option value="">-- 请选择 Choose --</option>
              <option value="coffee">咖啡店服务员 (周末，会简单中文)</option>
              <option value="tutor">英文家教 (一周四次，母语英文)</option>
              <option value="cashier">超市收银员 (周六周日，会数钱)</option>
            </select>
            {checked && (
              <div className={`text-xs font-bold ${results.anna ? 'text-emerald-600' : 'text-rose-600'}`}>
                {results.anna
                  ? '✅ 正确！安娜周末有空且想练习中文。'
                  : '❌ 提示：安娜周末有空，会简单中文，最适合咖啡店服务员。'}
              </div>
            )}
          </div>

          {/* Q2: Mike */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="text-sm font-bold text-slate-800">
              2. “麦克”来自英国，想买华为手机，最适合哪份高薪工作？
              {showEnglishUI && <span className="block text-xs font-normal text-slate-500">Mike is from the UK and needs high pay for a phone. Best fit?</span>}
            </div>
            <select
              value={matchAnswers.mike}
              onChange={(e) => setMatchAnswers({ ...matchAnswers, mike: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-medium"
            >
              <option value="">-- 请选择 Choose --</option>
              <option value="cashier">超市收银员 (22元/小时)</option>
              <option value="tutor">英文家教 (100元/小时，母语是英文)</option>
              <option value="coffee">咖啡店服务员 (25元/小时)</option>
            </select>
            {checked && (
              <div className={`text-xs font-bold ${results.mike ? 'text-emerald-600' : 'text-rose-600'}`}>
                {results.mike
                  ? '✅ 正确！英文家教一小时100元，要求母语是英文。'
                  : '❌ 提示：麦克母语是英文且需要高工资买手机，英文家教最合适。'}
              </div>
            )}
          </div>

          {/* Q3: Xiaolin */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="text-sm font-bold text-slate-800">
              3. “小林”周六周日有空，想赚零花钱，以下哪份工作他可以申请？
              {showEnglishUI && <span className="block text-xs font-normal text-slate-500">Xiaolin is free Sat & Sun and wants pocket money. Which fits?</span>}
            </div>
            <select
              value={matchAnswers.xiaolin}
              onChange={(e) => setMatchAnswers({ ...matchAnswers, xiaolin: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-medium"
            >
              <option value="">-- 请选择 Choose --</option>
              <option value="restaurant">餐厅服务员 (每天晚上)</option>
              <option value="cashier">超市收银员 (周六周日 9:00-17:00)</option>
              <option value="tutor">英文家教 (一周四次)</option>
            </select>
            {checked && (
              <div className={`text-xs font-bold ${results.xiaolin ? 'text-emerald-600' : 'text-rose-600'}`}>
                {results.xiaolin
                  ? '✅ 正确！超市收银员时间刚好是周六周日。'
                  : '❌ 提示：小林只有周六周日有空，超市收银员时间完全符合。'}
              </div>
            )}
          </div>

          {/* Q4: NPC Calculation */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="text-sm font-bold text-slate-800">
              4. 阅读“真人NPC”招聘：如果做满20天，一共能挣多少钱？
              {showEnglishUI && <span className="block text-xs font-normal text-slate-500">In the Live-Action NPC ad, how much total pay for 20 days?</span>}
            </div>
            <select
              value={matchAnswers.npcPay}
              onChange={(e) => setMatchAnswers({ ...matchAnswers, npcPay: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-medium"
            >
              <option value="">-- 请选择 Choose --</option>
              <option value="2000">2000 元</option>
              <option value="4000">4000 元 (200元/天 × 20天)</option>
              <option value="6000">6000 元</option>
            </select>
            {checked && (
              <div className={`text-xs font-bold ${results.npcPay ? 'text-emerald-600' : 'text-rose-600'}`}>
                {results.npcPay
                  ? '✅ 正确！200元/天，20天一共4000元，还包三餐。'
                  : '❌ 提示：广告中写明“200元/天，20天一共4000元”。'}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={() => setChecked(true)}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm shadow transition"
        >
          检查阅读答案 {showEnglishUI && '(Check Reading Answers)'}
        </button>
      </div>
    </div>
  );
}

// ==========================================
// TAB 5: COMPREHENSIVE MOCK EXAM (12 QUESTIONS)
// ==========================================
function ExamTab({ showEnglishUI, showPinyin, onSaveScore }) {
  const [userAnswers, setUserAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(userAnswers).length;
  const totalQuestions = MOCK_EXAM_QUESTIONS.length;

  const correctCount = MOCK_EXAM_QUESTIONS.reduce(
    (sum, q) => (userAnswers[q.id] === q.answer ? sum + 1 : sum),
    0
  );

  const handleSubmitExam = () => {
    setSubmitted(true);
    onSaveScore(correctCount);
  };

  const handleResetExam = () => {
    setUserAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Exam Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>听力与阅读综合模拟测试 {showEnglishUI && '· Final Self-Assessment'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
            单元测试：打工与兼职 (共12题)
          </h2>
          {showEnglishUI && (
            <p className="text-xs text-slate-500 mt-1">
              Test your mastery of vocabulary traps (受到/收到, 适合/合适), sentence patterns, listening details, and reading inference.
            </p>
          )}
        </div>

        <div className="bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200 text-center">
          <div className="text-xs text-slate-500 font-bold">
            {submitted ? '最终成绩 Final Score' : '答题进度 Progress'}
          </div>
          <div className="text-2xl font-extrabold text-indigo-700 mt-0.5">
            {submitted ? `${correctCount} / ${totalQuestions}` : `${answeredCount} / ${totalQuestions}`}
          </div>
        </div>
      </div>

      {/* Score Feedback Banner */}
      {submitted && (
        <div
          className={`p-5 rounded-3xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            correctCount >= 10
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : correctCount >= 7
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="space-y-1">
            <div className="font-extrabold text-base sm:text-lg">
              {correctCount >= 10
                ? '🎉 太棒了！你已经准备好参加听力和阅读考试了！(Exam Ready!)'
                : correctCount >= 7
                ? '👍 不错！再复习一下错题解析就能拿高分！(Good job, review missed traps!)'
                : '💪 继续加油！建议回到“核心语法与陷阱”再复习一遍。(Keep practicing!)'}
            </div>
            {showEnglishUI && (
              <p className="text-xs opacity-90">
                Accuracy: {Math.round((correctCount / totalQuestions) * 100)}%. Review every explanation below to lock in the grammar rules.
              </p>
            )}
          </div>
          <button
            onClick={handleResetExam}
            className="px-4 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 hover:bg-slate-50 flex items-center space-x-1.5 flex-shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>重考一次 {showEnglishUI && '(Retake)'}</span>
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {MOCK_EXAM_QUESTIONS.map((q, index) => {
          const picked = userAnswers[q.id];
          return (
            <div key={q.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-md text-[11px] font-bold">
                  第 {index + 1} 题 · {q.category}
                </span>
                {submitted && (
                  <span
                    className={`text-xs font-extrabold ${
                      picked === q.answer ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {picked === q.answer ? '✅ 正确 Correct' : '❌ 错误 Incorrect'}
                  </span>
                )}
              </div>

              <div>
                <div className="font-bold text-slate-800 text-sm sm:text-base">{q.qCh}</div>
                {showEnglishUI && <div className="text-xs text-slate-500 mt-0.5">{q.qEn}</div>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRight = q.answer === oIdx;
                  let style = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-300';

                  if (submitted) {
                    if (isRight) style = 'bg-emerald-600 text-white border-emerald-600 font-bold';
                    else if (isPicked) style = 'bg-rose-600 text-white border-rose-600';
                  } else if (isPicked) {
                    style = 'bg-indigo-600 text-white border-indigo-600 font-bold';
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => !submitted && setUserAnswers({ ...userAnswers, [q.id]: oIdx })}
                      className={`p-3 text-left rounded-xl border text-xs sm:text-sm transition ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && showEnglishUI && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700">
                  <strong className="text-indigo-700">Explanation:</strong> {q.explainEn}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!submitted && (
        <div className="flex justify-center pt-2">
          <button
            onClick={handleSubmitExam}
            disabled={answeredCount === 0}
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-extrabold rounded-2xl text-sm sm:text-base shadow-lg transition"
          >
            提交模考试卷 {showEnglishUI && `(Submit Exam · ${answeredCount}/${totalQuestions} Answered)`}
          </button>
        </div>
      )}
    </div>
  );
}