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
      'zh-tw': {
        tagline: '對照長文的不同版本，找出觀點變化，再逐段修改草稿。',
        description:
          '把任務說明和兩版文檔一起交給 Claude，請它先標出結論有變化的段落，再用 Artifacts 在對話旁修改正文。適合審閱報告和長文，定稿前需逐一核對原文引語。',
      },
      ko: {
        tagline: '긴 문서의 두 초안을 비교하고 단락별로 다듬기',
        description:
          'Claude에 작업 지침과 초안 두 개를 건네고 의미가 달라진 부분을 짚어 달라고 하세요. 대화 옆에 Artifacts를 열어 단락별로 수정하고, 인용문은 공개 전에 원문과 일일이 대조하세요.',
      },
      fr: {
        tagline: 'Structurez de longs textes et comparez leurs versions.',
        description:
          'Confiez à Claude vos consignes et deux versions du texte. Demandez-lui de signaler les changements de sens, puis retravaillez le document section par section. Avec Artifacts, le brouillon reste visible à côté de la conversation. Vérifiez chaque citation dans l’original avant publication.',
      },
      de: {
        tagline: 'Lange Texte strukturieren und Fassungen vergleichen.',
        description:
          'Geben Sie Claude die Aufgabenstellung und zwei Entwürfe. Lassen Sie Sinnänderungen markieren und überarbeiten Sie den Text Abschnitt für Abschnitt. Mit Artifacts bleibt der Entwurf neben dem Chat sichtbar. Prüfen Sie vor der Veröffentlichung jedes Zitat am Original.',
      },
      ru: {
        tagline: 'Сравнение версий и правка длинных текстов',
        description:
          'Передайте Claude задание и два черновика. Попросите отметить, где изменился смысл, и правьте текст по разделам. В Artifacts рабочая версия открывается рядом с чатом. Перед публикацией сверьте каждую цитату с оригиналом.',
      },
      es: {
        tagline: 'Compara versiones y organiza documentos extensos.',
        description:
          'Dale a Claude las instrucciones y dos borradores. Pídele que marque los cambios de sentido y revisa una sección a la vez. Con Artifacts puedes trabajar en el texto junto al chat. Antes de publicar, coteja cada cita con el original.',
      },
      pt: {
        tagline: 'Organize textos longos e compare versões de um documento.',
        description:
          'Envie ao Claude as instruções e dois rascunhos. Peça que aponte mudanças de sentido e revise uma seção por vez. Com o recurso Artifacts, o texto fica aberto ao lado da conversa. Confira cada citação no original antes de publicar.',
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
      'zh-tw': {
        tagline: '把筆記和截圖放進同一段對話，從選題構思一路改到成稿。',
        description:
          '上傳產品截圖和功能筆記，讓 ChatGPT 先提出三個發佈文案角度。選定目標讀者後，再調整標題與示例。涉及具體數據時可讓它搜索網頁，並打開來源檢查表述是否準確。',
      },
      ko: {
        tagline: '파일과 이미지를 보며 아이디어 구상부터 퇴고까지',
        description:
          '메모나 스크린샷을 올리고 출시 소식을 전할 세 가지 관점을 요청하세요. 하나를 골라 독자에 맞게 다듬으세요. 사실을 언급한 대목은 웹 출처를 받아 링크의 내용이 문장을 뒷받침하는지 확인하세요.',
      },
      fr: {
        tagline: 'Trouvez des idées, rédigez et révisez à partir de fichiers et d’images.',
        description:
          'Partez de notes ou d’une capture d’écran. Demandez trois angles pour annoncer un lancement, puis adaptez celui que vous retenez au public visé. Pour les faits avancés, demandez des sources en ligne et vérifiez que les pages citées confirment vos propos.',
      },
      de: {
        tagline: 'Ideen sammeln, schreiben und im Chat mit Bildern und Dateien arbeiten.',
        description:
          'Beginnen Sie mit ein paar Notizen oder einem Bildschirmfoto. Lassen Sie sich drei Ansätze für einen Beitrag zur Produkteinführung vorschlagen und passen Sie einen davon an Ihre Zielgruppe an. Fragen Sie bei Sachangaben nach Onlinequellen und prüfen Sie, ob die verlinkten Seiten die Aussagen belegen.',
      },
      ru: {
        tagline: 'От первых идей до правки текста в одном чате',
        description:
          'Приложите заметки или снимок экрана. Попросите предложить три подхода к публикации о запуске, выберите один и адаптируйте текст под аудиторию. Для проверки фактов запросите ссылки и убедитесь, что источники подтверждают формулировки.',
      },
      es: {
        tagline: 'Escribe y revisa textos con archivos e imágenes en el chat.',
        description:
          'Empieza con notas sueltas o una captura. Pide tres enfoques para anunciar un lanzamiento, elige uno y adáptalo a tu público. Para contrastar los datos, solicita fuentes web y comprueba que respalden lo escrito.',
      },
      pt: {
        tagline: 'Explore ideias e revise textos com arquivos e imagens no chat.',
        description:
          'Comece com anotações ou uma captura de tela. Peça três abordagens para um post de lançamento, escolha uma e ajuste o texto ao público. Para conferir os fatos, solicite fontes da web e veja se os links sustentam o que foi escrito.',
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
      'zh-tw': {
        tagline: '用連續追問縮小搜索範圍，沿著引用回到原始網頁查證。',
        description:
          '先寫清問題和時間範圍，再追問兩個方案的差異。打開回答中的編號連結，區分官方公告和二手解讀。引用頁與話題相關，也可能只支持段落中的部分結論。',
      },
      ko: {
        tagline: '웹 검색 결과에서 주장의 원출처 찾기',
        description:
          '기간을 정한 구체적인 질문을 한 뒤 두 선택지를 비교해 달라고 하세요. 번호가 붙은 출처를 열어 최초 발표와 해설을 구분하세요. 관련 자료라도 답변의 모든 주장을 뒷받침하지는 않을 수 있습니다.',
      },
      fr: {
        tagline: 'Recherchez sur le Web et remontez aux sources citées.',
        description:
          'Posez une question précise en indiquant une période, puis affinez la recherche pour comparer deux options. Ouvrez les références numérotées pour distinguer les annonces originales des commentaires. Même pertinente, une source ne confirme pas forcément chaque affirmation de la réponse.',
      },
      de: {
        tagline: 'Im Web recherchieren und Aussagen bis zur Quelle zurückverfolgen.',
        description:
          'Stellen Sie eine konkrete Frage mit Zeitrahmen und lassen Sie anschließend zwei Optionen vergleichen. Öffnen Sie die nummerierten Quellen, um Originalmeldungen von Kommentaren zu unterscheiden. Auch eine passende Quelle belegt nicht unbedingt jede Aussage der Antwort.',
      },
      ru: {
        tagline: 'Поиск в интернете с выходом на первоисточники',
        description:
          'Задайте узкий вопрос, укажите период и затем попросите сравнить два варианта. Откройте ссылки под номерами и отделите исходные сообщения от комментариев. Даже подходящий по теме источник может подтверждать лишь часть ответа.',
      },
      es: {
        tagline: 'Busca en la web y consulta las fuentes de cada respuesta.',
        description:
          'Haz una pregunta concreta con un intervalo de fechas y luego compara dos opciones. Abre las referencias numeradas para distinguir los anuncios originales de los comentarios. Una fuente pertinente puede respaldar solo una parte de la respuesta.',
      },
      pt: {
        tagline: 'Pesquise na web e consulte as fontes de cada resposta.',
        description:
          'Faça uma pergunta específica com um intervalo de datas. Em seguida, peça uma comparação entre duas opções. Abra as referências numeradas para separar anúncios oficiais de comentários. Uma fonte relevante pode sustentar apenas parte da resposta.',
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
      'zh-tw': {
        tagline: '讓 Google 的多模態助手交叉檢查文檔、圖片與數據。',
        description:
          '同時提供一張圖表和對應的分析報告，請 Gemini 找出文字結論與數據不一致的地方，並按頁碼列成表格。密集圖表上的小字可能識別有誤，需要回看原圖。',
      },
      ko: {
        tagline: '글과 이미지, 첨부 문서의 내용을 한눈에 비교하기',
        description:
          '도표와 보고서를 함께 올리고 설명과 수치가 어긋나는 곳을 찾아 달라고 하세요. 쪽수를 포함한 표로 정리하면 원문을 확인하기 쉽습니다. 복잡한 도표의 작은 글씨는 잘못 읽을 수 있습니다.',
      },
      fr: {
        tagline: 'Comparez textes, images et fichiers avec l’assistant de Google.',
        description:
          'Joignez un graphique et le rapport associé. Demandez à Gemini de relever les écarts entre le texte et les chiffres dans un tableau indiquant les pages à vérifier. Sur un graphique dense, les petites légendes peuvent être mal interprétées.',
      },
      de: {
        tagline: 'Texte, Bilder und Dateien mit Googles KI-Assistenten vergleichen.',
        description:
          'Fügen Sie ein Diagramm und den zugehörigen Bericht an. Bitten Sie Gemini, Widersprüche zwischen Text und Zahlen in einer Tabelle mit Seitenangaben aufzulisten. Kontrollieren Sie die Fundstellen, besonders kleine Beschriftungen in dichten Diagrammen.',
      },
      ru: {
        tagline: 'Сопоставление текста, изображений и файлов',
        description:
          'Приложите график и отчёт к нему. Попросите Gemini найти расхождения между цифрами и выводами и составить таблицу с номерами страниц для проверки. Мелкие подписи на сложных графиках программа может прочитать неверно.',
      },
      es: {
        tagline: 'Compara archivos, imágenes y textos con el asistente de Google.',
        description:
          'Adjunta un gráfico y su informe. Pide a Gemini que reúna en una tabla las discrepancias entre el texto y las cifras e indique la página de cada una. Comprueba las etiquetas pequeñas de los gráficos más densos.',
      },
      pt: {
        tagline: 'Compare textos, imagens e arquivos com o assistente do Google.',
        description:
          'Anexe um gráfico e o relatório correspondente. Peça ao Gemini uma tabela com as divergências entre o texto e os números e as páginas em que aparecem. Confira os rótulos pequenos de gráficos com muita informação.',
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
      'zh-tw': {
        tagline: '用風格參考圖和多輪變體，探索概念插畫的構圖與質感。',
        description:
          '寫清畫面主體，加入風格參考圖後生成多組構圖。選一張繼續做變體，適合為項目建立情緒板或確定插畫方向。需要精確還原的文字與標識，建議留到排版軟體中添加。',
      },
      ko: {
        tagline: '참고 이미지로 화풍과 구도 탐색하기',
        description:
          '대상을 묘사하고 스타일 참고 이미지를 더해 구도를 여러 개 만들어 보세요. 마음에 드는 결과를 골라 분위기를 유지하며 변형해 보세요. 콘셉트 아트나 무드 보드에 유용합니다. 정확한 글자 배치는 디자인 도구에서 마무리하세요.',
      },
      fr: {
        tagline: 'Explorez plusieurs pistes visuelles à partir d’un style de référence.',
        description:
          'Décrivez le sujet, ajoutez une référence de style et générez plusieurs compositions. Déclinez la plus réussie sans changer de direction artistique. Cette approche convient aux recherches graphiques et aux planches d’inspiration. Pour un lettrage précis, ajoutez le texte dans un éditeur graphique.',
      },
      de: {
        tagline: 'Bildideen mit Stilvorlagen und Varianten entwickeln.',
        description:
          'Beschreiben Sie ein Motiv, ergänzen Sie eine Stilvorlage und erstellen Sie mehrere Kompositionen. Variieren Sie den stärksten Entwurf im gleichen Stil. Das eignet sich für Konzeptzeichnungen und Moodboards. Setzen Sie präzise Schriftzüge anschließend im Grafikprogramm.',
      },
      ru: {
        tagline: 'Поиск стиля и композиции по образцам',
        description:
          'Опишите объект, приложите образец стиля и создайте несколько композиций. Развивайте лучший вариант, сохраняя общее визуальное решение. Так удобно готовить концепт-арт и доски настроения. Точные надписи добавьте позже в графическом редакторе.',
      },
      es: {
        tagline: 'Explora estilos visuales y variaciones de una imagen.',
        description:
          'Describe el motivo, añade una referencia de estilo y genera varias composiciones. Prueba variantes de la que mejor funcione. Es útil para ilustraciones conceptuales y tableros de inspiración. Ajusta después la tipografía en un editor de diseño.',
      },
      pt: {
        tagline: 'Teste estilos visuais e crie variações de imagens.',
        description:
          'Descreva o tema, forneça uma referência de estilo e gere várias composições. Faça variações da melhor imagem sem perder a identidade visual. A técnica ajuda a criar arte conceitual e painéis de referências. Ajuste a tipografia depois em um editor.',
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
      'zh-tw': {
        tagline: '從界面追蹤代碼調用路徑，藉助程式設計助手協同修改多個文件。',
        description:
          '讓 Cursor 順著一個使用者操作找出涉及的組件、接口與數據層，再提出跨文件修改方案。逐項查看改動，運行相關測試，並在提交前手動走一遍受影響的交互。',
      },
      ko: {
        tagline: '코드 흐름을 따라 여러 파일을 함께 수정하기',
        description:
          '화면에서 시작한 사용자 동작이 데이터에 닿는 경로를 에이전트에게 추적시켜 보세요. 파일별 수정안을 검토하고 관련 테스트를 실행한 뒤 커밋 전 변경 내역을 확인하세요. 빌드가 성공해도 실제 동작이 달라질 수 있습니다.',
      },
      fr: {
        tagline: 'Explorez le code et coordonnez les modifications de plusieurs fichiers.',
        description:
          'Demandez à l’agent de suivre une action depuis l’interface jusqu’à la source des données. Examinez les modifications proposées, lancez les tests pertinents et relisez le diff avant le commit. La compilation peut réussir malgré un changement de comportement.',
      },
      de: {
        tagline: 'Code erkunden und mehrere Dateien aufeinander abgestimmt ändern.',
        description:
          'Lassen Sie den Agenten eine Nutzeraktion von der Oberfläche bis zur Datenquelle verfolgen. Prüfen Sie die vorgeschlagenen Dateiänderungen, führen Sie die passenden Tests aus und lesen Sie vor dem Commit den Diff. Auch nach einem erfolgreichen Build kann sich das Verhalten geändert haben.',
      },
      ru: {
        tagline: 'Поиск по коду и согласованные правки в разных файлах',
        description:
          'Попросите агента проследить путь действия пользователя от интерфейса до источника данных. Изучите изменения в файлах, запустите нужные тесты и проверьте разницу версий перед коммитом. Даже при успешной сборке поведение программы может измениться.',
      },
      es: {
        tagline: 'Sigue el flujo del código y edita varios archivos a la vez.',
        description:
          'Pide al agente que siga una acción desde la interfaz hasta el origen de los datos. Revisa los cambios en cada archivo, ejecuta las pruebas y comprueba las diferencias antes de confirmar. Una compilación correcta puede ocultar cambios de comportamiento.',
      },
      pt: {
        tagline: 'Entenda o código e altere vários arquivos em conjunto.',
        description:
          'Peça ao agente que acompanhe uma ação desde a interface até a fonte dos dados. Revise os arquivos, rode os testes pertinentes e confira as diferenças antes do commit. Mesmo quando a compilação termina sem erros, o comportamento pode mudar.',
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
      'zh-tw': {
        tagline: '從團隊文檔和會議記錄裡找出已定事項，整理成行動清單。',
        description:
          '以項目頁為起點，讓 Notion AI 從會議記錄裡彙總本週決策，附上原始頁面並列出待辦負責人。結果受頁面權限和已連接資訊源限制，未確認的分工仍需團隊核對。',
      },
      ko: {
        tagline: '팀 문서에서 결정 사항과 후속 작업 찾기',
        description:
          '프로젝트 페이지를 바탕으로 주간 보고서를 작성하세요. 회의록에서 결정 사항을 가져오고 출처 링크와 남은 일의 담당자를 적으세요. 작업 공간에서 접근할 수 있는 문서와 연결된 자료에 따라 결과가 달라집니다.',
      },
      fr: {
        tagline: 'Retrouvez les décisions de l’équipe et tirez des tâches de vos notes.',
        description:
          'Partez d’une page de projet pour préparer le bilan de la semaine. Relevez les décisions dans les notes de réunion, ajoutez les liens vers les pages sources et indiquez qui est responsable de chaque tâche en cours. Les résultats dépendent des pages et sources accessibles à l’espace de travail.',
      },
      de: {
        tagline: 'Teambeschlüsse finden und aus Notizen Aufgaben ableiten.',
        description:
          'Nutzen Sie eine Projektseite für den Wochenbericht. Übernehmen Sie Beschlüsse aus Besprechungsnotizen, verlinken Sie die Quellen und nennen Sie für offene Aufgaben die Zuständigen. Die Ergebnisse hängen davon ab, auf welche Seiten und verbundenen Quellen der Arbeitsbereich zugreifen kann.',
      },
      ru: {
        tagline: 'Поиск решений команды и задач в заметках',
        description:
          'Начните еженедельный отчёт со страницы проекта. Соберите решения из записей встреч, добавьте ссылки на источники и перечислите ответственных за открытые задачи. Результат зависит от доступных рабочему пространству страниц и подключённых источников.',
      },
      es: {
        tagline: 'Localiza decisiones del equipo y extrae tareas de las notas.',
        description:
          'Prepara un informe semanal desde la página del proyecto. Recupera acuerdos de las actas, enlaza las páginas originales y asigna un responsable a cada pendiente. Los resultados dependen del acceso del espacio de trabajo a páginas y fuentes conectadas.',
      },
      pt: {
        tagline: 'Encontre decisões da equipe e extraia tarefas das anotações.',
        description:
          'Use a página do projeto para preparar o informe semanal. Recupere decisões nas atas, inclua links para as páginas de origem e indique os responsáveis pelas pendências. O resultado depende das páginas e fontes conectadas às quais o espaço de trabalho tem acesso.',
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
      'zh-tw': {
        tagline: '讓分鏡靜幀動起來，先用短片段試拍主體動作與鏡頭運動。',
        description:
          '以一張分鏡圖固定畫面風格，分別描述人物動作和鏡頭移動。先比較多個短鏡頭的節奏，再決定是否延長片段。剪在一起時留意道具位置和人物細節能否銜接。',
      },
      ko: {
        tagline: '정지 이미지에 움직임을 주고 카메라 동선 시험하기',
        description:
          '스토리보드 한 장을 기준으로 피사체와 카메라가 어떻게 움직일지 설명하세요. 짧은 시안을 비교한 뒤 장면을 늘리세요. 생성한 영상을 이어 붙일 때 세부 묘사와 장면 간 연결을 확인하세요.',
      },
      fr: {
        tagline: 'Animez une image fixe et testez des mouvements de caméra.',
        description:
          'Prenez une image du storyboard comme référence, puis décrivez les mouvements du sujet et de la caméra. Comparez des prises courtes avant de prolonger la séquence. Au montage, vérifiez les détails et les raccords entre les plans générés.',
      },
      de: {
        tagline: 'Standbilder animieren und Kamerafahrten ausprobieren.',
        description:
          'Nutzen Sie ein Bild aus dem Storyboard als Vorlage und beschreiben Sie, wie sich Motiv und Kamera bewegen sollen. Vergleichen Sie kurze Aufnahmen, bevor Sie eine Sequenz verlängern. Achten Sie beim Schnitt auf feine Details und Anschlussfehler.',
      },
      ru: {
        tagline: 'Анимация кадров и пробные движения камеры',
        description:
          'Возьмите за основу кадр раскадровки. Опишите движения объекта и камеры, сравните короткие дубли и затем увеличьте длительность сцены. При монтаже проверьте мелкие детали и непрерывность действия на стыках кадров.',
      },
      es: {
        tagline: 'Anima imágenes y ensaya movimientos de cámara.',
        description:
          'Usa una viñeta del guion gráfico como referencia y explica cómo se mueven el sujeto y la cámara. Compara tomas cortas antes de alargar la secuencia. Al montar los planos, revisa los detalles y la continuidad.',
      },
      pt: {
        tagline: 'Anime imagens e simule movimentos de câmera.',
        description:
          'Use um quadro do storyboard como referência e descreva o movimento da câmera e de quem aparece em cena. Compare tomadas curtas antes de prolongar a sequência. Na montagem, observe os detalhes e a continuidade entre os planos gerados.',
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
      'zh-tw': {
        tagline: '把腳本變成多語種旁白，試聽不同音色，微調語氣與停頓。',
        description:
          '先拿教程中的同一段話試聽幾種聲音，再用標點和短句控制停頓。合成後重點聽人名、縮寫和外語詞的讀音。若要使用他人的聲音，需事先取得授權。',
      },
      ko: {
        tagline: '여러 언어로 내레이션을 만들고 말투 다듬기',
        description:
          '튜토리얼을 녹음하기 전 같은 문단을 여러 목소리로 들어 보세요. 문장을 줄이거나 문장부호를 바꾸면 호흡을 조절할 수 있습니다. 고유명사와 약어의 발음을 확인하고 다른 사람의 음성을 쓰려면 먼저 허락을 받으세요.',
      },
      fr: {
        tagline: 'Créez des voix off en plusieurs langues et ajustez le phrasé.',
        description:
          'Avant de sonoriser un tutoriel, écoutez plusieurs voix sur le même paragraphe. Travaillez le rythme avec la ponctuation et des phrases plus courtes. Vérifiez la prononciation des noms peu courants et des sigles. Demandez l’autorisation de la personne avant d’utiliser sa voix.',
      },
      de: {
        tagline: 'Mehrsprachige Sprechertexte vertonen und die Sprechweise anpassen.',
        description:
          'Probieren Sie vor der Vertonung eines Tutorials mehrere Stimmen am selben Absatz aus. Satzzeichen und kürzere Sätze helfen beim Timing. Prüfen Sie die Aussprache ungewohnter Namen und Abkürzungen. Holen Sie die Zustimmung der Person ein, bevor Sie ihre Stimme verwenden.',
      },
      ru: {
        tagline: 'Озвучка сценариев на разных языках с настройкой подачи',
        description:
          'Перед озвучкой урока послушайте один абзац в исполнении разных голосов. Короткие фразы и знаки препинания помогают настроить ритм. Проверьте произношение имён и сокращений. Получите разрешение на использование чужого голоса.',
      },
      es: {
        tagline: 'Crea locuciones en varios idiomas y ajusta la entonación.',
        description:
          'Prueba varias voces con el mismo párrafo antes de narrar un tutorial. Usa la puntuación y las frases cortas para afinar el ritmo. Escucha los nombres poco comunes y las siglas. Pide permiso para usar la voz de otra persona.',
      },
      pt: {
        tagline: 'Crie narrações em vários idiomas e ajuste a interpretação.',
        description:
          'Teste algumas vozes com o mesmo parágrafo antes de narrar um tutorial. Use pontuação e frases curtas para melhorar o ritmo. Confira a pronúncia de nomes pouco comuns e siglas. Peça autorização para usar a voz de outra pessoa.',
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
      'zh-tw': {
        tagline: '把界面交互描述變成可操作的原型，方便團隊討論細節。',
        description:
          '在 Figma Make 中描述商品列表的篩選邏輯，先做出能操作的流程，邀請團隊體驗後再細化組件。評審時額外檢查空結果、小屏佈局和鍵盤操作。',
      },
      ko: {
        tagline: '인터페이스 아이디어를 작동하는 시제품으로 만들기',
        description:
          '상품 목록에서 필터를 거는 동작처럼 구체적인 사례를 Figma Make에 설명해 보세요. 구성 요소를 다듬기 전에 팀과 흐름을 공유하세요. 결과가 없을 때와 작은 화면, 키보드 조작도 따로 시험하세요.',
      },
      fr: {
        tagline: 'Passez d’une idée d’interface à un prototype interactif.',
        description:
          'Décrivez une interaction, comme le filtrage d’une liste de produits, puis créez le prototype dans Figma Make. Partagez le parcours avec l’équipe avant d’affiner les composants. Testez séparément les résultats vides, les petits écrans et la navigation au clavier.',
      },
      de: {
        tagline: 'Aus einer beschriebenen Bedienidee einen interaktiven Prototyp bauen.',
        description:
          'Beschreiben Sie etwa das Filtern einer Produktliste und setzen Sie den Ablauf mit Figma Make als Prototyp um. Zeigen Sie ihn dem Team, bevor Sie einzelne Komponenten verfeinern. Testen Sie leere Trefferlisten, kleine Bildschirme und Tastaturbedienung separat.',
      },
      ru: {
        tagline: 'От идеи интерфейса до рабочего прототипа',
        description:
          'Опишите в Figma Make одно действие, например фильтрацию товаров, и создайте прототип. Покажите сценарий команде до детальной проработки компонентов. Отдельно проверьте пустую выдачу, маленькие экраны и управление с клавиатуры.',
      },
      es: {
        tagline: 'Convierte ideas de interfaz en prototipos interactivos.',
        description:
          'Describe cómo se filtra una lista de productos y crea el prototipo con Figma Make. Comparte el recorrido con el equipo antes de pulir los componentes. Prueba por separado las búsquedas sin resultados, las pantallas pequeñas y el uso del teclado.',
      },
      pt: {
        tagline: 'Transforme ideias de interface em protótipos interativos.',
        description:
          'Descreva uma interação, como filtrar uma lista de produtos, e monte o protótipo no Figma Make. Mostre o fluxo à equipe antes de refinar os componentes. Teste buscas sem resultados, telas pequenas e navegação pelo teclado.',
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
      'zh-tw': {
        tagline: '拆解複雜問題，對照不同解法，從反例中檢驗寫作思路。',
        description:
          '在網頁版寫明問題和前提，讓模型列出兩種解釋以及各自的反例。選出證據更充分的一種作為文章主線，涉及計算的部分另行復算。開發者接口單獨計費。',
      },
      ko: {
        tagline: '어려운 문제를 나누고 여러 설명을 검토하기',
        description:
          '공개 채팅에 문제와 가정을 적고 가능한 설명 두 가지와 각각의 반례를 요청하세요. 가장 설득력 있는 논거로 초안의 틀을 잡고 계산은 따로 검산하세요. API 요금은 별도로 부과됩니다.',
      },
      fr: {
        tagline: 'Décomposez une question complexe et confrontez les hypothèses.',
        description:
          'Dans le chat public, exposez le problème et vos présupposés. Demandez deux explications possibles et un contre-exemple pour chacune. Construisez votre brouillon autour de l’argument le plus solide et refaites les calculs de votre côté. L’API est facturée séparément.',
      },
      de: {
        tagline: 'Komplexe Fragen zerlegen und Erklärungen gegeneinander abwägen.',
        description:
          'Schildern Sie im öffentlichen Chat das Problem und Ihre Annahmen. Bitten Sie um zwei mögliche Erklärungen und je ein Gegenbeispiel. Bauen Sie Ihren Entwurf auf dem stärksten Argument auf und rechnen Sie selbst nach. Die API wird gesondert abgerechnet.',
      },
      ru: {
        tagline: 'Разбор сложных вопросов и проверка гипотез',
        description:
          'В общедоступном чате изложите задачу и допущения. Попросите два объяснения и по контрпримеру к каждому. Постройте черновик вокруг самого убедительного аргумента. Расчёты проверьте самостоятельно. API оплачивается отдельно.',
      },
      es: {
        tagline: 'Analiza preguntas difíciles y contrasta explicaciones.',
        description:
          'Expón el problema y tus supuestos en el chat público. Pide dos explicaciones y un contraejemplo para cada una. Estructura el borrador con el argumento más sólido y comprueba los cálculos por tu cuenta. La API se factura aparte.',
      },
      pt: {
        tagline: 'Divida um problema complexo e compare explicações.',
        description:
          'Apresente o problema e suas premissas no chat público. Peça duas explicações e um contraexemplo para cada uma. Estruture o rascunho com o argumento mais sólido e confira os cálculos por conta própria. O uso da API é cobrado à parte.',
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
      'zh-tw': {
        tagline: '輸入歌詞、曲風和樂器偏好，生成帶人聲或伴奏的歌曲小樣。',
        description:
          '固定一段歌詞，分別嘗試不同的速度、配器和情緒。比較副歌旋律時，留意歌詞重音與段落過渡。計劃商用前，核對生成時所用套餐的授權範圍。',
      },
      ko: {
        tagline: '가사나 장르, 짧은 아이디어로 곡 구상하기',
        description:
          '데모의 장르와 악기, 분위기를 설명하고 같은 가사에 여러 멜로디를 붙여 비교해 보세요. 강세나 구간 전환이 어색한지 들어 보세요. 상업적으로 발표하기 전 곡을 만들 때 적용된 요금제의 이용 권한을 확인하세요.',
      },
      fr: {
        tagline: 'Ébauchez une chanson à partir de paroles, d’un style ou d’une idée.',
        description:
          'Pour une maquette, précisez le genre, les instruments et l’ambiance. Comparez plusieurs mélodies sur les mêmes paroles. Écoutez les accents toniques et les transitions entre les parties. Avant toute sortie commerciale, vérifiez les droits associés à la formule utilisée pour créer le morceau.',
      },
      de: {
        tagline: 'Songideen aus Texten, Stilvorgaben oder einem Einfall entwickeln.',
        description:
          'Beschreiben Sie für eine Demo Genre, Besetzung und Stimmung. Vergleichen Sie mehrere Melodien zum selben Text und achten Sie auf unnatürliche Betonungen und Übergänge. Prüfen Sie vor einer kommerziellen Veröffentlichung die Rechte des Tarifs, mit dem der Titel erstellt wurde.',
      },
      ru: {
        tagline: 'Наброски песен по тексту, стилю или идее',
        description:
          'Укажите жанр, инструменты и настроение демозаписи. Сравните несколько мелодий на один и тот же текст. Прислушайтесь к ударениям и переходам между частями. Перед коммерческим выпуском проверьте права по тарифу, на котором создали трек.',
      },
      es: {
        tagline: 'Esboza canciones a partir de una letra, un estilo o una idea.',
        description:
          'Define el género, los instrumentos y el ambiente de una maqueta. Compara melodías con la misma letra y escucha la acentuación y las transiciones. Antes de publicar con fines comerciales, revisa los derechos del plan con el que creaste la pista.',
      },
      pt: {
        tagline: 'Esboce músicas com base em uma letra, um estilo ou uma ideia.',
        description:
          'Defina o gênero, os instrumentos e o clima de uma demo. Compare melodias com a mesma letra e ouça a acentuação das palavras e as transições entre partes. Antes de lançar a faixa comercialmente, confira os direitos do plano usado na geração.',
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
      'zh-tw': {
        tagline: '用文字或參考圖生成短片，分別控制畫面主體與鏡頭動作。',
        description:
          '在可靈中導入產品照片，先讓鏡頭緩慢推進，確認構圖後再加入主體運動。商品發生旋轉時，重點逐幀檢查標籤文字、邊緣和背面細節。',
      },
      ko: {
        tagline: '텍스트나 사진으로 짧은 영상의 움직임 연출하기',
        description:
          '제품 사진으로 시작해 카메라가 한 방향으로 천천히 움직이도록 요청하세요. 구도를 정한 뒤 피사체에도 움직임을 더하세요. 특히 회전할 때는 라벨과 윤곽을 프레임별로 살펴보세요.',
      },
      fr: {
        tagline: 'Guidez le mouvement d’une courte vidéo à partir d’un texte ou d’une image.',
        description:
          'Partez d’une photo de produit et demandez un seul mouvement lent de caméra. Une fois le cadrage satisfaisant, animez le sujet. Examinez les étiquettes et les contours image par image, surtout lorsque le produit tourne.',
      },
      de: {
        tagline: 'Bewegung in kurzen Videos per Text oder Bildvorlage steuern.',
        description:
          'Beginnen Sie mit einem Produktfoto und einer einzigen langsamen Kamerafahrt. Animieren Sie das Motiv erst, wenn der Bildausschnitt stimmt. Prüfen Sie Beschriftungen und Kanten Bild für Bild, besonders wenn sich das Produkt dreht.',
      },
      ru: {
        tagline: 'Управление движением в роликах по тексту или фото',
        description:
          'Загрузите фото товара и задайте одно плавное движение камеры. Когда кадр вас устроит, добавьте движение самого предмета. Проверьте контуры и этикетки покадрово, особенно при повороте товара.',
      },
      es: {
        tagline: 'Dirige vídeos cortos a partir de texto o de una imagen.',
        description:
          'Parte de una foto del producto y pide un solo movimiento lento de cámara. Ajusta el encuadre antes de animar el objeto. Revisa los bordes y las etiquetas fotograma a fotograma, sobre todo cuando el producto gire.',
      },
      pt: {
        tagline: 'Dirija vídeos curtos com texto ou uma imagem de referência.',
        description:
          'Comece com uma foto do produto e peça um movimento lento de câmera. Acerte o enquadramento antes de animar o objeto. Confira rótulos e contornos quadro a quadro, principalmente quando o produto gira.',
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
      'zh-tw': {
        tagline: '用大綱生成演示文稿，按卡片調整敘事順序與視覺主題。',
        description:
          '把演講提綱貼進 Gamma，給每張卡片留一個核心觀點，再調整章節順序與主題。可直接分享網頁版本。若要導出幻燈片，在演示電腦上檢查字體與換行。',
      },
      ko: {
        tagline: '발표 개요를 카드로 구성하고 순서 바꾸기',
        description:
          '발표 개요를 붙여 넣고 카드마다 핵심 메시지 하나를 배치하세요. 순서와 테마를 바꾼 뒤 웹으로 공유할 수 있습니다. 슬라이드로 내보냈다면 발표할 컴퓨터에서 줄바꿈과 글꼴이 바뀌지 않았는지 확인하세요.',
      },
      fr: {
        tagline: 'Créez une présentation à partir d’un plan et réorganisez les cartes.',
        description:
          'Collez le plan de votre intervention et réservez une idée clé à chaque carte. Réorganisez les sections, changez de thème et partagez la version Web. Après un export en diapositives, vérifiez les retours à la ligne et les polices de remplacement sur l’ordinateur de présentation.',
      },
      de: {
        tagline: 'Aus einer Gliederung eine Präsentation mit verschiebbaren Karten erstellen.',
        description:
          'Fügen Sie die Gliederung Ihres Vortrags ein und ordnen Sie jeder Karte eine Kernaussage zu. Sortieren Sie Abschnitte um, ändern Sie das Design und teilen Sie die Webfassung. Kontrollieren Sie nach dem Folienexport Zeilenumbrüche und ersetzte Schriften auf dem Präsentationsrechner.',
      },
      ru: {
        tagline: 'Презентация из плана с перестановкой карточек',
        description:
          'Вставьте план выступления и оставьте на каждой карточке одну ключевую мысль. Меняйте порядок разделов и оформление, делитесь веб-версией. При экспорте в слайды проверьте переносы строк и замену шрифтов на компьютере для показа.',
      },
      es: {
        tagline: 'Crea una presentación a partir de un esquema.',
        description:
          'Pega el esquema de la charla y dedica cada tarjeta a una idea clave. Reordena las secciones, cambia el tema visual y comparte la versión web. Si exportas diapositivas, comprueba los saltos de línea y las fuentes en el equipo de la presentación.',
      },
      pt: {
        tagline: 'Crie apresentações a partir de um roteiro.',
        description:
          'Cole os tópicos da palestra e reserve uma ideia central para cada cartão. Reorganize as seções, mude o tema visual e compartilhe a versão online. Se exportar os slides, confira as quebras de linha e as fontes no computador da apresentação.',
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
      'zh-tw': {
        tagline: '按統一風格生成一組矢量插畫或圖示，導出後繼續修改。',
        description:
          '先確定一套圖示的主題、配色與視覺風格，再分批生成不同對象。導出矢量文件後可在設計工具中修整路徑和線寬。客戶項目需提前確認套餐的商用權限。',
      },
      ko: {
        tagline: '같은 스타일로 벡터 일러스트와 아이콘 만들기',
        description:
          '공통 소재와 표현 방식을 정해 아이콘을 한 세트로 만드세요. 벡터로 내보낸 뒤 디자인 도구에서 경로와 선 굵기를 조절하세요. 고객 작업에 쓰기 전 이용 중인 요금제의 사용 권한을 확인하세요.',
      },
      fr: {
        tagline: 'Créez des illustrations et des icônes vectorielles de style cohérent.',
        description:
          'Décrivez un motif et définissez un style commun pour la série d’icônes. Exportez les fichiers vectoriels pour affiner les tracés et l’épaisseur des traits dans votre logiciel graphique. Vérifiez les droits de votre formule avant d’utiliser les visuels pour un client.',
      },
      de: {
        tagline: 'Vektorgrafiken und Symbolserien im gleichen Stil gestalten.',
        description:
          'Beschreiben Sie ein Motiv und legen Sie für die ganze Symbolreihe einen Stil fest. Exportieren Sie die Vektoren und verfeinern Sie Pfade und Strichstärken im Grafikprogramm. Prüfen Sie vor dem Einsatz in einem Kundenprojekt die Nutzungsrechte Ihres Tarifs.',
      },
      ru: {
        tagline: 'Векторные иллюстрации и значки в одном стиле',
        description:
          'Опишите мотив и задайте общий стиль набора значков. Экспортируйте векторные файлы, чтобы уточнить контуры и толщину линий в редакторе. Перед использованием в проекте клиента проверьте права по своему тарифу.',
      },
      es: {
        tagline: 'Crea ilustraciones e iconos vectoriales con un estilo común.',
        description:
          'Describe el motivo y define un estilo para toda la familia de iconos. Exporta los vectores para pulir los trazados y el grosor de las líneas en tu editor. Antes de usarlos para un cliente, revisa los derechos incluidos en tu plan.',
      },
      pt: {
        tagline: 'Gere ilustrações e ícones vetoriais com o mesmo estilo.',
        description:
          'Descreva o tema e defina uma linguagem visual para a família de ícones. Exporte os vetores para ajustar caminhos e espessuras dos traços no editor. Antes de usar a arte para um cliente, confira os direitos de uso do plano.',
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
      'zh-tw': {
        tagline: '在編輯器內補全代碼，在 GitHub 上檢查合併請求的改動。',
        description:
          '先按當前文件上下文補全實現，再讓 Copilot 審閱合併請求，指出可能漏掉的分支。採納修改前，結合倉庫規範和覆蓋預期行為的測試進行核對。',
      },
      ko: {
        tagline: '편집기에서 코드를 제안받고 GitHub에서 검토하기',
        description:
          '주변 코드를 바탕으로 구현안을 받아 보세요. 이어서 풀 리퀘스트에서 놓친 경우가 있는지 Copilot에 검토를 요청하세요. 수정안을 적용할 때는 기대 동작에 맞는 테스트를 실행하고 저장소의 규칙도 확인하세요.',
      },
      fr: {
        tagline: 'Obtenez des suggestions de code et faites relire vos changements sur GitHub.',
        description:
          'Demandez une proposition de code adaptée au contexte, puis invitez Copilot à repérer les cas oubliés dans la pull request. Testez les corrections proposées et vérifiez qu’elles respectent le comportement attendu et les conventions du dépôt.',
      },
      de: {
        tagline: 'Codevorschläge im Editor erhalten und Änderungen auf GitHub prüfen.',
        description:
          'Lassen Sie sich anhand des umgebenden Codes eine Umsetzung vorschlagen. Bitten Sie Copilot dann, den Pull Request auf übersehene Fälle zu prüfen. Testen Sie die vorgeschlagenen Korrekturen und gleichen Sie sie mit dem erwarteten Verhalten und den Regeln des Repositorys ab.',
      },
      ru: {
        tagline: 'Подсказки в редакторе и проверка кода на GitHub',
        description:
          'Запросите вариант реализации с учётом соседнего кода. Затем попросите Copilot проверить пул-реквест и найти упущенные случаи. Прогоните тесты на ожидаемое поведение и сверьте правки с правилами репозитория.',
      },
      es: {
        tagline: 'Recibe sugerencias de código y revisa cambios en GitHub.',
        description:
          'Usa el código cercano como contexto para generar una solución. Pide a Copilot que revise la solicitud de cambios en busca de casos olvidados. Comprueba las correcciones con pruebas del comportamiento esperado y las convenciones del repositorio.',
      },
      pt: {
        tagline: 'Receba sugestões de código e revise alterações no GitHub.',
        description:
          'Use o código ao redor como contexto para sugerir uma implementação. Peça ao Copilot que revise o pull request em busca de casos esquecidos. Verifique as correções com testes do comportamento esperado e das convenções do repositório.',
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
      'zh-tw': {
        tagline: '搜索相關論文，提取研究對象、方法和結果，整理成對照表。',
        description:
          '先用研究問題檢索文獻，再按納入條件篩選。給每篇論文添加樣本、方法和結果列，識別研究之間的差異。合併數據之前，回到原文檢查數值和統計口徑。',
      },
      ko: {
        tagline: '관련 논문을 찾고 연구 근거를 표로 비교하기',
        description:
          '연구 질문을 입력하고 검색된 논문을 선별하세요. 연구 대상과 방법, 결과 열을 추가하면 차이가 드러납니다. 자료를 합치기 전에 추출한 수치를 원문의 연구 방법과 결과 부분에서 확인하세요.',
      },
      fr: {
        tagline: 'Trouvez des études et comparez leurs résultats dans un tableau.',
        description:
          'Posez une question de recherche, puis sélectionnez les articles pertinents. Ajoutez des colonnes pour la population, les méthodes et les résultats afin de repérer les différences. Avant toute synthèse, contrôlez les valeurs extraites dans les sections correspondantes des articles.',
      },
      de: {
        tagline: 'Studien finden und die Befunde in einer Tabelle vergleichen.',
        description:
          'Beginnen Sie mit einer Forschungsfrage und sichten Sie die gefundenen Arbeiten. Legen Sie Spalten für untersuchte Gruppen, Methoden und Ergebnisse an, um Unterschiede zu erkennen. Prüfen Sie die extrahierten Werte vor der Zusammenführung im Methoden- und Ergebnisteil der Studien.',
      },
      ru: {
        tagline: 'Поиск исследований и сводная таблица данных',
        description:
          'Сформулируйте вопрос и отберите подходящие статьи из выдачи. Сравните группы участников, методы и результаты в отдельных столбцах. Перед объединением данных проверьте извлечённые значения в разделах о методах и результатах.',
      },
      es: {
        tagline: 'Busca estudios y compara sus datos en una tabla.',
        description:
          'Parte de una pregunta de investigación y selecciona los artículos pertinentes. Añade columnas de población, métodos y resultados para ver las diferencias. Antes de combinar cifras, contrástalas con las secciones de métodos y resultados de cada trabajo.',
      },
      pt: {
        tagline: 'Encontre estudos e compare evidências em uma tabela.',
        description:
          'Parta de uma pergunta de pesquisa e selecione os artigos pertinentes. Crie colunas para população, métodos e desfechos para visualizar as diferenças. Antes de combinar dados, confira os valores nas seções de métodos e resultados.',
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
      'zh-tw': {
        tagline: '把活動需求轉成可編輯版式，為社交平臺和演示文稿配圖。',
        description:
          '向 Canva 的創意助手說明受眾與活動目標，再替換成自己的品牌色、照片和文字。批量導出前，分別檢查各平臺的圖片比例和文字對比度。',
      },
      ko: {
        tagline: '디자인 요청서로 편집 가능한 게시물과 슬라이드 만들기',
        description:
          'Canva의 디자인 도우미에게 캠페인을 설명하고 제안된 배치에 브랜드 색상과 이미지를 적용하세요. 게시물을 한꺼번에 내보내기 전에 채널별 크기와 글자 대비를 확인하세요.',
      },
      fr: {
        tagline: 'Créez des visuels et des diapositives modifiables à partir de consignes.',
        description:
          'Décrivez la campagne à l’assistant créatif de Canva. Personnalisez la composition proposée avec les couleurs et les éléments graphiques de votre marque. Vérifiez le format propre à chaque réseau et le contraste du texte avant d’exporter vos publications.',
      },
      de: {
        tagline: 'Aus einer Designvorgabe bearbeitbare Beiträge und Folien gestalten.',
        description:
          'Beschreiben Sie dem Kreativassistenten in Canva Ihre Kampagne. Passen Sie das vorgeschlagene Layout mit den Farben und Grafikelementen Ihrer Marke an. Prüfen Sie vor dem Export der Beiträge die Formatvorgaben der einzelnen Kanäle und den Textkontrast.',
      },
      ru: {
        tagline: 'Редактируемая графика для соцсетей и презентаций',
        description:
          'Опишите кампанию помощнику Canva. В предложенном макете используйте фирменные цвета и материалы. Перед экспортом серии публикаций проверьте размеры для каждой площадки и контраст текста.',
      },
      es: {
        tagline: 'Diseña publicaciones y diapositivas editables.',
        description:
          'Describe tu campaña al asistente creativo de Canva y adapta el diseño sugerido con tus colores y recursos de marca. Revisa el contraste del texto y las medidas que admite cada canal antes de exportar la serie.',
      },
      pt: {
        tagline: 'Crie posts e apresentações editáveis a partir de um briefing.',
        description:
          'Descreva a campanha para o assistente criativo do Canva e adapte o layout sugerido com as cores e os materiais da sua marca. Confira as dimensões de cada canal e o contraste dos textos antes de exportar a série de posts.',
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
      'zh-tw': {
        tagline: '把多份資料放在一起閱讀，提煉爭議點並整理中文報告大綱。',
        description:
          '上傳同一項目的多份簡報，讓 Kimi 按文件整理共識、分歧和待補材料，再依此搭建報告結構。遇到掃描件和複雜表格，需對照原文複核數值。',
      },
      ko: {
        tagline: '여러 문서를 읽고 중국어 보고서의 뼈대 잡기',
        description:
          '관련 자료를 올리고 파일별 공통 주제와 서로 엇갈리는 내용을 정리해 달라고 하세요. 비교 결과로 보고서의 개요를 잡으세요. 특히 스캔 문서는 표의 수치를 원본과 대조하세요.',
      },
      fr: {
        tagline: 'Croisez plusieurs fichiers pour préparer un rapport en chinois.',
        description:
          'Importez des documents sur le même sujet et demandez à Kimi de relever, fichier par fichier, les thèmes communs et les points de désaccord. Servez-vous de cette comparaison pour structurer le rapport. Vérifiez les chiffres des tableaux dans les originaux, surtout les documents numérisés.',
      },
      de: {
        tagline: 'Mehrere Dateien auswerten und einen Bericht auf Chinesisch gliedern.',
        description:
          'Laden Sie zusammengehörige Unterlagen hoch und lassen Sie Kimi gemeinsame Themen und strittige Angaben nach Datei auflisten. Nutzen Sie den Vergleich als Gliederung für den Bericht. Kontrollieren Sie Tabellenwerte in den Originaldateien, besonders bei eingescannten Dokumenten.',
      },
      ru: {
        tagline: 'План отчёта на китайском по нескольким документам',
        description:
          'Загрузите связанные материалы. Попросите Kimi указать общие темы и расхождения в фактах по каждому файлу. Возьмите сравнение за основу отчёта. Сверьте значения таблиц с оригиналами, особенно если работали со сканами.',
      },
      es: {
        tagline: 'Analiza varios archivos y prepara un informe en chino.',
        description:
          'Sube documentos relacionados y pide a Kimi que identifique temas comunes y datos contradictorios en cada archivo. Usa la comparación como esquema. Coteja las cifras de las tablas con los originales, en especial si son documentos escaneados.',
      },
      pt: {
        tagline: 'Analise arquivos em conjunto e estruture um relatório em chinês.',
        description:
          'Envie documentos relacionados e peça ao Kimi que identifique temas comuns e divergências entre os arquivos. Use a comparação para estruturar o relatório. Confira os dados das tabelas nos originais, sobretudo em documentos digitalizados.',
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
      'zh-tw': {
        tagline: '像修改文稿一樣精剪訪談和播客，刪掉文字即可剪去對應片段。',
        description:
          '導入訪談，沿著轉寫稿刪減重複回答，音影片會同步變化。校對說話人標記後，戴上耳機聽每個剪切點，避免截斷換氣聲或造成生硬的轉場。',
      },
      ko: {
        tagline: '녹취록에서 문장을 지워 팟캐스트와 인터뷰 편집하기',
        description:
          '인터뷰를 가져온 뒤 녹취록에서 반복되는 답변을 지우면 녹음에도 반영됩니다. 잘라 낸 구간 앞뒤를 들어 보고 숨소리가 끊기거나 갑자기 전환되지 않는지 확인하세요. 화자 표기를 고칠 때 쓸 원본도 보관하세요.',
      },
      fr: {
        tagline: 'Montez interviews et podcasts en coupant du texte dans la transcription.',
        description:
          'Importez un entretien et supprimez les réponses répétées dans la transcription pour raccourcir l’enregistrement. Réécoutez chaque raccord pour repérer les respirations coupées ou les transitions brusques. Gardez l’original pour vérifier qui parle.',
      },
      de: {
        tagline: 'Podcasts und Interviews direkt im Transkript schneiden.',
        description:
          'Importieren Sie ein Interview und kürzen Sie die Aufnahme, indem Sie wiederholte Antworten im Transkript streichen. Hören Sie jeden Schnitt auf abgeschnittene Atemzüge und abrupte Übergänge ab. Halten Sie das Original bereit, um die Zuordnung der Stimmen zu korrigieren.',
      },
      ru: {
        tagline: 'Монтаж подкастов и интервью по расшифровке',
        description:
          'Импортируйте интервью и удалите повторяющиеся ответы из расшифровки, чтобы сократить запись. Прослушайте каждый стык на случай обрезанных вдохов и резких переходов. Сохраните оригинал для проверки имён говорящих.',
      },
      es: {
        tagline: 'Edita entrevistas y pódcast desde la transcripción.',
        description:
          'Importa la entrevista y elimina las respuestas repetidas en el texto para recortar la grabación. Escucha cada unión por si hay respiraciones cortadas o cambios bruscos. Conserva el audio original para corregir la identificación de los hablantes.',
      },
      pt: {
        tagline: 'Edite podcasts e entrevistas pela transcrição.',
        description:
          'Importe a entrevista e apague as respostas repetidas no texto para cortar o áudio correspondente. Ouça cada emenda para identificar respirações cortadas ou transições bruscas. Guarde o original para conferir quem disse cada frase.',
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
      'zh-tw': {
        tagline: '把講稿做成數字人講解影片，或為已有演示製作其他語言版本。',
        description:
          '準備一段產品演示稿，選擇數字人講解，也可以在錄製好的素材上生成其他語言版本。先試聽包含品牌名和技術術語的小段落，再製作整條影片。',
      },
      ko: {
        tagline: '대본을 진행자 영상으로 만들고 다른 언어로 옮기기',
        description:
          '제품 설명에 쓸 아바타를 고르거나 녹화한 발표를 다른 언어로 번역하세요. 전체 영상을 렌더링하기 전에 브랜드명과 전문 용어가 들어간 짧은 구간부터 확인하세요.',
      },
      fr: {
        tagline: 'Créez une vidéo avec avatar ou adaptez une présentation à une autre langue.',
        description:
          'Choisissez un avatar pour une démonstration de produit ou traduisez une présentation enregistrée pour un autre public. Avant de lancer le rendu complet, prévisualisez un court extrait avec des noms de marques et des termes techniques.',
      },
      de: {
        tagline: 'Videos mit Avatar erstellen und Präsentationen in andere Sprachen übertragen.',
        description:
          'Wählen Sie einen Avatar für eine Produktvorführung oder übersetzen Sie eine aufgezeichnete Präsentation für ein anderes Publikum. Sehen Sie sich vor dem Rendern des gesamten Videos eine kurze Vorschau mit Markennamen und Fachbegriffen an.',
      },
      ru: {
        tagline: 'Видео с ведущим по сценарию и перевод готовых записей',
        description:
          'Выберите аватара для обзора продукта или переведите запись выступления для другой аудитории. Перед обработкой всего видео посмотрите короткий фрагмент с названиями брендов и техническими терминами.',
      },
      es: {
        tagline: 'Crea vídeos con presentador y adapta grabaciones a otros idiomas.',
        description:
          'Elige un avatar para explicar un producto o traduce una presentación grabada para otro público. Previsualiza un fragmento con nombres de marcas y términos técnicos antes de generar el vídeo completo.',
      },
      pt: {
        tagline: 'Crie vídeos com apresentador e adapte gravações a outros idiomas.',
        description:
          'Escolha um avatar para demonstrar um produto ou traduza uma apresentação gravada para outro público. Veja uma prévia de um trecho com nomes de marcas e termos técnicos antes de renderizar o vídeo inteiro.',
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
      'zh-tw': {
        tagline: '把會議對話轉成可檢索的記錄，定位決策發生的具體片段。',
        description:
          '徵得與會者同意後錄製會議。用關鍵字檢索討論記錄，回到決策發生的片段確認來龍去脈。分享跟進郵件前，重點校對說話人和截止日期。',
      },
      ko: {
        tagline: '대화를 받아쓰고 여러 회의록에서 결정 사항 찾기',
        description:
          '참석자 모두의 동의를 받아 회의를 녹음하세요. 녹취록에서 주요 결정 사항을 검색해 해당 구간을 다시 들어 보세요. 후속 메모를 공유하기 전에 발언자와 마감일을 확인하세요.',
      },
      fr: {
        tagline: 'Transcrivez vos échanges et retrouvez une décision dans vos réunions.',
        description:
          'Enregistrez la réunion avec l’accord de chaque participant. Recherchez une décision dans la transcription, puis réécoutez l’échange correspondant. Confirmez les noms des intervenants et les échéances avant de diffuser le compte rendu.',
      },
      de: {
        tagline: 'Gespräche transkribieren und Besprechungsnotizen durchsuchen.',
        description:
          'Zeichnen Sie eine Besprechung mit Zustimmung aller Beteiligten auf. Suchen Sie im Transkript nach einem wichtigen Beschluss und hören Sie die zugehörige Stelle noch einmal an. Prüfen Sie vor dem Teilen des Protokolls die Namen der Beteiligten und die Fristen.',
      },
      ru: {
        tagline: 'Расшифровка разговоров и поиск по записям встреч',
        description:
          'С согласия всех участников запишите встречу. Найдите в расшифровке важное решение и перейдите к нужному фрагменту разговора. Перед отправкой итогов сверьте имена участников и сроки.',
      },
      es: {
        tagline: 'Transcribe conversaciones y busca en tus reuniones.',
        description:
          'Graba con el permiso de todos. Busca una decisión importante en la transcripción y vuelve al momento en que se debatió. Confirma los nombres de los participantes y las fechas de entrega antes de compartir las notas.',
      },
      pt: {
        tagline: 'Transcreva conversas e pesquise nas notas das reuniões.',
        description:
          'Grave a reunião com a autorização de todos. Busque uma decisão na transcrição e volte ao trecho da conversa em que ela foi tomada. Confirme os nomes dos participantes e os prazos antes de compartilhar os encaminhamentos.',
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
      'zh-tw': {
        tagline: '把短標題融入生成畫面，嘗試不同海報構圖和字體效果。',
        description:
          '在提示詞中給出簡短標題，指定它在畫面中的位置，為封面或活動海報試出多種字形與構圖。發佈前逐字檢查標題，細小的說明文字最好重新排版。',
      },
      ko: {
        tagline: '문구와 이미지가 어우러진 포스터 만들기',
        description:
          '프롬프트에 짧은 제목과 원하는 위치를 적으세요. 표지나 홍보 포스터에 쓸 글자 스타일을 비교하세요. 공개 전 한 글자씩 교정하고 작은 글씨는 편집할 수 있는 텍스트로 교체하세요.',
      },
      fr: {
        tagline: 'Générez des affiches avec du texte intégré à l’image.',
        description:
          'Indiquez un titre court dans votre demande et précisez sa place dans la composition. Comparez plusieurs typographies pour une couverture ou une affiche de campagne. Vérifiez chaque lettre et remplacez les petits caractères par du texte modifiable avant publication.',
      },
      de: {
        tagline: 'Plakate und Grafiken mit eingebettetem Text erstellen.',
        description:
          'Geben Sie in Ihrer Anfrage eine kurze Überschrift und deren Position im Bild an. Vergleichen Sie verschiedene Schriftgestaltungen für Titelbilder oder Kampagnenplakate. Prüfen Sie vor der Veröffentlichung jeden Buchstaben und setzen Sie Kleingedrucktes als bearbeitbaren Text neu.',
      },
      ru: {
        tagline: 'Плакаты и изображения с текстом внутри композиции',
        description:
          'Включите в запрос короткий заголовок и укажите его положение. Сравните оформление надписи на обложке или рекламном плакате. До публикации проверьте каждую букву и замените мелкие надписи редактируемым текстом.',
      },
      es: {
        tagline: 'Crea carteles y gráficos con texto en la imagen.',
        description:
          'Incluye un título corto en las instrucciones e indica dónde colocarlo. Compara estilos tipográficos en portadas o carteles de campaña. Revisa cada letra y sustituye la letra pequeña por texto editable antes de publicar.',
      },
      pt: {
        tagline: 'Crie cartazes e peças gráficas com texto integrado à imagem.',
        description:
          'Inclua um título curto nas instruções e indique sua posição na composição. Compare estilos tipográficos para capas e cartazes de campanha. Confira cada letra e substitua as letras miúdas por texto editável antes de publicar.',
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
      'zh-tw': {
        tagline: '從網頁需求生成交互界面，在預覽中修改並部署到 Vercel。',
        description:
          '寫清頁面狀態、交互和示例數據，在預覽中逐步修改。流程確認後可把代碼同步到 GitHub。公開發布前，檢查接入真實數據後的權限、輸入處理和移動端佈局。',
      },
      ko: {
        tagline: '웹 앱 화면을 만들고 Vercel에 배포하기',
        description:
          '필요한 화면과 동작, 예시 데이터를 명시하고 실시간 미리보기에서 다듬으세요. 사용 흐름이 만족스러우면 코드를 GitHub에 동기화하세요. 배포 전에 실제 데이터 접근과 입력 처리, 모바일 배치를 확인하세요.',
      },
      fr: {
        tagline: 'Créez une interface Web fonctionnelle et déployez-la sur Vercel.',
        description:
          'Précisez les écrans, les interactions et les données d’exemple, puis ajustez le résultat dans l’aperçu interactif. Une fois le parcours validé, synchronisez le code avec GitHub. Avant le déploiement, vérifiez l’accès aux données réelles, le traitement des saisies et l’affichage sur mobile.',
      },
      de: {
        tagline: 'Eine Weboberfläche nach Vorgaben erstellen und auf Vercel bereitstellen.',
        description:
          'Geben Sie Ansichten, Interaktionen und Beispieldaten vor und verfeinern Sie die Oberfläche in der Live-Vorschau. Synchronisieren Sie den Code mit GitHub, sobald der Ablauf passt. Prüfen Sie vor der Veröffentlichung den Zugriff auf echte Daten, die Eingabeverarbeitung und die mobile Ansicht.',
      },
      ru: {
        tagline: 'Создание веб-интерфейса и публикация на Vercel',
        description:
          'Опишите экраны, действия и примеры данных. Доработайте интерфейс в интерактивном предпросмотре и синхронизируйте код с GitHub. До публикации проверьте доступ к реальным данным, обработку ввода и мобильную вёрстку.',
      },
      es: {
        tagline: 'Crea una interfaz web funcional y publícala en Vercel.',
        description:
          'Define pantallas, interacciones y datos de ejemplo. Ajusta el resultado en la vista previa y sincroniza el código con GitHub cuando el recorrido funcione. Antes de publicar, prueba el acceso a datos reales, los formularios y la vista móvil.',
      },
      pt: {
        tagline: 'Crie uma interface web funcional e publique na Vercel.',
        description:
          'Defina as telas, as interações e os dados de exemplo. Faça ajustes na prévia e sincronize o código com o GitHub quando o fluxo estiver bom. Antes de publicar, teste o acesso aos dados reais, o tratamento dos campos e as telas de celular.',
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
      'zh-tw': {
        tagline: '圍繞自選資料提問、查看引文，把學習筆記整理成導圖或音訊。',
        description:
          '把課程讀物或項目材料放進同一筆記本，先問出帶引用的對照結果，再用音訊概覽複習。摘要省略條件和例外時，可以點開引文查看完整段落。',
      },
      ko: {
        tagline: '내 자료를 출처가 달린 답변과 마인드맵, 오디오로 복습하기',
        description:
          '강의 자료나 프로젝트 문서를 노트북에 추가하세요. 출처를 포함한 비교를 요청하고 오디오 개요로 복습해 보세요. 요약에서 전제 조건이나 예외가 빠졌다면 링크를 열어 원문을 확인하세요.',
      },
      fr: {
        tagline: 'Étudiez vos sources avec des réponses citées, des cartes mentales et de l’audio.',
        description:
          'Ajoutez des lectures de cours ou des documents de projet à un carnet. Demandez une comparaison avec des références, puis révisez à l’aide d’une synthèse audio. Si le résumé omet des réserves ou des exceptions, suivez les liens vers les passages d’origine.',
      },
      de: {
        tagline: 'Eigene Quellen mit belegten Antworten, Mindmaps und Audio erschließen.',
        description:
          'Fügen Sie einem Notizbuch Kurslektüre oder Projektunterlagen hinzu. Fordern Sie einen Vergleich mit Quellenangaben an und nutzen Sie die Audioübersicht zum Wiederholen. Fehlen im Überblick Einschränkungen oder Ausnahmen, folgen Sie den Links zu den Originalstellen.',
      },
      ru: {
        tagline: 'Изучение своих источников с цитатами, схемами и аудио',
        description:
          'Добавьте в блокнот материалы курса или документы проекта. Запросите сравнение со ссылками на текст, а для повторения послушайте аудиообзор. Если в пересказе пропущены условия или исключения, откройте исходные фрагменты по ссылкам.',
      },
      es: {
        tagline: 'Estudia tus fuentes con citas, mapas mentales y audio.',
        description:
          'Añade lecturas o documentos del proyecto a un cuaderno. Pide una comparación con citas y repasa con un resumen en audio. Si el resumen omite condiciones o excepciones, sigue los enlaces a los pasajes originales.',
      },
      pt: {
        tagline: 'Estude suas fontes com citações, mapas mentais e áudio.',
        description:
          'Adicione leituras do curso ou documentos do projeto a um caderno. Peça uma comparação com citações e use o resumo em áudio para revisar. Volte aos trechos originais pelos links quando faltarem ressalvas ou exceções.',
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
      'zh-tw': {
        tagline: '用自然語言搭建響應式頁面，在畫布上繼續打磨佈局和細節。',
        description:
          '描述落地頁的核心內容與版塊順序，生成初版後直接在畫布上調整。儘早換上正式標題與按鈕文案，較長的文本可能讓手機端的佈局發生明顯變化。',
      },
      ko: {
        tagline: '반응형 웹사이트 초안을 만들고 화면에서 바로 편집하기',
        description:
          '랜딩 페이지와 주요 구역을 설명하고 생성된 배치를 캔버스에서 조정하세요. 예시 문구를 일찍 실제 제목으로 바꾸세요. 작은 화면에서는 제목 길이가 전체 구도를 바꿀 수 있습니다.',
      },
      fr: {
        tagline: 'Concevez des pages Web adaptatives et ajustez leur mise en page.',
        description:
          'Décrivez une page d’accueil et ses principales sections, puis modifiez la composition générée dans l’éditeur visuel. Remplacez vite le titre provisoire par le titre définitif. Quelques mots de plus peuvent changer toute la mise en page sur petit écran.',
      },
      de: {
        tagline: 'Responsive Webseiten entwerfen und das Layout visuell anpassen.',
        description:
          'Beschreiben Sie eine Landingpage und ihre wichtigsten Abschnitte. Passen Sie das erzeugte Layout im visuellen Editor an. Ersetzen Sie den Platzhalter früh durch die endgültige Überschrift. Ein längerer Titel kann auf kleinen Bildschirmen die ganze Gestaltung verändern.',
      },
      ru: {
        tagline: 'Адаптивные макеты сайтов с визуальной правкой',
        description:
          'Опишите посадочную страницу и её основные разделы. Отредактируйте полученный макет на холсте. Сразу подставьте настоящий заголовок вместо заглушки. На узком экране длинный текст может изменить всю композицию.',
      },
      es: {
        tagline: 'Diseña páginas adaptables y ajústalas en el lienzo.',
        description:
          'Describe una página de destino y sus secciones principales. Edita el diseño generado y sustituye pronto el texto de muestra por el título definitivo. Un título más largo puede alterar toda la composición en pantallas pequeñas.',
      },
      pt: {
        tagline: 'Crie layouts responsivos e ajuste cada seção visualmente.',
        description:
          'Descreva a página de destino e suas principais seções. Edite o layout gerado e troque logo o texto provisório pelo título definitivo. Um título mais longo pode alterar toda a composição no celular.',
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
      'zh-tw': {
        tagline: '邊寫邊檢查英文語法、句意和語氣，讓郵件表達更清楚。',
        description:
          '在客戶郵件中定位歧義句和語氣生硬的段落，逐條比較改寫前後的意思。涉及交付承諾、日期與專業術語時，尤其要注意修訂是否改變了原意。',
      },
      ko: {
        tagline: '영어 문법과 표현, 말투를 쓰면서 바로 확인하기',
        description:
          '고객에게 보낼 이메일에서 모호하거나 딱딱한 문장을 찾으세요. 특히 날짜와 약속, 전문 용어가 들어간 수정안은 원래 의도와 비교한 뒤 하나씩 적용하세요.',
      },
      fr: {
        tagline: 'Vérifiez la grammaire, la clarté et le ton de vos textes en anglais.',
        description:
          'Relisez un courriel destiné à un client pour repérer les phrases ambiguës et les formulations abruptes. Comparez chaque suggestion à votre intention de départ, en particulier pour les dates, les engagements et le vocabulaire spécialisé. Validez les modifications une à une.',
      },
      de: {
        tagline: 'Englische Texte beim Schreiben auf Grammatik, Klarheit und Ton prüfen.',
        description:
          'Prüfen Sie eine Kundenmail auf unklare Sätze und schroffe Formulierungen. Gleichen Sie jeden Vorschlag mit Ihrer ursprünglichen Absicht ab, besonders bei Terminen, Zusagen und Fachbegriffen. Übernehmen Sie Änderungen einzeln.',
      },
      ru: {
        tagline: 'Проверка грамматики, ясности и тона английского текста',
        description:
          'Найдите в письме клиенту неясные фразы и резкие обороты. Сравните варианты правок с исходным смыслом, особенно в датах, обязательствах и специальных терминах. Принимайте изменения по одному.',
      },
      es: {
        tagline: 'Revisa la gramática, la claridad y el tono de tus textos en inglés.',
        description:
          'Revisa un correo para detectar frases ambiguas o demasiado bruscas. Compara las propuestas con lo que querías decir, sobre todo en fechas, compromisos y términos especializados. Acepta los cambios uno por uno.',
      },
      pt: {
        tagline: 'Revise a gramática, a clareza e o tom ao escrever em inglês.',
        description:
          'Revise um e-mail para um cliente em busca de frases ambíguas ou ríspidas. Compare as sugestões com a intenção original, sobretudo em datas, compromissos e termos técnicos. Aceite cada alteração individualmente.',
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
      'zh-tw': {
        tagline: '根據畫面氣氛創作器樂主題，為短片或遊戲場景挑選配樂。',
        description:
          '選定曲風後生成幾版主題，結合鏡頭節奏比較情緒變化，再調整編曲。需要交付工程文件、公開發布或商用時，先確認套餐中的導出格式和授權條件。',
      },
      ko: {
        tagline: '게임과 영상의 장면에 맞게 기악곡 구성하기',
        description:
          '스타일을 골라 게임 장면이나 단편 영화에 어울리는 음악을 여러 버전으로 만들어 보세요. 편집 속도에 맞춰 편곡을 다듬으세요. 내보내기 형식과 상업적 이용 권한은 요금제에 따라 달라집니다.',
      },
      fr: {
        tagline: 'Composez des thèmes instrumentaux adaptés à une scène.',
        description:
          'Choisissez un style et générez plusieurs idées musicales pour une scène de jeu ou un court métrage. Adaptez l’arrangement au rythme du montage. Les options d’export et les droits d’exploitation commerciale dépendent de la formule choisie.',
      },
      de: {
        tagline: 'Instrumentale Themen komponieren und auf eine Szene abstimmen.',
        description:
          'Wählen Sie einen Stil und entwickeln Sie mehrere musikalische Ideen für eine Spielszene oder einen Kurzfilm. Passen Sie das Arrangement dem Schnitttempo an. Exportoptionen und gewerbliche Nutzungsrechte hängen vom gewählten Tarif ab.',
      },
      ru: {
        tagline: 'Инструментальные темы для игр и кино',
        description:
          'Выберите стиль и создайте несколько музыкальных эскизов для игровой сцены или короткометражки. Подстройте аранжировку под темп монтажа. Форматы экспорта и права на коммерческое использование зависят от тарифа.',
      },
      es: {
        tagline: 'Compón temas instrumentales para una escena.',
        description:
          'Elige un estilo y genera varias ideas musicales para una escena de un juego o un cortometraje. Ajusta el arreglo al ritmo del montaje. El plan elegido determina las opciones de exportación y los derechos comerciales.',
      },
      pt: {
        tagline: 'Crie temas instrumentais e adapte a música à cena.',
        description:
          'Escolha um estilo e gere ideias musicais para uma cena de jogo ou de curta-metragem. Ajuste o arranjo ao ritmo da montagem. As opções de exportação e os direitos comerciais variam conforme o plano escolhido.',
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
      'zh-tw': {
        tagline: '給照片或短片加入動態特效，快速試出適合社交媒體的鏡頭。',
        description:
          '選擇特效並提供主體清晰的素材，先生成幾秒鐘的動態預覽。背景越簡潔，越容易看清輪廓變形。每次先嚐試一個效果，再剪輯成完整的短片。',
      },
      ko: {
        tagline: '사진과 짧은 영상에 재미있는 효과 입히기',
        description:
          '효과를 하나 고르고 선명한 참고 이미지를 넣어 몇 초간 미리 보세요. 배경이 단순하면 왜곡을 찾기 쉽습니다. 효과를 하나씩 시험한 다음 클립을 이어 붙이세요.',
      },
      fr: {
        tagline: 'Ajoutez des effets vidéo ludiques à vos photos et clips.',
        description:
          'Choisissez un effet, fournissez une référence nette et prévisualisez quelques secondes d’animation. Un fond simple facilite le repérage des déformations. Essayez un effet à la fois avant de monter les séquences.',
      },
      de: {
        tagline: 'Fotos und kurze Clips mit spielerischen Videoeffekten animieren.',
        description:
          'Wählen Sie einen Effekt und eine klare Bildvorlage aus und sehen Sie sich ein paar Sekunden der Bewegung an. Vor einem schlichten Hintergrund fallen Verzerrungen leichter auf. Testen Sie die Effekte einzeln, bevor Sie die Clips zusammenschneiden.',
      },
      ru: {
        tagline: 'Визуальные эффекты для фотографий и коротких роликов',
        description:
          'Выберите эффект, приложите чёткий образец и просмотрите несколько секунд движения. На простом фоне легче заметить искажения. Пробуйте по одному эффекту, а затем объединяйте фрагменты.',
      },
      es: {
        tagline: 'Aplica efectos de vídeo a fotos y clips cortos.',
        description:
          'Elige un efecto, añade una referencia clara y previsualiza unos segundos de movimiento. Con un fondo sencillo se aprecian mejor las deformaciones. Prueba cada efecto por separado antes de montar los clips.',
      },
      pt: {
        tagline: 'Aplique efeitos de vídeo a fotos e clipes curtos.',
        description:
          'Escolha um efeito, envie uma referência nítida e veja alguns segundos de movimento. Um fundo simples ajuda a perceber distorções. Teste um efeito de cada vez antes de juntar os clipes na edição.',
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
      'zh-tw': {
        tagline: '把分類、起草回覆等 AI 步驟接入表單與日常辦公應用。',
        description:
          '表單收到新請求時，自動分類、起草回覆並更新跟蹤表。發送給客戶之前加入人工審核，用幾條缺字段的樣本測試流程，避免請求被錯誤分派。',
      },
      ko: {
        tagline: '일상 업무 앱에 AI 처리 단계 연결하기',
        description:
          '새 양식 응답이 들어오면 요청을 분류하고 답변 초안을 작성한 뒤 관리표를 갱신하도록 설정하세요. 메시지 전송 전 검토 단계를 추가하세요. 비어 있는 항목이 있는 응답으로도 올바르게 분류되는지 시험하세요.',
      },
      fr: {
        tagline: 'Intégrez l’IA aux applications que vous utilisez au quotidien.',
        description:
          'À chaque réponse à un formulaire, lancez un processus qui classe la demande, prépare une réponse et met à jour le suivi. Prévoyez une validation avant l’envoi des messages. Testez des formulaires incomplets pour repérer les erreurs d’orientation.',
      },
      de: {
        tagline: 'KI in die täglichen Abläufe Ihrer Anwendungen einbinden.',
        description:
          'Lassen Sie neue Formulareingaben automatisch einordnen, Antworten entwerfen und eine Übersicht aktualisieren. Planen Sie vor dem Versand eine Freigabe ein. Testen Sie unvollständige Eingaben, um falsch weitergeleitete Anfragen früh zu erkennen.',
      },
      ru: {
        tagline: 'Подключение ИИ к привычным рабочим приложениям',
        description:
          'Настройте обработку ответов из формы с классификацией запросов, подготовкой черновика ответа и обновлением списка задач. Добавьте проверку перед отправкой. Испытайте цепочку на неполных данных, чтобы заметить ошибки маршрутизации.',
      },
      es: {
        tagline: 'Integra tareas de IA en las aplicaciones que usas a diario.',
        description:
          'Envía cada respuesta de un formulario a un flujo que clasifique la solicitud, redacte una respuesta y actualice el registro. Añade una revisión antes del envío. Prueba datos incompletos para detectar errores de asignación.',
      },
      pt: {
        tagline: 'Integre etapas de IA aos aplicativos do dia a dia.',
        description:
          'Encaminhe cada formulário recebido para um fluxo que classifique os pedidos, prepare respostas e atualize o controle de tarefas. Inclua uma revisão antes do envio. Use dados incompletos nos testes para descobrir erros de encaminhamento.',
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
      'zh-tw': {
        tagline: '用中文描述生成圖片，圍繞同一主體嘗試換背景和風格。',
        description:
          '在即夢中用中文描述商品場景，或上傳已有圖片，指定需要保留的主體並更換背景。把候選結果與原圖並排檢查，留意形狀、標籤文字和比例是否發生變化。',
      },
      ko: {
        tagline: '중국어 프롬프트로 이미지를 만들고 스타일 바꾸기',
        description:
          '제품이 놓인 장면을 중국어로 설명하거나 기존 이미지를 사용하세요. 피사체를 기준으로 삼고 배경을 바꿔 보세요. 버전마다 제품의 모양과 라벨, 비율이 원본과 일치하는지 비교하세요.',
      },
      fr: {
        tagline: 'Générez des images ou changez leur style avec des consignes en chinois.',
        description:
          'Décrivez une mise en scène de produit en chinois ou partez d’une image existante. Testez plusieurs arrière-plans en gardant le même sujet de référence. Comparez la forme, les étiquettes et les proportions de chaque version avec l’original.',
      },
      de: {
        tagline: 'Bilder mit chinesischen Anweisungen erstellen und umgestalten.',
        description:
          'Beschreiben Sie eine Produktszene auf Chinesisch oder beginnen Sie mit einem vorhandenen Bild. Testen Sie verschiedene Hintergründe mit demselben Referenzmotiv. Vergleichen Sie Form, Beschriftung und Proportionen jeder Variante mit dem Original.',
      },
      ru: {
        tagline: 'Создание и стилизация изображений по запросам на китайском',
        description:
          'Опишите сцену с товаром на китайском или начните с готового изображения. Меняйте фон, сохраняя исходный предмет как образец. В каждом варианте сверяйте с оригиналом форму, этикетки и пропорции.',
      },
      es: {
        tagline: 'Genera imágenes y cambia su estilo con instrucciones en chino.',
        description:
          'Describe en chino una escena de producto o parte de una imagen. Prueba distintos fondos manteniendo el objeto de referencia. Compara cada versión con el original para detectar cambios de forma, etiquetas o proporciones.',
      },
      pt: {
        tagline: 'Gere imagens e mude o estilo com instruções em chinês.',
        description:
          'Descreva em chinês uma cena com o produto ou comece com uma imagem. Experimente fundos diferentes mantendo o objeto de referência. Compare com o original para perceber mudanças na forma, nos rótulos e nas proporções.',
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
      'zh-tw': {
        tagline: '在瀏覽器工作區中用程式設計助手搭建應用，運行並預覽效果。',
        description:
          '從最小的可用流程講起，例如添加一條記錄後刷新頁面仍能看到它。讓 Replit 完成第一版，在瀏覽器裡實際操作，再核對數據儲存方式與部署設定。',
      },
      ko: {
        tagline: '브라우저에서 AI 에이전트와 앱을 만들고 실행하기',
        description:
          '도구에 꼭 필요한 기능만 설명하고 처음부터 끝까지 작동하는 흐름 하나를 구현해 달라고 하세요. 브라우저에서 실행해 저장한 데이터가 유지되는지 시험하고 공개 전에 호스팅 설정을 검토하세요.',
      },
      fr: {
        tagline: 'Créez et lancez une application dans le navigateur avec un agent IA.',
        description:
          'Décrivez la version minimale de l’outil et demandez à l’agent de réaliser un parcours fonctionnel complet. Essayez-le dans le navigateur, testez la gestion des données sauvegardées et vérifiez les paramètres d’hébergement avant de rendre l’application publique.',
      },
      de: {
        tagline: 'Mit einem KI-Agenten eine App im Browser entwickeln und ausführen.',
        description:
          'Beschreiben Sie die kleinste sinnvolle Version des Werkzeugs und lassen Sie den Agenten einen vollständigen Ablauf umsetzen. Probieren Sie ihn im Browser aus, testen Sie den Umgang mit gespeicherten Daten und prüfen Sie vor der Veröffentlichung die Hosting-Einstellungen.',
      },
      ru: {
        tagline: 'Разработка и запуск приложений с ИИ в браузере',
        description:
          'Опишите простейшую версию инструмента и поручите агенту реализовать один законченный сценарий. Запустите приложение в браузере и проверьте работу с сохранёнными данными. Перед публикацией изучите настройки хостинга.',
      },
      es: {
        tagline: 'Crea y ejecuta una aplicación con un agente en el navegador.',
        description:
          'Describe la versión mínima de una herramienta y pide al agente que implemente un recorrido completo. Ejecútala en el navegador, comprueba que conserve los datos guardados y revisa la configuración de alojamiento antes de publicarla.',
      },
      pt: {
        tagline: 'Crie e execute um aplicativo com um agente no navegador.',
        description:
          'Descreva a versão mínima da ferramenta e peça ao agente que implemente um fluxo completo. Execute o aplicativo no navegador e veja como ele lida com dados salvos. Confira as configurações de hospedagem antes de publicar.',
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
      'zh-tw': {
        tagline: '查看後續論文如何引用某項發現，識別支持或質疑它的證據。',
        description:
          '檢索一篇論文，閱讀其他作者引用它的具體段落。Scite 按引用語境分類，方便定位存在分歧的研究。判斷結論之前，仍需結合上下文和實驗條件。',
      },
      ko: {
        tagline: '후속 논문이 연구 결과를 지지하거나 반박하는 맥락 찾기',
        description:
          '논문을 검색하고 다른 저자가 인용한 문장을 읽으세요. Scite는 인용 맥락을 분류해 이견을 찾는 데 도움을 줍니다. 분류만 보고 판단하기 전에 주변 문단도 읽으세요.',
      },
      fr: {
        tagline: 'Découvrez comment d’autres études confirment ou contestent un résultat.',
        description:
          'Recherchez un article et lisez les passages où d’autres auteurs le citent. Scite classe les citations selon leur contexte pour faire ressortir les désaccords. Lisez les paragraphes voisins avant de tirer une conclusion de ce classement.',
      },
      de: {
        tagline: 'Erkennen, wie spätere Studien einen Befund stützen oder infrage stellen.',
        description:
          'Suchen Sie eine Publikation und lesen Sie, wie andere Arbeiten sie zitieren. Scite ordnet die Zitate nach ihrem Kontext und macht so Widersprüche sichtbar. Lesen Sie auch die umliegenden Absätze, bevor Sie aus der Einordnung Schlüsse ziehen.',
      },
      ru: {
        tagline: 'Как другие статьи подтверждают или оспаривают выводы',
        description:
          'Найдите статью и прочитайте, в каком контексте на неё ссылаются другие авторы. Группировка цитат в Scite помогает замечать разногласия. Перед выводами о позиции авторов прочитайте и соседние абзацы.',
      },
      es: {
        tagline: 'Comprueba cómo otros estudios respaldan o cuestionan un hallazgo.',
        description:
          'Busca un artículo y lee los pasajes en los que otros autores lo citan. Scite agrupa las citas según su contexto para facilitar la detección de desacuerdos. Lee los párrafos cercanos antes de sacar conclusiones.',
      },
      pt: {
        tagline: 'Veja como outros estudos apoiam ou contestam um resultado.',
        description:
          'Busque um artigo e leia os trechos em que outros autores o citam. O Scite agrupa as citações pelo contexto, o que ajuda a identificar divergências. Leia os parágrafos ao redor antes de tirar conclusões pela classificação.',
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
      'zh-tw': {
        tagline: '把產品構想變成可編輯的多屏原型，逐個調整界面控件。',
        description:
          '說明使用者是誰、要完成哪項任務，再生成連續的幾張界面。調整按鈕與輸入框，串起完整流程。邀請試用前換上真實文案，檢查字段長度是否合適。',
      },
      ko: {
        tagline: '제품 아이디어로 여러 화면의 편집 가능한 시안 만들기',
        description:
          '누가 제품을 사용하며 어떤 일을 끝내야 하는지 설명하세요. 여러 화면을 만들고 각 버튼과 입력란을 조정하면서 사용 흐름을 시험하세요. 의견을 받기 전에 실제 문구와 현실적인 길이의 입력값을 넣으세요.',
      },
      fr: {
        tagline: 'Transformez une idée en maquette modifiable sur plusieurs écrans.',
        description:
          'Précisez qui utilisera le produit et dans quel but. Générez plusieurs écrans et ajustez les contrôles pour tester un parcours. Avant de solliciter des avis, utilisez les vrais textes et des champs de longueur réaliste.',
      },
      de: {
        tagline: 'Eine Produktidee als bearbeitbaren Entwurf mit mehreren Ansichten umsetzen.',
        description:
          'Beschreiben Sie die Zielgruppe und ihre Aufgabe. Erstellen Sie mehrere Ansichten und passen Sie die Bedienelemente an, um einen Ablauf zu testen. Verwenden Sie echte Texte und realistische Feldlängen, bevor Sie Rückmeldungen einholen.',
      },
      ru: {
        tagline: 'Редактируемый макет из нескольких экранов по описанию',
        description:
          'Опишите пользователя и задачу, которую ему предстоит решить. Создайте несколько экранов и настройте элементы управления, чтобы проверить сценарий. До сбора отзывов подставьте реальные тексты и данные правдоподобной длины.',
      },
      es: {
        tagline: 'Convierte una idea en una maqueta editable de varias pantallas.',
        description:
          'Describe quién usará el producto y qué tarea quiere completar. Genera varias pantallas y ajusta los controles para probar el recorrido. Usa textos reales y campos de longitud realista antes de pedir opiniones.',
      },
      pt: {
        tagline: 'Transforme uma ideia em um modelo editável com várias telas.',
        description:
          'Descreva quem usará o produto e qual tarefa precisa concluir. Gere telas e ajuste os controles para testar o fluxo. Use textos reais e campos de tamanho realista antes de pedir a opinião dos usuários.',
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
      'zh-tw': {
        tagline: '在電腦上運行本地語言模型，離線完成寫作和摘要任務。',
        description:
          '先在 Jan 中下載適合設備內存的模型，然後斷網測試寫作與概括。模型大小會影響速度和輸出質量。若切換到外部模型服務，提示詞的處理位置也會改變。',
      },
      ko: {
        tagline: '내 컴퓨터에서 언어 모델을 실행하고 오프라인으로 글쓰기',
        description:
          'Jan에서 호환되는 모델을 내려받고 인터넷 연결 없이 글쓰기나 요약을 시도하세요. 사용 가능한 메모리에 맞는 모델을 고르세요. 외부 서비스에 연결하면 프롬프트 처리 위치가 달라집니다.',
      },
      fr: {
        tagline: 'Rédigez hors ligne avec un modèle de langue installé sur votre ordinateur.',
        description:
          'Téléchargez dans Jan un modèle compatible adapté à la mémoire disponible. Essayez de rédiger ou de résumer un texte sans connexion. Si vous connectez un fournisseur externe, vos demandes seront traitées ailleurs.',
      },
      de: {
        tagline: 'Mit einem lokalen Sprachmodell offline auf dem eigenen Rechner schreiben.',
        description:
          'Laden Sie in Jan ein kompatibles Modell herunter, das zum verfügbaren Arbeitsspeicher passt. Probieren Sie das Schreiben oder Zusammenfassen ohne Netzverbindung aus. Wenn Sie einen externen Anbieter einbinden, ändert sich der Ort, an dem Ihre Eingaben verarbeitet werden.',
      },
      ru: {
        tagline: 'Локальная языковая модель для работы без интернета',
        description:
          'Загрузите в Jan совместимую модель и попробуйте написать текст или сделать выжимку без сети. Учитывайте доступную память компьютера. При подключении внешнего провайдера место обработки ваших запросов изменится.',
      },
      es: {
        tagline: 'Usa un modelo local para escribir sin conexión.',
        description:
          'Descarga en Jan un modelo compatible con la memoria de tu equipo. Prueba a redactar o resumir sin conexión. Si conectas un proveedor externo, cambiará el lugar donde se procesan las instrucciones.',
      },
      pt: {
        tagline: 'Rode um modelo de linguagem no computador e escreva offline.',
        description:
          'Baixe no Jan um modelo compatível com a memória disponível. Experimente escrever ou resumir textos sem internet. Ao conectar um provedor externo, você muda o local em que as instruções são processadas.',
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
      'zh-tw': {
        tagline: '在本地轉寫多語言錄音，導出帶時間軸的字幕或純文本。',
        description:
          '安裝開源語音識別工具和 FFmpeg，按設備性能選擇模型大小，導入音訊後生成文稿或字幕。發佈之前重點校對人名、多人同時發言和長時間靜音的部分。',
      },
      ko: {
        tagline: '여러 언어의 녹음을 로컬에서 받아쓰고 자막으로 내보내기',
        description:
          '오픈 소스 음성 인식 패키지와 FFmpeg를 설치하세요. 모델 크기를 고르고 녹음을 텍스트나 시간 정보가 있는 자막으로 변환하세요. 공개 전 고유명사와 겹치는 발화, 긴 무음 구간을 확인하세요.',
      },
      fr: {
        tagline: 'Transcrivez des enregistrements multilingues en local et exportez les sous-titres.',
        description:
          'Installez le logiciel libre de reconnaissance vocale et FFmpeg. Choisissez une taille de modèle et convertissez le fichier audio en texte ou en sous-titres horodatés. Avant publication, vérifiez les noms propres, les voix qui se chevauchent et les silences.',
      },
      de: {
        tagline: 'Mehrsprachige Aufnahmen lokal transkribieren und Untertitel exportieren.',
        description:
          'Installieren Sie die quelloffene Spracherkennungssoftware und FFmpeg. Wählen Sie die Modellgröße und wandeln Sie eine Audiodatei in Text oder Untertitel mit Zeitangaben um. Prüfen Sie vor der Veröffentlichung Eigennamen, gleichzeitig sprechende Personen und längere Pausen.',
      },
      ru: {
        tagline: 'Локальная расшифровка записей и экспорт субтитров',
        description:
          'Установите открытый пакет распознавания речи и FFmpeg. Выберите размер модели и преобразуйте аудио в текст или субтитры с таймкодами. Перед публикацией проверьте имена, одновременную речь и длинные паузы.',
      },
      es: {
        tagline: 'Transcribe grabaciones en tu equipo y exporta subtítulos.',
        description:
          'Instala el paquete de reconocimiento de voz de código abierto y FFmpeg. Elige el tamaño del modelo y genera texto o subtítulos sincronizados en distintos idiomas. Revisa nombres propios, voces superpuestas y silencios antes de publicar.',
      },
      pt: {
        tagline: 'Transcreva gravações localmente e exporte legendas.',
        description:
          'Instale o pacote de reconhecimento de fala de código aberto e o FFmpeg. Escolha o tamanho do modelo e converta o áudio em texto ou legendas sincronizadas. Revise nomes próprios, falas sobrepostas e silêncios antes de publicar.',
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
      'zh-tw': {
        tagline: '剪輯短影片並自動生成字幕，調整豎屏構圖和字幕斷句。',
        description:
          '裁掉口播中的多餘片段，識別語音後按照停頓調整字幕。預覽時給平臺底部文案和右側按鈕留出空間，導出前複核人名與數字。',
      },
      ko: {
        tagline: '짧은 영상을 편집하고 세로 화면에 맞춰 자막 넣기',
        description:
          '인물이 말하는 영상을 다듬고 자동 자막을 만드세요. 자연스럽게 쉬는 지점에서 줄을 나누고 게시할 플랫폼의 조작 버튼이 가리는 부분도 미리 확인하세요. 내보내기 전에 이름과 숫자를 교정하세요.',
      },
      fr: {
        tagline: 'Montez des vidéos courtes, sous-titrez-les et passez au format vertical.',
        description:
          'Raccourcissez une séquence face caméra et générez les sous-titres automatiques. Placez les retours à la ligne aux pauses naturelles et tenez compte des commandes de la plateforme lors de la prévisualisation. Corrigez les noms et les chiffres avant l’export.',
      },
      de: {
        tagline: 'Kurzvideos schneiden, untertiteln und fürs Hochformat anpassen.',
        description:
          'Kürzen Sie eine Aufnahme, in der jemand in die Kamera spricht, und erstellen Sie automatisch Untertitel. Setzen Sie Zeilenumbrüche an natürlichen Pausen. Beachten Sie in der Vorschau die Bedienelemente der Zielplattform und korrigieren Sie vor dem Export Namen und Zahlen.',
      },
      ru: {
        tagline: 'Монтаж коротких роликов и субтитры для вертикальных видео',
        description:
          'Обрежьте фрагмент с говорящим в кадре и создайте автоматические субтитры. Расставьте переносы по паузам. Проверьте, не закроют ли текст кнопки выбранной платформы. До экспорта исправьте имена и цифры.',
      },
      es: {
        tagline: 'Edita vídeos cortos y adapta los subtítulos al formato vertical.',
        description:
          'Recorta una intervención a cámara y genera subtítulos automáticos. Ajusta los saltos de línea a las pausas y revisa que los controles de la plataforma de destino no tapen el texto. Corrige nombres y cifras antes de exportar.',
      },
      pt: {
        tagline: 'Edite vídeos curtos e adapte as legendas ao formato vertical.',
        description:
          'Corte um vídeo de alguém falando para a câmera e gere legendas automáticas. Ajuste as quebras de linha às pausas da fala e veja se os controles da plataforma cobrem o texto. Corrija nomes e números antes de exportar.',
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
      'zh-tw': {
        tagline: '把中文會議錄音整理成可搜索的逐字稿，定位討論與待辦。',
        description:
          '徵得同意後，使用飛書妙記將會議轉寫成文稿。搜索討論主題，回聽對應錄音，再把重點段落分享給協作者。涉及內部資訊時先檢查分享權限。',
      },
      ko: {
        tagline: '중국어 회의 녹음에서 발언을 찾고 후속 작업 정리하기',
        description:
          '동의를 받은 녹음을 Feishu에서 텍스트로 변환하세요. 주제를 검색해 해당 구간을 다시 듣고 핵심 발언을 팀과 공유하세요. 민감한 회의록은 전달하기 전에 공유 권한을 확인하세요.',
      },
      fr: {
        tagline: 'Retrouvez les échanges de réunions en chinois et suivez les tâches.',
        description:
          'Avec l’accord des participants, transcrivez un enregistrement dans Feishu. Recherchez un sujet, réécoutez l’extrait correspondant et partagez le passage clé avec l’équipe. Vérifiez les droits d’accès avant de diffuser un compte rendu sensible.',
      },
      de: {
        tagline: 'Chinesische Besprechungen durchsuchen und Aufgaben nachverfolgen.',
        description:
          'Transkribieren Sie eine Aufnahme nach Zustimmung der Beteiligten in Feishu. Suchen Sie nach einem Thema, hören Sie die entsprechende Stelle an und teilen Sie die zentrale Passage mit dem Team. Prüfen Sie vor der Weitergabe vertraulicher Protokolle die Zugriffsrechte.',
      },
      ru: {
        tagline: 'Поиск по записям встреч на китайском и работа с задачами',
        description:
          'С согласия участников сделайте расшифровку записи в Feishu. Найдите нужную тему, прослушайте соответствующий фрагмент и поделитесь им с коллегами. Перед рассылкой конфиденциального протокола проверьте права доступа.',
      },
      es: {
        tagline: 'Busca en reuniones en chino y da seguimiento a las tareas.',
        description:
          'Con permiso, transcribe una grabación en Feishu. Busca un tema, escucha el fragmento de audio y compártelo con el equipo. Revisa los permisos de acceso antes de distribuir actas con información sensible.',
      },
      pt: {
        tagline: 'Pesquise em reuniões em chinês e acompanhe tarefas.',
        description:
          'Com autorização, transcreva a gravação no Feishu. Busque um tema, ouça o áudio correspondente e compartilhe o trecho com a equipe. Confira as permissões de acesso antes de distribuir atas com informações sensíveis.',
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
      'zh-tw': {
        tagline: '用節點搭建可複用的圖像生成流程，逐步調整模型和參數。',
        description:
          '把模型加載、採樣和輸出節點連接起來，逐步檢查生成效果。儲存工作流時記下所用模型與擴展名稱，方便團隊復現。本地運行速度取決於硬件和模型大小。',
      },
      ko: {
        tagline: '노드를 연결해 반복해서 쓸 이미지 생성 과정 만들기',
        description:
          '모델 불러오기와 샘플링, 출력 노드를 연결하세요. 팀원이 같은 과정을 재현할 수 있도록 모델과 확장 기능 이름을 함께 저장하세요. 로컬 생성 속도는 하드웨어와 모델 크기에 따라 달라집니다.',
      },
      fr: {
        tagline: 'Reliez des nœuds visuels pour réutiliser vos étapes de création d’images.',
        description:
          'Reliez les nœuds de chargement du modèle, d’échantillonnage et de sortie. Enregistrez le flux avec les noms des modèles et des extensions pour que l’équipe puisse le reproduire. En local, la vitesse de génération dépend du matériel et de la taille du modèle.',
      },
      de: {
        tagline: 'Wiederverwendbare Abläufe für die Bilderzeugung aus Knoten aufbauen.',
        description:
          'Verbinden Sie Knoten für das Laden des Modells, das Sampling und die Ausgabe. Speichern Sie den Ablauf mit den Namen der Modelle und Erweiterungen, damit das Team ihn nachstellen kann. Die lokale Rechenzeit hängt von Hardware und Modellgröße ab.',
      },
      ru: {
        tagline: 'Повторяемые схемы генерации изображений из узлов',
        description:
          'Соедините узлы загрузки модели, сэмплирования и вывода. Сохраните схему вместе с названиями моделей и расширений, чтобы коллеги могли повторить процесс. Скорость локальной генерации зависит от оборудования и размера модели.',
      },
      es: {
        tagline: 'Conecta nodos visuales para reutilizar procesos de imagen.',
        description:
          'Une nodos de carga del modelo, muestreo y salida para crear un flujo de generación. Guarda los nombres de modelos y extensiones para que el equipo pueda reproducirlo. La velocidad local depende del equipo y del tamaño del modelo.',
      },
      pt: {
        tagline: 'Conecte nós visuais para reutilizar fluxos de geração de imagens.',
        description:
          'Ligue os nós de carregamento do modelo, amostragem e saída. Salve o fluxo com os nomes dos modelos e das extensões para que a equipe consiga reproduzi-lo. A velocidade local varia com o hardware e o tamanho do modelo.',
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
      'zh-tw': {
        tagline: '在編輯器或終端裡運行開源程式設計助手，分步審閱代碼改動。',
        description:
          '給 Cline 一項明確的修改任務，逐步檢查它提出的文件變更與命令。可選擇本地模型或連接外部服務。長任務開始前先核對模型成本與操作審批設定。',
      },
      ko: {
        tagline: '편집기나 터미널에서 오픈 소스 코딩 에이전트 사용하기',
        description:
          'Cline에 구체적인 수정 사항을 전달하고 작업 중 제안하는 파일 변경과 명령어를 검토하세요. 로컬 모델과 외부 서비스 중 하나를 선택할 수 있습니다. 긴 작업 전에는 모델 비용과 승인 설정을 확인하세요.',
      },
      fr: {
        tagline: 'Utilisez un agent de programmation libre dans l’éditeur ou le terminal.',
        description:
          'Confiez une modification précise à Cline et examinez au fil du travail les changements de fichiers et les commandes proposés. Choisissez un modèle local ou connectez un fournisseur. Vérifiez les coûts du modèle et les paramètres d’approbation avant une tâche longue.',
      },
      de: {
        tagline: 'Einen quelloffenen Programmieragenten im Editor oder Terminal nutzen.',
        description:
          'Geben Sie Cline eine konkrete Änderung vor und prüfen Sie während der Arbeit die vorgeschlagenen Dateiänderungen und Befehle. Wählen Sie ein lokales Modell oder binden Sie einen Anbieter ein. Prüfen Sie vor längeren Aufgaben die Modellkosten und Freigabeeinstellungen.',
      },
      ru: {
        tagline: 'Открытый ИИ-агент для работы в редакторе и терминале',
        description:
          'Поставьте Cline конкретную задачу и проверяйте предлагаемые изменения файлов и команды. Выберите локальную модель или подключите провайдера. Перед долгой задачей проверьте стоимость модели и порядок подтверждения действий.',
      },
      es: {
        tagline: 'Usa un agente de programación en tu editor o terminal.',
        description:
          'Pide a Cline un cambio concreto y revisa los comandos y las modificaciones de archivos que proponga. Elige un modelo local o conecta un proveedor. Comprueba los costes y permisos antes de iniciar una tarea larga.',
      },
      pt: {
        tagline: 'Use um agente de código aberto no editor ou terminal.',
        description:
          'Peça ao Cline uma alteração específica e acompanhe as edições e os comandos propostos. Escolha um modelo local ou conecte um provedor. Confira os custos e as configurações de aprovação antes de iniciar uma tarefa longa.',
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
      'zh-tw': {
        tagline: '用中文檢索公開資料，順著關聯問題繼續查找原始出處。',
        description:
          '在秘塔 AI 搜索中提出一個具體問題，沿引用回到原始公告。加入時間、地區或產品版本可縮小範圍。橫向比較結果時，先確認來源的發佈日期和適用條件。',
      },
      ko: {
        tagline: '중국어 자료를 검색하고 관련 질문 탐색하기',
        description:
          '범위를 좁힌 중국어 질문으로 시작해 인용 링크에서 최초 발표를 찾으세요. 날짜나 지역, 제품 버전을 덧붙여 결과를 추리세요. 주장을 비교하기 전 게시 날짜도 확인하세요.',
      },
      fr: {
        tagline: 'Explorez les sources en chinois et les questions connexes.',
        description:
          'Posez une question ciblée en chinois et suivez les références pour retrouver l’annonce d’origine. Précisez une date, un lieu ou une version du produit pour affiner les résultats. Vérifiez les dates de publication avant de comparer les affirmations.',
      },
      de: {
        tagline: 'Chinesische Quellen recherchieren und verwandte Fragen erkunden.',
        description:
          'Stellen Sie eine eng gefasste Frage auf Chinesisch und folgen Sie den Quellenangaben zur Originalmeldung. Grenzen Sie die Treffer mit Datum, Ort oder Produktversion ein. Prüfen Sie vor dem Vergleich die Veröffentlichungsdaten.',
      },
      ru: {
        tagline: 'Поиск по китайским источникам и смежным темам',
        description:
          'Начните с точного вопроса на китайском. По ссылкам найдите исходное сообщение. Добавьте дату, место или версию продукта, чтобы сузить поиск. Перед сравнением утверждений сверьте даты публикаций.',
      },
      es: {
        tagline: 'Busca fuentes en chino y explora preguntas relacionadas.',
        description:
          'Haz una consulta precisa en chino y sigue las citas hasta el anuncio original. Añade una fecha, un lugar o una versión del producto para acotar la búsqueda. Comprueba cuándo se publicó cada fuente antes de comparar afirmaciones.',
      },
      pt: {
        tagline: 'Pesquise fontes em chinês e explore perguntas relacionadas.',
        description:
          'Faça uma consulta bem delimitada em chinês e siga as referências até o anúncio original. Inclua data, local ou versão do produto para refinar a busca. Verifique quando cada fonte foi publicada antes de comparar as afirmações.',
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
      'zh-tw': {
        tagline: '用商品實拍圖生成電商場景圖、營銷海報和社交平臺素材。',
        description:
          '上傳商品照片，為不同銷售渠道嘗試多種背景與構圖。比較光線和裁切效果後，重點核對顏色、包裝文字及配件，避免生成的畫面與真實商品不符。',
      },
      ko: {
        tagline: '제품 사진을 쇼핑몰과 SNS에 맞게 연출하기',
        description:
          '제품 사진을 올리고 판매 채널을 선택해 상품 페이지나 캠페인에 쓸 여러 장면을 만드세요. 조명과 자르기 방식을 비교한 뒤 포장과 색상, 구성품이 실물과 같은지 확인하세요.',
      },
      fr: {
        tagline: 'Adaptez vos photos de produits aux boutiques en ligne et aux réseaux sociaux.',
        description:
          'Importez une photo, choisissez un canal de vente et générez plusieurs décors pour une fiche produit ou une campagne. Comparez les éclairages et les cadrages. Vérifiez que l’emballage, les couleurs et les accessoires fournis correspondent toujours au produit réel.',
      },
      de: {
        tagline: 'Produktfotos für Onlineshops und soziale Netzwerke aufbereiten.',
        description:
          'Laden Sie ein Produktfoto hoch, wählen Sie einen Vertriebskanal und erstellen Sie verschiedene Szenen für ein Angebot oder eine Kampagne. Vergleichen Sie Licht und Bildausschnitt. Prüfen Sie, ob Verpackung, Farben und mitgeliefertes Zubehör dem echten Produkt entsprechen.',
      },
      ru: {
        tagline: 'Фото товаров для маркетплейсов и соцсетей',
        description:
          'Загрузите фото товара, выберите площадку и создайте разные варианты окружения для карточки или рекламы. Сравните освещение и кадрирование. Убедитесь, что упаковка, цвета и комплектация совпадают с реальным товаром.',
      },
      es: {
        tagline: 'Adapta fotos de productos para tiendas y redes sociales.',
        description:
          'Sube una foto, elige un canal de venta y genera varias escenas para una ficha o campaña. Compara encuadres e iluminación. Verifica que el envase, los colores y los accesorios incluidos coincidan con el producto real.',
      },
      pt: {
        tagline: 'Adapte fotos de produtos para lojas e redes sociais.',
        description:
          'Envie uma foto, escolha o canal de venda e gere cenas alternativas para o anúncio ou a campanha. Compare a iluminação e o enquadramento. Confira se a embalagem, as cores e os acessórios incluídos correspondem ao produto real.',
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
      'zh-tw': {
        tagline: '從零散想法出發，寫出適合口播的中文短影片講稿。',
        description:
          '告訴豆包選題、目標聽眾和計劃時長，比較幾個開頭，再把書面語較重的部分改成日常表達。選好版本後完整朗讀一次，檢查長句並記錄實際用時。',
      },
      ko: {
        tagline: '아이디어를 자연스러운 중국어 구어체 대본으로 만들기',
        description:
          '주제와 청중, 발표 시간을 설명하세요. 도입부를 여러 개 비교하고 딱딱한 문장을 일상 표현으로 고쳐 달라고 하세요. 소리 내어 읽으며 긴 문장을 찾고 실제 소요 시간을 재세요.',
      },
      fr: {
        tagline: 'Passez d’une idée à un texte naturel à dire en chinois.',
        description:
          'Précisez le sujet, le public et le temps de parole. Comparez plusieurs accroches et demandez à Doubao de reformuler les passages trop formels en langage courant. Lisez le texte à voix haute pour repérer les phrases longues et vérifier la durée réelle.',
      },
      de: {
        tagline: 'Aus einer Idee einen natürlich klingenden chinesischen Sprechtext machen.',
        description:
          'Nennen Sie Thema, Publikum und Redezeit. Vergleichen Sie mehrere Einstiege und lassen Sie Doubao förmliche Passagen in Alltagssprache umschreiben. Lesen Sie den Text laut vor, um lange Sätze zu erkennen und die tatsächliche Dauer zu prüfen.',
      },
      ru: {
        tagline: 'Разговорный сценарий на китайском из короткой идеи',
        description:
          'Опишите тему, аудиторию и длительность выступления. Сравните несколько вступлений и попросите Doubao заменить формальные обороты разговорными. Прочитайте текст вслух, чтобы найти длинные фразы и проверить хронометраж.',
      },
      es: {
        tagline: 'Convierte una idea en un guion coloquial en chino.',
        description:
          'Indica el tema, el público y la duración. Compara varios comienzos y pide a Doubao que reformule los pasajes formales en lenguaje cotidiano. Lee en voz alta para detectar frases largas y medir la duración real.',
      },
      pt: {
        tagline: 'Passe de uma ideia a um roteiro coloquial em chinês.',
        description:
          'Informe o tema, o público e o tempo de fala. Compare aberturas e peça ao Doubao que reescreva os trechos formais em linguagem cotidiana. Leia em voz alta para localizar frases longas e conferir a duração real.',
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
      'zh-tw': {
        tagline: '降低人聲錄音中的環境噪聲和室內回聲，改善對白清晰度。',
        description:
          '選擇同時包含輕聲和響亮對白的錄音片段，上傳到 Enhance Speech，戴耳機對比處理前後的效果。留意降噪後音色是否仍然自然，再決定要不要處理整段。',
      },
      ko: {
        tagline: '목소리 녹음에서 울림과 배경 소음 줄이기',
        description:
          '조용한 부분과 큰 소리가 모두 있는 짧은 샘플을 Enhance Speech에 올리세요. 헤드폰으로 원본과 처리 결과를 비교하세요. 효과를 지나치게 적용하면 목소리의 자연스러운 질감이 달라질 수 있습니다.',
      },
      fr: {
        tagline: 'Réduisez l’écho et le bruit de fond des enregistrements de voix.',
        description:
          'Importez un court extrait dans Enhance Speech et comparez-le à l’original au casque. Choisissez un passage qui alterne voix faible et voix forte. Un traitement trop poussé peut altérer le timbre naturel de la voix.',
      },
      de: {
        tagline: 'Raumhall und Hintergrundgeräusche aus Sprachaufnahmen reduzieren.',
        description:
          'Laden Sie eine kurze Sprachprobe in Enhance Speech hoch und vergleichen Sie das Ergebnis über Kopfhörer mit dem Original. Wählen Sie eine Passage mit leisen und lauten Stellen. Eine zu starke Bearbeitung kann den natürlichen Klang der Stimme verändern.',
      },
      ru: {
        tagline: 'Уменьшение эха и фонового шума в записях речи',
        description:
          'Загрузите в Enhance Speech короткую запись с тихими и громкими фрагментами. В наушниках сравните обработанное аудио с оригиналом. Слишком сильная очистка может изменить естественное звучание голоса.',
      },
      es: {
        tagline: 'Reduce el eco y el ruido de fondo en grabaciones de voz.',
        description:
          'Sube a Enhance Speech una muestra con pasajes suaves y fuertes. Usa auriculares para compararla con el original. Si aplicas demasiada reducción de ruido, puede cambiar el timbre natural de la voz.',
      },
      pt: {
        tagline: 'Reduza o eco e o ruído de fundo nas gravações de voz.',
        description:
          'Envie ao Enhance Speech uma amostra com trechos de volume baixo e alto. Compare com o original usando fones de ouvido. A limpeza excessiva pode alterar o timbre natural da voz.',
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
      'zh-tw': {
        tagline: '從參考圖出發設計動態鏡頭，在同一項目中反覆打磨場景。',
        description:
          '收集場景參考圖，說明運鏡方向與預期節奏。先比較幾版短鏡頭，再在同一個項目中繼續修改選中的片段。多鏡頭剪輯時，留意光照和物體位置能否接上。',
      },
      ko: {
        tagline: '참고 이미지로 장면을 구상하고 움직이는 영상으로 만들기',
        description:
          '장면에 쓸 참고 이미지를 모으고 카메라 동선을 설명하세요. 짧은 버전을 비교해 하나를 고른 뒤 같은 프로젝트 안에서 다듬으세요. 장면 사이에 조명과 물체의 위치가 바뀌지 않는지 살펴보세요.',
      },
      fr: {
        tagline: 'Passez d’images de référence à des plans en mouvement.',
        description:
          'Rassemblez des références pour une scène et décrivez la trajectoire de la caméra. Testez plusieurs plans courts et affinez la prise retenue dans le même projet. Surveillez les changements de lumière et de position des objets entre les plans.',
      },
      de: {
        tagline: 'Von der Bildvorlage zur bewegten Szene gelangen.',
        description:
          'Sammeln Sie Bildvorlagen für eine Szene und beschreiben Sie die Kamerafahrt. Probieren Sie kurze Varianten aus und verfeinern Sie die ausgewählte Aufnahme im selben Projekt. Achten Sie zwischen den Einstellungen auf wechselndes Licht und die Position von Gegenständen.',
      },
      ru: {
        tagline: 'От визуальных образцов к сценам в движении',
        description:
          'Соберите примеры для сцены и опишите траекторию камеры. Сравните короткие варианты, а выбранный дубль доработайте в том же проекте. Следите, чтобы освещение и расположение предметов не менялись между кадрами без причины.',
      },
      es: {
        tagline: 'Convierte imágenes de referencia en planos en movimiento.',
        description:
          'Reúne referencias de la escena y describe el recorrido de la cámara. Prueba variantes cortas y pule la toma elegida en el mismo proyecto. Vigila la iluminación y la posición de los objetos entre planos.',
      },
      pt: {
        tagline: 'Transforme referências visuais em cenas em movimento.',
        description:
          'Reúna imagens da cena e descreva o percurso da câmera. Experimente variações curtas e refine a tomada escolhida no mesmo projeto. Observe se a iluminação e a posição dos objetos mudam entre planos.',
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
      'zh-tw': {
        tagline: '在桌面上藉助 AI 助手查找文件、整理事項並規劃日程。',
        description:
          '連接常用工具後，可以請 Raycast AI 查找收據，或根據日曆推薦開會時間。執行前先確認文件移動範圍和日程變更。部分功能對系統與硬件有額外要求。',
      },
      ko: {
        tagline: '데스크톱 도우미로 파일 정리와 일정 관리하기',
        description:
          '연결한 도구에서 영수증을 찾거나 회의 시간을 추천해 달라고 Raycast AI에 요청하세요. 제안된 파일 작업과 일정 변경은 적용하기 전에 확인하세요. 필요한 기기 사양은 기능에 따라 다릅니다.',
      },
      fr: {
        tagline: 'Organisez vos fichiers et votre journée depuis votre bureau.',
        description:
          'Demandez à Raycast AI de retrouver un reçu ou de proposer un créneau de réunion à l’aide des outils connectés. Vérifiez les actions sur les fichiers et les modifications du calendrier avant de les appliquer. La configuration requise varie selon les fonctions.',
      },
      de: {
        tagline: 'Mit einem Desktop-Assistenten Dateien ordnen und den Tag planen.',
        description:
          'Lassen Sie Raycast AI mithilfe verbundener Anwendungen einen Beleg finden oder einen Besprechungstermin vorschlagen. Prüfen Sie geplante Dateiaktionen und Kalenderänderungen, bevor Sie sie übernehmen. Die Geräteanforderungen unterscheiden sich je nach Funktion.',
      },
      ru: {
        tagline: 'Помощник на компьютере для работы с файлами и расписанием',
        description:
          'Попросите Raycast AI найти чек или предложить время встречи через подключённые приложения. Проверьте операции с файлами и изменения календаря перед их применением. Требования к устройству зависят от функции.',
      },
      es: {
        tagline: 'Organiza archivos y planifica el día desde el escritorio.',
        description:
          'Pide a Raycast AI que encuentre un recibo o sugiera una hora de reunión con las herramientas conectadas. Revisa los cambios propuestos en archivos y calendario antes de aplicarlos. Los requisitos del equipo dependen de cada función.',
      },
      pt: {
        tagline: 'Organize arquivos e planeje o dia pelo computador.',
        description:
          'Peça ao Raycast AI que encontre um recibo ou sugira um horário de reunião usando as ferramentas conectadas. Confira as alterações propostas nos arquivos e na agenda antes de aplicá-las. Os requisitos do dispositivo variam conforme o recurso.',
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
      'zh-tw': {
        tagline: '藉助參考圖片探索角色造型，試出不同姿態與場景概念圖。',
        description:
          '從角色參考圖出發，保持整體視覺方向，分別嘗試不同姿勢和背景。挑選同一系列的插圖時，逐張對照服裝細節與面部特徵，避免角色外觀前後不一。',
      },
      ko: {
        tagline: '참고 이미지로 캐릭터와 배경의 콘셉트 잡기',
        description:
          '기준 이미지로 캐릭터의 인상을 정하고 여러 초안에서 자세와 배경을 바꿔 보세요. 하나의 시리즈에 넣을 이미지를 고를 때는 옷의 세부 묘사와 얼굴 생김새를 비교하세요.',
      },
      fr: {
        tagline: 'Imaginez des personnages et des décors à partir d’images de référence.',
        description:
          'Appuyez-vous sur une image de référence pour définir l’apparence d’un personnage, puis faites varier sa pose et le décor. Comparez les vêtements et les traits du visage pour ne retenir que les images qui forment une série cohérente.',
      },
      de: {
        tagline: 'Figuren und Szenen anhand von Bildvorlagen entwerfen.',
        description:
          'Nutzen Sie eine Vorlage für das Aussehen einer Figur und variieren Sie Haltung und Hintergrund in mehreren Entwürfen. Vergleichen Sie Kleidungsdetails und Gesichtszüge, um Bilder für eine stimmige Serie auszuwählen.',
      },
      ru: {
        tagline: 'Эскизы персонажей и сцен по образцам',
        description:
          'Задайте облик персонажа с помощью исходного изображения. Попробуйте разные позы и фоны на серии эскизов. Сравните детали одежды и черты лица, чтобы сохранить единый облик на выбранных изображениях.',
      },
      es: {
        tagline: 'Diseña personajes y escenas a partir de referencias visuales.',
        description:
          'Usa una imagen para definir el aspecto del personaje y prueba varias poses y fondos. Compara la ropa y los rasgos faciales antes de elegir las imágenes que formarán una serie coherente.',
      },
      pt: {
        tagline: 'Crie personagens e cenas com referências visuais.',
        description:
          'Use uma imagem para orientar a aparência de um personagem. Varie a pose e o cenário nos esboços. Compare as roupas e os traços do rosto antes de selecionar imagens para uma série visualmente coerente.',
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
      'zh-tw': {
        tagline: '在集成開發環境中拆分程式設計任務，查看助手修改的代碼。',
        description:
          '描述一個小功能和驗收條件，讓 TRAE 先定位涉及的文件再開始修改。運行實際應用，測試空輸入和請求失敗等邊界情況，確認無誤後再保留改動。',
      },
      ko: {
        tagline: 'IDE에서 에이전트와 개발을 계획하고 변경 내역 검토하기',
        description:
          '작은 기능과 완료 기준을 설명하고 수정 전에 관련 파일부터 찾아 달라고 하세요. 앱을 실행해 빈 입력과 요청 실패 같은 예외 상황까지 확인한 다음 변경을 적용하세요.',
      },
      fr: {
        tagline: 'Planifiez une tâche avec un agent et relisez le code dans votre IDE.',
        description:
          'Décrivez une petite fonctionnalité et ses critères d’acceptation. Demandez à TRAE d’identifier les fichiers concernés avant de les modifier. Lancez l’application et testez les cas limites, comme une saisie vide ou une requête en échec, avant de valider.',
      },
      de: {
        tagline: 'Programmieraufgaben mit einem Agenten planen und Änderungen in der IDE prüfen.',
        description:
          'Beschreiben Sie eine kleine Funktion samt Abnahmekriterien. Lassen Sie TRAE vor der Bearbeitung die betroffenen Dateien ermitteln. Starten Sie die Anwendung und testen Sie vor der Abnahme Grenzfälle wie eine leere Eingabe oder eine fehlgeschlagene Anfrage.',
      },
      ru: {
        tagline: 'Планирование задач и проверка кода с агентом в IDE',
        description:
          'Опишите небольшую функцию и критерии приёмки. Попросите TRAE найти нужные файлы до начала правок. Запустите приложение и проверьте особые случаи, включая пустой ввод и сбой запроса, прежде чем принимать результат.',
      },
      es: {
        tagline: 'Planifica y revisa cambios de código con un agente en el IDE.',
        description:
          'Describe una función pequeña y sus criterios de aceptación. Pide a TRAE que localice los archivos pertinentes antes de editarlos. Ejecuta la aplicación y prueba casos como un campo vacío o una solicitud fallida antes de aceptar el resultado.',
      },
      pt: {
        tagline: 'Planeje tarefas e revise código com um agente na IDE.',
        description:
          'Descreva uma funcionalidade pequena e os critérios de aceitação. Peça ao TRAE que localize os arquivos relevantes antes de editá-los. Rode o aplicativo e teste casos como campos vazios ou falhas de requisição antes de aceitar as mudanças.',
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
      'zh-tw': {
        tagline: '製作商品印花與字體設計，用樣機預覽圖案的尺寸和位置。',
        description:
          '生成圖形並調整文字，把圖案放在衣物或包裝樣機上觀察比例。確認設計位置後，再按印刷要求核對實際尺寸、顏色設定和素材許可。',
      },
      ko: {
        tagline: '굿즈 그래픽을 디자인하고 제품 목업에 적용하기',
        description:
          '그래픽과 글자를 다듬고 의류나 포장에 얹어 보세요. 목업으로 위치와 크기를 비교하세요. 제작 파일을 넘기기 전 인쇄 규격과 색상 설정, 디자인 소스의 사용 권한을 확인하세요.',
      },
      fr: {
        tagline: 'Créez des motifs et prévisualisez-les sur des maquettes de produits.',
        description:
          'Dessinez un motif, affinez le lettrage et visualisez le rendu sur un vêtement ou un emballage. Comparez la position et l’échelle sur les maquettes. Vérifiez le format d’impression, les réglages colorimétriques et les licences des éléments avant la mise en production.',
      },
      de: {
        tagline: 'Motive gestalten und auf Produktmodellen ansehen.',
        description:
          'Entwerfen Sie eine Grafik, verfeinern Sie den Schriftzug und testen Sie die Wirkung auf Kleidung oder Verpackungen. Vergleichen Sie Größe und Platzierung auf den Modellen. Prüfen Sie vor der Produktion Druckmaße, Farbeinstellungen und Lizenzen der verwendeten Elemente.',
      },
      ru: {
        tagline: 'Графика для товаров с примеркой на макетах',
        description:
          'Создайте рисунок, отредактируйте надпись и посмотрите, как они выглядят на одежде или упаковке. Сравните расположение и масштаб на макетах. Перед печатью проверьте размеры, параметры цвета и лицензии на материалы.',
      },
      es: {
        tagline: 'Diseña gráficos y pruébalos en maquetas de productos.',
        description:
          'Crea el diseño, ajusta las letras y previsualízalo en prendas o envases. Compara tamaño y ubicación en distintas maquetas. Antes de enviar a producción, comprueba las medidas de impresión, los ajustes de color y las licencias de los recursos.',
      },
      pt: {
        tagline: 'Crie estampas e veja como ficam nos produtos.',
        description:
          'Crie uma arte, ajuste as letras e veja a prévia em roupas ou embalagens. Compare a posição e o tamanho em diferentes modelos. Antes da produção, confira as dimensões de impressão, as configurações de cor e as licenças dos materiais.',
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
      'zh-tw': {
        tagline: '圍繞一個研究問題查找論文，比較不同研究得到的結論。',
        description:
          '把研究對象和目標指標寫進問題，篩選相關論文後對比研究設計與樣本規模。若結論看起來相反，先檢查各篇論文衡量指標的方法是否一致。',
      },
      ko: {
        tagline: '연구 질문을 던지고 논문별 결론 비교하기',
        description:
          '대상과 결과 지표가 뚜렷한 질문을 만드세요. Consensus가 찾은 논문을 훑어보고 연구 설계와 표본 크기를 비교하세요. 결론이 엇갈려 보여도 그 이유가 측정 방법의 차이일 수 있습니다.',
      },
      fr: {
        tagline: 'Posez une question de recherche et confrontez les résultats des études.',
        description:
          'Définissez précisément la population étudiée et le résultat à mesurer. Parcourez les articles proposés par Consensus, puis comparez les protocoles et la taille des échantillons. Des méthodes de mesure différentes peuvent expliquer des résultats apparemment contradictoires.',
      },
      de: {
        tagline: 'Eine Forschungsfrage stellen und Studienergebnisse vergleichen.',
        description:
          'Formulieren Sie eine Frage mit klarer Zielgruppe und messbarem Ergebnis. Sichten Sie die von Consensus gefundenen Arbeiten und vergleichen Sie Studiendesigns und Stichprobengrößen. Unterschiedliche Messverfahren können scheinbar widersprüchliche Ergebnisse erklären.',
      },
      ru: {
        tagline: 'Сравнение выводов разных исследований по одному вопросу',
        description:
          'Сформулируйте вопрос с чётко заданной группой участников и показателем результата. Просмотрите найденные статьи, сравните дизайн исследований и размеры выборок. Расхождения в выводах могут объясняться разными способами измерения.',
      },
      es: {
        tagline: 'Compara los resultados de varios artículos científicos.',
        description:
          'Formula una pregunta que defina la población y el resultado de interés. Revisa los artículos que devuelve Consensus y compara los diseños y tamaños de muestra. Dos resultados pueden parecer contradictorios si cada estudio mide el efecto de una forma distinta.',
      },
      pt: {
        tagline: 'Compare os resultados de artigos científicos.',
        description:
          'Formule uma pergunta com a população e o desfecho bem definidos. Examine os artigos que o Consensus encontrou e compare os desenhos dos estudos e os tamanhos das amostras. A forma de medir o desfecho pode explicar resultados que parecem contraditórios.',
      },
    },
    logo: '/brands/consensus.svg',
  },
  {
    slug: 'obs-studio',
    name: 'OBS Studio',
    url: 'https://obsproject.com/',
    category: 'video',
    pricing: 'open-source',
    tags: ['Screen Recording', 'Live Streaming', 'Webcam'],
    copy: {
      en: {
        tagline: 'Record a tutorial with your screen and webcam in one scene.',
        description:
          'Add the app window and webcam as separate sources, then move the camera view clear of the controls. Check the microphone meter in the mixer and play back a short test before recording or going live.',
      },
      zh: {
        tagline: '把窗口和摄像头放在同一画面，录课或直播。',
        description:
          '将演示窗口和摄像头分别添加为来源，调整人像位置，避开要讲解的按钮。说几句话，看看混音器里的麦克风电平是否跳动，再试录一小段回放，确认后开始录制或直播。',
      },
      ja: {
        tagline: '画面とカメラ映像を重ねて解説を録画・配信。',
        description:
          '実演するアプリのウィンドウとカメラを別々のソースとして追加し、操作ボタンに顔が重ならないよう配置します。声を出して音声ミキサーのマイクレベルを確認し、本番前に短い試し録りを再生しましょう。',
      },
      'zh-tw': {
        tagline: '把視窗和攝影機畫面放在一起，錄課或直播。',
        description:
          '分別加入示範用的視窗和攝影機作為來源，移動人像，避開要介紹的按鈕。說幾句話，查看混音器中的麥克風音量表是否有反應，再試錄一小段並回放，確認後再錄影或直播。',
      },
      ko: {
        tagline: '화면과 웹캠 영상을 함께 담아 강의 녹화하기',
        description:
          '시연할 앱 창과 웹캠을 별도 소스로 추가하고 조작 버튼을 가리지 않도록 카메라 화면을 옮기세요. 말을 하면서 오디오 믹서의 마이크 레벨을 확인하고, 녹화나 생방송 전에 짧게 시험 녹화해 재생해 보세요.',
      },
      fr: {
        tagline: 'Filmez l’écran et la webcam dans une même scène.',
        description:
          'Ajoutez la fenêtre de démonstration et la webcam comme deux sources distinctes. Déplacez le portrait pour dégager les commandes, puis vérifiez le niveau du micro dans le mélangeur. Visionnez un court essai avant d’enregistrer le tutoriel ou de passer en direct.',
      },
      de: {
        tagline: 'Bildschirm und Webcam zusammen aufnehmen oder live übertragen.',
        description:
          'Fügen Sie das Programmfenster und die Webcam als eigene Quellen hinzu. Platzieren Sie das Kamerabild so, dass alle Bedienelemente sichtbar bleiben. Prüfen Sie den Mikrofonpegel im Mixer und spielen Sie vor der Aufnahme oder dem Livestream einen kurzen Test ab.',
      },
      ru: {
        tagline: 'Запись уроков с экраном и веб-камерой в одном кадре',
        description:
          'Добавьте окно программы и веб-камеру как отдельные источники. Расположите изображение с камеры так, чтобы оно не заслоняло кнопки. Проверьте уровень микрофона в микшере и просмотрите пробную запись перед съёмкой или эфиром.',
      },
      es: {
        tagline: 'Graba la pantalla y la cámara en una misma escena.',
        description:
          'Añade la ventana de la aplicación y la cámara como fuentes independientes. Mueve la imagen de la cámara para dejar los controles a la vista. Revisa el nivel del micrófono en el mezclador y reproduce una prueba breve antes de grabar o emitir en directo.',
      },
      pt: {
        tagline: 'Grave a tela e a webcam na mesma cena.',
        description:
          'Adicione a janela do aplicativo e a webcam como fontes distintas. Posicione a imagem da câmera sem cobrir os botões. Confira o nível do microfone no mixer e assista a um teste curto antes de gravar ou entrar ao vivo.',
      },
    },
    logo: '/brands/obs-studio.png',
    publishedAt: '2026-12-24',
  },
  {
    slug: 'audacity',
    name: 'Audacity',
    url: 'https://www.audacityteam.org/',
    category: 'audio',
    pricing: 'open-source',
    tags: ['Audio Editing', 'Noise Reduction', 'Podcast'],
    copy: {
      en: {
        tagline: 'Reduce steady background noise in a voice recording.',
        description:
          'Find a pause with only the fan running and use Noise Reduction to capture a noise profile. Select the interview, open the effect again and preview it. Ease off if the voice loses clarity or takes on a metallic sound.',
      },
      zh: {
        tagline: '取一段风扇底噪作样本，给访谈录音降噪。',
        description:
          '在说话间隙选中一段只有风扇声的录音，用降噪功能获取噪声样本。接着选中要处理的访谈，重新打开降噪效果试听。如果人声变得含糊或带有金属音，就调低降噪强度。',
      },
      ja: {
        tagline: '声の録音から一定のファン音を抑える。',
        description:
          '会話の合間でファンの音だけが入った箇所を選び、ノイズ低減機能でプロファイルを取得します。インタビューの対象範囲を選んで再び効果を開き、試聴しましょう。声がこもったり金属的に聞こえたりしたら、低減量を下げます。',
      },
      'zh-tw': {
        tagline: '取樣風扇的背景聲，降低訪談錄音的雜音。',
        description:
          '趁說話停頓時，選取一段只有風扇聲的錄音，用降噪功能取得雜訊樣本。接著選取要處理的訪談，重新開啟降噪效果試聽。如果人聲變得模糊或出現金屬音，就調低降噪強度。',
      },
      ko: {
        tagline: '소음 샘플로 인터뷰 녹음의 일정한 잡음 줄이기',
        description:
          '대화가 잠시 멈춘 구간에서 팬 소리만 나는 부분을 골라 노이즈 감소 효과로 잡음 프로필을 만드세요. 인터뷰 구간을 선택해 같은 효과를 다시 열고 미리 들어 보세요. 목소리가 뭉개지거나 쇳소리가 나면 강도를 낮추세요.',
      },
      fr: {
        tagline: 'Atténuez un bruit de fond constant dans une interview.',
        description:
          'Repérez une pause où seul le ventilateur tourne et capturez son profil avec l’effet de réduction du bruit. Sélectionnez l’entretien, rouvrez l’effet et écoutez un aperçu. Réduisez l’intensité si la voix devient étouffée ou métallique.',
      },
      de: {
        tagline: 'Gleichmäßige Störgeräusche aus Interviews herausfiltern.',
        description:
          'Markieren Sie eine Sprechpause, in der nur der Lüfter zu hören ist, und ermitteln Sie mit der Rauschverminderung das Geräuschprofil. Wählen Sie das Interview aus, öffnen Sie den Effekt erneut und hören Sie die Vorschau an. Verringern Sie die Stärke, wenn die Stimme dumpf oder metallisch klingt.',
      },
      ru: {
        tagline: 'Подавление постоянного фонового шума в интервью',
        description:
          'Выделите паузу, в которой слышен только вентилятор, и получите профиль шума в настройках шумоподавления. Выберите нужную часть интервью, снова откройте эффект и прослушайте результат. Если голос звучит глухо или приобретает металлический оттенок, уменьшите степень подавления.',
      },
      es: {
        tagline: 'Reduce el ruido de fondo constante en una entrevista.',
        description:
          'Selecciona una pausa en la que solo se oiga el ventilador y obtén el perfil de ruido con el efecto de reducción de ruido. Selecciona la entrevista, vuelve a abrir el efecto y escucha una muestra. Baja la intensidad si la voz pierde claridad o suena metálica.',
      },
      pt: {
        tagline: 'Reduza o ruído de fundo constante de uma entrevista.',
        description:
          'Selecione uma pausa em que só se ouça o ventilador e capture o perfil de ruído com o efeito de redução de ruído. Selecione a entrevista, abra o efeito de novo e ouça uma prévia. Diminua a intensidade se a voz ficar abafada ou metálica.',
      },
    },
    logo: '/brands/audacity.png',
    publishedAt: '2026-12-24',
  },
  {
    slug: 'kdenlive',
    name: 'Kdenlive',
    url: 'https://kdenlive.org/',
    category: 'video',
    pricing: 'open-source',
    tags: ['Video Editing', 'Subtitles', 'SRT'],
    copy: {
      en: {
        tagline: 'Edit video and sync SRT subtitles on the timeline.',
        description:
          'Import an SRT file into the subtitle track and replay a section where the speaker pauses. Adjust the start and end of each caption to match the voice. After cutting the video, check the sync near the end and export a separate SRT file.',
      },
      zh: {
        tagline: '剪辑视频，在时间线上逐句对齐字幕。',
        description:
          '把 SRT 文件导入字幕轨，回放说话人有停顿的片段，按声音调整每句字幕的起止时间。剪掉多余画面后，跳到片尾检查字幕是否仍然同步，再单独导出一份 SRT 文件。',
      },
      ja: {
        tagline: '動画を編集し、タイムラインで字幕のずれを調整。',
        description:
          '字幕トラックに SRT ファイルを読み込み、話し手が一息つく場面を再生します。声に合わせて各字幕の開始と終了を調整しましょう。映像をカットしたら終盤の同期も確かめ、字幕を別の SRT ファイルに書き出します。',
      },
      'zh-tw': {
        tagline: '剪輯影片，在時間軸上逐句對齊字幕。',
        description:
          '將 SRT 檔匯入字幕軌，重播說話者有停頓的片段，依照語音調整每句字幕的起訖時間。剪掉多餘畫面後，跳到片尾確認字幕是否仍然同步，再另外匯出一份 SRT 檔。',
      },
      ko: {
        tagline: '타임라인에서 영상 편집과 SRT 자막 싱크 맞추기',
        description:
          '자막 트랙에 SRT 파일을 불러오고 말이 잠시 끊기는 장면을 재생하세요. 목소리에 맞춰 각 자막의 시작과 끝을 조정하세요. 편집한 뒤에는 영상 끝부분도 싱크가 맞는지 확인하고 자막을 별도 SRT 파일로 내보내세요.',
      },
      fr: {
        tagline: 'Montez la vidéo et calez les sous-titres sur la voix.',
        description:
          'Importez un fichier SRT sur la piste de sous-titres et repérez une pause dans le dialogue. Ajustez le début et la fin de chaque réplique sur la timeline. Après le montage, vérifiez la synchronisation près de la fin et exportez les sous-titres dans un fichier SRT distinct.',
      },
      de: {
        tagline: 'Videos schneiden und SRT-Untertitel auf der Zeitleiste anpassen.',
        description:
          'Importieren Sie eine SRT-Datei in die Untertitelspur und spielen Sie eine Stelle mit Sprechpausen ab. Passen Sie Anfang und Ende jedes Untertitels an die Stimme an. Prüfen Sie nach dem Schnitt die Synchronität am Filmende und exportieren Sie eine separate SRT-Datei.',
      },
      ru: {
        tagline: 'Монтаж видео и синхронизация субтитров SRT',
        description:
          'Импортируйте файл SRT на дорожку субтитров и воспроизведите отрывок с паузами в речи. Подгоните начало и конец каждой реплики под звук. После монтажа проверьте синхронизацию в конце ролика и экспортируйте субтитры в отдельный файл SRT.',
      },
      es: {
        tagline: 'Edita el vídeo y sincroniza subtítulos SRT en la línea de tiempo.',
        description:
          'Importa un archivo SRT en la pista de subtítulos y reproduce un fragmento con pausas al hablar. Ajusta el inicio y el final de cada subtítulo a la voz. Tras el montaje, comprueba la sincronización al final del vídeo y exporta un SRT aparte.',
      },
      pt: {
        tagline: 'Edite vídeos e sincronize legendas SRT na linha do tempo.',
        description:
          'Importe um arquivo SRT para a faixa de legendas e reproduza um trecho com pausas na fala. Ajuste o início e o fim de cada legenda de acordo com a voz. Após os cortes, confira a sincronia no fim do vídeo e exporte um SRT separado.',
      },
    },
    logo: '/brands/kdenlive.png',
    publishedAt: '2026-12-24',
  },
  {
    slug: 'inkscape',
    name: 'Inkscape',
    url: 'https://inkscape.org/',
    category: 'design',
    pricing: 'open-source',
    tags: ['Vector', 'SVG', 'Illustration'],
    copy: {
      en: {
        tagline: 'Turn a scanned sketch into editable SVG paths.',
        description:
          'Import a high-contrast sketch, select it and open Trace Bitmap from the Path menu. Adjust the preview until the gaps in the drawing stay open. Inspect the curves, clean up stray shapes and save the result as SVG.',
      },
      zh: {
        tagline: '将手绘草图描成可编辑的 SVG 路径。',
        description:
          '导入黑白分明的草图并选中，从路径菜单打开位图描摹功能。一边调整参数一边看预览，确保线条之间的空隙还在。描摹后放大检查曲线，删掉多余形状，再存为 SVG。',
      },
      ja: {
        tagline: '手描きの下絵を編集可能な SVG パスに変換。',
        description:
          '白黒がはっきりした下絵を読み込み、選択して「パス」から「ビットマップのトレース」を開きます。線の隙間がつぶれないようプレビューを見ながら調整します。トレース後は曲線を拡大して余分な図形を取り除き、SVG で保存しましょう。',
      },
      'zh-tw': {
        tagline: '把手繪草圖描成可編輯的 SVG 路徑。',
        description:
          '匯入黑白分明的草圖並選取，在「路徑」選單開啟點陣圖描繪功能。邊調整參數邊看預覽，確保線條之間還留有空隙。描繪後放大檢查曲線，刪除多餘的形狀，再存成 SVG。',
      },
      ko: {
        tagline: '스캔한 스케치를 편집 가능한 SVG 경로로 변환하기',
        description:
          '명암이 뚜렷한 스케치를 불러와 선택한 뒤 경로 메뉴에서 비트맵 추적을 여세요. 미리 보기를 보면서 선 사이의 틈이 유지되도록 설정을 조정하세요. 추적한 곡선을 확대해 불필요한 모양을 지우고 SVG로 저장하세요.',
      },
      fr: {
        tagline: 'Transformez un croquis numérisé en tracés SVG modifiables.',
        description:
          'Importez un dessin bien contrasté, sélectionnez-le et lancez la vectorisation du bitmap dans le menu Chemin. Ajustez l’aperçu pour préserver les espaces entre les traits. Zoomez sur les courbes, supprimez les formes parasites et enregistrez en SVG.',
      },
      de: {
        tagline: 'Eine eingescannte Skizze in bearbeitbare SVG-Pfade umwandeln.',
        description:
          'Importieren und markieren Sie eine kontrastreiche Skizze und wählen Sie im Menü „Pfad“ die Funktion „Bitmap nachzeichnen“. Passen Sie die Einstellungen an, bis in der Vorschau alle Zwischenräume offen bleiben. Prüfen Sie die Kurven im Detail, löschen Sie überflüssige Formen und speichern Sie die Datei als SVG.',
      },
      ru: {
        tagline: 'Преобразование скана рисунка в редактируемые контуры SVG',
        description:
          'Импортируйте контрастный рисунок, выделите его и откройте трассировку растра в меню «Контур». Настройте параметры так, чтобы на предпросмотре сохранились просветы между линиями. Увеличьте масштаб, проверьте кривые, удалите лишние фигуры и сохраните файл в формате SVG.',
      },
      es: {
        tagline: 'Convierte un boceto escaneado en trazados SVG editables.',
        description:
          'Importa un dibujo con buen contraste, selecciónalo y abre la vectorización de mapas de bits en el menú Trayecto. Ajusta los parámetros hasta que la vista previa conserve los huecos entre los trazos. Amplía las curvas, elimina las formas sobrantes y guarda el archivo como SVG.',
      },
      pt: {
        tagline: 'Converta um esboço digitalizado em caminhos SVG editáveis.',
        description:
          'Importe um desenho com bom contraste, selecione a imagem e abra a vetorização de bitmap no menu Caminho. Ajuste as opções até que a prévia preserve os espaços entre os traços. Amplie as curvas, remova as formas indesejadas e salve em SVG.',
      },
    },
    logo: '/brands/inkscape.png',
    publishedAt: '2026-12-24',
  },
  {
    slug: 'excalidraw',
    name: 'Excalidraw',
    url: 'https://excalidraw.com/',
    category: 'design',
    pricing: 'open-source',
    tags: ['Whiteboard', 'Flowchart', 'Collaboration'],
    copy: {
      en: {
        tagline: 'Sketch a shared flowchart with arrows that follow the boxes.',
        description:
          'Draw a box for each sign-up step on the free whiteboard and attach arrows to the boxes so the links follow when you move them. Export a PNG for review and keep the .excalidraw file for edits. Plus is a separate paid plan.',
      },
      zh: {
        tagline: '协作画流程图，移动方框时连线跟着走。',
        description:
          '在免费白板上为注册流程的每一步画个框，把箭头两端连到对应方框，调整布局时连线会跟着移动。导出 PNG 供讨论，保留 .excalidraw 文件继续编辑。Plus 方案另收费。',
      },
      ja: {
        tagline: '図形を動かしても矢印がついてくるフロー図を共同編集。',
        description:
          '無料のホワイトボードに登録手順を一つずつ枠で描き、矢印の両端を枠につなぐと、配置を変えても線が追従します。確認用に PNG を書き出し、編集用の .excalidraw ファイルも残しましょう。Plus は別料金です。',
      },
      'zh-tw': {
        tagline: '協作繪製流程圖，移動方塊時連線跟著走。',
        description:
          '在免費白板上為註冊流程的每一步畫個框，把箭頭兩端連到對應方塊，調整版面時連線就會跟著移動。匯出 PNG 供討論，保留 .excalidraw 檔方便修改。Plus 方案另收費。',
      },
      ko: {
        tagline: '도형을 옮겨도 화살표가 따라오는 순서도 함께 그리기',
        description:
          '무료 화이트보드에 가입 단계를 상자로 그린 뒤 화살표 양 끝을 연결하면 배치를 바꿔도 선이 따라옵니다. 검토용 PNG를 내보내고 편집용 .excalidraw 파일도 보관하세요. Plus는 별도 유료 요금제입니다.',
      },
      fr: {
        tagline: 'Tracez ensemble un schéma dont les flèches suivent les blocs.',
        description:
          'Sur le tableau blanc gratuit, dessinez un bloc par étape d’inscription et reliez les blocs par des flèches qui les suivent quand vous les déplacez. Exportez un PNG pour la discussion et gardez le fichier .excalidraw pour les retouches. La formule Plus est payante.',
      },
      de: {
        tagline: 'Ablaufpläne gemeinsam zeichnen und Pfeile an Formen heften.',
        description:
          'Zeichnen Sie auf dem kostenlosen Whiteboard für jeden Anmeldeschritt ein Feld und heften Sie die Pfeilenden an die Felder, damit sich die Linien beim Verschieben anpassen. Exportieren Sie ein PNG zur Besprechung und behalten Sie die .excalidraw-Datei zum Bearbeiten. Der Plus-Tarif kostet extra.',
      },
      ru: {
        tagline: 'Совместное создание блок-схем с привязкой стрелок',
        description:
          'На бесплатной доске нарисуйте по блоку для каждого шага регистрации и привяжите к ним концы стрелок, чтобы линии двигались вместе с блоками. Для обсуждения экспортируйте PNG, а для правок сохраните файл .excalidraw. Тариф Plus оплачивается отдельно.',
      },
      es: {
        tagline: 'Dibuja en equipo diagramas con flechas que siguen a los bloques.',
        description:
          'En la pizarra gratuita, dibuja un bloque por cada paso del registro y une los extremos de las flechas a los bloques para que los sigan al moverlos. Exporta un PNG para la revisión y conserva el archivo .excalidraw para editarlo. El plan Plus se paga aparte.',
      },
      pt: {
        tagline: 'Crie fluxogramas em equipe com setas que acompanham os blocos.',
        description:
          'No quadro gratuito, desenhe um bloco para cada etapa do cadastro e prenda as pontas das setas aos blocos para que as linhas acompanhem os movimentos. Exporte um PNG para revisão e guarde o arquivo .excalidraw para editar depois. O plano Plus é pago à parte.',
      },
    },
    logo: '/brands/excalidraw.png',
    publishedAt: '2026-12-24',
  },
  {
    slug: 'libreoffice',
    name: 'LibreOffice',
    url: 'https://www.libreoffice.org/',
    category: 'productivity',
    pricing: 'open-source',
    tags: ['Documents', 'Spreadsheets', 'Presentations'],
    copy: {
      en: {
        tagline: 'Edit office files and keep headers in view on long spreadsheets.',
        description:
          'Write documents in Writer, build slides in Impress or track a budget in Calc. Select B2 in the spreadsheet and freeze rows and columns from the View menu. Row 1 and column A will stay visible as you scroll.',
      },
      zh: {
        tagline: '编辑文档和表格，滚动预算表时固定表头。',
        description:
          '用 Writer 写文档、Impress 做演示、Calc 管预算。在预算表选中 B2，从视图菜单冻结行和列，滚动时仍能看到首行的月份和 A 列的项目名。',
      },
      ja: {
        tagline: '文書や表を編集し、長い予算表の見出しを固定。',
        description:
          'Writer で文書、Impress でスライド、Calc で予算表を作成できます。予算表で B2 を選び、表示メニューから行と列を固定します。スクロールしても 1 行目の月と A 列の項目名が見えます。',
      },
      'zh-tw': {
        tagline: '編輯文件與試算表，捲動預算表時固定標題。',
        description:
          '用 Writer 寫文件、Impress 做簡報、Calc 管預算。在預算表中選取 B2，從檢視選單凍結列與欄，捲動時仍能看到第一列的月份和 A 欄的項目名稱。',
      },
      ko: {
        tagline: '문서와 표를 편집하고 긴 예산표의 머리글 고정하기',
        description:
          'Writer로 문서를 쓰고 Impress로 발표 자료를 만들고 Calc로 예산을 관리할 수 있습니다. 예산표에서 B2 셀을 선택한 뒤 보기 메뉴에서 행과 열을 고정하세요. 스크롤해도 첫 행의 월과 A열의 항목명이 보입니다.',
      },
      fr: {
        tagline: 'Modifiez vos documents et gardez les en-têtes du tableur en vue.',
        description:
          'Rédigez avec Writer, créez des diaporamas dans Impress et gérez votre budget dans Calc. Sélectionnez B2 et figez les lignes et les colonnes depuis le menu Affichage. Les mois de la première ligne et les postes de la colonne A restent visibles pendant le défilement.',
      },
      de: {
        tagline: 'Dokumente bearbeiten und Tabellenköpfe beim Scrollen im Blick behalten.',
        description:
          'Schreiben Sie in Writer, erstellen Sie Folien in Impress und verwalten Sie Ihr Budget in Calc. Wählen Sie im Budgetplan B2 und fixieren Sie über das Menü „Ansicht“ die Zeilen und Spalten. Beim Scrollen bleiben die Monate in Zeile 1 und die Posten in Spalte A sichtbar.',
      },
      ru: {
        tagline: 'Работа с документами и закрепление заголовков в таблицах',
        description:
          'В Writer можно писать тексты, в Impress делать презентации, а в Calc вести бюджет. Выделите ячейку B2 и закрепите строки и столбцы через меню «Вид». При прокрутке будут видны месяцы в первой строке и названия статей в столбце A.',
      },
      es: {
        tagline: 'Edita documentos e inmoviliza encabezados en hojas de cálculo.',
        description:
          'Redacta textos en Writer, prepara diapositivas en Impress y lleva el presupuesto en Calc. Selecciona B2 e inmoviliza las filas y columnas desde el menú Ver. Al desplazarte, seguirás viendo los meses de la primera fila y los conceptos de la columna A.',
      },
      pt: {
        tagline: 'Edite documentos e mantenha os cabeçalhos da planilha à vista.',
        description:
          'Escreva textos no Writer, crie slides no Impress e controle o orçamento no Calc. Selecione B2 e congele linhas e colunas pelo menu Exibir. Ao rolar a planilha, os meses da primeira linha e os itens da coluna A continuam visíveis.',
      },
    },
    logo: '/brands/libreoffice.ico',
    publishedAt: '2026-12-24',
  },
  {
    slug: 'handbrake',
    name: 'HandBrake',
    url: 'https://handbrake.fr/',
    category: 'video',
    pricing: 'open-source',
    tags: ['Video Compression', 'Transcoding', 'Video Converter'],
    copy: {
      en: {
        tagline: 'Test video compression on a short clip before converting the full file.',
        description:
          'Start with a preset and encode a short preview with movement and small text. Adjust the quality and compare the detail and file size of both samples. With constant quality, the final size depends on the footage.',
      },
      zh: {
        tagline: '先试压一小段，选好画质再转码整段视频。',
        description:
          '选一个转码预设，找一段有运动画面和小字的片段做预览编码。调整画质后再试一次，对比两段样片的细节和文件大小。使用恒定质量模式时，成片大小会随画面内容变化。',
      },
      ja: {
        tagline: '短い映像で圧縮を試し、画質を決めてから全編を変換。',
        description:
          'プリセットを選び、動きと小さな文字がある箇所をプレビュー用にエンコードします。画質を変えてもう一度試し、細部の見え方とファイルサイズを比べましょう。固定品質モードでは映像の内容によって容量が変わります。',
      },
      'zh-tw': {
        tagline: '先試壓一小段，選好畫質再轉檔整部影片。',
        description:
          '選一組轉檔預設，找一段有動態畫面和小字的片段進行預覽編碼。調整畫質後再試一次，比較兩段樣片的細節與檔案大小。使用固定品質模式時，成品大小會隨畫面內容而變化。',
      },
      ko: {
        tagline: '짧은 구간으로 압축 화질을 비교한 뒤 영상 변환하기',
        description:
          '프리셋을 고르고 움직임과 작은 글씨가 있는 장면을 짧게 미리 인코딩하세요. 화질을 바꿔 한 번 더 인코딩한 뒤 두 영상의 세부 묘사와 파일 크기를 비교하세요. 고정 화질 모드에서는 영상 내용에 따라 결과 파일 크기가 달라집니다.',
      },
      fr: {
        tagline: 'Testez la compression sur un extrait avant de convertir la vidéo.',
        description:
          'Choisissez un préréglage et encodez un court aperçu avec du mouvement et de petits caractères. Modifiez la qualité, puis comparez les détails et le poids des deux extraits. À qualité constante, la taille du fichier final dépend du contenu des images.',
      },
      de: {
        tagline: 'Videokompression vor dem Umwandeln an einem Ausschnitt testen.',
        description:
          'Wählen Sie eine Voreinstellung und kodieren Sie als Vorschau eine kurze Szene mit Bewegung und kleiner Schrift. Ändern Sie die Qualität und vergleichen Sie Details und Dateigröße beider Proben. Bei konstanter Qualität hängt die endgültige Größe vom Bildinhalt ab.',
      },
      ru: {
        tagline: 'Проверка сжатия на отрывке перед конвертацией видео',
        description:
          'Выберите предустановку и закодируйте для предпросмотра короткую сцену с движением и мелким текстом. Измените качество и сравните детализацию и размер двух пробных файлов. При постоянном качестве итоговый размер зависит от содержания видео.',
      },
      es: {
        tagline: 'Prueba la compresión en un fragmento antes de convertir el vídeo.',
        description:
          'Elige un ajuste predefinido y codifica una vista previa con movimiento y texto pequeño. Cambia la calidad y compara el detalle y el tamaño de ambos archivos de prueba. En el modo de calidad constante, el tamaño final depende del contenido del vídeo.',
      },
      pt: {
        tagline: 'Teste a compressão em um trecho antes de converter o vídeo.',
        description:
          'Escolha uma predefinição e codifique uma prévia curta com movimento e letras pequenas. Mude a qualidade e compare os detalhes e o tamanho dos dois arquivos de teste. No modo de qualidade constante, o tamanho final depende do conteúdo do vídeo.',
      },
    },
    logo: '/brands/handbrake.ico',
    publishedAt: '2026-12-24',
  },
  {
    slug: 'gimp',
    name: 'GIMP',
    url: 'https://www.gimp.org/',
    category: 'image',
    pricing: 'open-source',
    tags: ['Photo Editing', 'Layer Masks', 'Retouching'],
    copy: {
      en: {
        tagline: 'Hide a photo background with a reversible layer mask.',
        description:
          'Add a white mask to the photo layer and select the mask thumbnail. Paint black over the background to hide it and white to restore any part of the subject you covered. Check the edges against a contrasting layer underneath.',
      },
      zh: {
        tagline: '用图层蒙版隐藏照片背景，随时修回边缘。',
        description:
          '给照片图层添加白色蒙版，点选蒙版缩略图。用黑色画笔涂掉背景，误遮住的主体部分用白色画笔恢复。下方再垫一层对比色，放大检查发丝或产品边缘是否还留着原来的底色。',
      },
      ja: {
        tagline: 'レイヤーマスクで写真の背景を隠し、輪郭を調整。',
        description:
          '写真のレイヤーに白いマスクを追加し、マスクのサムネイルを選択します。背景を黒で塗って隠し、被写体まで隠れた部分は白で塗り戻します。下に対照的な色のレイヤーを置き、輪郭に元の背景色が残っていないか確認しましょう。',
      },
      'zh-tw': {
        tagline: '用圖層遮罩隱藏照片背景，隨時修回邊緣。',
        description:
          '替照片圖層加上白色遮罩，點選遮罩縮圖。用黑色筆刷塗抹背景使其隱藏，誤遮住的主體部分則用白色筆刷還原。下方再墊一層對比色，放大檢查髮絲或產品邊緣是否還留著原本的底色。',
      },
      ko: {
        tagline: '레이어 마스크로 사진 배경을 숨기고 윤곽 다듬기',
        description:
          '사진 레이어에 흰색 마스크를 추가하고 마스크 썸네일을 선택하세요. 배경을 검은색으로 칠해 숨기고 실수로 가린 피사체는 흰색으로 칠해 복원하세요. 아래에 대비되는 색의 레이어를 깔고 가장자리를 확인하세요.',
      },
      fr: {
        tagline: 'Masquez le fond d’une photo sans effacer les pixels.',
        description:
          'Ajoutez un masque blanc au calque de la photo et sélectionnez sa vignette. Peignez le fond en noir pour le masquer et repassez en blanc sur les parties du sujet cachées par erreur. Glissez un calque de couleur contrastante en dessous pour vérifier les contours.',
      },
      de: {
        tagline: 'Fotohintergründe mit einer Ebenenmaske ausblenden.',
        description:
          'Fügen Sie der Fotoebene eine weiße Maske hinzu und wählen Sie deren Miniaturbild aus. Malen Sie mit Schwarz über den Hintergrund, um ihn auszublenden, und mit Weiß über versehentlich verdeckte Teile des Motivs. Prüfen Sie die Kanten mit einer kontrastfarbigen Ebene darunter.',
      },
      ru: {
        tagline: 'Скрытие фона фотографии с помощью маски слоя',
        description:
          'Добавьте к слою фотографии белую маску и выберите её миниатюру. Закрасьте фон чёрным, чтобы скрыть его, а случайно скрытые части объекта верните белой кистью. Подложите слой контрастного цвета и проверьте края объекта.',
      },
      es: {
        tagline: 'Oculta el fondo de una foto con una máscara de capa.',
        description:
          'Añade una máscara blanca a la capa de la foto y selecciona la miniatura de la máscara. Pinta de negro el fondo para ocultarlo y de blanco las partes del sujeto que hayas tapado por error. Coloca debajo una capa de color contrastante para revisar los bordes.',
      },
      pt: {
        tagline: 'Oculte o fundo da foto com uma máscara de camada.',
        description:
          'Adicione uma máscara branca à camada da foto e selecione a miniatura da máscara. Pinte o fundo de preto para ocultá-lo e use branco para revelar o que escondeu por engano. Coloque por baixo uma camada de cor contrastante para conferir os contornos.',
      },
    },
    logo: '/brands/gimp.png',
    publishedAt: '2026-12-24',
  },
]
