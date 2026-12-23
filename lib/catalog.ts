import type { Tool } from './types'

// KKB.ai editorial picks. Third-party names and icons identify their respective owners.
// Tool pages link to the publishers. No inferred dates, traffic or popularity metrics.
export const catalog: Tool[] = [
  {
    slug: 'claude',
    name: 'Claude',
    url: 'https://claude.com/',
    category: 'writing',
    pricing: 'freemium',
    tags: ['Documents', 'Editing', 'Assistant'],
    copy: {
      en: {
        tagline: 'Turn long documents into structured drafts and compare revisions.',
        description:
          'Give Claude a brief and two drafts. Ask it to flag changes in meaning, then revise one section at a time. Artifacts keep a working version beside the conversation. Check each quoted passage against the original before publication.',
      },
      zh: {
        tagline: '对照长文的不同版本，找出观点变化，再逐段修改草稿。',
        description:
          '把任务说明和两版文档一起交给 Claude，请它先标出结论有变化的段落，再用 Artifacts 在对话旁修改正文。适合审阅报告和长文，定稿前需逐一核对原文引语。',
      },
      ja: {
        tagline: '長い文書の版を比較し、論点の変化を見ながら段落ごとに推敲。',
        description:
          '要件と二つの原稿を渡し、結論の変わった箇所を抽出します。Artifacts では会話の横に原稿を置いて修正できます。公開前に引用箇所を原文と照合しましょう。',
      },
    },
    featured: true,
    logo: '/brands/claude.png',
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    url: 'https://chatgpt.com/',
    category: 'writing',
    pricing: 'freemium',
    tags: ['Writing', 'Brainstorming', 'Chat'],
    copy: {
      en: {
        tagline: 'Brainstorm, write and revise with files and images in one chat.',
        description:
          'Start with rough notes or a screenshot. Ask for three angles for a launch post, pick one and refine it for a particular audience. For factual claims, ask for web sources and check that the linked pages support the wording.',
      },
      zh: {
        tagline: '把笔记和截图放进同一段对话，从选题构思一路改到成稿。',
        description:
          '上传产品截图和功能笔记，让 ChatGPT 先提出三个发布文案角度。选定目标读者后，再调整标题与示例。涉及具体数据时可让它搜索网页，并打开来源检查表述是否准确。',
      },
      ja: {
        tagline: 'メモや画像をもとに、企画の切り口から原稿の仕上げまで相談。',
        description:
          '製品の画面と機能メモを渡し、告知文の切り口を三つ提案してもらいます。読者を絞って見出しと例を調整し、数字が出てきたらウェブ検索で出典を確かめます。',
      },
    },
    featured: true,
    logo: '/brands/chatgpt.png',
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    url: 'https://www.perplexity.ai/',
    category: 'research',
    pricing: 'freemium',
    tags: ['Search', 'Citations', 'Research'],
    copy: {
      en: {
        tagline: 'Search the web and trace claims back to their cited sources.',
        description:
          'Ask a narrow question with a date range, then follow up to compare two options. Open the numbered references to separate original announcements from commentary. A citation can point to a relevant page without supporting every claim in the answer.',
      },
      zh: {
        tagline: '用连续追问缩小搜索范围，沿着引用回到原始网页查证。',
        description:
          '先写清问题和时间范围，再追问两个方案的差异。打开回答中的编号链接，区分官方公告和二手解读。引用页与话题相关，也可能只支持段落中的部分结论。',
      },
      ja: {
        tagline: '質問を重ねて検索範囲を絞り、引用元のページで主張を検証。',
        description:
          '対象期間を添えて質問し、候補の違いを続けて聞けます。番号付きの出典から公式発表と解説を区別し、各主張が実際に裏付けられているか確認します。',
      },
    },
    featured: true,
    logo: '/brands/perplexity.ico',
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    url: 'https://gemini.google.com/',
    category: 'research',
    pricing: 'freemium',
    tags: ['Research', 'Multimodal', 'Google'],
    copy: {
      en: {
        tagline: 'Compare text, images and files with Google’s multimodal assistant.',
        description:
          'Attach a chart and its accompanying report, then ask Gemini where the narrative and the numbers disagree. Request a table with page references so you can check each discrepancy. Small labels on dense charts can be misread.',
      },
      zh: {
        tagline: '让 Google 的多模态助手交叉检查文档、图片与数据。',
        description:
          '同时提供一张图表和对应的分析报告，请 Gemini 找出文字结论与数据不一致的地方，并按页码列成表格。密集图表上的小字可能识别有误，需要回看原图。',
      },
      ja: {
        tagline: 'Google のマルチモーダル AI で資料の文章と図表を突き合わせ。',
        description:
          'グラフと報告書を添付して、数値と説明が食い違う箇所をページ番号付きで整理します。細かい目盛りや凡例は誤読しやすいため、元の図でも確認してください。',
      },
    },
    featured: true,
    logo: '/brands/gemini.png',
  },
  {
    slug: 'midjourney',
    name: 'Midjourney',
    url: 'https://www.midjourney.com/',
    category: 'image',
    pricing: 'paid',
    tags: ['Art', 'Illustration', 'Style'],
    copy: {
      en: {
        tagline: 'Explore visual directions with style references and image variations.',
        description:
          'Describe a subject, add a style reference and generate several compositions. Vary the strongest result while keeping the same visual direction. This works well for concept art and mood boards. Set precise lettering in a design editor afterwards.',
      },
      zh: {
        tagline: '用风格参考图和多轮变体，探索概念插画的构图与质感。',
        description:
          '写清画面主体，加入风格参考图后生成多组构图。选一张继续做变体，适合为项目建立情绪板或确定插画方向。需要精确还原的文字与标识，建议留到排版软件中添加。',
      },
      ja: {
        tagline: 'スタイル参照とバリエーションを使って、構図や質感を比較。',
        description:
          '被写体を文章で指定し、見本の画像を加えて複数の構図を試します。気に入った一枚から派生案を作れるため、ムードボード作りに便利です。文字組みは後から整えましょう。',
      },
    },
    featured: true,
    logo: '/brands/midjourney.png',
  },
  {
    slug: 'cursor',
    name: 'Cursor',
    url: 'https://cursor.com/',
    category: 'code',
    pricing: 'freemium',
    tags: ['IDE', 'Coding agent', 'Refactoring'],
    copy: {
      en: {
        tagline: 'Navigate a codebase and make coordinated edits across files.',
        description:
          'Ask the agent to trace a user action from the interface to its data source. Review the proposed changes across files, run the relevant tests and inspect the diff before committing. A passing build alone can miss changes in behavior.',
      },
      zh: {
        tagline: '从界面追踪代码调用路径，借助编程助手协同修改多个文件。',
        description:
          '让 Cursor 顺着一个用户操作找出涉及的组件、接口与数据层，再提出跨文件修改方案。逐项查看改动，运行相关测试，并在提交前手动走一遍受影响的交互。',
      },
      ja: {
        tagline: '画面から処理の流れをたどり、関連する複数ファイルをまとめて修正。',
        description:
          '一つの操作を起点に、画面からデータ取得までの処理を調べます。エージェントの修正案は差分で確認し、テストに加えて実際の操作も試してから反映します。',
      },
    },
    featured: true,
    logo: '/brands/cursor.png',
  },
  {
    slug: 'notion-ai',
    name: 'Notion AI',
    url: 'https://www.notion.com/product/ai',
    category: 'productivity',
    pricing: 'paid',
    tags: ['Workspace', 'Search', 'Meetings'],
    copy: {
      en: {
        tagline: 'Find decisions across team pages and turn notes into action items.',
        description:
          'Use a project page as the starting point for a weekly update. Pull decisions from meeting notes, link the source pages and list owners for open work. Results depend on which pages and connected sources the workspace can access.',
      },
      zh: {
        tagline: '从团队文档和会议记录里找出已定事项，整理成行动清单。',
        description:
          '以项目页为起点，让 Notion AI 从会议记录里汇总本周决策，附上原始页面并列出待办负责人。结果受页面权限和已连接信息源限制，未确认的分工仍需团队核对。',
      },
      ja: {
        tagline: 'チームの資料と会議メモから決定事項を探し、担当別のタスクに整理。',
        description:
          'プロジェクトページから週報を作る際、会議の結論と出典ページ、未完了の作業をまとめられます。参照できる範囲は接続先と閲覧権限によって変わります。',
      },
    },
    featured: true,
    logo: '/brands/notion-ai.png',
  },
  {
    slug: 'runway',
    name: 'Runway',
    url: 'https://runway.com/',
    category: 'video',
    pricing: 'freemium',
    tags: ['Film', 'Motion', 'Video generation'],
    copy: {
      en: {
        tagline: 'Animate still frames and prototype camera moves for video projects.',
        description:
          'Use a storyboard frame as the visual anchor, then describe how the subject and camera should move. Compare short takes before extending a sequence. Check small details and continuity when cutting between generated shots.',
      },
      zh: {
        tagline: '让分镜静帧动起来，先用短片段试拍主体动作与镜头运动。',
        description:
          '以一张分镜图固定画面风格，分别描述人物动作和镜头移动。先比较多个短镜头的节奏，再决定是否延长片段。剪在一起时留意道具位置和人物细节能否衔接。',
      },
      ja: {
        tagline: '絵コンテの静止画から、被写体の動きとカメラワークを短い動画で試作。',
        description:
          '基準となる一枚に、人物の動作とカメラの移動を文章で加えます。短いテイクでテンポを比較し、カットをつなぐ際は小物の位置や人物の連続性を確認します。',
      },
    },
    featured: true,
    logo: '/brands/runway.png',
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    url: 'https://elevenlabs.io/',
    category: 'audio',
    pricing: 'freemium',
    tags: ['Voiceover', 'Speech', 'Dubbing'],
    copy: {
      en: {
        tagline: 'Create multilingual voiceovers from a script and adjust delivery.',
        description:
          'Audition a few voices on the same paragraph before narrating a tutorial. Punctuation and shorter sentences can improve timing. Listen for unfamiliar names and abbreviations, and get permission before using another person’s voice.',
      },
      zh: {
        tagline: '把脚本变成多语种旁白，试听不同音色，微调语气与停顿。',
        description:
          '先拿教程中的同一段话试听几种声音，再用标点和短句控制停顿。合成后重点听人名、缩写和外语词的读音。若要使用他人的声音，需事先取得授权。',
      },
      ja: {
        tagline: '台本から多言語のナレーションを作り、声色や間の取り方を調整。',
        description:
          '教材の一段落で複数の声を試し、句読点や文の長さでテンポを整えます。固有名詞と略語の発音を聞き直し、他人の声を使う際は本人の許可を得ましょう。',
      },
    },
    logo: '/brands/elevenlabs.png',
  },
  {
    slug: 'figma',
    name: 'Figma AI',
    url: 'https://www.figma.com/ai/',
    category: 'design',
    pricing: 'freemium',
    tags: ['UI', 'Prototyping', 'Design systems'],
    copy: {
      en: {
        tagline: 'Explore interface ideas and turn prompts into working prototypes.',
        description:
          'Describe an interaction such as filtering a product list and use Figma Make to prototype it. Share the flow with teammates before refining components. Test empty results, small screens and keyboard navigation separately.',
      },
      zh: {
        tagline: '把界面交互描述变成可操作的原型，方便团队讨论细节。',
        description:
          '在 Figma Make 中描述商品列表的筛选逻辑，先做出能操作的流程，邀请团队体验后再细化组件。评审时额外检查空结果、小屏布局和键盘操作。',
      },
      ja: {
        tagline: '画面のアイデアを操作できるプロトタイプにして、チームで検討。',
        description:
          'Figma Make に商品一覧の絞り込み手順を伝え、試作品を共有します。部品の仕上げに入る前に、検索結果が空の場合や小画面、キーボード操作も試せます。',
      },
    },
    logo: '/brands/figma.png',
  },
  {
    slug: 'deepseek',
    name: 'DeepSeek',
    url: 'https://www.deepseek.com/',
    category: 'writing',
    pricing: 'free',
    tags: ['Reasoning', 'Chat', 'Chinese'],
    copy: {
      en: {
        tagline: 'Break down a difficult question and test competing explanations.',
        description:
          'In the public chat, provide a problem and your assumptions. Request two possible explanations and a counterexample for each, then use the strongest argument to structure a draft. Verify calculations independently. API use is billed separately.',
      },
      zh: {
        tagline: '拆解复杂问题，对照不同解法，从反例中检验写作思路。',
        description:
          '在网页版写明问题和前提，让模型列出两种解释以及各自的反例。选出证据更充分的一种作为文章主线，涉及计算的部分另行复算。开发者接口单独计费。',
      },
      ja: {
        tagline: '難しい問いを分解し、複数の説明と反例を比べて文章の論点を整理。',
        description:
          'ウェブ版で前提条件を示し、二つの仮説と反例を挙げてもらいます。根拠の強い仮説から原稿を組み立て、数値は自分で再計算します。API の利用は別料金です。',
      },
    },
    logo: '/brands/deepseek.ico',
  },
  {
    slug: 'suno',
    name: 'Suno',
    url: 'https://suno.com/',
    category: 'audio',
    pricing: 'freemium',
    tags: ['Music', 'Lyrics', 'Songs'],
    copy: {
      en: {
        tagline: 'Sketch songs from lyrics, a musical style or a simple idea.',
        description:
          'Describe the genre, instrumentation and mood for a demo, then compare melodies using the same lyrics. Listen for awkward stresses and section changes. Check the rights attached to the plan used to generate the track before commercial release.',
      },
      zh: {
        tagline: '输入歌词、曲风和乐器偏好，生成带人声或伴奏的歌曲小样。',
        description:
          '固定一段歌词，分别尝试不同的速度、配器和情绪。比较副歌旋律时，留意歌词重音与段落过渡。计划商用前，核对生成时所用套餐的授权范围。',
      },
      ja: {
        tagline: '歌詞や曲調、楽器の指定から歌入りのデモ曲や伴奏を作成。',
        description:
          '同じ歌詞にテンポや編成の違う曲を付け、サビの印象を聴き比べます。言葉のアクセントや節の切り替わりに注意し、商用利用前に生成時の契約条件を確認します。',
      },
    },
    logo: '/brands/suno.png',
  },
  {
    slug: 'kling',
    name: 'Kling AI',
    url: 'https://kling.ai/app/',
    category: 'video',
    pricing: 'freemium',
    tags: ['Image to video', 'Animation', '可灵'],
    copy: {
      en: {
        tagline: 'Direct motion in short videos from text or a reference image.',
        description:
          'Start with a product photo and request one slow camera move. Add motion to the subject only after the framing looks right. Inspect labels and edges frame by frame, especially when the subject rotates.',
      },
      zh: {
        tagline: '用文字或参考图生成短片，分别控制画面主体与镜头动作。',
        description:
          '在可灵中导入产品照片，先让镜头缓慢推进，确认构图后再加入主体运动。商品发生旋转时，重点逐帧检查标签文字、边缘和背面细节。',
      },
      ja: {
        tagline: '文章や参考画像から短い動画を作り、被写体とカメラの動きを指定。',
        description:
          '商品写真を使って、まずカメラがゆっくり近づく映像を試します。構図が決まったら被写体にも動きを付け、回転時のラベルや輪郭の崩れを確認します。',
      },
    },
    logo: '/brands/kling.png',
  },
  {
    slug: 'gamma',
    name: 'Gamma',
    url: 'https://gamma.app/',
    category: 'productivity',
    pricing: 'freemium',
    tags: ['Slides', 'Presentations', 'Documents'],
    copy: {
      en: {
        tagline: 'Build a presentation from an outline and rearrange it card by card.',
        description:
          'Paste a talk outline and assign one takeaway to each card. Reorder sections, change the visual theme and share a web version. When exporting to slides, check line breaks and font substitutions on the presentation computer.',
      },
      zh: {
        tagline: '用大纲生成演示文稿，按卡片调整叙事顺序与视觉主题。',
        description:
          '把演讲提纲贴进 Gamma，给每张卡片留一个核心观点，再调整章节顺序与主题。可直接分享网页版本。若要导出幻灯片，在演示电脑上检查字体与换行。',
      },
      ja: {
        tagline: 'アウトラインから資料を作り、カード単位で構成とテーマを調整。',
        description:
          '発表メモを貼り付け、各カードに要点を一つずつ置きます。順番と配色を整えたらウェブで共有できます。スライドに書き出す際は発表端末で改行やフォントを確認します。',
      },
    },
    logo: '/brands/gamma.svg',
  },
  {
    slug: 'recraft',
    name: 'Recraft',
    url: 'https://www.recraft.ai/',
    category: 'image',
    pricing: 'freemium',
    tags: ['Vector', 'Icon', 'Illustration'],
    copy: {
      en: {
        tagline: 'Generate vector illustrations and icon sets in a consistent style.',
        description:
          'Describe a motif and set a shared visual style for a family of icons. Export vectors to refine paths and stroke widths in your design tool. Check the plan’s usage rights before using the artwork in a client project.',
      },
      zh: {
        tagline: '按统一风格生成一组矢量插画或图标，导出后继续修改。',
        description:
          '先确定一套图标的主题、配色与视觉风格，再分批生成不同对象。导出矢量文件后可在设计工具中修整路径和线宽。客户项目需提前确认套餐的商用权限。',
      },
      ja: {
        tagline: '統一した作風でアイコンやイラストを生成し、ベクター形式で編集。',
        description:
          'モチーフと配色を決め、同じスタイルで複数の図案を作ります。ベクターで書き出し、デザインツールで線幅やパスを調整します。納品前に商用利用の条件を確認します。',
      },
    },
    logo: '/brands/recraft.png',
  },
  {
    slug: 'github-copilot',
    name: 'GitHub Copilot',
    url: 'https://github.com/features/copilot',
    category: 'code',
    pricing: 'freemium',
    tags: ['GitHub', 'Code review', 'IDE'],
    copy: {
      en: {
        tagline: 'Get code suggestions in your editor and review changes on GitHub.',
        description:
          'Use the surrounding code to suggest an implementation, then ask Copilot to review the pull request for overlooked cases. Verify proposed fixes with tests that cover the expected behavior and repository conventions.',
      },
      zh: {
        tagline: '在编辑器内补全代码，在 GitHub 上检查合并请求的改动。',
        description:
          '先按当前文件上下文补全实现，再让 Copilot 审阅合并请求，指出可能漏掉的分支。采纳修改前，结合仓库规范和覆盖预期行为的测试进行核对。',
      },
      ja: {
        tagline: 'エディタでコードを補完し、GitHub 上で変更の見落としを点検。',
        description:
          '周辺のコードをもとに実装案を出し、プルリクエストのレビューで抜けた条件を探します。修正を取り込む前に、プロジェクトの規約とテストに照らして確認します。',
      },
    },
    logo: '/brands/github-copilot.png',
  },
  {
    slug: 'elicit',
    name: 'Elicit',
    url: 'https://elicit.com/',
    category: 'research',
    pricing: 'freemium',
    tags: ['Papers', 'Review', 'Evidence'],
    copy: {
      en: {
        tagline: 'Find studies and extract comparable evidence into a review table.',
        description:
          'Start with a research question and screen the papers it surfaces. Add columns for population, methods and outcomes so differences become visible. Check extracted values against the methods and results sections before combining them.',
      },
      zh: {
        tagline: '搜索相关论文，提取研究对象、方法和结果，整理成对照表。',
        description:
          '先用研究问题检索文献，再按纳入条件筛选。给每篇论文添加样本、方法和结果列，识别研究之间的差异。合并数据之前，回到原文检查数值和统计口径。',
      },
      ja: {
        tagline: '関連論文を探し、対象や手法、結果をそろえた比較表を作成。',
        description:
          '研究課題から候補を集め、採用条件で絞ります。対象集団や方法、結果ごとに列を設けると違いが見えます。集計する前に数値と定義を原論文で照合します。',
      },
    },
    logo: '/brands/elicit.png',
  },
  {
    slug: 'canva',
    name: 'Canva',
    url: 'https://www.canva.com/canva-cora/',
    category: 'design',
    pricing: 'freemium',
    tags: ['Brand', 'Social media', 'Templates'],
    copy: {
      en: {
        tagline: 'Adapt a design brief into editable social graphics and slides.',
        description:
          'Describe a campaign in Canva’s creative assistant, then edit the suggested layout using your brand colors and assets. Check each channel’s dimensions and text contrast before exporting a set of posts.',
      },
      zh: {
        tagline: '把活动需求转成可编辑版式，为社交平台和演示文稿配图。',
        description:
          '向 Canva 的创意助手说明受众与活动目标，再替换成自己的品牌色、照片和文字。批量导出前，分别检查各平台的图片比例和文字对比度。',
      },
      ja: {
        tagline: '企画メモをもとに、編集可能な投稿画像やスライドの案を作成。',
        description:
          'キャンペーンの目的と読者を伝え、提案されたレイアウトにブランドカラーや写真を当てはめます。出力前に媒体ごとの寸法と文字の読みやすさを確認します。',
      },
    },
    logo: '/brands/canva.png',
  },
  {
    slug: 'kimi',
    name: 'Kimi',
    url: 'https://www.kimi.com/',
    category: 'writing',
    pricing: 'freemium',
    tags: ['Documents', 'Assistant', 'Chinese'],
    copy: {
      en: {
        tagline: 'Read several files together and outline a report in Chinese.',
        description:
          'Upload related briefs and ask Kimi to list shared themes and disputed facts by file. Use the comparison as a reporting outline. Verify table values against the source files, particularly in scanned documents.',
      },
      zh: {
        tagline: '把多份资料放在一起阅读，提炼争议点并整理中文报告大纲。',
        description:
          '上传同一项目的多份简报，让 Kimi 按文件整理共识、分歧和待补材料，再依此搭建报告结构。遇到扫描件和复杂表格，需对照原文复核数值。',
      },
      ja: {
        tagline: '複数の資料を読み比べ、論点を整理して中国語の報告書の骨子を作成。',
        description:
          '関連資料をまとめて渡し、共通点と食い違いをファイル別に抽出します。比較結果から報告書を組み立て、スキャン文書や複雑な表の数値は原本で確認します。',
      },
    },
    logo: '/brands/kimi.png',
  },
  {
    slug: 'descript',
    name: 'Descript',
    url: 'https://www.descript.com/',
    category: 'audio',
    pricing: 'freemium',
    tags: ['Podcasts', 'Transcript', 'Editing'],
    copy: {
      en: {
        tagline: 'Edit podcasts and interviews by cutting words from the transcript.',
        description:
          'Import an interview and trim repeated answers in the transcript to update the recording. Listen across each cut to catch clipped breaths or abrupt transitions. Keep the original recording available when correcting speaker labels.',
      },
      zh: {
        tagline: '像修改文稿一样精剪访谈和播客，删掉文字即可剪去对应片段。',
        description:
          '导入访谈，沿着转写稿删减重复回答，音视频会同步变化。校对说话人标记后，戴上耳机听每个剪切点，避免截断换气声或造成生硬的转场。',
      },
      ja: {
        tagline: '文字起こしの不要な部分を削って、対談やポッドキャストを編集。',
        description:
          '収録データを読み込み、重複した回答を原稿上で削ると音声や映像にも反映されます。話者の区別を直し、息継ぎが途中で切れていないか耳で確かめます。',
      },
    },
    logo: '/brands/descript.png',
  },
  {
    slug: 'heygen',
    name: 'HeyGen',
    url: 'https://www.heygen.com/',
    category: 'video',
    pricing: 'freemium',
    tags: ['Avatars', 'Dubbing', 'Translation'],
    copy: {
      en: {
        tagline: 'Turn scripts into presenter videos and localize existing footage.',
        description:
          'Choose an avatar for a product walkthrough or translate a recorded presentation for another audience. Preview a short passage with brand names and technical terms before rendering the full video.',
      },
      zh: {
        tagline: '把讲稿做成数字人讲解视频，或为已有演示制作其他语言版本。',
        description:
          '准备一段产品演示稿，选择数字人讲解，也可以在录制好的素材上生成其他语言版本。先试听包含品牌名和技术术语的小段落，再制作整条视频。',
      },
      ja: {
        tagline: '台本からアバター動画を作り、既存のプレゼン映像を多言語化。',
        description:
          '製品紹介の原稿に合うアバターを選ぶか、収録済みの映像を翻訳します。ブランド名や専門用語を含む短い部分で発音を確認してから全編を出力します。',
      },
    },
    logo: '/brands/heygen.ico',
  },
  {
    slug: 'otter',
    name: 'Otter.ai',
    url: 'https://otter.ai/',
    category: 'productivity',
    pricing: 'freemium',
    tags: ['Meetings', 'Notes', 'Transcription'],
    copy: {
      en: {
        tagline: 'Transcribe conversations and search across your meeting notes.',
        description:
          'Record a meeting with everyone’s permission. Search the transcript for a key decision and jump back to the relevant exchange. Confirm speaker names and deadlines before sharing the follow-up notes.',
      },
      zh: {
        tagline: '把会议对话转成可检索的记录，定位决策发生的具体片段。',
        description:
          '征得与会者同意后录制会议。用关键字检索讨论记录，回到决策发生的片段确认来龙去脉。分享跟进邮件前，重点校对说话人和截止日期。',
      },
      ja: {
        tagline: '会議を検索可能な記録に変え、決定に至った発言を振り返る。',
        description:
          '参加者の同意を得て収録し、文字起こしから決定事項を検索して該当箇所を聞き直します。議事メモを送る前に発言者や締め切りを確認しましょう。',
      },
    },
    logo: '/brands/otter.png',
  },
  {
    slug: 'ideogram',
    name: 'Ideogram',
    url: 'https://ideogram.ai/',
    category: 'image',
    pricing: 'freemium',
    tags: ['Typography', 'Posters', 'Images'],
    copy: {
      en: {
        tagline: 'Generate posters and graphics with text integrated into the image.',
        description:
          'Put a short headline in your prompt and describe its placement within the composition. Compare type treatments for covers or campaign posters. Proofread every letter and replace fine print with editable text before publishing.',
      },
      zh: {
        tagline: '把短标题融入生成画面，尝试不同海报构图和字体效果。',
        description:
          '在提示词中给出简短标题，指定它在画面中的位置，为封面或活动海报试出多种字形与构图。发布前逐字检查标题，细小的说明文字最好重新排版。',
      },
      ja: {
        tagline: '短い見出しを画像に組み込み、ポスターの構図や文字の表情を試す。',
        description:
          '見出しの文言と配置を指定し、表紙やポスターの文字表現を比較します。公開前に一文字ずつ校正し、細かい注記は後から編集可能な文字で入れます。',
      },
    },
    logo: '/brands/ideogram.png',
  },
  {
    slug: 'v0',
    name: 'v0',
    url: 'https://v0.app/',
    category: 'code',
    pricing: 'freemium',
    tags: ['UI', 'Web apps', 'Vercel'],
    copy: {
      en: {
        tagline: 'Turn a web app brief into a working interface and deploy to Vercel.',
        description:
          'Specify screens, interactions and sample data, then iterate on a live preview. Sync the code to GitHub when the flow feels right. Before deployment, check real data access, input handling and mobile layouts.',
      },
      zh: {
        tagline: '从网页需求生成交互界面，在预览中修改并部署到 Vercel。',
        description:
          '写清页面状态、交互和示例数据，在预览中逐步修改。流程确认后可把代码同步到 GitHub。公开发布前，检查接入真实数据后的权限、输入处理和移动端布局。',
      },
      ja: {
        tagline: 'ウェブアプリの要件から操作画面を作り、Vercel に公開。',
        description:
          '画面ごとの動作とサンプルデータを指定し、プレビューで修正を重ねます。GitHub と同期できるので、公開前に実データへのアクセス権や入力処理、スマホ表示を点検できます。',
      },
    },
    logo: '/brands/v0.png',
  },
  {
    slug: 'notebooklm',
    name: 'Gemini Notebook',
    url: 'https://notebook.google/',
    category: 'research',
    pricing: 'freemium',
    tags: ['NotebookLM', 'Sources', 'Study'],
    copy: {
      en: {
        tagline: 'Study your own sources with cited answers, mind maps and audio.',
        description:
          'Add course readings or project documents to a notebook. Ask for a comparison with citations, then use an audio overview for revision. Follow links back to the passages when a summary skips qualifications or exceptions.',
      },
      zh: {
        tagline: '围绕自选资料提问、查看引文，把学习笔记整理成导图或音频。',
        description:
          '把课程读物或项目材料放进同一笔记本，先问出带引用的对照结果，再用音频概览复习。摘要省略条件和例外时，可以点开引文查看完整段落。',
      },
      ja: {
        tagline: '手元の資料をもとに質問し、出典付きの回答やマップ、音声で復習。',
        description:
          '教材や案件の資料を一冊のノートにまとめ、引用付きで比較してもらいます。音声で概要を復習し、例外や前提が省略されていれば参照箇所を原文で読み直せます。',
      },
    },
    logo: '/brands/notebooklm.png',
  },
  {
    slug: 'framer',
    name: 'Framer AI',
    url: 'https://www.framer.com/ai/',
    category: 'design',
    pricing: 'freemium',
    tags: ['Web design', 'Landing pages', 'Layouts'],
    copy: {
      en: {
        tagline: 'Draft responsive website layouts and refine them on the canvas.',
        description:
          'Describe a landing page and its key sections, then edit the generated layout visually. Replace placeholder copy with the real headline early. A longer title can change the entire composition on smaller screens.',
      },
      zh: {
        tagline: '用自然语言搭建响应式页面，在画布上继续打磨布局和细节。',
        description:
          '描述落地页的核心内容与版块顺序，生成初版后直接在画布上调整。尽早换上正式标题与按钮文案，较长的文本可能让手机端的布局发生明显变化。',
      },
      ja: {
        tagline: '文章でレスポンシブなサイトの土台を作り、キャンバス上で調整。',
        description:
          '掲載内容とセクションの順序を伝え、生成したレイアウトを画面上で編集します。長い見出しでスマホ表示が崩れることがあるため、早めに本番の文言へ置き換えます。',
      },
    },
    logo: '/brands/framer.png',
  },
  {
    slug: 'grammarly',
    name: 'Grammarly',
    url: 'https://www.grammarly.com/',
    category: 'writing',
    pricing: 'freemium',
    tags: ['English', 'Grammar', 'Proofreading'],
    copy: {
      en: {
        tagline: 'Check English grammar, clarity and tone as you write.',
        description:
          'Review a client email for unclear sentences and abrupt phrasing. Compare the suggested rewrites with your original intent, especially around dates, commitments and specialized vocabulary. Accept changes individually.',
      },
      zh: {
        tagline: '边写边检查英文语法、句意和语气，让邮件表达更清楚。',
        description:
          '在客户邮件中定位歧义句和语气生硬的段落，逐条比较改写前后的意思。涉及交付承诺、日期与专业术语时，尤其要注意修订是否改变了原意。',
      },
      ja: {
        tagline: '英文を書きながら文法や曖昧な表現、相手に伝わる口調をチェック。',
        description:
          '取引先へのメールで意味の取りにくい文や強すぎる言い方を見つけます。日付や約束、専門用語が意図どおりに残っているか確かめ、一件ずつ修正を選びます。',
      },
    },
    logo: '/brands/grammarly.png',
  },
  {
    slug: 'aiva',
    name: 'AIVA',
    url: 'https://www.aiva.ai/',
    category: 'audio',
    pricing: 'freemium',
    tags: ['Music', 'Soundtrack', 'Composing'],
    copy: {
      en: {
        tagline: 'Compose instrumental themes and adapt them to a scene.',
        description:
          'Pick a style and generate several musical ideas for a game scene or short film. Match the arrangement to the pace of the edit. The available export options and commercial rights depend on the selected plan.',
      },
      zh: {
        tagline: '根据画面气氛创作器乐主题，为短片或游戏场景挑选配乐。',
        description:
          '选定曲风后生成几版主题，结合镜头节奏比较情绪变化，再调整编曲。需要交付工程文件、公开发布或商用时，先确认套餐中的导出格式和授权条件。',
      },
      ja: {
        tagline: '映像の雰囲気に合わせて器楽曲を作り、短編やゲームの場面に試す。',
        description:
          '曲調を決めて複数のテーマを生成し、カットのテンポに合わせて編曲を調整します。書き出し形式や商用利用の条件はプランごとに異なります。',
      },
    },
    logo: '/brands/aiva.ico',
  },
  {
    slug: 'pika',
    name: 'Pika',
    url: 'https://pika.art/',
    category: 'video',
    pricing: 'freemium',
    tags: ['Effects', 'Animation', 'Motion'],
    copy: {
      en: {
        tagline: 'Apply playful video effects to photos and short clips.',
        description:
          'Choose an effect, supply a clear reference and preview a few seconds of motion. A simple background makes it easier to spot distortions. Try one effect at a time before editing the clips together.',
      },
      zh: {
        tagline: '给照片或短片加入动态特效，快速试出适合社交媒体的镜头。',
        description:
          '选择特效并提供主体清晰的素材，先生成几秒钟的动态预览。背景越简洁，越容易看清轮廓变形。每次先尝试一个效果，再剪辑成完整的短片。',
      },
      ja: {
        tagline: '写真や短い動画に動きのあるエフェクトを加えて試作。',
        description:
          '被写体がはっきりした素材を選び、数秒のプレビューで動きを確かめます。背景が単純だと輪郭の乱れを見つけやすく、効果を一つずつ試してから編集できます。',
      },
    },
    logo: '/brands/pika.png',
  },
  {
    slug: 'zapier',
    name: 'Zapier AI',
    url: 'https://zapier.com/ai',
    category: 'productivity',
    pricing: 'freemium',
    tags: ['Automation', 'Workflows', 'Integrations'],
    copy: {
      en: {
        tagline: 'Connect AI steps to the apps that handle your daily work.',
        description:
          'Route new form responses into a workflow that classifies requests, drafts replies and updates a tracker. Add a review step before messages go out. Test with incomplete inputs to catch routing mistakes early.',
      },
      zh: {
        tagline: '把分类、起草回复等 AI 步骤接入表单与日常办公应用。',
        description:
          '表单收到新请求时，自动分类、起草回复并更新跟踪表。发送给客户之前加入人工审核，用几条缺字段的样本测试流程，避免请求被错误分派。',
      },
      ja: {
        tagline: 'フォームや業務アプリをつなぎ、AI による分類と返信案の作成を自動化。',
        description:
          '問い合わせを分類し、返信案と管理表の更新をまとめて処理します。外部への送信前には確認の工程を置き、記入漏れのあるデータでも振り分けをテストします。',
      },
    },
    logo: '/brands/zapier.ico',
  },
  {
    slug: 'jimeng',
    name: 'Jimeng AI',
    url: 'https://jimeng.jianying.com/',
    category: 'image',
    pricing: 'freemium',
    tags: ['Art', 'Chinese', '即梦'],
    copy: {
      en: {
        tagline: 'Generate and restyle images with Chinese-language prompts.',
        description:
          'Describe a product scene in Chinese or start from an existing image. Try different backgrounds while keeping a reference subject in view. Compare each version with the original for changes to shape, labels and proportions.',
      },
      zh: {
        tagline: '用中文描述生成图片，围绕同一主体尝试换背景和风格。',
        description:
          '在即梦中用中文描述商品场景，或上传已有图片，指定需要保留的主体并更换背景。把候选结果与原图并排检查，留意形状、标签文字和比例是否发生变化。',
      },
      ja: {
        tagline: '中国語の指示で画像を生成し、同じ被写体で背景や作風を比較。',
        description:
          '商品写真を読み込むか、中国語で撮影シーンを説明します。残したい被写体を指定して背景を変え、元画像と並べて形状やラベル、比率の違いを確認します。',
      },
    },
    logo: '/brands/jimeng.ico',
  },
  {
    slug: 'replit',
    name: 'Replit',
    url: 'https://replit.com/',
    category: 'code',
    pricing: 'paid',
    tags: ['Apps', 'Prototyping', 'Hosting'],
    copy: {
      en: {
        tagline: 'Build and run an app with an AI agent in a browser workspace.',
        description:
          'Describe the smallest version of a tool and ask the agent to implement one working flow. Run it in the browser, test how it handles saved data and review the hosting settings before making the app public.',
      },
      zh: {
        tagline: '在浏览器工作区中用编程助手搭建应用，运行并预览效果。',
        description:
          '从最小的可用流程讲起，例如添加一条记录后刷新页面仍能看到它。让 Replit 完成第一版，在浏览器里实际操作，再核对数据保存方式与部署设置。',
      },
      ja: {
        tagline: 'ブラウザの開発環境で AI とアプリを組み立て、すぐに動作確認。',
        description:
          'まずは一件のデータを登録して再表示するなど、最小限の流れを実装させます。ブラウザで操作し、保存方法や公開設定を点検してから配布します。',
      },
    },
    logo: '/brands/replit.png',
  },
  {
    slug: 'scite',
    name: 'Scite',
    url: 'https://scite.ai/',
    category: 'research',
    pricing: 'paid',
    tags: ['Citations', 'Evidence', 'Papers'],
    copy: {
      en: {
        tagline: 'See how later papers support or challenge a research finding.',
        description:
          'Look up a paper and read the passages where other authors cite it. Scite groups citations by their context, helping you spot disagreement. Read the surrounding paragraphs before treating a classification as a verdict.',
      },
      zh: {
        tagline: '查看后续论文如何引用某项发现，识别支持或质疑它的证据。',
        description:
          '检索一篇论文，阅读其他作者引用它的具体段落。Scite 按引用语境分类，方便定位存在分歧的研究。判断结论之前，仍需结合上下文和实验条件。',
      },
      ja: {
        tagline: '後続の論文が研究結果をどのように支持し、反論しているかを確認。',
        description:
          '論文を検索し、別の著者が引用した箇所を文脈の分類ごとに読みます。意見が分かれる点を探した後は、前後の記述や研究条件まで読んで判断します。',
      },
    },
    logo: '/brands/scite.png',
  },
  {
    slug: 'uizard',
    name: 'Uizard',
    url: 'https://uizard.io/',
    category: 'design',
    pricing: 'freemium',
    tags: ['Mockups', 'Wireframes', 'UI'],
    copy: {
      en: {
        tagline: 'Convert a product idea into an editable multi-screen mockup.',
        description:
          'Describe who uses the product and the task they need to finish. Generate several screens and adjust individual controls to test a flow. Use real copy and realistic field lengths before collecting user feedback.',
      },
      zh: {
        tagline: '把产品构想变成可编辑的多屏原型，逐个调整界面控件。',
        description:
          '说明用户是谁、要完成哪项任务，再生成连续的几张界面。调整按钮与输入框，串起完整流程。邀请试用前换上真实文案，检查字段长度是否合适。',
      },
      ja: {
        tagline: '製品のアイデアを複数画面のモックアップに変え、部品ごとに調整。',
        description:
          '利用者と目的を説明し、必要な画面をまとめて作成します。操作の流れを整えたら、実際の文言や長めの入力例で試してからヒアリングに使います。',
      },
    },
    logo: '/brands/uizard.png',
  },
  {
    slug: 'jan',
    name: 'Jan',
    url: 'https://github.com/janhq/jan',
    category: 'writing',
    pricing: 'open-source',
    tags: ['Local', 'Offline', 'Chat'],
    copy: {
      en: {
        tagline: 'Run a local language model and draft offline on your computer.',
        description:
          'Download a compatible model in Jan and try writing or summarizing without a network connection. Choose a model that fits your available memory. Connecting an external provider changes where your prompts are processed.',
      },
      zh: {
        tagline: '在电脑上运行本地语言模型，离线完成写作和摘要任务。',
        description:
          '先在 Jan 中下载适合设备内存的模型，然后断网测试写作与概括。模型大小会影响速度和输出质量。若切换到外部模型服务，提示词的处理位置也会改变。',
      },
      ja: {
        tagline: 'パソコンで言語モデルを動かし、オフラインで執筆や要約。',
        description:
          'メモリに見合うモデルをダウンロードし、通信を切って文章作成を試せます。外部のモデルサービスに切り替えると、入力内容の処理先も変わります。',
      },
    },
    logo: '/brands/jan.png',
  },
  {
    slug: 'whisper',
    name: 'Whisper',
    url: 'https://github.com/openai/whisper',
    category: 'audio',
    pricing: 'open-source',
    tags: ['Transcription', 'Subtitles', 'Local'],
    copy: {
      en: {
        tagline: 'Transcribe multilingual recordings locally and export subtitles.',
        description:
          'Install the open-source speech recognition package with FFmpeg. Choose a model size and transcribe an audio file into text or timed captions. Review proper names, overlapping speech and stretches of silence before publishing.',
      },
      zh: {
        tagline: '在本地转写多语言录音，导出带时间轴的字幕或纯文本。',
        description:
          '安装开源语音识别工具和 FFmpeg，按设备性能选择模型大小，导入音频后生成文稿或字幕。发布之前重点校对人名、多人同时发言和长时间静音的部分。',
      },
      ja: {
        tagline: '多言語の録音をローカルで文字に起こし、時刻付き字幕を出力。',
        description:
          'FFmpeg と音声認識パッケージを導入し、端末に合うモデルで音声を変換します。公開前には固有名詞、発話が重なるところ、長い無音区間を確認してください。',
      },
    },
    logo: '/brands/whisper.png',
  },
  {
    slug: 'capcut',
    name: 'CapCut',
    url: 'https://www.capcut.com/',
    category: 'video',
    pricing: 'freemium',
    tags: ['Shorts', 'Subtitles', 'Editing'],
    copy: {
      en: {
        tagline: 'Edit short videos, generate captions and adapt vertical formats.',
        description:
          'Trim a talking-head clip and create automatic captions. Adjust line breaks around natural pauses, then preview the video with the target platform’s controls in mind. Correct names and numbers before exporting.',
      },
      zh: {
        tagline: '剪辑短视频并自动生成字幕，调整竖屏构图和字幕断句。',
        description:
          '裁掉口播中的多余片段，识别语音后按照停顿调整字幕。预览时给平台底部文案和右侧按钮留出空间，导出前复核人名与数字。',
      },
      ja: {
        tagline: '短い動画を編集し、自動字幕と縦長の画面構成を調整。',
        description:
          '話している映像から不要な部分を切り、発話の区切りに合わせて字幕を整えます。投稿先のボタンと重ならない配置にし、名前と数字を確認して書き出します。',
      },
    },
    logo: '/brands/capcut.ico',
  },
  {
    slug: 'feishu-minutes',
    name: 'Feishu Minutes',
    url: 'https://www.feishu.cn/product/minutes',
    category: 'productivity',
    pricing: 'freemium',
    tags: ['Meetings', 'Transcript', '飞书妙记'],
    copy: {
      en: {
        tagline: 'Make Chinese meeting recordings searchable and follow up on tasks.',
        description:
          'With permission, turn a recording into a transcript in Feishu. Search for a topic, replay the corresponding audio and share the key passage with collaborators. Review sharing permissions before distributing sensitive minutes.',
      },
      zh: {
        tagline: '把中文会议录音整理成可搜索的逐字稿，定位讨论与待办。',
        description:
          '征得同意后，使用飞书妙记将会议转写成文稿。搜索讨论主题，回听对应录音，再把重点段落分享给协作者。涉及内部信息时先检查分享权限。',
      },
      ja: {
        tagline: '中国語の会議音声を検索できる記録に変え、議論やタスクを確認。',
        description:
          '参加者の了解を得て録音し、飛書で文字に起こします。話題を検索して該当箇所を聞き直し、重要な部分を共有する前にアクセス範囲を確認します。',
      },
    },
    logo: '/brands/feishu-minutes.ico',
  },
  {
    slug: 'comfyui',
    name: 'ComfyUI',
    url: 'https://www.comfy.org/',
    category: 'image',
    pricing: 'open-source',
    tags: ['Local', 'Nodes', 'Workflows'],
    copy: {
      en: {
        tagline: 'Build repeatable image workflows by connecting visual nodes.',
        description:
          'Connect model loading, sampling and output nodes to build a reusable image pipeline. Save the workflow with model and extension names so teammates can reproduce it. Local generation speed depends on hardware and model size.',
      },
      zh: {
        tagline: '用节点搭建可复用的图像生成流程，逐步调整模型和参数。',
        description:
          '把模型加载、采样和输出节点连接起来，逐步检查生成效果。保存工作流时记下所用模型与扩展名称，方便团队复现。本地运行速度取决于硬件和模型大小。',
      },
      ja: {
        tagline: 'ノードを組み合わせ、繰り返し使える画像生成の工程を設計。',
        description:
          'モデルの読み込み、サンプリング、出力をつないで設定を保存します。再現できるようモデル名と拡張機能を記録します。手元の端末での処理速度は構成に左右されます。',
      },
    },
    logo: '/brands/comfyui.png',
  },
  {
    slug: 'cline',
    name: 'Cline',
    url: 'https://github.com/cline/cline',
    category: 'code',
    pricing: 'open-source',
    tags: ['IDE', 'Agent', 'CLI'],
    copy: {
      en: {
        tagline: 'Run an open-source coding agent in your editor or terminal.',
        description:
          'Give Cline a specific change and inspect the proposed file edits and commands as the task progresses. Pick a local model or connect a provider. Check model costs and approval settings before starting a long task.',
      },
      zh: {
        tagline: '在编辑器或终端里运行开源编程助手，分步审阅代码改动。',
        description:
          '给 Cline 一项明确的修改任务，逐步检查它提出的文件变更与命令。可选择本地模型或连接外部服务。长任务开始前先核对模型成本与操作审批设置。',
      },
      ja: {
        tagline: 'エディタやターミナルでオープンソースの開発エージェントを実行。',
        description:
          '変更内容を具体的に伝え、提案された差分やコマンドを確認します。ローカルモデルや外部サービスを選べます。長い作業を任せる前に費用と承認設定を見直します。',
      },
    },
    logo: '/brands/cline.png',
  },
  {
    slug: 'metaso',
    name: 'Metaso',
    url: 'https://metaso.cn/',
    category: 'research',
    pricing: 'freemium',
    tags: ['Chinese', 'Search', '秘塔'],
    copy: {
      en: {
        tagline: 'Search Chinese-language sources and explore related questions.',
        description:
          'Start with a tightly scoped query in Chinese and follow the cited pages to find the original announcement. Add a date, location or product version to narrow the results. Check publication dates before comparing claims.',
      },
      zh: {
        tagline: '用中文检索公开资料，顺着关联问题继续查找原始出处。',
        description:
          '在秘塔 AI 搜索中提出一个具体问题，沿引用回到原始公告。加入时间、地区或产品版本可缩小范围。横向比较结果时，先确认来源的发布日期和适用条件。',
      },
      ja: {
        tagline: '中国語の情報を検索し、関連する質問から一次資料を探す。',
        description:
          '中国語で具体的な疑問を入力し、参照先から発表元までたどります。期間や地域、バージョンを加えて絞り込み、比較する前に掲載日と適用条件を確認します。',
      },
    },
    logo: '/brands/metaso.png',
  },
  {
    slug: 'designkit',
    name: 'Designkit',
    url: 'https://www.designkit.com/',
    category: 'design',
    pricing: 'freemium',
    tags: ['Ecommerce', 'Product photos', '美图设计室'],
    copy: {
      en: {
        tagline: 'Turn product photos into marketplace imagery and social posts.',
        description:
          'Upload a product image, choose a sales channel and generate alternative scenes for a listing or campaign. Compare lighting and crop options. Check that packaging, colors and included accessories still match the real item.',
      },
      zh: {
        tagline: '用商品实拍图生成电商场景图、营销海报和社交平台素材。',
        description:
          '上传商品照片，为不同销售渠道尝试多种背景与构图。比较光线和裁切效果后，重点核对颜色、包装文字及配件，避免生成的画面与真实商品不符。',
      },
      ja: {
        tagline: '商品写真から販売ページの画像や販促ポスター、投稿素材を作成。',
        description:
          '掲載先を選び、背景や光の当たり方、切り抜き方を比較します。パッケージの文字や色、付属品が実物どおりに保たれているかを公開前に確認します。',
      },
    },
    logo: '/brands/designkit.png',
  },
  {
    slug: 'doubao',
    name: 'Doubao',
    url: 'https://www.doubao.com/chat/',
    category: 'writing',
    pricing: 'free',
    tags: ['Chinese', 'Chat', '豆包'],
    copy: {
      en: {
        tagline: 'Turn a rough idea into a conversational Chinese script.',
        description:
          'Describe a topic, audience and speaking time. Compare several openings and ask Doubao to rewrite formal passages in everyday language. Read the result aloud to catch long sentences and check the actual running time.',
      },
      zh: {
        tagline: '从零散想法出发，写出适合口播的中文短视频讲稿。',
        description:
          '告诉豆包选题、目标听众和计划时长，比较几个开头，再把书面语较重的部分改成日常表达。选好版本后完整朗读一次，检查长句并记录实际用时。',
      },
      ja: {
        tagline: '断片的なアイデアから、話し言葉に近い中国語の動画台本を作成。',
        description:
          'テーマと視聴者、希望の尺を伝え、複数の導入案を比較します。硬い表現を日常的な言葉に直した後、声に出して文の長さと実際の所要時間を確認します。',
      },
    },
    logo: '/brands/doubao.png',
  },
  {
    slug: 'adobe-podcast',
    name: 'Adobe Podcast',
    url: 'https://podcast.adobe.com/',
    category: 'audio',
    pricing: 'freemium',
    tags: ['Voice', 'Cleanup', 'Podcast'],
    copy: {
      en: {
        tagline: 'Reduce room echo and background noise in spoken recordings.',
        description:
          'Upload a short voice sample to Enhance Speech and compare it with the original on headphones. Start with material that contains both quiet and loud passages. Excessive cleanup may change the natural texture of a speaker’s voice.',
      },
      zh: {
        tagline: '降低人声录音中的环境噪声和室内回声，改善对白清晰度。',
        description:
          '选择同时包含轻声和响亮对白的录音片段，上传到 Enhance Speech，戴耳机对比处理前后的效果。留意降噪后音色是否仍然自然，再决定要不要处理整段。',
      },
      ja: {
        tagline: '話し声の録音から周囲の雑音や室内の反響を抑える。',
        description:
          '小さな声と大きな声が両方入った素材を Enhance Speech で処理し、ヘッドホンで元音声と比べます。声の質感が不自然になっていないか確かめてから全体に使います。',
      },
    },
    logo: '/brands/adobe-podcast.svg',
  },
  {
    slug: 'luma',
    name: 'Luma',
    url: 'https://lumalabs.ai/app',
    category: 'video',
    pricing: 'paid',
    tags: ['Video', 'Camera', 'Visual effects'],
    copy: {
      en: {
        tagline: 'Develop a visual concept from reference images to moving shots.',
        description:
          'Collect references for a scene and describe how the camera should travel. Try short variations, then refine the selected take within the same project. Watch for changes in lighting and object placement between shots.',
      },
      zh: {
        tagline: '从参考图出发设计动态镜头，在同一项目中反复打磨场景。',
        description:
          '收集场景参考图，说明运镜方向与预期节奏。先比较几版短镜头，再在同一个项目中继续修改选中的片段。多镜头剪辑时，留意光照和物体位置能否接上。',
      },
      ja: {
        tagline: '参考画像から映像の方向性を決め、同じプロジェクトで動きを調整。',
        description:
          '場面の参考資料とカメラの移動方向を伝え、短い候補を比較します。選んだ案をさらに調整し、隣り合うカットで光源や物の位置がずれていないか確認します。',
      },
    },
    logo: '/brands/luma.ico',
  },
  {
    slug: 'raycast',
    name: 'Raycast AI',
    url: 'https://www.raycast.com/core-features/ai',
    category: 'productivity',
    pricing: 'paid',
    tags: ['Desktop', 'macOS', 'Assistant'],
    copy: {
      en: {
        tagline: 'Use a desktop assistant to organize files and plan your day.',
        description:
          'Ask Raycast AI to find a receipt or suggest a meeting time using connected tools. Review proposed file operations and calendar changes before applying them. Device requirements vary by feature.',
      },
      zh: {
        tagline: '在桌面上借助 AI 助手查找文件、整理事项并规划日程。',
        description:
          '连接常用工具后，可以请 Raycast AI 查找收据，或根据日历推荐开会时间。执行前先确认文件移动范围和日程变更。部分功能对系统与硬件有额外要求。',
      },
      ja: {
        tagline: 'デスクトップの AI でファイルを探し、作業や予定を整理。',
        description:
          '使っているツールを接続し、領収書の検索や会議時間の候補出しを依頼します。ファイル操作や予定変更は反映前に確認します。機能によって対応端末が異なります。',
      },
    },
    logo: '/brands/raycast.png',
  },
  {
    slug: 'leonardo',
    name: 'Leonardo.Ai',
    url: 'https://leonardo.ai/',
    category: 'image',
    pricing: 'freemium',
    tags: ['Concept art', 'Characters', 'Art'],
    copy: {
      en: {
        tagline: 'Explore character art and scene concepts with image references.',
        description:
          'Use a reference image to guide the look of a character, then vary pose and background across a set of drafts. Compare clothing details and facial features before selecting images for a consistent visual series.',
      },
      zh: {
        tagline: '借助参考图片探索角色造型，试出不同姿态与场景概念图。',
        description:
          '从角色参考图出发，保持整体视觉方向，分别尝试不同姿势和背景。挑选同一系列的插图时，逐张对照服装细节与面部特征，避免角色外观前后不一。',
      },
      ja: {
        tagline: '参考画像を使ってキャラクターの造形や場面のコンセプトを試作。',
        description:
          '元の絵を手がかりにポーズや背景を変えた案を複数作ります。連作に使う絵を選ぶ際は、衣装の細部や顔立ちが場面ごとに変わっていないか見比べます。',
      },
    },
    logo: '/brands/leonardo.png',
  },
  {
    slug: 'trae',
    name: 'TRAE',
    url: 'https://www.trae.ai/',
    category: 'code',
    pricing: 'freemium',
    tags: ['IDE', 'Agent', 'Software'],
    copy: {
      en: {
        tagline: 'Plan coding tasks with an agent and review changes in an IDE.',
        description:
          'Describe a small feature and its acceptance criteria. Ask TRAE to identify relevant files before editing them. Run the application and verify edge cases such as empty input or a failed request before accepting the result.',
      },
      zh: {
        tagline: '在集成开发环境中拆分编程任务，查看助手修改的代码。',
        description:
          '描述一个小功能和验收条件，让 TRAE 先定位涉及的文件再开始修改。运行实际应用，测试空输入和请求失败等边界情况，确认无误后再保留改动。',
      },
      ja: {
        tagline: '開発環境でエージェントと実装の手順を決め、変更内容をレビュー。',
        description:
          '小さな機能と受け入れ条件を伝え、編集前に関連ファイルを特定します。実際にアプリを起動し、未入力や通信失敗のときも想定どおり動くか確認します。',
      },
    },
    logo: '/brands/trae.png',
  },
  {
    slug: 'kittl',
    name: 'Kittl',
    url: 'https://www.kittl.com/',
    category: 'design',
    pricing: 'freemium',
    tags: ['Merchandise', 'Mockups', 'Print'],
    copy: {
      en: {
        tagline: 'Design graphics for merchandise and preview them on product mockups.',
        description:
          'Create a graphic, refine its lettering and preview it on apparel or packaging. Use mockups to compare placement and scale. Check print dimensions, color settings and asset licenses before sending files to production.',
      },
      zh: {
        tagline: '制作商品印花与字体设计，用样机预览图案的尺寸和位置。',
        description:
          '生成图形并调整文字，把图案放在衣物或包装样机上观察比例。确认设计位置后，再按印刷要求核对实际尺寸、颜色设置和素材许可。',
      },
      ja: {
        tagline: 'グッズ用の図案を作り、モックアップで位置や大きさを確認。',
        description:
          'グラフィックや文字を整え、衣類やパッケージに当てはめて比べます。印刷に回す前に、仕上がり寸法や色設定、各素材のライセンスを確認します。',
      },
    },
    logo: '/brands/kittl.png',
  },
  {
    slug: 'consensus',
    name: 'Consensus',
    url: 'https://consensus.app/',
    category: 'research',
    pricing: 'freemium',
    tags: ['Academic', 'Papers', 'Evidence'],
    copy: {
      en: {
        tagline: 'Ask a research question and compare findings across papers.',
        description:
          'Frame a question with a clear population and outcome. Scan the papers returned by Consensus, then compare study designs and sample sizes. Differences in how researchers measure an outcome can explain apparently conflicting results.',
      },
      zh: {
        tagline: '围绕一个研究问题查找论文，比较不同研究得到的结论。',
        description:
          '把研究对象和目标指标写进问题，筛选相关论文后对比研究设计与样本规模。若结论看起来相反，先检查各篇论文衡量指标的方法是否一致。',
      },
      ja: {
        tagline: '研究上の問いから論文を探し、複数の研究が示す結果を比較。',
        description:
          '対象と評価項目を明確にした質問で論文を絞り、研究手法やサンプル数を比べます。結果が食い違うときは、評価項目の測り方が同じか確かめます。',
      },
    },
    logo: '/brands/consensus.svg',
  },
]
