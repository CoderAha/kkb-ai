import type { Lang } from './types'

export type Guide = {
  slug: string
  tools: string[]
  copy: Record<
    Lang,
    {
      title: string
      summary: string
      steps: { heading: string; body: string }[]
    }
  >
}

export const guides: Guide[] = [
  {
    slug: 'video-to-quote-cards',
    tools: ['whisper', 'chatgpt', 'canva'],
    copy: {
      en: {
        title: 'Turn video subtitles into a three-card story',
        summary:
          'Make a swipeable post from an interview. Keep the links between each quote, its speaker and the exact moment in the recording.',
        steps: [
          {
            heading: 'Keep a timecode for every line',
            body: 'Use footage you have permission to publish. If you already have an SRT file, open it in a text editor. Otherwise, with Whisper and FFmpeg installed, run “whisper interview.mp4 --task transcribe --output_format srt” in the folder containing the video. Play back the section you want and correct names and numbers.',
          },
          {
            heading: 'Choose a moment that makes sense on its own',
            body: 'Paste a short, cleared excerpt into ChatGPT. Try “Find three complete statements about why the team changed the design. Keep the exact words and start times. Include the sentence before each.” Check who said each line. If the speaker adds a condition, keep it with the quote.',
          },
          {
            heading: 'Give each card a job',
            body: 'Create a portrait layout in Canva. Open with a question such as “Why did the sign-up form get shorter?” Put a verbatim answer and a still from that moment on card two. On card three, explain the decision in your own words and point readers to the original video. Reserve quotation marks for the speaker’s words.',
          },
          {
            heading: 'Read the exported cards on a phone',
            body: 'Export the pages as numbered PNGs and swipe through them in order. Check that the text clears the face and remains readable without zooming. Replay the source at the printed timestamp. If the clip changes the meaning of the answer, include more context or choose another line.',
          },
        ],
      },
      zh: {
        title: '用视频字幕做三张连贯的图文卡片',
        summary: '从一段访谈里挑出值得分享的回答，保留说话人、原话和时间点，让读者能回到视频核对上下文。',
        steps: [
          {
            heading: '给台词留下时间线索',
            body: '选择有权公开的素材。已有 SRT 字幕，就用文本编辑器打开。只有视频时，安装 Whisper 和 FFmpeg，在视频所在目录运行「whisper interview.mp4 --task transcribe --output_format srt」，把文件名换成自己的。回放目标片段，先改正人名和数字。',
          },
          {
            heading: '找出单独看也成立的回答',
            body: '把可以分享的一小段字幕贴给 ChatGPT，试着问「找出三句说明团队为什么改设计的完整原话，保留开始时间，每句附上前一句。」回看画面确认说话人。若后半句补充了限制条件，就把它一起保留。',
          },
          {
            heading: '让三张卡片各说一件事',
            body: '在 Canva 里建一张竖版画布。第一张提问，比如「注册表单为什么变短了？」第二张放回答原话和对应时刻的截图。第三张用自己的话解释决策，注明视频出处和时间点。只给逐字引用的部分加引号。',
          },
          {
            heading: '拿手机按顺序翻一遍',
            body: '按页码导出 PNG，在手机上连着翻看。文字应避开人脸，不放大也能读清。按卡片标注的时间回放原视频。如果截取后改变了说话人的意思，就补足上下文或另选一句。',
          },
        ],
      },
      ja: {
        title: '動画の字幕を3枚の投稿画像にする',
        summary:
          'インタビューの一節を取り上げ、発言者と再生位置を添えて、読者が元の映像をたどれる投稿にします。',
        steps: [
          {
            heading: '発言と時刻を一緒に残す',
            body: '公開の許可を得た素材を使います。SRT があればテキストエディタで開きます。動画だけなら Whisper と FFmpeg を導入し、動画のフォルダで「whisper interview.mp4 --task transcribe --output_format srt」を実行します。ファイル名を実際のものに替え、再生しながら人名や数字を直します。',
          },
          {
            heading: '前後を切っても意味の通る発言を探す',
            body: '共有できる範囲の字幕を ChatGPT に貼り、「設計を変えた理由が分かる発言を3つ、原文と開始時刻のまま抜き出し、直前の一文も添えて」と頼みます。誰の発言かを確認し、後から付けた条件も残します。',
          },
          {
            heading: '問い、発言、解説の順に並べる',
            body: 'Canva で縦長のページを作り、1枚目に「登録フォームを短くした理由は？」と問いを置きます。2枚目に答えの原文とその場面の静止画、3枚目に自分の言葉での解説と動画の出典、再生位置を載せます。かぎ括弧は直接引用だけに使います。',
          },
          {
            heading: 'スマホで通して読む',
            body: 'ページ番号順に PNG で書き出します。文字が顔に重ならず、拡大せずに読めるか確認します。記載した時刻から原動画を再生し、発言の趣旨が変わっていたら説明を補うか別の箇所に替えます。',
          },
        ],
      },
      'zh-tw': {
        title: '用影片字幕做三張連貫的圖文卡片',
        summary: '從一段訪談裡挑出值得分享的回答，保留說話人、原話和時間點，讓讀者能回到影片核對上下文。',
        steps: [
          {
            heading: '給臺詞留下時間線索',
            body: '選擇有權公開的素材。已有 SRT 字幕，就用文本編輯器打開。只有影片時，安裝 Whisper 和 FFmpeg，在影片所在目錄運行「whisper interview.mp4 --task transcribe --output_format srt」，把文件名換成自己的。回放目標片段，先改正人名和數字。',
          },
          {
            heading: '找出單獨看也成立的回答',
            body: '把可以分享的一小段字幕貼給 ChatGPT，試著問「找出三句說明團隊為什麼改設計的完整原話，保留開始時間，每句附上前一句。」回看畫面確認說話人。若後半句補充了限制條件，就把它一起保留。',
          },
          {
            heading: '讓三張卡片各說一件事',
            body: '在 Canva 裡建一張豎版畫布。第一張提問，比如「註冊表單為什麼變短了？」第二張放回答原話和對應時刻的截圖。第三張用自己的話解釋決策，註明影片出處和時間點。只給逐字引用的部分加引號。',
          },
          {
            heading: '拿手機按順序翻一遍',
            body: '按頁碼導出 PNG，在手機上連著翻看。文字應避開人臉，不放大也能讀清。按卡片標註的時間回放原影片。如果截取後改變了說話人的意思，就補足上下文或另選一句。',
          },
        ],
      },
      ko: {
        title: '영상 자막으로 이야기 카드 세 장 만들기',
        summary:
          '인터뷰에서 공유할 만한 답변을 골라 넘겨 보는 게시물을 만드세요. 인용할 때 화자와 재생 시각을 표시하면 독자가 영상에서 앞뒤 맥락을 확인할 수 있습니다.',
        steps: [
          {
            heading: '대사마다 시작 시각 남기기',
            body: '공개할 권한이 있는 영상을 고르세요. SRT 자막이 있다면 텍스트 편집기로 여세요. 없다면 Whisper와 FFmpeg를 설치한 뒤 영상 폴더에서 ‘whisper interview.mp4 --task transcribe --output_format srt’를 실행하세요. 파일명은 실제 영상에 맞게 바꾸세요. 필요한 구간을 다시 들으며 인명과 숫자를 고치세요.',
          },
          {
            heading: '따로 읽어도 뜻이 통하는 답변 고르기',
            body: '공유해도 되는 짧은 자막을 ChatGPT에 붙여 넣고 이렇게 요청해 보세요. “팀이 왜 디자인을 바꿨는지 설명하는 완전한 문장 세 개를 찾아 줘. 원문과 시작 시각을 그대로 두고 각각 바로 앞 문장도 붙여 줘.” 영상으로 화자를 확인하세요. 답변에 조건이 따라붙는다면 함께 인용하세요.',
          },
          {
            heading: '카드마다 역할 정하기',
            body: 'Canva에서 세로형 캔버스를 만드세요. 첫 장은 “가입 양식이 왜 짧아졌을까?”와 같은 질문으로 시작하세요. 두 번째에는 답변 원문과 그 순간의 영상 캡처를 넣으세요. 세 번째에는 결정 이유를 자신의 표현으로 정리하고 원본 링크와 재생 시각을 적으세요. 직접 인용한 부분만 따옴표로 묶으세요.',
          },
          {
            heading: '휴대폰에서 순서대로 넘겨 보기',
            body: '페이지 순서대로 번호를 붙여 PNG로 내보내세요. 휴대폰에서 넘겨 보며 글자가 얼굴을 가리지 않고 확대하지 않아도 읽히는지 살피세요. 표시한 시각의 원본을 다시 재생하세요. 인용하면서 답변의 뜻이 달라졌다면 맥락을 덧붙이거나 다른 문장을 고르세요.',
          },
        ],
      },
      fr: {
        title: 'Des sous-titres à un carrousel en trois cartes',
        summary:
          'Transformez un entretien en trois cartes à faire défiler. Reliez chaque citation à la personne qui parle et au moment précis de l’enregistrement.',
        steps: [
          {
            heading: 'Gardez un repère temporel par réplique',
            body: 'Choisissez une vidéo que vous avez le droit de publier. Si vous avez les sous-titres au format SRT, ouvrez-les dans un éditeur de texte. Sinon, installez Whisper et FFmpeg, puis lancez « whisper interview.mp4 --task transcribe --output_format srt » dans le dossier de la vidéo en adaptant le nom du fichier. Réécoutez l’extrait retenu et corrigez les noms et les chiffres.',
          },
          {
            heading: 'Choisissez une réponse qui se suffit à elle-même',
            body: 'Collez dans ChatGPT un court extrait que vous pouvez partager. Essayez « Relève trois phrases complètes expliquant pourquoi l’équipe a changé le design. Garde les mots exacts et l’heure de début de chaque phrase. Ajoute à chaque fois la phrase qui précède. » Vérifiez qui parle. Si la personne ajoute une condition, conservez-la dans la citation.',
          },
          {
            heading: 'Donnez un rôle à chaque carte',
            body: 'Dans Canva, choisissez un format vertical. Ouvrez sur une question comme « Pourquoi avoir raccourci le formulaire d’inscription ? » Placez sur la deuxième carte la réponse exacte et une image extraite de ce moment. Sur la troisième, expliquez la décision avec vos mots et indiquez la vidéo source et le minutage. Réservez les guillemets aux citations exactes.',
          },
          {
            heading: 'Relisez le carrousel sur un téléphone',
            body: 'Exportez les cartes en fichiers PNG numérotés et faites-les défiler dans l’ordre. Le texte doit rester lisible sans zoom et dégager le visage. Relancez la vidéo au temps indiqué. Si l’extrait déforme la réponse, ajoutez du contexte ou choisissez une autre phrase.',
          },
        ],
      },
      de: {
        title: 'Aus Untertiteln drei Karten für ein Karussell gestalten',
        summary:
          'Machen Sie aus einem Interview einen Beitrag zum Durchblättern. Halten Sie zu jedem Zitat fest, wer es wann in der Aufnahme gesagt hat.',
        steps: [
          {
            heading: 'Zeitangaben zu jeder Zeile erhalten',
            body: 'Wählen Sie Material, das Sie veröffentlichen dürfen. Öffnen Sie eine vorhandene SRT-Datei im Texteditor. Andernfalls installieren Sie Whisper und FFmpeg und führen im Videoordner „whisper interview.mp4 --task transcribe --output_format srt“ mit dem passenden Dateinamen aus. Spielen Sie die gewünschte Stelle ab und korrigieren Sie Namen und Zahlen.',
          },
          {
            heading: 'Eine eigenständig verständliche Aussage auswählen',
            body: 'Fügen Sie einen kurzen, freigegebenen Ausschnitt in ChatGPT ein. Versuchen Sie es mit „Finde drei vollständige Aussagen dazu, warum das Team das Design geändert hat. Behalte Wortlaut und Startzeiten bei. Gib jeweils auch den vorherigen Satz an.“ Prüfen Sie, wer was sagt. Gehört eine Einschränkung zur Antwort, nehmen Sie sie ins Zitat auf.',
          },
          {
            heading: 'Jeder Karte eine Aufgabe geben',
            body: 'Erstellen Sie in Canva ein Hochformat. Beginnen Sie mit einer Frage wie „Warum wurde das Anmeldeformular kürzer?“ Zeigen Sie auf Karte zwei die wörtliche Antwort und ein Standbild von genau diesem Moment. Erklären Sie auf Karte drei die Entscheidung in eigenen Worten und verweisen Sie auf das Originalvideo samt Zeitangabe. Setzen Sie nur wörtliche Zitate in Anführungszeichen.',
          },
          {
            heading: 'Die Karten auf dem Smartphone prüfen',
            body: 'Exportieren Sie die Seiten als nummerierte PNG-Dateien und blättern Sie der Reihe nach durch. Der Text soll das Gesicht frei lassen und ohne Zoomen lesbar sein. Spielen Sie das Original an der angegebenen Stelle ab. Verfälscht der Ausschnitt den Sinn der Antwort, ergänzen Sie Kontext oder wählen Sie eine andere Aussage.',
          },
        ],
      },
      ru: {
        title: 'Как сделать три карточки из субтитров к видео',
        summary:
          'Превратите отрывок интервью в серию карточек. У каждой цитаты оставьте имя говорящего и таймкод, чтобы читатель мог свериться с записью.',
        steps: [
          {
            heading: 'Сохраните время каждой реплики',
            body: 'Выберите видео, которое можете публиковать. Откройте готовый SRT в текстовом редакторе. Если субтитров нет, установите Whisper и FFmpeg. В папке с видео выполните команду «whisper interview.mp4 --task transcribe --output_format srt», подставив имя своего файла. Прослушайте нужный отрывок и исправьте имена и числа.',
          },
          {
            heading: 'Найдите ответ, понятный без предыстории',
            body: 'Вставьте в ChatGPT короткий фрагмент субтитров, которым разрешено делиться. Попробуйте запрос «Найди три законченные реплики о том, почему команда изменила дизайн. Сохрани точные слова и время начала. К каждой добавь предыдущее предложение». Проверьте по видео, кто это сказал. Если в конце ответа есть условие, сохраните его в цитате.',
          },
          {
            heading: 'Отведите каждой карточке свою роль',
            body: 'Создайте вертикальный макет в Canva. На первой карточке задайте вопрос, например «Почему форма регистрации стала короче?». На второй поместите дословный ответ и кадр этого момента. На третьей объясните решение своими словами, укажите ссылку и таймкод. Кавычками выделяйте только прямые цитаты.',
          },
          {
            heading: 'Пролистайте готовые карточки на телефоне',
            body: 'Экспортируйте страницы в пронумерованные PNG и пролистайте их по порядку. Текст должен читаться без увеличения и не закрывать лицо. Включите исходное видео с указанной секунды. Если фрагмент искажает смысл ответа, добавьте контекст или выберите другую реплику.',
          },
        ],
      },
      es: {
        title: 'De los subtítulos a un carrusel de tres tarjetas',
        summary:
          'Convierte una entrevista en un carrusel. Conserva el vínculo entre cada cita, la persona que habla y el momento exacto de la grabación.',
        steps: [
          {
            heading: 'Conserva el tiempo de cada frase',
            body: 'Elige un vídeo que tengas permiso para publicar. Si ya tienes un archivo SRT, ábrelo en un editor de texto. Si no, instala Whisper y FFmpeg y ejecuta «whisper interview.mp4 --task transcribe --output_format srt» en la carpeta del vídeo. Reproduce el fragmento elegido y corrige los nombres y las cifras.',
          },
          {
            heading: 'Elige un fragmento que se entienda por sí solo',
            body: 'Pega en ChatGPT un fragmento breve que puedas compartir. Prueba con «Busca tres frases completas que expliquen por qué el equipo cambió el diseño. Conserva las palabras exactas y la hora de inicio. Incluye la frase anterior en cada caso». Identifica a quien habla y conserva cualquier condición que matice la cita.',
          },
          {
            heading: 'Dale una función a cada tarjeta',
            body: 'Crea un diseño vertical en Canva. Abre con una pregunta como «¿Por qué se acortó el formulario de registro?». Dedica la segunda tarjeta a la respuesta literal y a un fotograma de ese momento. En la tercera, explica la decisión con tus palabras y enlaza el vídeo original. Usa comillas solo para las citas textuales.',
          },
          {
            heading: 'Revisa el carrusel en un móvil',
            body: 'Exporta las páginas como archivos PNG numerados y deslízalas en orden. Comprueba que se lean sin ampliar y que el texto deje libre la cara. Vuelve al instante indicado en el vídeo. Si el recorte cambia el sentido de la respuesta, añade contexto o elige otra frase.',
          },
        ],
      },
      pt: {
        title: 'Das legendas a um carrossel de três cards',
        summary:
          'Transforme uma entrevista em um carrossel. Mantenha cada citação ligada a quem falou e ao momento exato da gravação.',
        steps: [
          {
            heading: 'Mantenha o tempo de cada fala',
            body: 'Escolha um vídeo que você tenha autorização para publicar. Se já tiver um arquivo SRT, abra-o em um editor de texto. Caso contrário, instale o Whisper e o FFmpeg e execute “whisper interview.mp4 --task transcribe --output_format srt” na pasta do vídeo. Ouça o trecho escolhido e corrija nomes e números.',
          },
          {
            heading: 'Escolha um trecho que faça sentido sozinho',
            body: 'Cole no ChatGPT um trecho curto que você possa compartilhar. Experimente pedir “Encontre três falas completas sobre por que a equipe mudou o design. Mantenha as palavras exatas e o tempo de início. Inclua a frase anterior a cada fala”. Confira quem disse cada frase e preserve as condições que acompanham a resposta.',
          },
          {
            heading: 'Dê uma função a cada card',
            body: 'Crie um layout vertical no Canva. Comece com uma pergunta como “Por que o formulário de cadastro ficou menor?”. Use a resposta literal e uma imagem daquele momento no segundo card. No terceiro, explique a decisão com suas palavras e indique o vídeo original. Reserve as aspas para as falas exatas.',
          },
          {
            heading: 'Leia o carrossel no celular',
            body: 'Exporte as páginas como arquivos PNG numerados e deslize na ordem certa. Veja se o texto deixa o rosto livre e se dá para ler sem ampliar. Volte ao instante indicado na gravação. Se o recorte mudar o sentido da resposta, acrescente contexto ou escolha outra fala.',
          },
        ],
      },
    },
  },
  {
    slug: 'podcast-cleanup',
    tools: ['adobe-podcast', 'descript'],
    copy: {
      en: {
        title: 'Clean up an interview and edit the podcast by ear',
        summary:
          'Use a short voice sample to choose the right amount of cleanup. Edit the transcript, then listen for the pauses that make the conversation sound natural.',
        steps: [
          {
            heading: 'Save the raw tracks and mark a test section',
            body: 'Keep a copy of the original recording. Pick about 30 seconds containing a quiet answer, a louder interruption and a little room tone. If the host and guest have separate tracks, keep them separate so you can work on the noisier voice alone. Confirm consent before uploading.',
          },
          {
            heading: 'Compare the same words at a similar volume',
            body: 'Try the sample in Adobe Podcast Enhance Speech. Match playback loudness by ear and switch between the original and the processed clip. Listen for missing consonants, metallic vowels and laughter that disappears. If the voice sounds strained, reduce the effect where available or use the original for that passage.',
          },
          {
            heading: 'Make a first cut in Descript',
            body: 'Import the chosen recording and correct misheard words in the transcript. In editing mode, select a repeated answer to remove the corresponding audio. Listen from one sentence before the cut through the sentence after it. Keep a pause if it carries uncertainty or changes how an answer lands.',
          },
          {
            heading: 'Check the file your listeners will hear',
            body: 'Export a WAV master and an MP3 listening copy. Play the opening, a quiet exchange, a cut and the ending on headphones and a phone speaker. Check the episode title and speaker credits. If the music buries a voice, adjust the mix before applying more noise reduction.',
          },
        ],
      },
      zh: {
        title: '访谈播客降噪与剪辑，保留自然停顿',
        summary:
          '先用一小段声音判断降噪值不值得做，再沿转写稿精剪对话。最后换耳机和手机外放，检查真正要发布的文件。',
        steps: [
          {
            heading: '保留原轨，截一段有难度的样本',
            body: '备份原始录音，选约 30 秒，里面最好有轻声回答、突然变响的插话和短暂的环境底噪。主持人与嘉宾分轨录音时，保留分轨，便于单独处理噪声较多的一路。上传前先征得同意。',
          },
          {
            heading: '用接近的音量比较同一句话',
            body: '把样本交给 Adobe Podcast 的 Enhance Speech 处理。把两个版本调到听感接近的音量，来回切换，注意字头有没有被吞、元音有没有金属感、笑声还在不在。若音色失真，可以在支持调节时降低强度，或在这段保留原声。',
          },
          {
            heading: '在 Descript 里沿着文稿剪对话',
            body: '导入选好的录音，先用文字校正功能修正误听。切到剪辑模式后，选中一段重复回答并删除，对应音频也会剪去。从剪口前一句听到后一句。如果停顿体现了犹豫，删掉会改变回答的语气，就把它留下。',
          },
          {
            heading: '试听听众真正拿到的文件',
            body: '导出 WAV 母版和一份 MP3 试听版。用耳机和手机外放分别听开头、轻声段、剪口和结尾，顺便核对节目名与嘉宾署名。如果背景音乐盖住了人声，先调低音乐再判断是否还要降噪。',
          },
        ],
      },
      ja: {
        title: '対談音声のノイズ除去と編集のコツ',
        summary:
          '短いサンプルで音声処理の効き方を比較し、文字起こしから対談を編集します。最後は配信用のファイルで聴き心地を確かめます。',
        steps: [
          {
            heading: '元音声を保管し、試す区間を決める',
            body: '原音を複製し、小さな返事、大きな相づち、部屋の環境音が入った30秒ほどを選びます。司会とゲストを別々に収録した場合は、雑音の多い側だけ処理できるように分けておきます。アップロード前に本人の了承を得ましょう。',
          },
          {
            heading: '同じ発言を近い音量で聴き比べる',
            body: 'Adobe Podcast の Enhance Speech でサンプルを処理します。聴感上の音量をそろえて切り替え、子音の欠けや金属的な響き、笑い声の消失を確認します。違和感があれば調整できる範囲で効果を弱めるか、その部分に原音を使います。',
          },
          {
            heading: 'Descript の文字起こしで粗く切る',
            body: '音声を読み込み、まず文字の訂正機能で聞き間違いを直します。編集モードで重複した回答を消すと音声にも反映されます。前の一文から次の一文まで再生し、ためらいや含みが伝わる間は残します。',
          },
          {
            heading: '配信用ファイルを再生する',
            body: '保存用の WAV と試聴用の MP3 を出力します。ヘッドホンとスマホのスピーカーで冒頭、小声の部分、編集点、最後を聴きます。出演者名も確認し、声が音楽に埋もれるなら先に音楽の音量を下げます。',
          },
        ],
      },
      'zh-tw': {
        title: '訪談播客降噪與剪輯，保留自然停頓',
        summary:
          '先用一小段聲音判斷降噪值不值得做，再沿轉寫稿精剪對話。最後換耳機和手機外放，檢查真正要發佈的文件。',
        steps: [
          {
            heading: '保留原軌，截一段有難度的樣本',
            body: '備份原始錄音，選約 30 秒，裡面最好有輕聲回答、突然變響的插話和短暫的環境底噪。主持人與嘉賓分軌錄音時，保留分軌，便於單獨處理噪聲較多的一路。上傳前先徵得同意。',
          },
          {
            heading: '用接近的音量比較同一句話',
            body: '把樣本交給 Adobe Podcast 的 Enhance Speech 處理。把兩個版本調到聽感接近的音量，來回切換，注意字頭有沒有被吞、元音有沒有金屬感、笑聲還在不在。若音色失真，可以在支持調節時降低強度，或在這段保留原聲。',
          },
          {
            heading: '在 Descript 裡沿著文稿剪對話',
            body: '導入選好的錄音，先用文字校正功能修正誤聽。切到剪輯模式後，選中一段重複回答並刪除，對應音訊也會剪去。從剪口前一句聽到後一句。如果停頓體現了猶豫，刪掉會改變回答的語氣，就把它留下。',
          },
          {
            heading: '試聽聽眾真正拿到的文件',
            body: '導出 WAV 母版和一份 MP3 試聽版。用耳機和手機外放分別聽開頭、輕聲段、剪口和結尾，順便核對節目名與嘉賓署名。如果背景音樂蓋住了人聲，先調低音樂再判斷是否還要降噪。',
          },
        ],
      },
      ko: {
        title: '인터뷰 음질을 다듬고 귀로 확인하며 팟캐스트 편집하기',
        summary:
          '짧은 녹음으로 잡음 제거 강도를 정하세요. 녹취록을 편집한 다음 대화를 자연스럽게 만드는 쉼이 남아 있는지 들어 보세요.',
        steps: [
          {
            heading: '원본을 보관하고 시험할 구간 고르기',
            body: '녹음 원본을 복사해 두세요. 조용한 대답과 누군가 큰 소리로 끼어드는 순간, 말없이 공간의 소리만 들리는 부분이 포함된 약 30초를 고르세요. 진행자와 출연자의 트랙이 따로 있다면 분리해 두어 잡음이 심한 쪽만 손볼 수 있게 하세요. 업로드 전 동의를 확인하세요.',
          },
          {
            heading: '비슷한 음량으로 같은 대사 비교하기',
            body: 'Adobe Podcast의 Enhance Speech에 샘플을 넣으세요. 원본과 처리한 음성이 비슷한 크기로 들리도록 맞추고 번갈아 들어 보세요. 자음이 사라지거나 모음이 금속성으로 변하는지, 웃음이 잘리지 않는지 살피세요. 음성이 부자연스럽다면 가능할 때 효과를 줄이거나 그 구간만 원본을 쓰세요.',
          },
          {
            heading: 'Descript로 초벌 편집하기',
            body: '고른 녹음을 불러와 녹취록에서 잘못 인식된 단어를 고치세요. 편집 모드에서 반복된 답변을 선택해 삭제하면 해당 음성도 지워집니다. 편집 지점 앞뒤로 한 문장씩 이어 들어 보세요. 망설임이 드러나거나 답변의 느낌을 바꾸는 쉼은 남기세요.',
          },
          {
            heading: '청취자가 들을 파일 확인하기',
            body: '마스터는 WAV, 청취용 파일은 MP3로 내보내세요. 도입부와 조용한 대화, 편집한 지점, 마지막 부분을 헤드폰과 휴대폰 스피커로 들어 보세요. 에피소드 제목과 출연자 표기도 확인하세요. 음악이 목소리를 덮는다면 잡음 제거를 더 적용하기 전에 음량 균형부터 조절하세요.',
          },
        ],
      },
      fr: {
        title: 'Nettoyer le son et monter une interview à l’oreille',
        summary:
          'Réglez le traitement sur un court extrait de voix. Faites le montage dans la transcription, puis écoutez les pauses qui donnent à la conversation son naturel.',
        steps: [
          {
            heading: 'Gardez les pistes brutes et choisissez un extrait',
            body: 'Conservez une copie de l’original. Repérez environ 30 secondes avec une réponse à voix basse, une interruption plus forte et un peu de bruit ambiant. Si les deux voix sont sur des pistes distinctes, gardez-les séparées pour ne traiter que la piste la plus bruyante. Vérifiez que chacun a donné son accord avant l’envoi du fichier.',
          },
          {
            heading: 'Comparez les mêmes mots à volume égal',
            body: 'Traitez l’extrait avec Enhance Speech dans Adobe Podcast. Ajustez le volume à l’oreille et alternez entre l’original et la version traitée. Repérez les consonnes qui disparaissent, les voyelles métalliques et les rires coupés. Si la voix semble forcée, réduisez l’effet si possible ou reprenez l’original à cet endroit.',
          },
          {
            heading: 'Faites un premier montage dans Descript',
            body: 'Importez la prise retenue et corrigez les erreurs de transcription. En mode montage, sélectionnez une réponse répétée et supprimez-la pour couper l’audio correspondant. Réécoutez depuis la phrase qui précède la coupe jusqu’à celle qui la suit. Gardez une pause si elle traduit une hésitation ou change la portée de la réponse.',
          },
          {
            heading: 'Écoutez le fichier destiné au public',
            body: 'Exportez un master WAV et une copie d’écoute MP3. Écoutez le début, un échange à voix basse, un raccord et la fin au casque puis sur le haut-parleur d’un téléphone. Vérifiez le titre de l’épisode et les noms des intervenants au générique. Si la musique couvre la voix, revoyez le mixage avant de réduire davantage le bruit.',
          },
        ],
      },
      de: {
        title: 'Interviewton verbessern und den Podcast nach Gehör schneiden',
        summary:
          'Bestimmen Sie an einer kurzen Sprachprobe, wie viel Bearbeitung der Ton braucht. Schneiden Sie im Transkript und achten Sie beim Hören auf Pausen, die das Gespräch natürlich wirken lassen.',
        steps: [
          {
            heading: 'Rohspuren sichern und Teststelle markieren',
            body: 'Bewahren Sie eine Kopie der Originalaufnahme auf. Wählen Sie etwa 30 Sekunden mit einer leisen Antwort, einem lauteren Einwurf und etwas Raumgeräusch. Liegen Moderation und Gast auf eigenen Spuren, lassen Sie diese getrennt, um nur die stärker verrauschte Spur zu bearbeiten. Klären Sie vor dem Hochladen das Einverständnis aller Beteiligten.',
          },
          {
            heading: 'Dieselben Worte bei ähnlicher Lautstärke vergleichen',
            body: 'Testen Sie die Probe mit Enhance Speech in Adobe Podcast. Gleichen Sie die Lautstärke nach Gehör an und wechseln Sie zwischen Original und bearbeiteter Fassung. Achten Sie auf fehlende Konsonanten, metallisch klingende Vokale und verschwundenes Lachen. Klingt die Stimme angestrengt, reduzieren Sie nach Möglichkeit den Effekt oder verwenden Sie an dieser Stelle das Original.',
          },
          {
            heading: 'Einen Rohschnitt in Descript erstellen',
            body: 'Importieren Sie die gewählte Aufnahme und korrigieren Sie falsch erkannte Wörter im Transkript. Markieren und entfernen Sie im Bearbeitungsmodus eine wiederholte Antwort, um die zugehörige Tonstelle zu löschen. Hören Sie vom Satz vor dem Schnitt bis zum Satz danach. Lassen Sie eine Pause stehen, wenn sie Unsicherheit ausdrückt oder die Wirkung der Antwort verändert.',
          },
          {
            heading: 'Die fertige Hörfassung prüfen',
            body: 'Exportieren Sie ein WAV-Master und eine Hörfassung als MP3. Hören Sie Anfang, leisen Dialog, Schnittstelle und Ende über Kopfhörer und den Lautsprecher eines Smartphones. Prüfen Sie den Folgentitel und die Namen der Mitwirkenden. Überdeckt Musik eine Stimme, passen Sie die Mischung an, bevor Sie die Rauschminderung verstärken.',
          },
        ],
      },
      ru: {
        title: 'Как очистить запись интервью и смонтировать подкаст',
        summary:
          'Подберите силу обработки на коротком фрагменте. Отредактируйте расшифровку и послушайте, сохранились ли паузы, благодаря которым разговор звучит естественно.',
        steps: [
          {
            heading: 'Сохраните исходные дорожки и выберите фрагмент',
            body: 'Сделайте копию оригинала. Найдите около 30 секунд, где есть тихий ответ, громкая перебивающая реплика и немного фонового звука комнаты. Сохраните дорожки ведущего и гостя отдельно, если это возможно, чтобы обработать только более шумную. Перед загрузкой получите согласие участников.',
          },
          {
            heading: 'Сравните одни и те же слова при равной громкости',
            body: 'Пропустите отрывок через Enhance Speech в Adobe Podcast. На слух выровняйте громкость воспроизведения и переключайтесь между записями. Проверьте, не пропали ли согласные или смех, не появился ли металлический призвук у гласных. Если голос звучит неестественно, по возможности ослабьте эффект или оставьте здесь исходную запись.',
          },
          {
            heading: 'Сделайте черновой монтаж в Descript',
            body: 'Импортируйте выбранную запись и исправьте ошибки распознавания в расшифровке. В режиме редактирования выделите и удалите повторяющийся ответ вместе с его звуком. Прослушайте по одной фразе до и после склейки. Оставьте паузу, если она передаёт сомнение или влияет на смысл ответа.',
          },
          {
            heading: 'Проверьте файл для слушателей',
            body: 'Экспортируйте мастер в WAV и копию для прослушивания в MP3. Проверьте начало, тихий диалог, склейку и финал в наушниках и через динамик телефона. Сверьте название выпуска и имена участников. Если музыка заглушает голос, сначала поправьте баланс дорожек и лишь затем решайте, усиливать ли шумоподавление.',
          },
        ],
      },
      es: {
        title: 'Cómo limpiar y editar una entrevista para pódcast',
        summary:
          'Ajusta la limpieza con una muestra breve de voz. Edita la transcripción y escucha después las pausas que dan naturalidad a la conversación.',
        steps: [
          {
            heading: 'Guarda los originales y elige una muestra',
            body: 'Conserva una copia de la grabación. Elige unos 30 segundos con una respuesta suave, una interrupción más fuerte y algo de sonido ambiente. Si hay pistas separadas para el presentador y la persona invitada, consérvalas para tratar solo la voz que tenga más ruido. Confirma el consentimiento antes de subir el audio.',
          },
          {
            heading: 'Compara el mismo pasaje a un volumen similar',
            body: 'Prueba la muestra en Enhance Speech de Adobe Podcast. Iguala el volumen de oído y alterna entre el original y la versión procesada. Escucha si se pierden consonantes o risas y si las vocales suenan metálicas. Si la voz queda forzada, reduce el efecto cuando sea posible o usa el original en ese pasaje.',
          },
          {
            heading: 'Haz el primer montaje en Descript',
            body: 'Importa la grabación elegida y corrige los errores de transcripción. En el modo de edición, selecciona una respuesta repetida y elimina el audio correspondiente. Escucha desde la frase anterior al corte hasta la siguiente. Conserva las pausas que expresan duda o cambian el efecto de una respuesta.',
          },
          {
            heading: 'Prueba la versión que oirá el público',
            body: 'Exporta un máster WAV y una copia MP3. Escucha el inicio, un diálogo suave, un corte y el final con auriculares y con el altavoz del móvil. Revisa el título y los créditos. Si la música tapa una voz, ajusta la mezcla antes de aplicar más reducción de ruido.',
          },
        ],
      },
      pt: {
        title: 'Como limpar e editar uma entrevista para podcast',
        summary:
          'Use uma amostra de voz para ajustar a limpeza. Edite a transcrição e depois ouça as pausas que dão naturalidade à conversa.',
        steps: [
          {
            heading: 'Guarde o áudio bruto e separe uma amostra',
            body: 'Preserve uma cópia da gravação. Escolha cerca de 30 segundos com uma resposta em voz baixa, uma interrupção mais alta e um pouco do som ambiente. Se apresentador e convidado estiverem em faixas separadas, mantenha essa divisão para tratar só a voz com mais ruído. Confirme a autorização antes do envio.',
          },
          {
            heading: 'Compare as mesmas falas em volumes parecidos',
            body: 'Teste a amostra no Enhance Speech do Adobe Podcast. Iguale o volume de ouvido e alterne entre o original e o áudio tratado. Preste atenção a consoantes cortadas, vogais metálicas e risadas que sumiram. Se a voz ficar forçada, reduza o efeito quando possível ou aproveite o original nesse trecho.',
          },
          {
            heading: 'Faça o primeiro corte no Descript',
            body: 'Importe a gravação escolhida e corrija os erros da transcrição. No modo de edição, selecione uma resposta repetida para remover o áudio correspondente. Ouça da frase anterior ao corte até a seguinte. Mantenha as pausas que exprimem dúvida ou mudam o impacto de uma resposta.',
          },
          {
            heading: 'Teste o arquivo que vai chegar ao público',
            body: 'Exporte uma versão final em WAV e uma cópia em MP3. Ouça a abertura, uma conversa em voz baixa, um corte e o encerramento com fones e com o alto-falante do celular. Confira o título e os créditos. Se a música encobrir a voz, ajuste a mixagem antes de reduzir mais o ruído.',
          },
        ],
      },
    },
  },
  {
    slug: 'sketch-to-svg',
    tools: ['recraft', 'figma'],
    copy: {
      en: {
        title: 'Turn a pencil sketch into a crisp SVG icon',
        summary:
          'Trace an original sketch in Recraft, simplify the paths in Figma and check whether the icon still reads at the size people will use.',
        steps: [
          {
            heading: 'Prepare a clear silhouette',
            body: 'Try drawing a mug with a single handle. Darken the outline, erase construction lines and photograph the page straight on in even light. Crop away the table and save a PNG or JPG. Check that the white space inside the handle is visible.',
          },
          {
            heading: 'Trace the shape in Recraft',
            body: 'Upload the image to the SVG converter. Start with a small color palette so paper shadows are less likely to become separate shapes. Download the SVG and keep the photo alongside it. For client work, check the applicable visibility and usage terms before uploading any confidential material.',
          },
          {
            heading: 'Clean the paths in Figma',
            body: 'Import the SVG into Figma Design and duplicate it. On the copy, remove stray dots and unnecessary background shapes. Edit the vector points along the rim until the curve looks smooth. Place the mug on a colored rectangle to check that the handle opening is transparent.',
          },
          {
            heading: 'Test the smallest intended size',
            body: 'Compare copies at 16, 24 and 48 pixels. If the handle closes up at 16 pixels, widen the gap or draw a simpler small version. Export just the icon as SVG, reopen it in a browser and verify that the edges and transparent areas survived the export.',
          },
        ],
      },
      zh: {
        title: '从一张手绘草图做出清晰的 SVG 图标',
        summary:
          '用 Recraft 把纸上的轮廓转成矢量路径，再到 Figma 精简节点。最后检查图标缩到实际尺寸后，还能不能一眼认出来。',
        steps: [
          {
            heading: '把轮廓和留白画清楚',
            body: '试着画一只带把手的杯子。加深外轮廓，擦掉辅助线，在均匀光线下正对纸面拍照。裁去桌面，保存为 PNG 或 JPG。先确认杯把中间的空隙清晰可见。',
          },
          {
            heading: '在 Recraft 里描出形状',
            body: '把图片上传到 SVG 转换工具。尽量减少颜色数量，以免纸上的阴影也被识别成独立色块。下载 SVG，把原始照片留作参照。客户项目要在上传前确认素材保密要求、可见范围和使用条款。',
          },
          {
            heading: '用 Figma 修整多余路径',
            body: '把 SVG 导入 Figma Design，复制一份再修改。删掉零散小点和多余底色，沿杯口调整矢量节点，直到弧线顺滑。在图标下垫一个彩色矩形，检查杯把中间是否真正透明。',
          },
          {
            heading: '按最小使用尺寸验收',
            body: '把图标分别缩到 16、24 和 48 像素并排比较。若 16 像素时杯把糊成一块，就放大留白或单独画个简化版。只选中图标导出 SVG，再用浏览器打开，检查边缘是否被裁掉、镂空是否保留。',
          },
        ],
      },
      ja: {
        title: '手描きの絵を SVG アイコンにする',
        summary:
          'Recraft で輪郭をベクター化し、Figma で余分な点を整理します。実際に使うサイズまで縮めて形を確認します。',
        steps: [
          {
            heading: '輪郭と余白をはっきりさせる',
            body: '取っ手のあるマグカップを描いてみます。輪郭を濃くし、補助線を消して、光が均等に当たる場所で真上から撮影します。机の部分を切り取り、PNG か JPG で保存します。取っ手の内側が白く抜けているか確認します。',
          },
          {
            heading: 'Recraft で形を抽出する',
            body: 'SVG 変換ツールに読み込み、紙の影が図形にならないよう色数を少なくします。SVG をダウンロードし、写真も比較用に残します。顧客の資料を扱う場合はアップロード前に公開範囲や利用条件、守秘義務を確認します。',
          },
          {
            heading: 'Figma でパスを整える',
            body: 'Figma Design に SVG を読み込み、複製した方を編集します。小さな点や不要な背景を削除し、カップの縁が滑らかになるように頂点を調整します。下に色付きの長方形を置くと、取っ手の内側が透けているか分かります。',
          },
          {
            heading: '最小サイズで確かめる',
            body: '16、24、48ピクセルで並べて比較します。16ピクセルで取っ手がつぶれるなら隙間を広げるか、小さいサイズ用の簡略版を作ります。アイコンだけを SVG に書き出し、ブラウザで端の欠けや透過部分を確認します。',
          },
        ],
      },
      'zh-tw': {
        title: '從一張手繪草圖做出清晰的 SVG 圖示',
        summary:
          '用 Recraft 把紙上的輪廓轉成矢量路徑，再到 Figma 精簡節點。最後檢查圖示縮到實際尺寸後，還能不能一眼認出來。',
        steps: [
          {
            heading: '把輪廓和留白畫清楚',
            body: '試著畫一隻帶把手的杯子。加深外輪廓，擦掉輔助線，在均勻光線下正對紙面拍照。裁去桌面，儲存為 PNG 或 JPG。先確認杯把中間的空隙清晰可見。',
          },
          {
            heading: '在 Recraft 裡描出形狀',
            body: '把圖片上傳到 SVG 轉換工具。儘量減少顏色數量，以免紙上的陰影也被識別成獨立色塊。下載 SVG，把原始照片留作參照。客戶項目要在上傳前確認素材保密要求、可見範圍和使用條款。',
          },
          {
            heading: '用 Figma 修整多餘路徑',
            body: '把 SVG 導入 Figma Design，複製一份再修改。刪掉零散小點和多餘底色，沿杯口調整矢量節點，直到弧線順滑。在圖示下墊一個彩色矩形，檢查杯把中間是否真正透明。',
          },
          {
            heading: '按最小使用尺寸驗收',
            body: '把圖示分別縮到 16、24 和 48 像素並排比較。若 16 像素時杯把糊成一塊，就放大留白或單獨畫個簡化版。只選中圖示導出 SVG，再用瀏覽器打開，檢查邊緣是否被裁掉、鏤空是否保留。',
          },
        ],
      },
      ko: {
        title: '연필 스케치를 선명한 SVG 아이콘으로 만들기',
        summary:
          '직접 그린 스케치를 Recraft에서 벡터로 변환하고 Figma에서 경로를 정리하세요. 실제 표시 크기에서도 모양을 알아보기 쉬운지 확인하세요.',
        steps: [
          {
            heading: '윤곽이 뚜렷한 그림 준비하기',
            body: '손잡이가 하나 달린 머그잔을 그려 보세요. 윤곽선을 진하게 덧그리고 밑그림 선은 지우세요. 빛이 고르게 드는 곳에서 종이를 정면으로 촬영하세요. 책상이 보이지 않게 잘라 PNG나 JPG로 저장하고 손잡이 안쪽의 빈 공간이 잘 보이는지 확인하세요.',
          },
          {
            heading: 'Recraft에서 윤곽 따기',
            body: 'SVG 변환기에 사진을 올리세요. 처음에는 색상 수를 줄여 종이에 진 그림자가 별도 도형으로 잡힐 가능성을 낮추세요. SVG를 내려받아 원본 사진과 함께 보관하세요. 고객의 기밀 자료라면 업로드 전에 공개 범위와 이용 조건을 확인하세요.',
          },
          {
            heading: 'Figma에서 경로 정리하기',
            body: 'Figma Design에 SVG를 가져와 복제하세요. 복사본에서 흩어진 점과 불필요한 배경 도형을 지우세요. 컵 가장자리의 벡터 점을 조정해 곡선을 부드럽게 만드세요. 머그잔 뒤에 색이 있는 사각형을 놓아 손잡이 안쪽이 투명한지 확인하세요.',
          },
          {
            heading: '가장 작은 표시 크기에서 시험하기',
            body: '16, 24, 48픽셀 크기로 복제해 비교하세요. 16픽셀에서 손잡이 구멍이 막혀 보이면 틈을 넓히거나 작은 크기용으로 단순하게 다시 그리세요. 아이콘만 SVG로 내보내 브라우저에서 열고 가장자리와 투명 영역이 유지되는지 확인하세요.',
          },
        ],
      },
      fr: {
        title: 'Du croquis au crayon à une icône SVG nette',
        summary:
          'Vectorisez votre dessin dans Recraft, simplifiez les tracés dans Figma et vérifiez que l’icône reste reconnaissable à sa taille d’utilisation.',
        steps: [
          {
            heading: 'Dessinez une silhouette bien distincte',
            body: 'Essayez de dessiner une tasse avec une anse. Renforcez le contour, gommez les traits de construction et photographiez la feuille bien de face, sous un éclairage uniforme. Recadrez pour éliminer la table et enregistrez en PNG ou JPG. Vérifiez que le blanc à l’intérieur de l’anse est visible.',
          },
          {
            heading: 'Vectorisez la forme dans Recraft',
            body: 'Importez l’image dans le convertisseur SVG. Limitez d’abord le nombre de couleurs pour éviter de transformer les ombres du papier en formes distinctes. Téléchargez le SVG et conservez la photo avec lui. Pour un projet client, vérifiez les règles de visibilité et d’utilisation avant de transmettre un document confidentiel.',
          },
          {
            heading: 'Nettoyez les tracés dans Figma',
            body: 'Importez le SVG dans Figma Design et dupliquez-le. Sur la copie, retirez les points isolés et les formes de fond inutiles. Ajustez les points du bord de la tasse pour obtenir une courbe régulière. Placez la tasse sur un rectangle coloré pour vérifier que l’intérieur de l’anse est transparent.',
          },
          {
            heading: 'Testez la plus petite taille prévue',
            body: 'Comparez les versions de 16, 24 et 48 pixels. Si l’anse se bouche à 16 pixels, agrandissez l’ouverture ou dessinez une version simplifiée. Exportez seulement l’icône en SVG, rouvrez-la dans un navigateur et contrôlez les contours et les zones transparentes.',
          },
        ],
      },
      de: {
        title: 'Von der Bleistiftskizze zum klaren SVG-Symbol',
        summary:
          'Vektorisieren Sie Ihre Skizze in Recraft, vereinfachen Sie die Pfade in Figma und prüfen Sie, ob das Symbol in der vorgesehenen Größe erkennbar bleibt.',
        steps: [
          {
            heading: 'Eine klare Silhouette vorbereiten',
            body: 'Zeichnen Sie zum Beispiel eine Tasse mit einem Henkel. Ziehen Sie den Umriss kräftig nach, radieren Sie Hilfslinien aus und fotografieren Sie das Blatt bei gleichmäßigem Licht senkrecht von oben. Schneiden Sie den Tisch aus dem Bild und speichern Sie es als PNG oder JPG. Die weiße Fläche im Henkel muss sichtbar sein.',
          },
          {
            heading: 'Die Form in Recraft nachzeichnen',
            body: 'Laden Sie das Bild in den SVG-Konverter. Beginnen Sie mit wenigen Farben, damit Schatten auf dem Papier möglichst keine eigenen Formen bilden. Laden Sie die SVG-Datei herunter und bewahren Sie das Foto dazu auf. Prüfen Sie bei Kundenaufträgen vor dem Hochladen vertraulicher Vorlagen die Regeln zu Sichtbarkeit und Nutzung.',
          },
          {
            heading: 'Pfade in Figma bereinigen',
            body: 'Importieren Sie die SVG-Datei in Figma Design und duplizieren Sie sie. Entfernen Sie in der Kopie vereinzelte Punkte und überflüssige Hintergrundformen. Verschieben Sie die Vektorpunkte am Tassenrand, bis die Kurve gleichmäßig verläuft. Legen Sie die Tasse auf ein farbiges Rechteck und prüfen Sie, ob die Henkelöffnung transparent ist.',
          },
          {
            heading: 'Die kleinste vorgesehene Größe testen',
            body: 'Vergleichen Sie Kopien mit 16, 24 und 48 Pixeln. Verschwindet die Henkelöffnung bei 16 Pixeln, vergrößern Sie sie oder zeichnen Sie eine vereinfachte kleine Fassung. Exportieren Sie nur das Symbol als SVG, öffnen Sie es im Browser und kontrollieren Sie Kanten und transparente Flächen.',
          },
        ],
      },
      ru: {
        title: 'Как превратить карандашный эскиз в чёткий значок SVG',
        summary:
          'Переведите свой рисунок в векторный формат в Recraft, упростите контуры в Figma и проверьте, узнаваем ли значок в рабочем размере.',
        steps: [
          {
            heading: 'Подготовьте чёткий силуэт',
            body: 'Нарисуйте кружку с одной ручкой. Обведите контуры темнее, сотрите вспомогательные линии и снимите лист прямо сверху при ровном свете. Обрежьте фото по краям бумаги и сохраните в PNG или JPG. Убедитесь, что просвет внутри ручки хорошо виден.',
          },
          {
            heading: 'Обведите форму в Recraft',
            body: 'Загрузите фото в конвертер SVG. Ограничьте число цветов, чтобы тени на бумаге реже превращались в отдельные фигуры. Скачайте SVG и сохраните рядом с исходным снимком. Прежде чем загружать конфиденциальные материалы клиента, проверьте условия доступа к файлам и их использования.',
          },
          {
            heading: 'Упростите контуры в Figma',
            body: 'Импортируйте SVG в Figma Design и создайте копию. Удалите с копии лишние точки и фоновые фигуры. Измените положение узлов по краю кружки, чтобы изгиб стал плавным. Подложите цветной прямоугольник и проверьте прозрачность просвета внутри ручки.',
          },
          {
            heading: 'Проверьте наименьший размер',
            body: 'Сравните копии размером 16, 24 и 48 пикселей. Если при 16 пикселях просвет ручки исчезает, расширьте его или нарисуйте упрощённую маленькую версию. Экспортируйте только значок в SVG, откройте в браузере и проверьте края и прозрачные участки.',
          },
        ],
      },
      es: {
        title: 'Del boceto a lápiz a un icono SVG nítido',
        summary:
          'Vectoriza un boceto propio en Recraft, simplifica los trazados en Figma y comprueba si el icono se reconoce al tamaño de uso.',
        steps: [
          {
            heading: 'Prepara una silueta clara',
            body: 'Dibuja una taza con una sola asa. Remarca el contorno, borra las líneas auxiliares y fotografía el papel de frente con luz uniforme. Recorta la mesa y guarda la imagen en PNG o JPG. Comprueba que se vea el espacio blanco dentro del asa.',
          },
          {
            heading: 'Vectoriza la forma en Recraft',
            body: 'Sube la imagen al conversor SVG. Empieza con pocos colores para evitar que las sombras del papel se conviertan en figuras independientes. Guarda el SVG junto a la foto. Si trabajas para un cliente, revisa las condiciones de visibilidad y uso antes de subir material confidencial.',
          },
          {
            heading: 'Depura los trazados en Figma',
            body: 'Importa el SVG en Figma Design y duplícalo. En la copia, quita los puntos sueltos y las formas de fondo sobrantes. Ajusta los nodos del borde de la taza hasta suavizar la curva. Coloca un rectángulo de color detrás para comprobar que el hueco del asa sea transparente.',
          },
          {
            heading: 'Prueba el tamaño más pequeño',
            body: 'Compara copias de 16, 24 y 48 píxeles. Si a 16 píxeles se cierra el asa, amplía el hueco o dibuja una versión más sencilla. Exporta solo el icono como SVG. Ábrelo en un navegador y revisa los bordes y las zonas transparentes.',
          },
        ],
      },
      pt: {
        title: 'Do esboço a lápis a um ícone SVG bem definido',
        summary:
          'Vetorize seu desenho no Recraft, simplifique os caminhos no Figma e veja se o ícone continua fácil de reconhecer no tamanho de uso.',
        steps: [
          {
            heading: 'Prepare uma silhueta nítida',
            body: 'Desenhe uma caneca com uma alça. Reforce o contorno, apague as linhas auxiliares e fotografe a folha de frente com iluminação uniforme. Recorte a mesa da foto e salve em PNG ou JPG. Confira se o espaço branco dentro da alça está visível.',
          },
          {
            heading: 'Vetorize o desenho no Recraft',
            body: 'Envie a imagem ao conversor de SVG. Comece com poucas cores para reduzir a chance de as sombras do papel virarem formas separadas. Salve o SVG junto da foto. Em trabalhos para clientes, confira as condições de uso e visibilidade antes de enviar material confidencial.',
          },
          {
            heading: 'Ajuste os caminhos no Figma',
            body: 'Importe o SVG no Figma Design e faça uma cópia. Nela, apague pontos soltos e formas de fundo desnecessárias. Ajuste os pontos vetoriais da borda da caneca até suavizar a curva. Coloque um retângulo colorido atrás da caneca para conferir se a abertura da alça está transparente.',
          },
          {
            heading: 'Teste o menor tamanho previsto',
            body: 'Compare versões de 16, 24 e 48 pixels. Se a abertura da alça sumir em 16 pixels, aumente o espaço ou faça uma versão menor e mais simples. Exporte só o ícone em SVG. Abra o arquivo em um navegador e confira as bordas e as áreas transparentes.',
          },
        ],
      },
    },
  },
  {
    slug: 'verify-research',
    tools: ['consensus', 'elicit', 'scite'],
    copy: {
      en: {
        title: 'Check a research claim against the original papers',
        summary:
          'Take a claim about subtitles and learning, build a small evidence table and trace a disagreement back to the way each study measured progress.',
        steps: [
          {
            heading: 'Turn the headline into a question',
            body: 'Suppose a headline says captions improve learning. In Consensus, ask “For adults learning a second language, do same-language captions improve word recall after one week compared with no captions?” Save the search terms, date and study filters. Keep immediate comprehension tests in a separate group.',
          },
          {
            heading: 'Give every paper the same columns',
            body: 'Find the papers by title or DOI in Elicit. Add columns for participants, caption language, comparison group, test delay and result. Ask for the exact measure and a supporting passage. Mark missing details as unknown. An abstract alone may omit the time between viewing and testing.',
          },
          {
            heading: 'Follow a disagreement to its source',
            body: 'Open a paper in Scite and inspect the passages labeled as supporting or contrasting. Read the surrounding text in the citing paper. One team might test recognition from a word list while another asks learners to write words from memory. Those scores answer different questions.',
          },
          {
            heading: 'Write a conclusion with boundaries',
            body: 'Reopen the methods and results of each paper you intend to cite. Record the DOI, table or page and any important limitations. If all tests took place immediately after viewing, report what they measured and say that the one-week question remains unresolved.',
          },
        ],
      },
      zh: {
        title: '看到一个研究结论，怎样回到论文查证',
        summary:
          '以「看视频加字幕有助学习」为例，做一张能追溯到原文的证据表，查清研究之间的分歧是否来自不同的测量方式。',
        steps: [
          {
            heading: '先把标题改成能回答的问题',
            body: '在 Consensus 中搜索「成年外语学习者看视频时，相比关闭字幕，开启与音频同语言的字幕能否提高一周后的单词回忆成绩？」记下检索词、日期和研究类型筛选条件。只测即时理解的论文单独放一组。',
          },
          {
            heading: '每篇论文都填同样的列',
            body: '按题名或 DOI 在 Elicit 中找到论文，增加研究对象、字幕语言、对照组、测试间隔和结果几列。要求给出具体指标及原文依据。没有找到就记为未知，尤其注意只读摘要时可能漏掉的测试时间。',
          },
          {
            heading: '顺着一处矛盾读回原文',
            body: '在 Scite 打开目标论文，查看标为支持或质疑的引文，回到引用它的论文读前后段落。一项研究可能让人从列表里认出单词，另一项则要求凭记忆写出来。这两种成绩回答的问题不同。',
          },
          {
            heading: '把结论写到证据能支持的范围',
            body: '逐篇打开准备引用的论文，复核方法和结果，记录 DOI、表格编号或页码及主要局限。如果所有测试都在看完视频后立即进行，就只报告即时成绩，并说明一周后的效果仍待验证。',
          },
        ],
      },
      ja: {
        title: '研究の結論を原論文から確かめる',
        summary:
          '「字幕が学習に役立つ」という主張を例に、根拠を一覧にまとめ、測定方法の違いが結論にどう影響するかを調べます。',
        steps: [
          {
            heading: '見出しを答えられる問いに変える',
            body: 'Consensus で「成人の外国語学習者が動画を見るとき、音声と同じ言語の字幕は、字幕なしに比べて1週間後の単語の想起成績を上げるか」と検索します。検索語、日付、研究の種類を記録し、直後の理解度だけを測った論文は分けます。',
          },
          {
            heading: '全論文を同じ項目で比べる',
            body: 'Elicit で題名か DOI から論文を探し、対象者、字幕言語、比較群、テストまでの期間、結果の列を作ります。評価方法と根拠の記述を求め、不明な項目は不明と残します。抄録だけでは期間が分からないこともあります。',
          },
          {
            heading: '食い違いを引用先で確かめる',
            body: 'Scite で対象論文への支持や反論と分類された箇所を見て、引用した側の論文で前後も読みます。一覧から単語を選ぶ課題と、記憶を頼りに書く課題では、同じ単語のテストでも測っている内容が異なります。',
          },
          {
            heading: '根拠の範囲内でまとめる',
            body: '引用予定の論文で方法と結果を読み直し、DOI、表番号かページ、主な制約を記録します。視聴直後のテストしか見つからなければ、その結果だけを述べ、1週間後の効果は未確認と明記します。',
          },
        ],
      },
      'zh-tw': {
        title: '看到一個研究結論，怎樣回到論文查證',
        summary:
          '以「看影片加字幕有助學習」為例，做一張能追溯到原文的證據表，查清研究之間的分歧是否來自不同的測量方式。',
        steps: [
          {
            heading: '先把標題改成能回答的問題',
            body: '在 Consensus 中搜索「成年外語學習者看影片時，相比關閉字幕，開啟與音訊同語言的字幕能否提高一週後的單詞回憶成績？」記下檢索詞、日期和研究類型篩選條件。只測即時理解的論文單獨放一組。',
          },
          {
            heading: '每篇論文都填同樣的列',
            body: '按題名或 DOI 在 Elicit 中找到論文，增加研究對象、字幕語言、對照組、測試間隔和結果幾列。要求給出具體指標及原文依據。沒有找到就記為未知，尤其注意只讀摘要時可能漏掉的測試時間。',
          },
          {
            heading: '順著一處矛盾讀回原文',
            body: '在 Scite 打開目標論文，查看標為支持或質疑的引文，回到引用它的論文讀前後段落。一項研究可能讓人從列表裡認出單詞，另一項則要求憑記憶寫出來。這兩種成績回答的問題不同。',
          },
          {
            heading: '把結論寫到證據能支持的範圍',
            body: '逐篇打開準備引用的論文，複核方法和結果，記錄 DOI、表格編號或頁碼及主要侷限。如果所有測試都在看完影片後立即進行，就只報告即時成績，並說明一週後的效果仍待驗證。',
          },
        ],
      },
      ko: {
        title: '논문 원문으로 연구 주장 검증하기',
        summary:
          '자막과 학습에 관한 주장을 근거 표로 정리하세요. 연구별로 학습 성과를 어떻게 측정했는지 비교해 결론이 갈린 이유를 살펴보세요.',
        steps: [
          {
            heading: '기사 제목을 질문으로 바꾸기',
            body: '자막이 학습에 도움이 된다는 기사를 봤다고 가정해 보세요. Consensus에 “제2언어를 배우는 성인이 음성과 같은 언어의 자막을 보면 자막 없이 볼 때보다 일주일 뒤 단어를 더 잘 떠올리는가?”라고 물어보세요. 검색어와 날짜, 연구 필터를 기록하고 시청 직후의 이해도 검사는 따로 분류하세요.',
          },
          {
            heading: '모든 논문을 같은 항목으로 정리하기',
            body: 'Elicit에서 제목이나 DOI로 논문을 찾으세요. 참가자, 자막 언어, 비교 집단, 검사까지 걸린 시간, 결과를 열로 추가하세요. 정확한 지표와 근거 문장을 요청하고 빠진 정보는 ‘확인 불가’로 표시하세요. 초록에는 시청과 검사 사이의 간격이 생략될 수 있습니다.',
          },
          {
            heading: '엇갈리는 결론의 근거 찾기',
            body: 'Scite에서 논문을 열고 지지 또는 반박으로 분류된 인용문을 살펴보세요. 인용한 논문의 앞뒤 문단도 읽으세요. 한 연구는 목록에서 본 단어를 고르게 하고 다른 연구는 기억나는 단어를 쓰게 할 수 있습니다. 두 점수는 서로 다른 능력을 측정합니다.',
          },
          {
            heading: '근거가 미치는 범위를 밝혀 결론 쓰기',
            body: '인용할 논문마다 연구 방법과 결과를 다시 읽고 DOI와 표 번호 또는 쪽수, 주요 한계를 기록하세요. 모든 검사가 시청 직후에 이루어졌다면 실제로 측정한 결과만 적고 일주일 후의 기억에 관한 질문은 아직 답할 수 없다고 밝히세요.',
          },
        ],
      },
      fr: {
        title: 'Vérifier une affirmation dans les études d’origine',
        summary:
          'À partir d’une affirmation sur les sous-titres et l’apprentissage, comparez quelques études dans un tableau. Cherchez si leurs écarts tiennent à la façon de mesurer les progrès.',
        steps: [
          {
            heading: 'Transformez le titre en question',
            body: 'Un titre affirme que les sous-titres améliorent l’apprentissage. Demandez à Consensus « Chez les adultes qui apprennent une deuxième langue, les sous-titres dans la langue parlée aident-ils à se rappeler les mots une semaine plus tard, par rapport à une vidéo sans sous-titres ? » Notez les termes de recherche, la date et les filtres. Classez les tests de compréhension immédiate à part.',
          },
          {
            heading: 'Utilisez les mêmes colonnes pour chaque étude',
            body: 'Retrouvez les articles par titre ou DOI dans Elicit. Ajoutez des colonnes pour les participants, la langue des sous-titres, le groupe de comparaison, le délai avant le test et le résultat. Demandez la mesure exacte et un extrait à l’appui. Signalez les données manquantes. Le résumé peut omettre le délai entre le visionnage et le test.',
          },
          {
            heading: 'Remontez à l’origine du désaccord',
            body: 'Ouvrez un article dans Scite et examinez les passages signalés comme favorables ou contradictoires. Lisez leur contexte dans l’article qui les cite. Une équipe peut demander de reconnaître des mots dans une liste, une autre de les écrire de mémoire. Les scores répondent à des questions différentes.',
          },
          {
            heading: 'Précisez les limites de la conclusion',
            body: 'Relisez les méthodes et les résultats de chaque étude que vous comptez citer. Relevez le DOI, le tableau ou la page et les principales limites. Si tous les tests ont eu lieu juste après le visionnage, précisez ce qu’ils ont mesuré et indiquez que la question du rappel après une semaine reste ouverte.',
          },
        ],
      },
      de: {
        title: 'Eine Forschungsbehauptung anhand der Originalstudien prüfen',
        summary:
          'Prüfen Sie eine Aussage über Untertitel und Lernen in einer kleinen Vergleichstabelle. Gehen Sie der Frage nach, ob unterschiedliche Messverfahren die Abweichungen erklären.',
        steps: [
          {
            heading: 'Aus der Schlagzeile eine Frage machen',
            body: 'Eine Schlagzeile behauptet, Untertitel verbesserten das Lernen. Fragen Sie Consensus „Erinnern sich Erwachsene beim Erlernen einer Zweitsprache nach einer Woche besser an Wörter, wenn sie ein Video mit Untertiteln in der gesprochenen Sprache statt ohne Untertitel sehen?“ Notieren Sie Suchbegriffe, Datum und Studienfilter. Ordnen Sie Tests zum unmittelbaren Verständnis einer eigenen Gruppe zu.',
          },
          {
            heading: 'Für jede Studie dieselben Spalten verwenden',
            body: 'Suchen Sie die Arbeiten in Elicit über Titel oder DOI. Legen Sie Spalten für Teilnehmende, Untertitelsprache, Vergleichsgruppe, Zeit bis zum Test und Ergebnis an. Fragen Sie nach der genauen Messgröße und einer Belegstelle. Markieren Sie fehlende Angaben als unbekannt. Im Abstract fehlt mitunter der Abstand zwischen Video und Test.',
          },
          {
            heading: 'Dem Widerspruch auf den Grund gehen',
            body: 'Öffnen Sie eine Arbeit in Scite und lesen Sie die als stützend oder widersprechend markierten Stellen. Prüfen Sie den Zusammenhang in der zitierenden Arbeit. Ein Team lässt vielleicht Wörter in einer Liste wiedererkennen, ein anderes lässt sie aus dem Gedächtnis aufschreiben. Die Ergebnisse beantworten unterschiedliche Fragen.',
          },
          {
            heading: 'Die Grenzen der Aussage benennen',
            body: 'Lesen Sie den Methoden- und Ergebnisteil jeder Arbeit, die Sie zitieren möchten, erneut. Notieren Sie DOI, Tabelle oder Seite sowie wichtige Einschränkungen. Fanden alle Tests direkt nach dem Video statt, beschreiben Sie das tatsächlich Gemessene und halten Sie fest, dass die Frage nach einer Woche offenbleibt.',
          },
        ],
      },
      ru: {
        title: 'Как проверить научное утверждение по исходным статьям',
        summary:
          'Соберите в таблицу данные о влиянии субтитров на обучение. Посмотрите, как в каждой работе измеряли прогресс и почему выводы могли разойтись.',
        steps: [
          {
            heading: 'Превратите заголовок в вопрос',
            body: 'Допустим, заголовок обещает, что субтитры помогают учиться. Спросите в Consensus «Лучше ли взрослые, изучающие второй язык, вспоминают слова через неделю после просмотра с субтитрами на языке записи, чем после просмотра без них?». Сохраните поисковый запрос, дату и фильтры. Тесты понимания сразу после просмотра вынесите в отдельную группу.',
          },
          {
            heading: 'Сравните статьи по одинаковым критериям',
            body: 'Найдите статьи по названию или DOI в Elicit. Создайте столбцы для участников, языка субтитров, контрольной группы, времени до теста и результата. Запросите точный показатель и фрагмент в его подтверждение. Отметьте отсутствующие сведения как неизвестные. В аннотации могут не указать время от просмотра до теста.',
          },
          {
            heading: 'Разберитесь в причине расхождения',
            body: 'Откройте статью в Scite и изучите цитаты, отмеченные как подтверждение или возражение. Прочитайте соседние абзацы в цитирующей работе. Одна группа может проверять узнавание слов в списке, другая просить записать их по памяти. Эти баллы отвечают на разные вопросы.',
          },
          {
            heading: 'Укажите границы вывода',
            body: 'Ещё раз откройте разделы о методах и результатах каждой статьи, на которую собираетесь сослаться. Запишите DOI, номер страницы или таблицы и существенные ограничения. Если все тесты проводили сразу после просмотра, опишите измеренный результат и укажите, что вопрос о памяти через неделю остаётся открытым.',
          },
        ],
      },
      es: {
        title: 'Cómo contrastar un hallazgo con los estudios',
        summary:
          'Analiza una afirmación sobre los subtítulos y el aprendizaje. Compara los datos en una tabla y averigua si las diferencias se deben a cómo se midió el progreso.',
        steps: [
          {
            heading: 'Convierte el titular en una pregunta',
            body: 'Si un titular afirma que los subtítulos mejoran el aprendizaje, pregunta en Consensus «En adultos que aprenden una segunda lengua, ¿los subtítulos en esa lengua ayudan a recordar más palabras al cabo de una semana que ver el vídeo sin subtítulos?». Guarda los términos, la fecha y los filtros de búsqueda. Agrupa aparte las pruebas de comprensión inmediata.',
          },
          {
            heading: 'Usa las mismas columnas para cada artículo',
            body: 'Busca cada estudio por título o DOI en Elicit. Crea columnas para participantes, idioma de los subtítulos, grupo de comparación, tiempo hasta la prueba y resultado. Pide la medida exacta y un pasaje que la respalde. Marca los datos ausentes como desconocidos. El resumen puede omitir el tiempo que transcurrió hasta la prueba.',
          },
          {
            heading: 'Rastrea el origen del desacuerdo',
            body: 'Abre el artículo en Scite y mira qué citas se clasifican como favorables o contrarias. Lee el contexto en el trabajo que lo cita. Un equipo puede medir cuántas palabras reconoce cada participante en una lista y otro cuántas escribe de memoria. Las puntuaciones responden a preguntas distintas.',
          },
          {
            heading: 'Delimita la conclusión',
            body: 'Relee los métodos y resultados de cada artículo que quieras citar. Anota el DOI, la tabla o la página y las limitaciones importantes. Si todas las pruebas fueron inmediatas, explica qué midieron y aclara que sigue pendiente la pregunta sobre el recuerdo al cabo de una semana.',
          },
        ],
      },
      pt: {
        title: 'Como conferir uma afirmação nos artigos originais',
        summary:
          'Investigue uma afirmação sobre legendas e aprendizado. Monte uma tabela de evidências e veja se os estudos divergem por medir o progresso de formas diferentes.',
        steps: [
          {
            heading: 'Transforme a manchete em pergunta',
            body: 'Imagine uma manchete dizendo que as legendas melhoram o aprendizado. Pergunte ao Consensus “Para adultos que aprendem um segundo idioma, as legendas nesse idioma ajudam a lembrar mais palavras após uma semana do que assistir sem legendas?”. Guarde os termos, a data e os filtros da busca. Separe os testes de compreensão imediata.',
          },
          {
            heading: 'Use as mesmas colunas em todos os artigos',
            body: 'Procure os artigos por título ou DOI no Elicit. Crie colunas para participantes, idioma das legendas, grupo de comparação, intervalo até o teste e resultado. Peça a medida exata e o trecho que a sustenta. Marque os dados ausentes como desconhecidos. O resumo pode omitir o tempo entre o vídeo e a avaliação.',
          },
          {
            heading: 'Investigue a origem da divergência',
            body: 'Abra um artigo no Scite e confira as citações classificadas como favoráveis ou contrárias. Leia os parágrafos ao redor no artigo que fez a citação. Uma equipe pode testar o reconhecimento de palavras em uma lista e outra pedir que os participantes escrevam de memória. As notas respondem a perguntas distintas.',
          },
          {
            heading: 'Delimite o alcance da conclusão',
            body: 'Releia os métodos e os resultados de cada artigo que pretende citar. Anote o DOI, a tabela ou a página e as limitações importantes. Se todos os testes ocorreram logo após o vídeo, descreva o que mediram e esclareça que a questão sobre o desempenho após uma semana continua em aberto.',
          },
        ],
      },
    },
  },
  {
    slug: 'ship-a-small-feature',
    tools: ['cursor', 'github-copilot'],
    copy: {
      en: {
        title: 'Ship a bookmark button that survives a reload',
        summary:
          'Plan one small feature in Cursor, write its failure cases first and use a second review in GitHub to check the parts a happy-path demo can miss.',
        steps: [
          {
            heading: 'Describe the behavior before the implementation',
            body: 'Start on a branch and ask Cursor in Plan Mode to trace the current sign-in, storage and list views. Define success in plain language. Alice saves a tool, reloads and sees it once. Removing it survives another reload. Bob signs in on the same device and sees only his own list.',
          },
          {
            heading: 'Make the missing behavior visible',
            body: 'Write a test that saves the same tool twice, requests a fresh list and expects one item. Add a separate test for the second account. Run both before editing the feature and check that they fail for the expected reason. Use disposable test accounts and data.',
          },
          {
            heading: 'Implement the smallest complete flow',
            body: 'Have Cursor connect the button to persistent storage. Derive the owner from the signed-in session and keep each owner–tool pair unique. Show a pending state during a save. On a failed request, restore the previous state and offer a retry. Run the same tests again.',
          },
          {
            heading: 'Review the diff and reopen the page',
            body: 'Open a pull request and request a Copilot review if available. Check its suggestions against the acceptance cases. In a fresh browser session, add, reload, remove and switch accounts. Simulate a failed save and verify that retry works. If the change added a database migration, document how to roll back before release.',
          },
        ],
      },
      zh: {
        title: '做一个刷新后依然有效的收藏按钮',
        summary:
          '从一个小功能练习完整开发流程。在 Cursor 里明确预期、先写失败用例，再到 GitHub 做交叉检查，覆盖演示时容易漏掉的情况。',
        steps: [
          {
            heading: '先写清用户能看到的行为',
            body: '新建分支，请 Cursor 用规划模式梳理现有登录、数据存储和列表页面。把验收条件写成一段话。小林收藏一款工具，刷新后只出现一次。取消收藏再刷新，它仍然消失。小周在同一设备登录，只看到自己的收藏。',
          },
          {
            heading: '让缺失的行为在测试中暴露',
            body: '写一个测试，连续两次收藏同一款工具，再重新请求列表，预期只有一条记录。另写一个测试检查第二个账号的列表。修改功能前先跑两条用例，确认失败原因符合预期。使用专门的测试账号和样本数据。',
          },
          {
            heading: '把从点击到保存的流程做完整',
            body: '让 Cursor 把按钮接到持久化存储，用户身份取自登录会话，同一用户与工具的组合保持唯一。请求过程中显示保存状态，失败时恢复按钮原状并提供重试。改完后重跑刚才的用例。',
          },
          {
            heading: '检查改动，重新打开页面验收',
            body: '创建拉取请求，若仓库支持就邀请 Copilot 审阅。逐条对照验收条件判断建议。在新浏览器会话中走完收藏、刷新、取消和切换账号，再模拟一次保存失败，确认重试有效。若改了数据库结构，发布前记下回退步骤。',
          },
        ],
      },
      ja: {
        title: '保存できるお気に入りボタンを作る',
        summary:
          '小さな機能を題材に、Cursor で要件と失敗例を先に固めます。GitHub で差分を見直し、通常のデモでは見落とす動作も確かめます。',
        steps: [
          {
            heading: '利用者から見た動作を決める',
            body: 'ブランチを作り、Cursor のプランモードでログイン、保存先、一覧表示の流れを調べます。利用者 A がツールを登録し、再読み込みしても一件だけ表示される。解除後も状態が保たれ、同じ端末で利用者 B に切り替えると B の一覧だけが見える。この動作を合格条件にします。',
          },
          {
            heading: '足りない動作をテストで示す',
            body: '同じツールを二度登録してから一覧を再取得し、一件だけ返ることを確かめるテストを書きます。別のアカウントの一覧もテストします。専用の試験データを使い、実装前に想定した理由で失敗するか確認します。',
          },
          {
            heading: 'ボタンを保存先につなぐ',
            body: 'Cursor で永続化処理を実装します。利用者はログイン中のセッションから特定し、利用者とツールの組を一意に保ちます。処理中であることを画面に示し、失敗時は元の状態に戻して再試行できるようにします。先ほどのテストをもう一度実行します。',
          },
          {
            heading: '差分を読み、画面を開き直す',
            body: 'プルリクエストを作成し、利用できる場合は Copilot にレビューを依頼します。提案は合格条件と照合します。新しいセッションで登録、再読み込み、解除、アカウント切り替えを試し、保存失敗後の再試行も確認します。データベースを変更した場合は公開前に戻し方を記録します。',
          },
        ],
      },
      'zh-tw': {
        title: '做一個刷新後依然有效的收藏按鈕',
        summary:
          '從一個小功能練習完整開發流程。在 Cursor 裡明確預期、先寫失敗用例，再到 GitHub 做交叉檢查，覆蓋演示時容易漏掉的情況。',
        steps: [
          {
            heading: '先寫清使用者能看到的行為',
            body: '新建分支，請 Cursor 用規劃模式梳理現有登錄、數據存儲和列表頁面。把驗收條件寫成一段話。小林收藏一款工具，刷新後只出現一次。取消收藏再刷新，它仍然消失。小周在同一設備登錄，只看到自己的收藏。',
          },
          {
            heading: '讓缺失的行為在測試中暴露',
            body: '寫一個測試，連續兩次收藏同一款工具，再重新請求列表，預期只有一條記錄。另寫一個測試檢查第二個帳號的列表。修改功能前先跑兩條用例，確認失敗原因符合預期。使用專門的測試帳號和樣本數據。',
          },
          {
            heading: '把從點擊到儲存的流程做完整',
            body: '讓 Cursor 把按鈕接到持久化存儲，使用者身份取自登錄會話，同一使用者與工具的組合保持唯一。請求過程中顯示儲存狀態，失敗時恢復按鈕原狀並提供重試。改完後重跑剛才的用例。',
          },
          {
            heading: '檢查改動，重新打開頁面驗收',
            body: '創建拉取請求，若倉庫支持就邀請 Copilot 審閱。逐條對照驗收條件判斷建議。在新瀏覽器會話中走完收藏、刷新、取消和切換帳號，再模擬一次儲存失敗，確認重試有效。若改了資料庫結構，發佈前記下回退步驟。',
          },
        ],
      },
      ko: {
        title: '새로고침해도 유지되는 북마크 버튼 배포하기',
        summary:
          'Cursor에서 작은 기능을 계획하고 실패 사례부터 테스트로 작성하세요. GitHub에서 한 번 더 검토해 정상 동작 시연만으로 놓치기 쉬운 상황까지 확인하세요.',
        steps: [
          {
            heading: '구현 전에 기대 동작 정하기',
            body: '새 브랜치에서 Cursor의 Plan Mode에 현재 로그인과 저장, 목록 표시 흐름을 추적해 달라고 하세요. 완료 기준을 구체적으로 쓰세요. 앨리스가 도구를 저장하고 새로고침하면 목록에 한 번만 나옵니다. 삭제한 뒤 다시 열어도 사라진 상태가 유지됩니다. 같은 기기에서 밥이 로그인하면 자신의 목록만 보여야 합니다.',
          },
          {
            heading: '빠진 동작을 테스트로 드러내기',
            body: '같은 도구를 두 번 저장한 뒤 목록을 다시 요청하면 한 개만 반환되는지 검사하세요. 두 번째 계정을 위한 테스트도 따로 만드세요. 기능을 수정하기 전에 두 테스트를 실행해 예상한 이유로 실패하는지 확인하세요. 일회용 테스트 계정과 데이터를 사용하세요.',
          },
          {
            heading: '최소한의 저장 흐름 완성하기',
            body: 'Cursor에 버튼과 영구 저장소를 연결하도록 요청하세요. 로그인 세션에서 소유자를 확인하고 같은 소유자와 도구 조합이 중복되지 않게 하세요. 저장 중임을 표시하고 요청이 실패하면 이전 상태로 되돌려 다시 시도할 수 있게 하세요. 같은 테스트를 다시 실행하세요.',
          },
          {
            heading: '변경 내역을 검토하고 페이지 다시 열기',
            body: '풀 리퀘스트를 열고 가능하면 Copilot에 검토를 요청하세요. 제안을 완료 기준과 대조하세요. 새 브라우저 세션에서 추가와 새로고침, 삭제, 계정 전환을 시험하세요. 저장 실패를 재현해 재시도가 작동하는지 확인하세요. 데이터베이스 마이그레이션을 추가했다면 배포 전 되돌리는 방법을 문서화하세요.',
          },
        ],
      },
      fr: {
        title: 'Des favoris qui résistent au rechargement de la page',
        summary:
          'Préparez une petite fonctionnalité dans Cursor et testez d’abord les cas d’échec. Une seconde relecture sur GitHub aide à repérer les oublis d’une démonstration où tout se passe bien.',
        steps: [
          {
            heading: 'Décrivez d’abord le comportement attendu',
            body: 'Créez une branche et demandez à Cursor en mode Plan de retracer la connexion, le stockage et l’affichage des listes existantes. Définissez les critères simplement. Alice ajoute un outil à ses favoris, recharge la page et le voit une seule fois. Elle le retire et il reste absent après rechargement. Bob se connecte sur le même appareil et ne voit que sa propre liste.',
          },
          {
            heading: 'Faites apparaître les défauts dans les tests',
            body: 'Écrivez un test qui enregistre deux fois le même outil, récupère une liste à jour et vérifie qu’elle ne contient qu’un élément. Ajoutez un test distinct pour le second compte. Exécutez les deux avant toute modification et vérifiez qu’ils échouent pour les raisons prévues. Utilisez des comptes et des données de test jetables.',
          },
          {
            heading: 'Réalisez le parcours minimal de bout en bout',
            body: 'Demandez à Cursor de relier le bouton à un stockage persistant. Identifiez le propriétaire à partir de la session ouverte et imposez l’unicité de chaque paire propriétaire-outil. Signalez l’enregistrement en cours. Si la requête échoue, rétablissez l’état précédent et proposez de réessayer. Relancez les mêmes tests.',
          },
          {
            heading: 'Relisez les changements et rouvrez la page',
            body: 'Ouvrez une pull request et demandez une revue à Copilot si possible. Confrontez les suggestions aux critères d’acceptation. Dans une nouvelle session du navigateur, ajoutez un favori, rechargez la page, retirez-le et changez de compte. Simulez un échec d’enregistrement et vérifiez que le nouvel essai fonctionne. En cas de migration de la base, documentez le retour en arrière avant la mise en production.',
          },
        ],
      },
      de: {
        title: 'Eine Merkliste, die beim Neuladen erhalten bleibt',
        summary:
          'Planen Sie eine kleine Funktion in Cursor und testen Sie zuerst Fehlerfälle. Eine zweite Prüfung auf GitHub hilft, Lücken zu finden, die bei einer Demo leicht übersehen werden.',
        steps: [
          {
            heading: 'Zuerst das erwartete Verhalten beschreiben',
            body: 'Legen Sie einen Branch an. Lassen Sie Cursor im Plan Mode die bestehende Anmeldung, Speicherung und Listenansicht nachvollziehen. Formulieren Sie die Abnahmekriterien einfach. Alice merkt sich ein Tool und sieht es nach dem Neuladen genau einmal. Sie entfernt es und es bleibt nach erneutem Laden verschwunden. Bob meldet sich am selben Gerät an und sieht nur seine eigene Liste.',
          },
          {
            heading: 'Fehlendes Verhalten durch Tests sichtbar machen',
            body: 'Schreiben Sie einen Test, der dasselbe Tool zweimal speichert, die Liste neu abruft und genau einen Eintrag erwartet. Ergänzen Sie einen eigenen Test für das zweite Konto. Führen Sie beide vor der Änderung aus und prüfen Sie, ob sie aus dem erwarteten Grund fehlschlagen. Verwenden Sie nur vorübergehend angelegte Testkonten und Testdaten.',
          },
          {
            heading: 'Den kleinsten vollständigen Ablauf umsetzen',
            body: 'Lassen Sie Cursor die Schaltfläche mit einem dauerhaften Speicher verbinden. Ermitteln Sie das Konto aus der aktiven Sitzung und erlauben Sie jede Kombination aus Konto und Tool nur einmal. Zeigen Sie laufende Speichervorgänge an. Stellen Sie bei einem Fehler den vorherigen Zustand wieder her und bieten Sie einen erneuten Versuch an. Wiederholen Sie dieselben Tests.',
          },
          {
            heading: 'Änderungen prüfen und die Seite neu öffnen',
            body: 'Erstellen Sie einen Pull Request und bitten Sie nach Möglichkeit Copilot um eine Prüfung. Gleichen Sie die Vorschläge mit den Abnahmekriterien ab. Fügen Sie in einer neuen Browsersitzung einen Eintrag hinzu, laden Sie die Seite neu, entfernen Sie den Eintrag und wechseln Sie das Konto. Simulieren Sie einen Speicherfehler und testen Sie den erneuten Versuch. Dokumentieren Sie bei einer Datenbankmigration vor der Veröffentlichung, wie sie sich rückgängig machen lässt.',
          },
        ],
      },
      ru: {
        title: 'Как сделать кнопку закладок с сохранением после перезагрузки',
        summary:
          'Спланируйте в Cursor небольшую функцию, сначала напишите тесты на сбои и проверьте изменения в GitHub ещё раз, чтобы не упустить редкие случаи.',
        steps: [
          {
            heading: 'Сначала опишите поведение',
            body: 'Создайте отдельную ветку. Попросите Cursor в режиме Plan проследить, как устроены вход, хранение данных и показ списка. Задайте понятные критерии. Алиса сохраняет инструмент, обновляет страницу и видит его в списке один раз. После удаления и нового обновления его нет. Борис входит на том же устройстве и видит только свой список.',
          },
          {
            heading: 'Покажите, чего пока не хватает',
            body: 'Напишите тест, который дважды сохраняет инструмент, заново запрашивает список и ожидает один элемент. Добавьте отдельный тест для второй учётной записи. До правок запустите оба теста и убедитесь, что они не проходят по ожидаемой причине. Используйте временные тестовые аккаунты и данные.',
          },
          {
            heading: 'Соберите минимальный рабочий сценарий',
            body: 'Поручите Cursor связать кнопку с постоянным хранилищем. Определяйте владельца по активному сеансу и обеспечьте уникальность каждой пары владельца и инструмента. Показывайте, что сохранение идёт. При сбое верните прежнее состояние и предложите повторить попытку. Снова запустите те же тесты.',
          },
          {
            heading: 'Проверьте изменения и снова откройте страницу',
            body: 'Откройте пул-реквест и при наличии доступа запросите проверку Copilot. Сопоставьте рекомендации с критериями приёмки. В новом сеансе браузера добавьте закладку, обновите страницу, удалите её и смените аккаунт. Воспроизведите сбой сохранения и проверьте повторную попытку. Если добавили миграцию базы данных, до выпуска опишите порядок отката.',
          },
        ],
      },
      es: {
        title: 'Favoritos que se conservan al recargar la página',
        summary:
          'Planifica una función en Cursor y prueba primero los fallos. Pide una revisión en GitHub para detectar casos que una demostración sencilla puede pasar por alto.',
        steps: [
          {
            heading: 'Define el comportamiento esperado',
            body: 'Crea una rama y pide a Cursor que examine en modo Plan el inicio de sesión, el almacenamiento y las vistas de listas. Describe el resultado deseado. Alicia guarda una herramienta y al recargar la ve una sola vez. La elimina y, al recargar, sigue fuera de la lista. Bruno entra en el mismo dispositivo y solo ve sus favoritos.',
          },
          {
            heading: 'Reproduce el fallo',
            body: 'Escribe una prueba que guarde dos veces la misma herramienta, vuelva a pedir la lista y espere un único elemento. Añade otra prueba para la segunda cuenta. Ejecuta ambas antes de hacer cambios y verifica que fallen por el motivo previsto. Usa cuentas y datos de prueba desechables.',
          },
          {
            heading: 'Implementa el recorrido mínimo completo',
            body: 'Pide a Cursor que conecte el botón al almacenamiento persistente. Identifica al propietario con la sesión iniciada y asegura que cada par de usuario y herramienta sea único. Muestra el guardado en curso. Si falla la solicitud, restaura el estado anterior y ofrece reintentar. Repite las pruebas.',
          },
          {
            heading: 'Revisa los cambios y vuelve a abrir la página',
            body: 'Abre una solicitud de cambios y pide a Copilot que la revise si está disponible. Contrasta sus sugerencias con los criterios de aceptación. En una sesión nueva, guarda, recarga, elimina y cambia de cuenta. Simula un error al guardar y prueba el reintento. Si hay una migración de datos, documenta cómo revertirla antes de publicar.',
          },
        ],
      },
      pt: {
        title: 'Favoritos que ficam salvos ao recarregar a página',
        summary:
          'Planeje uma função no Cursor e comece pelos testes de falha. Use a revisão no GitHub para encontrar casos que uma demonstração simples pode deixar passar.',
        steps: [
          {
            heading: 'Defina o comportamento esperado',
            body: 'Crie uma branch e peça ao Cursor, no modo Plan, que mapeie o login, o armazenamento e as telas de lista. Defina o que deve acontecer. Alice salva uma ferramenta, recarrega a página e a vê uma única vez. Ao remover e recarregar, ela continua fora da lista. Bruno entra no mesmo aparelho e vê apenas os próprios favoritos.',
          },
          {
            heading: 'Reproduza o problema',
            body: 'Escreva um teste que salve a mesma ferramenta duas vezes, consulte a lista de novo e espere um único item. Crie outro teste para a segunda conta. Rode os dois antes de mexer na função e confira se falham pelo motivo esperado. Use contas e dados de teste descartáveis.',
          },
          {
            heading: 'Implemente o fluxo mínimo completo',
            body: 'Peça ao Cursor que conecte o botão ao armazenamento persistente. Identifique o dono pela sessão autenticada e garanta que cada combinação de usuário e ferramenta seja única. Indique quando o salvamento estiver em andamento. Em caso de falha, restaure o estado anterior e ofereça uma nova tentativa. Repita os testes.',
          },
          {
            heading: 'Revise as mudanças e reabra a página',
            body: 'Abra um pull request e solicite uma revisão do Copilot se estiver disponível. Compare as sugestões com os critérios de aceitação. Em uma nova sessão do navegador, adicione, recarregue, remova e troque de conta. Simule um erro ao salvar e teste a nova tentativa. Se houver migração de banco de dados, documente como revertê-la antes de publicar.',
          },
        ],
      },
    },
  },
]
