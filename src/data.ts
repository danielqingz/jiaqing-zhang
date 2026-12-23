import archive from './archive.json'

export const links = {
  email: 'danielqing99@gmail.com',
  github: 'https://github.com/danielqingz',
  linkedin: 'https://www.linkedin.com/in/jiaqing-zhang-danielqing/',
  scholar: 'https://scholar.google.com/citations?user=Tbiwu-4AAAAJ&hl=en',
  resume: './Jiaqing-Zhang-Resume.pdf',
  company: 'https://github.com/danielqingz/OpenCompany',
  melon: 'https://papers.miccai.org/miccai-2025/0554-Paper5426.html',
  mango: 'https://arxiv.org/abs/2412.17832',
  pokemon: 'https://github.com/danielqingz/pokemongpt-mcp',
  medme: 'https://medmenow.com/',
  pokemonMcp: 'https://pokemongpt-455505.uc.r.appspot.com/mcp',
}
export const papers = [
  {
    title:
      'MELON: Multimodal Mixture-of-Experts with Spectral-Temporal Fusion for Long-Term Mobility Estimation in Critical Care',
    year: '2025',
    venue: 'MICCAI',
    url: links.melon,
    authors:
      'Jiaqing Zhang, Miguel Contreras, Jessica Sena, Andrea Davidson, Yuanfang Ren, Ziyuan Guan, Tezcan Ozrazgat-Baslanti, Tyler J. Loftus, Subhash Nerella, Azra Bihorac, Parisa Rashidi',
  },
  {
    title:
      'A large language model for delirium prediction in the intensive care unit using structured electronic health records',
    year: '2025',
    venue: 'Scientific Reports',
    url: 'https://doi.org/10.1038/s41598-025-22634-7',
    authors:
      'Miguel Contreras, Sumit Kapoor, Jiaqing Zhang, Andrea Davidson, Yuanfang Ren, Ziyuan Guan, Tezcan Ozrazgat-Baslanti, Jessica Sena, Subhash Nerella, Azra Bihorac, Parisa Rashidi',
  },
  {
    title: 'MANGO: Multimodal Acuity traNsformer for intelliGent ICU Outcomes',
    year: '2024',
    venue: 'arXiv',
    url: links.mango,
    authors:
      'Jiaqing Zhang, Miguel Contreras, Sabyasachi Bandyopadhyay, Andrea Davidson, Jessica Sena, Yuanfang Ren, Ziyuan Guan, Tezcan Ozrazgat-Baslanti, Tyler J. Loftus, Subhash Nerella, Azra Bihorac, Parisa Rashidi',
  },
  ...archive,
].sort((a, b) => Number(b.year) - Number(a.year))

export const jobs = [
  [
    '2022 — Present',
    'University of Florida · Intelligent Critical Care Center',
    'Graduate Research Assistant',
    'I build multimodal pipelines for ICU monitoring and train models that combine clinical records, video and wearable sensors. My work spans data collection, distributed training and evaluation.',
    '佛罗里达大学 · 智能重症监护中心',
    '研究助理',
    '搭建重症监护数据管线，融合病历、视频和可穿戴传感器数据，负责从数据采集到分布式训练和模型评估的工作。',
  ],
  [
    '2022',
    'University of Florida · Biomedical Engineering',
    'OPS Research Assistant',
    'Built a real-time surgical instrument detector for intraoperative X-rays using YOLO.',
    '佛罗里达大学 · 生物医学工程系',
    '研究助理',
    '用 YOLO 识别术中 X 光影像中的手术器械，搭建实时检测原型。',
  ],
  [
    '2021 — 2022',
    'University of Florida · College of Engineering',
    'Research Assistant',
    'Mapped flood extent from satellite imagery using terrain-aware models and image transformers.',
    '佛罗里达大学 · 工程学院',
    '研究助理',
    '结合地形数据与卫星图像，使用图像 Transformer 识别洪水淹没范围。',
  ],
  [
    '2020 — 2021',
    'Tencent AI Lab',
    'NLP Engineer Intern',
    'Trained Transformer translation models for TranSmart and built a web platform for evaluating translation quality across teams.',
    '腾讯 AI Lab',
    '自然语言处理工程实习生',
    '为腾讯交互翻译训练 Transformer 翻译模型，开发跨团队使用的机器翻译评估平台。',
  ],
  [
    '2019',
    'IBM',
    'Information Systems Engineering Intern',
    'Built and tested automated service desk workflows with UiPath.',
    'IBM',
    '信息系统工程实习生',
    '使用 UiPath 开发和测试服务台自动化流程。',
  ],
]

