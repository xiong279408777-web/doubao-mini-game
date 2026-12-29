const QUESTIONS = [
  {
    "id": 1,
    "question": "一年来两次体检之家，每次都有",
    "answer": "新大病",
    "qAudio": "audio/q01.wav",
    "aAudio": "audio/a01.wav",
    "options": [
      "新大病",
      "新大病历",
      "新大病假",
      "新大病房"
    ]
  },
  {
    "id": 2,
    "question": "请问您选哪个亲，我能包天吗亲，可以",
    "answer": "包天1,500",
    "qAudio": "audio/q02.wav",
    "aAudio": "audio/a02.wav",
    "options": [
      "包天1,500",
      "包天1,300",
      "包天1,700",
      "包天1,900"
    ]
  },
  {
    "id": 3,
    "question": "多大了，25了，哪毕业的",
    "answer": "月华职业技术培训学校",
    "qAudio": "audio/q03.wav",
    "aAudio": "audio/a03.wav",
    "options": [
      "月华职业技术培训学校",
      "月华职业技术学院",
      "月华职业技能学校",
      "月华职业技术学校"
    ]
  },
  {
    "id": 4,
    "question": "什么专业",
    "answer": "挖掘机挖专业",
    "qAudio": "audio/q04.wav",
    "aAudio": "audio/a04.wav",
    "options": [
      "挖掘机挖专业",
      "挖掘机驾驶专业",
      "挖掘机维修专业",
      "挖掘机操作专业"
    ]
  },
  {
    "id": 5,
    "question": "菜的话您是想吃脆脆的花椰菜，甜甜的奶白菜",
    "answer": "还是我这颗人见人爱的天菜呢",
    "qAudio": "audio/q05.wav",
    "aAudio": "audio/a05.wav",
    "options": [
      "还是我这颗人见人爱的天菜呢",
      "还是我这颗人见人爱的甜菜呢",
      "还是我这颗人见人爱的青菜呢",
      "还是我这颗人见人爱的白菜呢"
    ]
  },
  {
    "id": 6,
    "question": "这个鱼这个鱼这鱼这鱼都不错，但是那个鱼不太行，那鱼为什么不行",
    "answer": "因为那鱼完了",
    "qAudio": "audio/q06.wav",
    "aAudio": "audio/a06.wav",
    "options": [
      "因为那鱼完了",
      "因为那鱼太老了",
      "因为那鱼不新鲜了",
      "因为那鱼卖完了"
    ]
  },
  {
    "id": 7,
    "question": "回锅肉也值得被喜欢吗",
    "answer": "值得回锅肉yyds",
    "qAudio": "audio/q07.wav",
    "aAudio": "audio/a07.wav",
    "options": [
      "值得回锅肉yyds",
      "值得回锅肉YYDS",
      "值得回锅肉永远滴神",
      "值得回锅肉真香"
    ]
  },
  {
    "id": 8,
    "question": "我们这里有路人粉真爱粉亲妈粉，女友粉路转黑粉转黑CP粉唯粉，还有私生粉，啥不对",
    "answer": "私生饭不配做粉丝",
    "qAudio": "audio/q08.wav",
    "aAudio": "audio/a08.wav",
    "options": [
      "私生饭不配做粉丝",
      "私生饭也算是粉丝",
      "私生饭才是真爱粉",
      "私生饭应该叫私密粉"
    ]
  },
  {
    "id": 9,
    "question": "怎么这么上菜啊",
    "answer": "因为我要和粉丝保持距离",
    "qAudio": "audio/q09.wav",
    "aAudio": "audio/a09.wav",
    "options": [
      "因为我要和粉丝保持距离",
      "因为我要和粉丝拉近距离",
      "因为我要和粉丝保持联系",
      "因为我要和粉丝保持关系"
    ]
  },
  {
    "id": 10,
    "question": "有必要这么喘吗，有必要",
    "answer": "如果不这么喘的话，会被队友说我划水",
    "qAudio": "audio/q10.wav",
    "aAudio": "audio/a10.wav",
    "options": [
      "如果不这么喘的话，会被队友说我划水",
      "如果不这么喘的话，会被队友说我偷懒",
      "如果不这么喘的话，会被队友说我掉队",
      "如果不这么喘的话，会被队友说我摸鱼"
    ]
  },
  {
    "id": 11,
    "question": "进了稽查队的办公室你才知道怕",
    "answer": "我在走廊就尿了",
    "qAudio": "audio/q11.wav",
    "aAudio": "audio/a11.wav",
    "options": [
      "我在走廊就尿了",
      "我在办公室就尿了",
      "我在门口就尿了",
      "我在楼梯间就尿了"
    ]
  },
  {
    "id": 12,
    "question": "隔壁族群正在招人呢，哪个族啊",
    "answer": "打工族",
    "qAudio": "audio/q12.wav",
    "aAudio": "audio/a12.wav",
    "options": [
      "打工族",
      "打工人",
      "打工仔",
      "打工队"
    ]
  },
  {
    "id": 13,
    "question": "你们可以叫我好人，也可以叫我的首字母简称",
    "answer": "HR",
    "qAudio": "audio/q13.wav",
    "aAudio": "audio/a13.wav",
    "options": [
      "HR",
      "CEO",
      "PR",
      "AI"
    ]
  },
  {
    "id": 14,
    "question": "每个月5斤蚬子一斤虾，五险一虾",
    "answer": "五险一金呢就",
    "qAudio": "audio/q14.wav",
    "aAudio": "audio/a14.wav",
    "options": [
      "五险一金呢就",
      "五险一金呢嘛",
      "五险一金呢是",
      "五险一金呢吧"
    ]
  },
  {
    "id": 15,
    "question": "是那个表演学院毕业的蒋龙吗，是荣获过三好学生的那个蒋龙吗",
    "answer": "是那个不爱洗脚的蒋龙",
    "qAudio": "audio/q15.wav",
    "aAudio": "audio/a15.wav",
    "options": [
      "是那个不爱洗脚的蒋龙",
      "是那个不爱洗澡的蒋龙",
      "是那个不爱洗头的蒋龙",
      "是那个不爱穿鞋的蒋龙"
    ]
  },
  {
    "id": 16,
    "question": "没有小角色，只有小演员，只要用心来",
    "answer": "处处是舞台",
    "qAudio": "audio/q16.wav",
    "aAudio": "audio/a16.wav",
    "options": [
      "处处是舞台",
      "处处是戏台",
      "处处是讲台",
      "处处是看台"
    ]
  }
];
const ROLES = [
  {
    "name": "油腻大叔",
    "tag": "自以为是的油腻感",
    "file": "role1"
  },
  {
    "name": "霸道老板",
    "tag": "高高在上爱摆架子",
    "file": "role2"
  },
  {
    "name": "抠门房东",
    "tag": "精明小气斤斤计较",
    "file": "role3"
  },
  {
    "name": "强势女上司",
    "tag": "雷厉风行气场强大",
    "file": "role4"
  },
  {
    "name": "毒舌前任",
    "tag": "嘴硬心软爱吐槽",
    "file": "role5"
  }
];
