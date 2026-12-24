import type { Lang } from './types'
import type { Topic } from './topics'
export const pickCopy = {
  en: {
    captions: {
      title: 'Video subtitles',
      summary:
        'Choose between a separate subtitle file, a subtitle track you can edit and captions you can style for social video.',
      check:
        'Try a 30-second clip with a name and a pause. Check the spelling, then play it back without sound to check the timing.',
      uses: [
        'Local transcription and SRT export',
        'Editing the timing on a timeline',
        'Styling captions for short clips',
      ],
    },
    slides: {
      title: 'Slide decks',
      summary:
        'Start with a local presentation file, an outline or a visual template, depending on what your team needs to edit.',
      check:
        'Make two slides and open the exported file on the presentation computer. Check fonts, charts and line breaks.',
      uses: ['Working offline in Impress', 'Turning an outline into slides', 'Layout and team templates'],
    },
    podcast: {
      title: 'Podcast editing',
      summary:
        'Choose a waveform editor, a voice cleanup tool or a transcript editor based on what you hear in the recording.',
      check:
        'Keep the original. Process a quiet passage and a loud one, then compare them at equal volume with headphones.',
      uses: [
        'Cutting and mixing local tracks',
        'Reducing room noise in speech',
        'Editing speech by editing text',
      ],
    },
    research: {
      title: 'Checking research',
      summary:
        'A paper search, an evidence table and a citation check answer different parts of a research question.',
      check: 'Take one claim. Check the sample, method and outcome in the original paper before citing it.',
      uses: ['Finding papers on a question', 'Comparing methods and results', 'Reading citations in context'],
    },
    coding: {
      title: 'Coding assistants',
      summary:
        'Choose where you want help, from tracing changes in an editor to reviewing a pull request or approving terminal steps.',
      check:
        'Use a disposable branch. Ask for one small fix, inspect the diff and run the relevant tests before merging.',
      uses: [
        'Changes across project files',
        'Editor suggestions and pull requests',
        'Reviewing individual agent actions',
      ],
    },
    prototyping: {
      title: 'Interface prototypes',
      summary:
        'Begin with a rough sketch, a linked prototype or a generated first draft. Choose according to the feedback you need.',
      check:
        'Give a teammate one task and watch where they hesitate. Revise the flow before refining colors.',
      uses: ['Fast collaborative sketches', 'Clickable interaction flows', 'Drafting screens from a brief'],
    },
    graphics: {
      title: 'Graphics and icons',
      summary:
        'Photo retouching, precise vector paths and generating a set of illustrations need different tools.',
      check:
        'Export a small icon and a large version. Check the edges, transparency and whether you can still edit the paths.',
      uses: ['Pixel editing and masking', 'Editable SVG paths', 'Exploring illustration styles'],
    },
    recording: {
      title: 'Screen recordings',
      summary:
        'A screen demo has three jobs. Capture a clear take, edit away mistakes and compress the final file for delivery.',
      check:
        'Record ten seconds with your microphone. Check that small text is readable after compression and that private notifications are hidden.',
      uses: [
        'Capturing the screen and microphone',
        'Cutting pauses and adding titles',
        'Compressing the finished recording',
      ],
    },
  },
  zh: {
    captions: {
      title: '给视频加字幕',
      summary: '要交付独立字幕文件、在时间线上校准字幕，还是给短视频做花字？先看最终要交付哪一种。',
      check: '截取一段带人名和停顿的 30 秒视频，核对专名，再静音播放检查字幕节奏。',
      uses: ['本地转写并导出 SRT', '在时间线上调字幕时间', '调整短视频字幕样式'],
    },
    slides: {
      title: '制作演示文稿',
      summary: '从本地演示文件、大纲或设计模板出发，先考虑队友后续要在哪里改稿。',
      check: '先做两页，导出后用现场电脑打开，检查字体、图表和换行。',
      uses: ['用 Impress 离线编辑', '把大纲转成幻灯片', '套用版式和团队模板'],
    },
    podcast: {
      title: '剪辑播客',
      summary: '剪波形、清理人声和修改逐字稿各有用途。先听录音，找出最费时间的环节。',
      check: '保留原始录音，挑一段轻声和一段大声的片段处理，戴耳机在相同音量下对照。',
      uses: ['剪辑和混合本地音轨', '减少人声中的环境噪声', '像改文字一样剪对白'],
    },
    research: {
      title: '查证研究结论',
      summary: '找论文、对照证据和检查引用各自回答不同的问题。按手上已有的材料选择入口。',
      check: '只选一个论点，回到论文原文核对研究样本、方法和结果，再决定能否引用。',
      uses: ['围绕问题查找论文', '比较研究方法和结果', '查看引用上下文'],
    },
    coding: {
      title: '选择编程助手',
      summary: '需要在编辑器里追踪改动、审查合并请求，还是逐步确认终端操作？从日常开发习惯出发。',
      check: '在临时分支上让助手只改一个小问题，检查差异并运行相关测试后再合并。',
      uses: ['跨文件理解和修改项目', '编辑器补全和合并请求审查', '逐步检查助手操作'],
    },
    prototyping: {
      title: '制作界面原型',
      summary: '手绘草图、可点击原型和自动生成的初稿，适合收集不同阶段的反馈。',
      check: '请同事完成一个具体任务，观察在哪一步犹豫。先调流程，再打磨配色。',
      uses: ['协作绘制草图', '串联可点击的交互流程', '按需求描述生成界面初稿'],
    },
    graphics: {
      title: '制作图形和图标',
      summary: '精修照片、调整矢量路径、探索成套插画的风格，需要的工具各不相同。',
      check: '分别导出小图标和大图，检查边缘、透明背景和路径能否继续编辑。',
      uses: ['像素级修图和蒙版', '绘制可编辑的 SVG 路径', '探索插画风格'],
    },
    recording: {
      title: '录制屏幕演示',
      summary: '一条演示视频可以分三步完成。先录清楚画面和声音，再剪掉失误，最后压缩交付文件。',
      check: '打开麦克风试录 10 秒，检查压缩后的小字能否看清，确认私人通知已经隐藏。',
      uses: ['同时录制屏幕和麦克风', '剪掉停顿并添加标题', '压缩成片'],
    },
  },
  'zh-tw': {
    captions: {
      title: '給影片加字幕',
      summary: '要交付獨立字幕檔案、在時間線上校準字幕，還是給短影片做特效字幕？先看最終要交付哪一種。',
      check: '擷取一段帶人名和停頓的 30 秒影片，核對專名，再靜音播放檢查字幕節奏。',
      uses: ['本機轉寫並匯出 SRT', '在時間線上調字幕時間', '調整短影片字幕樣式'],
    },
    slides: {
      title: '製作簡報',
      summary: '從本機簡報檔、大綱或設計模板出發，先考慮隊友後續要在哪裡改稿。',
      check: '先做兩頁，匯出後用現場電腦開啟，檢查字型、圖表和換行。',
      uses: ['用 Impress 離線編輯', '把大綱轉成投影片', '套用版式和團隊模板'],
    },
    podcast: {
      title: '剪輯 Podcast',
      summary: '剪波形、清理人聲和修改逐字稿各有用途。先聽錄音，找出最費時間的環節。',
      check: '保留原始錄音，挑一段輕聲和一段大聲的片段處理，戴耳機在相同音量下對照。',
      uses: ['剪輯和混合本機音軌', '減少人聲中的環境噪聲', '像改文字一樣剪對白'],
    },
    research: {
      title: '查證研究結論',
      summary: '找論文、對照證據和檢查引用各自回答不同的問題。按手上已有的材料選擇入口。',
      check: '只選一個論點，回到論文原文核對研究樣本、方法和結果，再決定能否引用。',
      uses: ['圍繞問題查詢論文', '比較研究方法和結果', '檢視引用上下文'],
    },
    coding: {
      title: '選擇程式開發助手',
      summary: '需要在編輯器裡追蹤改動、審查合併請求，還是逐步確認終端操作？從日常開發習慣出發。',
      check: '在臨時分支上讓助手只改一個小問題，檢查差異並執行相關測試後再合併。',
      uses: ['跨檔案理解和修改專案', '編輯器補全和合並請求審查', '逐步檢查助手操作'],
    },
    prototyping: {
      title: '製作介面原型',
      summary: '手繪草圖、可點選原型和自動生成的初稿，適合收集不同階段的反饋。',
      check: '請同事完成一個具體任務，觀察在哪一步猶豫。先調流程，再打磨配色。',
      uses: ['協作繪製草圖', '串聯可點選的互動流程', '按需求描述生成介面初稿'],
    },
    graphics: {
      title: '製作圖形和圖示',
      summary: '精修照片、調整向量路徑、探索成套插畫的風格，需要的工具各不相同。',
      check: '分別匯出小圖示和大圖，檢查邊緣、透明背景和路徑能否繼續編輯。',
      uses: ['畫素級修圖和蒙版', '繪製可編輯的 SVG 路徑', '探索插畫風格'],
    },
    recording: {
      title: '錄製螢幕示範',
      summary: '一條演示影片可以分三步完成。先錄清楚畫面和聲音，再剪掉失誤，最後壓縮交付檔案。',
      check: '開啟麥克風試錄 10 秒，檢查壓縮後的小字能否看清，確認私人通知已經隱藏。',
      uses: ['同時錄製螢幕和麥克風', '剪掉停頓並新增標題', '壓縮成片'],
    },
  },
  ko: {
    captions: {
      title: '영상 자막',
      summary:
        '별도 자막 파일, 편집 가능한 자막 트랙, 소셜 미디어 영상에 맞게 꾸밀 수 있는 자막 중 필요한 형식을 고르세요.',
      check:
        '이름이 등장하고 말이 잠시 끊기는 30초짜리 영상으로 시험하세요. 표기를 확인한 뒤 소리를 끄고 재생해 자막 타이밍을 확인하세요.',
      uses: ['로컬 음성 전사와 SRT 내보내기', '타임라인에서 자막 시간 조정', '짧은 영상의 자막 꾸미기'],
    },
    slides: {
      title: '발표 자료',
      summary:
        '팀에서 어떤 부분을 수정할지에 따라 로컬 발표 파일, 개요, 디자인 템플릿 중 어디서 시작할지 정하세요.',
      check:
        '슬라이드 두 장을 만들어 내보낸 뒤 발표에 쓸 컴퓨터에서 여세요. 글꼴, 차트, 줄바꿈을 확인하세요.',
      uses: ['Impress로 오프라인 작업', '개요를 슬라이드로 변환', '레이아웃과 팀 템플릿'],
    },
    podcast: {
      title: '팟캐스트 편집',
      summary: '녹음 내용을 들어 보고 파형 편집기, 음성 잡음 제거 도구, 녹취록 편집기 중 하나를 고르세요.',
      check:
        '원본을 보관하세요. 조용한 구간과 큰 소리가 나는 구간을 각각 처리한 뒤 헤드폰을 쓰고 같은 음량으로 비교하세요.',
      uses: ['로컬 트랙 자르기와 믹싱', '목소리에 섞인 실내 소음 줄이기', '녹취록을 수정해 음성 편집'],
    },
    research: {
      title: '연구 결과 검증',
      summary: '논문 검색, 근거 비교표, 인용 확인을 통해 연구 질문을 서로 다른 각도에서 살펴보세요.',
      check: '주장 하나를 고르세요. 인용하기 전에 원 논문에서 표본, 연구 방법, 결과를 확인하세요.',
      uses: ['질문에 맞는 논문 찾기', '연구 방법과 결과 비교', '맥락에 맞게 인용문 읽기'],
    },
    coding: {
      title: '코딩 도우미',
      summary:
        '편집기에서 변경 사항을 추적하거나 풀 리퀘스트를 검토하거나 터미널 명령을 승인하는 등 도움이 필요한 단계를 고르세요.',
      check:
        '임시 브랜치에서 작은 수정 하나를 요청하세요. 병합하기 전에 변경 내역을 살펴보고 관련 테스트를 실행하세요.',
      uses: ['프로젝트 내 여러 파일 수정', '편집기 제안과 풀 리퀘스트 검토', '에이전트 작업을 하나씩 검토'],
    },
    prototyping: {
      title: '화면 프로토타입',
      summary:
        '어떤 피드백을 받고 싶은지에 따라 간단한 스케치, 화면을 연결한 프로토타입, 자동 생성한 초안 중에서 고르세요.',
      check:
        '팀원에게 과제 하나를 주고 어디서 망설이는지 살펴보세요. 색상을 다듬기 전에 사용 흐름부터 개선하세요.',
      uses: ['빠른 공동 스케치', '클릭으로 이어지는 화면 흐름', '요구사항을 바탕으로 화면 초안 만들기'],
    },
    graphics: {
      title: '그래픽과 아이콘',
      summary: '사진 보정, 정교한 벡터 경로 편집, 일러스트 시리즈 생성에 맞는 도구를 각각 살펴보세요.',
      check:
        '아이콘을 작은 크기와 큰 크기로 내보내세요. 가장자리와 투명 영역을 확인하고 경로를 계속 편집할 수 있는지 살펴보세요.',
      uses: ['픽셀 편집과 마스크 작업', '편집 가능한 SVG 경로', '일러스트 스타일 탐색'],
    },
    recording: {
      title: '화면 녹화',
      summary: '화면 시연 영상을 선명하게 녹화하고 실수한 부분을 편집한 다음 공유할 파일을 압축하세요.',
      check:
        '마이크를 켜고 10초간 녹화하세요. 압축 후에도 작은 글씨가 읽히고 개인 알림이 보이지 않는지 확인하세요.',
      uses: ['화면과 마이크 동시 녹화', '말이 끊긴 구간 잘라내기와 제목 추가', '완성된 녹화 파일 압축'],
    },
  },
  ja: {
    captions: {
      title: '動画に字幕をつける',
      summary: '単独の字幕ファイル、編集可能な字幕トラック、SNS 向けの装飾字幕から必要な形式を選びます。',
      check: '人名と間を含む30秒の動画で、名前の表記を確認し、音を消してタイミングをチェックします。',
      uses: ['ローカルで文字起こしと SRT 出力', 'タイムラインで表示時間を調整', '短い動画の字幕を装飾'],
    },
    slides: {
      title: 'スライドを作る',
      summary:
        '手元のファイル、構成案、デザインテンプレートのどこから始めるか、後で誰が編集するかを考えて選びます。',
      check: '2枚作り、書き出した資料を本番のパソコンで開いてフォント、グラフ、改行を確認します。',
      uses: ['Impress でオフライン編集', '構成案からスライドを作成', 'レイアウトとチーム用のテンプレート'],
    },
    podcast: {
      title: 'ポッドキャスト編集',
      summary: '録音を聞き、波形の編集、音声のノイズ除去、文字起こしからの編集のどれが必要かを判断します。',
      check: '原音を残し、小声と大声の部分を処理して、音量をそろえた上でヘッドホンで比較します。',
      uses: ['手元の音声トラックを編集・ミックス', '音声に混じる環境音を軽減', '文章の編集で会話をカット'],
    },
    research: {
      title: '研究結果の検証',
      summary: '論文を探す、根拠を表で比較する、引用文脈を調べる。それぞれの目的に合わせて使い分けます。',
      check: '主張を一つ選び、引用する前に論文の原文で対象、手法、結果を確かめます。',
      uses: ['問いに沿って論文を検索', '研究手法と結果を比較', '引用箇所の文脈を確認'],
    },
    coding: {
      title: '開発アシスタント',
      summary:
        'エディターでの変更、プルリクエストの確認、ターミナルの操作承認から支援が欲しい場面を選びます。',
      check: '作業用のブランチで小さな修正を一つだけ依頼し、差分とテスト結果を確認してからマージします。',
      uses: ['複数ファイルの変更', 'コード補完とプルリクエストの確認', 'エージェントの操作を一つずつ確認'],
    },
    prototyping: {
      title: '画面の試作',
      summary:
        '大まかなスケッチ、画面をつないだ試作品、生成された下書きのうち、欲しい意見に合うものを選びます。',
      check: '同僚に一つの操作を頼み、どこで迷うかを観察します。配色を詰める前に流れを見直します。',
      uses: ['共同で素早くスケッチ', 'クリックできる画面遷移', '要件から画面の初稿を作成'],
    },
    graphics: {
      title: '画像とアイコン',
      summary: '写真の補正、ベクターパスの調整、統一感のあるイラストの作成では必要な機能が異なります。',
      check: 'アイコンを大小2サイズで書き出し、輪郭、透過部分、パスの再編集を確認します。',
      uses: ['ピクセル編集とマスク', '編集できる SVG パスの作成', 'イラストのスタイルを探る'],
    },
    recording: {
      title: '画面収録',
      summary: '鮮明な映像と音声を録り、失敗した部分をカットし、納品用に圧縮する3段階を想定します。',
      check:
        'マイクをオンにして10秒録画し、圧縮後も小さな字が読めるか、個人的な通知が映っていないかを確認します。',
      uses: ['画面とマイク音声を同時収録', '間をカットしてタイトルを追加', '完成した動画を圧縮'],
    },
  },
  fr: {
    captions: {
      title: 'Sous-titres vidéo',
      summary:
        'Choisissez entre un fichier de sous-titres séparé, une piste modifiable et des sous-titres personnalisés pour les réseaux sociaux.',
      check:
        'Prenez un extrait de 30 secondes avec un nom propre et une pause. Vérifiez l’orthographe, puis regardez la vidéo sans le son pour contrôler la synchronisation.',
      uses: [
        'Transcription locale et export SRT',
        'Réglage du minutage sur la timeline',
        'Mise en forme des sous-titres de vidéos courtes',
      ],
    },
    slides: {
      title: 'Présentations',
      summary:
        'Selon ce que votre équipe doit modifier, partez d’un fichier de présentation local, d’un plan ou d’un modèle graphique.',
      check:
        'Créez deux diapositives et ouvrez le fichier exporté sur l’ordinateur de présentation. Vérifiez les polices, les graphiques et les sauts de ligne.',
      uses: [
        'Travail hors ligne dans Impress',
        'Création de diapositives à partir d’un plan',
        'Mise en page et modèles d’équipe',
      ],
    },
    podcast: {
      title: 'Montage de podcasts',
      summary:
        'Écoutez l’enregistrement pour choisir entre un éditeur de formes d’onde, un outil de nettoyage de la voix et un éditeur de transcription.',
      check:
        'Conservez l’original. Traitez un passage calme et un passage fort, puis comparez-les au casque à volume égal.',
      uses: [
        'Découpe et mixage de pistes locales',
        'Réduction du bruit ambiant sur les voix',
        'Montage de la voix à partir du texte',
      ],
    },
    research: {
      title: 'Vérification des études',
      summary:
        'La recherche d’articles, un tableau de synthèse des résultats et la vérification des citations éclairent chacun un aspect de votre question de recherche.',
      check:
        'Choisissez une affirmation. Vérifiez l’échantillon, la méthode et les résultats dans l’article original avant de le citer.',
      uses: [
        'Recherche d’articles sur une question',
        'Comparaison des méthodes et des résultats',
        'Lecture des citations en contexte',
      ],
    },
    coding: {
      title: 'Assistants de code',
      summary:
        'Choisissez où vous souhaitez obtenir de l’aide pour suivre les modifications dans l’éditeur, relire une pull request ou valider des commandes dans le terminal.',
      check:
        'Utilisez une branche temporaire. Demandez une petite correction, examinez les différences et lancez les tests pertinents avant de fusionner.',
      uses: [
        'Modifications dans plusieurs fichiers du projet',
        'Suggestions dans l’éditeur et pull requests',
        'Vérification de chaque action de l’agent',
      ],
    },
    prototyping: {
      title: 'Prototypes d’interface',
      summary:
        'Selon les retours souhaités, partez d’un croquis, d’un prototype aux écrans reliés ou d’une première maquette générée.',
      check:
        'Confiez une tâche à un collègue et observez ses hésitations. Revoyez le parcours avant d’affiner les couleurs.',
      uses: [
        'Croquis rapides à plusieurs',
        'Parcours interactifs cliquables',
        'Création de maquettes à partir d’un brief',
      ],
    },
    graphics: {
      title: 'Images et icônes',
      summary:
        'La retouche photo, le dessin vectoriel précis et la génération d’une série d’illustrations demandent des outils différents.',
      check:
        'Exportez une icône en petit et en grand format. Contrôlez les contours et la transparence, puis vérifiez que les tracés restent modifiables.',
      uses: [
        'Retouche de pixels et masques',
        'Tracés SVG modifiables',
        'Exploration de styles d’illustration',
      ],
    },
    recording: {
      title: 'Capture d’écran vidéo',
      summary:
        'Une démonstration à l’écran se prépare en trois étapes. Enregistrez une prise nette, coupez les erreurs et compressez le fichier final pour le partager.',
      check:
        'Enregistrez dix secondes avec votre micro. Vérifiez que les petits caractères restent lisibles après compression et que les notifications privées sont masquées.',
      uses: [
        'Capture de l’écran et du micro',
        'Suppression des pauses et ajout de titres',
        'Compression de la vidéo finale',
      ],
    },
  },
  de: {
    captions: {
      title: 'Videountertitel',
      summary:
        'Wähle zwischen einer separaten Untertiteldatei, einer bearbeitbaren Untertitelspur und individuell gestalteten Untertiteln für Social Media.',
      check:
        'Teste einen 30-Sekunden-Clip mit einem Namen und einer Pause. Prüfe die Schreibweise und spiele den Clip dann ohne Ton ab, um das Timing zu kontrollieren.',
      uses: [
        'Lokale Transkription und SRT-Export',
        'Timing auf der Zeitleiste anpassen',
        'Untertitel für kurze Clips gestalten',
      ],
    },
    slides: {
      title: 'Präsentationen',
      summary:
        'Starte mit einer lokalen Präsentationsdatei, einer Gliederung oder einer Designvorlage, je nachdem, was dein Team bearbeiten möchte.',
      check:
        'Erstelle zwei Folien und öffne die exportierte Datei auf dem Präsentationsrechner. Prüfe Schriftarten, Diagramme und Zeilenumbrüche.',
      uses: [
        'Offline in Impress arbeiten',
        'Aus einer Gliederung Folien erstellen',
        'Layouts und Teamvorlagen',
      ],
    },
    podcast: {
      title: 'Podcast-Schnitt',
      summary:
        'Hör dir die Aufnahme an und entscheide, ob du einen Wellenformeditor, ein Werkzeug zur Sprachverbesserung oder einen Transkripteditor brauchst.',
      check:
        'Bewahre das Original auf. Bearbeite eine leise und eine laute Passage und vergleiche sie anschließend bei gleicher Lautstärke über Kopfhörer.',
      uses: [
        'Lokale Tonspuren schneiden und mischen',
        'Hintergrundgeräusche bei Sprachaufnahmen reduzieren',
        'Sprache über das Transkript schneiden',
      ],
    },
    research: {
      title: 'Studien prüfen',
      summary:
        'Die Artikelsuche, eine Evidenztabelle und die Prüfung von Zitaten beleuchten unterschiedliche Aspekte deiner Forschungsfrage.',
      check:
        'Wähle eine Aussage aus. Prüfe Stichprobe, Methode und Ergebnis in der Originalstudie, bevor du sie zitierst.',
      uses: [
        'Studien zu einer Frage finden',
        'Methoden und Ergebnisse vergleichen',
        'Zitate im Kontext lesen',
      ],
    },
    coding: {
      title: 'Programmierassistenten',
      summary:
        'Wähle, wo du Unterstützung brauchst. Du kannst Änderungen im Editor nachverfolgen, einen Pull Request prüfen oder einzelne Terminalbefehle freigeben.',
      check:
        'Arbeite in einem temporären Branch. Lass einen kleinen Fehler beheben, prüfe den Diff und führe vor dem Merge die passenden Tests aus.',
      uses: [
        'Mehrere Projektdateien ändern',
        'Vorschläge im Editor und Pull Requests',
        'Einzelne Agentenaktionen prüfen',
      ],
    },
    prototyping: {
      title: 'UI-Prototypen',
      summary:
        'Starte mit einer groben Skizze, einem verknüpften Prototyp oder einem generierten Entwurf. Entscheide danach, welches Feedback du brauchst.',
      check:
        'Gib einer Person aus deinem Team eine Aufgabe und beobachte, wo sie zögert. Überarbeite zuerst den Ablauf und verfeinere dann die Farben.',
      uses: [
        'Schnell gemeinsam skizzieren',
        'Klickbare Abläufe gestalten',
        'Ansichten aus einer Beschreibung entwerfen',
      ],
    },
    graphics: {
      title: 'Grafiken und Symbole',
      summary:
        'Fotoretusche, präzise Vektorpfade und die Erstellung einer Illustrationsserie erfordern unterschiedliche Werkzeuge.',
      check:
        'Exportiere ein Symbol in einer kleinen und einer großen Version. Prüfe die Kanten und die Transparenz und teste, ob die Pfade noch bearbeitbar sind.',
      uses: [
        'Pixel bearbeiten und Masken erstellen',
        'Bearbeitbare SVG-Pfade',
        'Illustrationsstile ausprobieren',
      ],
    },
    recording: {
      title: 'Bildschirmaufnahmen',
      summary:
        'Eine Bildschirmdemo entsteht in drei Schritten. Nimm eine klare Szene auf, schneide Fehler heraus und komprimiere die fertige Datei für die Weitergabe.',
      check:
        'Nimm zehn Sekunden mit Mikrofon auf. Prüfe, ob kleine Schrift nach der Komprimierung lesbar bleibt und private Benachrichtigungen ausgeblendet sind.',
      uses: [
        'Bildschirm und Mikrofon aufnehmen',
        'Pausen entfernen und Titel einfügen',
        'Fertige Aufnahme komprimieren',
      ],
    },
  },
  ru: {
    captions: {
      title: 'Субтитры к видео',
      summary:
        'Выберите нужный формат работы. Можно получить отдельный файл, отредактировать дорожку субтитров или оформить текст для ролика в соцсетях.',
      check:
        'Возьмите отрывок на 30 секунд, где звучит имя и есть пауза. Проверьте написание имени, затем выключите звук и оцените, вовремя ли появляются субтитры.',
      uses: [
        'Локальная расшифровка и экспорт в SRT',
        'Настройка времени на монтажной шкале',
        'Оформление субтитров для коротких роликов',
      ],
    },
    slides: {
      title: 'Презентации',
      summary:
        'Начните с локального файла, плана доклада или готового шаблона. Выбор зависит от того, что ваша команда хочет отредактировать.',
      check:
        'Создайте два слайда и откройте экспортированный файл на компьютере для показа. Проверьте шрифты, диаграммы и переносы строк.',
      uses: ['Работа без интернета в Impress', 'Создание слайдов по плану', 'Макеты и шаблоны для команды'],
    },
    podcast: {
      title: 'Монтаж подкастов',
      summary:
        'Послушайте запись и решите, что вам нужно для работы с ней. Можно редактировать звуковую волну, очищать голос от шума или править расшифровку.',
      check:
        'Сохраните оригинал. Обработайте тихий и громкий фрагменты и сравните их в наушниках при одинаковой громкости.',
      uses: [
        'Нарезка и сведение локальных дорожек',
        'Уменьшение фонового шума в записи речи',
        'Монтаж речи по тексту',
      ],
    },
    research: {
      title: 'Проверка исследований',
      summary:
        'Поиск статей, таблица доказательств и проверка цитат помогают рассмотреть разные стороны исследовательского вопроса.',
      check:
        'Выберите одно утверждение. Прежде чем сослаться на него, проверьте выборку, метод и результат в исходной статье.',
      uses: ['Поиск статей по вопросу', 'Сравнение методов и результатов', 'Чтение цитат в контексте'],
    },
    coding: {
      title: 'Помощники для кода',
      summary:
        'Выберите, где нужна помощь. Можно проследить изменения в редакторе, проверить пул-реквест или подтвердить отдельные команды в терминале.',
      check:
        'Создайте временную ветку и попросите внести одну небольшую правку. Перед слиянием проверьте изменения и запустите нужные тесты.',
      uses: [
        'Изменения в нескольких файлах проекта',
        'Подсказки в редакторе и проверка пул-реквестов',
        'Проверка каждого действия агента',
      ],
    },
    prototyping: {
      title: 'Прототипы интерфейсов',
      summary:
        'Подумайте, какие отзывы вам нужны. Начните с наброска, прототипа с переходами между экранами или автоматически созданного черновика.',
      check:
        'Дайте коллеге одну задачу и понаблюдайте, на каком шаге возникнут заминки. Исправьте порядок действий, прежде чем подбирать цвета.',
      uses: [
        'Быстрые совместные наброски',
        'Интерактивные переходы между экранами',
        'Черновики экранов по описанию',
      ],
    },
    graphics: {
      title: 'Графика и значки',
      summary:
        'Для ретуши фотографий, точной правки векторных контуров и создания серии иллюстраций нужны разные инструменты.',
      check:
        'Экспортируйте значок в маленьком и большом размерах. Проверьте края, прозрачность и возможность редактировать контуры после экспорта.',
      uses: ['Правка пикселей и работа с масками', 'Редактируемые контуры SVG', 'Подбор стиля иллюстраций'],
    },
    recording: {
      title: 'Запись экрана',
      summary:
        'Для демонстрации запишите чёткое видео с экрана, вырежьте ошибки и сожмите готовый файл для отправки.',
      check:
        'Запишите 10 секунд с включённым микрофоном. Проверьте, читается ли мелкий текст после сжатия и скрыты ли личные уведомления.',
      uses: [
        'Запись экрана и звука с микрофона',
        'Удаление пауз и добавление титров',
        'Сжатие готовой записи',
      ],
    },
  },
  es: {
    captions: {
      title: 'Subtítulos de vídeo',
      summary:
        'Elige entre un archivo de subtítulos independiente, una pista editable y subtítulos personalizables para vídeos en redes sociales.',
      check:
        'Prueba con un vídeo de 30 segundos que incluya un nombre y una pausa. Revisa la ortografía y reproduce el vídeo sin sonido para comprobar la sincronización.',
      uses: [
        'Transcribir en local y exportar a SRT',
        'Ajustar los tiempos en la línea de tiempo',
        'Dar estilo a los subtítulos de vídeos cortos',
      ],
    },
    slides: {
      title: 'Presentaciones',
      summary:
        'Puedes partir de un archivo local, un esquema o una plantilla visual según lo que necesite editar tu equipo.',
      check:
        'Crea dos diapositivas y abre el archivo exportado en el ordenador que usarás para presentar. Revisa las fuentes, los gráficos y los saltos de línea.',
      uses: [
        'Trabajar sin conexión en Impress',
        'Convertir un esquema en diapositivas',
        'Diseñar diapositivas y plantillas de equipo',
      ],
    },
    podcast: {
      title: 'Edición de pódcast',
      summary:
        'Escucha la grabación para decidir si necesitas editar la forma de onda, limpiar la voz o trabajar sobre la transcripción.',
      check:
        'Guarda el original. Procesa un fragmento de voz baja y otro de voz alta. Escúchalos con auriculares al mismo volumen y compara los resultados.',
      uses: [
        'Cortar y mezclar pistas locales',
        'Reducir el ruido de fondo en la voz',
        'Editar el audio a través del texto',
      ],
    },
    research: {
      title: 'Revisión de estudios',
      summary:
        'La búsqueda de artículos, las tablas de evidencias y la revisión de citas ayudan a responder distintos aspectos de una pregunta de investigación.',
      check:
        'Elige una afirmación. Antes de citar el estudio original, comprueba la muestra, el método y los resultados en el artículo.',
      uses: [
        'Buscar estudios sobre una pregunta',
        'Comparar métodos y resultados',
        'Leer las citas en contexto',
      ],
    },
    coding: {
      title: 'Asistentes de programación',
      summary:
        'Elige dónde quieres ayuda. Puedes seguir los cambios en el editor, revisar un pull request o aprobar acciones en el terminal.',
      check:
        'Crea una rama de prueba. Pide un cambio pequeño, revisa las diferencias y ejecuta las pruebas pertinentes antes de fusionar la rama.',
      uses: [
        'Modificar varios archivos del proyecto',
        'Recibir sugerencias en el editor y revisar pull requests',
        'Revisar cada acción del agente',
      ],
    },
    prototyping: {
      title: 'Prototipos de interfaz',
      summary:
        'Empieza con un boceto, un prototipo con pantallas enlazadas o un borrador generado según los comentarios que quieras obtener.',
      check:
        'Pide a alguien del equipo que haga una tarea y observa dónde duda. Ajusta el flujo antes de afinar los colores.',
      uses: [
        'Hacer bocetos rápidos en equipo',
        'Crear flujos interactivos',
        'Generar pantallas a partir de una descripción',
      ],
    },
    graphics: {
      title: 'Gráficos e iconos',
      summary:
        'Retocar fotos, trazar curvas vectoriales precisas y generar una serie de ilustraciones son tareas que requieren herramientas distintas.',
      check:
        'Exporta un icono en tamaño pequeño y grande. Revisa los bordes y la transparencia y comprueba si puedes seguir editando los trazados.',
      uses: ['Editar píxeles y crear máscaras', 'Editar trazados SVG', 'Explorar estilos de ilustración'],
    },
    recording: {
      title: 'Grabación de pantalla',
      summary:
        'Para preparar una demostración, graba la pantalla con nitidez, elimina los errores y comprime el archivo final para enviarlo.',
      check:
        'Graba diez segundos con el micrófono activado. Tras comprimir el vídeo, comprueba que se lea el texto pequeño y que no se vean notificaciones privadas.',
      uses: [
        'Grabar la pantalla y el micrófono',
        'Recortar pausas y añadir títulos',
        'Comprimir la grabación final',
      ],
    },
  },
  pt: {
    captions: {
      title: 'Legendas para vídeos',
      summary:
        'Escolha entre um arquivo de legendas separado, uma faixa editável e legendas personalizáveis para vídeos nas redes sociais.',
      check:
        'Teste um trecho de 30 segundos que inclua um nome e uma pausa. Confira a grafia e reproduza o vídeo sem som para verificar a sincronização.',
      uses: [
        'Transcrever localmente e exportar em SRT',
        'Ajustar a sincronização na linha do tempo',
        'Estilizar legendas de vídeos curtos',
      ],
    },
    slides: {
      title: 'Apresentações',
      summary:
        'Comece com um arquivo local, um roteiro ou um modelo visual, dependendo do que a equipe precisa editar.',
      check:
        'Crie dois slides e abra o arquivo exportado no computador que usará na apresentação. Confira as fontes, os gráficos e as quebras de linha.',
      uses: [
        'Trabalhar offline no Impress',
        'Transformar um roteiro em slides',
        'Criar layouts e modelos para a equipe',
      ],
    },
    podcast: {
      title: 'Edição de podcasts',
      summary:
        'Ouça a gravação para decidir se precisa editar a forma de onda, limpar o áudio da voz ou trabalhar com a transcrição.',
      check:
        'Guarde o original. Processe um trecho baixo e outro alto. Ouça os dois com fones de ouvido no mesmo volume e compare os resultados.',
      uses: ['Cortar e mixar faixas locais', 'Reduzir o ruído ambiente na fala', 'Editar a fala pelo texto'],
    },
    research: {
      title: 'Verificação de pesquisas',
      summary:
        'A busca de artigos, as tabelas de evidências e a conferência de citações ajudam a responder a diferentes aspectos de uma questão de pesquisa.',
      check:
        'Escolha uma afirmação. Confira a amostra, o método e os resultados no artigo original antes de citá-lo.',
      uses: ['Buscar artigos sobre uma questão', 'Comparar métodos e resultados', 'Ler citações em contexto'],
    },
    coding: {
      title: 'Assistentes de programação',
      summary:
        'Escolha onde quer ajuda. Você pode acompanhar alterações no editor, revisar um pull request ou aprovar ações no terminal.',
      check:
        'Crie uma branch de teste. Peça uma pequena correção, revise as alterações e rode os testes pertinentes antes de fazer o merge.',
      uses: [
        'Alterar vários arquivos do projeto',
        'Receber sugestões no editor e revisar pull requests',
        'Revisar cada ação do agente',
      ],
    },
    prototyping: {
      title: 'Protótipos de interface',
      summary:
        'Comece com um esboço, um protótipo com telas interligadas ou uma primeira versão gerada, conforme o tipo de feedback que você procura.',
      check:
        'Peça a alguém da equipe que realize uma tarefa e observe em que ponto surge a dúvida. Ajuste o fluxo antes de refinar as cores.',
      uses: [
        'Esboçar ideias em equipe rapidamente',
        'Criar fluxos clicáveis',
        'Gerar telas a partir de uma descrição',
      ],
    },
    graphics: {
      title: 'Gráficos e ícones',
      summary:
        'Retocar fotos, criar traçados vetoriais precisos e gerar um conjunto de ilustrações são tarefas que pedem ferramentas diferentes.',
      check:
        'Exporte um ícone em tamanho pequeno e grande. Confira as bordas, a transparência e se os traçados continuam editáveis.',
      uses: ['Editar pixels e aplicar máscaras', 'Editar traçados SVG', 'Explorar estilos de ilustração'],
    },
    recording: {
      title: 'Gravação de tela',
      summary:
        'Para preparar uma demonstração, grave a tela com nitidez, corte os erros e comprima o arquivo final para enviar.',
      check:
        'Grave dez segundos com o microfone ligado. Depois da compressão, confira se o texto pequeno continua legível e se as notificações privadas estão ocultas.',
      uses: [
        'Gravar a tela e o microfone',
        'Cortar pausas e adicionar títulos',
        'Comprimir a gravação final',
      ],
    },
  },
} as const satisfies Record<
  Lang,
  Record<Topic, { title: string; summary: string; check: string; uses: readonly [string, string, string] }>
>