export function work(zh: boolean) {
  return [
    {
      id: 'medme',
      name: zh ? 'MedMe 医我' : 'MedMe',
      kind: 2,
      meta: zh ? '联合创始人 · 开源' : 'Co-founder · Open source',
      url: links.medme,
      summary: zh
        ? '本地优先的个人病历保险箱，把分散在各家医院的记录整理成一条时间线。'
        : 'A local-first vault that turns medical records scattered across hospitals into one timeline.',
      text: zh
        ? '在几家医院看过病的人，化验单、影像和出院小结往往散落各处。MedMe 可以拍照或导入 PDF，识别日期、医院和检查项目，把记录排到时间线上，并画出各项指标的变化趋势。数据默认只存在本机，原件不会被改动，给医生看时通过二维码端到端加密分享。我是联合创始人，负责人工智能技术研发与科研创新。MedMe 是病历整理工具，不提供医疗诊断或建议。'
        : 'People who see doctors at several hospitals end up with lab reports, scans and discharge notes in different places. MedMe reads photos and PDFs, identifies dates, hospitals and tests, then arranges them on a timeline with a trend for each indicator. Records stay on the device by default, originals are never modified, and sharing with a doctor is end-to-end encrypted through a QR code. I co-founded MedMe and lead its AI research and development. It organises records and does not give medical advice.',
    },
    {
      id: 'mango',
      name: 'MANGO',
      kind: 1,
      meta: zh ? '多模态学习' : 'Multimodal AI',
      url: links.mango,
      summary: zh
        ? '融合病历、面部表情、活动与环境数据，预测 ICU 患者的病情变化。'
        : 'Predicting changes in ICU patient acuity from clinical records, facial cues, motion and room sensors.',
      text: zh
        ? '临床数据常有缺失。我们用带掩码的注意力机制融合四种数据，让模型在部分传感器缺失时仍能使用其余信息。下方可切换输入，查看哪些数据参与融合。'
        : 'A camera may be unavailable, or a patient may not be wearing a sensor. We used masked attention to combine the available signals. Toggle the inputs below to see which sources reach the fusion layer.',
    },
    {
      id: 'company',
      name: 'OpenCompany',
      kind: 2,
      meta: zh ? '开源项目' : 'Open source',
      url: links.company,
      summary: zh
        ? '在自己的电脑上组建 AI 团队，由你设定预算、审批关键决定和验收成果。'
        : 'A local workspace where AI agents divide up tasks, review each other’s work and ask you for decisions.',
      text: zh
        ? '我想让不同模型像同事一样交接工作。用户给出目标和预算，确认分工，团队就可以开始执行。遇到重要决定时，用户能查看方案、批准或退回修改。'
        : 'I built OpenCompany to stop copying answers between AI tools. You choose the models, set a goal and budget, then review the proposed roles. The team hands work between agents and brings decisions back to you for approval or revision.',
    },
    {
      id: 'pokemon',
      name: 'PokémonGPT',
      kind: 2,
      meta: 'MCP · Python',
      url: links.pokemon,
      summary: zh
        ? '通过 MCP 为 AI 助手提供宝可梦卡牌资料和市场价格。'
        : 'Pokémon card details and market prices for AI assistants, served over MCP.',
      text: zh
        ? 'PokémonGPT 最初是 GPT Store 里的自定义 GPT，评分 4.3，累计 5,000 多次对话。新版是一个开放的 MCP 服务器，Claude、ChatGPT、Cursor 等客户端都能接入，查询约 21,000 张英文卡牌和 80,000 条 TCGplayer 报价，不用再让模型猜价格。'
        : 'PokémonGPT began as a custom GPT, rated 4.3 across more than 5,000 conversations in the GPT Store. The new version is an open MCP server. Claude, ChatGPT, Cursor and other clients can connect to it and look up about 21,000 English cards and 80,000 TCGplayer listings, so prices are retrieved and not guessed.',
    },
    {
      id: 'melon',
      name: 'MELON',
      kind: 1,
      meta: 'MICCAI 2025 · Spotlight',
      url: links.melon,
      summary: zh
        ? '用可穿戴设备的运动信号，评估 ICU 患者 12 小时内的活动水平。'
        : 'Estimating 12-hour mobility in intensive care from wrist accelerometer signals.',
      text: zh
        ? '同一段腕部活动数据可以用两种方式表示。频谱图呈现重复的运动模式，时间序列保留变化的先后顺序。我们结合视觉编码器与混合专家模型，在 9 个 ICU 的 126 名患者数据上进行了评估。'
        : 'We represented the same wrist signal two ways. Spectrograms capture recurring movement patterns, while sequences preserve their timing. We combined a visual encoder and a mixture of experts, then evaluated the model on 126 patients across nine ICUs.',
    },
    {
      id: 'clocks',
      name: 'FaIRClocks',
      kind: 1,
      meta: 'Scientific Reports',
      url: archive.find((x) => x.url.includes('68481'))!.url,
      summary: zh
        ? '分析画钟测试中的教育背景与种族偏差。'
        : 'Studying how education and race affect automated scoring of clock drawings.',
      text: zh
        ? '我们研究如何从手绘时钟中提取可解释的特征，并比较不同人群的认知评估结果。'
        : 'Our study used a variational autoencoder to represent hand-drawn clocks. We examined how interpretable drawing features related to cognitive scores and compared results across demographic groups.',
    },
    {
      id: 'circle',
      name: zh ? 'UU圈' : 'UUCircle',
      kind: 2,
      meta: 'React · Django',
      url: '',
      summary: zh
        ? '帮助留学生组织线下活动、认识新朋友的社区小程序，已有 5,000 多名真实留学生用户。'
        : 'A community app where more than 5,000 international students host meetups and find people with shared interests.',
      text: zh
        ? 'UU圈的口号是“总有 UU 在身边”。平台已有 5,000 多名真实留学生用户，遍布北美和英国。我负责产品和开发团队的协作，围绕发布活动、邀请同学和报名设计服务，技术栈包括 React、Django 和 MySQL。'
        : 'UUCircle has more than 5,000 real international student users across North America and the UK. I led the product and engineering team behind the platform. We built event discovery, invitations and sign-ups with React, Django and MySQL.',
    },
  ]
}
export type Project = ReturnType<typeof work>[number]
