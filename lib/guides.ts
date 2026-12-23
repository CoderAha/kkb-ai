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
        title: '把视频字幕做成三张能连起来读的图文卡片',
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
        title: '動画の字幕を、続けて読める3枚の投稿画像に',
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
        title: '访谈播客怎么降噪、剪稿，又保留自然的停顿',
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
        title: '対談ポッドキャストのノイズを抑え、自然な間を残して編集する',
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
        title: '手描きのラフを小さくても読める SVG アイコンにする',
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
        title: '気になる研究の結論を原論文までたどって確かめる',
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
        title: '再読み込みしても残るお気に入りボタンを作る',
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
    },
  },
]
