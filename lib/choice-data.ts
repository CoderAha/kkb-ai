import type { ChoiceGroup } from './choices'
export const choiceData: ChoiceGroup[] = [
  {
    slugs: ['chatgpt', 'claude', 'gemini'],
    copy: {
      en: {
        task: 'Product brief revision',
        decision:
          'Choose ChatGPT when conflicting briefs need a fresh audience angle before revision, especially if screenshots explain the disagreement. Choose Claude when preserving meaning across long versions matters more, and you want a working draft beside the discussion for editorial handoff.',
        trial:
          'Give ChatGPT and Claude the same two brief versions, with one promising immediate availability and the other describing a limited rollout. Request a conflict list tied to quoted passages, then revise the launch section. Check quote accuracy, unresolved assumptions, and whether a receiving editor can trace each change without rereading the conversation.',
        pitfall:
          'A polished revision can hide an unresolved product decision. Before switching, check whether contradictory availability claims remain visibly flagged rather than silently reconciled, and verify quoted evidence against both original briefs.',
        products: [
          {
            name: 'ChatGPT',
            fit: 'Audience-focused revision from mixed inputs',
            why: 'Pick ChatGPT when you need to turn rough notes, conflicting drafts and screenshots into alternative messaging angles before settling the brief. The trade-off is that editorial direction still needs a separate check against the original claims.',
            switch:
              'Move the conflicting availability passages and your chosen audience angle together, not just the polished draft. Claude fits a section-by-section meaning review with a working version beside the conversation. Gemini fits checking an attached rollout chart against the text. Verify that the receiving tool preserves unresolved questions and accurate quotations.',
          },
          {
            name: 'Claude',
            fit: 'Meaning comparison and section handoff',
            why: 'Choose Claude when the main job is comparing long versions, flagging shifts in meaning and revising approved sections incrementally. Artifacts keep the working draft beside the discussion, but quoted passages still require verification against the source documents.',
            switch:
              'Carry over the current working draft, both source versions and the unresolved meaning changes. ChatGPT fits exploring a different audience angle before another rewrite. Gemini fits investigating conflicts between report language and attached charts. Check that section decisions survive the move and that quotations still match the originals.',
          },
          {
            name: 'Gemini',
            fit: 'Chart-to-brief discrepancy review',
            why: 'Pick Gemini when conflicting brief versions depend on a chart and its accompanying report. Ask for discrepancies with page references before editing the narrative. This supports source checking, though small labels on dense charts can be misread.',
            switch:
              'Move the discrepancy table along with the chart, report and disputed brief passages. Claude fits turning verified findings into a section-by-section revision. ChatGPT fits reframing the corrected message for a particular audience. Recheck page references and small chart labels before treating the transferred findings as settled editorial guidance.',
          },
        ],
      },
      zh: {
        task: '产品简报修订交接',
        decision:
          '两版产品简报互相矛盾时，如果还要结合零散笔记或截图重写受众表达，选 ChatGPT，把讨论和修改放在同一对话里。如果主要任务是核对长文中的含义变化、逐节修订并交接工作稿，选 Claude，再用原文逐项核实改动依据。',
        trial:
          '给 ChatGPT 和 Claude 同样的两版简报，例如一版写“面向新用户”，另一版写“面向现有客户”。要求先列出冲突、对应原文和待确认问题，再只修改目标受众一节。逐项检查是否漏报矛盾、是否擅自选定版本，以及接手者能否分清原文、修改建议和未决事项。',
        pitfall:
          '文字改得通顺，不代表版本冲突已经解决。切换前，挑一处尚未确认的受众差异，检查交接稿是否保留两版原文和待确认标记，避免建议被当成定论。',
        products: [
          {
            name: 'ChatGPT',
            fit: '结合笔记和截图重写简报',
            why: '当版本冲突还夹杂着零散笔记或截图时，选 ChatGPT，把材料放进同一对话，先梳理不同表达，再按目标受众改写。相比侧重长文修订或图文核对的流程，这更适合边讨论边定稿，但仍需另行核实冲突依据。',
            switch:
              '从 ChatGPT 换出时，先移交两版原稿、已确认的受众选择和未决问题，不要只复制最终润色稿。Claude 适合接着核对长文含义变化并逐节修改，Gemini 适合检查附图与报告的矛盾。用同一处冲突试交接，确认修改理由没有丢失，图表引用也能回查。',
          },
          {
            name: 'Claude',
            fit: '长简报逐节比对与工作稿交接',
            why: '当两版简报篇幅较长，且需要先辨认含义变化再修改时，选 Claude，让它依据任务说明比较版本，再逐节处理。Artifacts 可将工作稿放在对话旁，便于继续修订，但这不能替代对引用原文和改动依据的核查。',
            switch:
              '替换 Claude 时，把 Artifacts 中的工作稿与原始两版简报一起移交，并保留尚未采纳的修改意见。ChatGPT 适合接手结合截图和笔记的受众改写，Gemini 适合核对简报所附图表与报告。先试迁移一个已修订段落，检查原文引述、修改边界和待确认事项是否完整。',
          },
          {
            name: 'Gemini',
            fit: '核对图表与简报叙述冲突',
            why: '如果两版简报的分歧涉及图表与报告中的数字，选 Gemini，同时提交图表和相关文件，要求列出不一致之处及页码。相比直接润色或逐节比较长文，这条流程更侧重图文依据核对，但密集图表中的小标签需要人工复查。',
            switch:
              '从 Gemini 换出时，把差异表、对应报告页码和图表原件一并移交，例如保留某个数字与叙述不符的记录。Claude 适合据此逐节修订长简报，ChatGPT 适合结合笔记改写面向受众的版本。交接前先核实小标签是否读对，再检查后续改稿有没有遗漏尚未解释的差异。',
          },
        ],
      },
      'zh-tw': {
        task: '產品簡報 衝突修訂 交接',
        decision:
          '兩版產品簡報互相矛盾時，若要從零散備註或截圖整理主張，再依讀者調整措辭，選 ChatGPT。若重點是逐段比對長文件、找出意思變動，並保留對話旁的工作稿供交接，選 Claude。兩者都要另查原文，不能只憑修訂稿判定衝突已解決。',
        trial:
          '把相同的產品簡報與兩版草稿交給 ChatGPT 和 Claude，例如一版寫「上市時提供匯出」，另一版寫「上市後評估匯出」。要求先列出矛盾、對應原句與待確認事項，再只修訂功能範圍段落。逐項檢查是否保留不確定性、能否回查出處，以及接手者是否看得懂尚未定案的內容。',
        pitfall:
          '語氣更順不代表衝突已釐清，修訂可能把待確認承諾寫成既定功能。換工具前，逐句核對時程與功能範圍，並把原句、修改理由及待確認事項一起交接。',
        products: [
          {
            name: 'ChatGPT',
            fit: '從備註與截圖整理受眾版簡報',
            why: '當衝突散落在備註、圖片與草稿裡，選 ChatGPT 把材料放進同一段對話，先整理不同說法，再針對讀者改寫。比起專注長文件比對或圖表核查，這更適合探索表達方向，但仍需自行核對修訂依據。',
            switch:
              '若要替換 ChatGPT，先帶走兩版原稿、選定的表達方向與未決問題。例如交給 Claude 比較功能承諾是否改變，再逐段修訂。若爭議來自圖表與報告，則讓 Gemini 列出差異及頁碼。交接時要確認已核准措辭與待確認內容沒有混在一起。',
          },
          {
            name: 'Claude',
            fit: '逐段比對長稿並整理修訂交接',
            why: '當任務是追查兩版長稿的意思如何變動，選 Claude 先標出語意差異，再逐節修改，透過 Artifacts 在對話旁維持工作版本。相較於探索宣傳角度或核查圖表，這更貼近文件交接，但引用內容仍須對照原稿。',
            switch:
              '若要替換 Claude，先移交工作稿、兩版原文與尚未處理的語意差異。例如讓 ChatGPT 把已確認的功能段落改寫給業務讀者，或讓 Gemini 核對附圖是否支持該段說法。切換前逐段檢查引用與修改理由，別只搬走最後一份順稿。',
          },
          {
            name: 'Gemini',
            fit: '核對圖表與簡報敘述的衝突',
            why: '當兩版簡報的分歧涉及圖表數字與文字解讀，選 Gemini 一起查看圖表及報告，要求列出不一致處與頁碼。比起先潤飾文案或逐節改稿，這更適合釐清資料依據，但密集圖表的小標籤仍要人工核讀。',
            switch:
              '若要替換 Gemini，先移交原圖、報告及已核實的差異表。例如把確認過的數字交給 ChatGPT 改寫產品說明，或交給 Claude 比對兩版長稿並分段修訂。切換前核對頁碼、單位與圖例，避免把讀錯的小標籤當成後續編輯依據。',
          },
        ],
      },
      ko: {
        task: '제품 기획서 충돌 조정',
        decision:
          '메모와 화면 캡처를 함께 보며 충돌하는 제품 기획서를 대상 독자에 맞게 다시 쓰려면 ChatGPT를, 긴 문서에서 의미가 바뀐 부분을 먼저 가리고 작업본을 대화 옆에 두고 절별로 합의하려면 Claude를 고르세요. 선택의 기준은 초안 작성 속도보다 수정 근거를 얼마나 쉽게 되짚고 다음 편집자에게 넘길 수 있느냐입니다.',
        trial:
          'ChatGPT와 Claude에 같은 요청서와 상충하는 기획서 두 판본을 넣으세요. 예시로 한쪽은 출시 대상을 개인 고객으로, 다른 쪽은 기업 고객으로 적습니다. 충돌 구절과 원문 위치, 제안 문구, 판단 보류 항목을 같은 표로 요청하세요. 원문 위치가 실제 구절과 맞는지 대조한 뒤 같은 절을 수정하고, 다음 편집자가 채택 이유와 미해결 쟁점을 설명할 수 있는지 확인하세요.',
        pitfall:
          '매끈하게 합쳐진 문장이 실제로는 서로 다른 고객 범위나 출시 조건을 섞을 수 있습니다. 도구를 바꾸기 전에 충돌 구절과 채택 근거를 원문에 대조하고, 인계할 작업본에도 미확정 사항이 남아 있는지 확인하세요.',
        products: [
          {
            name: 'ChatGPT',
            fit: '메모와 캡처를 반영한 독자별 개정',
            why: '문서 충돌을 정리하면서 메모나 화면 캡처까지 반영해 대상 독자에 맞는 문장으로 다듬으려면 선택하세요. 같은 대화에서 방향을 고르고 수정하기에 맞지만, 편집 인계에 필요한 원문 위치와 채택 이유는 별도 표로 요청하고 직접 확인해야 합니다.',
            switch:
              'ChatGPT에서 옮긴다면 확정한 고객 정의 문단과 미해결 충돌 목록을 함께 가져가세요. Claude에는 두 판본을 주고 의미 변화부터 짚게 한 뒤 절별로 수정하는 흐름이 맞습니다. Gemini는 도표와 본문 수치가 어긋나는 부분을 살피는 데 맞습니다. 어느 쪽이든 기존 대화에서 결정한 표현과 보류 이유가 새 작업본에 빠지지 않았는지 확인하세요.',
          },
          {
            name: 'Claude',
            fit: '긴 판본의 의미 변화 검토와 절별 인계',
            why: '긴 기획서의 두 판본에서 의미가 달라진 대목을 먼저 검토하고 절별로 합의하려면 선택하세요. Artifacts로 대화 옆에 작업본을 두는 방식이 맞습니다. 다만 작업본이 정돈돼 있어도 인용 구절이 원문과 같은지는 게시 전에 따로 대조해야 합니다.',
            switch:
              'Claude를 대체한다면 작업본만 넘기지 말고 수정 전후 문단과 채택 근거도 함께 옮기세요. ChatGPT는 해당 내용을 메모나 화면 캡처와 묶어 다른 독자층에 맞게 다시 쓰는 데 맞습니다. Gemini는 보고서와 도표의 불일치를 검토할 때 맞습니다. 옮긴 뒤에는 인용문이 그대로 유지됐는지, 원문 위치와 미해결 질문을 다시 찾을 수 있는지 확인하세요.',
          },
          {
            name: 'Gemini',
            fit: '도표와 설명 사이의 충돌 근거 확인',
            why: '두 기획서의 차이가 도표 수치와 본문 설명의 불일치에 걸려 있다면 선택하세요. 차트와 보고서를 함께 주고 페이지 근거를 담은 비교표를 요청하는 흐름이 맞습니다. 다만 빽빽한 도표의 작은 표기는 잘못 읽힐 수 있어 직접 확인해야 합니다.',
            switch:
              'Gemini에서 옮길 때는 불일치 비교표와 해당 도표가 있는 원문 페이지를 함께 전달하세요. ChatGPT는 확인된 내용을 바탕으로 독자별 설명을 다듬는 데, Claude는 긴 판본 사이의 의미 변화를 검토하고 절별 작업본을 만드는 데 맞습니다. 이동 전에는 작은 범례와 단위를 직접 읽어 비교표를 바로잡고, 새 도구에서도 페이지 근거가 실제 주장과 연결되는지 확인하세요.',
          },
        ],
      },
      ja: {
        task: '製品概要の改稿と編集引き継ぎ',
        decision:
          'メモや画面画像も参照しながら製品概要の方向性を整理し、読者に合わせて書き直すならChatGPTを選びます。長い二つの版を照合し、意味が変わった箇所を確認してから節ごとに改稿するならClaudeが向いています。今回は文章の自然さだけでなく、変更理由を原文までたどれるか、次の担当者が作業を再開できるかで選び分けましょう。',
        trial:
          'ChatGPTとClaudeに同じ依頼文と、対象顧客や提供範囲が食い違う製品概要の二つの版を渡します。どちらにも相違箇所、各版の該当文、採用案、判断保留事項をまとめてもらい、同じ節を改稿させます。引用が原文と一致するか、保留事項を勝手に確定していないか、改稿案と変更理由を次の編集者が対応づけられるかを比べてください。',
        pitfall:
          '整った統合稿ほど、未解決の矛盾が合意済みの仕様に見えることがあります。乗り換え前に、判断保留の一文を含めて試し、出典と保留理由が改稿後にも残るか確認してください。',
        products: [
          {
            name: 'ChatGPT',
            fit: 'メモや画像を交えた読者別の改稿',
            why: '二つの版に加えて担当者のメモや画面画像を参照し、誰向けに何を伝えるかから整理したい場合に選びます。方向性の案を比較して本文を磨く進め方に合いますが、社内仕様の食い違いは外部情報で決着させず、採用理由を原文に照らして確認する必要があります。',
            switch:
              'ChatGPTから移るなら、二つの原稿と採用済みの変更理由、未決事項を一緒に渡してください。例えば対象顧客を書き換えた節をClaudeで照合し、意味の変化を確認します。図表と本文の整合性を調べる部分はGeminiで試せます。どちらでも、会話中だけにあった判断が引き継ぎ資料から抜けていないか確認しましょう。',
          },
          {
            name: 'Claude',
            fit: '長文の版比較と節単位の改稿',
            why: '依頼内容と二つの長い原稿を渡し、意味が変わった箇所を洗い出してから節ごとに直す場合に選びます。Artifactsで作業中の版を会話の横に置けますが、それだけで変更の根拠が保証されるわけではありません。公開前には引用と原文を突き合わせてください。',
            switch:
              'Claudeから移る際は、Artifactsの作業稿だけでなく、比較元の二つの版と節ごとの判断理由も引き継ぎます。例えば導入文を別の読者向けに直す作業はChatGPTで、添付図表と説明文の不一致確認はGeminiで試してください。引用の対応関係と、採用していない案が混入していないかを移行先で確認します。',
          },
          {
            name: 'Gemini',
            fit: '図表と本文の矛盾を確かめる改稿',
            why: '二つの版の争点が、図表の数値と説明文のどちらを採用するかにある場合に選びます。図表と対応する資料を添付し、不一致をページ参照付きの表にすると確認箇所を絞れます。ただし密集した図の小さなラベルは読み違いがあり得るため、原図での照合が必要です。',
            switch:
              'Geminiから移るなら、不一致の一覧に加えて元の図表と参照ページを渡してください。例えば提供範囲の説明を修正する際、長い二つの版の意味を比べる工程はClaude、確認済みの内容を読者向けに整える工程はChatGPTで試せます。図のラベルや単位が正しく引き継がれ、未確認の数値が確定扱いされていないか確かめましょう。',
          },
        ],
      },
      fr: {
        task: 'Révision de brief produit',
        decision:
          'Choisissez ChatGPT si les contradictions du brief exigent de reformuler plusieurs pistes avec vos notes et captures à portée de main. Préférez Claude si votre priorité est de comparer deux versions longues, préserver leur sens et transmettre un brouillon structuré.',
        trial:
          'Confiez à ChatGPT et à Claude les deux mêmes versions, dont une annonce illustrative indique juin et l’autre septembre. Demandez un relevé des contradictions, les passages justificatifs et une proposition de révision. Vérifiez les citations dans les originaux, puis demandez une modification ciblée et contrôlez les changements ailleurs.',
        pitfall:
          'Un brouillon cohérent peut masquer un désaccord non résolu. Avant de changer d’outil, vérifiez que chaque arbitrage conserve son passage source et distingue une décision validée d’une simple proposition.',
        products: [
          {
            name: 'ChatGPT',
            fit: 'Réécriture à partir de notes et captures',
            why: 'Privilégiez ChatGPT lorsque résoudre les divergences demande surtout de reformuler le positionnement pour un public précis. Réunissez versions, notes et images dans la conversation, puis affinez une piste retenue. Vérifiez séparément les passages qui justifient les arbitrages.',
            switch:
              'Pour remplacer ChatGPT, transférez par exemple les deux briefs et vos arbitrages validés. Claude convient à la comparaison du sens et à la révision section par section. Gemini convient au contrôle des graphiques associés. Vérifiez que la nouvelle rédaction conserve les décisions et leurs sources.',
          },
          {
            name: 'Claude',
            fit: 'Comparaison documentaire et brouillon de travail',
            why: 'Choisissez Claude lorsque le travail porte sur les écarts de sens entre documents longs. Faites relever les changements, puis révisez une section à la fois avec Artifacts comme version de travail. Contrôlez les citations avant de transmettre le texte.',
            switch:
              'Si vous quittez Claude, emportez par exemple la section approuvée et les extraits expliquant les désaccords restants. ChatGPT sert à explorer une reformulation pour un autre public. Gemini aide à confronter le texte aux visuels. Vérifiez que le transfert distingue clairement texte approuvé et variantes encore ouvertes.',
          },
          {
            name: 'Gemini',
            fit: 'Contrôle des écarts entre chiffres et récit',
            why: 'Retenez Gemini si les versions divergent aussi sur des données représentées dans un graphique. Joignez le visuel et le rapport, puis demandez un tableau des incohérences avec références de pages. Relisez les petites étiquettes avant de modifier le brief.',
            switch:
              'Pour remplacer Gemini, déplacez par exemple le tableau des écarts avec le rapport et le graphique correspondants. Claude convient ensuite à la comparaison des formulations et au brouillon structuré. ChatGPT convient aux variantes destinées à différents publics. Vérifiez les références de pages et les valeurs reprises pendant cette transmission.',
          },
        ],
      },
      de: {
        task: 'Widersprüchliche Produktbriefings überarbeiten',
        decision:
          'Wähle ChatGPT, wenn du aus widersprüchlichen Notizen und Screenshots zunächst eine gemeinsame Fassung entwickeln und auf die Zielgruppe zuschneiden möchtest. Wähle Claude, wenn lange Dokumente vorliegen und Bedeutungsänderungen sowie die abschnittsweise Übergabe der Überarbeitung im Vordergrund stehen.',
        trial:
          'Gib ChatGPT und Claude dasselbe Briefing mit zwei Fassungen, in denen sich Zielgruppe und Produkteinführung widersprechen. Lass beide die Konflikte mit Originalzitaten auflisten und anschließend denselben Abschnitt überarbeiten. Prüfe, ob jedes Zitat auffindbar bleibt, offene Entscheidungen sichtbar sind und eine andere Person die Änderungen ohne zusätzliche Erklärung übernehmen kann.',
        pitfall:
          'Eine sprachlich überzeugende Zusammenführung kann einen ungelösten Widerspruch verdecken. Prüfe vor dem Wechsel anhand beider Originalfassungen, ob strittige Aussagen als offen gekennzeichnet bleiben und Zitate tatsächlich aus der angegebenen Fassung stammen.',
        products: [
          {
            name: 'ChatGPT',
            fit: 'Gemeinsame Fassung aus Notizen und Screenshots',
            why: 'Nimm ChatGPT, wenn das Briefing noch aus verstreuten Notizen, Dateien und Screenshots besteht. Entwickle daraus alternative Formulierungen und verfeinere die gewählte Richtung für deine Zielgruppe. Die Herkunft einzelner Aussagen solltest du dabei ausdrücklich mitführen und kontrollieren.',
            switch:
              'Übertrage beim Ablösen von ChatGPT beispielsweise die ausgewählte Einleitung samt beiden Ausgangsfassungen und offenen Entscheidungen. Claude passt zur abschnittsweisen Überarbeitung mit Prüfung von Bedeutungsänderungen. Gemini eignet sich für den Abgleich enthaltener Grafiken mit dem Bericht. Kontrolliere jeweils, ob die neue Fassung dieselben Quellen und ungelösten Konflikte berücksichtigt.',
          },
          {
            name: 'Claude',
            fit: 'Lange Fassungen mit nachvollziehbaren Bedeutungsänderungen',
            why: 'Wähle Claude für zwei längere Entwürfe, deren Unterschiede zuerst inhaltlich geklärt werden müssen. Lass Bedeutungsänderungen markieren und bearbeite danach einzelne Abschnitte. Artifacts halten eine Arbeitsfassung neben dem Gespräch, ersetzen aber nicht die Kontrolle zitierter Originalstellen.',
            switch:
              'Nimm beim Wechsel von Claude etwa den zuletzt bearbeiteten Abschnitt, die zugehörigen Originalzitate und noch nicht freigegebene Änderungen mit. ChatGPT passt, wenn daraus zielgruppengerechte Varianten entstehen sollen. Gemini hilft beim Abgleich mit Diagrammen und Begleitdateien. Prüfe, ob Kommentare und offene Entscheidungen in der übergebenen Arbeitsfassung weiterhin verständlich sind.',
          },
          {
            name: 'Gemini',
            fit: 'Widersprüche zwischen Briefing, Bericht und Grafik',
            why: 'Greife zu Gemini, wenn widersprüchliche Aussagen auf Zahlen oder Grafiken im Begleitmaterial zurückgehen. Vergleiche Diagramm und Bericht und fordere eine Tabelle mit Seitenverweisen an. Für die redaktionelle Übergabe musst du daraus noch klare Änderungsaufträge ableiten und kleine Beschriftungen nachprüfen.',
            switch:
              'Übernimm beim Ersetzen von Gemini beispielsweise die geprüfte Abweichungstabelle zusammen mit Bericht und Diagramm. Claude passt zur anschließenden Überarbeitung langer Textabschnitte und zum Vergleich ihrer Bedeutung. ChatGPT eignet sich für alternative Formulierungen aus diesen Befunden. Prüfe vor der Übergabe alle Seitenverweise und Zahlen erneut direkt im Ausgangsmaterial.',
          },
        ],
      },
      ru: {
        task: 'Согласование версий продуктового брифа',
        decision:
          'Выбирайте ChatGPT, если расхождения в брифе нужно превратить в понятную редакцию для конкретной аудитории, обсуждая правки вместе с файлами и скриншотами. Выбирайте Claude, если важнее сопоставить длинные версии, выявить изменения смысла и передать редактору рабочий текст, который остается рядом с обсуждением.',
        trial:
          'Загрузите в ChatGPT и Claude одинаковый исходный бриф и две конфликтующие редакции, например с разными сроками запуска и описаниями аудитории. Попросите перечислить противоречия, привести исходные формулировки и подготовить согласованный раздел, оставив нерешенные вопросы открытыми. Проверьте точность цитат, сохранение оговорок и понятность передачи текста редактору без истории переписки.',
        pitfall:
          'Согласованный текст может скрыть нерешенное противоречие, если помощник самостоятельно выбрал одну версию. Перед переходом попросите явно отделить утвержденные изменения от предположений и сверьте спорные места с обоими оригиналами.',
        products: [
          {
            name: 'ChatGPT',
            fit: 'Переработка брифа под аудиторию',
            why: 'Выбирайте ChatGPT, когда после сравнения версий нужно обсудить несколько способов подачи и довести выбранный до текста для конкретной аудитории. Начните с файлов или скриншота и уточняйте формулировки в чате, отдельно сверяя спорные утверждения с исходниками.',
            switch:
              'При замене ChatGPT перенесите исходный бриф, обе редакции и список уже согласованных решений, а не только последний ответ. Claude подойдет для последовательной правки разделов с рабочей версией рядом с обсуждением. Gemini пригодится для сверки графика с отчетом. Проверьте, что новый помощник сохраняет оговорки и не принимает редакторские предположения за утвержденные факты.',
          },
          {
            name: 'Claude',
            fit: 'Сопоставление длинных редакций',
            why: 'Выбирайте Claude, если основная работа состоит в поиске смысловых изменений между длинными версиями и поэтапном согласовании разделов. Используйте Artifacts для рабочей редакции рядом с разговором, но перед передачей материала проверяйте каждую цитату по оригиналу.',
            switch:
              'Уходя с Claude, сохраните рабочую редакцию из Artifacts вместе с перечнем открытых разногласий, например спорным обещанием о сроке запуска. В ChatGPT перенесите дальнейшую адаптацию текста под аудиторию, в Gemini отправьте связанные диаграммы и отчет. Проверьте, что редактор понимает происхождение каждой спорной формулировки без прежнего обсуждения.',
          },
          {
            name: 'Gemini',
            fit: 'Сверка брифа с графиками',
            why: 'Выбирайте Gemini, когда конфликт версий связан с тем, как текст трактует графики или данные приложенного отчета. Попросите таблицу расхождений со ссылками на страницы. Такой маршрут помогает организовать проверку, но мелкие подписи на насыщенных графиках нужно сверять вручную.',
            switch:
              'При замене Gemini перенесите отчет, графики и таблицу найденных расхождений с указанием страниц, например место, где подпись графика противоречит выводу брифа. Claude используйте для сравнения смысловых изменений и правки разделов, ChatGPT для обсуждения подачи. Сначала проверьте, что замечания опираются на правильно прочитанные подписи и действительно относятся к нужной версии документа.',
          },
        ],
      },
      es: {
        task: 'Revisión de versiones contradictorias',
        decision:
          'Elige ChatGPT si necesitas resolver contradicciones del documento de producto explorando enfoques y afinando el mensaje en conversación. Escoge Claude si tu prioridad es comparar dos versiones extensas, detectar cambios de significado y mantener un borrador de trabajo junto al intercambio para preparar la entrega.',
        trial:
          'Entrega a ChatGPT y Claude las mismas dos versiones y una instrucción idéntica para localizar contradicciones sin resolverlas todavía. Pide los pasajes originales, su ubicación y una propuesta de redacción por conflicto. Comprueba las citas, revisa si cambian compromisos del producto y solicita después una sección corregida para entregar al editor.',
        pitfall:
          'Una propuesta conciliadora puede ocultar una decisión pendiente entre versiones. Antes de cambiar de herramienta, comprueba que el borrador distingue los acuerdos confirmados de las discrepancias que todavía requieren aprobación.',
        products: [
          {
            name: 'ChatGPT',
            fit: 'Resolver el enfoque antes de cerrar el texto',
            why: 'Elígelo cuando las contradicciones obliguen a replantear el mensaje para una audiencia concreta. Trabaja con ambos archivos, pide alternativas y refina la elegida en conversación. Frente a comparar revisiones como objetivo principal, aquí deberás pedir explícitamente el vínculo entre cada cambio y su origen.',
            switch:
              'Si dejas ChatGPT, lleva los archivos originales y las decisiones aprobadas, no solo la última respuesta. Claude encaja para contrastar cambios de significado y continuar por secciones. Gemini resulta pertinente si también hay gráficos que contrastar con el texto. Comprueba que el nuevo borrador conserva las decisiones y permite localizar los pasajes originales.',
          },
          {
            name: 'Claude',
            fit: 'Comparar revisiones y mantener un borrador visible',
            why: 'Priorízalo si necesitas detectar dónde divergen dos documentos largos y corregirlos por secciones. Usa Artifacts para mantener la versión de trabajo junto a la conversación. La ventaja para preparar la entrega no sustituye la comprobación de cada cita contra los originales.',
            switch:
              'Al sustituir Claude, traslada el borrador de Artifacts junto con los documentos fuente y una lista de conflictos pendientes. ChatGPT sirve para probar otro enfoque dirigido a la audiencia. Gemini encaja al revisar discrepancias entre gráficos e informe. Verifica que ninguna corrección aprobada desaparezca y que las citas sigan correspondiendo al original.',
          },
          {
            name: 'Gemini',
            fit: 'Contrastar gráficos con afirmaciones del documento',
            why: 'Escógelo cuando las versiones discrepen también sobre lo que muestra un gráfico adjunto. Pide una tabla de diferencias entre imagen e informe con referencias de página. Su aportación aquí es el contraste entre materiales, pero las etiquetas pequeñas requieren revisión directa.',
            switch:
              'Si reemplazas Gemini, conserva el gráfico, el informe y la tabla de discrepancias con sus referencias. Claude encaja para convertir los conflictos confirmados en revisiones por sección. ChatGPT ayuda a reformular el mensaje para distintos lectores. Antes de entregar, revisa las etiquetas del gráfico y confirma que las nuevas frases reflejan los datos originales.',
          },
        ],
      },
      pt: {
        task: 'Revisão de briefing conflitante',
        decision:
          'Escolha ChatGPT quando o briefing ainda exigir explorar caminhos e ajustar a mensagem ao público na conversa. Prefira Claude quando a prioridade for comparar versões extensas, identificar mudanças de sentido e manter um rascunho de trabalho ao lado da discussão.',
        trial:
          'Envie a ambos o mesmo briefing e duas versões conflitantes, uma com lançamento em maio e outra em junho. Peça que apontem os trechos divergentes, separem decisões pendentes e revisem apenas a seção de cronograma. Confira a origem de cada alteração e se a entrega preserva os conflitos ainda não resolvidos.',
        pitfall:
          'Uma revisão fluente pode esconder uma decisão que ninguém aprovou. Antes de trocar de ferramenta, confira se datas e promessas conflitantes continuam sinalizadas e se cada citação corresponde ao arquivo original.',
        products: [
          {
            name: 'ChatGPT',
            fit: 'Exploração da mensagem com revisão por público',
            why: 'Prefira ChatGPT quando resolver o conflito também exigir experimentar abordagens para o lançamento. Junte notas, versões e uma captura de tela na conversa, escolha uma direção e refine o texto. A rastreabilidade precisa ser conferida nos materiais de origem.',
            switch:
              'Ao sair do ChatGPT, leve as versões originais e a justificativa da abordagem escolhida, não apenas o texto final. Use Claude para comparar mudanças de sentido e revisar seções. Se houver gráfico no briefing, experimente Gemini para confrontá-lo com o relatório. Confira se as decisões aprovadas sobreviveram à transferência.',
          },
          {
            name: 'Claude',
            fit: 'Comparação documental e revisão por seção',
            why: 'Escolha Claude quando o trabalho central for reconciliar documentos longos sem perder mudanças de significado. Peça a comparação antes de editar e trabalhe por seção, mantendo a versão em Artifacts ao lado da conversa. As citações ainda exigem conferência no original.',
            switch:
              'Se substituir Claude, transfira o briefing, os rascunhos e uma seção com alterações já aprovadas. ChatGPT cabe na exploração de mensagens para públicos diferentes, enquanto Gemini ajuda quando o conflito envolve gráficos e relatório. Verifique se a nova entrega distingue texto aprovado de sugestões e mantém trechos verificáveis nos originais.',
          },
          {
            name: 'Gemini',
            fit: 'Conferência entre narrativa e dados visuais',
            why: 'Recorra ao Gemini quando as versões discordarem porque o texto interpreta um gráfico de formas diferentes. Anexe gráfico e relatório e solicite uma tabela de divergências com páginas. Isso direciona a conferência, mas rótulos pequenos precisam ser checados no material original.',
            switch:
              'Para substituir Gemini, leve o gráfico, o relatório e a tabela de divergências com referências de página. Claude se encaixa na comparação das versões textuais e na revisão por seção. ChatGPT serve para reformular a mensagem escolhida. Teste se números e ressalvas permanecem corretos, especialmente onde havia rótulos difíceis de ler.',
          },
        ],
      },
    },
  },
  {
    slugs: ['cursor', 'github-copilot', 'cline'],
    copy: {
      en: {
        task: 'Repository signature change',
        decision:
          'Choose Cursor when changing a function signature requires tracing callers and coordinating edits across files. Choose GitHub Copilot when you prefer implementing through editor suggestions and reviewing the resulting pull request on GitHub. In either workflow, inspect behavior beyond a passing build.',
        trial:
          'In separate branches, ask Cursor and GitHub Copilot to change the same function from positional arguments to an options object while preserving defaults. Compare declarations, callers, wrappers and tests in each diff. Run the same test commands, then check that omitted optional arguments still produce the expected behavior.',
        pitfall:
          'A signature change can compile while altering defaults at callers that omit arguments. Before switching tools, save the baseline diff and verify that the same behavioral assertions run on both branches.',
        products: [
          {
            name: 'Cursor',
            fit: 'Tracing callers before coordinated edits',
            why: 'Pick Cursor when you need to follow a user action from its interface entry point to the function being changed, then review coordinated edits across files. This favors repository navigation over suggestion-led implementation, but still requires behavioral tests.',
            switch:
              'When replacing Cursor, carry over the target signature and a list of callers already checked. GitHub Copilot fits continuing the implementation through editor suggestions and reviewing its pull request. Cline fits progressing through proposed edits and commands. Check that either replacement covers the same callers and preserves default behavior.',
          },
          {
            name: 'GitHub Copilot',
            fit: 'Editor implementation with pull request review',
            why: 'Choose GitHub Copilot when nearby code gives useful implementation context and your review happens through a GitHub pull request. Apply suggestions to the signature change, then request a review for overlooked cases. Verify proposed fixes against behavior and repository conventions.',
            switch:
              'If replacing GitHub Copilot, move the pull request diff and unresolved review comments into the next task. Cursor fits tracing a missed caller through the repository. Cline fits inspecting proposed edits and commands as work proceeds. Check that the replacement addresses each review comment and runs the same tests.',
          },
          {
            name: 'Cline',
            fit: 'Agent edits with command oversight',
            why: 'Pick Cline when you want an open-source agent in your editor or terminal and need to choose a local model or connected provider. Give it the signature change and inspect edits and commands as it proceeds, while checking costs and approvals.',
            switch:
              'Before replacing Cline, save its current diff and the test commands already run. Cursor fits continuing a coordinated change that needs caller tracing. GitHub Copilot fits finishing through editor suggestions and pull request review. Check for unfinished edits, rerun the same tests and review approval settings before returning to Cline.',
          },
        ],
      },
      zh: {
        task: '仓库函数签名迁移',
        decision:
          '修改函数签名时，若要先追清界面操作到数据来源的调用链，再协调修改多个文件，选 Cursor。若主要想在编辑器里逐处修改，并在 GitHub 拉取请求中复核遗漏，选 GitHub Copilot。两者都要检查差异，并运行同一组行为测试。',
        trial:
          '在同一提交上分别建立试用分支，给 Cursor 和 GitHub Copilot 相同要求，例如把 fetchUser(id) 改为 fetchUser({ id })，并更新调用处。逐项核对函数定义、参数传递、测试替身和遗漏调用，再运行完全相同的测试，比较差异中是否混入无关修改。',
        pitfall:
          '构建通过不代表调用行为保持不变，尤其要留意测试替身仍接受旧参数的情况。切换前先确认同一组测试能检查实际传入的参数，而不只是返回结果。',
        products: [
          {
            name: 'Cursor',
            fit: '沿调用链协调跨文件签名修改',
            why: '当函数调用分散在界面、业务逻辑和数据访问文件中时，优先用 Cursor 追踪调用链，再审阅跨文件修改。相比逐处接受建议，这种流程更适合集中核对关联改动，但仍需自己确认行为没有偏移。',
            switch:
              '替换 Cursor 前，先把签名变更说明和行为测试整理进仓库，例如明确 fetchUser 的新参数形式。GitHub Copilot 适合接着逐处实现并复核拉取请求，Cline 适合执行范围明确的代理任务。迁移时检查调用链是否覆盖完整，并确认 Cline 的模型成本与命令审批设置。',
          },
          {
            name: 'GitHub Copilot',
            fit: '编辑器内修改并在拉取请求复核',
            why: '如果你习惯逐处查看周边代码、接受实现建议，再通过拉取请求审查遗漏，选 GitHub Copilot。它适合把签名迁移纳入现有审阅流程；相比先让代理协调修改，你需要更主动地划定改动范围，并用测试验证建议。',
            switch:
              '离开 GitHub Copilot 时，把拉取请求中的待办整理成明确任务，例如补改仍传入旧参数的测试替身。Cursor 适合重新追踪关联文件并协调修改，Cline 适合按具体要求推进编辑和命令。先检查仓库约定能否随任务交接，并保留原来的测试作为对照。',
          },
          {
            name: 'Cline',
            fit: '逐步审批签名迁移的编辑与命令',
            why: '想在编辑器或终端中交给开源代理处理明确变更，并边做边检查文件编辑和命令时，选 Cline。它也适合需要自行选择本地模型或服务商的流程，代价是开始前要核对模型成本和审批设置。',
            switch:
              '替换 Cline 时，先保留已确认的文件差异、任务边界和测试命令，例如记录哪些调用处尚未更新。Cursor 适合接手跨文件调用追踪，GitHub Copilot 适合逐处补改并审阅拉取请求。换工具后重新核对未批准的修改，确认测试范围一致，不要把执行记录当作验证结果。',
          },
        ],
      },
      'zh-tw': {
        task: '既有專案函式簽章修改',
        decision:
          '若要先追查函式從介面到資料來源的呼叫路徑，再集中檢視跨檔修改，選 Cursor。若你已掌握受影響的位置，想在編輯器逐處調整，再到 GitHub 檢查拉取請求中的遺漏案例，選 GitHub Copilot。兩者都應以相同測試與差異檢查收尾，而非只確認建置成功。',
        trial:
          '在相同起點的分支，分別讓 Cursor 與 GitHub Copilot 協助將範例函式 getUser(id) 改成 getUser({ id })，保持原有行為。Cursor 先追查呼叫路徑，Copilot 則依周邊程式碼協助修改。接著搜尋舊呼叫形式，逐檔檢查差異，並執行同一組既有測試，確認參數傳遞、錯誤處理與回傳結果沒有意外改變。',
        pitfall:
          '測試通過仍可能漏掉測試替身或間接呼叫中的舊參數格式。換工具前，先用同一份受影響位置清單核對修改範圍，確認差異沒有夾帶無關重構，也別把搜尋不到舊寫法當成行為正確的證明。',
        products: [
          {
            name: 'Cursor',
            fit: '先追查呼叫鏈再跨檔修改',
            why: '當你還不清楚簽章變更會波及哪些檔案，選 Cursor 先追查使用者操作到資料來源的路徑，再檢視協調後的修改。相較於逐處接受建議，這更貼近需要先釐清影響範圍的工作，但仍須逐檔核對差異，不能以建置通過取代行為驗證。',
            switch:
              '若要離開 Cursor，先保留呼叫路徑筆記與尚未提交的差異。例如把參數改成物件的修改交給 GitHub Copilot 接續，適合已知位置的實作與拉取請求審查。Cline 則適合承接範圍明確、需要逐步查看編輯與命令的任務。切換前確認變更完整保留，並核對 Cline 的模型費用與核准設定，再跑原本那組測試。',
          },
          {
            name: 'GitHub Copilot',
            fit: '已知呼叫位置的修改與審查',
            why: '若你已列出函式與呼叫端，想依周邊程式碼逐處調整，再請工具檢查拉取請求的遺漏案例，選 GitHub Copilot。這種流程把實作與 GitHub 上的審查串起來，但影響範圍仍需自行確認，也要用符合專案慣例的測試驗證建議修正。',
            switch:
              '若逐處修改開始難以掌握相依關係，可把尚未完成的呼叫端清單交給 Cursor，先追查路徑再整理跨檔變更。若想逐步監看代理提出的編輯與命令，則可交給 Cline。搬移前保留拉取請求中尚未處理的審查意見，確認新工具沒有漏改測試替身，並檢查 Cline 的核准設定與模型費用。',
          },
          {
            name: 'Cline',
            fit: '逐步核對編輯與命令的代理任務',
            why: '若你想在編輯器或終端機交付明確的簽章修改任務，並隨進度檢查檔案編輯與命令，選 Cline。它也適合需要自行選擇本機模型或連接供應商的流程；相對地，開始前要先確認模型費用與核准設定，避免長任務進行到一半才調整。',
            switch:
              '若要從 Cline 換出，先記下已修改的檔案、執行過的命令與測試結果。例如還有間接呼叫未釐清時，可讓 Cursor 追查介面到資料來源的路徑；若修改已完成，GitHub Copilot 適合接手拉取請求審查。接手前核對工作目錄差異，確認哪些命令確實執行過，並重跑同一組測試。',
          },
        ],
      },
      ko: {
        task: '저장소 함수 시그니처 변경',
        decision:
          '함수 선언부터 호출부까지 여러 파일을 함께 바꾸고 변경안을 한꺼번에 살펴보려면 Cursor를 고르세요. 기존 편집기에서 주변 코드를 참고하며 수정하고 GitHub의 풀 리퀘스트 검토까지 이어가려면 GitHub Copilot이 맞습니다. 이번 선택에서는 제안량보다 호출 관계를 확인하고 같은 테스트로 동작을 검증하는 흐름을 우선하세요.',
        trial:
          'Cursor와 GitHub Copilot에 똑같이 사용자 조회 함수의 인자를 사용자 ID에서 조회 옵션 객체로 바꾸도록 요청하세요. 같은 저장소 상태에서 시작하고 함수 선언, 호출부, 관련 테스트의 변경을 비교하세요. 두 도구의 결과에 동일한 테스트를 실행한 뒤 누락된 호출, 기본값 처리, 반환 동작을 확인하세요. 마지막으로 diff에서 요청과 무관한 수정이 섞였는지도 직접 살펴보세요.',
        pitfall:
          '빌드가 통과해도 인자 기본값이 달라지면 기존 호출의 동작이 바뀔 수 있습니다. 도구를 바꾸기 전에 인자를 생략한 호출과 명시한 호출의 기대 결과를 테스트로 남기고, 같은 조건에서 수정 전후 결과를 비교하세요.',
        products: [
          {
            name: 'Cursor',
            fit: '호출 경로를 따라 여러 파일 함께 수정',
            why: '함수의 사용처가 여러 파일에 퍼져 있고 화면 동작부터 데이터 소스까지 연결을 확인해야 한다면 선택하세요. 에이전트에 경로 추적과 연관 수정을 맡긴 뒤 변경안을 모아서 검토할 수 있습니다. 대신 파일마다 의도한 동작이 유지되는지 직접 확인하는 시간이 필요합니다.',
            switch:
              'Cursor에서 옮긴다면 함수 선언과 대표 호출부, 변경 전 테스트 결과를 먼저 정리하세요. GitHub Copilot에서는 기존 편집기의 구현 제안과 풀 리퀘스트 검토로 작업을 나눠 진행하기 좋습니다. Cline에서는 같은 변경을 구체적인 작업으로 주고 파일 수정과 명령을 진행 중에 확인하세요. 어느 쪽이든 빠진 호출부가 없는지 같은 테스트와 diff로 점검하고, Cline은 모델 비용과 승인 설정도 확인하세요.',
          },
          {
            name: 'GitHub Copilot',
            fit: '편집기 수정과 풀 리퀘스트 검토 연결',
            why: '주변 코드를 보며 구현을 다듬고 GitHub에서 변경 검토를 이어가는 방식이라면 선택하세요. 시그니처와 호출부를 수정한 뒤 풀 리퀘스트에서 놓친 사례를 찾아보도록 요청할 수 있습니다. 다만 제안된 수정이 저장소 관례와 기대 동작에 맞는지는 테스트로 따로 검증해야 합니다.',
            switch:
              'GitHub Copilot을 대체한다면 검토 중인 풀 리퀘스트에서 함수 인자 변경과 관련된 diff를 예제로 남기세요. Cursor에서는 해당 함수까지 이어지는 호출 경로를 추적하고 여러 파일의 변경안을 함께 검토하는 흐름을 시험하세요. Cline에서는 같은 수정 범위를 명시하고 제안되는 명령을 확인하며 진행할 수 있습니다. 기존 검토에서 발견한 예외 사례가 새 결과에도 반영됐는지 같은 테스트로 확인하세요.',
          },
          {
            name: 'Cline',
            fit: '수정과 명령을 진행 중 확인하는 작업',
            why: '편집기나 터미널에서 구체적인 변경을 맡기되 파일 수정과 실행 명령을 진행 중에 살펴보고 싶다면 선택하세요. 로컬 모델이나 연결할 제공자를 고를 수 있다는 차이도 있습니다. 대신 긴 작업을 시작하기 전에 모델 비용과 승인 설정을 확인하는 준비가 필요합니다.',
            switch:
              'Cline에서 옮긴다면 사용한 변경 요청과 확인했던 명령, 관련 테스트를 함께 정리하세요. 예를 들어 조회 옵션 객체로 바꾸는 작업을 Cursor에서는 호출 경로 추적과 여러 파일 수정으로 이어가세요. GitHub Copilot에서는 편집기 제안과 풀 리퀘스트 검토로 나눠 진행할 수 있습니다. 이전에 명령을 확인하며 잡았던 불필요한 변경이 다시 생기지 않는지 diff와 동일한 테스트로 점검하세요.',
          },
        ],
      },
      ja: {
        task: '関数シグネチャ変更のツール選び',
        decision:
          '関数の定義から呼び出し元までたどり、複数ファイルの変更をまとめて確認したいなら Cursor が候補です。既存エディターで周辺コードを参考に修正を進め、GitHub のプルリクエストで見落としも確認したいなら GitHub Copilot が向いています。今回は補完の手軽さより、変更範囲をどう把握してレビューするかで選びましょう。',
        trial:
          '同じ開始コミットから比較用のブランチを作り、Cursor と GitHub Copilot に同じ変更を依頼します。例えば、関数の位置引数を設定オブジェクトに置き換え、呼び出し元も更新する作業です。両方で同じテストを実行し、定義と利用箇所の整合性、既定値の維持、異常系の挙動、無関係な差分の有無を確認します。ビルド成功だけでは判断しません。',
        pitfall:
          '呼び出し元をすべて直しても、引数の既定値や省略時の挙動が変わることがあります。乗り換え前に、省略時と明示指定時を確かめる同じテストを用意し、差分と実行結果を照合してください。',
        products: [
          {
            name: 'Cursor',
            fit: '呼び出し経路を追う複数ファイル修正',
            why: '影響範囲を調べながら関数の定義と呼び出し元をまとめて変更したいときに選びます。画面操作からデータ取得までの経路も追わせ、関連する編集を確認できます。ただし、提案された変更範囲が適切かは、差分と挙動を確かめるテストで判断する必要があります。',
            switch:
              'Cursor から移るなら、変更対象の関数、呼び出し元の一覧、実行するテストを引き継ぎましょう。例えば設定オブジェクトへの移行なら、GitHub Copilot では周辺コードを使った実装提案とプルリクエストレビューを試せます。Cline では具体的な変更を渡し、編集とコマンドを途中確認できます。どちらでも同じ呼び出し元が修正対象に入るか確かめてください。',
          },
          {
            name: 'GitHub Copilot',
            fit: '既存エディターでの修正とプルリクエスト確認',
            why: '周辺コードを参考に実装を進め、GitHub 上で変更の見落としも点検したい場合に選びます。関数の変更後にプルリクエストのレビューを依頼し、抜けたケースを探せます。ただし、提案された修正が期待する挙動やリポジトリの規約に合うかは、テストで確かめる必要があります。',
            switch:
              'GitHub Copilot を置き換えるなら、プルリクエストで使っていた確認項目とテスト手順を残してください。例えば引数省略時の扱いを確認項目にします。Cursor は呼び出し経路を追いながら複数ファイルを変更する進め方に、Cline は編集やコマンドを途中で確認する進め方に合います。レビューで指摘されたケースを移行後も検証できるか確認しましょう。',
          },
          {
            name: 'Cline',
            fit: 'モデルと承認設定を選ぶ段階的な修正',
            why: '使うモデルを選び、作業中のファイル編集やコマンドを確認しながら変更を進めたいときに選びます。具体的なシグネチャ変更を依頼でき、エディターやターミナルで作業できます。一方、長い作業に入る前に、モデルの費用と承認設定を確認する手間があります。',
            switch:
              'Cline から移るなら、具体的な変更指示と、確認していたコマンドの一覧を残しましょう。例えば対象関数とテスト実行コマンドを引き継ぎます。Cursor では関連ファイルをたどる修正を、GitHub Copilot では周辺コードからの提案とプルリクエストレビューを試せます。Cline の承認設定がそのまま引き継がれるとは考えず、変更と実行の確認方法を確かめてください。',
          },
        ],
      },
      fr: {
        task: 'Modification de signature',
        decision:
          'Choisissez Cursor si changer la signature exige de retrouver les appels et de coordonner plusieurs fichiers. Préférez GitHub Copilot si vous souhaitez piloter les modifications dans votre éditeur, puis faire examiner la demande de fusion pour repérer les cas oubliés.',
        trial:
          'Dans deux branches identiques, demandez à Cursor et GitHub Copilot de remplacer chargerClient(id) par chargerClient(id, options). Vérifiez les déclarations, les appels et les valeurs transmises, puis comparez les différences. Lancez exactement les mêmes tests et contrôlez que le comportement reste identique lorsque les options sont vides.',
        pitfall:
          'Une compilation réussie ne prouve pas que les nouveaux arguments préservent le comportement. Avant de changer d’outil, vérifiez les appels indirects et les assertions des tests concernés.',
        products: [
          {
            name: 'Cursor',
            fit: 'Changement coordonné entre plusieurs fichiers',
            why: 'Privilégiez Cursor pour suivre une action utilisateur jusqu’à sa source de données avant de modifier la signature et ses appels. Cette exploration convient aux changements transversaux, mais impose de relire les différences entre fichiers et de vérifier le comportement.',
            switch:
              'Si vous quittez Cursor, conservez une modification représentative avec ses appels et ses tests. GitHub Copilot convient pour reprendre les retouches dans l’éditeur et examiner la demande de fusion. Cline convient pour déléguer une modification précise en inspectant son déroulement. Vérifiez la couverture des appels dans les deux cas, puis les autorisations avec Cline.',
          },
          {
            name: 'GitHub Copilot',
            fit: 'Retouches guidées puis revue sur GitHub',
            why: 'Choisissez GitHub Copilot pour ajuster la fonction à partir du code environnant, puis demander une revue de la demande de fusion. Ce parcours privilégie les suggestions et la relecture, plutôt que de confier d’emblée toute la modification transversale à un agent.',
            switch:
              'Pour remplacer GitHub Copilot, reprenez une demande de fusion contenant la nouvelle signature et les tests associés. Cursor peut rechercher le parcours entre interface et données pour coordonner les fichiers. Cline peut exécuter une tâche délimitée sous votre surveillance. Contrôlez les appels oubliés avec Cursor, ainsi que les commandes et coûts avec Cline.',
          },
          {
            name: 'Cline',
            fit: 'Modification déléguée avec contrôle des commandes',
            why: 'Retenez Cline si vous voulez confier un changement précis à un agent tout en inspectant les fichiers et commandes proposés. Le choix d’un modèle local ou d’un fournisseur distingue ce parcours, avec des coûts et autorisations à vérifier avant une tâche longue.',
            switch:
              'Si vous remplacez Cline, transférez la consigne de changement de signature et la liste des tests à lancer. Cursor convient pour explorer les dépendances et proposer des modifications coordonnées. GitHub Copilot convient pour reprendre les suggestions dans l’éditeur et relire la demande de fusion. Vérifiez que chacun conserve le périmètre initial et le même comportement attendu.',
          },
        ],
      },
      de: {
        task: 'Funktionssignaturen im Repository ändern',
        decision:
          'Wähle Cursor, wenn du eine Signaturänderung über mehrere Dateien hinweg vorbereiten und die zusammenhängenden Änderungen prüfen möchtest. GitHub Copilot passt besser, wenn du die Anpassung im Editor selbst steuerst und anschließend den Pull Request auf GitHub auf übersehene Fälle prüfen lässt.',
        trial:
          'Verwende für beide denselben Beispielauftrag, etwa eine vorhandene Funktion von loadUser(id) auf loadUser(id, options) umzustellen und ihre Aufrufstellen anzupassen. Lass Cursor die zusammenhängenden Änderungen vorschlagen und nutze bei GitHub Copilot Vorschläge im jeweiligen Codekontext. Prüfe beide Diffs auf verbliebene Aufrufe, unveränderte Rückgabewerte und Fehlerbehandlung. Führe anschließend dieselben Verhaltenstests aus.',
        pitfall:
          'Ein erfolgreicher Build belegt nicht, dass geänderte Aufrufstellen dieselben fachlichen Ergebnisse liefern. Prüfe vor dem Wechsel, ob eure Tests auch Standardwerte, Fehlerpfade und indirekte Aufrufe der betroffenen Funktion abdecken.',
        products: [
          {
            name: 'Cursor',
            fit: 'Zusammenhängende Signaturänderungen über mehrere Dateien',
            why: 'Nimm Cursor, wenn du zunächst den Weg von einer Benutzeraktion bis zur Datenquelle nachvollziehen und danach betroffene Dateien gemeinsam ändern lassen willst. Der Schwerpunkt liegt auf koordinierten Anpassungen, deren Zusammenspiel du im Diff und mit Verhaltenstests kontrollieren musst.',
            switch:
              'Übernimm beim Wechsel beispielsweise die Liste betroffener Aufrufstellen und die zugehörigen Tests. GitHub Copilot passt, wenn du diese Stellen im Editor gezielt bearbeitest und den Pull Request zusätzlich prüfen lässt. Cline eignet sich für einen abgegrenzten Agentenauftrag. Kontrolliere dort vorgeschlagene Befehle und Freigabeeinstellungen sowie bei beiden Alternativen das Ergebnis derselben Tests.',
          },
          {
            name: 'GitHub Copilot',
            fit: 'Gezielte Anpassungen mit anschließender Pull-Request-Prüfung',
            why: 'Wähle GitHub Copilot, wenn du die Signatur und ihre Aufrufstellen im vorhandenen Codekontext selbst überarbeitest und anschließend eine ergänzende Prüfung auf GitHub möchtest. Du steuerst die einzelnen Anpassungen, musst vorgeschlagene Korrekturen aber weiterhin gegen Repository-Konventionen und erwartetes Verhalten prüfen.',
            switch:
              'Nimm beispielsweise Hinweise aus der Pull-Request-Prüfung als Prüfliste mit. Cursor passt, wenn du vor weiteren Änderungen den Zusammenhang zwischen Oberfläche und Datenquelle verfolgen lassen möchtest. Cline kommt für einen klar beschriebenen Änderungsauftrag infrage. Prüfe bei Cursor den dateiübergreifenden Diff und bei Cline zusätzlich Befehle, Modellkosten und Freigaben. Behalte dieselben Verhaltenstests bei.',
          },
          {
            name: 'Cline',
            fit: 'Abgegrenzter Agentenauftrag mit kontrollierten Befehlen',
            why: 'Greife zu Cline, wenn du die Signaturänderung als konkreten Agentenauftrag im Editor oder Terminal ausführen und dabei Dateiänderungen sowie Befehle laufend prüfen möchtest. Die Wahl eines lokalen Modells oder Anbieters verlangt zusätzlich Aufmerksamkeit für Modellkosten und Freigabeeinstellungen.',
            switch:
              'Übertrage beispielsweise den Änderungsauftrag samt erlaubtem Umfang und bisherigen Testbefehlen. Cursor passt, wenn du zusammenhängende Anpassungen über mehrere Dateien prüfen möchtest. GitHub Copilot bietet sich für gezielte Vorschläge im Editor und eine spätere Pull-Request-Prüfung an. Kontrolliere beim Wechsel, ob der Diff ausschließlich beabsichtigte Änderungen enthält und dieselben Tests das erwartete Verhalten bestätigen.',
          },
        ],
      },
      ru: {
        task: 'Изменение сигнатуры функции',
        decision:
          'Выбирайте Cursor, если смена сигнатуры требует проследить путь от интерфейса к данным и согласовать правки в нескольких файлах. GitHub Copilot удобнее, если вы хотите менять код в редакторе, а затем отдельно проверить полноту изменений при ревью запроса на слияние в GitHub.',
        trial:
          'В двух отдельных ветках поручите Cursor и GitHub Copilot одинаковую задачу, например добавить обязательный параметр currency в функцию formatPrice и обновить вызовы. Сравните diff, проверьте передачу параметра из интерфейса, обработку значений по умолчанию и отсутствие посторонних правок. Запустите один и тот же набор тестов, включая проверку прежнего поведения.',
        pitfall:
          'Успешная сборка не гарантирует сохранения поведения после смены сигнатуры. Перед переходом проверьте, охватывают ли тесты смысл нового аргумента, а не только совместимость вызовов с новой сигнатурой.',
        products: [
          {
            name: 'Cursor',
            fit: 'Согласованные правки по цепочке вызовов',
            why: 'Выбирайте Cursor вместо остальных, когда перед изменением сигнатуры нужно разобраться, как действие пользователя доходит до источника данных. Попросите проследить этот путь и подготовить связанные правки. Такой подход требует внимательно проверить общий diff, а не ограничиваться сборкой.',
            switch:
              'При замене Cursor возьмите изменение параметра функции вместе с её вызовами и проверками поведения. В GitHub Copilot перенесите реализацию в редактор и последующее ревью запроса на слияние. В Cline задайте ту же правку как отдельную задачу с проверкой команд. Сопоставьте охват файлов и результаты одинаковых тестов, прежде чем менять привычный процесс.',
          },
          {
            name: 'GitHub Copilot',
            fit: 'Правки в редакторе с ревью в GitHub',
            why: 'Предпочтите GitHub Copilot, если хотите опираться на окружающий код при изменении функции, а затем запросить ревью на пропущенные случаи. В отличие от исследования всей цепочки в Cursor, здесь акцент на реализации и проверке запроса на слияние, но тесты остаются вашей ответственностью.',
            switch:
              'Если заменяете GitHub Copilot, используйте существующий запрос на слияние со сменой сигнатуры как контрольный пример. Cursor попросите проследить затронутый путь от интерфейса к данным, а Cline поручите конкретные изменения с просмотром команд и файлов. Проверьте, сохраняются ли соглашения репозитория и случаи поведения, которые раньше проверяли при ревью в GitHub.',
          },
          {
            name: 'Cline',
            fit: 'Пошаговая работа агента с проверкой команд',
            why: 'Выбирайте Cline, когда важно выполнять конкретную смену сигнатуры через агента в редакторе или терминале и просматривать правки по ходу работы. Можно выбрать локальную модель или подключить провайдера, однако перед длительной задачей нужно проверить расходы и настройки подтверждений.',
            switch:
              'Уходя с Cline, перенесите описание задачи, например добавление аргумента функции, и перечень проверочных команд. Cursor подойдёт для поиска связанных изменений по пути данных, GitHub Copilot для реализации в редакторе и ревью в GitHub. Отдельно проверьте, как будете контролировать предлагаемые действия и запускать прежние тесты без привычного порядка подтверждений.',
          },
        ],
      },
      es: {
        task: 'Cambio de firma compartida',
        decision:
          'Elige Cursor cuando cambiar la firma implique rastrear llamadas y coordinar modificaciones entre archivos. Prefiere GitHub Copilot si quieres implementar el cambio desde el editor y revisar después la solicitud de cambios en GitHub, comprobando los casos omitidos con pruebas.',
        trial:
          'En dos copias del mismo repositorio, pide a Cursor y GitHub Copilot cambiar buscarUsuario(id) por buscarUsuario(id, opciones). Revisa si actualizan definición, llamadas y pruebas relacionadas. Ejecuta exactamente las mismas pruebas en ambas copias y compara los diffs, buscando argumentos omitidos, cambios ajenos y diferencias en el comportamiento esperado.',
        pitfall:
          'Una compilación correcta puede ocultar llamadas que reciben el nuevo argumento pero cambian de comportamiento. Antes de cambiar de herramienta, comprueba en el diff qué valores se pasan y verifica sus efectos con pruebas.',
        products: [
          {
            name: 'Cursor',
            fit: 'Cambios coordinados entre archivos',
            why: 'Escógelo si primero necesitas seguir una acción desde la interfaz hasta su origen de datos para localizar las llamadas afectadas. Permite plantear la modificación entre archivos como una tarea conjunta, aunque debes revisar cada cambio y comprobar el comportamiento.',
            switch:
              'Si dejas Cursor, lleva como referencia el diff del cambio de firma y las pruebas que ejecutaste. GitHub Copilot encaja si prefieres implementar desde el editor y revisar la solicitud en GitHub. Cline sirve para supervisar ediciones y comandos durante la tarea. Comprueba las llamadas modificadas y, en Cline, el modelo y las aprobaciones.',
          },
          {
            name: 'GitHub Copilot',
            fit: 'Implementación y revisión en GitHub',
            why: 'Prefiérelo cuando quieras usar el código circundante para proponer la nueva implementación y después pedir una revisión de la solicitud de cambios. Frente al seguimiento continuo de un agente, este recorrido exige contrastar las sugerencias con pruebas y convenciones del repositorio.',
            switch:
              'Al sustituir GitHub Copilot, conserva una solicitud de cambios del ajuste de firma como referencia. Cursor encaja para rastrear el recorrido entre interfaz y datos y coordinar archivos. Cline permite inspeccionar las ediciones y los comandos mientras avanza. Verifica que las mismas pruebas cubran los casos señalados durante la revisión anterior.',
          },
          {
            name: 'Cline',
            fit: 'Supervisión de ediciones y comandos',
            why: 'Elígelo si quieres encargar un cambio concreto de firma e inspeccionar las ediciones y los comandos conforme avanza. La elección de un modelo local o un proveedor aporta otra decisión al flujo, pero requiere comprobar costes y ajustes de aprobación.',
            switch:
              'Si reemplazas Cline, guarda la descripción del cambio y los comandos de prueba que utilizaste. Cursor encaja cuando necesitas rastrear llamadas y coordinar modificaciones entre archivos. GitHub Copilot resulta adecuado para implementar en el editor y revisar después en GitHub. Comprueba el diff y repite las pruebas, sin asumir que conservan las mismas aprobaciones.',
          },
        ],
      },
      pt: {
        task: 'Alteração de assinatura entre arquivos',
        decision:
          'Escolha Cursor quando mudar a assinatura exigir rastrear chamadas e coordenar alterações em vários arquivos. Prefira GitHub Copilot quando quiser implementar a mudança com sugestões no editor e complementar sua revisão do diff com uma revisão do pull request no GitHub.',
        trial:
          'Use a mesma cópia inicial do repositório em Cursor e GitHub Copilot. Peça para adicionar o parâmetro contexto à função buscarCliente e atualizar seus chamadores. Compare os diffs, confira argumentos e retornos em cada chamada e execute os mesmos testes. Verifique também se o comportamento anterior continua coberto.',
        pitfall:
          'Uma chamada pode continuar compilando mesmo com argumentos semanticamente trocados. Antes de mudar de ferramenta, confira os valores enviados pelos chamadores e se os testes verificam resultados, não apenas execução.',
        products: [
          {
            name: 'Cursor',
            fit: 'Mudança coordenada entre função e chamadores',
            why: 'Prefira Cursor para seguir o caminho da interface até a origem dos dados antes de alterar a assinatura. Revise a proposta conjunta entre arquivos, mas reserve tempo para conferir cada chamada e executar os testes relevantes.',
            switch:
              'Ao sair do Cursor, leve o diff da alteração e a lista de chamadores encontrados. GitHub Copilot faz sentido para continuar com sugestões no editor e revisão do pull request. Cline atende quem quer acompanhar edições e comandos durante a tarefa. Confira a cobertura dos chamadores e repita os mesmos testes.',
          },
          {
            name: 'GitHub Copilot',
            fit: 'Implementação no editor com revisão no GitHub',
            why: 'Escolha GitHub Copilot se você prefere conduzir a implementação pelo contexto do código e depois pedir uma revisão do pull request. Esse fluxo combina sugestões e revisão, mas exige confirmar se as correções respeitam o comportamento esperado e as convenções do repositório.',
            switch:
              'Se substituir GitHub Copilot, leve os casos levantados na revisão do pull request, como um chamador ainda sem contexto. Cursor cabe quando for necessário rastrear esse caminho entre arquivos. Cline serve para conduzir uma alteração delimitada acompanhando comandos e edições. Compare o diff e rode a mesma seleção de testes.',
          },
          {
            name: 'Cline',
            fit: 'Alteração delimitada com acompanhamento de comandos',
            why: 'Prefira Cline quando quiser delegar uma mudança específica e acompanhar as edições e os comandos conforme a tarefa avança. A escolha de modelo local ou provedor dá flexibilidade, mas pede conferir custos e configurações de aprovação antes de começar.',
            switch:
              'Ao trocar Cline, registre a assinatura desejada, os arquivos alterados e os comandos de teste executados. Cursor se encaixa no rastreamento de chamadas entre arquivos. GitHub Copilot atende à implementação assistida no editor e à revisão no GitHub. Confira se o novo fluxo preserva as alterações aprovadas e repita os testes.',
          },
        ],
      },
    },
  },
  {
    slugs: ['midjourney', 'ideogram', 'recraft'],
    copy: {
      en: {
        task: 'Local event poster design',
        decision:
          'Choose Midjourney when the event still needs a visual direction and you plan to set the title separately. Choose Ideogram when the headline should shape the composition from the start, then proofread the lettering before preparing the poster for publication.',
        trial:
          'Give Midjourney and Ideogram the same sample brief, “Neighborhood Night Market, Saturday, Riverside Park, warm illustrated lanterns, title across the top.” Compare title spelling, placement and readability at your intended poster size. Then request variations of the preferred composition and check whether the visual direction survives without crowding the event details.',
        pitfall:
          'A convincing poster image can hide a production problem when event details change. Before switching tools, check whether the title, date and venue need editable text rather than generated lettering.',
        products: [
          {
            name: 'Midjourney',
            fit: 'Exploring the event’s visual direction',
            why: 'Pick Midjourney when choosing the event’s atmosphere matters more than finishing its typography. Add a style reference, explore compositions and vary the strongest candidate. The trade-off is setting precise titles and practical details in a design editor afterwards.',
            switch:
              'If replacing Midjourney, carry your chosen composition into a comparison brief rather than expecting an identical result. Try Ideogram when the event title needs to participate in the image, checking every letter. Try Recraft for related vector motifs and icons, checking whether that graphic approach preserves the atmosphere you wanted.',
          },
          {
            name: 'Ideogram',
            fit: 'Building a poster around its headline',
            why: 'Choose Ideogram when you want to compare how a short event title sits inside the poster composition. Describe its placement and explore type treatments. This brings lettering into the concept stage, but proofreading and editable fine print remain separate production tasks.',
            switch:
              'When moving away from Ideogram, transfer the headline and its intended placement into your layout brief. Use Midjourney to explore alternative imagery, then set precise lettering in a design editor. Use Recraft for reusable vector illustrations around the title, checking exported paths and whether the resulting graphics suit the poster layout.',
          },
          {
            name: 'Recraft',
            fit: 'Creating reusable event graphics',
            why: 'Pick Recraft when the poster also needs a family of reusable illustrations or icons. Describe related motifs with a shared style, then export vectors for path and stroke adjustments. The trade-off is refining those assets and assembling the poster in your design tool.',
            switch:
              'If replacing Recraft, test a shared motif such as a lantern across your planned event materials before abandoning the vector workflow. Midjourney fits broader mood and composition exploration, while Ideogram fits headline-led posters. Check whether either output meets your need for reusable graphics, and review applicable usage rights before client delivery.',
          },
        ],
      },
      zh: {
        task: '本地活动海报选型',
        decision:
          '活动主题还没定下视觉方向时，选 Midjourney，用风格参考比较构图，再把标题交给设计编辑器排版。若海报要围绕醒目的活动名称展开，选 Ideogram，直接比较文字与画面的搭配，但发布前仍要逐字校对。',
        trial:
          '给 Midjourney 和 Ideogram 同一份示例需求，制作“街角花园节”海报，画面包含花卉与街景，标题放在上方，并留出日期和地址的位置。比较主体是否抢占标题区、缩小后标题是否易读、文字是否准确。随后各调整一版，检查修改构图时是否破坏原有视觉方向。',
        pitfall:
          '海报里看起来协调的装饰，不一定适合直接复用成品牌图形。切换前先挑一个花卉元素，检查能否单独编辑、调整轮廓，并与后续图标保持一致。',
        products: [
          {
            name: 'Midjourney',
            fit: '先探索活动氛围与主视觉',
            why: '当主办方还在讨论活动该呈现什么气质时，用 Midjourney 配合风格参考探索构图，再围绕最合适的结果做变化。相比先处理标题或图标，它更适合前期视觉提案，代价是精确文字仍需另行排版。',
            switch:
              '若准备替换 Midjourney，先带走已选定的主题描述和风格参考。标题成为画面重点时，可在 Ideogram 重新比较文字布局，并检查字形与留白。需要长期复用花卉标识时，可用 Recraft 制作矢量图形，但要确认新图形与原海报的视觉气质相符。',
          },
          {
            name: 'Ideogram',
            fit: '围绕醒目标题组织海报',
            why: '活动名称已经确定，而且标题需要参与构图时，选 Ideogram，把短标题及其位置写进提示词，比较不同文字处理。它比单独探索画面方向更贴近标题海报，但不能省去逐字校对，细小信息也应改用可编辑文字。',
            switch:
              '若要从 Ideogram 转出，先把活动标题、日期和地址整理为可编辑文案。需要重新寻找画面氛围时，用 Midjourney 比较主视觉，并检查标题区是否足够。需要把海报装饰延伸成系列图标时，交给 Recraft，再核对线条风格，别把原图中的文字当作可直接编辑的排版。',
          },
          {
            name: 'Recraft',
            fit: '制作可延展的活动品牌图形',
            why: '海报之外还要制作同风格的花卉插图或活动图标时，选 Recraft，先约定共同风格，再导出矢量到设计工具调整路径和线宽。它更适合建立可复用图形，而不是优先解决海报标题，客户项目还需核查套餐使用权。',
            switch:
              '若不再以 Recraft 为主，先保存需要继续编辑的矢量花卉，并列出必须保留的风格特征。想重新探索海报气氛，可用 Midjourney，但要检查新构图是否容得下现有图形。想让标题融入画面，可试 Ideogram，核对文字准确性，并保留独立的品牌图形文件供后续使用。',
          },
        ],
      },
      'zh-tw': {
        task: '在地活動海報選工具',
        decision:
          '活動海報還在摸索氣氛、主視覺與構圖時，選 Midjourney，先用風格參考找出方向。若已確定要傳達的訊息，希望把醒目標題一起納入畫面，選 Ideogram，比較文字與圖像的搭配。需要延伸成後續活動共用的品牌圖示，再考慮 Recraft。',
        trial:
          '用同一份「河畔夜市，週六傍晚，暖色插畫，標題置頂」需求並排試做。Midjourney 加入風格參考，挑出合適構圖再做變化。Ideogram 將「河畔夜市」列為畫面標題並指定位置。比較主體是否留下標題空間、縮小觀看是否易讀，以及逐字核對有無錯漏，最後把日期與地點改用可編輯文字排入。',
        pitfall:
          '看起來像完整海報的圖片，不代表文字適合直接發布。換工具前，先檢查標題錯字與細字可讀性，並確認能在設計編輯器中另排日期、地點，避免資訊更新時整張重做。',
        products: [
          {
            name: 'Midjourney',
            fit: '先探索活動主視覺與現場氣氛',
            why: '若主辦方還在討論海報該走溫暖、熱鬧或奇幻路線，先用 Midjourney 搭配風格參考探索構圖，再針對選中的畫面做變化。相較直接處理標題或圖示，它更適合前期定調，但精準文字仍要另行排版。',
            switch:
              '若要從 Midjourney 換出，先帶走活動需求與已選定的視覺參考。需要比較標題如何融入畫面時，改試 Ideogram，逐字檢查活動名稱。若接下來要做攤位分類圖示，則用 Recraft 建立共用風格，確認向量匯出後的路徑、線寬與使用權利，不要預期換工具就能原樣延續構圖。',
          },
          {
            name: 'Ideogram',
            fit: '讓活動標題參與海報構圖',
            why: '當活動名稱已定案，而且標題本身就是視覺重點，選 Ideogram，把短標題與位置寫進提示，比較不同字樣處理。比起先做純主視覺或建立圖示家族，這條流程更貼近海報定稿，但每個字仍須校對，細節資訊宜另排。',
            switch:
              '若要取代 Ideogram，先把活動標題、日期與地點整理成可編輯文字。希望重新探索海報氣氛時，用 Midjourney 試主視覺，檢查是否留有排字空間。需要把活動識別延伸成圖示時，改用 Recraft，測試共用風格與向量修整流程，別把原圖中的細字當作可直接搬移的排版。',
          },
          {
            name: 'Recraft',
            fit: '建立可重用的活動插畫與圖示',
            why: '若這次海報還要延伸到攤位指示、活動分類或後續宣傳，選 Recraft，以共同母題與風格產生一組圖示，再匯出向量調整路徑與線寬。比起先找氣氛或整合標題，它更適合累積品牌素材，但客戶專案須先確認方案使用權利。',
            switch:
              '若要離開 Recraft，先保存向量素材，並記下共用色彩與線條風格。下一張海報若重點是探索場景氣氛，可用 Midjourney 試構圖，檢查與既有圖示是否協調。若重點轉為醒目活動名稱，則試 Ideogram 的文字構圖，核對字樣，並確認新產出的圖片是否仍符合後續需要的編修方式。',
          },
        ],
      },
      ko: {
        task: '지역 행사 포스터 제작',
        decision:
          '행사 분위기를 먼저 잡고 여러 구도에서 시각적 방향을 고르려면 Midjourney를, 짧은 행사명을 그림 안에 배치하고 제목의 가독성까지 함께 비교하려면 Ideogram을 선택하세요. 같은 포스터 작업이라도 이미지 탐색이 우선인지, 제목과 이미지의 조합이 우선인지에 따라 출발점을 나누면 수정할 부분을 정하기 쉽습니다.',
        trial:
          '두 도구에 똑같이 ‘동네 봄 장터, 꽃과 가판대, 상단에 제목 봄 장터, 하단에 일정 공간’이라는 입력을 넣어보세요. Midjourney에서는 마음에 드는 구도를 골라 변형하고, Ideogram에서는 제목 배치를 달리해 비교하세요. 같은 포스터 크기로 놓고 제목의 글자가 정확한지, 배경과 구별되는지, 일정이 들어갈 자리가 남는지 확인하세요. 실제 게시할 크기에서도 다시 읽어보세요.',
        pitfall:
          '포스터 속 글자는 그림과 어울려 보여도 나중에 행사명이나 날짜를 바꾸기 어려울 수 있습니다. 도구를 바꾸기 전에 제목 수정 과정을 시험하고, 작은 안내문은 편집 가능한 텍스트로 따로 준비하세요.',
        products: [
          {
            name: 'Midjourney',
            fit: '행사 분위기와 대표 이미지 탐색',
            why: '행사의 인상부터 정해야 한다면 스타일 참고 이미지와 주제를 넣고 여러 구도를 탐색하는 데 선택하세요. 가장 맞는 결과를 변형하면서 방향을 좁힐 수 있습니다. 다만 정확한 제목 조판은 디자인 편집기로 넘기는 흐름이므로, 이미지 선택과 글자 배치를 나누어 작업할 때 어울립니다.',
            switch:
              'Midjourney에서 만든 봄 장터 포스터를 바꾼다면, 먼저 행사명과 꽃 모티프를 새 작업의 공통 입력으로 정리하세요. 제목이 들어간 전체 구도를 비교하려면 Ideogram이 맞고, 꽃을 반복해서 쓸 벡터 그래픽으로 만들려면 Recraft가 맞습니다. 기존 이미지가 그대로 이어진다고 가정하지 말고, 새 결과의 분위기와 제목 정확도, 벡터의 수정 가능 범위를 각각 확인하세요.',
          },
          {
            name: 'Ideogram',
            fit: '짧은 행사명 중심의 포스터 구성',
            why: '짧은 제목이 포스터의 핵심이라면 문구와 위치를 함께 지시하고 글자 표현을 비교하는 데 선택하세요. 이미지와 제목의 관계를 한 번에 살펴보는 작업에 맞습니다. 대신 모든 글자를 교정해야 하며, 세부 일정이나 안내문은 게시 전에 편집 가능한 텍스트로 바꾸는 수고가 남습니다.',
            switch:
              'Ideogram 포스터를 다른 흐름으로 옮길 때는 ‘봄 장터’라는 제목과 하단 일정 문구를 별도 텍스트로 먼저 보관하세요. 행사 분위기를 다시 탐색하려면 Midjourney에서 대표 이미지 구도를 비교하고, 다음 행사에도 쓸 꽃 아이콘이 필요하면 Recraft에서 같은 스타일의 묶음을 만드세요. 제목을 다시 얹었을 때의 여백과 아이콘의 벡터 편집 상태를 확인해야 합니다.',
          },
          {
            name: 'Recraft',
            fit: '반복 활용할 행사 아이콘 제작',
            why: '한 장의 포스터뿐 아니라 행사 안내물에 같은 모티프를 이어 쓰려면 벡터 일러스트와 아이콘 묶음을 만드는 데 선택하세요. 공통 스타일을 정하고 내보낸 뒤 경로와 선 굵기를 다듬는 흐름입니다. 제목이 포함된 포스터 구도보다 재사용할 그래픽 자산을 마련하는 쪽에 초점이 맞습니다.',
            switch:
              'Recraft의 꽃 아이콘 묶음 대신 완성 포스터 중심으로 작업하려면, 모티프 설명과 공통 스타일을 먼저 정리해 옮기세요. Midjourney는 그 설명으로 행사 분위기와 대표 구도를 탐색할 때, Ideogram은 짧은 행사명과 이미지의 배치를 비교할 때 맞습니다. 새 결과를 기존 벡터처럼 수정할 수 있다고 가정하지 말고, 사용 범위와 제목 교정 과정도 확인하세요.',
          },
        ],
      },
      ja: {
        task: '地域イベントのポスター制作',
        decision:
          '地域イベントの雰囲気や構図を先に固めたいならMidjourney、見出しを絵と一体で考えたいならIdeogramを選びます。前者は参考画像から方向性を探り、文字は後で組む進め方に向きます。後者はタイトルの配置や表現を比較したいときに候補になります。繰り返し使うブランド素材は、別に考えると選びやすくなります。',
        trial:
          '両方に同じ入力例「地域の夏祭り。夕暮れの広場と提灯。見出しは『まちの夏祭り』、上部に配置」を使い、Midjourneyには目指す雰囲気の参考画像も添えます。構図と余白を比べ、Midjourneyでは後からタイトルを置けるか、Ideogramでは文字の欠けや誤字がないかを確認します。掲載予定の大きさでも見て、日時を追加する場所が残るか確かめましょう。',
        pitfall:
          '完成画像で見出しが読めても、日時や会場名の修正まで楽になるとは限りません。乗り換え前に、実際の告知文へ差し替える工程を試し、細かな案内を編集可能な文字として別に管理できるか確認しましょう。',
        products: [
          {
            name: 'Midjourney',
            fit: '参考画像から祭りの世界観を探る',
            why: '写真寄りかイラスト寄りかも未定なら、題材と参考画像から複数の構図を出し、有力な案を変化させる使い方が向きます。Ideogramのように文字表現から入るより、まず背景の方向性を決めたい場合の選択です。正確なタイトルは、後からデザイン編集ソフトで組む手間を見込みます。',
            switch:
              'Midjourneyから移るなら、採用した背景の雰囲気と見出しの指定を分けて整理しましょう。たとえば「提灯のある夕景」という条件とイベント名をIdeogramで試し、文字と絵の収まりを確認します。翌年も使う提灯のアイコンはRecraftで検討できますが、元の背景との統一感や、納品先で扱うベクターの編集工程を確かめてください。',
          },
          {
            name: 'Ideogram',
            fit: 'タイトル込みで告知の見せ方を比べる',
            why: 'イベント名を画面の主役にしたいなら、短い見出しと配置を指定し、文字の扱いを比較する進め方が合います。背景の探索を中心にするMidjourneyや、素材をそろえるRecraftより、ポスター全体の文字と絵の関係を考える用途です。ただし、公開前の一文字ずつの校正と細かな案内の組み直しは必要です。',
            switch:
              'Ideogramを置き換えるなら、まずイベント名と日時を編集可能な文字として別に用意します。背景の表現を広げたい場合はMidjourneyで構図を探し、その文字を重ねて読めるか確認しましょう。案内用の共通アイコンを増やすならRecraftが候補です。画像内の文字表現をそのまま引き継ぐ前提にせず、文字組み直しの作業量も比べてください。',
          },
          {
            name: 'Recraft',
            fit: 'ポスターと次回告知で使う図柄をそろえる',
            why: '今回のポスターだけでなく、案内や次回の告知にも同じ図柄を使いたいなら、共通のスタイルでイラストやアイコンを作るRecraftが向きます。Midjourneyの構図探索やIdeogramの見出し表現より、素材を育てる進め方です。ベクターを書き出して線幅やパスを整える工程と、利用権の確認を組み込みましょう。',
            switch:
              'Recraftから移る場合は、たとえば提灯と屋台のアイコンを残し、ポスターの背景だけをMidjourneyで検討すると役割を分けられます。タイトル込みの構成を試すならIdeogramが候補です。ただし、生成画像が元のベクター素材の代わりになるとは考えず、拡大や線幅調整が必要な素材は保持し、見た目の統一感と各プランの利用条件を確認してください。',
          },
        ],
      },
      fr: {
        task: 'Affiche pour événement local',
        decision:
          'Choisissez Midjourney si vous cherchez encore l’ambiance visuelle de votre événement et souhaitez comparer plusieurs compositions. Préférez Ideogram si le titre doit prendre place dans l’image dès la génération. Pour des illustrations et pictogrammes réutilisables dans votre identité visuelle, envisagez Recraft.',
        trial:
          'Dans Midjourney et Ideogram, utilisez la même demande, une affiche de fête de quartier intitulée « Voisins en fête », avec le titre en haut et une illustration de place animée. Comparez la place disponible pour les informations pratiques, la lisibilité du titre et son orthographe. Vérifiez aussi si les variations conservent l’ambiance recherchée.',
        pitfall:
          'Un titre intégré à l’image peut compliquer les changements de date ou de programme. Avant de changer d’outil, vérifiez quelles informations devront rester modifiables et prévoyez leur ajout dans votre logiciel de mise en page.',
        products: [
          {
            name: 'Midjourney',
            fit: 'Recherche d’ambiance pour l’affiche',
            why: 'Privilégiez Midjourney pour explorer plusieurs directions visuelles à partir du sujet et d’une référence de style, puis décliner la composition retenue. Ce parcours convient à la recherche d’ambiance, mais prévoyez de composer le titre précis dans un éditeur graphique.',
            switch:
              'Pour remplacer Midjourney, reprenez votre sujet et votre référence visuelle comme critères de comparaison. Essayez Ideogram pour intégrer « Voisins en fête » à la composition, en contrôlant chaque lettre. Orientez les motifs récurrents vers Recraft pour produire des éléments vectoriels, puis vérifiez les contours exportés et les droits d’usage du forfait.',
          },
          {
            name: 'Ideogram',
            fit: 'Titre intégré à la composition',
            why: 'Choisissez Ideogram lorsque vous voulez comparer des traitements typographiques dans l’affiche elle-même. Indiquez un titre court et son emplacement pour juger ensemble texte et illustration. En contrepartie, relisez chaque lettre et remplacez les petites informations par du texte modifiable avant publication.',
            switch:
              'Si vous quittez Ideogram, séparez votre projet entre ambiance, titre et informations pratiques. Testez Midjourney avec le même sujet pour explorer la direction artistique, puis ajoutez le texte dans votre éditeur. Confiez à Recraft les pictogrammes destinés à resservir, en vérifiant leur cohérence graphique et les possibilités de retouche après export.',
          },
          {
            name: 'Recraft',
            fit: 'Pictogrammes réutilisables pour l’événement',
            why: 'Retenez Recraft si l’affiche doit fournir des illustrations ou des pictogrammes réutilisables sur d’autres supports. Définissez un motif et un style commun, puis exportez les vecteurs pour ajuster les tracés. Cette approche demande de contrôler les droits du forfait avant un usage client.',
            switch:
              'Avant de remplacer Recraft, exportez un pictogramme représentatif et vérifiez les retouches de tracés nécessaires dans votre outil de dessin. Midjourney convient pour chercher une nouvelle ambiance globale, tandis qu’Ideogram sert à explorer un titre intégré. Vérifiez toutefois comment conserver vos éléments vectoriels existants et rendre les informations pratiques modifiables.',
          },
        ],
      },
      de: {
        task: 'Plakat fürs Stadtteilfest',
        decision:
          'Wähle Midjourney, wenn du für dein Veranstaltungsplakat erst Bildsprache und Stimmung entwickeln möchtest und den Titel später im Layout setzt. Nimm Ideogram, wenn der Veranstaltungsname bereits Teil des Bildmotivs sein soll und du unterschiedliche Schriftgestaltungen direkt im Entwurf vergleichen willst.',
        trial:
          'Gib beiden denselben Beispielauftrag mit dem Titel „Sommer im Viertel“, einem blühenden Innenhof als Motiv und Platz für Veranstaltungsdetails. Vergleiche, ob Motiv und Titelbereich zusammenpassen und der Blick zum Veranstaltungsnamen führt. Prüfe bei Ideogram jeden Buchstaben und bei Midjourney, ob sich der Titel nachträglich gut platzieren lässt.',
        pitfall:
          'Ein überzeugender Plakatentwurf ist noch keine wiederverwendbare Gestaltung. Prüfe vor dem Wechsel, ob du vor allem ein Bildmotiv, bearbeitbare Veranstaltungsangaben oder Vektorgrafiken für weitere Materialien brauchst und entsprechend weiterverarbeiten kannst.',
        products: [
          {
            name: 'Midjourney',
            fit: 'Bildsprache und Stimmung fürs Plakat entwickeln',
            why: 'Wähle Midjourney, wenn du zunächst verschiedene Bildideen erkunden möchtest. Nutze eine Stilreferenz, vergleiche Kompositionen und variiere den stärksten Entwurf. Gegenüber integrierter Schrift oder Vektorgrafiken steht hier die visuelle Richtung im Vordergrund, genaue Beschriftung folgt im Layoutprogramm.',
            switch:
              'Wenn du Midjourney ersetzt, übertrage etwa die Motivbeschreibung eines Innenhofs nach Ideogram und prüfe, ob „Sommer im Viertel“ korrekt und passend im Bild erscheint. Recraft passt stattdessen zu wiederkehrenden Blumenmotiven als Vektorgrafiken. Kontrolliere dort exportierte Pfade und Strichstärken sowie die Nutzungsrechte deines Tarifs für einen Kundenauftrag.',
          },
          {
            name: 'Ideogram',
            fit: 'Veranstaltungstitel ins Plakatmotiv integrieren',
            why: 'Nimm Ideogram, wenn du Titel und Bild gemeinsam gestalten willst. Beschreibe die Position einer kurzen Überschrift und vergleiche unterschiedliche Schriftgestaltungen. Anders als bei der freien Bildsuche oder einem Vektorsatz bleibt die genaue Buchstabenprüfung wichtig, Kleingedrucktes ersetzt du vor der Veröffentlichung durch bearbeitbaren Text.',
            switch:
              'Wenn du Ideogram ablöst, teste denselben Veranstaltungstitel mit dem vorhandenen Motivkonzept in Midjourney, um die Bildrichtung weiterzuentwickeln, und setze die Schrift anschließend separat. Recraft eignet sich für begleitende Symbole auf Plakat und Programm. Prüfe, ob diese stilistisch zum Motiv passen und sich die exportierten Vektorpfade passend nachbearbeiten lassen.',
          },
          {
            name: 'Recraft',
            fit: 'Wiederverwendbare Symbole für den Veranstaltungsauftritt',
            why: 'Greife zu Recraft, wenn aus dem Plakat eine zusammengehörige Reihe von Symbolen für Programm und weitere Materialien entstehen soll. Beschreibe gemeinsame Motive und einen einheitlichen Stil. Die Vektoren kannst du anschließend nachbearbeiten, statt vor allem Bildstimmung oder eingebettete Überschriften zu entwickeln.',
            switch:
              'Wenn du Recraft ersetzt, teste beispielsweise dein Blumenmotiv in Midjourney als Ausgangspunkt für ein stimmungsvolles Plakatbild. Ideogram passt, wenn stattdessen der Veranstaltungstitel im Motiv erscheinen soll. Prüfe dabei, ob du weiterhin bearbeitbare Vektorpfade brauchst, und kontrolliere bei Ideogram die Schreibweise, bevor du Veranstaltungsdetails separat im Layout ergänzt.',
          },
        ],
      },
      ru: {
        task: 'Афиша местного события',
        decision:
          'Выбирайте Midjourney, если сначала нужно найти настроение афиши и сравнить композиции, а заголовок вы готовы добавить в редакторе. Выбирайте Ideogram, если отправная точка уже ясна и важнее увидеть короткое название события внутри изображения, сравнив варианты его размещения и начертания.',
        trial:
          'Дайте Midjourney и Ideogram одинаковое задание на афишу дворового фестиваля с названием «Наш двор», растительным мотивом и свободным местом для даты. Для Midjourney добавьте референс желаемого стиля. Сравните композицию, заметность названия в размере будущей публикации и точность каждой буквы. Затем проверьте, удобно ли добавить дату редактируемым текстом, не закрывая главный сюжет.',
        pitfall:
          'Удачная афиша ещё не означает, что из неё получится набор фирменных значков. Перед сменой инструмента проверьте отдельный растительный мотив в Recraft, возможность правки векторных контуров и права использования выбранного тарифа.',
        products: [
          {
            name: 'Midjourney',
            fit: 'Поиск настроения и композиции афиши',
            why: 'Выбирайте Midjourney вместо Ideogram и Recraft, когда организаторы ещё обсуждают визуальное направление. Задайте сюжет и стилевой референс, сравните композиции и развивайте удачный вариант через вариации. Точное название события затем придётся набрать отдельно в дизайн-редакторе.',
            switch:
              'Если уходите с Midjourney, перенесите в Ideogram описание выбранной композиции и короткое название события, чтобы проверить заголовок внутри картинки. Для повторяющихся значков используйте Recraft, задав общий мотив и стиль. Проверьте каждую букву в афише, редактирование экспортированных векторных контуров и условия использования графики перед передачей заказчику.',
          },
          {
            name: 'Ideogram',
            fit: 'Афиша с названием внутри изображения',
            why: 'Предпочтите Ideogram другим вариантам, если нужно сравнить, как название события работает вместе с изображением. Укажите короткий заголовок и его положение, затем оцените оформление текста. Это не отменяет вычитку букв, а мелкие сведения лучше заменить редактируемым текстом.',
            switch:
              'При замене Ideogram разделите задачу на иллюстрацию и набор текста. В Midjourney перенесите описание сюжета и референс настроения, а название добавьте в редакторе. Recraft используйте для растительных значков, которые понадобятся и после события. Сравните читаемость итоговой афиши, согласованность значков и возможность исправить толщину линий после экспорта.',
          },
          {
            name: 'Recraft',
            fit: 'Повторно используемые значки события',
            why: 'Выбирайте Recraft, когда кроме афиши нужны согласованные значки для следующих материалов события. Опишите общий мотив и стиль набора, экспортируйте векторы и уточните контуры в дизайн-инструменте. Здесь приоритетом становится редактируемая графика, а не поиск атмосферной сцены или оформления заголовка.',
            switch:
              'Если заменяете Recraft ради более сюжетной афиши, перенесите описание фирменного мотива в Midjourney и сравните варианты композиции. Ideogram подойдёт для проверки короткого названия непосредственно в изображении. Не считайте такие результаты заменой векторному набору. Перед переходом проверьте, какие существующие значки нужно сохранить для дальнейшей правки контуров и толщины линий.',
          },
        ],
      },
      es: {
        task: 'Cartel para evento local',
        decision:
          'Elige Midjourney si todavía necesitas definir el ambiente visual del evento y comparar composiciones con una referencia de estilo. Elige Ideogram si ya tienes una dirección clara y necesitas explorar cómo integrar un título legible en el cartel, no solo añadir una ilustración.',
        trial:
          'Prueba ambos con el mismo encargo, «Feria del barrio», una plaza con puestos y espacio para fecha y lugar. En Midjourney, añade una referencia de estilo y compara las variaciones. En Ideogram, indica dónde colocar el título. Revisa composición, letras exactas y espacio disponible al tamaño previsto de impresión.',
        pitfall:
          'Un título integrado en la imagen no sustituye al texto editable. Antes de cambiar de herramienta, prueba una corrección del nombre del evento y comprueba qué elementos tendrás que rehacer en el editor.',
        products: [
          {
            name: 'Midjourney',
            fit: 'Explorar la dirección artística del cartel',
            why: 'Escógelo para comparar ambientes y encuadres antes de cerrar el diseño. Describe el evento, incorpora una referencia visual y desarrolla la composición más prometedora mediante variaciones. Frente a las otras opciones, prioriza la exploración artística y reserva la rotulación precisa para un editor.',
            switch:
              'Si dejas Midjourney, conserva la referencia visual y una composición elegida como guía del encargo. Prueba en Ideogram el título «Feria del barrio» dentro de esa dirección. Usa Recraft para desarrollar motivos reutilizables del evento. Comprueba por separado la continuidad estética, la ortografía y las condiciones de uso de los recursos exportados.',
          },
          {
            name: 'Ideogram',
            fit: 'Integrar el título en la composición',
            why: 'Úsalo cuando el nombre del evento deba participar en el diseño desde el principio. Pide un titular breve y su ubicación, y compara tratamientos tipográficos. A diferencia de explorar solo el ambiente o crear recursos vectoriales, aquí debes revisar cada letra y sustituir la letra pequeña por texto editable.',
            switch:
              'Al sustituir Ideogram, lleva al nuevo flujo el titular aprobado y una descripción de su posición. Midjourney encaja si necesitas replantear el ambiente del cartel, dejando la rotulación precisa para el editor. Recraft sirve para crear ilustraciones de marca reutilizables. Verifica que el montaje final conserve la jerarquía del título y permita corregir fecha y lugar.',
          },
          {
            name: 'Recraft',
            fit: 'Crear recursos gráficos reutilizables del evento',
            why: 'Prefiérelo si el cartel debe compartir motivos con otras piezas del evento. Define un estilo común para ilustraciones o iconos y exporta los vectores para ajustar trazados y grosores. Su ventaja es preparar recursos reutilizables, no resolver por sí solo la dirección artística o la rotulación.',
            switch:
              'Si reemplazas Recraft, identifica qué recursos necesitas seguir editando, por ejemplo un icono de puesto del mercado. Midjourney puede ayudarte a explorar otra dirección visual e Ideogram a integrar el título en un cartel. Antes de trasladar el trabajo, comprueba cómo conservarás la edición de trazados, la coherencia entre piezas y los derechos de uso.',
          },
        ],
      },
      pt: {
        task: 'Cartaz para evento local',
        decision:
          'Escolha Midjourney quando o cartaz ainda precisar encontrar sua direção visual, explorando referências e variações de composição. Prefira Ideogram quando o título do evento já estiver definido e você quiser comparar como as letras participam da imagem, revisando o texto antes de publicar.',
        trial:
          'Em Midjourney e Ideogram, use o mesmo pedido de cartaz para uma feira de bairro, com o título “Feira da Praça”, ilustração de barracas e cores acolhedoras. Compare o espaço reservado ao título, a leitura em tamanho reduzido e a composição. Confira cada letra e avalie quanto trabalho de edição ainda falta.',
        pitfall:
          'Um título integrado à imagem não substitui informações editáveis. Antes de trocar de ferramenta, simule uma mudança de horário no editor e confira se consegue atualizar o cartaz sem refazer a arte.',
        products: [
          {
            name: 'Midjourney',
            fit: 'Exploração da direção visual',
            why: 'Prefira Midjourney para decidir a atmosfera do evento antes de fechar o cartaz. Acrescente uma referência de estilo, compare composições e varie a proposta mais promissora. O ganho está na exploração visual, deixando a tipografia precisa para o editor.',
            switch:
              'Ao sair de Midjourney, leve a descrição do tema e a direção visual escolhida como ponto de partida. Em Ideogram, teste o título “Feira da Praça” dentro da composição. Em Recraft, desenvolva motivos reutilizáveis para a identidade. Confira a coerência entre as peças e revise as letras antes de substituir o processo.',
          },
          {
            name: 'Ideogram',
            fit: 'Título integrado à composição',
            why: 'Escolha Ideogram quando a decisão principal for como o título ocupa o cartaz. Informe uma chamada curta e sua posição, depois compare tratamentos tipográficos. Diferentemente da exploração de referências ou dos vetores reutilizáveis, esse fluxo exige revisar cada letra gerada.',
            switch:
              'Se substituir Ideogram, separe o título e as informações do evento da imagem antes de reorganizar o trabalho. Midjourney serve para explorar outra direção artística, com lettering preciso aplicado depois no editor. Recraft atende aos elementos vetoriais recorrentes. Teste a remontagem do cartaz e confira a leitura do título no tamanho de divulgação.',
          },
          {
            name: 'Recraft',
            fit: 'Elementos gráficos para reutilização',
            why: 'Opte por Recraft quando o cartaz precisar compartilhar ilustrações e ícones com outras peças do evento. Defina um estilo comum, exporte os vetores e refine traços no editor. A prioridade passa da imagem única para elementos reutilizáveis, com revisão dos direitos de uso.',
            switch:
              'Ao trocar Recraft, guarde os vetores já exportados e escolha um motivo, como uma barraca, para comparar a continuidade visual. Midjourney ajuda a repensar a direção artística, enquanto Ideogram permite explorar o título integrado. Confira como preservar os elementos editáveis no editor e se os direitos de uso atendem ao projeto.',
          },
        ],
      },
    },
  },
  {
    slugs: ['elevenlabs', 'murf-ai', 'google-cloud-text-to-speech'],
    copy: {
      en: {
        task: 'Localized demo voiceovers',
        decision:
          'Choose ElevenLabs when your localized demo needs script revisions and voice auditions around acronyms and pauses. Choose Murf when that demo also needs to exercise an agent’s spoken replies and caller transcription, rather than focus primarily on a narrated walkthrough.',
        trial:
          'Use the same localized paragraph in ElevenLabs and Murf, including a sample line such as “Open CRM. Wait for confirmation. Select API settings.” Compare acronym pronunciation, the pause after confirmation, and delivery against the screen action. Revise the punctuation once, regenerate both, and check whether previously acceptable wording still sounds right.',
        pitfall:
          'A punctuation fix for one pause can also change delivery elsewhere in the sentence. Before switching, regenerate a representative corrected paragraph and listen to the full passage, not just the repaired acronym.',
        products: [
          {
            name: 'ElevenLabs',
            fit: 'Script-led localized tutorial narration',
            why: 'Pick ElevenLabs to audition several voices on the same translated paragraph before narrating the demo. Adjust delivery and shorten sentences around awkward acronyms. This suits script-focused revision, while Murf more directly addresses an agent conversation workflow.',
            switch:
              'When replacing ElevenLabs, move a corrected script paragraph with its acronyms and punctuation intact. Try Murf if the next demo needs spoken agent responses and caller transcription. Try Google Cloud Text-to-Speech for API-generated narration with Gemini-TTS delivery prompts. Check pronunciation and pause placement again rather than assuming the script transfers unchanged.',
          },
          {
            name: 'Murf',
            fit: 'Localized conversational agent demonstrations',
            why: 'Choose Murf when the product demonstration includes callers speaking and an agent replying. Connect its speech-to-text and text-to-speech APIs to test that exchange. For a narration-only demo, this conversational workflow may be more integration than the task calls for.',
            switch:
              'If replacing Murf for a prerecorded walkthrough, take one agent response containing a troublesome acronym into ElevenLabs and audition narration voices. Google Cloud Text-to-Speech fits an API-based speech output alternative. Check how caller transcription will be handled separately, since neither alternative’s supplied description establishes a replacement for that part of your workflow.',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'API narration with prompted delivery',
            why: 'Pick Google Cloud Text-to-Speech when your revision process submits text through an API and selects language and voice there. With Gemini-TTS, describe the desired pace and tone in prompts. You will still need to listen for acronym pronunciation and pauses.',
            switch:
              'When moving away from Google Cloud Text-to-Speech, preserve a sample script alongside its delivery prompt as a reference. Use ElevenLabs to audition voices and revise script delivery, or Murf when the demo becomes conversational. Check how each handles the intended pacing, since a Gemini-TTS prompt is not an established transferable control.',
          },
        ],
      },
      zh: {
        task: '产品演示配音选型',
        decision:
          '需要先试听同段文案的不同声音，再调整多语言演示旁白的表达，选 ElevenLabs。若演示还要接入语音代理，让用户边说边得到回应，选 Murf。只做固定旁白时，别把实时对话能力当作反复修稿更方便的依据。',
        trial:
          '给 ElevenLabs 和 Murf 使用同一段示例文案“打开 API 设置。稍等，再选择 CRM。”前者试听不同声音，后者通过语音生成接口输出。逐项听缩写读法、句间停顿和语气，再仅修改标点并重新生成，比较修正是否到位，以及未改文字的表达是否变化。',
        pitfall:
          '文字只改一处，重新生成后的其他句子也可能听起来不同。切换前，用同一段文案连续试改标点和缩写，检查停顿、读法及前后衔接，别只试听修改位置。',
        products: [
          {
            name: 'ElevenLabs',
            fit: '先选声线再细调的多语言旁白',
            why: '若主要工作是把产品脚本做成多语言旁白，可先让不同声音朗读同一段，再调整表达。相比围绕代理对话接入的 Murf，这更贴近先试听后定稿的流程，但缩写和陌生名称仍需逐项听审。',
            switch:
              '替换 ElevenLabs 时，先带走含缩写、停顿标记的定稿文案，并保留原旁白作听审参照。Murf 适合同时转向语音代理交互的项目，Google Cloud Text-to-Speech 适合通过接口提交文本并尝试提示控制。分别重测缩写和修稿后的衔接，不要假定原来的标点会产生相同效果。',
          },
          {
            name: 'Murf',
            fit: '兼顾代理问答的产品语音演示',
            why: '当产品演示需要用户开口提问、代理生成语音回应时，选 Murf，把语音识别与语音生成接口接进同一交互流程。若只是反复修订固定旁白，这些对话能力不应代替对缩写读法和停顿的实际检查。',
            switch:
              '从 Murf 转出时，先区分固定讲解稿与实时问答内容，例如单独迁移介绍 API 设置的旁白。ElevenLabs 可用于同段文案的声音试听，Google Cloud Text-to-Speech 可用于接口生成及表达提示控制。若仍保留语音代理，要另行确认来电转写环节如何衔接，不能只检查生成的声音。',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: '通过接口反复提交文案的配音流程',
            why: '若团队希望通过接口提交修订文本，并明确选择语言和声音，可考虑 Google Cloud Text-to-Speech。使用 Gemini-TTS 时，还可用自然语言提示调整语速、语气与情绪，不过提示是否改善缩写和停顿，仍要靠同稿试听判断。',
            switch:
              '替换 Google Cloud Text-to-Speech 时，把文案和表达要求分开保存，例如将“语速放缓”与含 CRM 的句子分别记录。ElevenLabs 适合重新试听声线并调整旁白表达，Murf 适合扩展到实时语音问答。迁移时重新验证提示要求如何落实，不要直接照搬原提示并默认效果一致。',
          },
        ],
      },
      'zh-tw': {
        task: '產品示範 配音在地化',
        decision:
          '如果工作重點是把產品示範稿做成多語配音，並反覆調整縮寫與停頓，選 ElevenLabs，先用同一段稿試聽不同聲音。若示範還要呈現使用者開口提問、代理即時回答的流程，選 Murf，其語音合成與辨識 API 更貼近對話需求，但仍須另外確認旁白的語氣與節奏。',
        trial:
          '拿同一份繁體中文示範稿測試 ElevenLabs 與 Murf，例如「開啟 API 設定。確認 SKU，再按儲存。」先用 ElevenLabs 試聽幾種聲音，再透過 Murf 的語音合成 API 送出相同文字。逐項聽 API 與 SKU 的讀法、句號後的停頓，以及最後指令是否清楚。接著只修改縮寫寫法，再只調整標點，比較每輪修正是否連帶改變其他句子的節奏。',
        pitfall:
          '縮寫寫法改得更好念，也可能讓旁白與畫面上的字樣難以對照。換工具前，把字幕、介面標籤與實際配音一起核對，確認觀眾聽到名稱時仍能找到對應操作。',
        products: [
          {
            name: 'ElevenLabs',
            fit: '多語示範旁白的試聲與修稿',
            why: '當主要工作是替既有示範稿挑聲音、調整表達方式，優先選 ElevenLabs。先拿包含縮寫與操作指令的一段稿試聲，再處理整份旁白。比起對話串接或以 API 提交文字，這條路更著重試聽，但陌生名稱仍需逐一核對。',
            switch:
              '若要替換 ElevenLabs，先搬一段已修好的中文旁白稿，保留縮寫寫法與標點作為基準。需要把示範延伸成語音問答時，可評估 Murf 的合成與辨識 API。若想透過 API 提交旁白，並用文字描述語速與語氣，可試 Google Cloud Text-to-Speech 的 Gemini-TTS。兩者都應重聽專有名詞，別假定原本的停頓會直接保留。',
          },
          {
            name: 'Murf',
            fit: '包含即時語音問答的產品展示',
            why: '若產品示範需要讓觀眾看見語音代理接收問題並開口回答，選 Murf，把語音辨識與合成 API 接入同一段展示流程。相較於只製作固定旁白，這更貼近互動情境，但必須分開檢查縮寫的辨識文字與合成讀法。',
            switch:
              '若要從 Murf 改做固定示範旁白，先取出一段代理回答文字，連同曾辨識錯誤的縮寫一起測試。ElevenLabs 適合用同段稿挑選聲音並調整表達，Google Cloud Text-to-Speech 則適合繼續透過 API 提交文字，並以 Gemini-TTS 提示控制語氣。兩者提供的資料都未涵蓋這裡的語音辨識需求，若仍保留問答流程，需另行確認辨識端安排。',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: '以文字提示反覆調整旁白語氣',
            why: '當你希望透過 API 提交示範稿，並把「放慢語速、語氣平穩」這類要求寫成自然語言提示，可選 Google Cloud Text-to-Speech 的 Gemini-TTS。這種流程適合反覆修改表達要求，但提示是否讓縮寫與停頓符合畫面，仍要靠試聽確認。',
            switch:
              '若要替換 Google Cloud Text-to-Speech，先保留原稿與 Gemini-TTS 的語氣提示，例如「步驟說慢一點，提醒處保持平穩」。轉到 ElevenLabs 時，用同段稿重新試聲與調整表達，不要直接假定提示可沿用。若改用 Murf 展示即時問答，則把操作說明改成代理回答，另測使用者說出縮寫後的辨識結果，以及回答時的發音。',
          },
        ],
      },
      ko: {
        task: '제품 시연 내레이션 현지화',
        decision:
          '제품 시연 원고에서 여러 목소리를 비교하고 문장별 전달 방식을 다듬으려면 ElevenLabs를 고르세요. 반면 시연이 사용자의 말을 듣고 답하는 음성 에이전트까지 이어진다면 Murf가 맞습니다. 고정된 설명을 반복 수정하는 작업인지, 입력에 따라 대화가 달라지는 작업인지 먼저 구분하면 선택이 쉬워집니다.',
        trial:
          'ElevenLabs와 Murf에 같은 예시 문장인 ‘API 설정을 엽니다. 잠시 확인한 뒤, 저장을 누르세요’를 넣어 비교하세요. ElevenLabs에서는 목소리를 바꿔 듣고 문장부호를 수정하세요. Murf에서는 음성 합성 API로 응답을 생성하세요. 두 결과의 API 발음, 문장 사이 쉼, 화면 동작과의 일치를 확인하고, 같은 문장을 고친 뒤 다시 들어 수정 범위도 비교하세요.',
        pitfall:
          '약어를 또렷하게 읽도록 원고를 바꾸면 화면에 표시된 용어와 내레이션 표현이 달라질 수 있습니다. 도구를 옮기기 전에 약어 표기별 결과를 들어 보고, 자막과 원고에서 어떤 표기를 유지할지 함께 정하세요.',
        products: [
          {
            name: 'ElevenLabs',
            fit: '고정된 시연 원고의 목소리와 전달 방식 조정',
            why: '원고가 정해진 제품 시연에서 같은 문단을 여러 목소리로 들어 보고 고르려면 ElevenLabs를 선택하세요. 문장을 짧게 나누고 문장부호를 바꾸며 쉼을 조정하는 흐름에 맞습니다. 다만 낯선 제품명과 약어는 별도로 듣고 확인해야 하며, 대화형 입력 처리가 목적이라면 Murf와 비교해야 합니다.',
            switch:
              'ElevenLabs를 교체한다면 약어와 쉼이 들어간 승인 원고 한 문단을 먼저 옮기세요. Murf는 시연을 음성 에이전트로 확장해 사용자의 발화를 받아 답할 때 검토하고, Google Cloud Text-to-Speech는 API에 텍스트를 보내거나 Gemini-TTS에 전달 방식 지시를 넣을 때 살펴보세요. 기존 목소리와 같은 인상을 전제하지 말고, 발음과 쉼을 다시 확인하세요.',
          },
          {
            name: 'Murf',
            fit: '사용자 발화를 받아 응답하는 대화형 시연',
            why: '제품 시연에 사용자의 질문을 듣고 음성으로 답하는 장면이 있다면 Murf를 고르세요. 음성 인식과 음성 합성 API를 에이전트에 연결하는 흐름이 핵심입니다. 반대로 정해진 내레이션만 반복 수정한다면, 목소리 비교 중심의 ElevenLabs가 작업 목적에 더 가까울 수 있습니다.',
            switch:
              'Murf에서 옮길 때는 먼저 사용자 발화 인식과 응답 음성 생성 중 무엇을 유지할지 나누세요. 예를 들어 ‘API 설정을 알려줘’라는 질문에 대한 응답 원고를 ElevenLabs로 옮기면 고정 내레이션의 목소리를 비교할 수 있습니다. Google Cloud Text-to-Speech는 응답 텍스트를 API로 읽히는 후보입니다. 어느 쪽이든 기존 음성 인식 연결까지 대체되는 것으로 보지 말고 별도로 확인하세요.',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'API 기반 내레이션 생성과 전달 지시 반복 수정',
            why: '원고를 API로 보내고 언어와 목소리를 선택하는 제작 흐름이라면 Google Cloud Text-to-Speech를 검토하세요. Gemini-TTS에서는 자연어 지시로 속도와 어조, 감정 표현을 조정할 수 있습니다. 다만 지시만으로 약어 발음이나 화면에 맞는 쉼이 정해진다고 기대하지 말고 수정본을 다시 들어야 합니다.',
            switch:
              'Google Cloud Text-to-Speech를 대체한다면 원고뿐 아니라 사용한 전달 지시도 함께 정리하세요. 예를 들어 ‘차분하게 읽고 저장 안내 전에 쉬기’라는 지시를 ElevenLabs의 전달 방식 조정과 문장부호 수정으로 비교해 보세요. Murf는 같은 설명을 대화형 에이전트의 응답으로 제공할 때 검토할 후보입니다. 기존 지시가 그대로 적용되는지 가정하지 말고 약어, 쉼, 응답 연결을 각각 확인하세요.',
          },
        ],
      },
      ja: {
        task: '製品デモの日本語ナレーション選び',
        decision:
          '原稿を読み上げる製品デモで、声を聞き比べながら略語の読みや間を整えたいならElevenLabsが候補です。Murfは、完成した動画用のナレーションよりも、視聴者の発話を文字起こしし、音声で応答する対話型デモを作る場合に選びましょう。修正のたびに原稿をAPIへ送る運用を考えているなら、Google Cloud Text-to-Speechも比較対象になります。',
        trial:
          'ElevenLabsとMurfに、同じ日本語原稿「APIを接続します。設定を確認してから、実行してください」を渡して比較します。ElevenLabsでは複数の声を試し、Murfでは音声合成APIで読み上げます。APIの読み方、文の切れ目、操作画面を見せる間を確認し、句読点だけ直して再生成します。修正箇所以外の話し方も変わっていないか、元の音声と聞き比べましょう。',
        pitfall:
          '句読点で聞きやすくなっても、画面操作に必要な長さの間が取れるとは限りません。乗り換え前に、略語を含む修正版を実際のデモ映像に合わせ、説明が次の操作に重ならないか確認しましょう。',
        products: [
          {
            name: 'ElevenLabs',
            fit: '声を比較して仕上げる原稿型デモ',
            why: '対話機能の組み込みより、翻訳済みの原稿を自然に聞かせる作業を優先するなら候補です。同じ段落で声を聞き比べ、短い文と句読点で話し方を調整できます。ただし、略語や固有名詞の読みは、修正後も耳で確認する前提で選びましょう。',
            switch:
              'ElevenLabsから移るなら、略語の読みを直した段落と、間を調整した原稿を比較用に残しましょう。Murfは発話の文字起こしと音声応答を備える対話型デモ向けです。Google Cloud Text-to-Speechは原稿をAPIへ送り、話す速さや口調を指示したい場合の候補です。どちらも、元の声や間がそのまま引き継がれると考えず、映像との同期を確かめてください。',
          },
          {
            name: 'Murf',
            fit: '質問に音声で答える対話型デモ',
            why: '決まった説明を流すだけでなく、利用者の質問を受けて話すデモなら選ぶ理由があります。音声認識と音声合成のAPIを接続し、発話の文字起こしと応答を組み込めます。一方、完成動画の読み上げだけが目的なら、その接続作業が必要かを先に見極めましょう。',
            switch:
              'Murfを置き換える際は、質問の文字起こしと回答の読み上げを別々に整理しましょう。たとえばAPIの接続方法を答える原稿を取り出し、ElevenLabsでは声と読み方を比較します。Google Cloud Text-to-SpeechではAPI経由の生成と口調の指示を試せます。ただし、どちらへ移る場合も、Murfで担っていた音声認識をどう維持するか確認が必要です。',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'API経由で修正原稿を再生成する運用',
            why: '原稿の修正をAPI経由の生成作業につなげたい場合に向いています。言語と声を選び、Gemini-TTSでは自然言語で速さや口調、感情表現を指示できます。声を試聴して選ぶ作業や音声対話の構築とは分けて考え、指示が略語や間にどう反映されるか確認しましょう。',
            switch:
              'Google Cloud Text-to-Speechから移行するなら、日本語原稿に加え、速さや口調について送っていた指示も残しましょう。ElevenLabsでは同じ段落を複数の声で試し、句読点による調整を比較できます。Murfは質問を聞き取って返答するデモへ広げる場合に検討できます。既存の指示が同じように効くとは限らないため、修正前後の読みと映像への収まりを確かめてください。',
          },
        ],
      },
      fr: {
        task: 'Voix off de démonstration',
        decision:
          'Choisissez ElevenLabs pour localiser une démonstration à partir du script et comparer plusieurs voix avant les corrections. Préférez Murf si cette démonstration doit devenir une conversation avec un agent, car son parcours associe synthèse vocale et transcription plutôt que narration seule.',
        trial:
          'Dans ElevenLabs et Murf, utilisez le même extrait, « Ouvrez le tableau de bord CRM. Ensuite, activez SSO. » Comparez la prononciation des sigles, la pause entre les étapes et le ton dans la langue cible. Modifiez ensuite uniquement la dernière phrase et vérifiez si son raccord avec la première reste naturel.',
        pitfall:
          'Une correction de ponctuation peut modifier le rythme au-delà du passage visé. Avant de changer d’outil, faites régénérer un extrait corrigé et écoutez aussi la phrase précédente pour repérer les ruptures.',
        products: [
          {
            name: 'ElevenLabs',
            fit: 'Narration localisée avec retouches du script',
            why: 'Retenez ElevenLabs pour auditionner plusieurs voix sur un paragraphe contenant vos sigles, puis ajuster le texte et son interprétation. Ce parcours convient à une narration préparée, mais les noms inhabituels et le rythme demandent une écoute attentive.',
            switch:
              'Si vous quittez ElevenLabs, conservez le script validé et un relevé des pauses attendues. Testez Murf lorsque les explications deviennent des réponses d’agent avec transcription des interlocuteurs. Pour une narration envoyée par API, examinez Google Cloud Text-to-Speech et vérifiez avec Gemini-TTS si les consignes de débit préservent les raccords après correction.',
          },
          {
            name: 'Murf',
            fit: 'Démonstration transformée en échange vocal',
            why: 'Choisissez Murf si le public doit poser des questions pendant la démonstration et recevoir des réponses vocales. Reliez les API de transcription et de synthèse à votre agent. Pour une simple voix off, ce parcours ajoute une intégration à évaluer.',
            switch:
              'Pour remplacer Murf dans une démonstration devenue linéaire, reprenez une réponse représentative comme script. ElevenLabs permet de comparer plusieurs voix sur ce passage. Google Cloud Text-to-Speech convient à un envoi du texte par API. Vérifiez séparément le devenir de la transcription, car ces usages décrits ne remplacent pas toute la conversation.',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'Narration par API avec consignes expressives',
            why: 'Préférez Google Cloud Text-to-Speech pour envoyer votre texte par API et choisir langue et voix. Avec Gemini-TTS, formulez des consignes de débit et de ton. Leur effet sur les sigles et les pauses reste à vérifier sur vos passages corrigés.',
            switch:
              'En quittant Google Cloud Text-to-Speech, transférez le script et les intentions de débit plutôt que de supposer les consignes réutilisables telles quelles. Dans ElevenLabs, auditionnez le passage le plus délicat avec plusieurs voix. Envisagez Murf pour un agent conversationnel et vérifiez alors la transcription des sigles prononcés par les utilisateurs.',
          },
        ],
      },
      de: {
        task: 'Produktdemo mit Abkürzungen lokalisieren',
        decision:
          'Wähle ElevenLabs, wenn du eine übersetzte Produktdemo abschnittsweise einsprechen lassen und Stimmen sowie Sprechweise am Skript vergleichen möchtest. Murf passt eher, wenn dieselben Inhalte als gesprochene Antworten eines dialogfähigen Agenten dienen sollen und du dafür Sprachsynthese und Transkription per API verbinden willst.',
        trial:
          'Verwende in ElevenLabs und Murf denselben Beispielsatz „Öffne die API. Warte kurz. Prüfe dann den CSV-Export.“ Vergleiche die Aussprache beider Abkürzungen, die Pause nach dem ersten Satz und den Anschluss an den nächsten Bildschirmschritt. Ändere anschließend nur „CSV-Export“ zu „Datenexport“ und prüfe, ob Sprechweise und Übergänge beim erneuten Erzeugen zusammenpassen.',
        pitfall:
          'Eine Textkorrektur kann auch die Sprechdauer verändern und dadurch nachfolgende Bildschirmaktionen vom Kommentar lösen. Prüfe vor dem Wechsel einen korrigierten Abschnitt samt Übergängen im tatsächlichen Demovideo, nicht nur als einzelne Hörprobe.',
        products: [
          {
            name: 'ElevenLabs',
            fit: 'Skriptbasierte Demo mit gezielten Sprechkorrekturen',
            why: 'Wähle ElevenLabs für einen redaktionellen Ablauf, bei dem du mehrere Stimmen am selben Absatz anhörst und anschließend die Sprechweise anpasst. Kürzere Sätze und Satzzeichen helfen bei der zeitlichen Abstimmung, verlangen bei wiederholten Korrekturen aber erneutes Gegenhören.',
            switch:
              'Übertrage beim Ersetzen von ElevenLabs zunächst einen Absatz mit Abkürzungen und einer bewusst gesetzten Pause. Google Cloud Text-to-Speech passt für eine API-basierte Erzeugung mit Sprachvorgaben über Gemini-TTS, Murf für Agentendialoge mit Transkription. Prüfe jeweils Aussprache, Pausen und den Aufwand, eine kleine Textänderung erneut ins Video einzupassen.',
          },
          {
            name: 'Murf',
            fit: 'Demo-Inhalte als gesprochene Agentenantworten',
            why: 'Greife zu Murf, wenn deine lokalisierten Demo-Inhalte auch in einem Sprachagenten verwendet werden sollen. Verbinde Sprachsynthese und Spracherkennung über die APIs und prüfe Antworten im Gespräch. Für einen reinen Videokommentar steht damit eine dialogorientierte Integration im Vordergrund statt der Skriptabnahme.',
            switch:
              'Nimm beim Wechsel von Murf eine typische Agentenantwort als festes Demoskript mit. ElevenLabs eignet sich zum Stimmenvergleich und zur Anpassung der Sprechweise, Google Cloud Text-to-Speech zur API-basierten Ausgabe mit Sprachvorgaben über Gemini-TTS. Kläre vorher, ob du die bisherige Transkription weiterhin brauchst, und prüfe Abkürzungen sowie Pausen im neuen Ablauf.',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'Wiederholte Demo-Ausgabe über eine API',
            why: 'Nutze Google Cloud Text-to-Speech, wenn du korrigierte Skriptfassungen über eine API einreichen und Stimme sowie Sprache gezielt auswählen möchtest. Mit Gemini-TTS formulierst du Tempo, Ton und Ausdruck als Sprachvorgaben. Ob diese zur Bildschirmführung passen, musst du nach jeder relevanten Änderung nachhören.',
            switch:
              'Übernimm beim Ablösen von Google Cloud Text-to-Speech einen korrigierten Skriptabschnitt samt deinen Vorgaben für Tempo und Ausdruck. In ElevenLabs vergleichst du Stimmen und passt die Sprechweise an, während Murf bei gesprochenen Agentenantworten mit Transkription passt. Prüfe, wie du die bisherigen Vorgaben überträgst und ob die neue Aufnahme zur Demo passt.',
          },
        ],
      },
      ru: {
        task: 'Локализация озвучки демонстрации',
        decision:
          'Выбирайте ElevenLabs, если локализуете демонстрацию продукта по готовому сценарию и хотите сравнить голоса на одном абзаце перед записью. Murf выбирайте, если демонстрация включает разговорного агента, которому нужно озвучивать ответы и распознавать речь собеседника через API, а не только читать подготовленный текст.',
        trial:
          'Для ElevenLabs и Murf возьмите одинаковый фрагмент, например «Откройте CRM. Затем включите API и дождитесь ответа». В ElevenLabs сравните несколько голосов, в Murf проверьте озвучивание через API. Прослушайте произношение сокращений, паузу между предложениями и интонацию инструкции. Затем одинаково измените пунктуацию и выясните, насколько удобно повторять исправления в каждом процессе.',
        pitfall:
          'Правка пунктуации ради паузы может изменить интонацию всей фразы, а не только нужного места. Перед переходом проверьте исправленный абзац целиком и отдельно прослушайте сокращения рядом с границами предложений.',
        products: [
          {
            name: 'ElevenLabs',
            fit: 'Подготовленная многоязычная озвучка демонстрации',
            why: 'Выбирайте его для заранее написанного сценария, когда важнее подобрать голос и подачу, чем подключить разговорного агента. Сравните один абзац разными голосами, затем корректируйте пунктуацию и длину предложений. Произношение сокращений всё равно проверяйте на слух.',
            switch:
              'При замене ElevenLabs перенесите пробный абзац с названиями функций и сокращениями, а не весь сценарий сразу. Murf рассмотрите для демонстрации диалога с распознаванием реплик пользователя, Google Cloud Text-to-Speech для подачи текста через API и управления подачей через Gemini-TTS. Проверьте произношение, паузы и объём повторной работы после одной текстовой правки.',
          },
          {
            name: 'Murf',
            fit: 'Демонстрация диалога с голосовым агентом',
            why: 'Предпочтите Murf, если локализованная демонстрация должна не просто звучать, а показывать обмен репликами с агентом. Подключите синтез и распознавание речи через API. Для линейного ролика такой процесс добавляет интеграционную работу, поэтому сначала оцените необходимость разговорного сценария.',
            switch:
              'Если заменяете Murf ради обычной закадровой дорожки, перенесите текст ответа агента с сокращением API в отдельный пробный сценарий. ElevenLabs подойдёт для сравнения голосов и правки подачи, Google Cloud Text-to-Speech для озвучивания через API с инструкциями Gemini-TTS. Отдельно проверьте, чем будет обеспечено распознавание входящей речи, если диалог остаётся частью демонстрации.',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'Озвучивание через API с инструкциями подачи',
            why: 'Выбирайте этот вариант, когда сценарий уже поступает через API, а темп и тон удобнее задавать словами в Gemini-TTS. Сначала проверьте небольшой фрагмент с сокращениями. Такой способ требует настройки запросов и прослушивания результата, а не только редактирования текста.',
            switch:
              'При переходе с Google Cloud Text-to-Speech сохраните пробный текст и словесную инструкцию о темпе, затем проверьте, как воспроизвести нужную подачу в другом процессе. ElevenLabs рассмотрите для подбора голоса на одном абзаце, Murf для разговорного агента с распознаванием речи. Не предполагайте, что инструкции Gemini-TTS перенесутся напрямую, сравните паузы после одинаковой правки сценария.',
          },
        ],
      },
      es: {
        task: 'Locución localizada de demostraciones',
        decision:
          'Elige ElevenLabs si vas a pulir una demostración grabada mediante pruebas de voces y ajustes del guion. Elige Murf si esa demostración también debe servir para probar un agente que transcriba preguntas y genere respuestas habladas mediante sus API.',
        trial:
          'Prueba ElevenLabs y Murf con el mismo texto, «Abre CRM. Después, activa API y espera». Usa la variante regional que necesites y comprueba cómo pronuncian las siglas, dónde hacen las pausas y qué cambia al corregir una frase. Repite la corrección y escucha también la frase anterior para detectar diferencias de entrega.',
        pitfall:
          'Una corrección de puntuación puede mejorar una pausa sin resolver la pronunciación de una sigla. Antes de cambiar de herramienta, compara el guion original con otro que escriba su lectura deseada.',
        products: [
          {
            name: 'ElevenLabs',
            fit: 'Demostraciones grabadas con ajustes de guion',
            why: 'Escógelo para comparar varias voces sobre el mismo párrafo antes de narrar la demostración completa. Puedes trabajar la entrega con frases cortas y puntuación, aunque tendrás que volver a escuchar las siglas tras cada corrección.',
            switch:
              'Si sustituyes ElevenLabs, lleva un párrafo aprobado con sus siglas y pausas. Prueba en Google Cloud Text-to-Speech si las instrucciones de Gemini-TTS reproducen el ritmo buscado. Reserva Murf para una demostración con preguntas y respuestas habladas. Comprueba la pronunciación y la continuidad entre fragmentos antes de migrar el guion.',
          },
          {
            name: 'Murf',
            fit: 'Demostraciones de agentes con conversación',
            why: 'Elígelo cuando la demostración deba incluir preguntas del público y respuestas habladas del agente. Conecta sus API de transcripción y síntesis para ensayar ese intercambio, a cambio de incorporar una integración que una narración fija no necesita.',
            switch:
              'Si dejas Murf para producir una locución fija, mueve primero el texto de una respuesta representativa. ElevenLabs encaja para audicionar voces y pulir el guion. Google Cloud Text-to-Speech sirve para generar la narración mediante API. Verifica aparte qué solución conservará la transcripción si todavía necesitas recibir preguntas habladas.',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'Locuciones mediante API con dirección expresiva',
            why: 'Úsalo si prefieres enviar el guion mediante API y dirigir ritmo, tono y expresión con instrucciones para Gemini-TTS. Frente a audicionar voces para cada ajuste, permite plantear correcciones como indicaciones, cuya interpretación debes comprobar al escuchar.',
            switch:
              'Si reemplazas Google Cloud Text-to-Speech, conserva el guion y las indicaciones de ritmo como referencia. En ElevenLabs, prueba voces con el párrafo que más correcciones recibe. Murf encaja si pasas a una demostración conversacional. Comprueba que las pausas y siglas se mantienen sin asumir que las instrucciones se trasladan directamente.',
          },
        ],
      },
      pt: {
        task: 'Locução localizada de demonstrações',
        decision:
          'Escolha ElevenLabs quando a demonstração partir de um roteiro e exigir comparar vozes, ajustar a interpretação e revisar trechos. Prefira Murf quando a fala fizer parte de um agente conversacional, com respostas geradas e transcrição, não apenas de uma narração gravada.',
        trial:
          'Use no ElevenLabs e no Murf o mesmo trecho de demonstração, como “Abra o CRM. Depois, confirme a API”. No ElevenLabs, compare vozes e revise a pontuação. No Murf, gere a resposta pela API. Confira pronúncia das siglas, pausa entre ações e consistência após corrigir apenas uma frase.',
        pitfall:
          'Uma correção de pontuação pode melhorar a pausa sem resolver a pronúncia da sigla. Antes de trocar, gere novamente o trecho corrigido e confira também a ligação com as frases vizinhas.',
        products: [
          {
            name: 'ElevenLabs',
            fit: 'Demonstração narrada com revisões de roteiro',
            why: 'Prefira ElevenLabs para escolher a voz ouvindo o mesmo parágrafo e ajustar a interpretação antes de narrar a demonstração completa. O foco fica na revisão editorial do roteiro, não na integração de uma conversa com transcrição.',
            switch:
              'Ao substituir ElevenLabs, leve um trecho com siglas e pausas já revisadas. Murf faz sentido se a demonstração virar um agente com respostas faladas e transcrição. Google Cloud Text-to-Speech atende à geração por API. Confira se a nova voz mantém a pronúncia desejada depois das correções.',
          },
          {
            name: 'Murf',
            fit: 'Demonstração falada de agente conversacional',
            why: 'Escolha Murf quando a demonstração precisar mostrar um agente ouvindo o usuário e respondendo por voz. Conecte as APIs de transcrição e síntese nesse fluxo. Para uma locução fixa, isso desloca o trabalho para uma integração que talvez não seja necessária.',
            switch:
              'Se estiver saindo do Murf para produzir uma narração fixa, transfira uma resposta representativa para o roteiro. ElevenLabs permite comparar vozes nesse parágrafo. Google Cloud Text-to-Speech serve à síntese via API, com orientação de expressão no Gemini-TTS. Confira separadamente como atender à transcrição caso a conversa continue necessária.',
          },
          {
            name: 'Google Cloud Text-to-Speech',
            fit: 'Locução por API com orientação de expressão',
            why: 'Prefira Google Cloud Text-to-Speech quando as correções da demonstração passarem por uma integração de síntese. Se usar Gemini-TTS, descreva ritmo, tom e expressão em linguagem natural. O trabalho se concentra no texto e nas instruções, em vez da audição comparativa de vozes.',
            switch:
              'Para substituir Google Cloud Text-to-Speech, leve o texto e uma descrição do ritmo pretendido, como uma pausa após apresentar a sigla CRM. ElevenLabs cabe na escolha de voz e no ajuste de interpretação. Murf se encaixa na conversa com transcrição. Verifique como reproduzir essas orientações sem presumir equivalência entre controles.',
          },
        ],
      },
    },
  },
  {
    slugs: ['capcut', 'davinci-resolve', 'kdenlive'],
    copy: {
      en: {
        task: 'Portrait tutorial editing',
        decision:
          'Choose CapCut when turning screen footage into a portrait tutorial mainly involves trimming, automatic captions and readable line breaks. Choose DaVinci Resolve when the tutorial needs multiple timelines, color refinement or detailed audio work, and subtitle handling can be checked before committing.',
        trial:
          'Use the same screen recording explaining how to rename a folder in CapCut and DaVinci Resolve. Make a portrait cut, then check whether menus remain readable. Attempt the same subtitle correction, changing “new folder” to “project folder.” Save, close and reopen each project, checking edit positions, caption wording and line breaks.',
        pitfall:
          'A rendered video does not establish that the editable project will reopen correctly. Before switching, reopen a saved copy with its source footage available and verify the final cut and subtitle revisions.',
        products: [
          {
            name: 'CapCut',
            fit: 'Quick portrait cuts with automatic captions',
            why: 'Pick CapCut when your screen tutorial needs a short edit and automatic captions rather than a broader finishing workflow. Trim the recording, correct interface names and adjust caption breaks, while checking that the portrait framing leaves essential controls visible.',
            switch:
              'Before leaving CapCut, keep the original recording and note a corrected caption beside its edit point. DaVinci Resolve fits a move toward multiple timelines and audio finishing, while Kdenlive fits separate SRT revision. Check whether your edits and subtitle wording must be rebuilt rather than assuming the project transfers intact.',
          },
          {
            name: 'DaVinci Resolve',
            fit: 'Tutorial finishing across multiple timelines',
            why: 'Choose DaVinci Resolve when assembling tutorial versions across multiple timelines matters alongside color and audio refinement. Build the cuts, then finish sound in Fairlight. For a simple caption-led portrait clip, first check whether that broader workflow earns its extra steps.',
            switch:
              'When replacing DaVinci Resolve, take one finished tutorial section and its original screen recording as a reference. CapCut fits a shorter portrait edit with automatic captions, while Kdenlive suits timing an existing SRT. Check framing, audio edits and caption revisions in a reopened destination project before moving the remaining work.',
          },
          {
            name: 'Kdenlive',
            fit: 'Timeline editing with separate SRT delivery',
            why: 'Pick Kdenlive when subtitle revisions arrive as an SRT and you need to align them with screen actions on the timeline. Adjust caption boundaries after cuts and export the subtitle file separately, accepting a workflow centered on imported captions rather than automatic generation.',
            switch:
              'Before replacing Kdenlive, export the revised SRT and retain the source recording, then use a caption near the ending as a sync reference. CapCut fits automatic caption creation and portrait adaptation, while DaVinci Resolve fits broader finishing. Check subtitle reuse in either destination and reopen the saved project to verify timing.',
          },
        ],
      },
      zh: {
        task: '竖屏教程剪辑选购',
        decision:
          '如果你要把录屏快速剪成竖屏教程，主要工作是删掉停顿、生成字幕并修改断句，选 CapCut。如果还要整理多条时间线、细调画面颜色和混音，选 DaVinci Resolve，但应先确认这些处理是否值得增加操作环节。',
        trial:
          '两款都用同一段包含菜单操作、产品名称和数字的录屏，剪成相同的竖屏教程。逐项检查关键按钮是否被裁掉、字幕是否挡住操作位置，再修改同一句字幕并调整断句。保存工程、关闭后重新打开，核对剪切点、字幕修订和素材关联是否保留，最后对照导出画面。',
        pitfall:
          '导出视频看起来正常，不代表以后还能继续修改。切换前先保留原始录屏、工程和字幕文件，再从实际存放位置重开工程，检查素材关联与字幕修订记录是否符合交接需求。',
        products: [
          {
            name: 'CapCut',
            fit: '以字幕修订为主的竖屏录屏教程',
            why: '当教程主要需要裁剪录屏、适配竖屏和生成字幕时，优先用 CapCut。先围绕操作步骤删减，再按语音停顿调整字幕换行，并校正名称和数字。相比另外两款，这条流程更贴近短视频整理，但复杂后期需求仍要另行评估。',
            switch:
              '准备替换 CapCut 时，拿一段已经改过字幕的教程试迁移，保留原始录屏并记录断句。需要多时间线、调色和混音时试 DaVinci Resolve，需要沿时间线细调 SRT 时试 Kdenlive。分别检查字幕能否继续修改，以及重开工程后裁切位置和素材关联是否一致，不要只比较导出成片。',
          },
          {
            name: 'DaVinci Resolve',
            fit: '需要画面与声音细修的教程工程',
            why: '当录屏教程还包含需要统一颜色的镜头，或需要更细致的声音处理时，选 DaVinci Resolve。先组织时间线，再处理调色与 Fairlight 混音。它适合把多项后期集中在同一流程，但若只剪短片和改字幕，应衡量额外操作是否必要。',
            switch:
              '离开 DaVinci Resolve 前，选一段含调色、声音调整和字幕的教程作为对照，保留工程与原素材。若后续主要做竖屏短片，可试 CapCut；若重点是维护独立 SRT，可试 Kdenlive。检查新流程需要重做哪些画面和声音处理，并验证字幕修改后保存、重开及导出的结果。',
          },
          {
            name: 'Kdenlive',
            fit: '已有 SRT 的教程字幕校时',
            why: '手上已有 SRT，且经常剪掉操作等待时间时，可选 Kdenlive，把字幕导入字幕轨后逐段对齐语音停顿。相较自动生成字幕或集中处理复杂后期，这条流程更适合维护独立字幕文件，但每次剪辑后都要复查片尾同步。',
            switch:
              '替换 Kdenlive 时，带上原始录屏和修订后的 SRT，选一段删过停顿的内容核对时间。想改为生成字幕并适配竖屏，可试 CapCut；需要多时间线、调色和混音，可试 DaVinci Resolve。先检查各自如何接续现有字幕，尤其确认换行、起止时间及重开工程后的可编辑状态。',
          },
        ],
      },
      'zh-tw': {
        task: '直式教學剪輯選擇',
        decision:
          '若你要把螢幕錄影剪成直式教學，主要工作是裁切畫面、產生字幕並修改斷行，選 CapCut。若還要整理多條時間軸，接著調色與混音，選 DaVinci Resolve，但先用樣片確認字幕修改流程與專案重開是否符合需求。',
        trial:
          '在 CapCut 與 DaVinci Resolve 匯入同一段螢幕錄影，例如包含開啟設定、輸入數值與停頓解說的片段。各自剪成直式畫面，檢查操作位置是否被裁掉，將同一句字幕改正名稱並重新斷行。儲存、關閉再開啟專案，確認剪點、字幕文字與時間位置保留，最後預覽字幕是否擋住介面按鈕。',
        pitfall:
          '成片看起來正常，不代表時間軸能接續修改。切換工具前，先保留原始錄影與專案，實際重開並修改片尾字幕，再確認輸出結果，別只檢查已匯出的影片。',
        products: [
          {
            name: 'CapCut',
            fit: '以直式裁切與字幕修訂為主的教學短片',
            why: '當工作集中在剪短螢幕錄影、調整直式構圖與修正自動字幕時，優先選 CapCut。先校正功能名稱和數字，再按語意調整斷行。若後續還要細做調色或混音，則應比較其他工具的完整流程，而非只看字幕處理。',
            switch:
              '若要離開 CapCut，先保留原始錄影與修訂後字幕文字，例如設定名稱和數值的校正版。需要多條時間軸、調色與混音時，試用 DaVinci Resolve。若重點是逐句對時並另存 SRT，試用 Kdenlive。不要假設專案能直接沿用，先查核字幕搬移方式與重開後的剪點。',
          },
          {
            name: 'DaVinci Resolve',
            fit: '剪輯後仍需調色與混音的教學製作',
            why: '如果直式教學不只需要裁切，還要整理多條時間軸、調整色彩並在 Fairlight 處理聲音，選 DaVinci Resolve。這條工作流程涵蓋較多後製環節，但字幕修訂與直式畫面檢查仍須實際試做，不能用功能範圍取代操作確認。',
            switch:
              '若準備離開 DaVinci Resolve，先挑一段已完成調色與混音的教學，保留原始素材並記下剪點。只想縮短直式剪輯和自動字幕流程，可比較 CapCut。需要沿時間軸修訂既有 SRT，可比較 Kdenlive。切換前確認哪些調整需要重做，並測試字幕修改後能否存檔重開。',
          },
          {
            name: 'Kdenlive',
            fit: '已有 SRT 並需逐句校正時間的教學影片',
            why: '手上已有 SRT，而且主要問題是剪輯後字幕與解說錯位時，選 Kdenlive。把字幕匯入字幕軌，在停頓處逐句調整起訖時間，再檢查片尾並另存 SRT。這個選擇著重既有字幕校時，不應當成自動產生字幕的替代方案。',
            switch:
              '若要替換 Kdenlive，先帶走原始錄影與修訂後的 SRT，例如已對齊操作停頓的字幕段落。想改用自動字幕並調整直式構圖，可試 CapCut，但要確認既有文字如何沿用。需要多時間軸、調色和混音，可試 DaVinci Resolve，並檢查字幕匯入、片尾同步與專案重開。',
          },
        ],
      },
      ko: {
        task: '세로형 튜토리얼 편집 도구 선택',
        decision:
          '화면 녹화에서 필요한 부분을 추리고 자동 자막과 세로 화면 구성을 빠르게 다듬으려면 CapCut을 선택하세요. 여러 타임라인을 조립하면서 색상과 음향까지 함께 정리하려면 DaVinci Resolve를 고르세요. 이번 작업에서는 완성 영상의 모양뿐 아니라 자막 수정 후 타임라인을 다시 열어 이어서 작업하는 과정도 비교하는 편이 좋습니다.',
        trial:
          'CapCut과 DaVinci Resolve에 같은 화면 녹화 원본과 같은 자막 수정 문안을 준비하세요. 동일한 설명 구간을 잘라 세로 화면으로 구성하고, 메뉴 글자가 읽히는지와 자막이 조작 위치를 가리는지 확인하세요. CapCut에서는 자동 자막의 용어와 줄바꿈을 고치고, DaVinci Resolve에서는 같은 문안을 반영하는 절차를 확인하세요. 각각 저장하고 닫았다가 다시 열어 컷 위치와 수정 내용이 유지되는지도 비교하세요.',
        pitfall:
          '내보낸 영상이 정상이어도 편집을 이어갈 준비가 끝난 것은 아닙니다. 도구를 바꾸기 전에 원본 파일을 보관한 상태에서 프로젝트를 다시 열고, 자막 수정 내용과 마지막 구간의 음성 싱크가 그대로인지 확인하세요.',
        products: [
          {
            name: 'CapCut',
            fit: '자동 자막 중심의 세로형 설명 영상',
            why: '화면 녹화의 불필요한 부분을 자르고 자동 자막을 출발점으로 삼아 설명 영상을 정리할 때 고르세요. 말이 끊기는 지점에 맞춰 줄바꿈을 고친 뒤 세로 화면을 미리 보는 흐름이 적합합니다. 다만 메뉴 이름과 숫자는 직접 대조해야 하며, 색상과 음향을 세밀하게 다루는 작업이라면 DaVinci Resolve와 비교하세요.',
            switch:
              'CapCut을 떠난다면 수정한 메뉴 이름이 포함된 짧은 구간과 원본 녹화를 먼저 옮겨 시험하세요. DaVinci Resolve는 여러 타임라인을 구성하고 색상과 음향을 다듬는 쪽에, Kdenlive는 SRT 자막을 타임라인에서 맞추는 쪽에 적합합니다. 기존 프로젝트가 그대로 넘어간다고 가정하지 말고, 자막 전달 방법과 컷 재구성에 필요한 작업을 확인한 뒤 저장한 타임라인을 다시 열어보세요.',
          },
          {
            name: 'DaVinci Resolve',
            fit: '색상과 음향까지 정리하는 튜토리얼 편집',
            why: '설명 구간을 여러 타임라인으로 조립한 뒤 색상을 다듬고 Fairlight에서 음향까지 정리하려면 선택하세요. 필요한 경우 Fusion의 노드 기반 효과 작업도 같은 편집 흐름에서 진행할 수 있습니다. 반면 이번 목표가 짧은 세로 영상과 자막 수정에 집중된다면, CapCut의 자동 자막 중심 흐름과 실제 작업 단계를 비교하세요.',
            switch:
              'DaVinci Resolve를 대체하려면 색상이나 음향 조정이 들어간 설명 구간을 기준으로 필요한 작업을 먼저 분리하세요. CapCut에서는 짧게 자르고 자동 자막을 수정하는 흐름을, Kdenlive에서는 별도 SRT를 맞추고 다시 내보내는 흐름을 시험하세요. 기존 효과와 음향 설정이 옮겨진다고 가정하지 말고, 필요한 결과를 재현할 수 있는지와 저장 후 타임라인을 다시 열 수 있는지 확인하세요.',
          },
          {
            name: 'Kdenlive',
            fit: '별도 SRT 수정과 자막 싱크 점검',
            why: '이미 준비한 SRT를 가져와 음성의 쉼에 맞춰 자막 시작과 끝을 조정하고, 수정본을 별도 파일로 남기려면 선택하세요. 영상 컷을 바꾼 뒤 뒤쪽 구간의 싱크까지 확인하는 작업에 잘 맞습니다. 다만 자동 자막 생성부터 시작하려는 경우에는 CapCut과 준비 과정을 비교하고, 색상과 음향 작업 비중도 따져보세요.',
            switch:
              'Kdenlive에서 다른 도구로 옮길 때는 수정한 SRT와 해당 화면 녹화를 함께 보관하세요. CapCut은 자동 자막으로 다시 시작해 용어와 줄바꿈을 다듬을 때, DaVinci Resolve는 타임라인 구성과 색상 및 음향 작업을 넓힐 때 검토하세요. 두 도구에서 기존 SRT를 어떻게 활용할지 먼저 확인하고, 컷 변경 뒤 마지막 자막의 싱크와 프로젝트 재열기를 시험하세요.',
          },
        ],
      },
      ja: {
        task: '縦型 チュートリアル 編集',
        decision:
          '画面録画から縦型の説明動画を作り、自動字幕を直しながら短くまとめたいならCapCutを選びます。複数のタイムラインを組み、色や音声まで調整して仕上げたいならDaVinci Resolveが候補です。今回は字幕の修正だけでなく、保存した編集内容を開き直して続きを扱えるかも選ぶ基準にします。',
        trial:
          '同じ画面録画をCapCutとDaVinci Resolveに読み込み、操作手順が完結する同じ区間を縦型に編集します。例として「設定を開き、表示倍率を125％にします」という説明部分を使い、文字の誤り、改行、発話とのずれ、画面端の操作項目が隠れないかを確認します。字幕を修正して保存し、閉じてから開き直し、修正内容とカット位置が残っているかを比べます。',
        pitfall:
          '字幕だけを確認すると、縦型への切り抜きで必要な操作箇所が消えたことを見落としがちです。乗り換え前に、字幕を表示した状態で操作対象が読めるか、素材の保存場所を変えても編集を再開できるかを確かめます。',
        products: [
          {
            name: 'CapCut',
            fit: '自動字幕から短い縦型解説を作る',
            why: '画面録画の不要部分を切り、自動字幕をたたき台にして説明を整えたい場合に選びます。発話の切れ目で改行し、名称や数値を直してから表示位置を確認する流れに向いています。色や音声の細かな仕上げより、短い動画の構成と字幕修正を優先する選択です。',
            switch:
              'CapCutから移るなら、字幕を修正した操作説明の一区間を使い、再編集に必要な素材と文言を移せるか試します。DaVinci Resolveは複数のタイムラインや色、音声まで扱いたい場合、KdenliveはSRT字幕の時刻を追い込みたい場合に検討します。字幕の受け渡し方法と、保存後に開き直した際の配置や同期を確認してください。',
          },
          {
            name: 'DaVinci Resolve',
            fit: '構成と色と音声をまとめて仕上げる',
            why: '操作説明を複数のタイムラインで組み立て、映像の色や説明音声も調整したいときに選びます。Fairlightで音声を整えてから納品用ファイルを書き出す流れを取れます。自動字幕を起点に短くまとめることが主目的なら、必要な編集工程が増えすぎないか見極めたいところです。',
            switch:
              'DaVinci Resolveを置き換えるなら、音声を調整済みの説明区間を例に、移行先で必要な調整を再現する手間を確認します。CapCutは自動字幕と縦型への編集を中心に進めたい場合、KdenliveはSRTを別ファイルで管理したい場合の候補です。既存タイムラインをそのまま扱えるとは考えず、素材、カット位置、字幕修正をどこまで引き継げるか試してください。',
          },
          {
            name: 'Kdenlive',
            fit: 'SRT字幕の修正と同期を管理する',
            why: '用意したSRTを字幕トラックに読み込み、操作説明の発話に合わせて表示の開始と終了を詰めたい場合に選びます。カット後に末尾の同期を確認し、字幕を別のSRTとして書き出す運用ができます。自動字幕の生成より、既存字幕を見直して受け渡す作業を重視する人向けです。',
            switch:
              'Kdenliveから移るなら、間の長い発話を含むSRTと対応する画面録画を用意し、字幕の時刻と改行が保たれるか確認します。CapCutは自動字幕から縦型動画を組み直したい場合、DaVinci Resolveは構成に加えて色や音声も仕上げたい場合に検討します。SRTの読み込み方と、保存後に再び編集できる状態を個別に確かめてください。',
          },
        ],
      },
      fr: {
        task: 'Montage de tutoriels verticaux',
        decision:
          'Choisissez CapCut pour raccourcir une capture d’écran commentée, adapter le cadrage vertical et corriger des sous-titres automatiques. Préférez DaVinci Resolve si le tutoriel demande plusieurs timelines, des ajustements de couleur et un mixage audio avant de préparer les exports.',
        trial:
          'Dans CapCut et DaVinci Resolve, montez la même capture d’écran avec une introduction parlée et une démonstration. Recadrez pour le portrait, puis vérifiez la lisibilité du pointeur et des menus. Testez la correction d’un nom dans les sous-titres. Enregistrez, fermez et rouvrez chaque projet pour contrôler coupes, cadrage et texte.',
        pitfall:
          'Un export vidéo réussi ne garantit pas une reprise confortable du montage. Avant de changer, rouvrez une copie du projet et vérifiez que les médias restent accessibles et les sous-titres modifiables.',
        products: [
          {
            name: 'CapCut',
            fit: 'Tutoriel vertical avec sous-titres automatiques',
            why: 'Retenez CapCut lorsque le travail consiste surtout à couper les hésitations, adapter la capture au portrait et reprendre les sous-titres générés. Vérifiez toutefois que ce cadrage conserve les détails utiles de l’interface avant de poursuivre.',
            switch:
              'Pour remplacer CapCut, prenez une capture source et une liste de corrections de sous-titres comme dossier témoin. DaVinci Resolve convient à une reprise avec plusieurs timelines et un travail audio plus poussé. Kdenlive sert plutôt au recalage d’un SRT existant. Vérifiez les possibilités de transfert sans présumer que le projet suivra.',
          },
          {
            name: 'DaVinci Resolve',
            fit: 'Tutoriel structuré avec finition audiovisuelle',
            why: 'Choisissez DaVinci Resolve pour assembler plusieurs timelines, harmoniser les couleurs et travailler la voix dans Fairlight avant livraison. Cette organisation se justifie si ces étapes comptent réellement, plutôt que pour un simple recadrage accompagné de corrections textuelles.',
            switch:
              'Si vous quittez DaVinci Resolve, testez la reconstruction d’un passage comprenant une coupe et un ajustement audio. CapCut répond au besoin de format vertical et de sous-titres automatiques. Kdenlive convient au montage avec recalage SRT. Contrôlez séparément le rendu sonore, les textes et la réouverture, sans supposer le transfert des traitements.',
          },
          {
            name: 'Kdenlive',
            fit: 'Révision précise de sous-titres SRT',
            why: 'Privilégiez Kdenlive lorsque vous disposez déjà d’un SRT à synchroniser avec la démonstration. Ajustez les entrées et sorties sur la timeline, puis exportez les sous-titres séparément. Ce parcours suppose de préparer ou récupérer le fichier texte en amont.',
            switch:
              'Pour remplacer Kdenlive, conservez la capture originale et exportez le SRT révisé. CapCut devient pertinent si vous souhaitez repartir de sous-titres automatiques et adapter le portrait. DaVinci Resolve répond à une finition couleur et audio plus travaillée. Testez la reprise des corrections et la synchronisation après les dernières coupes.',
          },
        ],
      },
      de: {
        task: 'Hochkanttutorial aus Bildschirmaufnahmen schneiden',
        decision:
          'Wähle CapCut, wenn du deine Bildschirmaufnahme zum kurzen Hochkanttutorial schneiden und automatisch erzeugte Untertitel anschließend korrigieren möchtest. Nimm DaVinci Resolve, wenn du mehrere Schnittfassungen auf getrennten Timelines bearbeiten und zusätzlich Farbe sowie Ton verfeinern willst. Plane dabei die Untertitelprüfung ausdrücklich ein.',
        trial:
          'Schneide in CapCut und DaVinci Resolve dieselbe Bildschirmaufnahme mit dem Beispielsatz „Öffne Projekt Atlas und trage 25 ein“. Prüfe im Hochkantbild die Lesbarkeit des gezeigten Menüs. Korrigiere vorhandene Untertitel an Namen, Zahl und Sprechpause. Speichere beide Projekte, öffne sie erneut und kontrolliere Schnittpositionen, Textänderungen und den letzten Untertiteleinsatz.',
        pitfall:
          'Ein fertiges Video belegt nicht, dass die Timeline später weiterbearbeitbar bleibt. Öffne vor dem Wechsel eine gespeicherte Projektkopie mit den benötigten Quelldateien und prüfe ausdrücklich, ob Untertitel weiterhin änderbar sind.',
        products: [
          {
            name: 'CapCut',
            fit: 'Kurzes Hochkanttutorial mit automatisch erzeugten Untertiteln',
            why: 'Greife zu CapCut, wenn du zuerst kürzen, das Hochkantformat anpassen und danach automatisch erzeugte Untertitel überarbeiten willst. Prüfe Fachbegriffe und Zeilenumbrüche selbst. Gegenüber den anderen liegt der Schwerpunkt hier auf dem kurzen, plattformgerecht vorbereiteten Clip.',
            switch:
              'Wenn du CapCut ersetzt, nimm die ursprüngliche Bildschirmaufnahme und eine Liste deiner Untertitelkorrekturen mit. DaVinci Resolve passt für getrennte Schnittfassungen mit anschließender Farbkorrektur und Tonmischung. Kdenlive passt für eine vorhandene SRT-Datei auf der Timeline. Prüfe vorab, welche Texte übertragbar sind und ob dein neues Projekt nach erneutem Öffnen bearbeitbar bleibt.',
          },
          {
            name: 'DaVinci Resolve',
            fit: 'Mehrere Schnittfassungen mit Farbkorrektur und Tonmischung',
            why: 'Wähle DaVinci Resolve, wenn du aus derselben Bildschirmaufnahme mehrere Fassungen aufbauen und anschließend Farbe sowie Sprachton bearbeiten möchtest. Nutze dafür getrennte Timelines und Fairlight. Für den reinen Kurzclip mit Untertitelkorrekturen ist dieser umfassendere Ablauf nicht immer nötig.',
            switch:
              'Beim Ablösen von DaVinci Resolve sichere beispielsweise die Bildschirmquelldatei und notiere die Schnittpunkte deiner Hochkantfassung. CapCut eignet sich zum erneuten Kürzen mit automatischer Untertitelerzeugung. Kdenlive kommt infrage, wenn du Untertitel als SRT weiterbearbeiten möchtest. Prüfe dabei Bildausschnitt, Ton und Untertitel separat, statt eine vollständige Übernahme der Timeline vorauszusetzen.',
          },
          {
            name: 'Kdenlive',
            fit: 'Vorhandene SRT-Untertitel nach dem Schnitt synchronisieren',
            why: 'Nimm Kdenlive, wenn bereits eine SRT-Datei vorliegt und du deren Einsätze direkt zur Bildschirmaufnahme ausrichten willst. Kontrolliere Sprechpausen und exportiere die überarbeiteten Untertitel separat. Anders als bei CapCuts automatischer Erzeugung steht hier die Arbeit am vorhandenen Text im Vordergrund.',
            switch:
              'Wenn du Kdenlive verlassen möchtest, exportiere etwa die korrigierte SRT-Datei und behalte die Bildschirmaufnahme separat. CapCut passt, wenn du Untertitel lieber neu automatisch erzeugen und anschließend abgleichen willst. DaVinci Resolve passt für mehrere Schnittfassungen mit Farbkorrektur und Tonmischung. Teste die Untertitelübernahme und öffne das Zielprojekt erneut, bevor du weiterarbeitest.',
          },
        ],
      },
      ru: {
        task: 'Монтаж вертикального видеоурока',
        decision:
          'Выбирайте CapCut, если нужно быстро сократить запись экрана до вертикального урока и поправить автоматически созданные субтитры. DaVinci Resolve стоит выбрать, когда урок требует нескольких монтажных версий, работы с цветом и отдельного сведения звука, а не только обрезки и оформления текста.',
        trial:
          'Возьмите одну запись экрана с объяснением, названием программы и числом в речи. В CapCut и DaVinci Resolve соберите одинаковый вертикальный фрагмент. Проверьте читаемость интерфейса после кадрирования, исправление названия в субтитрах и совпадение текста с паузами. Сохраните проекты, закройте редакторы и проверьте, сохранились ли монтаж и правки после повторного открытия.',
        pitfall:
          'Субтитры могут совпадать с речью до сокращения записи, но расходиться после удаления пауз. Перед переходом проверьте начало и конец урока, а также возможность снова изменить текст после открытия проекта.',
        products: [
          {
            name: 'CapCut',
            fit: 'Короткий вертикальный урок с автосубтитрами',
            why: 'Выбирайте CapCut, когда основная работа состоит в сокращении записи, вертикальном кадрировании и исправлении автосубтитров. Расставьте переносы по речевым паузам и проверьте текст с учётом элементов управления платформы. Для нескольких монтажных версий и отдельного сведения звука рассмотрите DaVinci Resolve.',
            switch:
              'При замене CapCut возьмите исходную запись и список исправлений названий в субтитрах. В DaVinci Resolve проверьте сборку нескольких версий урока и работу со звуком. Kdenlive рассмотрите для правок отдельного SRT на монтажной шкале. До переноса всего урока выясните, какие элементы придётся собрать заново и сохранятся ли правки после повторного открытия.',
          },
          {
            name: 'DaVinci Resolve',
            fit: 'Урок с несколькими монтажными версиями',
            why: 'Выбирайте DaVinci Resolve, если из записи нужно собрать несколько монтажных версий, затем уточнить цвет и свести голос в Fairlight. Это объединяет этапы подготовки урока, но для задачи, ограниченной вертикальным кадрированием и автосубтитрами, сначала стоит сравнить удобство с CapCut на коротком фрагменте.',
            switch:
              'Если уходите из DaVinci Resolve, перенесите для пробы исходный фрагмент урока и перечень нужных склеек. CapCut проверьте на вертикальном кадрировании и исправлении автоматически полученного текста. Kdenlive используйте для проверки работы с готовым SRT. Сравните расположение склеек, синхронизацию после сокращений и состояние проекта после закрытия и повторного открытия.',
          },
          {
            name: 'Kdenlive',
            fit: 'Монтаж урока с отдельным SRT',
            why: 'Выбирайте Kdenlive, когда субтитры уже подготовлены в SRT и важно подгонять начало и конец реплик к голосу прямо на монтажной шкале. После сокращения записи перепроверьте финальные реплики и выгрузите отдельный SRT. Такой процесс предполагает работу с готовым текстом, а не получение автосубтитров.',
            switch:
              'Заменяя Kdenlive, возьмите запись и экспортированный SRT с исправленной терминологией. В CapCut сравните автосубтитры с этим текстом и проверьте переносы в вертикальном кадре. DaVinci Resolve рассмотрите для нескольких монтажных версий, цвета и сведения. Отдельно проверьте способ переноса субтитров, совпадение последних реплик с голосом и сохранность изменений после открытия проекта.',
          },
        ],
      },
      es: {
        task: 'Tutorial vertical con subtítulos',
        decision:
          'Elige CapCut si buscas recortar la grabación de pantalla como tutorial vertical y corregir subtítulos automáticos. Opta por DaVinci Resolve cuando el montaje necesite varias líneas de tiempo y quieras trabajar también el color y la mezcla de audio antes de entregar.',
        trial:
          'Usa en ambos la misma grabación de pantalla, con una pausa y un nombre propio. Recorta el mismo tramo y prepara el encuadre vertical. Revisa cómo corriges ese nombre y los saltos de línea. Guarda, cierra y vuelve a abrir cada proyecto para comprobar cortes, encuadre y conservación de las revisiones.',
        pitfall:
          'Un vídeo exportado no demuestra que puedas recuperar las revisiones de subtítulos. Antes de cambiar, conserva el proyecto y los archivos originales, y comprueba qué correcciones siguen siendo editables al reabrirlo.',
        products: [
          {
            name: 'CapCut',
            fit: 'Recorte vertical con corrección de subtítulos',
            why: 'Escógelo para convertir una captura de pantalla en una pieza vertical y revisar subtítulos generados automáticamente. Ajusta nombres, números y saltos según las pausas. Encaja mejor si esa revisión pesa más que trabajar con varias líneas de tiempo o entregar un SRT separado.',
            switch:
              'Si dejas CapCut, conserva la grabación original y una referencia de los subtítulos corregidos. Prueba DaVinci Resolve si necesitas varias líneas de tiempo, color y mezcla de audio. Considera Kdenlive para ajustar y exportar un SRT. Comprueba cómo trasladar las correcciones y si puedes reabrir el montaje sin perderlas.',
          },
          {
            name: 'DaVinci Resolve',
            fit: 'Montaje con revisión de imagen y sonido',
            why: 'Elígelo cuando el tutorial forme parte de un montaje con varias líneas de tiempo y necesites refinar color o mezclar audio antes de entregar. Frente a las otras opciones, ese recorrido tiene más sentido si esas tareas justifican dedicar atención adicional a comprobar los subtítulos.',
            switch:
              'Al sustituir DaVinci Resolve, lleva la captura original y una referencia de los cortes del tutorial. CapCut encaja si priorizas formato vertical y subtítulos automáticos. Kdenlive sirve si quieres sincronizar un SRT y entregarlo aparte. Verifica cómo conservar el encuadre y qué ajustes de color o audio tendrás que revisar.',
          },
          {
            name: 'Kdenlive',
            fit: 'Revisión temporal de subtítulos SRT',
            why: 'Prefiérelo cuando ya tengas un SRT y necesites ajustar cada entrada sobre la línea de tiempo, especialmente después de recortar la pantalla. Su ventaja para este flujo es revisar sincronía y exportar los subtítulos aparte, en lugar de priorizar su generación automática.',
            switch:
              'Si reemplazas Kdenlive, guarda el SRT revisado junto con la grabación original. En CapCut, prueba el flujo de subtítulos automáticos y contrasta nombres y pausas con esa referencia. DaVinci Resolve encaja si amplías el montaje con color y audio. Comprueba cómo trasladar los subtítulos y si mantienen la sincronía tras los cortes.',
          },
        ],
      },
      pt: {
        task: 'Edição de tutorial vertical',
        decision:
          'Escolha CapCut para transformar a gravação de tela em um tutorial vertical com legendas automáticas revisadas no próprio fluxo de edição. Prefira DaVinci Resolve quando o tutorial exigir várias linhas do tempo, ajustes de cor e trabalho de áudio antes da entrega.',
        trial:
          'Use a mesma gravação de tela no CapCut e no DaVinci Resolve, incluindo uma pausa e um nome de ferramenta. Faça cortes iguais e ajuste o enquadramento vertical. Confira a leitura dos menus e a revisão das legendas. Salve, feche e reabra cada projeto para verificar cortes, textos e vínculo com a mídia.',
        pitfall:
          'Um vídeo exportado não comprova que o projeto continuará editável. Antes de trocar, reabra a linha do tempo com os arquivos originais disponíveis e confira se as revisões de legenda permanecem acessíveis.',
        products: [
          {
            name: 'CapCut',
            fit: 'Tutorial vertical com legendas automáticas',
            why: 'Prefira CapCut quando a prioridade for cortar a demonstração, adaptar o formato vertical e corrigir legendas automáticas. Revise nomes de comandos e quebras nas pausas, conferindo se o enquadramento mantém legíveis os detalhes da tela.',
            switch:
              'Ao sair do CapCut, leve a gravação original e uma cópia do vídeo com as legendas revisadas para comparação. DaVinci Resolve cabe no acabamento de cor e áudio. Kdenlive atende ao ajuste de um SRT disponível. Confira como preservar as correções e reconstruir os cortes antes de abandonar o projeto.',
          },
          {
            name: 'DaVinci Resolve',
            fit: 'Tutorial com montagem e acabamento separados',
            why: 'Escolha DaVinci Resolve para organizar versões do tutorial em várias linhas do tempo e depois refinar cor e áudio. Esse fluxo favorece acabamento por etapas, mas exige conferir separadamente a revisão das legendas e a leitura no recorte vertical.',
            switch:
              'Se deixar o DaVinci Resolve, use um trecho com corte, ajuste de cor e fala como referência. CapCut faz sentido para uma versão vertical com legendas automáticas. Kdenlive cabe quando houver SRT para sincronizar. Verifique o que precisa ser refeito e reabra o projeto de destino antes de migrar tudo.',
          },
          {
            name: 'Kdenlive',
            fit: 'Tutorial com revisão de arquivo SRT',
            why: 'Prefira Kdenlive quando você já tiver um SRT e precisar acertar entradas e saídas das legendas junto aos cortes. A exportação separada ajuda a revisar esse arquivo, mas pede uma checagem de sincronismo no fim do tutorial.',
            switch:
              'Ao substituir Kdenlive, preserve o SRT revisado e teste uma passagem próxima ao último corte. CapCut serve para refazer o fluxo com legendas automáticas, conferindo as correções existentes. DaVinci Resolve atende à montagem e ao acabamento. Antes da mudança, confirme como manter o sincronismo e retomar a edição das legendas.',
          },
        ],
      },
    },
  },
  {
    slugs: ['figma', 'pixso', 'excalidraw'],
    copy: {
      en: {
        task: 'Mobile onboarding design handoff',
        decision:
          'Choose Figma AI when your onboarding sketch needs an interaction prototype before component refinement. Choose Pixso when the screens are already taking shape and you want to refine reusable layouts, connect the journey, and prepare specifications for developer review.',
        trial:
          'Use the same example in Figma AI and Pixso, a mobile onboarding flow with welcome, account details, and confirmation screens. Describe the interaction in Figma Make, then connect equivalent screens in Pixso. Check whether reviewers can follow the intended sequence, record their comments, and inspect small-screen layouts and keyboard navigation separately.',
        pitfall:
          'A shared prototype or exported sketch does not establish how unfinished states should behave. Before switching tools, check that reviewer comments identify the relevant screen and that unresolved interactions remain visible in the handoff.',
        products: [
          {
            name: 'Figma AI',
            fit: 'Exploring onboarding interactions before refining screens',
            why: 'Pick Figma AI over Pixso or Excalidraw when the main uncertainty is how onboarding should behave. Describe an interaction in Figma Make, share the working prototype for feedback, and refine components afterward, with separate checks for edge cases.',
            switch:
              'When replacing Figma AI, use an account-details interaction as the migration check. Pixso fits rebuilding the screens with reusable components and connecting them for developer review. Excalidraw fits revisiting the underlying sequence. Check which behaviors need rebuilding and carry reviewer comments into an explicit list of unresolved decisions.',
          },
          {
            name: 'Pixso',
            fit: 'Refining onboarding screens for developer review',
            why: 'Choose Pixso when the onboarding sequence is settled enough to invest in layouts and reusable components. Connect the screens, then share specifications and code references with developers. This favors screen-level refinement over Figma AI’s prompt-led exploration or Excalidraw’s rough flow mapping.',
            switch:
              'If replacing Pixso, take a welcome-screen specification and its onward transition as a sample. Figma AI fits exploring a different interaction before refining components, while Excalidraw fits discussing changes to the journey. Check how layout decisions, component expectations, and developer questions will be preserved rather than assuming the prototype carries them.',
          },
          {
            name: 'Excalidraw',
            fit: 'Sketching the onboarding sequence before screen design',
            why: 'Use Excalidraw when reviewers need to agree on onboarding steps before detailed interfaces distract from the discussion. Attach arrows to step boxes so connections follow rearrangements. Keep the editable file alongside a review PNG, then move toward screen design elsewhere.',
            switch:
              'When moving beyond Excalidraw, retain the .excalidraw file and use its account-creation branch as a reference. Figma AI fits trying that branch as a working interaction, while Pixso fits designing its screens and preparing developer references. Check that arrows, reviewer decisions, and unresolved branches are represented in the new work.',
          },
        ],
      },
      zh: {
        task: '移动端注册引导设计',
        decision:
          '如果注册引导的交互还没想清楚，选 Figma AI，用描述生成原型，让同事先评审操作路径。如果页面结构已经明确，需要复用组件整理界面，并向开发交付设计规格和代码参考，选 Pixso。草图阶段则可先用 Excalidraw 对齐步骤。',
        trial:
          '给 Figma AI 和 Pixso 使用同一份示例需求，用户填写手机号、输入验证码，再进入欢迎页。前者用描述制作原型，后者搭建页面并连接交互。请同事分别走完流程，检查返回后去向、空输入提示、小屏布局和键盘导航，再记录修改意见能否准确对应到具体页面与状态。',
        pitfall:
          '可点击的原型不代表交接信息已经齐全。切换前挑一个验证码错误状态，核对目标工具中是否仍能看清提示内容、返回路径，以及需要交给开发的状态说明。',
        products: [
          {
            name: 'Figma AI',
            fit: '先验证注册交互再细化界面',
            why: '当团队争论的是注册步骤如何衔接，而不是按钮样式时，先用 Figma Make 把交互描述变成原型，分享给同事走查。相比先画流程或逐屏整理布局，这条路径更适合讨论操作体验，但组件细化和边界状态仍要另行检查。',
            switch:
              '替换 Figma AI 时，先把手机号填写、验证码错误和欢迎页的状态说明整理出来。在 Pixso 中重建页面连接，适合继续整理组件并交接开发。若只需重新讨论步骤，则用 Excalidraw 画框连线。迁移前核对错误后的返回路径，不要只搬正常流程的截图。',
          },
          {
            name: 'Pixso',
            fit: '整理注册界面并交接开发',
            why: '当注册路径已获认可，接下来要统一页面布局并让开发核对实现细节时，选 Pixso。用可复用组件整理界面，再连接原型、分享设计规格和代码参考。相比草图讨论或提示生成原型，这更贴近交接工作，但需要先把各个页面状态定义清楚。',
            switch:
              '离开 Pixso 前，选验证码页面作为样本，整理组件用法、错误提示和页面去向。若转向 Figma AI，可用这些说明验证新的交互想法，但要检查原有布局要求是否保留。若转向 Excalidraw，则只迁移步骤与分支，设计规格和代码参考仍需另外留存供开发查阅。',
          },
          {
            name: 'Excalidraw',
            fit: '共同梳理注册步骤与分支',
            why: '当大家还在讨论是否需要某个注册步骤时，先选 Excalidraw，用方框表示页面、箭头表示去向，移动方框时连线会跟随。它适合先把流程关系讲清楚，再导出 PNG 收集评审意见，但不能把这张流程图当成可操作原型或完整交接材料。',
            switch:
              '替换 Excalidraw 时，保留可编辑的 .excalidraw 文件，并把验证码失败分支标注清楚。需要让同事实际走一遍交互，可在 Figma AI 中按流程描述制作原型。准备细化界面并交接开发，则转到 Pixso。两条路径都要核对箭头表达的条件，避免重建页面时遗漏异常分支。',
          },
        ],
      },
      'zh-tw': {
        task: '手機新手引導流程交付',
        decision:
          '想先驗證手機新手引導的操作方式，再和團隊討論，選 Figma AI，用文字描述互動並透過 Figma Make 製作原型。若流程已大致確定，接下來要整理畫面、重用元件並準備開發審閱資料，選 Pixso，把重心放在版面一致性與畫面銜接。',
        trial:
          '兩邊都用「輸入姓名、選擇偏好、完成註冊」作為範例。先在 Figma AI 描述操作並建立原型，再於 Pixso 製作相同畫面並串接。請同一位同事逐步操作，記下返回後的狀態、未填資料的處理、小螢幕顯示與鍵盤導覽，再檢查回饋能否對應到明確畫面及修改項目。',
        pitfall:
          '能點完流程，不代表開發者已理解每個狀態。切換工具前，挑一個未填資料的畫面，請接手者只看交付內容說明處理方式，確認沒有把口頭討論當成交付規格。',
        products: [
          {
            name: 'Figma AI',
            fit: '先試互動再收斂畫面',
            why: '當爭議在操作是否順暢，而不是元件長相時，選 Figma AI。把新手引導的互動寫成提示，透過 Figma Make 做成原型供團隊討論，比先整理完整畫面更切合需求，但仍須另外測試小螢幕與鍵盤操作。',
            switch:
              '離開 Figma AI 前，先整理原型中的畫面、操作條件與待修改回饋。例如把「略過偏好設定」的去向寫清楚，再用 Pixso 細化版面及準備開發審閱資料。若分支仍有爭議，先到 Excalidraw 畫流程，並核對重建後的返回路徑與略過條件，別預設互動能直接沿用。',
          },
          {
            name: 'Pixso',
            fit: '整理元件與開發交付資料',
            why: '當團隊已同意新手引導步驟，需要把草圖整理成可供開發審閱的畫面時，選 Pixso。用可重用元件統一版面，再串接原型並分享設計規格與程式碼參考，代價是仍需自行釐清各畫面的操作條件。',
            switch:
              '替換 Pixso 時，先帶走畫面清單、元件使用方式與尚未解決的回饋。例如要重新驗證偏好選擇的互動，可在 Figma AI 描述操作並製作原型。若要重談步驟順序，改用 Excalidraw 畫分支，同時檢查原有設計規格與程式碼參考中，哪些仍需另行交給開發者。',
          },
          {
            name: 'Excalidraw',
            fit: '共同釐清註冊步驟與分支',
            why: '當大家還在爭論先註冊還是先選偏好時，選 Excalidraw。每個步驟畫一個方框並連上箭頭，移動方框時連線會跟著調整，適合邊討論邊改流程，但這份草圖不能取代可操作的介面原型。',
            switch:
              '從 Excalidraw 往後推進時，保留 .excalidraw 檔供修改，另匯出 PNG 供審閱。例如把「註冊後略過偏好」分支交給 Figma AI 驗證互動，再於 Pixso 整理正式畫面與交付資料。轉換前逐條核對箭頭代表的條件，並把討論回饋對應到畫面，避免草圖中的默契在重建時遺失。',
          },
        ],
      },
      ko: {
        task: '모바일 온보딩 설계',
        decision:
          '가입 과정에서 사용자가 누르는 버튼과 화면 전환을 설명하고 작동하는 시제품으로 확인하려면 Figma AI를 선택하세요. 이미 그린 모바일 화면을 재사용 컴포넌트로 정리하고 개발자에게 명세와 코드 참고 자료를 전달하는 일이 중심이라면 Pixso를 선택하세요. 두 도구의 비교 기준은 초안 생성보다 검토 이후에 남겨야 할 산출물입니다.',
        trial:
          '두 도구에 같은 예시를 적용하세요. 환영 화면에서 이메일을 입력하고 관심사를 고른 뒤 완료하는 모바일 가입 흐름입니다. Figma AI에서는 이 상호작용을 설명해 Figma Make로 시제품을 만들고, Pixso에서는 같은 화면을 구성해 연결하세요. 같은 동료에게 보여 주고 다음 버튼의 목적지, 뒤로 이동한 뒤의 입력 상태, 작은 화면의 내용 잘림을 각각 확인하도록 요청하세요.',
        pitfall:
          '시제품에서 다음 화면으로 넘어간다고 실제 입력 검증이나 상태 유지까지 확인된 것은 아닙니다. 도구를 바꾸기 전에 빈 이메일과 잘못된 입력을 넣어 보고, 동작하지 않는 조건은 검토 의견과 함께 별도로 기록해 두세요.',
        products: [
          {
            name: 'Figma AI',
            fit: '상호작용 설명에서 시작하는 가입 시제품',
            why: '화면 모양보다 가입 단계 사이의 동작을 먼저 합의해야 할 때 고르세요. Figma Make에 상호작용을 설명하고 나온 흐름을 팀에 공유한 뒤 컴포넌트를 다듬는 순서가 맞습니다. 다만 작은 화면과 키보드 이동은 별도 검증 항목으로 남겨야 합니다.',
            switch:
              'Figma AI를 떠난다면 이메일 입력에서 관심사 선택으로 넘어가는 조건과 검토 의견을 먼저 정리하세요. Pixso는 확정한 화면을 재사용 컴포넌트로 다듬고 개발 명세를 검토하는 단계에 맞습니다. Excalidraw는 아직 합의하지 못한 분기와 단계 순서를 다시 그리는 데 쓰세요. 이동할 때는 시제품의 동작과 화면별 의견이 새 작업물에도 빠짐없이 반영됐는지 직접 대조하세요.',
          },
          {
            name: 'Pixso',
            fit: '화면 정리부터 개발 검토까지 이어지는 작업',
            why: '가입 화면의 구성과 반복 요소가 정해졌고 개발 전달 자료까지 준비해야 한다면 선택하세요. 재사용 컴포넌트로 배치를 다듬고 화면을 연결한 다음 명세와 코드 참고 자료를 개발자와 검토할 수 있습니다. 대신 초기 단계 순서를 논의하는 용도라면 화면 정리 작업이 앞설 수 있습니다.',
            switch:
              'Pixso를 교체할 때는 가입 버튼 같은 공통 요소의 사용 화면과 개발자가 남긴 확인 사항을 먼저 모으세요. Figma AI는 입력 조건에 따른 상호작용을 설명하고 시제품으로 살펴볼 때 맞습니다. Excalidraw는 화면 세부 구성을 내려놓고 가입 단계 자체를 재검토할 때 적합합니다. 기존 명세에서 필요한 내용이 빠지지 않았는지 새 검토 자료와 비교하세요.',
          },
          {
            name: 'Excalidraw',
            fit: '가입 단계와 분기를 함께 정리하는 스케치',
            why: '가입 절차의 순서부터 동료와 맞춰야 한다면 먼저 고르세요. 단계마다 상자를 그리고 연결된 화살표로 흐름을 표시하면 상자를 옮기며 구조를 조정할 수 있습니다. 검토용 PNG와 편집용 파일을 따로 남길 수 있지만 실제 화면 상호작용을 확인하는 단계는 다른 도구로 이어가야 합니다.',
            switch:
              'Excalidraw에서 옮길 때는 검토용 PNG만 전달하지 말고 편집 가능한 .excalidraw 파일과 합의한 분기 조건도 보관하세요. Figma AI는 그 조건을 설명해 작동하는 가입 시제품을 만드는 데 맞습니다. Pixso는 화면 배치와 공통 요소를 정리하고 개발 검토로 넘길 때 적합합니다. 상자 사이 화살표가 실제로 어떤 버튼이나 입력 조건을 뜻하는지 전환 전에 확인하세요.',
          },
        ],
      },
      ja: {
        task: 'モバイル登録フローの設計と引き継ぎ',
        decision:
          '登録画面の操作を文章で伝え、動く試作をチームで確かめながら進めたいならFigma AIを選びます。画面構成を再利用可能な部品で整え、画面間の遷移と開発者向けの仕様までまとめたいならPixsoが向いています。最初に確かめたいのが操作のアイデアか、引き継ぐ画面設計かで選ぶと判断しやすくなります。',
        trial:
          'Figma AIとPixsoに、同じ題材として「メール登録からプロフィール入力へ進み、前の画面に戻って修正する」流れを用意します。Figma AIでは操作を文章で指定して試作し、Pixsoでは画面を作って遷移をつなぎます。未入力のまま進む場合、戻った後の入力内容、小さい画面での表示、キーボード操作を個別に確認します。同じレビュー指摘を反映し、修正箇所と開発者に説明すべき内容も比べます。',
        pitfall:
          '画面同士がつながっていても、入力値の保持やエラー時の戻り方まで伝わるとは限りません。乗り換える前に、修正して戻る経路を実際にたどり、再現できない挙動は仕様として別途残せるか確認してください。',
        products: [
          {
            name: 'Figma AI',
            fit: '文章から登録操作を試す初期検証',
            why: '画面の細部を整える前に、登録中の操作を動かして検討したい場合に選びます。Figma Makeへ操作を文章で伝えて試作し、チームに流れを共有してから部品を詰められます。ただし、できた試作だけで判断せず、小さい画面やキーボードでの操作は分けて確かめる進め方が必要です。',
            switch:
              'Figma AIから移るなら、登録画面の見た目だけでなく、入力条件と戻る操作の期待結果も持ち出してください。Pixsoでは画面を部品で整え、遷移と仕様を開発者に渡す流れを検討できます。Excalidrawは分岐や未決事項を図に戻して相談する用途に合います。例えば入力エラー後の修正経路を移し、元の試作と同じ意図が伝わるか確認してください。',
          },
          {
            name: 'Pixso',
            fit: '画面部品の整理から開発レビューまで',
            why: '登録フローの方向性が固まり、画面の一貫性と開発者への説明を整えたい場合に向いています。再利用可能な部品でレイアウトを修正し、画面をつないだ試作と設計仕様、コード参照をレビューに使えます。文章から操作案を試すより、必要な画面と遷移を自分で整理して進めたいときの選択です。',
            switch:
              'Pixsoを置き換える場合は、例えばプロフィール入力画面の部品構成と遷移条件を記録しておきます。Figma AIでは、その条件を文章で伝えて操作案を試す用途が考えられますが、元の仕様との一致を確認してください。Excalidrawは登録経路を簡潔に描き直す場に向いています。ただし、開発者向けの仕様やコード参照を図だけで置き換えず、残す情報を先に決めてください。',
          },
          {
            name: 'Excalidraw',
            fit: '登録手順と分岐のラフな合意形成',
            why: 'まだ画面を作り込まず、登録の順序や分岐について意見を集めたい段階で選びます。手順ごとの箱を矢印で結べば、配置を動かしながら流れを整理できます。レビュー用にはPNGを渡し、編集用の.excalidrawファイルも残します。動く画面や開発仕様より、まず経路の認識を合わせる用途に適しています。',
            switch:
              'Excalidrawから次へ進むなら、例えば登録開始から入力エラーを経て完了する図と、レビューで出た修正点を移します。Figma AIは図の操作意図を文章にして動く試作で確かめる段階に、Pixsoは画面と部品を整えて開発者へ引き継ぐ段階に合います。PNGだけでなく編集用ファイルを残し、図の分岐が移行先で抜けていないか照合してください。',
          },
        ],
      },
      fr: {
        task: 'Parcours d’inscription mobile',
        decision:
          'Choisissez Figma AI pour transformer une description du parcours d’inscription en prototype à partager avant de peaufiner les composants. Préférez Pixso si vos écrans sont déjà dessinés et que vous voulez relier les étapes puis préparer les échanges avec les développeurs.',
        trial:
          'Dans Figma AI et Pixso, reprenezz le même exemple, une inscription mobile avec saisie du profil, choix des préférences et confirmation. Décrivez les interactions dans Figma Make, puis reliez les écrans dans Pixso. Vérifiez le retour à l’étape précédente, les champs vides, l’affichage sur petit écran et les éléments réellement accessibles au clavier.',
        pitfall:
          'Un parcours partagé ne suffit pas à préparer sa réalisation. Avant de changer d’outil, demandez à un développeur de retrouver les états d’erreur et les règles de transition dans les éléments transmis.',
        products: [
          {
            name: 'Figma AI',
            fit: 'Explorer les interactions avant les détails visuels',
            why: 'Privilégiez Figma AI quand les interactions restent à définir. Décrivez le passage du profil aux préférences dans Figma Make, puis partagez le prototype pour recueillir des retours. Cette exploration précède l’affinage des composants et demande des vérifications distinctes des cas limites.',
            switch:
              'Si vous quittez Figma AI, reprenezz une étape avec son retour arrière et son état vide pour vérifier ce qui doit être reconstruit. Pixso convient à la reprise des écrans et à leur transmission aux développeurs. Excalidraw sert à rediscuter la logique du parcours, sans remplacer la validation des interactions.',
          },
          {
            name: 'Pixso',
            fit: 'Relier les écrans et préparer la transmission',
            why: 'Choisissez Pixso lorsque vous partez d’écrans à harmoniser plutôt que d’une description à explorer. Affinez les mises en page avec des composants réutilisables, reliez les étapes, puis partagez les spécifications et références de code. Faites néanmoins valider les comportements attendus.',
            switch:
              'En remplaçant Pixso, prenez un écran d’inscription, ses variantes et les références transmises au développeur comme dossier témoin. Figma AI permet de réexplorer une interaction décrite en texte. Excalidraw aide à revoir l’enchaînement des étapes. Vérifiez séparément comment conserver les détails de mise en page nécessaires à la réalisation.',
          },
          {
            name: 'Excalidraw',
            fit: 'Clarifier le parcours avant de dessiner l’interface',
            why: 'Retenez Excalidraw pour discuter d’abord des étapes et des embranchements de l’inscription. Déplacez les blocs avec leurs flèches attachées pendant la revue, puis exportez une image. Conservez le fichier modifiable, car ce schéma ne remplace pas un prototype d’interface.',
            switch:
              'Pour quitter Excalidraw, gardez le fichier .excalidraw et une image du parcours approuvé, puis reprenezz un embranchement comme exemple. Figma AI convient pour transformer sa description en prototype exploratoire. Pixso sert à dessiner les écrans et préparer leur transmission. Vérifiez que chaque flèche devient une transition explicitement définie.',
          },
        ],
      },
      de: {
        task: 'Mobiles Onboarding gemeinsam übergeben',
        decision:
          'Wähle Figma AI, wenn du eine beschriebene Onboarding-Interaktion zunächst mit Figma Make als funktionierenden Prototyp erproben und im Team besprechen möchtest. Wähle Pixso, wenn bereits konkrete Bildschirmentwürfe vorliegen und du wiederverwendbare Komponenten, verknüpfte Ansichten sowie Spezifikationen und Codereferenzen für die Entwicklungsübergabe brauchst.',
        trial:
          'Verwende denselben Beispielablauf mit Begrüßung, Interessenauswahl und Abschluss. Beschreibe ihn in Figma Make und verbinde entsprechende Bildschirmentwürfe in Pixso. Prüfe jeweils, ob Auswahl, Zurückgehen und Abschluss nachvollziehbar funktionieren. Lass Teammitglieder dieselbe Änderung anfordern und kontrolliere anschließend die schmale Bildschirmansicht sowie die Verständlichkeit der Unterlagen für die Entwicklung.',
        pitfall:
          'Ein besprochener Ablauf ist noch keine geprüfte mobile Bedienung. Kontrolliere vor dem Wechsel separat kleine Bildschirme, Tastaturnavigation und leere Auswahlzustände, damit offene Verhaltensfragen nicht unbemerkt in die Übergabe wandern.',
        products: [
          {
            name: 'Figma AI',
            fit: 'Beschriebene Interaktionen früh gemeinsam prüfen',
            why: 'Wähle Figma AI, wenn noch unklar ist, wie sich die Interessenauswahl im Onboarding verhalten soll. Beschreibe die Interaktion in Figma Make und teile den Ablauf vor der Komponentenverfeinerung. Die frühe Verhaltensprüfung ersetzt allerdings keine separate Kontrolle von Randfällen.',
            switch:
              'Wenn du Figma AI ersetzt, übertrage beispielsweise die besprochene Interessenauswahl nach Pixso, um Bildschirmaufbau, Komponenten und Entwicklungsunterlagen auszuarbeiten. Excalidraw passt stattdessen zum erneuten Klären der Schrittfolge. Prüfe beim Nachbauen, ob Rückwege und Auswahlzustände erhalten bleiben, statt aus ähnlichen Ansichten auf gleiches Verhalten zu schließen.',
          },
          {
            name: 'Pixso',
            fit: 'Ausgearbeitete Ansichten zur Entwicklung übergeben',
            why: 'Nimm Pixso, wenn die Onboarding-Schritte feststehen und du ihre Ansichten mit wiederverwendbaren Komponenten ausarbeiten möchtest. Verbinde die Bildschirme und teile Spezifikationen sowie Codereferenzen zur Durchsicht. Gegenüber der frühen Skizze verlangt dieser Weg bereits konkretere Entscheidungen über den Bildschirmaufbau.',
            switch:
              'Beim Ablösen von Pixso solltest du etwa den Übergang von der Interessenauswahl zum Abschluss als Prüfbeispiel festhalten. Figma AI eignet sich, um dessen Verhalten per Beschreibung mit Figma Make neu zu erproben. Excalidraw hilft beim Vereinfachen des Ablaufs. Prüfe gesondert, welche bisherigen Spezifikationen die Entwicklung weiterhin benötigt.',
          },
          {
            name: 'Excalidraw',
            fit: 'Schrittfolge vor der Oberflächengestaltung klären',
            why: 'Greife zu Excalidraw, wenn das Team zunächst Reihenfolge und Abzweigungen abstimmen muss. Zeichne Schritte als Kästen und verbinde sie mit angehefteten Pfeilen, die beim Verschieben folgen. Das erleichtert Umbauten am Ablauf, liefert aber noch keinen ausgearbeiteten interaktiven Oberflächenprototyp.',
            switch:
              'Wenn du Excalidraw verlässt, behalte die bearbeitbare .excalidraw-Datei und exportiere beispielsweise die abgestimmte Registrierung als PNG zur Durchsicht. Überführe den Ablauf in Figma AI für eine beschriebene Interaktionsprobe oder in Pixso für ausgearbeitete Ansichten und Übergabeunterlagen. Kontrolliere dabei jede Verzweigung, denn die Skizze legt das spätere Bedienverhalten nicht vollständig fest.',
          },
        ],
      },
      ru: {
        task: 'Подготовка мобильного онбординга',
        decision:
          'Выбирайте Figma AI, если после наброска нужно описать взаимодействие словами и получить прототип для обсуждения с командой. Pixso подходит, когда экраны уже намечены и важнее доработать компоновку, связать переходы и подготовить спецификации с примерами кода для разработчиков.',
        trial:
          'Возьмите одинаковый сценарий знакомства с приложением, регистрацию и переход к первому действию. В Figma AI опишите взаимодействие для Figma Make, а в Pixso соберите экраны и соедините переходами. Покажите оба варианта коллегам, запишите замечания отдельно и проверьте возврат назад, незаполненные поля, маленький экран и навигацию с клавиатуры.',
        pitfall:
          'Согласованная схема ещё не подтверждает поведение интерфейса. Перед сменой инструмента проверьте, можно ли воспроизвести каждый спорный переход в новом прототипе, а не только показать похожие экраны.',
        products: [
          {
            name: 'Figma AI',
            fit: 'Проверка взаимодействий до детализации экранов',
            why: 'Выбирайте его, когда основной вопрос касается поведения, а не оформления. Опишите переход от регистрации к первому действию в Figma Make и покажите прототип команде до уточнения компонентов. Состояния ошибок и работу на маленьком экране проверяйте отдельно.',
            switch:
              'При замене Figma AI возьмите согласованный сценарий регистрации и перечень замечаний к поведению. В Pixso восстановите нужные экраны, свяжите их и проверьте материалы для передачи разработчикам. Excalidraw используйте для обсуждения развилок без детализации интерфейса. Перед переходом убедитесь, что спорные состояния не потерялись за упрощённой схемой.',
          },
          {
            name: 'Pixso',
            fit: 'Доработка экранов и передача разработчикам',
            why: 'Выбирайте Pixso, если маршрут уже согласован и пора привести экраны к общей структуре через повторно используемые компоненты. Свяжите экраны в прототип и передайте спецификации с примерами кода на проверку разработчикам. Начинать придётся с экранов, а не описания взаимодействия.',
            switch:
              'Если уходите из Pixso, выберите экран регистрации с повторяющимися элементами и сохраните требования к нему. В Figma AI проверьте взаимодействие через описание в Figma Make, а в Excalidraw вынесите общий маршрут для обсуждения. Сверьте замечания разработчиков отдельно, поскольку схема переходов не заменяет спецификации и примеры кода.',
          },
          {
            name: 'Excalidraw',
            fit: 'Совместный набросок маршрута регистрации',
            why: 'Начните с Excalidraw, если команда ещё спорит о порядке шагов. Нарисуйте этапы блоками и прикрепите стрелки, чтобы связи следовали за ними при перестановке. Для обсуждения экспортируйте PNG, сохранив редактируемый файл. Проверку поведения интерфейса оставьте инструментам прототипирования.',
            switch:
              'При замене Excalidraw сохраните файл .excalidraw и PNG согласованного маршрута, например регистрации с возвратом к предыдущему шагу. Figma AI подойдёт для проверки описанного взаимодействия, Pixso для проработки экранов и подготовки передачи разработчикам. Проверьте каждую стрелку исходной схемы и перенесите принятые замечания в требования к соответствующим экранам.',
          },
        ],
      },
      es: {
        task: 'Diseño del registro móvil',
        decision:
          'Elige Figma AI si necesitas convertir una descripción del registro móvil en un prototipo funcional para revisar el recorrido antes de pulir componentes. Escoge Pixso si ya tienes las pantallas y buscas ajustar elementos reutilizables, conectar interacciones y preparar la entrega a desarrollo.',
        trial:
          'Usa el mismo ejemplo en ambos, un registro móvil con bienvenida, correo y confirmación. En Figma AI describe la interacción y crea el prototipo con Figma Make. En Pixso diseña y conecta las pantallas. Comprueba cómo se avanza, qué ocurre con campos vacíos y cómo se presenta el recorrido en una pantalla pequeña.',
        pitfall:
          'Un recorrido navegable no demuestra que los casos límite estén resueltos. Antes de cambiar de herramienta, verifica por separado los campos vacíos, la pantalla pequeña y la navegación con teclado.',
        products: [
          {
            name: 'Figma AI',
            fit: 'Explorar interacciones antes de detallar pantallas',
            why: 'Úsalo cuando la duda principal sea cómo debe avanzar el registro. Describe la interacción en Figma Make y comparte el prototipo para recoger observaciones. Frente a preparar primero cada pantalla, permite explorar el comportamiento, pero tendrás que refinar los componentes después.',
            switch:
              'Si dejas Figma AI, lleva una relación de pantallas y comportamientos revisados, por ejemplo qué sucede tras enviar el correo. Pixso encaja para reconstruir pantallas con componentes reutilizables y preparar referencias para desarrollo. Excalidraw sirve para replantear el recorrido. Comprueba qué interacciones deben recrearse, sin dar por hecha una transferencia automática.',
          },
          {
            name: 'Pixso',
            fit: 'Refinar pantallas y preparar la entrega',
            why: 'Escógelo cuando el recorrido esté acordado y necesites concretar la interfaz. Ajusta las pantallas con componentes reutilizables, enlázalas y comparte especificaciones y referencias de código con desarrollo. Ofrece un trabajo centrado en el detalle visual, a cambio de partir de pantallas ya planteadas.',
            switch:
              'Al sustituir Pixso, conserva las especificaciones y una lista de componentes, por ejemplo el campo de correo con sus estados previstos. Figma AI encaja si quieres explorar otra interacción mediante una descripción. Excalidraw ayuda a discutir cambios de recorrido. Revisa qué detalles visuales y referencias necesita todavía el equipo de desarrollo.',
          },
          {
            name: 'Excalidraw',
            fit: 'Acordar el recorrido desde el boceto',
            why: 'Empieza aquí si todavía está en discusión qué pasos necesita el registro. Dibuja cada etapa y une las cajas con flechas que las sigan al moverlas. Es útil para revisar la estructura antes del detalle visual, pero no sustituye un prototipo de interfaz.',
            switch:
              'Si sales de Excalidraw, guarda el archivo .excalidraw para futuras ediciones y exporta un PNG del recorrido acordado. Figma AI encaja para convertir la descripción de ese recorrido en un prototipo. Pixso sirve para diseñar las pantallas y preparar la entrega. Comprueba que cada flecha tenga una interacción equivalente y recoge las observaciones pendientes.',
          },
        ],
      },
      pt: {
        task: 'Integração inicial no celular',
        decision:
          'Escolha Figma AI quando precisar transformar uma descrição da integração inicial no celular em um protótipo para discutir com a equipe. Prefira Pixso quando o trabalho já partir de telas e exigir componentes reutilizáveis, conexões entre etapas e especificações para desenvolvimento.',
        trial:
          'Use o mesmo exemplo nos dois, um cadastro com boas-vindas, escolha de interesses e confirmação. No Figma AI, descreva a interação no Figma Make. No Pixso, desenhe as telas e conecte as etapas. Compare se o percurso corresponde ao pedido, registre comentários da equipe e confira telas pequenas e navegação por teclado separadamente.',
        pitfall:
          'Um fluxo aprovado em imagem não demonstra como a interação funciona. Antes de trocar de ferramenta, confira se o material preserva decisões, caminhos alternativos e detalhes necessários para reconstruir o protótipo.',
        products: [
          {
            name: 'Figma AI',
            fit: 'Exploração de interações antes do refinamento visual',
            why: 'Prefira Figma AI para descrever uma interação no Figma Make e compartilhar o protótipo antes de refinar componentes. Ele atende à exploração do comportamento, enquanto Pixso parte das telas e Excalidraw ajuda a discutir o percurso.',
            switch:
              'Ao substituir Figma AI, leve a descrição do cadastro e os comentários sobre o protótipo. Pixso cabe na reconstrução das telas com componentes e na revisão das especificações com desenvolvimento. Excalidraw serve para rediscutir a sequência em caixas e setas. Confira quais interações precisarão ser refeitas antes de abandonar o original.',
          },
          {
            name: 'Pixso',
            fit: 'Telas conectadas e revisão com desenvolvimento',
            why: 'Escolha Pixso quando a discussão já tiver virado telas que precisam de layouts consistentes e conexões navegáveis. Use componentes reutilizáveis e compartilhe especificações e referências de código com desenvolvimento, em vez de concentrar o trabalho na exploração por descrição.',
            switch:
              'Se sair do Pixso, reúna as telas de escolha de interesses, seus componentes e as observações de desenvolvimento. Figma AI faz sentido para explorar outra interação por descrição. Excalidraw ajuda a revisar a lógica sem detalhar a interface. Verifique como manter as especificações acessíveis e quais conexões terão de ser reconstruídas.',
          },
          {
            name: 'Excalidraw',
            fit: 'Alinhamento do percurso antes das telas',
            why: 'Use Excalidraw para organizar cada etapa do cadastro em caixas e discutir mudanças no quadro compartilhado. As setas acompanham as caixas ao movê-las, favorecendo revisões do percurso. O desenho, porém, não substitui a validação de um protótipo interativo.',
            switch:
              'Para deixar Excalidraw, exporte um PNG do percurso aprovado e guarde o arquivo .excalidraw para ajustes. Figma AI pode explorar uma interação descrita a partir desse desenho. Pixso cabe no detalhamento das telas e na entrega de especificações. Confira se os comentários e caminhos alternativos aparecem no material levado para a próxima etapa.',
          },
        ],
      },
    },
  },
  {
    slugs: ['canva', 'gamma', 'libreoffice'],
    copy: {
      en: {
        task: 'Editable proposal file exchange',
        decision:
          'Choose Canva when your eight-slide proposal needs brand colors, supplied assets and editable layouts that a second presenter can revise. Choose Gamma when you want to build from an outline, rearrange the argument card by card and share a web version.',
        trial:
          'Give Canva and Gamma the same eight-slide outline, including a proposal summary, budget and next steps, plus the same brand assets. Have the second presenter revise the budget wording and move one section. Exchange exported slide files, then check editability, slide order, line breaks and fonts on the presentation computer.',
        pitfall:
          'A shared web version does not establish that an exchanged slide file will remain equally editable. Before switching, ask the second presenter to change an exported heading and return the file for inspection.',
        products: [
          {
            name: 'Canva',
            fit: 'Brand-led proposal layout',
            why: 'Pick Canva when the proposal starts with a campaign brief and supplied brand assets. Generate a suggested design, then adjust colors and layouts before handing it over. This prioritizes visual preparation over Gamma’s outline-first organization or LibreOffice’s office-file editing workflow.',
            switch:
              'If replacing Canva, move your eight-slide outline and original brand assets rather than relying only on exported pages. Gamma fits restructuring the proposal into takeaway cards, while LibreOffice Impress fits editing exchanged office slides. Test whether headings and images remain editable, and check dimensions and contrast after the second presenter’s changes.',
          },
          {
            name: 'Gamma',
            fit: 'Outline-first proposal structure',
            why: 'Pick Gamma when agreeing on the proposal’s argument comes before polishing individual slides. Assign one takeaway to each card and reorder sections as the discussion evolves. Its web-sharing route suits review, but exported slides still need font and line-break checks on the presentation computer.',
            switch:
              'If replacing Gamma, carry over the outline with each card’s intended takeaway and test the exported deck before rebuilding it. Canva fits a stronger brand-layout pass, while LibreOffice Impress fits direct office-slide revisions. Ask the second presenter to rewrite a long heading, then inspect wrapping, substituted fonts and section order.',
          },
          {
            name: 'LibreOffice',
            fit: 'Office-file revision handoff',
            why: 'Pick LibreOffice when the second presenter’s main task is revising an exchanged office presentation rather than reviewing a web version. Use Impress for slide edits and Calc for supporting budget work. The trade-off is organizing the proposal yourself instead of starting from Canva’s suggested layout or Gamma’s cards.',
            switch:
              'If replacing LibreOffice, take one representative Impress slide with budget text and presenter edits into your trial. Canva fits rebuilding its branded layout, while Gamma fits reorganizing the proposal around individual takeaways. Before moving the whole deck, check what remains editable and whether the second presenter can return a usable revised slide file.',
          },
        ],
      },
      zh: {
        task: '八页提案交接选型',
        decision:
          '如果八页提案需要沿用品牌配色和现有素材，并逐页调整版面，选 Canva。如果已有清晰大纲，主要工作是梳理论点、调换章节，再交给第二位主讲人修改，选 Gamma。先用实际交接文件试改，再决定采用哪种工具。',
        trial:
          '给 Canva 和 Gamma 同一份八页提纲，内容依次为背景、问题、目标、方案、执行、预算、风险和下一步，并使用相同文案与素材。请第二位主讲人修改预算、替换图片并调换章节，再交换实际交付文件。逐页核对文字能否继续编辑、换行是否改变、字体是否替换，以及页面顺序和修改是否保留。',
        pitfall:
          '网页展示正常，不代表交换后的幻灯片仍保持原样。换工具前，请第二位主讲人在演示电脑上打开交接文件，修改一处长标题并保存，再检查换行、字体和可编辑性。',
        products: [
          {
            name: 'Canva',
            fit: '品牌素材驱动的提案排版',
            why: '当提案需要围绕品牌配色和已有图片统一视觉时，优先选 Canva。先描述提案需求，再修改建议版式，适合把精力放在页面呈现上；但版面完成后，仍需另行验证交接文件是否方便第二位主讲人继续修改。',
            switch:
              '从 Canva 换出时，先整理八页文案、品牌素材和页面顺序，不要只交付页面图片。若修改重点转为论点结构，可在 Gamma 用大纲重建并逐卡调整；若需要接着处理办公文件，可用 LibreOffice 试改实际交接文件。重点检查素材位置、文字可编辑性和保存后再次打开的效果。',
          },
          {
            name: 'Gamma',
            fit: '大纲驱动的提案结构调整',
            why: '当第二位主讲人主要负责调整论证顺序，而不是精修每页品牌版式时，选 Gamma。把八页提纲按每张卡片一个要点组织，再逐卡重排，便于先理顺内容；代价是导出幻灯片后，还要在演示电脑上核对换行和字体替换。',
            switch:
              '替换 Gamma 时，保留每张卡片的核心结论，并导出一份幻灯片供接手者试改。若后续重点是品牌配色和素材排版，可把内容移到 Canva；若要继续编辑办公文件，则用 LibreOffice 检查交接版本。先测试长标题、章节顺序及修改后保存的结果，不要只核对网页预览。',
          },
          {
            name: 'LibreOffice',
            fit: '办公文件交接与预算核对',
            why: '当提案修改围绕办公文件展开，还需要同时核对预算表时，选 LibreOffice。用 Impress 编辑幻灯片，用 Calc 检查预算，长表可从 B2 冻结首行首列。相比从创意描述或大纲起步，这条路线更偏向直接维护文件，页面组织和版式需自行处理。',
            switch:
              '从 LibreOffice 转出时，先拿含预算表和长标题的一页做迁移样本。若希望统一品牌视觉，可将已确认的文案与素材放入 Canva 排版；若要重新组织讲述顺序，可把提纲放入 Gamma 逐卡调整。请第二位主讲人试改预算内容，并检查表格呈现、字体及最终交接文件能否继续编辑。',
          },
        ],
      },
      'zh-tw': {
        task: '八頁提案協作',
        decision:
          '八頁提案若需要沿用品牌色、圖片，並延伸成社群素材，選 Canva，先把視覺版型整理好再交給另一位簡報者修改。若已有講稿大綱，主要工作是調整論述順序，選 Gamma，以卡片安排每頁重點。兩者都應先試交付檔案，確認對方能修改並回傳。',
        trial:
          '把同一份八頁活動提案大綱分別交給 Canva 與 Gamma，內容涵蓋目標、受眾、活動構想、宣傳、時程、預算、分工與下一步。各自完成後，使用可提供的簡報交換格式，請第二位簡報者改預算文字並調換時程頁。回傳後逐頁核對文字是否可編輯、頁序是否保留、換行與字型是否改變，再到實際簡報電腦開啟。',
        pitfall:
          '網頁版本看起來正常，不代表交換後仍方便修改。正式搬移前，先交付含長標題與品牌圖片的一頁，請對方修改後回傳，檢查可編輯範圍、換行及圖片位置。',
        products: [
          {
            name: 'Canva',
            fit: '品牌視覺主導的提案與延伸素材',
            why: '當提案需要先統一品牌視覺，並沿用內容製作社群圖卡時，優先考慮 Canva。描述活動需求後，修改建議版型、品牌色與素材，比從講稿卡片或辦公文件開始更貼近這項工作，但仍要另外驗證交付檔的修改效果。',
            switch:
              '若要離開 Canva，先搬一頁含品牌圖片與長標題的提案內容試做。Gamma 適合把原有文字改排成重點卡片，LibreOffice 則適合接手辦公檔案修改。請第二位簡報者在預定工具內改字並回傳，確認圖片位置、文字編輯與頁面配置，不要只比對畫面外觀。',
          },
          {
            name: 'Gamma',
            fit: '從講稿大綱整理八頁提案',
            why: '已有完整提案大綱，而且第二位簡報者常要求調整段落順序時，選 Gamma，讓每張卡片承載一個重點，再重排論述。相較於先處理品牌素材或辦公檔案，這條流程更聚焦內容結構，但匯出後須檢查換行與字型替換。',
            switch:
              '若不再以 Gamma 的卡片流程為主，先匯出八頁提案，挑文字最密的一頁測試。Canva 適合接著調整品牌視覺與延伸圖卡，LibreOffice 適合接手簡報檔修改。讓第二位簡報者實際改寫該頁，再於簡報電腦確認字型、換行與頁序，別把網頁分享效果視為檔案交換結果。',
          },
          {
            name: 'LibreOffice',
            fit: '辦公檔案往返與提案預算整理',
            why: '若交付重點是讓第二位簡報者接手辦公檔案，並同時整理提案預算，可選 LibreOffice，以 Impress 編修簡報、Calc 維護預算。這比從視覺建議或大綱生成開始更貼近檔案作業，但頁面設計與內容編排需要自行處理。',
            switch:
              '若從 LibreOffice 改用其他工具，先取 Impress 的預算頁與對應文字做樣本。Canva 適合重新整理品牌版面，Gamma 適合把說明拆成可重排的卡片。預算明細先留在 Calc 核對，再測試新工具交出的簡報能否由第二位簡報者修改，並檢查數字、換行與圖片位置。',
          },
        ],
      },
      ko: {
        task: '제안서 편집과 파일 교환',
        decision:
          '브랜드 색상과 이미지에 맞춰 여덟 장의 제안서를 다듬는 일이 중심이면 Canva를, 발표 개요를 카드별로 나누고 이야기 순서를 바꾸는 일이 중심이면 Gamma를 고르세요. 두 번째 발표자가 수정해야 한다면 웹에서 보이는 모습만 비교하지 말고 실제로 주고받을 파일까지 확인하세요.',
        trial:
          'Canva와 Gamma에 같은 여덟 장짜리 제안서 개요와 같은 이미지 자료를 넣으세요. Canva에서는 브랜드 색상과 배치를 다듬고, Gamma에서는 카드마다 핵심 메시지를 하나씩 배정하세요. 각각 내보낸 파일을 두 번째 발표자에게 보내 제목 수정과 장 순서 변경을 부탁하세요. 돌려받은 파일을 발표용 컴퓨터에서 열어 줄바꿈, 글꼴 대체, 이미지 위치, 수정 내용 유지 여부를 나란히 확인하세요.',
        pitfall:
          '웹에서 공유한 버전과 내보낸 발표 파일은 같은 모양이라고 가정하면 안 됩니다. 도구를 바꾸기 전에 두 번째 발표자의 수정본을 다시 열고, 긴 제목의 줄바꿈과 글꼴 대체 여부를 실제 발표 컴퓨터에서 확인하세요.',
        products: [
          {
            name: 'Canva',
            fit: '브랜드 자료를 활용한 제안서 시각 편집',
            why: '내용의 순서보다 브랜드 색상과 이미지 배치를 먼저 맞춰야 할 때 고르세요. 캠페인 설명으로 제안받은 레이아웃을 출발점으로 삼고 보유 자료로 교체하는 흐름에 맞습니다. 다만 보기 좋은 초안과 두 번째 발표자가 수정하기 편한 전달 파일은 별도로 확인해야 합니다.',
            switch:
              'Canva를 떠난다면 현재 제안서의 여덟 장 제목과 핵심 문장을 먼저 옮겨 보세요. Gamma는 이를 카드로 나눠 발표 흐름을 다시 짜는 데, LibreOffice의 Impress는 교환할 발표 파일을 직접 수정하는 데 비교할 만합니다. 기존 배치가 그대로 이어진다고 기대하지 말고, 두 번째 발표자가 제목을 고친 뒤 돌려준 파일에서 글꼴과 이미지 위치를 확인하세요.',
          },
          {
            name: 'Gamma',
            fit: '개요 중심의 발표 흐름 재구성',
            why: '두 발표자가 먼저 주장과 설명 순서를 합의해야 한다면 고르세요. 개요를 붙여 넣고 카드마다 전달할 내용을 하나씩 정한 다음 순서를 바꾸며 구성을 다듬을 수 있습니다. 웹 공유로 검토할 수 있지만, 발표 파일로 전달할 때는 줄바꿈과 글꼴을 따로 점검해야 합니다.',
            switch:
              'Gamma에서 옮길 때는 카드 순서와 각 카드의 핵심 문장을 기준 자료로 남기세요. Canva는 브랜드 색상과 이미지를 반영해 화면 구성을 다듬는 쪽에, LibreOffice의 Impress는 전달받은 발표 파일을 수정하는 쪽에 놓고 비교하세요. 특히 긴 문장이 들어간 장을 두 번째 발표자에게 고치게 한 뒤, 내보내기 전후의 줄바꿈과 글꼴 대체를 확인하세요.',
          },
          {
            name: 'LibreOffice',
            fit: '발표 파일 직접 편집과 교환 검증',
            why: '웹 공유보다 발표 파일을 주고받으며 수정하는 절차가 중요하다면 Impress를 중심으로 검토하세요. 제안서의 문서 초안은 Writer에서, 예산 자료는 Calc에서 별도로 다룰 수 있습니다. 대신 Canva의 레이아웃 제안이나 Gamma의 개요 기반 카드 구성과 같은 출발 방식을 기대하기보다는 직접 편집할 범위를 먼저 정하세요.',
            switch:
              'LibreOffice를 대신하려면 Impress 제안서에서 제목이 길고 이미지가 들어간 장을 골라 비교하세요. Canva는 그 내용을 브랜드 자료에 맞춰 다시 배치할 때, Gamma는 개요를 중심으로 발표 순서를 재구성할 때 어울립니다. 어느 쪽이든 원본 파일의 편집 상태가 그대로 유지된다고 가정하지 말고, 두 번째 발표자의 수정과 반환 과정에서 문장, 이미지 위치, 장 순서가 남는지 확인하세요.',
          },
        ],
      },
      ja: {
        task: '提案資料の作成と受け渡し',
        decision:
          'ブランド素材を使い、提案資料と告知画像の見た目をそろえるならCanvaを選びます。構成案から各ページの要点を整理し、説明の順序を調整するならGammaが向いています。今回は８枚の仕上がりだけでなく、もう一人の登壇者が修正した資料を受け取って再編集できるかを、選定の条件にしてください。',
        trial:
          '両方に同じ例として「地域イベントへの協賛提案。背景、課題、企画、対象者、実施内容、予算、期待効果、依頼事項の８枚」を入力します。同じロゴと本文を使い、もう一人の登壇者に予算と依頼事項を修正してもらいます。受け渡したファイルを開き直し、文字の編集可否、改行、ページ順、画像位置を確認してください。Gammaは発表用パソコンでフォントの置き換わりも確認します。',
        pitfall:
          '共有画面で読めても、書き出した資料を同じように編集できるとは限りません。移行前に、修正担当者が実際に使うソフトで受け渡しを試し、変更後のファイルを元の担当者が開いて再編集できるところまで確認してください。',
        products: [
          {
            name: 'Canva',
            fit: 'ブランド素材を生かす提案資料',
            why: '構成の組み替えよりも、ブランドカラーや手持ちの素材に合わせた調整を重視する場合に選びます。提案内容からレイアウト案を作り、各ページを編集する進め方です。告知画像も一緒に整えたい用途に合いますが、資料の受け渡しでは見た目と編集可否を別々に確認する必要があります。',
            switch:
              'Canvaから移すなら、予算ページをサンプルとして書き出し、文字と画像を修正できるか試してください。Gammaは提案の要点をカードに分けて説明順を練り直す場合、LibreOfficeはImpressで受け渡すファイルを編集する場合の候補です。元の配置が保たれるか、相手の修正を戻せるかを確認してから全体を移します。',
          },
          {
            name: 'Gamma',
            fit: '要点と説明順を練る提案資料',
            why: '見た目の細かな調整より先に、話の流れを固めたい場合に選びます。構成案を貼り付け、各カードの要点を決めてから順序を入れ替えられます。ウェブ版の共有もできますが、スライドとして渡す運用では、書き出し後の改行やフォントを発表環境で確認する手間を見込んでください。',
            switch:
              'Gammaから移す場合は、文章量の多い課題ページを書き出し、修正担当者に一文追加してもらいましょう。Canvaはブランド素材に合わせてレイアウトを調整したい場合、LibreOfficeはImpressでファイルを受け渡しながら編集したい場合に検討できます。移行先で文字の収まりを確認し、戻ってきた修正版でもページ構成を保てるか試してください。',
          },
          {
            name: 'LibreOffice',
            fit: 'ファイル交換を軸にした資料編集',
            why: '提案資料をファイルで渡し、相手の修正後も編集を続ける運用を重視するなら候補になります。Impressでスライドを編集し、予算はCalcで管理できます。構成案から資料を作るGammaや、デザイン案を調整するCanvaとは異なり、作成の補助よりも、交換するファイルが双方の環境で扱えるかを軸に判断します。',
            switch:
              'LibreOfficeから切り替えるなら、Impressの予算ページを例に、金額と注記を移して修正を試します。Canvaはブランドカラーや画像を使った見た目の調整、Gammaは各ページの要点と説明順の再整理に向いています。移行時には文字や表が編集できる状態かを確かめ、相手へ渡す形式でも修正と再受領を試してください。',
          },
        ],
      },
      fr: {
        task: 'Proposition à deux intervenants',
        decision:
          'Choisissez Canva si votre proposition de huit diapositives part d’un brief visuel et doit reprendre vos couleurs et ressources de marque. Préférez Gamma si vous disposez déjà d’un plan et voulez réorganiser les arguments carte par carte avant de tester l’échange.',
        trial:
          'Donnez à Canva et Gamma le même contenu pour une proposition de huit diapositives, avec contexte, solution, budget et conclusion. Faites modifier le budget et déplacer un argument par le second présentateur dans le fichier transmis. Comparez ensuite les retours, les éléments encore modifiables, les sauts de ligne et les polices sur l’ordinateur de présentation.',
        pitfall:
          'Une version web convaincante ne garantit pas un fichier facile à reprendre. Avant de changer d’outil, faites un aller-retour avec le second présentateur et vérifiez que ses corrections restent modifiables.',
        products: [
          {
            name: 'Canva',
            fit: 'Proposition guidée par l’identité visuelle',
            why: 'Retenez Canva pour transformer le brief en mise en page, puis appliquer vos couleurs et ressources avant la relecture. Ce parcours privilégie le travail visuel plutôt que la construction carte par carte de Gamma, mais impose de contrôler le fichier échangé.',
            switch:
              'Si vous quittez Canva, reprenez le texte de la proposition et une diapositive représentative pour un essai. Gamma convient pour reconstruire l’argumentaire en cartes, LibreOffice Impress pour reprendre un fichier de présentation. Faites vérifier par votre collègue les éléments modifiables, les polices et la disposition après son retour.',
          },
          {
            name: 'Gamma',
            fit: 'Argumentaire construit depuis un plan',
            why: 'Choisissez Gamma pour coller votre plan, attribuer une idée à chaque carte et déplacer les sections après les remarques du second présentateur. Vous privilégiez ainsi la structure du discours, avec un contrôle nécessaire des polices et coupures après export vers des diapositives.',
            switch:
              'Pour remplacer Gamma, transférez le contenu des cartes et notez leur ordre avant de refaire la proposition. Canva convient à une reprise centrée sur la mise en page et vos ressources de marque, LibreOffice Impress à l’édition du fichier transmis. Vérifiez les sauts de ligne et les modifications du second présentateur.',
          },
          {
            name: 'LibreOffice',
            fit: 'Relecture centrée sur le fichier bureautique',
            why: 'Préférez LibreOffice si la reprise du fichier dans Impress guide votre organisation, notamment lorsque le second présentateur doit corriger directement les diapositives. Vous travaillez dans un outil bureautique plutôt que depuis un brief ou des cartes, sans présumer de la fidélité des échanges.',
            switch:
              'Si vous remplacez LibreOffice, prenez la proposition Impress corrigée par votre collègue comme référence. Canva convient pour retravailler son habillage avec vos ressources visuelles, Gamma pour redistribuer les arguments en cartes. Testez le transfert du contenu, puis comparez les corrections conservées et la mise en page après le nouvel échange de fichier.',
          },
        ],
      },
      de: {
        task: 'Angebotspräsentation im Dateiaustausch',
        decision:
          'Wähle Canva, wenn du den Angebotsentwurf zuerst gestalterisch ausarbeiten und Markenfarben sowie vorhandene Materialien einsetzen möchtest. Nimm Gamma, wenn deine Gliederung bereits steht und du die acht Folien zunächst als Karten ordnen willst. Entscheidend ist anschließend der Dateitest mit der zweiten präsentierenden Person.',
        trial:
          'Verwende in Canva und Gamma denselben Beispielauftrag mit acht Abschnitten zu Ausgangslage, Ziel, Lösung, Umfang, Ablauf, Zuständigkeiten, Budget und Entscheidung. Lass die zweite Person jeweils denselben Absatz ändern und einen Abschnitt verschieben. Prüft nach dem Export und erneuten Öffnen Folienzahl, Reihenfolge, Zeilenumbrüche, Schriftbild und ob sich die vorgesehenen Inhalte weiterhin bearbeiten lassen.',
        pitfall:
          'Eine geteilte Webansicht belegt noch keinen funktionierenden Dateiaustausch. Lass die zweite Person die exportierte Datei auf dem Präsentationsrechner öffnen, bearbeiten und zurückgeben. Vergleiche danach besonders Schriftbild, Umbrüche und Reihenfolge.',
        products: [
          {
            name: 'Canva',
            fit: 'Markengerechter Angebotsentwurf mit visueller Überarbeitung',
            why: 'Wähle Canva statt Gamma oder LibreOffice, wenn du aus dem Briefing zunächst einen gestalteten Vorschlag entwickeln möchtest. Beschreibe das Angebot im Kreativassistenten und überarbeite den Entwurf mit Markenfarben und eigenen Materialien. Plane anschließend einen gesonderten Austauschtest ein.',
            switch:
              'Wenn du Canva ersetzt, übertrage zunächst die Texte und vorhandenen Bildmaterialien einer Angebotsfolie. Gamma passt, wenn du daraus eine kartenweise geordnete Argumentation aufbauen willst. LibreOffice kommt für die weitere Bearbeitung in Impress infrage. Prüfe bei beiden Wegen, ob Anordnung und bearbeitbare Inhalte nach dem Dateiaustausch erhalten bleiben.',
          },
          {
            name: 'Gamma',
            fit: 'Angebotsstruktur aus einer vorhandenen Gliederung',
            why: 'Nimm Gamma statt Canva oder LibreOffice, wenn du die Argumentation vor der Detailgestaltung klären möchtest. Füge die Gliederung ein, gib jeder Karte eine Kernaussage und verschiebe Abschnitte nach der Rückmeldung. Der Folienexport erfordert danach eine Kontrolle von Schriftarten und Zeilenumbrüchen.',
            switch:
              'Wenn du Gamma ablöst, übernimm zunächst die Gliederung und die Kernaussagen deiner Karten. Canva passt zur anschließenden Gestaltung mit Markenfarben und eigenen Materialien. LibreOffice eignet sich für die Bearbeitung der Präsentationsdatei in Impress. Teste vor dem vollständigen Umzug, wie exportierte Texte umbrechen und welche Schriftarten auf dem Präsentationsrechner erscheinen.',
          },
          {
            name: 'LibreOffice',
            fit: 'Dateibasierte Überarbeitung einer Angebotspräsentation',
            why: 'Greife zu LibreOffice statt Canva oder Gamma, wenn die weitere Arbeit an einer Präsentationsdatei in Impress im Mittelpunkt steht. Lass die zweite Person dort konkrete Textänderungen durchführen. Den gestalterischen Einstieg aus einem Briefing oder die kartenweise Entwicklung einer Gliederung musst du dagegen anders organisieren.',
            switch:
              'Wenn du LibreOffice ersetzt, nimm eine bestehende Angebotsfolie mit längerer Textpassage als Probe. Canva passt, wenn du deren Gestaltung anhand deiner Markenmaterialien überarbeiten möchtest. Gamma passt, wenn du die Inhalte neu nach Kernaussagen ordnen willst. Prüfe jeweils den Weg zurück zur ausgetauschten Präsentationsdatei, insbesondere Textumbrüche und nachträgliche Bearbeitbarkeit.',
          },
        ],
      },
      ru: {
        task: 'Предложение с проверкой обмена',
        decision:
          'Выбирайте Canva, если предложение на восемь слайдов нужно оформить вокруг фирменных цветов и готовых материалов, а затем доработать композицию. Выбирайте Gamma, если важнее быстро превратить план выступления в последовательность карточек и переставлять разделы. В обоих случаях заранее проверьте передачу файла второму докладчику.',
        trial:
          'Возьмите одинаковый план предложения на восемь слайдов с задачей, решением, бюджетом и следующим шагом. В Canva оформите его с фирменными материалами, в Gamma назначьте каждой карточке главный вывод. Передайте экспортированные файлы второму докладчику, попросите изменить заголовок и сумму бюджета. После возврата сравните переносы строк, шрифты, расположение элементов и возможность дальнейшего редактирования.',
        pitfall:
          'Удобная веб-версия не подтверждает, что экспорт останется столь же удобным для правок. До перехода попросите второго докладчика открыть, изменить и вернуть пробный файл, затем проверьте его на компьютере для выступления.',
        products: [
          {
            name: 'Canva',
            fit: 'Предложение с фирменным оформлением',
            why: 'Выбирайте Canva вместо Gamma и LibreOffice, когда отправной точкой служат фирменные материалы, а не только структура выступления. Опишите задачу помощнику, затем вручную поправьте предложенную композицию. Такой подход подходит для визуальной доработки, но обмен редактируемыми слайдами нужно проверить отдельно.',
            switch:
              'При замене Canva перенесите содержание предложения и отдельно сохраните используемые фирменные материалы. В Gamma попробуйте собрать повествование из карточек, а в LibreOffice Impress проверьте работу с передаваемым файлом. Попросите второго докладчика заменить заголовок и изображение, вернуть результат и убедитесь, что композиция и доступность правок вас устраивают.',
          },
          {
            name: 'Gamma',
            fit: 'Сборка выступления из плана',
            why: 'Предпочтите Gamma остальным, если сначала нужно согласовать ход предложения. Вставьте план, выделите главный вывод каждой карточки и переставьте разделы перед оформлением. Это удобнее для работы со структурой, однако веб-показ не заменяет проверки экспортированных слайдов на компьютере докладчика.',
            switch:
              'Если уходите из Gamma, используйте план карточек как основу для переноса, а не рассчитывайте только на внешний вид веб-версии. В Canva заново проверьте фирменное оформление, в LibreOffice Impress откройте экспорт для файловых правок. Передайте коллеге слайд с длинным заголовком и проверьте после возврата переносы строк, замену шрифтов и порядок разделов.',
          },
          {
            name: 'LibreOffice',
            fit: 'Правки предложения через файлы',
            why: 'Выбирайте LibreOffice, когда работа строится вокруг офисных файлов, а предложение сопровождается текстовым обоснованием и бюджетной таблицей. Редактируйте слайды в Impress, документы в Writer, расчёты в Calc. В отличие от Canva и Gamma, здесь отправной точкой будет подготовка самих файлов, а не генерация оформления или карточек.',
            switch:
              'При замене LibreOffice возьмите пробный файл Impress и выпишите содержание слайдов отдельно. Canva подойдёт для пересборки вокруг фирменных материалов, Gamma для преобразования плана в карточки. Не считайте перенос завершённым после просмотра. Попросите второго докладчика изменить бюджетный слайд в передаваемом формате, вернуть файл и проверьте текст, расположение элементов и сохранность правок.',
          },
        ],
      },
      es: {
        task: 'Propuesta con edición compartida',
        decision:
          'Elige Canva si la propuesta de ocho diapositivas necesita adaptar colores y recursos de marca mediante ajustes visuales. Elige Gamma si primero debes ordenar el argumento por tarjetas. En ambos casos, prueba el intercambio de archivos con el segundo presentador antes de decidir.',
        trial:
          'Usa el mismo esquema de ocho diapositivas sobre una propuesta comercial, con objetivo, presupuesto y próximos pasos. En Canva, ajusta la composición sugerida. En Gamma, asigna una conclusión a cada tarjeta. Exporta ambos resultados y pide al segundo presentador cambiar un título y devolverlos. Comprueba editabilidad, saltos de línea y tipografías.',
        pitfall:
          'Una presentación que se ve bien al compartirla por web puede cambiar al exportarla. Antes de cambiar de herramienta, abre el archivo devuelto en el equipo de presentación y revisa fuentes y distribución.',
        products: [
          {
            name: 'Canva',
            fit: 'Propuesta visual con identidad de marca',
            why: 'Escoge Canva cuando ya tengas claro el argumento y quieras convertir el encargo en composiciones editables con tus colores y recursos. Frente a Gamma, priorizas el ajuste visual sobre la organización por tarjetas. Comprueba el contraste y la distribución antes de exportar.',
            switch:
              'Si dejas Canva, lleva el esquema y los recursos de marca a una prueba de intercambio. Gamma encaja para reorganizar la propuesta por tarjetas. LibreOffice sirve para continuar la edición en Impress. Pide al segundo presentador que modifique una diapositiva exportada y comprueba qué elementos siguen siendo editables.',
          },
          {
            name: 'Gamma',
            fit: 'Argumento organizado por tarjetas',
            why: 'Prefiere Gamma si necesitas convertir un esquema en una secuencia y mover secciones hasta aclarar la propuesta. Frente a Canva, el trabajo empieza por las ideas de cada tarjeta. Puedes compartir una versión web, pero el archivo exportado necesita revisión aparte.',
            switch:
              'Al reemplazar Gamma, usa una exportación de la propuesta y conserva el esquema como referencia. Canva encaja si necesitas rehacer la composición con recursos de marca. LibreOffice permite trabajar las diapositivas en Impress. Haz que el segundo presentador cambie un párrafo y comprueba saltos de línea y sustituciones de fuentes al devolverlo.',
          },
          {
            name: 'LibreOffice',
            fit: 'Edición de diapositivas y documentos de apoyo',
            why: 'Elige LibreOffice cuando la propuesta requiera editar diapositivas en Impress y mantener documentos o presupuestos de apoyo en Writer o Calc. Frente a Canva y Gamma, priorizas el trabajo con archivos de oficina. La composición visual y la organización del argumento requieren atención propia.',
            switch:
              'Si sustituyes LibreOffice, prueba con una diapositiva de presupuesto y otra de conclusiones. Canva encaja para adaptar su composición a la marca. Gamma sirve para reconstruir la secuencia desde el esquema. Antes de trasladar toda la propuesta, comprueba cómo intercambiará los archivos el segundo presentador y si puede devolver cambios editables.',
          },
        ],
      },
      pt: {
        task: 'Proposta com revisão compartilhada',
        decision:
          'Escolha Canva se a proposta de oito slides precisa seguir as cores e os materiais da marca, com ajustes no layout sugerido. Prefira Gamma se você quer começar pelo roteiro, reorganizar os argumentos em cartões e compartilhar uma versão web.',
        trial:
          'Use o mesmo roteiro de proposta com oito partes no Canva e no Gamma, incluindo objetivo, escopo e orçamento. Peça ao segundo apresentador que altere o mesmo título e uma condição comercial nos arquivos entregues. Reabra as versões devolvidas e confira edição do texto, quebras de linha, fontes e ordem dos slides.',
        pitfall:
          'Uma versão web bem apresentada não comprova que o arquivo exportado continuará fácil de editar. Antes de trocar, faça o segundo apresentador devolver uma alteração e confira o resultado no computador da apresentação.',
        products: [
          {
            name: 'Canva',
            fit: 'Proposta alinhada à identidade visual',
            why: 'Prefira Canva quando o trabalho principal for transformar o briefing em slides com as cores e os materiais da marca. Ajuste o layout sugerido antes de entregar, reservando uma revisão de contraste e da edição após a troca de arquivos.',
            switch:
              'Ao sair do Canva, leve o texto dos oito slides e os materiais da marca para um teste. Gamma faz sentido para reorganizar a argumentação por cartões, enquanto LibreOffice atende à edição em Impress. Confira o que precisa ser remontado e peça ao segundo apresentador uma alteração no arquivo devolvido.',
          },
          {
            name: 'Gamma',
            fit: 'Estruturação da proposta pelo roteiro',
            why: 'Escolha Gamma quando você ainda estiver decidindo a sequência dos argumentos. Cole o roteiro, atribua uma mensagem a cada cartão e reorganize as seções. A versão web serve ao compartilhamento, mas a exportação exige conferir fontes e quebras no computador de apresentação.',
            switch:
              'Se for substituir Gamma, use uma seção com título longo para testar a passagem ao próximo editor. Canva se encaixa quando o ajuste visual à marca ganha prioridade, e LibreOffice quando a revisão segue em Impress. Compare quebras de linha e fontes, além de verificar se o colega consegue editar o conteúdo recebido.',
          },
          {
            name: 'LibreOffice',
            fit: 'Revisão da proposta em arquivo de apresentação',
            why: 'Prefira LibreOffice quando a revisão acontecer no arquivo de apresentação e houver documentos ou orçamento para trabalhar em Writer e Calc. Monte os slides no Impress, mas teste a troca com o colega antes de adotar esse caminho para a entrega.',
            switch:
              'Para deixar LibreOffice, separe o roteiro do Impress e um slide de orçamento como amostra. Gamma atende à reorganização da narrativa em cartões, enquanto Canva favorece a adaptação visual com materiais da marca. Verifique o que terá de ser reconstruído e teste a devolução de uma correção pelo segundo apresentador.',
          },
        ],
      },
    },
  },
  {
    slugs: ['notebooklm', 'perplexity', 'elicit'],
    copy: {
      en: {
        task: 'Literature brief workflow',
        decision:
          'Choose Gemini Notebook when your literature brief must ground claims in readings or project documents you supply. Choose Perplexity when you first need to find web evidence within a date range, then distinguish original announcements from commentary before deciding what belongs in the brief.',
        trial:
          'Give both tools the same example question, “What evidence published between 2020 and 2024 links remote work to employee wellbeing?” Supply your selected readings to Gemini Notebook and use that date range in Perplexity. Open citations, check whether each supports the associated claim, and note qualifications omitted from each answer.',
        pitfall:
          'Finding a relevant source is not the same as grounding a claim. Before switching, trace one important sentence to its cited passage and check whether the wording preserves the source’s limitations.',
        products: [
          {
            name: 'Gemini Notebook',
            fit: 'Grounding claims in supplied readings',
            why: 'Pick Gemini Notebook when you already have the documents and need a cited comparison across them. Ask how the readings support or qualify your draft claim, then inspect the linked passages. The workflow depends on the material you supply.',
            switch:
              'When replacing Gemini Notebook, move a draft claim and its supporting reading list into your comparison exercise. Perplexity fits finding additional web sources, while Elicit fits locating studies and extracting comparable evidence. Check that either replacement preserves the qualifications you previously verified in the supplied documents, rather than merely finding related material.',
          },
          {
            name: 'Perplexity',
            fit: 'Finding web evidence before drafting',
            why: 'Choose Perplexity when the brief starts with a narrow question rather than a settled reading list. Search within a date range and follow up to compare options. Its cited web answers still require opening references to establish what each source actually supports.',
            switch:
              'If you replace Perplexity, carry over one narrow question and the original sources behind a key claim, not just the answer text. Gemini Notebook fits examining those supplied documents, while Elicit fits expanding the scholarly evidence base. Check whether your new workflow still covers the dates and source types the brief requires.',
          },
          {
            name: 'Elicit',
            fit: 'Comparing evidence across research studies',
            why: 'Pick Elicit when the brief needs a study comparison rather than a web overview or a reading summary. Screen the surfaced papers and add population, methods and outcomes columns. Comparable rows help expose differences, but extracted values need checking against the papers.',
            switch:
              'Before leaving Elicit, take one evidence table row and its underlying paper as a test case. Gemini Notebook fits questioning the supplied paper with citations, while Perplexity fits searching for related web evidence. Verify that population, methods and outcome distinctions remain visible before replacing the table with a narrative summary.',
          },
        ],
      },
      zh: {
        task: '文献简报选型',
        decision:
          '已有课程读物或项目资料，需要把简报中的论断落实到所给文档时，选 Gemini Notebook。尚未确定证据在哪，需要检索网页并追查来源时，选 Perplexity。先分清是在找材料，还是在核对材料，避免把带引用的搜索回答当成对指定文献的验证。',
        trial:
          '用同一问题“大学生睡眠干预能否改善睡眠质量”对照试用。给 Gemini Notebook 加入已选论文，请它比较结论并标注出处；让 Perplexity 按指定日期范围搜索该问题。逐条打开引用，检查研究对象、干预方式和结论限定，并记录哪些证据来自所给论文，哪些是新找到的材料。',
        pitfall:
          '引用相关不等于支持整句论断，研究对象不同也可能让结论失去可比性。换工具前，抽查简报中的关键句，回到原文核对限定条件，并确认能区分已有材料与新增来源。',
        products: [
          {
            name: 'Gemini Notebook',
            fit: '围绕指定文献整理有据可查的简报',
            why: '当文献范围已经确定，优先用 Gemini Notebook 比较所给材料，并沿引用回查被摘要省略的例外。它更适合整理既有证据，而不是承担开放检索；若重点是发现新来源或逐篇提取研究字段，应考虑另外两款。',
            switch:
              '若要替换 Gemini Notebook，可拿简报中一条有争议的结论试迁。用 Perplexity 查找新的原始来源，用 Elicit 将相关研究整理成比较表。切换前核对新来源是否仍支持原句，并保留原笔记引用对应的段落，避免扩大结论适用范围。',
          },
          {
            name: 'Perplexity',
            fit: '发现线索并追溯网页主张的来源',
            why: '还缺少可用来源时，用 Perplexity 提出范围明确的问题，再追问不同方案的证据差异。它适合先摸清材料分布，但网页引用仍需逐项核实；指定文档内的论证核对或研究字段比较，应交给更贴合这些步骤的工具。',
            switch:
              '若要替换 Perplexity，先选一条搜索回答，整理其实际引用的原始材料。将已取得的文档加入 Gemini Notebook，核对简报论断；用 Elicit 继续寻找研究并比较方法与结果。检查引用究竟指向原始研究还是评论，也别把搜索摘要直接当作提取值。',
          },
          {
            name: 'Elicit',
            fit: '筛选研究并建立可比较的证据表',
            why: '需要解释研究为何得出不同结论时，选 Elicit，从研究问题出发筛选论文，再按研究对象、方法和结果建表。它比单纯汇总回答更贴近证据比较，但提取值仍要回看原文，不能仅凭表格就合并结论。',
            switch:
              '若要替换 Elicit，可先拿证据表中的一篇论文和相关结论做对照。把论文加入 Gemini Notebook，检查论断及其限定；用 Perplexity 补查相关公开来源。迁移前逐项核对研究对象、方法和结果，确认叙述摘要没有掩盖原表中影响比较的差异。',
          },
        ],
      },
      'zh-tw': {
        task: '文獻簡報工具選擇',
        decision:
          '手上已有課程讀物或專案文件，想把簡報論點逐一連回原文時，選 Gemini Notebook。還在找近期資料、需要比較網路上的不同說法時，選 Perplexity。先分清楚缺的是證據，還是既有文件對論點的支持，才不會把找到相關來源誤當成完成查證。',
        trial:
          '兩邊都輸入「遠距工作對團隊協作有何影響，哪些條件會改變結論？」在 Gemini Notebook 放入準備引用的文件，在 Perplexity 指定相同主題與日期範圍。各挑一項正面與負面論點，開啟引用，核對原文是否支持整句、適用對象是否一致，以及摘要是否漏掉限制。',
        pitfall:
          '引用連到相關頁面，不代表原文支持整個論點。切換前挑一段含條件或例外的摘要，逐句回查，確認新工具仍保留限制，沒有把不同研究對象混在一起。',
        products: [
          {
            name: 'Gemini Notebook',
            fit: '以指定文件支撐簡報論點',
            why: '當簡報必須依據老師指定讀物或團隊提供的文件時，優先選它。把資料放進筆記本，要求附引用的比較，再回到段落確認例外。比起另外兩款，它更貼近既有文件的整理工作，但仍須另外處理外部證據搜尋。',
            switch:
              '若要取代 Gemini Notebook，先拿現有簡報中一段比較結論試搬流程。需要補近期公開資料時用 Perplexity，逐一確認引用是否為原始來源。需要整理研究差異時用 Elicit，建立對象、方法與結果欄位，並核對原先文件中的限制是否仍被保留。',
          },
          {
            name: 'Perplexity',
            fit: '補找近期來源與對照說法',
            why: '當你尚未掌握可引用的來源，先用它把問題縮小並限定日期，再追問不同選項的差異。相較於整理指定文件或研究表格，它適合先建立搜尋線索，但引用頁面仍要打開閱讀，不能只憑回答就寫進簡報。',
            switch:
              '若要取代 Perplexity，先挑一個尚未定稿的主張，留下它的來源與原文段落。已收齊文件、要確認主張依據時，改用 Gemini Notebook。若問題轉為比較研究對象與結果，則用 Elicit 整理表格，並檢查找到的論文是否涵蓋原本需要的日期與範圍。',
          },
          {
            name: 'Elicit',
            fit: '把研究差異整理成證據表',
            why: '當簡報需要交代不同研究為何得出不同結論，選它搜尋研究並篩選論文，再把研究對象、方法與結果放進比較表。比起文件問答或網路搜尋，它更適合結構化整理證據，但合併結論前仍須回查方法與結果段落。',
            switch:
              '若要取代 Elicit，先取一篇已整理的論文，保留研究對象、方法與結果作為核對樣本。用 Gemini Notebook 檢查指定論文能否支持簡報文字，用 Perplexity 補找相關公開來源。切換後要確認比較欄位沒有變成籠統摘要，也要重新核對摘錄數值與研究條件。',
          },
        ],
      },
      ko: {
        task: '문헌 검토 브리프',
        decision:
          '확보한 문헌에서 주장의 근거를 짚어 브리프를 쓰려면 Gemini Notebook을, 웹에서 후보 자료와 최근 발표를 찾으며 탐색 범위를 정하려면 Perplexity를 고르세요. 두 도구는 서로 다른 단계에 맞으므로, 검색 결과를 모으는 일과 제공한 문서가 실제로 뒷받침하는 주장을 구분하는 것이 선택의 기준입니다.',
        trial:
          '두 도구에 같은 질문인 ‘대학생 대상 온라인 수업과 대면 수업의 학습 성과를 비교하고 근거의 한계를 설명해 줘’를 입력하세요. Gemini Notebook에는 검토할 논문을 넣고, Perplexity에는 같은 논문 제목과 검색 기간을 지정하세요. 답변마다 원문 접근 여부, 비교 대상의 일치, 결과를 뒷받침하는 구절, 빠진 예외를 확인해 탐색용 결과와 문서에 근거한 답변을 나눠 보세요.',
        pitfall:
          '인용이 붙었다고 해서 문장 전체가 입증되는 것은 아닙니다. 도구를 바꾸기 전에 핵심 주장 하나를 골라 연결된 원문의 대상 집단과 결과가 표현의 범위까지 뒷받침하는지 직접 대조하세요.',
        products: [
          {
            name: 'Gemini Notebook',
            fit: '확보한 문헌에 근거한 주장 정리',
            why: '검토할 논문과 프로젝트 문서가 이미 있다면 자료를 노트북에 모으고, 상반된 결론을 인용과 함께 비교해 달라고 요청하세요. 새로운 문헌을 찾는 일보다 제공한 문서로 설명의 범위를 좁히는 데 적합하며, 요약에서 빠진 조건은 연결된 구절로 돌아가 확인해야 합니다.',
            switch:
              'Gemini Notebook을 대신하려면 먼저 작성한 주장 하나와 그 근거 논문 제목을 옮겨 확인하세요. Perplexity는 관련 발표나 다른 관점의 자료를 찾는 데, Elicit은 연구들을 대상 집단과 방법별로 비교하는 데 맞습니다. 어느 쪽으로 옮기든 기존 문서의 예외 조건이 유지되는지 살피고, 새로 찾은 자료와 원래 제공한 자료를 구분해 기록하세요.',
          },
          {
            name: 'Perplexity',
            fit: '웹에서 근거 후보와 발표 맥락 찾기',
            why: '브리프의 범위를 정하기 전에 어떤 자료가 있는지 알아야 한다면 질문과 날짜 범위를 좁혀 검색하세요. 후속 질문으로 비교 대상을 구체화하고 인용 링크에서 원발표와 해설을 나눌 수 있습니다. 다만 자료를 발견한 것과 해당 자료가 답변의 모든 주장을 뒷받침하는 것은 별개입니다.',
            switch:
              'Perplexity에서 작업을 옮길 때는 검색 답변 전체보다 핵심 주장과 확인한 원문을 먼저 정리하세요. 예를 들어 온라인 수업의 효과를 다룬 논문을 확보했다면 Gemini Notebook에서 해당 문서의 근거 구절을 비교하고, Elicit에서는 연구별 대상과 결과를 표로 검토하세요. 검색 과정에서 찾은 해설이 원논문의 결론처럼 섞이지 않았는지도 함께 확인하세요.',
          },
          {
            name: 'Elicit',
            fit: '연구별 조건과 결과를 비교하는 문헌 검토',
            why: '여러 연구의 차이를 드러내는 브리프라면 연구 질문으로 논문을 찾고 선별한 뒤 대상 집단, 방법, 결과 열을 구성하세요. 문서별 요약보다 비교 가능한 근거를 정리하는 데 맞습니다. 대신 추출된 값은 방법과 결과 부분에 대조해야 하며, 조건이 다른 연구를 그대로 합쳐 해석하지 않아야 합니다.',
            switch:
              'Elicit을 대체하려면 비교표에서 대상 집단이나 결과가 모호한 행을 골라 원논문과 함께 점검하세요. Gemini Notebook은 확보한 문서 사이의 설명과 근거 구절을 비교할 때, Perplexity는 관련 웹 자료와 발표 맥락을 더 찾을 때 활용할 수 있습니다. 옮긴 뒤에도 표의 항목별 의미가 유지되는지, 서로 다른 결과 지표를 같은 것으로 취급하지 않는지 확인하세요.',
          },
        ],
      },
      ja: {
        task: '文献調査と根拠整理',
        decision:
          '手元の論文や資料だけを根拠に主張をまとめるなら Gemini Notebook、関連する発表や論点をウェブから探すなら Perplexity を選びます。文献概要を作る際は、証拠を見つける作業と、採用した資料で主張を裏づける作業を分けると、引用元と記述の対応を確認しやすくなります。',
        trial:
          '両方に「大学生のオンライン授業は対面授業と比べて学習成果にどんな違いがあるか」と質問します。Gemini Notebook には比較対象の論文を入れ、引用箇所に対象者と条件が残っているか確認します。Perplexity には同じ問いで検索させ、参照先が原著論文か解説かを確認します。最後に、結論を支える記述と例外条件をそれぞれ原文と照合します。',
        pitfall:
          '引用が付いていても、結論全体を裏づけているとは限りません。乗り換え前に、同じ主張について参照先を開き、対象者、比較条件、留保まで一致するか確認してください。',
        products: [
          {
            name: 'Gemini Notebook',
            fit: '採用済み資料に基づく論点整理',
            why: '読む資料が決まっているなら、論文やプロジェクト資料をまとめ、引用付きで共通点と相違点を尋ねる使い方に向いています。新しい文献を探す工程とは分け、要約で落ちた条件を元の記述に戻って確認しながら、文献概要の主張を固めたいときに選びます。',
            switch:
              'Gemini Notebook で整理した「オンライン授業の効果」という論点を別の道具へ移すなら、まず検索したい問いと採用済み論文の一覧を用意します。Perplexity は関連する発表や論点の探索、Elicit は研究の発見と対象者や成果の比較表づくりに使います。切り替える際は、元資料に基づく結論と、新しく見つけた情報が混ざっていないか確認してください。',
          },
          {
            name: 'Perplexity',
            fit: 'ウェブ上の証拠候補の探索',
            why: 'まだ読む資料が揃っていないなら、問いと期間を絞って検索し、候補となる情報源を探す入口として選びます。続けて選択肢を比較できますが、参照先が原著や公式発表なのか、解説記事なのかは自分で見分け、回答の主張を支える箇所まで確かめる必要があります。',
            switch:
              'Perplexity から移るなら、検索回答そのものではなく、採用する原著論文と確認したい主張を持ち出します。Gemini Notebook は手元に揃えた資料に基づく引用付きの整理、Elicit は研究ごとの対象者、方法、成果の比較に使います。例えば授業形式の比較では、検索結果の要約にあった留保が、移行後の整理でも残っているか確認してください。',
          },
          {
            name: 'Elicit',
            fit: '研究間の条件と結果の比較',
            why: '複数の研究を同じ観点で読み比べるなら、研究課題から論文を探し、対象者、方法、成果を表に整理する Elicit を選びます。ウェブ上の論点収集や手元資料の要約より、研究間の違いを可視化する作業に向きますが、抽出値は方法と結果の本文で照合する必要があります。',
            switch:
              'Elicit の比較表から文章中心の概要へ移るなら、例えば対象者と学習成果の列を、対応する論文情報とともに整理しておきます。Gemini Notebook では採用済み資料から主張を組み立て、Perplexity では関連する発表や議論を探します。表の結果を文章にまとめる際は、研究ごとの条件差が消えていないか、原論文に戻って確認してください。',
          },
        ],
      },
      fr: {
        task: 'Synthèse de littérature',
        decision:
          'Choisissez Gemini Notebook pour construire une synthèse à partir de documents déjà réunis et retrouver les passages qui étayent chaque affirmation. Préférez Perplexity lorsque votre priorité est de repérer des sources sur le Web, puis de distinguer les annonces originales des commentaires.',
        trial:
          'Posez la même question dans les deux outils, par exemple « Quels effets du télétravail sur la concentration ressortent des publications de 2023 à 2024 ? » Fournissez votre corpus à Gemini Notebook et précisez la période dans Perplexity. Ouvrez les références, vérifiez les réserves et distinguez les documents fournis des sources découvertes.',
        pitfall:
          'Une référence pertinente ne justifie pas forcément toute une phrase. Avant de changer d’outil, vérifiez que le passage cité soutient exactement l’affirmation, avec ses limites de population et de méthode.',
        products: [
          {
            name: 'Gemini Notebook',
            fit: 'Argumentation ancrée dans un corpus fourni',
            why: 'Retenez Gemini Notebook lorsque vos lectures sont déjà rassemblées. Ajoutez les documents, demandez une comparaison sourcée et revenez aux passages pour conserver les nuances. Ce parcours privilégie l’exploitation du corpus fourni plutôt que la découverte de nouvelles études.',
            switch:
              'Si vous quittez Gemini Notebook, reprenez une affirmation de votre synthèse et ses passages justificatifs. Perplexity convient pour chercher des sources complémentaires sur le Web, tandis qu’Elicit sert à comparer les études dans un tableau. Vérifiez que les nouvelles références soutiennent toujours l’affirmation initiale, sans élargir discrètement sa portée.',
          },
          {
            name: 'Perplexity',
            fit: 'Repérage de sources et vérification des références',
            why: 'Préférez Perplexity pour explorer une question précise sur une période donnée, puis comparer les pistes trouvées. Ouvrez les références afin de séparer sources originales et commentaires. Cette recherche facilite le repérage, mais chaque affirmation demande encore une vérification dans la source.',
            switch:
              'Pour remplacer Perplexity, sélectionnez les documents utiles derrière les références plutôt que de reprendre seulement sa réponse. Gemini Notebook convient pour interroger ce corpus délimité. Elicit prend le relais pour repérer des études et comparer leurs résultats. Contrôlez la période couverte et la présence des publications nécessaires à votre synthèse.',
          },
          {
            name: 'Elicit',
            fit: 'Comparaison structurée des preuves issues d’études',
            why: 'Choisissez Elicit si votre synthèse doit confronter populations, méthodes et résultats. Partezz d’une question de recherche, examinez les études proposées et organisez les données en colonnes. Ce travail rend les écarts visibles, mais impose de vérifier les valeurs extraites avant de les combiner.',
            switch:
              'Si vous remplacez Elicit, prenez une ligne de votre tableau et retrouvez les passages décrivant population, méthode et résultats. Gemini Notebook convient pour examiner ces documents et étayer une comparaison rédigée. Perplexity aide à chercher des publications complémentaires. Vérifiez que les différences méthodologiques restent visibles hors du tableau.',
          },
        ],
      },
      de: {
        task: 'Literaturüberblick mit Belegprüfung',
        decision:
          'Wähle Gemini Notebook, wenn du Aussagen für deinen Literaturüberblick anhand bereits vorliegender Dokumente begründen möchtest. Nimm Perplexity, wenn du zunächst im Web nach Belegen suchst. Trenne dabei die Suche nach geeigneten Quellen von der Prüfung, ob deren Inhalt eine konkrete Aussage tatsächlich trägt.',
        trial:
          'Gib beiden dieselbe Beispielfrage zur Wirkung von Homeoffice auf die Arbeitszufriedenheit. Ergänze bei Gemini Notebook deine ausgewählten Dokumente und grenze bei Perplexity den Suchzeitraum entsprechend ein. Vergleiche anschließend, welche Aussagen belegt werden, ob die verlinkten Passagen sie tatsächlich stützen und welche Einschränkungen aus den Quellen in der Antwort fehlen.',
        pitfall:
          'Ein passender Quellenverweis belegt nicht automatisch die ganze Aussage. Öffne vor einem Wechsel die Originalpassage und prüfe, ob untersuchte Gruppe, Zeitraum und Einschränkungen mit deiner Formulierung übereinstimmen.',
        products: [
          {
            name: 'Gemini Notebook',
            fit: 'Aussagen anhand eigener Dokumente absichern',
            why: 'Wähle Gemini Notebook, wenn dein Quellenbestand bereits feststeht. Lass Positionen aus den hochgeladenen Texten mit Belegen gegenüberstellen und kontrolliere die jeweiligen Passagen. Der Schwerpunkt liegt auf deinen Dokumenten, nicht auf der Suche nach zusätzlicher Literatur im Web.',
            switch:
              'Wenn du Gemini Notebook ersetzen möchtest, nimm etwa eine belegte Gegenüberstellung aus deinem Literaturüberblick als Vergleichsaufgabe mit. Perplexity passt zur Suche nach ergänzenden Webquellen, Elicit zur Suche nach Studien und deren tabellarischer Auswertung. Prüfe jeweils, ob die bisher verwendeten Dokumente berücksichtigt werden und Einschränkungen deiner Kernaussage erhalten bleiben.',
          },
          {
            name: 'Perplexity',
            fit: 'Webbelege finden und Quellen einordnen',
            why: 'Nutze Perplexity, wenn du eine eng umrissene Frage zunächst mit Webquellen erschließen möchtest. Begrenze den Zeitraum und verfolge die Referenzen bis zur ursprünglichen Veröffentlichung. Anders als beim Arbeiten mit einem festen Dokumentensatz musst du die gefundenen Quellen erst auswählen und ihre Aussagekraft prüfen.',
            switch:
              'Übernimm beim Ablösen von Perplexity beispielsweise die Originalquellen hinter einer strittigen Aussage, nicht nur den Antworttext. Gemini Notebook eignet sich zur weiteren Prüfung dieser bereitgestellten Dokumente, Elicit zur Suche nach passenden Studien und zum Vergleich ihrer Ergebnisse. Kontrolliere, ob Webkommentare irrtümlich als Forschungsbelege dienen und ob die Quellen deine genaue Aussage tragen.',
          },
          {
            name: 'Elicit',
            fit: 'Studien für einen Literaturüberblick vergleichen',
            why: 'Greife zu Elicit, wenn du Studien systematisch sichten und Unterschiede in Population, Methoden und Ergebnissen sichtbar machen möchtest. Lege dafür passende Tabellenspalten an. Gegenüber einer Webrecherche oder Dokumentzusammenfassung steht der Studienvergleich im Vordergrund, die extrahierten Angaben benötigen jedoch Kontrolle im Originaltext.',
            switch:
              'Wenn du Elicit ersetzen willst, verwende beispielsweise eine Tabellenzeile zu Population, Methode und Ergebnis als Prüfvorlage. Gemini Notebook passt zur belegten Gegenüberstellung der bereitgestellten Studien, Perplexity zur ergänzenden Suche im Web. Prüfe vorab, ob die benötigten Angaben dort nachvollziehbar zusammengetragen werden können und unterschiedliche Messgrößen nicht versehentlich gleichgesetzt werden.',
          },
        ],
      },
      ru: {
        task: 'Подготовка обзора литературы',
        decision:
          'Выбирайте Gemini Notebook, когда материалы уже собраны и нужно обосновать тезис конкретными фрагментами этих документов. Выбирайте Perplexity, когда сначала предстоит найти публикации в интернете и проверить происхождение утверждений. Для обзора литературы разделяйте поиск новых источников и проверку того, что действительно сказано в предоставленных текстах.',
        trial:
          'Дайте Gemini Notebook и Perplexity одинаковое задание, например «Какие данные подтверждают пользу дистанционного обучения взрослых за выбранный период?». В первый добавьте собранные статьи, во втором задайте временные рамки поиска. Сравните, какие утверждения опираются на исходные исследования, совпадают ли изученные группы и подтверждает ли открытый фрагмент источника формулировку ответа.',
        pitfall:
          'Ссылка рядом с тезисом может вести на подходящую страницу, но не подтверждать конкретный вывод. Перед сменой инструмента проверьте ключевой тезис по исходному тексту, включая ограничения выборки и метода исследования.',
        products: [
          {
            name: 'Gemini Notebook',
            fit: 'Обоснование тезисов по собранным документам',
            why: 'Выбирайте его вместо остальных, если набор документов уже определён. Загрузите статьи и попросите сопоставить их выводы со ссылками на фрагменты. Такой подход удобен для подготовки обоснованного тезиса, но поиск недостающих исследований остаётся отдельной задачей.',
            switch:
              'Если заменяете Gemini Notebook, возьмите тезис с оговоркой из загруженной статьи и проверьте, сохранится ли оговорка в новом процессе. Perplexity используйте для поиска дополнительных источников, а Elicit для сравнения исследований в таблице. Отдельно убедитесь, что найденные публикации совпадают с нужными версиями документов и действительно поддерживают исходный тезис.',
          },
          {
            name: 'Perplexity',
            fit: 'Поиск источников для уточнения вопроса',
            why: 'Предпочтите его остальным, когда нужно найти материалы в интернете и сузить тему обзора. Задайте вопрос с временными рамками, затем откройте ссылки и отделите первичные публикации от комментариев. Полученный ответ помогает ориентироваться, но сам по себе не заменяет проверку доказательств.',
            switch:
              'При замене Perplexity сохраните найденную первичную статью и вопрос, который привёл к ней. В Gemini Notebook перенесите документ для проверки конкретного утверждения по тексту. В Elicit используйте исследовательский вопрос для поиска сопоставимых работ. Проверьте, не исчезли ли важные источники и не оказались ли комментарии ошибочно приняты за самостоятельные исследования.',
          },
          {
            name: 'Elicit',
            fit: 'Сопоставление исследований в таблице обзора',
            why: 'Выбирайте его, когда обзор требует сравнения исследований по участникам, методам и результатам. Отберите найденные работы и добавьте соответствующие столбцы. В отличие от поиска страниц или разбора заданных документов, здесь основной результат представляет собой таблицу доказательств, извлечённые значения которой нужно сверять.',
            switch:
              'Если уходите из Elicit, сохраните отобранные статьи и определения столбцов, например критерий включения участников. В Gemini Notebook проверяйте объяснение различий по предоставленным текстам, а через Perplexity ищите дополнительные публикации. Убедитесь, что новый процесс сохраняет различия между группами и методами, а не сводит несопоставимые результаты к общему выводу.',
          },
        ],
      },
      es: {
        task: 'Síntesis de literatura científica',
        decision:
          'Elige Gemini Notebook cuando ya tengas los documentos y necesites fundamentar una afirmación en pasajes concretos. Opta por Perplexity cuando todavía debas localizar evidencia en la web y rastrear su procedencia antes de decidir qué incorporar a tu síntesis.',
        trial:
          'Prueba ambos con la pregunta «¿Qué evidencia publicada entre 2020 y 2024 relaciona teletrabajo y bienestar laboral?». En Gemini Notebook, aporta los artículos disponibles. En Perplexity, pide buscar dentro de ese periodo. Comprueba si cada afirmación tiene respaldo explícito, si distingue asociación de causalidad y si permite localizar las limitaciones citadas.',
        pitfall:
          'Una referencia pertinente puede no respaldar la frase completa. Antes de cambiar de herramienta, abre el pasaje citado y comprueba población, alcance y excepciones, no solo la coincidencia temática.',
        products: [
          {
            name: 'Gemini Notebook',
            fit: 'Fundamentar afirmaciones en documentos reunidos',
            why: 'Escógelo para contrastar interpretaciones dentro de un conjunto de lecturas que ya seleccionaste. Pide una comparación con citas y vuelve a los pasajes originales. Frente a las otras opciones, prioriza trabajar con tus documentos, no descubrir bibliografía nueva.',
            switch:
              'Si sustituyes Gemini Notebook, toma una afirmación de tu borrador y conserva sus pasajes de respaldo. Perplexity encaja para buscar publicaciones adicionales y Elicit para comparar población, métodos y resultados entre estudios. Comprueba que el nuevo proceso mantenga el vínculo entre cada afirmación y la evidencia concreta, sin confundir hallazgos nuevos con documentos ya revisados.',
          },
          {
            name: 'Perplexity',
            fit: 'Localizar fuentes antes de redactar',
            why: 'Prefiérelo cuando necesites explorar qué se ha publicado y seguir las referencias hasta su origen. Formula una pregunta acotada por fechas y compara fuentes. Su búsqueda web sirve para descubrir material, pero una cita pertinente exige revisar qué afirmación respalda.',
            switch:
              'Si dejas Perplexity, selecciona las publicaciones originales que sustentan una conclusión, en lugar de trasladar únicamente la respuesta resumida. Gemini Notebook sirve para interrogarlas como conjunto documental y Elicit para organizar estudios comparables. Revisa que las fuentes elegidas cubran el periodo buscado y que los comentarios secundarios no sustituyan evidencia original.',
          },
          {
            name: 'Elicit',
            fit: 'Comparar evidencia entre estudios',
            why: 'Elígelo cuando la síntesis dependa de comparar estudios y no solo de reunir referencias. Busca con una pregunta de investigación, revisa los artículos encontrados y añade columnas de población, métodos y resultados. Esa estructura requiere comprobar las extracciones antes de combinar conclusiones.',
            switch:
              'Si reemplazas Elicit, conserva una tabla con población, métodos y resultados junto con los artículos correspondientes. Gemini Notebook encaja para fundamentar la redacción en esos documentos y Perplexity para localizar fuentes adicionales. Comprueba en los métodos y resultados originales cualquier valor trasladado y evita agrupar estudios cuyas diferencias cambien la interpretación.',
          },
        ],
      },
      pt: {
        task: 'Síntese crítica da literatura',
        decision:
          'Escolha Gemini Notebook quando a síntese precisar sustentar argumentos nas leituras que você já reuniu. Prefira Perplexity quando ainda faltar encontrar evidências na web e acompanhar suas fontes. A diferença está entre examinar um conjunto definido de documentos e ampliar a busca.',
        trial:
          'Use a mesma pergunta nos dois, por exemplo, quais evidências sobre tutoria universitária foram publicadas entre 2021 e 2024. No Gemini Notebook, forneça as leituras selecionadas. No Perplexity, peça a busca nesse período. Compare o alcance das respostas, abra as referências e confira se cada conclusão respeita a população e as ressalvas da fonte.',
        pitfall:
          'Uma referência pertinente pode não sustentar toda a frase que a acompanha. Antes de trocar de ferramenta, confira se o trecho citado comprova a afirmação ou apenas aborda o mesmo assunto.',
        products: [
          {
            name: 'Gemini Notebook',
            fit: 'Argumentos ancorados nas leituras selecionadas',
            why: 'Prefira este quando o conjunto de leituras já estiver definido e você precisar comparar argumentos com citações. Peça uma síntese das divergências e volte aos trechos originais. A prioridade é aprofundar os documentos fornecidos, não descobrir novas publicações.',
            switch:
              'Ao substituir o Gemini Notebook, leve uma pergunta de comparação e uma lista das leituras usadas. No Perplexity, procure publicações que ampliem o recorte. No Elicit, organize estudos por população, métodos e resultados. Confira se as conclusões continuam apoiadas nos documentos escolhidos, sem tratar fontes recém-encontradas como equivalentes às anteriores.',
          },
          {
            name: 'Perplexity',
            fit: 'Busca inicial com rastreamento de fontes',
            why: 'Escolha este para localizar evidências na web antes de fechar a bibliografia. Delimite tema e período, depois abra as referências para distinguir estudos originais de comentários. Esse caminho amplia a descoberta, mas exige verificar o apoio de cada afirmação.',
            switch:
              'Se estiver deixando o Perplexity, separe os estudos originais das páginas que apenas os comentam. Reúna os documentos selecionados no Gemini Notebook para fundamentar a redação. Use o Elicit para comparar evidências entre estudos. Verifique autoria, período e pertinência antes de aproveitar a seleção como base da revisão.',
          },
          {
            name: 'Elicit',
            fit: 'Comparação estruturada de evidências entre estudos',
            why: 'Prefira este quando a síntese depender de comparar estudos, não apenas resumir textos. Parta da pergunta de pesquisa, selecione os artigos pertinentes e organize população, métodos e resultados em colunas. A estrutura facilita enxergar diferenças, mas as extrações precisam de conferência.',
            switch:
              'Para substituir o Elicit, escolha uma comparação da tabela, como resultados por população, e confira os valores nos artigos. Use o Gemini Notebook para discutir os documentos selecionados com citações. Recorra ao Perplexity para buscar fontes adicionais. Teste se a nova rotina preserva as diferenças metodológicas antes de abandonar a tabela.',
          },
        ],
      },
    },
  },
  {
    slugs: ['whisper', 'otter', 'notta'],
    copy: {
      en: {
        task: 'Transcribing a bilingual meeting',
        decision:
          'Use Whisper for local transcription and timed subtitles. Choose Otter.ai if the team needs to find a decision in its notes and replay the discussion. Check support for your language pair before recording a full meeting.',
        trial:
          'With permission, record one minute that includes a switch of language, two similar names, a deadline and a pause. Transcribe the same clip twice. Check the deadline and names against the recording, open the Whisper captions in a player and try finding the decision in Otter.ai.',
        pitfall:
          'Clicking a timestamp in an app tells you little about the exported file. Open the downloaded transcript in the tool your colleague uses and check the timing, speaker labels and both languages.',
        products: [
          {
            name: 'Whisper',
            fit: 'Local transcription and subtitle files',
            why: 'Install the speech recognition package and FFmpeg, then choose a model that fits your hardware. Whisper lets you process the recording locally and produce timed captions. Budget time to correct names and check subtitle boundaries before publishing.',
            switch:
              'Otter.ai can help you find a decision again. Notta can turn the discussion into follow-up tasks. Before moving recordings off the device, check consent, language support and whether the export keeps your existing subtitle timings.',
          },
          {
            name: 'Otter.ai',
            fit: 'Finding and replaying a decision',
            why: 'Use a keyword to find the discussion in your meeting notes, then replay the exchange to verify who agreed to the deadline. Confirm the names before you share the notes.',
            switch:
              'Keep an example decision and the recording behind it. With Whisper, check the timestamp of that sentence. With Notta, check that the same decision makes it into the action plan.',
          },
          {
            name: 'Notta',
            fit: 'Turning meeting notes into follow-up tasks',
            why: 'Use Notta when the team needs a summary and a list of actions after the meeting. Compare every assigned task with the speaker’s exact words, especially if someone offered to help without taking ownership.',
            switch:
              'Save a reference summary and the original audio. If you move to Whisper, decide who will write the action list. If you move to Otter.ai, try finding the owner and deadline through search.',
          },
        ],
      },
      zh: {
        task: '双语会议转写选型',
        decision:
          '要在本地处理双语录音并导出带时间信息的字幕，选 Whisper，前提是愿意安装软件并复核结果。要在线整理会议、搜索决策并回看相关对话，选 Otter.ai，但应先确认它对实际语种组合和时间标记的处理是否满足交付要求。',
        trial:
          '给 Whisper 和 Otter.ai 使用同一段经参会者同意提供的双语会议录音，包含“周五提交预算，please confirm the owner”、人名、交叠发言和停顿。逐项核对语言切换处是否漏词、人名是否准确、时间标记能否对应原话，再分别检查字幕导出和搜索后回看对话的流程。',
        pitfall:
          '能在工具内跳回原话，不代表导出文本也保留所需时间标记。切换前先导出一段双语样本，核对标记格式和对应位置，别等整理完会议才发现无法交付。',
        products: [
          {
            name: 'Whisper',
            fit: '本地双语录音与字幕交付',
            why: '当交付重点是双语逐字稿和带时间信息的字幕，而不是会议笔记检索时，优先选它。安装开源识别包与 FFmpeg 后，选择模型处理录音；代价是要自己准备运行环境，并复核专名、交叠发言和静音段。',
            switch:
              '替换 Whisper 时，先保留原录音和现有字幕，选一段语言切换处重新核对。Otter.ai 更适合搜索会议决策并回看相关交流，Notta 更适合从转写整理摘要与行动计划。迁移前分别确认双语识别表现、导出时间标记是否可用，以及录音转到在线流程的授权要求。',
          },
          {
            name: 'Otter.ai',
            fit: '搜索会议决策并回看原话',
            why: '如果会后经常需要找出某项决定的讨论过程，选它比只围绕字幕文件工作更顺手。取得参会者同意后记录会议，再搜索转写并回到相关交流；分享跟进笔记前，仍要核实发言人姓名和截止日期。',
            switch:
              '离开 Otter.ai 前，先保存关键决策对应的笔记与原录音，并用一处截止日期讨论检查新流程。Whisper 适合改成本地转写和字幕交付，Notta 适合把对话整理成摘要与行动计划。需要另查的是原有搜索定位习惯如何替代，以及新输出能否保留所需时间信息。',
          },
          {
            name: 'Notta',
            fit: '从会议转写整理后续行动',
            why: '当逐字稿只是中间材料，真正要交付的是决定摘要和后续行动时，可优先考虑它。先转写会议或录音，再生成摘要与行动计划；不过这些整理结果不能替代带时间戳的原话核对，选用前要另验双语内容和时间信息。',
            switch:
              '替换 Notta 时，把一项行动计划连同对应录音片段带到新流程，核对负责人和期限是否仍有原话依据。Whisper 适合保留本地转写与字幕交付，摘要需另行整理；Otter.ai 适合搜索决策并回看讨论。切换前检查行动项如何延续，以及双语转写和时间标记能否满足需求。',
          },
        ],
      },
      'zh-tw': {
        task: '雙語會議 逐字稿整理',
        decision:
          '若雙語錄音需要留在本機處理，並交付含時間碼的字幕，選 Whisper，但要自行安裝與校對。若重點是整理會議紀錄、搜尋決議，再回到當時的對話核實，選 Otter.ai。若時間碼是必要交付項目，改用線上流程前，先確認輸出格式是否符合需求。',
        trial:
          '取得與會者同意後，讓 Whisper 與 Otter.ai 處理同一段中英夾雜的會議錄音，內容可包含「由怡君確認 launch date，下週五回覆」。逐一核對人名、語言切換、期限與重疊發言。檢查 Whisper 字幕的時間碼是否對準原音，再用 Otter.ai 搜尋決議並返回對話，確認可取得的時間資訊能否滿足交付要求。',
        pitfall:
          '能跳回會議中的對話，不代表匯出後仍保留所需時間碼。切換前先匯出一小段，檢查文字與時間資訊是否一起保留，並確認接收端能使用該格式。',
        products: [
          {
            name: 'Whisper',
            fit: '本機轉寫雙語錄音並匯出字幕',
            why: '需要把既有會議錄音留在本機，並產出文字或含時間碼字幕時，選 Whisper。先安裝套件與 FFmpeg，再挑選模型大小處理檔案。相較於以會議紀錄搜尋或行動計畫為主的流程，這條路更貼近字幕交付，但安裝與逐段校對要自行安排。',
            switch:
              '若要取代 Whisper，先拿一份含中英專有名詞的會議錄音試做交接。Otter.ai 適合改以搜尋決議、返回相關對話為主的工作；Notta 適合接著整理摘要與行動計畫。兩者都應先檢查雙語轉寫、人名與期限，並確認匯出內容是否保留你原本依賴的時間資訊。',
          },
          {
            name: 'Otter.ai',
            fit: '搜尋會議決議並回查原始對話',
            why: '會後常需要找出某項決議、回到相關發言確認意思時，選 Otter.ai。先取得所有人的錄音同意，再用逐字稿搜尋關鍵內容。相較於 Whisper 的本機字幕流程與 Notta 的行動計畫整理，這更適合查找會議脈絡，但分享前仍須確認講者姓名與期限。',
            switch:
              '若要離開 Otter.ai，先挑一項曾靠搜尋找到的決議，連同對應錄音測試新流程。Whisper 適合轉向本機處理與時間碼字幕，但要另行安排決議查找方式；Notta 適合把對話接成摘要與行動計畫。切換前核對決議是否完整保留，並檢查時間資訊與講者標示能否支援後續追查。',
          },
          {
            name: 'Notta',
            fit: '把雙語會議接成摘要與行動計畫',
            why: '逐字稿只是中間成果，後續還要整理決議與待辦時，選 Notta。從會議、訪談或錄音開始轉寫，再產生摘要與行動計畫。相較於 Whisper 的字幕交付與 Otter.ai 的會議搜尋，這更貼近後續工作整理，但不能省略對照原文確認責任歸屬與期限的步驟。',
            switch:
              '若要取代 Notta，先挑一份附有行動計畫的雙語會議，逐項標出待辦所依據的原句。Whisper 適合改以本機逐字稿與字幕為交付核心，但摘要與待辦要另外整理；Otter.ai 適合搜尋決議並回查對話。測試時確認每項待辦都找得到依據，也要檢查所需時間資訊是否能保留。',
          },
        ],
      },
      ko: {
        task: '이중 언어 회의 전사',
        decision:
          '녹음을 로컬에서 처리하고 시간 정보가 있는 자막 파일까지 만들어야 한다면 Whisper를 고르세요. 회의 내용을 검색하고 결정이 나온 대화로 돌아가 확인하는 일이 더 중요하다면 Otter.ai가 맞습니다. 다만 두 언어의 전사 품질과 필요한 시간 정보의 제공 방식은 실제 회의 녹음으로 먼저 비교하세요.',
        trial:
          '참석자의 동의를 받은 같은 녹음으로 Whisper에서는 시간 정보가 있는 자막을 만들고 Otter.ai에서는 전사문을 검색해 보세요. 예시 발언은 ‘출시는 금요일이고 담당자는 민수입니다. Please confirm the budget.’로 정하세요. 언어가 바뀌는 지점의 누락, 민수라는 이름, 금요일이라는 기한을 대조하고, 각 발언의 시작 시점을 확인하거나 원래 대화로 돌아갈 수 있는지도 살펴보세요.',
        pitfall:
          '결정이 나온 대화로 돌아가는 기능이 곧 시간 정보가 있는 자막 파일을 뜻하지는 않습니다. 옮기기 전에 실제 녹음으로 필요한 출력 형식을 확보하고, 언어 전환 구간과 긴 침묵 뒤의 시간 표시를 원본과 대조하세요.',
        products: [
          {
            name: 'Whisper',
            fit: '로컬 전사와 시간 정보 자막 제작',
            why: '회의 녹음을 로컬에서 처리하고 자막 파일을 직접 검수하려면 Whisper를 선택하세요. FFmpeg와 패키지를 설치한 뒤 모델 크기를 골라 전사하는 흐름입니다. 회의 기록 검색보다 파일 제작에 초점이 있으므로, 설치와 모델 선택을 맡을 사람이 있고 고유명사나 겹친 발화를 검토할 여유가 있을 때 적합합니다.',
            switch:
              'Whisper를 대신하려면 기존 회의 녹음 하나와 검수한 자막을 비교 자료로 준비하세요. Otter.ai는 결정 사항을 검색하고 해당 대화를 다시 확인하는 쪽에, Notta는 전사문을 요약과 실행 계획으로 정리하는 쪽에 맞습니다. 전환 전에는 필요한 시간 정보가 결과물에 남는지, 두 언어가 섞인 발언이 빠지지 않는지, 이름과 기한을 수정하는 과정이 번거롭지 않은지 확인하세요.',
          },
          {
            name: 'Otter.ai',
            fit: '회의 결정 검색과 발언 재확인',
            why: '전사문을 읽는 데서 끝내지 않고 결정이 나온 맥락을 찾아야 한다면 Otter.ai를 고르세요. 참석자의 동의를 받아 회의를 기록하고 핵심 단어로 검색한 뒤 관련 대화로 돌아가는 흐름입니다. Whisper처럼 로컬 자막 제작을 우선하기보다는, 공유할 후속 메모의 화자 이름과 기한을 확인하는 업무에 무게를 둘 때 맞습니다.',
            switch:
              'Otter.ai에서 옮긴다면 자주 검색하던 결정 사항이 담긴 회의 녹음으로 시작하세요. Whisper에서는 같은 발언을 시간 정보가 있는 자막으로 만들고 찾아가기 편한지 확인하세요. Notta에서는 그 결정이 요약과 실행 계획에 제대로 반영되는지 보세요. 검색으로 맥락을 확인하던 습관을 대체할 수 있는지, 화자 이름과 기한을 원문과 대조하기 쉬운지도 살펴보세요.',
          },
          {
            name: 'Notta',
            fit: '회의 전사에서 후속 실행 계획까지',
            why: '회의가 끝난 뒤 결정 사항과 후속 작업을 정리하는 데 시간이 많이 든다면 Notta를 고려하세요. 대화를 전사한 다음 요약과 실행 계획을 만드는 흐름이 중심입니다. Whisper의 로컬 자막 제작이나 Otter.ai의 대화 검색보다 업무 정리가 우선인 경우에 맞지만, 이중 언어 내용과 필요한 시간 정보는 별도로 검증해야 합니다.',
            switch:
              'Notta를 대체할 때는 기존 요약의 근거가 되는 회의 녹음과 실행 계획을 함께 준비하세요. Whisper는 시간 정보가 있는 자막을 직접 만들고 검수하려는 경우에, Otter.ai는 결정의 근거를 검색해 관련 대화로 돌아가려는 경우에 맞습니다. 옮긴 뒤에도 담당자와 기한을 빠뜨리지 않고 정리할 수 있는지, 요약 없이 원문을 확인하는 부담이 얼마나 생기는지 살펴보세요.',
          },
        ],
      },
      ja: {
        task: '二言語会議の文字起こし選び',
        decision:
          '二言語の録音をローカルで文字起こしし、時刻付き字幕として書き出すならWhisperを選びましょう。導入作業よりも、会議の記録から決定事項を検索して該当する発言に戻る流れを重視するならOtter.aiが候補です。ただし、必要な言語と時刻情報をオンライン側でも扱えるかは、切り替える前に確認してください。',
        trial:
          '参加者の同意を得て、日本語と英語が切り替わり、固有名詞、締切、発言の重なり、無音を含む同じ会議をWhisperとOtter.aiで試します。Whisperでは字幕の開始時刻と録音を照合し、Otter.aiでは決定事項を検索して該当箇所へ戻れるか確認します。両方で名前と締切の誤りを比べ、時刻付きの成果物を必要な形式で残せるかも確かめましょう。',
        pitfall:
          '発言箇所へ戻れることと、時刻付き字幕を書き出せることは別です。乗り換え前に短い録音で実際の出力を確認し、言語が切り替わる箇所でも文字と時刻が対応するか照合してください。',
        products: [
          {
            name: 'Whisper',
            fit: 'ローカル処理で時刻付き字幕を作成',
            why: '録音ファイルから時刻付き字幕を作り、公開前に原音と照合したい場合に選びます。音声認識パッケージとFFmpegを導入し、モデルサイズを選んで処理する流れです。会議記録の検索や行動計画の作成よりも、ローカルでの変換を優先する人向きですが、導入と誤認識の見直しは必要です。',
            switch:
              'Whisperから移るなら、手元の二言語録音を使い、現在の字幕と同じ発言を追えるか試してください。Otter.aiは決定事項の検索と発言の再確認に、Nottaは要約と行動計画の整理に向きます。どちらでも、必要な言語の認識、時刻付き出力の可否、録音をオンラインで扱うことへの同意を確認しましょう。',
          },
          {
            name: 'Otter.ai',
            fit: '会議の決定事項を検索して確認',
            why: '会議後に決定事項を探し、その前後のやり取りへ戻って確認するなら選びます。全員の許可を得て記録し、共有前に話者名と締切を見直す使い方が中心です。字幕ファイルの作成や行動計画の整理を主目的にする場合は、必要な出力が得られるか先に確認してください。',
            switch:
              'Otter.aiを置き換えるなら、検索によく使う決定事項と、その発言を含む録音を試験材料にします。Whisperではローカル処理と時刻付き字幕を試し、Nottaでは同じ会話から要約と行動計画を作ります。検索して発言へ戻る今の手順を代替できるか、話者名や締切を確認する作業が増えないかも比べましょう。',
          },
          {
            name: 'Notta',
            fit: '会話の記録から後続作業を整理',
            why: '文字起こしを読むだけで終わらせず、会議の決定事項を要約と行動計画にまとめたいときに選びます。会議や録音から記録を作り、次の作業を整理する流れに向きます。ただし、今回の必須条件である二言語の認識と時刻付きの出力は、要約の使いやすさとは分けて確かめる必要があります。',
            switch:
              'Nottaから移る場合は、会議録音と、それを基に作った行動計画を比較用に残しましょう。Whisperはローカルでの文字起こしと字幕作成、Otter.aiは会議記録の検索と発言確認が候補です。移行先でも決定事項の根拠をたどれるか、要約や後続作業の整理を別途行う必要があるかを確認してください。',
          },
        ],
      },
      fr: {
        task: 'Transcription de réunion bilingue',
        decision:
          'Choisissez Whisper si vous souhaitez transcrire localement votre réunion bilingue et exporter des sous-titres horodatés, en acceptant une installation technique. Préférez Otter.ai si votre priorité est de retrouver une décision dans les échanges et de consulter vos notes de réunion en ligne.',
        trial:
          'Utilisez le même extrait bilingue, avec un changement de langue, un nom propre et une échéance. Transcrivez le fichier avec Whisper et enregistrez sa lecture dans Otter.ai avec les autorisations nécessaires. Comparez les omissions, les noms et le repérage temporel. Vérifiez aussi si la sortie souhaitée conserve les horodatages.',
        pitfall:
          'Retrouver un échange dans une interface ne garantit pas que son export conserve les horodatages. Avant de changer, exportez un extrait et vérifiez son alignement avec l’audio ainsi que les langues alternées.',
        products: [
          {
            name: 'Whisper',
            fit: 'Sous-titres bilingues en traitement local',
            why: 'Retenez Whisper pour transformer un fichier audio en texte ou en sous-titres horodatés sur votre machine. Ce parcours privilégie le traitement local plutôt que la recherche dans des notes ou la préparation du suivi, mais demande l’installation du logiciel et de FFmpeg.',
            switch:
              'Pour remplacer Whisper, essayez un extrait bilingue déjà sous-titré. Otter.ai convient davantage à la recherche d’une décision dans les échanges, tandis que Notta vise le résumé et le plan d’action. Avant de transférer vos enregistrements, contrôlez les conditions de traitement en ligne et la conservation des horodatages dans les exports.',
          },
          {
            name: 'Otter.ai',
            fit: 'Recherche de décisions dans les réunions',
            why: 'Privilégiez Otter.ai lorsque vous devez chercher une décision dans vos notes puis revenir à l’échange correspondant. Ce fonctionnement sert davantage la consultation des réunions que la production locale de sous-titres. Il faut toutefois confirmer les intervenants et les échéances avant de partager.',
            switch:
              'Si vous quittez Otter.ai, prenez une réunion dont vous retrouvez souvent les décisions. Testez Whisper pour obtenir localement une transcription horodatée, ou Notta pour préparer un résumé et des actions. Vérifiez comment retrouver l’échange source après migration, sans supposer que la recherche ou les repères temporels se transfèrent.',
          },
          {
            name: 'Notta',
            fit: 'Transcription et préparation du suivi',
            why: 'Choisissez Notta si la transcription doit surtout déboucher sur un résumé et un plan d’action. Partez de la conversation pour organiser le suivi plutôt que produire uniquement des sous-titres ou rechercher une ancienne décision. Contrôlez néanmoins les décisions retenues dans la synthèse.',
            switch:
              'Pour remplacer Notta, reprenez une réunion accompagnée de son plan d’action et comparez les décisions à la transcription. Whisper convient au traitement local et aux sous-titres horodatés, tandis qu’Otter.ai facilite la recherche dans les notes. Vérifiez ce qu’il faudra réorganiser manuellement et si les échéances restent rattachées aux bons échanges.',
          },
        ],
      },
      de: {
        task: 'Zweisprachige Meetings mit Zeitmarken',
        decision:
          'Wähle Whisper, wenn du die zweisprachige Aufnahme lokal verarbeiten und zeitlich zugeordnete Untertitel exportieren möchtest. Nimm Otter.ai, wenn du vor allem Entscheidungen in Gesprächsnotizen suchen und zur betreffenden Passage zurückspringen willst. Prüfe dort vorab, ob beide Sprachen und dein gewünschtes Zeitmarkenformat passen.',
        trial:
          'Verwende für beide dieselbe freigegebene Aufnahme, etwa ein deutschsprachiges Meeting mit englischen Projektbegriffen, einer Terminentscheidung und einer kurzen Sprechpause. Installiere für Whisper auch FFmpeg und exportiere zeitlich zugeordnete Untertitel. Suche in Otter.ai nach der Entscheidung. Vergleiche Sprachwechsel, Eigennamen, die Zuordnung zur Audiostelle und die verfügbaren Exportformate.',
        pitfall:
          'Eine auffindbare Gesprächsstelle ist nicht automatisch ein exportierbares Transkript mit Zeitmarken. Prüfe vor dem Wechsel an einer Beispieldatei, ob der Export die benötigten Zeitangaben erhält und Sprachwechsel korrekt wiedergibt.',
        products: [
          {
            name: 'Whisper',
            fit: 'Lokale Transkription mit Untertitelexport',
            why: 'Wähle Whisper statt der beiden anderen, wenn die lokale Verarbeitung und ein Untertitelexport deinen Ablauf bestimmen. Installiere das Paket mit FFmpeg, wähle eine Modellgröße und transkribiere die Aufnahme. Dafür übernimmst du Einrichtung und redaktionelle Kontrolle selbst.',
            switch:
              'Wenn du Whisper ersetzt, nimm eine freigegebene zweisprachige Beispielaufnahme als Vergleich mit. Otter.ai passt, wenn du Entscheidungen über die Suche wiederfinden möchtest. Notta kommt für Zusammenfassungen und Aktionspläne infrage. Prüfe bei beiden Sprachwechsel, verfügbare Zeitmarkenexporte und die Freigabe zur Verarbeitung der Aufnahme, bevor du deinen lokalen Ablauf aufgibst.',
          },
          {
            name: 'Otter.ai',
            fit: 'Entscheidungen in Meetingnotizen wiederfinden',
            why: 'Greife zu Otter.ai, wenn du nach dem Meeting eine Entscheidung suchen und die zugehörige Gesprächspassage erneut aufrufen möchtest. Gegenüber Whispers lokalem Untertitelablauf und Nottas Aktionsplan steht hier das Wiederfinden im Vordergrund. Sprechernamen und Fristen musst du vor dem Teilen bestätigen.',
            switch:
              'Wenn du Otter.ai ablöst, teste eine Aufnahme zu einer konkreten Terminentscheidung samt bisheriger Gesprächsnotiz. Whisper eignet sich für lokale Transkription und zeitlich zugeordnete Untertitel. Notta passt zur Aufbereitung als Zusammenfassung und Aktionsplan. Kontrolliere, ob du die Entscheidung weiterhin zur richtigen Audiostelle zurückverfolgen kannst und ob Namen sowie Fristen stimmen.',
          },
          {
            name: 'Notta',
            fit: 'Gespräche in Folgeaufgaben überführen',
            why: 'Wähle Notta, wenn aus dem zweisprachigen Gespräch neben dem Transkript auch eine Zusammenfassung und ein Aktionsplan entstehen sollen. Lass die Aufnahme transkribieren und bereite anschließend die Folgearbeit auf. Prüfe die Zeitmarkenanforderung gesondert, statt den Aktionsplan als Ersatz dafür zu behandeln.',
            switch:
              'Wenn du Notta ersetzt, vergleiche für dieselbe Aufnahme das Transkript und einen daraus abgeleiteten Folgeauftrag. Whisper passt, wenn lokale Verarbeitung und Untertitel wichtiger werden. Otter.ai hilft beim Suchen nach Entscheidungen und beim Rücksprung ins Gespräch. Prüfe, wie du den bisherigen Aktionsplan weiterführst und ob Zeitangaben sowie zweisprachige Passagen erhalten bleiben.',
          },
        ],
      },
      ru: {
        task: 'Расшифровка двуязычной встречи',
        decision:
          'Выбирайте Whisper, если двуязычную запись нужно обработать локально и получить текст с временными отметками через экспорт субтитров. Otter.ai подойдет, если важнее искать решения в заметках встречи и возвращаться к нужной реплике, а возможность экспорта нужных отметок вы готовы проверить отдельно.',
        trial:
          'Возьмите одну двуязычную запись, которую участники разрешили обрабатывать обоими способами. В Whisper получите субтитры, а в Otter.ai найдите обсуждение того же решения и перейдите к исходной реплике. Сверьте смену языка, имена, одновременную речь и положение временных отметок. Проверьте, сохраняются ли нужные отметки при выгрузке из каждого инструмента.',
        pitfall:
          'Переход к реплике внутри сервиса не гарантирует временных отметок в выгруженном файле. До переноса рабочего процесса экспортируйте пробную расшифровку и откройте ее там, где будете готовить итоговый документ для участников.',
        products: [
          {
            name: 'Whisper',
            fit: 'Локальная расшифровка с экспортом субтитров',
            why: 'Выбирайте Whisper вместо сервисов для заметок, когда исходная запись должна обрабатываться локально, а результат нужен в виде текста или субтитров. Установите пакет и FFmpeg, подберите размер модели. Взамен придется самостоятельно проверить спорные фрагменты перед публикацией.',
            switch:
              'При замене Whisper перенесите одну разрешенную к загрузке двуязычную запись и сохраните исходные субтитры для сравнения. В Otter.ai проверьте поиск решения и возврат к реплике, в Notta сравните резюме и план действий. Отдельно выясните, сохраняются ли временные отметки при экспорте и допустима ли онлайнобработка записи.',
          },
          {
            name: 'Otter.ai',
            fit: 'Поиск решений в заметках встречи',
            why: 'Предпочтите Otter.ai, если после встречи нужно находить конкретные решения в расшифровке и возвращаться к соответствующему разговору. Это удобнее для проверки контекста, чем отдельный файл субтитров, но поддержку обоих языков вашей встречи и подходящий экспорт стоит подтвердить пробной записью.',
            switch:
              'Заменяя Otter.ai, выберите обсуждение с решением, ответственным и сроком, затем сохраните соответствующий фрагмент записи и заметок. Whisper подойдет для локальной расшифровки и субтитров, Notta для резюме и плана действий. Проверьте, не потерялись ли контекст решения, имена участников и связь текста с нужным моментом записи.',
          },
          {
            name: 'Notta',
            fit: 'Расшифровка с подготовкой плана действий',
            why: 'Выбирайте Notta, если расшифровка нужна прежде всего как основа для резюме и последующих действий. Начните с записи встречи, затем проверьте предложенный план по исходному разговору. Для задачи с обязательными временными отметками сначала уточните формат результата, а не ориентируйтесь только на резюме.',
            switch:
              'При уходе с Notta сохраните расшифровку и один план действий, чтобы проверить новый процесс на той же встрече. Whisper выбирайте для локальной обработки и экспорта субтитров, Otter.ai для поиска решений и возврата к обсуждению. Сверьте сроки и ответственных, а также проверьте, как получите итоговый текст с временными отметками.',
          },
        ],
      },
      es: {
        task: 'Transcripción de reuniones bilingües',
        decision:
          'Elige Whisper si necesitas procesar la grabación localmente y exportar subtítulos con tiempos, aceptando instalar y configurar las herramientas. Escoge Otter.ai si buscas consultar decisiones dentro de las notas de reunión y regresar al intercambio correspondiente, tras comprobar cómo maneja tus idiomas.',
        trial:
          'Prueba ambos con la misma grabación bilingüe autorizada que incluya un cambio de idioma, nombres propios, voces superpuestas y una pausa. En Whisper, exporta subtítulos y contrasta sus tiempos con el audio. En Otter.ai, busca una decisión y vuelve al intercambio. Revisa omisiones, atribuciones y opciones de exportación con tiempos.',
        pitfall:
          'Encontrar una intervención desde las notas no equivale a obtener un archivo con tiempos reutilizables. Antes de cambiar, exporta una muestra y comprueba que conserva las referencias temporales que necesitas.',
        products: [
          {
            name: 'Whisper',
            fit: 'Grabaciones locales con subtítulos',
            why: 'Prioriza Whisper cuando el resultado principal sea una transcripción local o subtítulos temporizados. Instala el paquete y FFmpeg, elige el tamaño del modelo y procesa el archivo. A cambio, tendrás que revisar nombres, solapamientos y silencios.',
            switch:
              'Si dejas Whisper, lleva una grabación autorizada y sus subtítulos como referencia. Otter.ai encaja si quieres buscar decisiones y regresar a la conversación. Notta encaja si necesitas convertirla en resumen y acciones. Comprueba en ambos los cambios de idioma y la exportación con tiempos antes de abandonar tu flujo local.',
          },
          {
            name: 'Otter.ai',
            fit: 'Consulta de decisiones en reuniones',
            why: 'Escoge Otter.ai si tu trabajo consiste en localizar acuerdos entre las notas y volver al intercambio para comprobarlos. Ese recorrido resulta más relevante que generar subtítulos locales, pero exige confirmar hablantes y fechas antes de compartir conclusiones.',
            switch:
              'Al sustituir Otter.ai, prueba una reunión autorizada con una decisión y su fecha límite. Whisper sirve para procesar localmente la grabación y exportar subtítulos, aunque debes comprobar cómo consultarás después los acuerdos. Notta orienta el trabajo hacia resúmenes y acciones. Revisa que no pierdas responsables ni referencias temporales necesarias.',
          },
          {
            name: 'Notta',
            fit: 'Reuniones convertidas en seguimiento',
            why: 'Prefiere Notta cuando, además de transcribir, necesites preparar un resumen y un plan de acción. Parte de la conversación y revisa las decisiones propuestas. El foco pasa al seguimiento, por lo que conviene verificar aparte la salida con tiempos.',
            switch:
              'Si reemplazas Notta, conserva una grabación autorizada y su plan de acción para contrastarlos. Whisper encaja cuando prima el procesamiento local con subtítulos, pero tendrás que organizar el seguimiento aparte. Otter.ai permite buscar decisiones y volver al intercambio. Comprueba qué responsables, plazos y referencias temporales debes trasladar por separado.',
          },
        ],
      },
      pt: {
        task: 'Transcrição de reunião bilíngue',
        decision:
          'Escolha Whisper quando a reunião bilíngue precisar ser transcrita localmente, com exportação de legendas temporizadas e revisão manual. Prefira Otter.ai se a prioridade for consultar decisões nas notas e voltar à conversa, verificando antes se os idiomas e a saída com tempos atendem ao trabalho.',
        trial:
          'Use o mesmo trecho autorizado de uma reunião em português e inglês, incluindo uma decisão, um nome próprio e um prazo. No Whisper, exporte legendas temporizadas. No Otter.ai, busque a decisão e retorne à fala correspondente. Compare mudanças de idioma, alinhamento dos tempos e possibilidade de levar esses tempos ao arquivo final.',
        pitfall:
          'Voltar a um trecho da conversa não equivale a exportar uma transcrição com tempos. Antes de migrar, confira se o arquivo de saída preserva as marcações necessárias para sua revisão.',
        products: [
          {
            name: 'Whisper',
            fit: 'Arquivo local com legendas temporizadas',
            why: 'Prefira Whisper para transcrever uma gravação multilíngue localmente e gerar legendas com tempos. Instale o pacote e o FFmpeg, escolha o tamanho do modelo e revise o resultado. A contrapartida é assumir a preparação técnica e a conferência editorial.',
            switch:
              'Ao substituir Whisper, use uma gravação bilíngue autorizada como teste e guarde as legendas exportadas para comparação. Otter.ai faz sentido para buscar decisões e retornar às falas. Notta atende à organização de resumos e ações. Confira em ambos o tratamento dos idiomas e a preservação dos tempos na saída.',
          },
          {
            name: 'Otter.ai',
            fit: 'Consulta de decisões nas notas',
            why: 'Escolha Otter.ai quando o trabalho continuar depois da transcrição, com buscas nas notas para localizar decisões e ouvir o contexto. Grave com a permissão de todos. Em troca dessa navegação, confirme nomes, prazos e a saída temporizada exigida.',
            switch:
              'Se for deixar Otter.ai, separe uma decisão encontrada nas notas e o trecho de áudio correspondente para validar o novo fluxo. Whisper cabe na transcrição local com legendas temporizadas. Notta serve para transformar a conversa em resumo e plano de ação. Verifique se contexto, responsáveis e prazos continuam claros.',
          },
          {
            name: 'Notta',
            fit: 'Transcrição seguida de plano de ação',
            why: 'Prefira Notta quando a entrega incluir transcrição, resumo e organização das próximas ações. Comece pela reunião ou gravação e confira as decisões antes de usar o plano. Para este fluxo bilíngue, valide separadamente os idiomas e as marcações de tempo.',
            switch:
              'Ao trocar Notta, leve uma gravação de referência e compare o resumo e o plano de ação com as falas originais. Whisper se encaixa quando o destino é um arquivo local de legendas temporizadas. Otter.ai favorece buscas nas notas. Confira como reconstruirá o acompanhamento e validará os tempos.',
          },
        ],
      },
    },
  },
  {
    slugs: ['adobe-photoshop', 'gimp', 'pixlr'],
    copy: {
      en: {
        task: 'Editable product photo retouching',
        decision:
          'Choose Adobe Photoshop when the product photo needs layered compositing and nondestructive color adjustments alongside retouching. Choose GIMP when the main job is hiding a background reversibly and letting the next editor refine the subject’s edges through a layer mask.',
        trial:
          'Use the same product photo in Adobe Photoshop and GIMP. Hide the background with a mask, then restore a small section near the product edge. Check against a contrasting layer underneath. Save, close, and reopen each working file, then ask the next editor to locate and revise the mask.',
        pitfall:
          'A clean exported image does not prove the next editor can revise the work. Before switching, reopen the actual handoff file in their tool and check mask editability, not just appearance.',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: 'Layered retouching with reversible color adjustments',
            why: 'Pick Photoshop when you need to balance product color while combining image elements. Keep masks and nondestructive adjustments separate so another editor can revisit decisions. The trade-off is a handoff that requires checking more than the finished appearance.',
            switch:
              'When replacing Photoshop, test a product cutout and its color adjustments rather than moving only an exported image. GIMP fits reversible background masking, while Pixlr fits browser-based object removal or generated replacements. Check which editable elements survive the chosen transfer format before handing off the job.',
          },
          {
            name: 'GIMP',
            fit: 'Reversible background cleanup around product edges',
            why: 'Choose GIMP when background removal is the central task. Paint on a layer mask and inspect the edge against a contrasting layer. This gives the next editor a clear correction point, but does not establish a broader adjustment handoff.',
            switch:
              'If leaving GIMP, use a masked product handle or similarly narrow edge as the transfer example. Photoshop fits a workflow expanding into layered composites and nondestructive color adjustments. Pixlr fits targeted browser edits. Before moving, check whether the receiving editor can restore hidden background areas rather than merely view the cutout.',
          },
          {
            name: 'Pixlr',
            fit: 'Browser-based cleanup and selected-area replacement',
            why: 'Pick Pixlr when the immediate job is removing an unwanted object or describing a replacement for a selected area online. Its supplied workflow addresses local changes, so verify editable handoff behavior before choosing it for a continuing retouching project.',
            switch:
              'When replacing Pixlr, take a product photo with an unwanted prop as your comparison case. Photoshop fits separating retouching from later color and compositing decisions, while GIMP fits reversible background masking. Check whether your existing changes remain revisable in the handoff file or arrive only as altered pixels.',
          },
        ],
      },
      zh: {
        task: '商品照片无损修图交接',
        decision:
          '需要组合商品、背景与阴影，并保留蒙版、混合模式和非破坏性调整时，选 Adobe Photoshop。若主要任务是隐藏原背景，再反复恢复商品边缘，选 GIMP，用可逆蒙版完成处理。两者都应先验证保存后能否继续编辑，再交给下一位修图者。',
        trial:
          '在 Adobe Photoshop 和 GIMP 中打开同一张带细小提手的商品照片，保留原图，用蒙版隐藏背景，并在下方放置反差明显的底色。检查提手空隙、边缘残色和误删区域能否恢复。保存、关闭，再由下一位编辑者重开，确认图层与蒙版仍可分别选择，并能继续修改同一处边缘。',
        pitfall:
          '画面看起来一致，不代表交接后仍能撤回修改。切换前请接手者重开实际保存文件，试着恢复一块被隐藏的背景，别只检查导出的成图。',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: '多图层商品合成与细节修整',
            why: '当商品图需要把多张素材组合起来，再分别修整局部颜色与细节时，优先选它。通过图层、蒙版和非破坏性调整保留修改余地，比只做背景隐藏更贴合这类工作，但交接时也要说明每层用途。',
            switch:
              '替换 Adobe Photoshop 前，先拿一份包含商品、背景和调整的文件试交接。GIMP 适合接续以蒙版隐藏、恢复背景的工作，需检查原有调整能否继续修改。Pixlr 适合在浏览器中局部替换或移除物体，但要另查保存结果是否满足分层重开要求，别直接覆盖原稿。',
          },
          {
            name: 'GIMP',
            fit: '可逆背景遮罩与边缘修补',
            why: '若修图重点是去背景后还能找回误遮的商品部分，可选它用白色蒙版配合黑白笔刷处理，再加反差底层检查边缘。这比多素材合成更聚焦，但颜色调整和后续交接仍需单独验证。',
            switch:
              '准备替换 GIMP 时，把一张已用蒙版隐藏背景的商品图交给接手者，要求恢复提手旁的一小块区域。Adobe Photoshop 更适合继续叠加素材与非破坏性调整，须核对蒙版交接。Pixlr 可用于浏览器内移除杂物或描述替换区域，需确认这些修改是否仍可独立重编。',
          },
          {
            name: 'Pixlr',
            fit: '浏览器内局部替换与杂物移除',
            why: '如果眼前任务是圈出商品旁的杂物并移除，或描述某个选区的替换内容，可选它直接在浏览器中处理。不过，这不同于保留原有图层与蒙版的交接流程，不能仅凭完成画面判断是否符合无损要求。',
            switch:
              '从 Pixlr 转出时，先保留未修改的商品照片，并记录替换或移除过的区域，例如包装旁的道具。Adobe Photoshop 适合重新组织素材、蒙版与调整，GIMP 适合围绕原图做可逆背景遮罩。两边都要检查可交接的实际文件，不能假定已有修改会自动变成独立图层。',
          },
        ],
      },
      'zh-tw': {
        task: '產品照非破壞性修圖交接',
        decision:
          '選擇關鍵是接手者要繼續調色，還是只需修整去背。需要把商品、背景與色彩修正分開管理時，選 Adobe Photoshop，利用圖層、遮色片與非破壞性調整保留修改空間。若主要工作是隱藏背景並反覆修補商品邊緣，選 GIMP，但交接前仍要確認接手者能重新開啟並編輯遮罩。',
        trial:
          '讓 Adobe Photoshop 與 GIMP 使用同一張白底商品照，例如帶透明瓶蓋的保養品。各自保留原圖，以遮色片或圖層遮罩隱藏背景，再於下方放置對比色圖層，檢查瓶蓋、標籤與外緣。儲存後交由下一位編輯者重新開啟，確認圖層仍分開、遮罩可修改，並實際恢復一小塊被隱藏的背景，不能只看預覽是否相同。',
        pitfall:
          '畫面看起來一樣，不代表修改結構還在。切換工具前，請接手者用預定的交接檔重新開啟，分別停用遮罩與調整項目，確認原始商品像素仍可取回，避免只交出已合併的成品。',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: '分層調色與商品合成後續交接',
            why: '若除了去背，還要組合多張商品素材並持續平衡色彩，可優先選 Adobe Photoshop。把素材分層，用遮色片控制顯示範圍，再以非破壞性調整修色，比只處理背景更符合這類工作；代價是交接時必須交代各層用途，並確認接手環境能保留這些修改。',
            switch:
              '離開 Adobe Photoshop 前，先挑一份含商品圖層、遮色片與色彩調整的檔案試交接。GIMP 適合接續以遮罩隱藏或恢復背景的工作，但要核對原有調整是否仍能編輯。Pixlr 則適合在瀏覽器選取局部並替換內容或移除物件，切換前須另查儲存後能否保留下一位編輯者需要的圖層與回復空間。',
          },
          {
            name: 'GIMP',
            fit: '可恢復的商品去背與邊緣修整',
            why: '商品本體不需改動、主要是去除背景時，可選 GIMP。替照片圖層加上白色遮罩，在遮罩上用黑色隱藏背景、白色救回誤遮區域，並墊上對比底色檢查邊緣。這比直接刪除背景更方便反覆修正，但仍需另外驗證交接檔的可編輯性。',
            switch:
              '替換 GIMP 時，先帶走一張保留原圖與圖層遮罩的商品照，測試細小邊緣能否繼續恢復。若後續要加入多張素材並分開調色，Adobe Photoshop 更符合該流程，須檢查遮罩與圖層是否保留。若改用 Pixlr 做局部替換或移除雜物，則先確認儲存再開啟後，是否仍能交付所需的修改結構。',
          },
          {
            name: 'Pixlr',
            fit: '瀏覽器內的商品照局部內容修改',
            why: '需要在瀏覽器開啟商品照，圈選雜物移除，或描述局部替換內容時，可考慮 Pixlr。它適合以選取區域發起內容修改，而不是單純用遮罩隱藏背景。不過，這些操作本身不能證明交接後仍可逐層回修，若非破壞性編輯是必要條件，應先驗證儲存與重開流程。',
            switch:
              '從 Pixlr 換工具時，先保留原始商品照，並用一張已移除旁邊雜物的版本測試交接，不要假定修改區域可以還原。Adobe Photoshop 適合重新建立分層合成與非破壞性調色流程，GIMP 適合以遮罩重新處理背景。兩者都應先核對取得的是可編輯圖層還是合併影像，再決定哪些步驟需要重做。',
          },
        ],
      },
      ko: {
        task: '제품 사진 비파괴 보정',
        decision:
          '제품의 색감과 세부 묘사를 조정하면서 여러 이미지를 합성해야 한다면 Adobe Photoshop을 고르세요. 배경을 숨기고 피사체 가장자리를 되살리는 작업이 중심이라면 GIMP를 선택하세요. 다음 편집자가 이어받을 파일은 어느 쪽이든 다시 열어 마스크와 원본 보존 상태를 확인하세요.',
        trial:
          '같은 제품 사진을 Adobe Photoshop과 GIMP에서 열고 배경을 마스크로 숨겨 보세요. 제품 아래에 대비되는 색의 레이어를 놓고 손잡이나 투명한 부분 주변을 확인하세요. 일부러 가린 제품 가장자리를 복원한 뒤 저장하고 닫으세요. 다음 편집자가 사용할 환경에서 다시 열어 레이어가 분리되어 있는지, 마스크를 수정할 수 있는지, 원본 배경이 남아 있는지 비교하세요.',
        pitfall:
          '화면에서 배경이 사라졌다고 편집 가능한 상태로 전달되는 것은 아닙니다. 도구를 바꾸기 전에 실제 전달할 파일을 상대방 환경에서 열고, 마스크를 껐을 때 숨긴 배경이 돌아오는지 확인하세요.',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: '색감 보정과 다층 제품 합성',
            why: '배경 정리뿐 아니라 제품 색감과 합성 요소까지 따로 조절해야 할 때 고르세요. 마스크와 비파괴 조정을 나누어 적용하면 다음 편집자가 수정할 대상을 구분하기 좋습니다. 단순한 배경 가리기만 필요하다면 이런 작업 구성이 꼭 필요한지 먼저 판단하세요.',
            switch:
              'Adobe Photoshop에서 옮긴다면 제품 사진과 배경 마스크가 있는 전달용 사본으로 시작하세요. GIMP는 배경을 숨겼다가 붓질로 복원하는 작업이 중심일 때 검토하고, 기존 조정과 합성 상태가 어떻게 열리는지 확인하세요. Pixlr는 브라우저에서 특정 영역을 교체하거나 불필요한 물체를 지울 때 검토하되, 다음 편집자에게 필요한 레이어와 수정 가능 상태가 유지되는지 별도로 시험하세요.',
          },
          {
            name: 'GIMP',
            fit: '복원 가능한 제품 배경 가리기',
            why: '제품 자체는 유지하고 배경 경계를 세심하게 다듬는 일이 핵심이라면 고르세요. 흰 마스크에서 배경을 검게 칠하고 잘못 가린 부분은 흰색으로 복원하세요. 대비 레이어로 경계를 점검하는 흐름이 적합하지만, 색감 조정이나 여러 이미지 합성이 주목적이면 Adobe Photoshop과 비교하세요.',
            switch:
              'GIMP를 대신할 도구를 찾는다면 배경 마스크가 적용된 제품 사진을 시험 파일로 쓰세요. Adobe Photoshop은 색감 조정과 여러 이미지 합성을 함께 관리하려는 경우에 맞고, 가져온 마스크가 계속 수정되는지 확인해야 합니다. Pixlr는 선택 영역의 교체나 물체 제거가 필요할 때 살펴보되, 기존 배경을 복원하고 다음 사람이 이어서 편집할 수 있는지 확인하세요.',
          },
          {
            name: 'Pixlr',
            fit: '브라우저에서 제품 주변 요소 수정',
            why: '브라우저에서 사진을 열고 제품 주변의 특정 영역을 바꾸거나 불필요한 물체를 제거하려면 검토하세요. 영역을 선택해 교체 내용을 설명하는 방식이 작업 목적에 맞을 수 있습니다. 다만 이번처럼 원본 보존과 편집 인계가 중요하다면 저장 후 수정 가능 여부를 먼저 검증하세요.',
            switch:
              'Pixlr에서 옮길 때는 수정 전 제품 사진과 현재 결과물을 함께 준비하세요. Adobe Photoshop은 원본 위에 마스크와 조정을 나누고 합성 작업을 이어갈 때 검토하세요. GIMP는 배경을 가역적인 마스크로 정리하는 데 맞습니다. 어느 쪽에서도 Pixlr의 변경 영역을 나중에 다시 수정할 수 있다고 가정하지 말고, 전달 파일에 무엇이 남는지 먼저 확인하세요.',
          },
        ],
      },
      ja: {
        task: '商品写真の非破壊レタッチ',
        decision:
          '商品の色調整と複数画像の合成を別々に管理し、次の担当者にも調整を引き継ぎたいならAdobe Photoshopを選びます。背景を隠して輪郭を整える作業が中心ならGIMPが候補です。どちらも見た目だけで決めず、受け渡す形式で保存して開き直し、マスクや調整を再編集できるか確かめてください。',
        trial:
          '同じ白背景の商品写真をAdobe PhotoshopとGIMPで開き、元画像を残して背景をマスクで隠します。下に濃い色のレイヤーを置き、持ち手の内側や細い縁に背景が残らないか確認してください。それぞれ保存して閉じ、次の担当者の環境で開き直します。レイヤーを個別に表示できるか、マスクを白で塗って隠した部分を戻せるかを比べます。',
        pitfall:
          '完成画像が同じに見えても、引き継ぎ後にマスクまで編集できるとは限りません。乗り換える前に実際の受け渡し形式を試し、次の担当者が隠した背景を戻せるか確認してください。',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: '色調整と合成を分けて残す商品写真',
            why: '背景の切り抜きに加え、商品写真の色や合成素材も後から調整したい場合に選びます。マスク、描画モード、非破壊の調整を使って作業を分けられます。背景処理だけなら工程が増えるため、引き継ぐ担当者が各レイヤーの役割を理解できる整理も必要です。',
            switch:
              'Adobe Photoshopから移すなら、商品本体、背景、色調整を分けた作業ファイルを試してください。GIMPでは背景マスクの修正を引き継げるか確認します。Pixlrはブラウザーで不要物の除去や置き換えを試す場合の候補です。どちらへ移す場合も、見た目の一致だけでなく、元画像と調整箇所を別々に扱えるかを確かめます。',
          },
          {
            name: 'GIMP',
            fit: '背景を戻せる切り抜き作業',
            why: '商品を残して背景だけを隠し、輪郭の修正を次の担当者に渡したい場合に向きます。白いレイヤーマスクを黒で塗って背景を隠し、消し過ぎた部分は白で戻します。色調整や複数素材の合成まで必要なら、背景処理とは別に作業方法を検討してください。',
            switch:
              'GIMPから乗り換える際は、持ち手の内側まで処理した商品写真を使い、マスク付きの状態を移せるか試します。Adobe Photoshopは色調整や合成も分けて管理したい場合の候補です。Pixlrは不要物の除去や背景の置き換えをブラウザーで試す用途に合います。ただし、どちらでも既存のマスクを再編集できるか確認が必要です。',
          },
          {
            name: 'Pixlr',
            fit: 'ブラウザーで試す不要物除去と置き換え',
            why: '商品写真の周囲にある不要物を囲んで除去したり、選択範囲の置き換えを文章で試したりしたい場合に選びます。背景マスクの手直しとは異なる進め方です。次の担当者が元に戻して編集する必要があるなら、変更結果だけでなく編集状態を残せるか先に確認してください。',
            switch:
              'Pixlrから移すなら、不要物を除去する前の写真と処理後の画像を用意し、商品の輪郭や質感を比較してください。Adobe Photoshopは元画像を残した色調整やレイヤー合成に、GIMPはマスクで背景を隠して戻す作業に向きます。完成画像だけを渡して編集を続ける前提にせず、変更箇所を再調整できる状態が引き継がれるか確かめます。',
          },
        ],
      },
      fr: {
        task: 'Retouche produit avec calques',
        decision:
          'Choisissez Adobe Photoshop pour assembler plusieurs vues du produit et affiner couleurs et détails avec des réglages non destructifs. Préférez GIMP si votre intervention consiste surtout à masquer réversiblement le fond, en contrôlant les contours avant de transmettre le travail au prochain éditeur.',
        trial:
          'Ouvrez la même photo de flacon dans Adobe Photoshop et GIMP. Masquez le fond sans effacer les pixels, puis placez un calque contrasté dessous. Vérifiez le bouchon et les reflets transparents. Enregistrez, fermez et rouvrez chaque document. Demandez au prochain éditeur de retrouver le masque et de restaurer une zone cachée.',
        pitfall:
          'Une image visuellement intacte ne garantit pas une reprise modifiable. Avant de changer d’outil, faites rouvrir un document représentatif par votre collègue et vérifiez séparément les calques, les masques et les réglages utilisés.',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: 'Assemblage produit et corrections séparées',
            why: 'Retenez Adobe Photoshop pour combiner plusieurs images du produit, isoler les retouches avec des masques et équilibrer la couleur sans écraser la source. Cette organisation convient mieux aux reprises détaillées, mais demande de préparer des calques compréhensibles pour votre collègue.',
            switch:
              'Avant de quitter Adobe Photoshop, transférez un exemple contenant une photo, un masque et un réglage de couleur. GIMP convient au travail de masquage réversible du fond. Pixlr répond plutôt aux modifications ciblées dans le navigateur. Vérifiez dans chaque destination ce qui reste modifiable après enregistrement et réouverture, sans supposer que les réglages seront conservés.',
          },
          {
            name: 'GIMP',
            fit: 'Détourage réversible du fond',
            why: 'Choisissez GIMP pour cacher le fond au pinceau sur un masque, puis récupérer les parties du produit masquées par erreur. Le contrôle sur un fond contrasté aide à reprendre les contours, mais ce geste ne remplace pas un travail distinct sur la couleur.',
            switch:
              'Si vous remplacez GIMP, prenez une photo détourée dont le masque conserve encore des détails récupérables. Adobe Photoshop convient si vous devez ensuite combiner des vues et séparer les corrections de couleur. Pixlr sert davantage aux remplacements localisés. Testez la récupération du contour et la réouverture du document avant de déplacer vos dossiers.',
          },
          {
            name: 'Pixlr',
            fit: 'Modifications localisées dans le navigateur',
            why: 'Privilégiez Pixlr pour sélectionner une zone et décrire un remplacement, ou entourer un objet à retirer directement dans le navigateur. Pour une transmission avec calques rééditables, ce flux exige toutefois de vérifier la conservation du travail avant de le retenir.',
            switch:
              'Pour quitter Pixlr, conservez la photo source et un exemple de modification ciblée afin de comparer le résultat. Adobe Photoshop convient aux compositions avec masques et réglages séparés. GIMP convient au fond caché par masque réversible. Vérifiez quels éléments restent indépendants dans le fichier transmis, plutôt que de vous fier au seul aperçu.',
          },
        ],
      },
      de: {
        task: 'Produktfotos mit editierbaren Ebenen',
        decision:
          'Wähle Adobe Photoshop, wenn du mehrere Aufnahmen zusammensetzen und Farben mit nichtdestruktiven Anpassungen abstimmen möchtest. Nimm GIMP, wenn vor allem der Hintergrund reversibel ausgeblendet werden soll und du die Motivkanten mit einer Maske gezielt für die spätere Weiterbearbeitung vorbereiten willst.',
        trial:
          'Bearbeite in Adobe Photoshop und GIMP dasselbe Produktfoto, etwa eine helle Tasse vor grauem Hintergrund. Blende den Hintergrund per Maske aus und prüfe den Henkel vor einer kontrastierenden Ebene. Speichere die Arbeitsdateien, schließe sie und öffne sie erneut. Kontrolliere, ob die nächste Person Maske und Bildebene getrennt bearbeiten und ausgeblendete Bereiche wiederherstellen kann.',
        pitfall:
          'Ein sauber exportiertes Vorschaubild belegt keine editierbare Übergabe. Öffne vor dem Wechsel eine gespeicherte Beispieldatei im Zielprogramm und prüfe, ob Masken, Ebenentrennung und vorhandene Anpassungen tatsächlich weiterbearbeitbar bleiben.',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: 'Produktmontagen mit getrennten Farbkorrekturen',
            why: 'Wähle Adobe Photoshop, wenn du Produkt und Umgebung aus mehreren Bildern kombinierst und Farbkorrekturen getrennt vom Ausgangsbild halten möchtest. Masken, Mischmodi und nichtdestruktive Anpassungen passen zu diesem Aufbau, verlangen bei der Übergabe aber eine nachvollziehbare Ebenenstruktur.',
            switch:
              'Wenn du Adobe Photoshop ersetzt, teste eine Produktmontage mit Motivmaske und Farbkorrektur statt nur eines fertigen Exports. GIMP passt zum reversiblen Ausblenden des Hintergrunds, Pixlr zum browserbasierten Entfernen störender Objekte. Prüfe bei beiden anhand der geöffneten Arbeitsdatei, welche Ebenen und Anpassungen erhalten bleiben und welche Arbeitsschritte neu aufgebaut werden müssten.',
          },
          {
            name: 'GIMP',
            fit: 'Reversible Freistellung mit kontrollierten Motivkanten',
            why: 'Nimm GIMP, wenn du den Hintergrund durch schwarzes Malen auf einer weißen Ebenenmaske verbergen und versehentlich verdeckte Motivteile wiederherstellen möchtest. Eine kontrastierende Ebene hilft bei der Kantenkontrolle. Für umfangreiche Montagen mit getrennten Farbkorrekturen bietet Adobe Photoshop den passender beschriebenen Arbeitsablauf.',
            switch:
              'Beim Wechsel von GIMP übernimm ein Produktfoto mit ausgearbeiteter Maske und einer Kontrastebene zur Kantenkontrolle. Adobe Photoshop passt, wenn daraus eine Montage mit separaten Anpassungen werden soll. Pixlr kommt für gezielte Objektentfernung im Browser infrage. Kontrolliere vor der Übergabe, ob die Maske weiter editierbar ist und verdeckte Bildteile wiederhergestellt werden können.',
          },
          {
            name: 'Pixlr',
            fit: 'Gezielte Bildbereinigung direkt im Browser',
            why: 'Wähle Pixlr, wenn du im Browser einen störenden Gegenstand umzeichnen und entfernen oder einen ausgewählten Bereich per Beschreibung ersetzen möchtest. Für die geforderte spätere Ebenenbearbeitung solltest du jedoch zuerst prüfen, ob sich dein konkreter Bearbeitungsstand entsprechend speichern und wieder öffnen lässt.',
            switch:
              'Wenn du Pixlr ablöst, teste ein Produktfoto mit einem entfernten Hintergrundobjekt und bewahre das Ausgangsbild für den Vergleich auf. GIMP eignet sich, wenn stattdessen eine reversible Hintergrundmaske gebraucht wird. Adobe Photoshop passt zu mehrteiligen Montagen und getrennten Anpassungen. Prüfe, ob vorhandene Änderungen einzeln zugänglich bleiben oder nur als fertiges Bild vorliegen.',
          },
        ],
      },
      ru: {
        task: 'Послойная ретушь товара',
        decision:
          'Выбирайте Adobe Photoshop, если для фотографии товара нужны составной фон, настройка цвета и правки без перезаписи исходника. Выбирайте GIMP, если основная работа заключается в аккуратном скрытии фона маской. Для передачи следующему редактору в обоих случаях проверьте повторное открытие рабочего файла и доступность отдельных правок.',
        trial:
          'Возьмите одну фотографию товара со светлыми краями на пёстром фоне. В Adobe Photoshop и GIMP скройте фон маской, подложите контрастный слой и восстановите небольшой участок края. Сохраните рабочие файлы, закройте и откройте заново. Проверьте, можно ли отдельно выбрать маску, вернуть скрытый фон и передать файл следующему редактору без сведения слоёв.',
        pitfall:
          'Внешне правильная картинка ещё не означает, что правки доступны следующему редактору. Перед переходом попросите коллегу открыть пробный рабочий файл, изменить маску и вернуть скрытый участок исходного снимка.',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: 'Ретушь товара с составным фоном и настройкой цвета',
            why: 'Выбирайте Adobe Photoshop, когда нужно объединить несколько изображений, согласовать цвет и оставить корректировки отдельно от исходника. Маски, режимы наложения и неразрушающие настройки подходят для такой сборки, но требуют внимательной организации слоёв перед передачей коллеге.',
            switch:
              'При замене Adobe Photoshop сначала перенесите пробную фотографию с маской и цветовой корректировкой. GIMP рассматривайте для обратимого скрытия фона, а Pixlr для замены выделенной области по описанию или удаления лишнего объекта. В обоих случаях проверьте, какие элементы остаются отдельно редактируемыми после сохранения и повторного открытия у коллеги.',
          },
          {
            name: 'GIMP',
            fit: 'Обратимое отделение товара от фона',
            why: 'Выбирайте GIMP, если задача сосредоточена на границе товара, а не на сборке сложной композиции. На белой маске скрывайте фон чёрным и возвращайте детали белым. Такой процесс позволяет исправлять выделение, но аккуратность края придётся проверять на контрастной подложке.',
            switch:
              'Если уходите с GIMP, возьмите файл с товаром, маской и контрастной подложкой. Adobe Photoshop подойдёт для дальнейшей сборки изображения и неразрушающей настройки цвета, Pixlr для локальной замены или удаления объекта в браузере. Перед переносом всей работы проверьте сохранность маски и возможность следующему редактору восстановить скрытые детали.',
          },
          {
            name: 'Pixlr',
            fit: 'Локальная замена участка фотографии в браузере',
            why: 'Выбирайте Pixlr, когда важнее открыть снимок в браузере и заменить выделенный участок по описанию либо убрать обведённый объект. Для обязательной передачи редактируемых слоёв сначала проведите пробу, поскольку приведённых возможностей недостаточно, чтобы подтвердить сохранение обратимых правок.',
            switch:
              'При замене Pixlr начните с исходной фотографии и примера участка, который требовал замены. Adobe Photoshop выбирайте для послойной композиции с отдельными корректировками, GIMP для ручного скрытия фона обратимой маской. Проверьте, что переносите именно исходник, а не только готовый результат, и что коллега сможет продолжить правку после открытия.',
          },
        ],
      },
      es: {
        task: 'Retoque de producto reversible',
        decision:
          'Elige Adobe Photoshop si necesitas combinar imágenes y ajustar el color sin sobrescribir la foto original. Prefiere GIMP si el trabajo principal consiste en ocultar el fondo con una máscara reversible y revisar cuidadosamente el contorno del producto.',
        trial:
          'Usa la misma foto de un frasco sobre fondo claro en Adobe Photoshop y GIMP. Oculta el fondo mediante una máscara y comprueba el borde sobre una capa de color contrastante. Guarda, cierra y vuelve a abrir cada documento. Verifica que puedas recuperar el fondo y editar la máscara por separado.',
        pitfall:
          'Un resultado visual correcto no garantiza que el siguiente editor pueda modificarlo. Antes de cambiar de herramienta, comparte un archivo de prueba y comprueba que conserve capas y máscaras editables.',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: 'Composición por capas con ajustes reversibles',
            why: 'Escógelo cuando debas integrar varias imágenes del producto y equilibrar su color con ajustes no destructivos. Las máscaras y los modos de fusión permiten trabajar por partes, aunque tendrás que organizar las capas para facilitar el relevo.',
            switch:
              'Si vas a sustituir Adobe Photoshop, prueba a trasladar una composición con la foto original y su máscara. GIMP encaja para continuar el recorte reversible del fondo. Pixlr sirve para plantear sustituciones de zonas en el navegador. Antes de entregar, comprueba qué elementos siguen separados y editables en la herramienta elegida.',
          },
          {
            name: 'GIMP',
            fit: 'Recorte de fondo mediante máscara reversible',
            why: 'Elígelo si necesitas ocultar el fondo y corregir el contorno sin borrar partes de la foto. Pinta sobre la máscara y revisa contra una capa contrastante. Este flujo se centra en el recorte, no en generar reemplazos.',
            switch:
              'Al dejar GIMP, lleva una foto cuyo fondo esté oculto con máscara y comprueba si puedes recuperar una zona del sujeto tras abrirla. Adobe Photoshop encaja si después necesitas componer imágenes y ajustar colores. Pixlr resulta pertinente para reemplazos descritos con texto, pero debes verificar cómo conservar el trabajo editable.',
          },
          {
            name: 'Pixlr',
            fit: 'Cambios localizados desde el navegador',
            why: 'Úsalo si la tarea pasa de retocar el producto a sustituir una zona mediante una descripción o eliminar un objeto señalado. Su propuesta encaja con cambios localizados en línea, pero exige comprobar aparte la entrega no destructiva.',
            switch:
              'Si reemplazas Pixlr porque otro editor debe retomar el retoque, usa una foto con un objeto eliminado como prueba de entrega y conserva también el original. Adobe Photoshop encaja para reconstruir el trabajo por capas y ajustes. GIMP sirve para rehacer el fondo con máscara. Comprueba qué cambios siguen siendo reversibles.',
          },
        ],
      },
      pt: {
        task: 'Retoque com camadas reutilizáveis',
        decision:
          'Escolha Adobe Photoshop para retocar o produto e combinar imagens com máscaras e ajustes sem sobrescrever a origem. Prefira GIMP quando a tarefa principal for esconder o fundo com uma máscara reversível, conferindo o contorno antes de passar o arquivo adiante.',
        trial:
          'Abra a mesma foto de um frasco no Adobe Photoshop e no GIMP. Oculte o fundo com uma máscara e coloque uma camada contrastante por baixo. Compare o contorno da tampa e a transparência do vidro. Salve, feche e reabra cada arquivo, verificando se o próximo editor consegue selecionar a máscara e recuperar o fundo.',
        pitfall:
          'Um recorte visualmente correto não garante uma entrega editável. Antes de trocar de ferramenta, reabra uma cópia no destino e confira se máscara e foto continuam separadas, sem depender apenas da aparência.',
        products: [
          {
            name: 'Adobe Photoshop',
            fit: 'Retoque e composição com ajustes reversíveis',
            why: 'Prefira este fluxo quando, além de recortar o produto, precisar equilibrar cores e combinar imagens. Separe os elementos em camadas e refine com máscaras e ajustes não destrutivos, mantendo uma estrutura de edição mais elaborada para a próxima pessoa.',
            switch:
              'Ao sair do Adobe Photoshop, teste uma cópia da foto com a máscara do produto e o ajuste de cor. GIMP se encaixa na revisão manual do recorte, enquanto Pixlr atende alterações localizadas no navegador. Confira no destino quais partes continuam editáveis e se a aparência depende de ajustes que não foram preservados.',
          },
          {
            name: 'GIMP',
            fit: 'Recorte reversível com conferência de bordas',
            why: 'Escolha GIMP quando o trabalho se concentrar em ocultar o fundo sem apagar a foto. Pinte na máscara e revise as bordas sobre uma camada contrastante, priorizando o controle manual do recorte em vez de solicitar substituições geradas.',
            switch:
              'Para substituir GIMP, leve uma cópia com a foto original, a máscara e a camada de contraste. Adobe Photoshop faz sentido se a próxima etapa envolver composição e equilíbrio de cor. Pixlr serve para remover objetos ou pedir substituições localizadas. Antes da mudança, verifique se o recorte permanece recuperável no arquivo entregue.',
          },
          {
            name: 'Pixlr',
            fit: 'Alterações localizadas feitas no navegador',
            why: 'Considere Pixlr quando precisar selecionar uma área e pedir uma substituição ou remover um objeto no navegador. Esse caminho atende mudanças pontuais, mas exige verificar a preservação do material editável antes de adotá-lo para uma entrega com camadas reutilizáveis.',
            switch:
              'Se estiver deixando Pixlr para entregar um retoque revisável, separe a foto de origem e uma versão com a alteração localizada. Adobe Photoshop se encaixa na organização de uma composição com ajustes não destrutivos. GIMP atende o recorte por máscara. Teste o que permanece separado e confirme se será necessário refazer alguma intervenção.',
          },
        ],
      },
    },
  },
  {
    slugs: ['trello', 'asana', 'clickup'],
    copy: {
      en: {
        task: 'Release dependencies and handoffs',
        decision:
          'Choose Trello when the missed deadline calls for visually reprioritizing release work and reserving recovery time in Planner. Choose Asana when recovery depends on routing incoming requests, alerting teammates, and assigning follow-up actions rather than reorganizing the release board by hand.',
        trial:
          'Use the same example in Trello and Asana, a release with testing overdue, approval waiting on testing, and publishing waiting on approval. In Trello, organize the work and reserve recovery time in Planner. In Asana, configure request routing and follow-up assignments. Check whether each handoff has an owner and the revised sequence is clear.',
        pitfall:
          'A rescheduled task does not necessarily resolve downstream handoffs. Before switching, check whether the missed testing deadline leaves approval and publishing visibly waiting, and whether someone must manually update their next actions.',
        products: [
          {
            name: 'Trello',
            fit: 'Visual recovery planning with reserved work time',
            why: 'Pick Trello when the immediate job is to collect release cleanup tasks, reorder them visually, and drag priority work into Planner. This favors hands-on recovery planning over Asana’s request routing or ClickUp’s explicit dependency setup.',
            switch:
              'When replacing Trello, use the overdue testing task and its waiting approval as a migration sample. Asana fits if incoming blockers need routing and assigned follow-ups. ClickUp fits if the release needs explicit dependencies and custom statuses. Check how the recovery time reserved in Planner will be represented before moving the remaining work.',
          },
          {
            name: 'Asana',
            fit: 'Request-driven blocker routing and follow-up',
            why: 'Pick Asana when release recovery starts with incoming blocker requests that need classification, routing, alerts, and assigned follow-up actions. The setup effort serves coordinated handoffs rather than Trello’s calendar planning or ClickUp’s dependency-focused project structure.',
            switch:
              'When replacing Asana, take a blocker request that routes to testing and assigns an approval follow-up. Trello fits if someone will organize that work visually and reserve recovery time. ClickUp fits if dependencies should structure the release. Check how routing rules, alerts, and follow-up ownership will be handled in the replacement.',
          },
          {
            name: 'ClickUp',
            fit: 'Dependency-led release tracking across waiting stages',
            why: 'Pick ClickUp when you need to break the release into tasks, add dependencies, and distinguish waiting stages with custom statuses. Boards or Gantt charts support progress tracking, with more structure to maintain than a visual recovery plan in Trello.',
            switch:
              'When replacing ClickUp, move a sample chain from testing through approval to publishing, including the missed deadline and waiting statuses. Trello fits a manually maintained visual plan with reserved work time. Asana fits request-driven routing and follow-ups. Check how the dependency relationships and custom statuses will remain understandable without assuming equivalent behavior.',
          },
        ],
      },
      zh: {
        task: '发布依赖与交接管理',
        decision:
          '如果发布协调主要靠看板梳理待办，再为优先工作预留日历时间，选 Trello。如果交接从需求提交开始，需要自动分类、分派并提醒接手人，选 Asana。遇到一次延期时，选择重点是重新安排工作时间，还是把后续行动交到合适的人手里。',
        trial:
          '在 Trello 和 Asana 中都录入同一组示例工作，包括测试通过后打包、打包后发布，并把测试标为延期。在 Trello 中整理看板并调整 Planner 的工作安排，在 Asana 中设置请求分类、流转和提醒。逐项核对打包是否仍被误当作可开始、交接对象是否明确、延期后的待办是否有人接手，记录哪些步骤仍需人工处理。',
        pitfall:
          '看板上的前后顺序不一定代表依赖已被约束。切换前，把前置测试改为延期，检查后续任务是否仍显示可推进，以及接手人能否看懂阻塞原因。',
        products: [
          {
            name: 'Trello',
            fit: '用看板和日历协调发布待办',
            why: '当你更需要亲手整理发布顺序，并把优先任务拖入日历留出执行时间时，选 Trello。它适合把协调重点放在可视化安排上，代价是依赖判断与交接提醒不能仅凭卡片位置来确认。',
            switch:
              '替换 Trello 时，先拿一张因测试延期而搁置的打包卡片试迁，保留负责人、阻塞说明和原定安排。若主要问题是请求分派与接手提醒，可试 Asana；若要明确记录任务依赖并查看进度，可试 ClickUp。分别检查原有日历安排如何承接，以及阻塞原因是否仍清楚。',
          },
          {
            name: 'Asana',
            fit: '把发布请求分派给交接负责人',
            why: '当发布工作从不断进入的请求开始，需要分类、流转和指定后续负责人时，选 Asana。先搭好无代码自动化，再用提醒推动交接，比单纯整理看板更贴近这一流程，但延期后的依赖关系仍要单独核验。',
            switch:
              '替换 Asana 时，挑一条从测试延期到通知打包负责人的请求流程，记录分类条件、接手对象和提醒内容。若团队想改为手动整理优先级并预留工作时间，可试 Trello；若重点转向依赖和阶段进度，可试 ClickUp。迁移前检查原有自动分派与提醒是否需要重新设置。',
          },
          {
            name: 'ClickUp',
            fit: '按任务依赖追踪发布阻塞',
            why: '当一次测试延期会牵动打包与发布，且你需要明确添加依赖、用自定义状态区分阶段时，选 ClickUp。把项目拆成任务，再通过看板或甘特图跟踪进度，代价是需要维护依赖关系和状态含义。',
            switch:
              '替换 ClickUp 时，先迁出测试、打包和发布这条依赖链，保留阻塞关系与状态含义。若只需直观看待办并安排执行时间，可试 Trello；若更在意请求自动分类和交接提醒，可试 Asana。不要只对照任务名称，还要检查延期影响在新工具中如何表达、由谁更新。',
          },
        ],
      },
      'zh-tw': {
        task: '版本發布交接追蹤',
        decision:
          '若發布工作主要靠人判斷先後順序，且需要替優先任務保留處理時間，選 Trello。若需求持續進來，交接又常卡在分類、指派與提醒，選 Asana。面對一次逾期，前者適合重新安排工作時段，後者適合協調後續負責人的行動。',
        trial:
          '兩邊都建立同一組範例工作，包含測試、修正與發布，並把測試設成逾期。在 Trello 用看板整理順序，再將優先修正工作拖入 Planner。在 Asana 設定需求分類、分派與提醒。逐項核對逾期後誰接手、下一步是否清楚，以及哪些調整仍需人工完成。',
        pitfall:
          '看得到任務順序，不代表相依關係已被保留。切換前用測試逾期的案例，核對修正與發布的先後限制、負責人及後續安排，避免只搬走任務名稱。',
        products: [
          {
            name: 'Trello',
            fit: '以看板交接並保留補救時段',
            why: '當發布協調重點是整理待辦、目視確認進度，再替急件安排處理時間，可選 Trello。先把需求收進 Inbox，整理到看板，再將優先修正工作拖入 Planner。相較另外兩款，這條流程偏重人工排程，相依限制仍要另外核對。',
            switch:
              '若要替換 Trello，先整理逾期測試卡片上的負責人、交接條件與已安排時段。需要將新需求分類並交給適當人員時，可試 Asana。需要明確建立修正與發布的相依關係時，可試 ClickUp。切換前確認原本保留的補救時段是否仍有對應安排。',
          },
          {
            name: 'Asana',
            fit: '將發布需求分流並安排後續接手',
            why: '當發布工作反覆收到新需求，而且每次都要分類、轉交並提醒接手者，選 Asana 較貼近這種協調方式。用無程式碼自動化分派工作，再指定後續行動。代價是要先釐清分流規則，不能把需求分派直接當成相依順序管理。',
            switch:
              '若要替換 Asana，拿一筆因測試逾期而新增的修正需求，記下分類規則、接手者與提醒內容。改用 Trello 時，檢查看板與 Planner 是否足以支撐人工交接。改用 ClickUp 時，測試相依關係與自訂狀態如何呈現阻塞，並核對原本的分派與提醒需求。',
          },
          {
            name: 'ClickUp',
            fit: '以相依關係追蹤發布阻塞',
            why: '若這次發布最需要釐清測試逾期會卡住哪些後續工作，選 ClickUp。把專案拆成任務，加入相依關係與自訂狀態，再用看板或甘特圖追蹤。相較另外兩款，這種做法更著重工作結構，也需要先花心力整理任務間的關聯。',
            switch:
              '若要替換 ClickUp，先挑出測試、修正與發布之間的相依關係，以及用來標示等待交接的狀態。Trello 適合改以看板整理工作並保留處理時段，但要核對先後限制如何留下。Asana 適合承接需求分流與後續指派，切換前應確認阻塞資訊是否仍能讓接手者看懂。',
          },
        ],
      },
      ko: {
        task: '출시 의존성과 인계 관리',
        decision:
          '출시 준비 작업을 눈으로 정리하고 마감이 밀린 작업의 시간을 다시 확보하려면 Trello를, 접수된 요청을 분류하고 담당자에게 후속 조치를 넘기는 흐름이 중요하면 Asana를 고르세요. 작업 간 선후 관계 자체를 관리해야 한다면 두 도구만 비교하지 말고 ClickUp도 함께 검토하는 편이 좋습니다.',
        trial:
          'Trello와 Asana에 똑같이 ‘검수 지연으로 출시 공지 전달이 늦어진 상황’을 입력하세요. Trello에서는 검수와 공지를 카드로 정리하고 Planner에서 검수 시간을 다시 잡아보세요. Asana에서는 검수 요청을 분류하고 담당자에게 전달하는 자동화와 후속 조치를 구성하세요. 그런 다음 다음 담당자가 누구인지, 변경된 일정이 어디에 보이는지, 지연 사실을 알리는 데 수동 작업이 얼마나 남는지 각각 확인하세요.',
        pitfall:
          '마감일을 옮겼다고 뒤따르는 작업 일정이나 담당자 알림까지 바뀐다고 생각하기 쉽습니다. 전환 전에 검수 마감만 변경해 보고, 공지 작업과 인계 알림에 무엇이 반영되는지 직접 확인하고 수동 처리 항목을 적어두세요.',
        products: [
          {
            name: 'Trello',
            fit: '작업 시각화와 지연 업무 시간 확보',
            why: '담당자가 밀린 검수를 언제 처리할지 직접 정해야 한다면 Trello를 고르세요. Inbox에 모은 할 일을 보드에 정리하고 우선 작업을 Planner로 옮겨 시간을 확보할 수 있습니다. 다만 출시 전체의 선후 관계와 인계 처리는 별도로 확인해야 합니다.',
            switch:
              'Trello에서 옮긴다면 검수 카드와 뒤따르는 공지 카드를 예시로 삼아 담당자, 마감일, 인계 조건부터 정리하세요. Asana는 요청 분류와 전달, 후속 조치 배정이 필요한 흐름에 맞습니다. ClickUp은 두 작업의 의존성과 진행 상태를 관리할 때 검토하세요. 어느 쪽이든 보드에서 쓰던 정보와 Planner로 확보했던 작업 시간을 어떻게 이어갈지 확인한 뒤 전환하세요.',
          },
          {
            name: 'Asana',
            fit: '요청 접수부터 담당자 인계까지 조율',
            why: '출시 요청이 들어올 때마다 분류하고 담당자를 정하는 일이 병목이라면 Asana를 선택하세요. 코드 없이 자동화를 구성해 작업을 전달하고 알림과 후속 조치를 연결하는 흐름에 적합합니다. 다만 이번 지연이 후속 일정에 미치는 영향까지 어떻게 확인할지는 따로 점검해야 합니다.',
            switch:
              'Asana를 대체할 때는 검수 요청을 분류해 담당자에게 넘기던 자동화와 알림 조건을 먼저 적어두세요. Trello는 해당 작업을 보드로 정리하고 실행 시간을 확보하는 쪽에 맞지만 기존 전달 흐름을 어떻게 유지할지 확인해야 합니다. ClickUp은 검수와 공지의 의존성을 관리할 때 어울립니다. 옮긴 뒤에도 같은 담당자가 같은 조건에서 후속 조치를 받는지 시험하세요.',
          },
          {
            name: 'ClickUp',
            fit: '선행 작업 지연과 후속 작업 추적',
            why: '검수가 끝나야 공지를 진행할 수 있다는 선후 관계가 핵심이면 ClickUp을 고르세요. 프로젝트를 작업으로 나누고 의존성과 맞춤 상태를 설정한 뒤 보드나 간트 차트로 진행을 살필 수 있습니다. 대신 요청 접수와 시간 확보보다 관계 설정부터 정리하는 접근이 필요합니다.',
            switch:
              'ClickUp에서 벗어나려면 검수와 공지 사이의 의존성, 맞춤 상태를 먼저 기록하세요. Trello는 작업을 시각적으로 정리하고 밀린 검수 시간을 확보할 때 검토하되 선후 관계를 어떻게 표시할지 확인해야 합니다. Asana는 요청 전달과 후속 담당자 배정을 중심으로 재구성할 때 맞습니다. 어느 도구로 옮기든 검수가 늦어진 상황에서 공지 담당자가 무엇을 보고 기다릴지 시험하세요.',
          },
        ],
      },
      ja: {
        task: 'リリースの依存関係と引き継ぎ管理',
        decision:
          '遅れた作業を見ながら、優先順位と作業時間を組み直すならTrelloを選びます。依頼の分類や担当者への引き継ぎを自動化したいならAsanaが候補です。ただし、今回のように締め切りの遅れが後続作業へ及ぼす影響を追う場合は、依存関係を設定できるClickUpも比較してください。',
        trial:
          '両方に同じ例として「実装、検証、公開準備」を登録し、検証だけを予定より遅らせます。Trelloではボードで順序を見直し、Plannerで検証の作業時間を確保してください。Asanaでは検証に関する依頼を分類して担当者へ回し、通知と後続アクションを設定します。公開準備を誰が止め、再開を誰に伝えるかまで確認してください。',
        pitfall:
          '担当者への通知と、後続作業を開始できる条件は別です。移行前に検証を未完了にしたまま、公開準備の担当者が待機理由と再開条件を把握できるか確認してください。',
        products: [
          {
            name: 'Trello',
            fit: 'ボードと作業時間の組み直し',
            why: '遅延後にまず作業の優先順位を整理し、取り組む時間を確保したい場合に向きます。Inboxのタスクをボードで整理し、優先する作業をPlannerへ移します。依頼の自動振り分けよりも視覚的な整理を重視する選択で、後続作業への影響は別途確認する運用が必要です。',
            switch:
              'Trelloから移るなら、遅れた検証タスクと公開準備への引き継ぎ条件を移行例にしてください。Asanaでは検証依頼の分類、担当者への振り分け、通知を試します。ClickUpでは検証と公開準備の依存関係を設定します。ボード上の並び順だけで伝えていた着手条件が、移行後も担当者に伝わるか確認してください。',
          },
          {
            name: 'Asana',
            fit: '遅延対応の依頼と担当者への引き継ぎ',
            why: '遅延そのものより、対応依頼の振り分けやフォローの抜けが課題なら選びたい製品です。受け付けた依頼をノーコードの自動化で分類し、担当者への通知と後続アクションにつなげます。作業時間の確保や依存関係の可視化を主眼にする場合は、ほかの候補とも比較が必要です。',
            switch:
              'Asanaを置き換える際は、遅延報告から担当者へのフォローまでの流れを移行例にします。Trelloでは対応タスクをボードで整理し、Plannerで作業時間を確保する運用を試してください。ClickUpでは関連タスクの依存関係と状態を整理します。現在の自動振り分けや通知を、移行先でどう扱うか確認が必要です。',
          },
          {
            name: 'ClickUp',
            fit: '依存関係を踏まえたリリース進行管理',
            why: '検証の遅れによって公開準備が待ちになるなど、作業間のつながりを管理したい場合に選びます。プロジェクトをタスクに分け、依存関係とカスタムステータスを設定し、ガントチャートで進行を確認します。依頼の振り分けや個人の作業時間確保より、先に作業構造を整える運用です。',
            switch:
              'ClickUpから移るなら、検証から公開準備への依存関係と、引き継ぎ待ちを表すステータスを移行例にしてください。Trelloはボードでの優先順位整理とPlannerでの時間確保、Asanaは依頼の分類と担当者へのフォローに向きます。移行前に、待機理由や着手条件をどこへ記録し、誰が更新するか確認してください。',
          },
        ],
      },
      fr: {
        task: 'Suivi des relais de publication',
        decision:
          'Choisissez Trello pour rendre les priorités visibles et réserver du temps après un retard. Préférez Asana lorsque la publication repose surtout sur des demandes entrantes à orienter vers les bonnes personnes, avec des alertes et des actions de suivi attribuées.',
        trial:
          'Reprenez dans Trello et Asana le même exemple, une publication vendredi dont la validation prévue jeudi arrive en retard. Dans Trello, déplacez la priorité et réservez un nouveau créneau avec Planner. Dans Asana, configurez le routage et une alerte. Vérifiez qui reprend le travail, quand et avec quelle information.',
        pitfall:
          'Une tâche réattribuée ne prouve pas que les étapes suivantes ont été recalées. Avant de changer, simulez une validation tardive et vérifiez séparément le responsable, la date et la visibilité du blocage.',
        products: [
          {
            name: 'Trello',
            fit: 'Replanification visuelle du travail restant',
            why: 'Retenez Trello si le retard exige surtout de réordonner les tâches et de leur réserver du temps. Rassemblez les éléments dans Inbox, puis organisez le tableau. Ce parcours privilégie la planification visuelle plutôt que le routage des demandes ou les dépendances explicites.',
            switch:
              'Si vous quittez Trello, reprenez une carte de validation en retard avec son contexte et son prochain responsable. Asana convient pour orienter les demandes et attribuer les relances. ClickUp convient pour représenter les dépendances du projet. Vérifiez où replacer les créneaux de Planner et comment rendre le blocage visible.',
          },
          {
            name: 'Asana',
            fit: 'Transmission des demandes et relances',
            why: 'Préférez Asana lorsque les relais commencent par des demandes entrantes à classer et à attribuer. Configurez une automatisation sans code et des actions de suivi. Vous privilégiez ainsi la coordination des destinataires plutôt que la réservation visuelle de temps ou la représentation des dépendances.',
            switch:
              'Pour remplacer Asana, prenez une demande de validation et relevez sa règle de classement, son destinataire et sa relance. Trello convient si vous voulez surtout replanifier visuellement le travail. ClickUp convient pour détailler les étapes dépendantes. Vérifiez comment reproduire le passage au bon responsable sans perdre le contexte de la demande.',
          },
          {
            name: 'ClickUp',
            fit: 'Suivi des étapes dépendantes',
            why: 'Choisissez ClickUp quand le retard doit être compris dans une chaîne de tâches. Décomposez la publication, ajoutez des dépendances et suivez les statuts sur un tableau ou un diagramme de Gantt. Cela demande de structurer le projet avant de suivre ses relais.',
            switch:
              'Avant de quitter ClickUp, reprenez la dépendance entre validation et publication, ainsi que les statuts associés. Trello convient pour afficher les priorités et réserver le travail restant. Asana convient pour distribuer les demandes et les relances. Vérifiez comment signaler le blocage dans le nouvel outil sans supposer que les dépendances seront conservées.',
          },
        ],
      },
      de: {
        task: 'Release mit verspäteter Übergabe',
        decision:
          'Wähle Trello, wenn du den Release visuell planst und nach einem verpassten Termin die nächsten Arbeitsschritte selbst neu einordnest. Asana passt besser, wenn eingehende Änderungsanfragen verteilt werden müssen und du Zuständigkeiten sowie Folgeaktionen über Automationen koordinieren möchtest.',
        trial:
          'Spiele in Trello und Asana denselben Fall durch. Die Freigabe kommt verspätet, deshalb warten Veröffentlichung und Kundeninformation. Ordne in Trello die Aufgaben auf dem Board und reserviere neue Arbeitszeit im Planner. Richte in Asana die Zuordnung der Freigabeanfrage samt Folgeaktion ein. Prüfe jeweils, ob Verantwortliche, wartende Aufgaben und nächste Schritte eindeutig erkennbar sind.',
        pitfall:
          'Ein verschobener Kalendereintrag klärt noch keine nachgelagerte Übergabe. Prüfe vor dem Wechsel mit einer verspäteten Freigabe, ob Abhängigkeiten ausdrücklich erfasst werden oder nur aus Kartenpositionen und Aufgabenbeschreibungen hervorgehen.',
        products: [
          {
            name: 'Trello',
            fit: 'Visuelle Releaseplanung mit manueller Neuordnung',
            why: 'Nimm Trello, wenn du offene Releasearbeiten zunächst sammelst, auf einem Board ordnest und dringende Aufgaben im Planner terminierst. Das passt zur direkten Tagesplanung, verlangt bei Verzögerungen aber eine bewusste Prüfung aller betroffenen Übergaben.',
            switch:
              'Übertrage beim Ablösen von Trello beispielsweise die verspätete Freigabe samt wartender Veröffentlichung. Asana passt, wenn daraus zugewiesene Folgeaktionen und Benachrichtigungen entstehen sollen. ClickUp passt, wenn du die Abhängigkeit ausdrücklich modellieren möchtest. Prüfe dabei, ob die bisher nur durch Boardpositionen vermittelte Reihenfolge im neuen Werkzeug eindeutig erhalten bleibt.',
          },
          {
            name: 'Asana',
            fit: 'Releaseanfragen verteilen und Folgeaktionen zuweisen',
            why: 'Wähle Asana, wenn neue Freigabeanfragen den Releaseablauf bestimmen und du sie ohne Programmierung klassifizieren und weiterleiten möchtest. Gegenüber Trellos visueller Zeitplanung liegt der Schwerpunkt auf koordinierter Bearbeitung, die Regeln dafür musst du jedoch passend einrichten.',
            switch:
              'Nimm beim Wechsel von Asana eine Freigabeanfrage mit zuständiger Person und Folgeaktion als Testfall. Trello eignet sich, wenn du diese Arbeit künftig auf einem Board selbst priorisieren und einplanen willst. ClickUp passt für ausdrücklich hinterlegte Abhängigkeiten. Prüfe, welche bisherigen Weiterleitungen und Hinweise du im neuen Ablauf ersetzen musst.',
          },
          {
            name: 'ClickUp',
            fit: 'Abhängige Releaseschritte im Projekt verfolgen',
            why: 'Greife zu ClickUp, wenn du den Release in Aufgaben zerlegst und Freigabe, Veröffentlichung sowie Kundeninformation über Abhängigkeiten verknüpfen möchtest. Boards oder Ganttansichten helfen beim Verfolgen des Fortschritts, dafür musst du Aufgabenbeziehungen und eigene Status passend pflegen.',
            switch:
              'Prüfe beim Ablösen von ClickUp zuerst die Abhängigkeit zwischen Freigabe und Veröffentlichung. Trello passt, wenn eine visuelle Reihenfolge mit selbst geplanter Arbeitszeit genügt. Asana eignet sich für die Verteilung neuer Anfragen und zugewiesene Folgeaktionen. Kontrolliere im verspäteten Beispielfall, wie wartende Arbeit ohne die bisher hinterlegten Aufgabenbeziehungen erkennbar bleibt.',
          },
        ],
      },
      ru: {
        task: 'Контроль передачи задач релиза',
        decision:
          'Выбирайте Trello, когда релиз удобнее вести на доске и после срыва срока нужно заново выделить время на приоритетные задачи в Planner. Выбирайте Asana, когда важнее направлять входящие запросы нужным исполнителям, отправлять уведомления и назначать дальнейшие действия с помощью автоматизаций без кода.',
        trial:
          'Возьмите одинаковый пример релиза, где проверка сборки задержалась и передача на публикацию сдвигается. В Trello разложите работу по доске и перенесите приоритетную задачу в Planner. В Asana настройте маршрутизацию запроса и назначение следующего действия. Проверьте, понятны ли новый ответственный, очередность работ и последствия задержки, а также какие изменения приходится вносить вручную.',
        pitfall:
          'Уведомление о задержке само по себе не показывает, какие последующие работы заблокированы. До перехода воспроизведите пропуск срока и проверьте, где видна зависимость, кто получает следующее действие и кто обновляет план.',
        products: [
          {
            name: 'Trello',
            fit: 'Доска релиза с резервированием времени',
            why: 'Выбирайте Trello, если после задержки команда прежде всего пересматривает приоритеты и выделяет время на оставшуюся работу. Соберите задачи на доске и перенесите срочные в Planner. Для этого сценария важнее наглядный план, чем автоматическая маршрутизация запросов или явное описание зависимостей.',
            switch:
              'При замене Trello возьмите карточку задержавшейся проверки и связанную с ней передачу на публикацию. В Asana проверьте маршрутизацию запроса, уведомление и назначение дальнейшего действия. В ClickUp перенесите эту цепочку в задачи с зависимостями. Перед переходом убедитесь, что новый процесс сохраняет понятные приоритеты и показывает, где теперь учитывать выделенное на работу время.',
          },
          {
            name: 'Asana',
            fit: 'Маршрутизация запросов и последующих действий',
            why: 'Выбирайте Asana, когда задержка релиза вызывает поток запросов, которые нужно распределить между исполнителями. Настройте классификацию, направление задач и уведомления без кода. Это помогает организовать передачу работы, но видимость всей цепочки зависимостей стоит проверить отдельно на вашем примере релиза.',
            switch:
              'Если уходите из Asana, разберите правило, которое направляет запрос о задержке и назначает дальнейшее действие. В Trello проверьте, как команда воспроизведёт этот порядок на доске и выделит время в Planner. В ClickUp проверьте зависимости и пользовательские статусы. Отдельно установите, какие уведомления и назначения из прежнего процесса потребуют новой настройки.',
          },
          {
            name: 'ClickUp',
            fit: 'Цепочка зависимостей и статусы передачи',
            why: 'Выбирайте ClickUp, если главный вопрос после пропущенного срока состоит в том, какие задачи зависят от задержавшейся работы. Разбейте релиз на задачи, задайте зависимости и статусы, затем просмотрите доску или диаграмму Ганта. Такой подход требует заранее описать связи и этапы передачи.',
            switch:
              'При замене ClickUp перенесите пример цепочки от проверки сборки до публикации вместе со значением каждого статуса. Trello подойдёт для визуального пересмотра приоритетов и резервирования времени, Asana для распределения запросов и последующих действий. В обоих случаях проверьте, как будет видна блокировка следующей задачи и кто пересмотрит план после пропущенного срока.',
          },
        ],
      },
      es: {
        task: 'Seguimiento de un lanzamiento',
        decision:
          'Elige Trello si prefieres revisar visualmente el lanzamiento y reservar tiempo para recuperar una entrega atrasada. Escoge Asana si el problema principal son las solicitudes entrantes y los traspasos entre responsables, y necesitas automatizar su clasificación, derivación y seguimiento.',
        trial:
          'Prueba Trello y Asana con el mismo lanzamiento de ejemplo, donde una revisión llega tarde y bloquea la publicación. En Trello, organiza las tareas y reserva tiempo de recuperación con Planner. En Asana, configura la derivación y el seguimiento. Comprueba quién recibe el trabajo, qué aviso llega y qué debes actualizar manualmente.',
        pitfall:
          'Una tarea reasignada no demuestra que su bloqueo esté resuelto. Antes de cambiar, retrasa la revisión del ejemplo y comprueba cómo queda representada la dependencia y quién debe actualizarla.',
        products: [
          {
            name: 'Trello',
            fit: 'Planificación visual y recuperación de retrasos',
            why: 'Escógelo si necesitas convertir pendientes del lanzamiento en un plan visual y reservar tiempo con Planner. Frente a las otras opciones, prioriza ordenar el trabajo personalmente, pero comprueba cómo representarás las dependencias y los traspasos.',
            switch:
              'Si dejas Trello, traslada una tarjeta de revisión atrasada junto con su responsable y el siguiente paso. Asana encaja si quieres derivar solicitudes y asignar seguimientos mediante automatizaciones. ClickUp encaja si necesitas dependencias y una vista Gantt. Comprueba cómo conservarás el contexto del traspaso y el tiempo reservado.',
          },
          {
            name: 'Asana',
            fit: 'Recepción de solicitudes y traspasos coordinados',
            why: 'Elígelo cuando el lanzamiento reciba solicitudes que deban clasificarse, enviarse al responsable adecuado y generar seguimiento. Su propuesta encaja mejor con coordinar entradas que con reservar tiempo personalmente. Antes de decidir, verifica cómo representarás los bloqueos entre tareas.',
            switch:
              'Al sustituir Asana, toma una solicitud que active una derivación y una acción de seguimiento. Trello sirve si prefieres revisar esos pasos en un tablero y reservar tiempo con Planner. ClickUp encaja para organizar dependencias y estados. Comprueba qué reglas tendrás que rehacer y cómo se enterará el siguiente responsable.',
          },
          {
            name: 'ClickUp',
            fit: 'Dependencias y estados del lanzamiento',
            why: 'Priorízalo si quieres descomponer el lanzamiento en tareas, vincular dependencias y seguirlas mediante tableros o Gantt. Es la opción cuya información menciona explícitamente esas relaciones, aunque debes comprobar cómo gestionarás los avisos y la recuperación del plazo perdido.',
            switch:
              'Si reemplazas ClickUp, usa como muestra la revisión atrasada y la tarea que depende de ella. Trello encaja para reorganizar visualmente los pendientes y reservar tiempo. Asana resulta más adecuado para clasificar solicitudes y coordinar seguimientos. Verifica cómo representarás cada dependencia y qué estados personalizados necesitarás trasladar o adaptar.',
          },
        ],
      },
      pt: {
        task: 'Acompanhamento de lançamento',
        decision:
          'Escolha Trello quando o lançamento precisar de uma visão por quadros e de tempo reservado no calendário para recuperar uma entrega atrasada. Prefira Asana quando a dificuldade estiver em encaminhar solicitações, avisar responsáveis e coordenar as próximas ações entre equipes.',
        trial:
          'Monte nos dois a mesma sequência de exemplo, revisão, aprovação e publicação, com a aprovação atrasada. No Trello, organize o quadro e reserve no Planner tempo para a pendência. No Asana, configure encaminhamento e alerta. Confira quem recebe a próxima ação e como o atraso fica visível.',
        pitfall:
          'Um aviso de atraso não garante que a etapa seguinte seja reprogramada. Antes de trocar, simule a aprovação vencida e confira separadamente datas, responsáveis e o vínculo entre tarefas.',
        products: [
          {
            name: 'Trello',
            fit: 'Quadro de entregas com recuperação de atraso',
            why: 'Prefira Trello para reunir pendências na Inbox, organizar a sequência visualmente e levar a aprovação atrasada ao calendário pelo Planner. Essa abordagem favorece o planejamento do trabalho, mas exige conferir como serão acompanhadas as dependências e passagens entre responsáveis.',
            switch:
              'Ao substituir Trello, use o quadro do lançamento como referência e teste a passagem da revisão para a aprovação. Asana se encaixa no encaminhamento de solicitações e nos avisos. ClickUp atende ao acompanhamento com dependências. Confira se prioridades e horários reservados continuam representados no novo fluxo.',
          },
          {
            name: 'Asana',
            fit: 'Encaminhamento de trabalho entre equipes',
            why: 'Escolha Asana quando solicitações de lançamento precisarem virar tarefas encaminhadas às pessoas certas, com automações sem código e alertas. Priorize classificar pedidos e atribuir acompanhamentos, mas valide como o atraso de uma aprovação afeta o planejamento das etapas seguintes.',
            switch:
              'Se sair do Asana, reproduza uma regra que encaminha pedidos de aprovação e confira quem assume o acompanhamento quando o prazo vence. Trello serve ao planejamento visual e à reserva de tempo. ClickUp se ajusta ao controle de dependências. Verifique como representar os encaminhamentos e alertas que sua equipe utiliza.',
          },
          {
            name: 'ClickUp',
            fit: 'Sequência de lançamento com dependências',
            why: 'Prefira ClickUp quando a questão central for acompanhar tarefas dependentes após um prazo perdido. Divida o lançamento em tarefas, acrescente dependências e status personalizados e acompanhe por quadro ou Gantt. Ainda será necessário verificar como a equipe identifica e assume cada passagem de trabalho.',
            switch:
              'Para substituir ClickUp, leve como exemplo a cadeia entre revisão, aprovação atrasada e publicação. Trello cabe quando a equipe prefere organizar visualmente e reservar tempo no calendário. Asana atende ao encaminhamento e aos acompanhamentos. Antes da mudança, confira como preservar o significado das dependências e dos status personalizados.',
          },
        ],
      },
    },
  },
  {
    slugs: ['obs-studio', 'riverside', 'descript'],
    copy: {
      en: {
        task: 'Interview and screen demo',
        decision:
          'Choose OBS Studio when the interview needs a composed view of your app and webcam, with controls kept visible. Choose Riverside when recording the conversation and editing it through text matter more, but verify how your screen demonstration will be captured.',
        trial:
          'Use the same sample interview in OBS Studio and Riverside, asking a guest to explain a spreadsheet while you demonstrate a formula. In OBS Studio, position the app and webcam separately and check the microphone meter. Replay both recordings for readable cells, unobscured controls, audible answers, and a complete demonstration.',
        pitfall:
          'Text edits can shorten an explanation without preserving the screen action that makes it understandable. Before switching, remove a repeated answer and replay the surrounding demonstration to check that both still align.',
        products: [
          {
            name: 'OBS Studio',
            fit: 'Screen-led interview demonstrations',
            why: 'Pick OBS Studio over the others when arranging the app window and webcam before recording is the main job. Move the camera clear of important controls and check microphone levels, accepting that transcript-based editing needs a separate workflow.',
            switch:
              'When replacing OBS Studio, test a short recording that includes a guest answer and an app demonstration. Riverside fits a move toward conversation recording and text editing, while Descript fits trimming an existing interview through its transcript. Check how the replacement captures or retains your composed screen view before abandoning the original setup.',
          },
          {
            name: 'Riverside',
            fit: 'Conversation recording with later repurposing',
            why: 'Choose Riverside when you want to record the conversation locally, edit through text, and create AI clips from the episode. Compared with OBS Studio’s scene setup or Descript’s imported-interview workflow, this favors conversation production, with screen-demo capture still needing verification.',
            switch:
              'Before leaving Riverside, keep an original interview recording and try removing the same repeated answer in Descript. OBS Studio fits a replacement workflow centered on arranging the app and webcam during capture, while Descript fits transcript cleanup afterward. Verify that your screen demonstration remains available and understandable rather than assuming conversation edits preserve it.',
          },
          {
            name: 'Descript',
            fit: 'Transcript cleanup of recorded interviews',
            why: 'Pick Descript when the interview already exists and repeated answers are the main editing burden. Cut words in the transcript, then listen across each edit. Unlike OBS Studio’s capture setup or Riverside’s recording workflow, this starts with imported material.',
            switch:
              'If replacing Descript, use an original interview with a repeated answer and a speaker-label correction as your test. Riverside fits recording conversations and continuing with text edits, while OBS Studio fits rebuilding a screen-and-webcam capture workflow. Check editing continuity in Riverside and plan how transcript cleanup will happen if you move capture to OBS Studio.',
          },
        ],
      },
      zh: {
        task: '访谈与屏幕演示录制',
        decision:
          '访谈重点是让观众看清软件操作时，选 OBS Studio，把应用窗口和摄像头放进同一场景。重点是录好对话，再按文字删改和制作片段时，选 Riverside，但先确认屏幕演示如何留存，别把必须现场拍到的内容寄希望于后期。',
        trial:
          '用同一段“受访者演示修改设置，并解释原因”的内容分别试录。OBS Studio 中单独添加应用窗口和摄像头，检查人像是否挡住按钮、麦克风电平是否有响应，再回放确认声音。Riverside 中录下这段对话，尝试按文字删除重复解释，并核对演示画面是否完整留存、删改后是否仍与讲解对应。',
        pitfall:
          '删掉一句重复解释，可能也删掉理解操作所需的上下文。换工具前，用包含指代词和点击动作的片段试剪，回放确认观众仍知道点了哪里、为何这样操作。',
        products: [
          {
            name: 'OBS Studio',
            fit: '先保住操作画面与人像布局',
            why: '需要现场摆好软件窗口与讲解者位置时，优先选它。把两者作为独立来源调整，避开关键控件，再检查麦克风并试录回放。相比以文字编辑为重点的工具，这条路线先解决画面呈现，录完后的访谈删改则要另作安排。',
            switch:
              '如果准备替换 OBS Studio，先拿一段包含鼠标操作和解释的原录制作对照。Riverside 适合转向对话录制、文字编辑与片段制作，但要核实屏幕演示的留存方式。Descript 适合导入已有访谈后删掉重复回答，需检查剪切是否破坏操作顺序，不能只比较文字是否通顺。',
          },
          {
            name: 'Riverside',
            fit: '围绕对话录制与后续片段整理',
            why: '访谈本身比现场画面布局更重要，而且录完还要整理成短片段时，可以选它。先本地录下对话，再通过文字编辑并用 AI 制作片段。它更贴近从访谈到再利用的流程，但屏幕演示如何采集仍需提前确认。',
            switch:
              '离开 Riverside 前，选一段计划制作片段的问答，保留原始录制作为对照。若新重点是展示软件操作，OBS Studio 可安排窗口与摄像头布局，先试录检查遮挡和声音。若主要想删减已有访谈，Descript 可从转写文本下手，但要逐处试听删改边界，并核对说话人标签。',
          },
          {
            name: 'Descript',
            fit: '已有访谈的文字删改与接缝检查',
            why: '已经录好访谈，主要任务是压缩重复回答时，选它更合适。导入素材后从转写文本删词，再逐处试听呼吸和转场，并留着原录制核对说话人标签。这更适合处理现有内容，而不是解决现场屏幕与人像的摆放。',
            switch:
              '准备替换 Descript 时，拿一段有重复回答、说话人交替和操作演示的原素材核对新流程。OBS Studio 适合重新录制时安排窗口与摄像头，但要另行考虑已有内容怎么删。Riverside 适合把对话录制接到文字编辑和片段制作，迁移前检查原素材能否接入，以及剪后讲解与画面是否对应。',
          },
        ],
      },
      'zh-tw': {
        task: '訪談與畫面示範錄製',
        decision:
          '如果訪談的重點是讓觀眾看清操作步驟，選 OBS Studio，先安排應用程式與攝影機的位置。如果重點是保留對談，再用文字整理內容並製作短片，選 Riverside，但先確認畫面示範能否完整留下。',
        trial:
          '兩邊都試錄同一段「受訪者說明如何修改設定，並示範按下儲存」。OBS Studio 分開加入視窗與攝影機來源，檢查人像是否擋住按鈕、麥克風音量表是否有反應，再回放。Riverside 則檢查示範畫面是否收全，並試著用文字刪除重複說明，確認操作脈絡仍連貫。',
        pitfall:
          '刪掉逐字稿中的贅詞，可能也刪掉觀眾需要看的操作過程。換工具前，挑一段邊說邊操作的錄影試剪，確認按鈕動作與解說仍能對上。',
        products: [
          {
            name: 'OBS Studio',
            fit: '先排好操作畫面與人像的教學訪談',
            why: '當示範視窗的可讀性比事後文字剪輯更重要，選它來安排視窗與攝影機的相對位置，讓人像避開控制項。這個流程把心力放在錄製前的構圖與收音檢查，不以逐字稿刪改作為整理訪談的起點。',
            switch:
              '若想減少錄完後整理對談的負擔，先保留一段含操作示範的原始錄影作比較。Riverside 適合改以對談錄製、文字編輯與短片整理為主，但要確認示範畫面如何保留。Descript 適合匯入既有訪談刪減重複回答，需回聽剪接處是否切斷操作解說。',
          },
          {
            name: 'Riverside',
            fit: '先錄對談再整理文字與短片',
            why: '當訪談內容是主體，而且後續還要從同一集整理短片，可選它先在本機錄下對談，再透過文字編輯與 AI 製作片段。相較於先安排畫面構圖，這條路更著重錄後整理，但示範內容的擷取方式必須事先確認。',
            switch:
              '如果示範按鈕常被人像遮住，可把同一段設定操作改到 OBS Studio，分開安排視窗與攝影機並回放檢查。若主要困難是精修重複回答，則用既有訪談測試 Descript 的逐字稿刪改，保留原始錄影，核對剪接前後的語意與畫面是否連貫。',
          },
          {
            name: 'Descript',
            fit: '從既有訪談逐字稿精簡重複回答',
            why: '手上已有訪談錄影，想直接刪去逐字稿中的重複回答時，選它把整理工作集中在文字。相較於安排錄製畫面或從對談製作短片，這更適合細修內容，但每次剪接仍要回聽，避免呼吸被截斷或轉場突兀。',
            switch:
              '若問題出在錄製時沒看清操作，改用 OBS Studio 測試視窗與攝影機的擺位，不能只靠後續刪字補救。若要把工作起點移到對談錄製，再整理成短片，可試 Riverside。帶著同一段訪談比較，確認示範畫面保留方式，並留存原檔供說話者標籤校正。',
          },
        ],
      },
      ko: {
        task: '화면 시연 인터뷰 녹화',
        decision:
          '화면 조작과 진행자의 표정을 원하는 구도로 함께 담는 일이 우선이면 OBS Studio를 고르세요. 대화 녹음부터 텍스트 편집과 재활용 클립 제작까지 이어가려면 Riverside가 맞습니다. 다만 화면 시연이 필수라면, Riverside로 옮기기 전에 필요한 화면과 대화가 어떻게 기록되는지 확인하세요.',
        trial:
          '같은 인터뷰 예시로 진행자가 앱 설정을 바꾸고 출연자가 그 이유를 설명하게 해보세요. OBS Studio에서는 앱 창과 웹캠을 별도 소스로 배치하고 마이크 미터를 확인한 뒤 시험 녹화를 재생하세요. Riverside에서는 같은 대화를 녹음하고 텍스트에서 반복 답변을 잘라보세요. 두 결과에서 설정 글자의 가독성, 카메라의 버튼 가림, 목소리 누락과 편집 연결을 비교하세요.',
        pitfall:
          '문장을 지워 답변은 매끄러워져도 화면 조작의 맥락이 끊길 수 있습니다. 도구를 바꾸기 전에 설명을 덜어낸 구간을 재생하며, 남은 말이 실제로 보이는 설정 변경과 맞는지 확인하세요.',
        products: [
          {
            name: 'OBS Studio',
            fit: '앱 조작과 웹캠 구도 중심 녹화',
            why: '앱 창의 버튼을 가리지 않도록 웹캠 위치를 직접 잡아야 할 때 선택하세요. 화면과 카메라를 별도 소스로 구성하고 녹화 전에 음성을 점검하는 흐름에 맞습니다. 대화 내용을 글로 다듬는 작업보다 촬영 구도를 먼저 확정할 때 유리합니다.',
            switch:
              'OBS Studio를 대체하려면 먼저 기존 시연 녹화에서 앱 화면과 얼굴이 차지하는 배치를 기준으로 삼으세요. Riverside는 대화 녹음과 텍스트 편집으로 작업을 이어가려는 경우에, Descript는 이미 녹화한 인터뷰의 반복 답변을 정리하려는 경우에 검토하세요. 옮기기 전에는 필요한 화면을 확보할 수 있는지, 잘라낸 설명 때문에 조작 과정이 이해되지 않게 되는지 확인하세요.',
          },
          {
            name: 'Riverside',
            fit: '대화 녹음부터 편집과 클립 제작',
            why: '인터뷰를 로컬로 녹음한 뒤 문서처럼 다듬고 AI로 재활용 클립까지 만들려면 선택하세요. 녹음 이후의 대화 정리가 작업의 중심일 때 맞습니다. 화면과 웹캠 배치를 먼저 설계하거나 기존 인터뷰 파일만 손보는 경우와는 출발점이 다르므로, 시연 화면을 담는 방식은 먼저 확인하세요.',
            switch:
              'Riverside에서 옮길 때는 편집할 원본 대화 녹음과 남겨야 할 시연 구간을 먼저 확보하세요. OBS Studio는 다음 촬영에서 앱 창과 웹캠 구도를 직접 구성할 때 살펴보고, Descript는 기존 인터뷰를 가져와 텍스트로 반복 답변을 지울 때 검토하세요. 필요한 자료가 새 도구에 들어가는지 확인하고, 같은 답변을 편집한 뒤 음성 연결과 화면 맥락을 비교하세요.',
          },
          {
            name: 'Descript',
            fit: '기존 인터뷰의 전사문 중심 정리',
            why: '이미 확보한 인터뷰에서 되풀이되는 답변을 전사문으로 찾아 줄이려면 선택하세요. 단어를 삭제하며 녹화물을 다듬는 작업에 초점을 맞출 수 있습니다. 촬영 구도를 만드는 단계보다는 후반 정리에 맞으며, 잘린 숨소리와 갑작스러운 연결은 직접 들어보고 화자 표시를 고칠 원본도 남겨두세요.',
            switch:
              'Descript를 대신할 도구를 찾는다면 반복 답변이 있는 원본 인터뷰를 비교 자료로 남겨두세요. Riverside는 다음 대화를 녹음하는 단계부터 텍스트 편집과 클립 제작까지 이어가려는 경우에 맞고, OBS Studio는 화면 시연과 웹캠 배치를 촬영 전에 정하려는 경우에 맞습니다. 기존 편집을 그대로 옮길 수 있다고 가정하지 말고, 필요한 구간과 화자 구분을 다시 확인하세요.',
          },
        ],
      },
      ja: {
        task: '画面実演付き インタビュー収録',
        decision:
          '操作画面と話し手の映像を同じ構図に収めたいならOBS Studio、対談を収録してから文章で編集し、短いクリップにも展開したいならRiversideを選びましょう。今回の選び分けは、実演中の配置を収録時に決めるか、会話の整理を収録後に進めるかです。Riversideへ実演も任せる場合は、必要な画面が残せるか先に確認してください。',
        trial:
          '同じ題材で「アプリの設定を変更し、その理由を相手に説明する」短い対談を両方で試します。OBS Studioではアプリ画面とカメラを別ソースにし、操作部分が隠れない配置にします。Riversideでは対談を収録し、文章から不要な発言を削ります。双方を再生し、参加者の声、設定項目の読みやすさ、操作と説明の対応を確認してください。Riversideでは実演画面も記録できているか確かめます。',
        pitfall:
          '発言の重複を削ると、その間に行った操作の説明まで失われることがあります。乗り換え前に、設定変更を含む箇所を編集し、切り口の前後で画面の状態と会話が自然につながるか確認してください。',
        products: [
          {
            name: 'OBS Studio',
            fit: '操作画面と顔の配置を決めて収録',
            why: '実演で見せたい操作部分が決まっているなら、アプリ画面とカメラを別々に配置できるOBS Studioが向きます。カメラ映像をボタンから離し、マイクメーターと試し録りを確認して収録します。文章による編集より、撮る時点の見せ方を優先する選択です。',
            switch:
              'OBS Studioから移るなら、まず設定変更を説明した収録部分を残し、移行先で同じ内容を扱えるか試しましょう。Riversideは対談の収録から文章編集まで進めたい場合、Descriptは既存のインタビューを読み込んで重複回答を削りたい場合に合います。どちらでも実演画面の扱いと、編集後の説明との対応を確認してください。',
          },
          {
            name: 'Riverside',
            fit: '対談収録から文章編集とクリップ作成',
            why: '会話を収録した後、内容を文章で整理してクリップにも活用するならRiversideを選びます。対談をローカル収録し、文章として編集してからAIでクリップを作る流れです。実演の構図を先に組みたい場合とは異なり、必要な画面を残せるかの確認が選択の前提になります。',
            switch:
              'Riversideを置き換えるなら、設定変更の実演を含む対談を例に、収録と編集のどちらを移したいか分けて考えましょう。OBS Studioは操作画面とカメラの配置を作り込む用途、Descriptは収録済み素材の回答整理に向きます。前者では相手の声まで録れるか、後者では読み込みと切り口の音を確認してください。',
          },
          {
            name: 'Descript',
            fit: '収録済みインタビューの重複回答を整理',
            why: 'すでに実演付きインタビューの素材があり、繰り返した回答を減らしたいならDescriptが候補です。録音を読み込み、文字起こしの不要な言葉を削って編集を反映します。収録時の画面配置を解決する道具としてではなく、素材を整理する工程に選び、編集点は耳でも確認します。',
            switch:
              'Descriptから乗り換えるなら、重複回答と操作説明が続く元の収録を残し、移行先で必要な工程を試してください。OBS Studioは次回の実演を画面と顔の構図から収録したい場合、Riversideは対談収録と文章編集をまとめたい場合に合います。既存素材を移せるかに加え、話者の区別と操作説明の連続性も確認しましょう。',
          },
        ],
      },
      fr: {
        task: 'Entretien avec démonstration',
        decision:
          'Choisissez OBS Studio si la priorité est de montrer clairement une application et votre webcam pendant la démonstration. Préférez Riverside si vous partez d’une conversation enregistrée localement et comptez surtout retravailler les échanges par le texte, puis en tirer des extraits.',
        trial:
          'Enregistrez le même échange dans OBS Studio et Riverside, avec une question puis une démonstration de partage de document. Dans OBS Studio, vérifiez que la webcam ne masque aucun bouton et réécoutez le microphone. Dans Riverside, contrôlez ce que contient réellement l’enregistrement, puis supprimez une réponse dans l’éditeur textuel et écoutez le raccord.',
        pitfall:
          'Un montage textuel peut raccourcir une explication sans préserver la logique des gestes montrés. Avant de changer d’outil, retirez une phrase pendant la démonstration et vérifiez que l’action reste compréhensible à l’image.',
        products: [
          {
            name: 'OBS Studio',
            fit: 'Démonstration cadrée avec webcam',
            why: 'Retenez OBS Studio pour préparer visuellement la démonstration avant l’entretien. Ajoutez la fenêtre de l’application et la webcam séparément, puis déplacez votre visage hors des commandes. Ce travail privilégie le cadrage initial plutôt que les corrections textuelles après coup.',
            switch:
              'Si vous quittez OBS Studio, conservez une séquence représentative où vous expliquez une manipulation. Riverside convient pour enregistrer la conversation et préparer des extraits, mais vérifiez comment conserver la démonstration. Descript convient pour raccourcir les réponses importées, à condition de contrôler que chaque coupe respecte les gestes visibles.',
          },
          {
            name: 'Riverside',
            fit: 'Conversation à retravailler en extraits',
            why: 'Préférez Riverside lorsque l’entretien constitue la matière principale et que vous souhaitez ensuite modifier les échanges comme un document, puis créer des extraits avec l’IA. Vérifiez toutefois la place de la démonstration dans votre parcours d’enregistrement avant de vous engager.',
            switch:
              'Pour remplacer Riverside, gardez l’enregistrement original d’un échange accompagné d’une manipulation. OBS Studio répond au besoin de composer une fenêtre et une webcam avant la capture, mais testez votre dispositif d’entretien. Descript sert à supprimer les répétitions dans une transcription importée, en vérifiant les raccords et les étiquettes des intervenants.',
          },
          {
            name: 'Descript',
            fit: 'Entretien importé à resserrer',
            why: 'Choisissez Descript si vous disposez déjà de l’entretien et voulez enlever les réponses répétées directement dans la transcription. Gardez l’original pour corriger les étiquettes des intervenants et réécoutez chaque coupe, car la fluidité du texte ne garantit pas celle du son.',
            switch:
              'Si vous remplacez Descript, prenez une réponse répétée comme exemple de montage à refaire. Riverside convient pour repartir de la conversation enregistrée localement et produire des extraits, après vérification des coupes souhaitées. OBS Studio convient pour refaire une démonstration mieux cadrée, mais ne remplace pas votre travail de révision textuelle.',
          },
        ],
      },
      de: {
        task: 'Interview mit Bildschirmdemo aufnehmen',
        decision:
          'Wähle OBS Studio, wenn die Bildschirmdemo samt Webcam bereits bei der Aufnahme übersichtlich angeordnet sein soll. Riverside passt besser, wenn das Gespräch im Mittelpunkt steht und du anschließend über Textbearbeitung kürzen sowie Clips erstellen möchtest. Prüfe dort die benötigte Bildschirmdarstellung vorab.',
        trial:
          'Nimm mit OBS Studio und Riverside denselben Beispielabschnitt auf, in dem du eine App erklärst und eine Interviewfrage beantwortest. Prüfe jeweils, ob App, Gesicht und Mikrofonton wie benötigt erfasst werden. Verschiebe in OBS Studio die Webcam außerhalb der Bedienelemente. Kürze in Riverside eine wiederholte Antwort über den Text und kontrolliere den Übergang.',
        pitfall:
          'Eine ungünstig platzierte Webcam kann Bedienelemente verdecken, obwohl das Gespräch verständlich bleibt. Prüfe vor dem Wechsel anhand einer Probeaufnahme, ob wichtige Klicks sichtbar sind und welche Korrekturen tatsächlich nachträglich möglich sind.',
        products: [
          {
            name: 'OBS Studio',
            fit: 'Bildschirmdemo mit angeordneter Webcam',
            why: 'Nimm OBS Studio, wenn du Appfenster und Webcam als getrennte Quellen anordnen möchtest. Platziere das Kamerabild vorab neben den wichtigen Bedienelementen. Der Schwerpunkt liegt damit auf der Bildgestaltung während der Aufnahme, nicht auf dem anschließenden Kürzen über Text.',
            switch:
              'Wenn du OBS Studio ersetzt, teste mit einem vorhandenen Demoabschnitt, ob das neue Vorgehen die Bildschirmdetails erhält. Riverside passt zum Aufnehmen des Gesprächs und anschließenden Erstellen von Clips, Descript zum Kürzen eines importierten Interviews über das Transkript. Prüfe bei beiden, wie die Demo beim Entfernen einer Antwort verständlich bleibt.',
          },
          {
            name: 'Riverside',
            fit: 'Gespräch aufnehmen und für Clips kürzen',
            why: 'Wähle Riverside, wenn du das Gespräch lokal aufnehmen, anschließend wie ein Dokument bearbeiten und daraus mit KI Clips erstellen möchtest. Anders als bei OBS Studio steht hier die Weiterverarbeitung des Gesprächs im Vordergrund. Kläre die Erfassung deiner Bildschirmdemo vor der eigentlichen Aufnahme.',
            switch:
              'Wenn du Riverside ablösen möchtest, verwende einen Gesprächsausschnitt mit begleitender Appvorführung als Wechselprobe. OBS Studio eignet sich für die vorbereitete Anordnung von Appfenster und Webcam, Descript für das Kürzen einer vorhandenen Aufnahme anhand des Transkripts. Prüfe, ob du künftig vor allem die Aufnahme gestalten oder nachträglich Antworten straffen musst.',
          },
          {
            name: 'Descript',
            fit: 'Vorhandenes Interview anhand des Transkripts straffen',
            why: 'Greife zu Descript, wenn das Interview bereits vorliegt und du wiederholte Antworten gezielt durch Löschen von Wörtern im Transkript entfernen möchtest. Höre jede Schnittstelle nach. Gegenüber den anderen Werkzeugen liegt der Schwerpunkt hier auf der Bearbeitung des importierten Materials.',
            switch:
              'Wenn du Descript ersetzt, nimm eine Passage mit einer wiederholten Antwort und korrigierten Sprecherzuordnungen als Vergleich. Riverside passt, wenn Aufnahme und textbasierte Bearbeitung zusammengehören sollen. OBS Studio hilft beim Aufbau der Bildschirmdemo während der Aufnahme. Prüfe Übergänge und Sprecherzuordnungen am Original, statt bisherige Korrekturen als automatisch übertragbar anzusehen.',
          },
        ],
      },
      ru: {
        task: 'Запись интервью с демонстрацией экрана',
        decision:
          'Выбирайте OBS Studio, когда главное — заранее собрать окно приложения и изображение с вебкамеры в одном кадре, не закрывая элементы управления. Riverside подойдет, если основа выпуска — разговор, который вы хотите записать локально, затем отредактировать через текст и превратить в короткие фрагменты.',
        trial:
          'Запишите в OBS Studio и Riverside одинаковый пробный разговор с объяснением действия в приложении. В OBS Studio добавьте окно и вебкамеру отдельно, проверьте расположение камеры и индикатор микрофона. В Riverside попробуйте удалить повтор через текст. Сравните, сохранились ли нужные действия на экране, разборчивы ли оба собеседника и не потерялся ли смысл после сокращения.',
        pitfall:
          'Удаление лишней реплики может убрать объяснение действия, которое остается на экране. Перед переходом проверьте пробный монтаж целиком, сопоставляя текст, изображение и звук, а не только читая расшифровку.',
        products: [
          {
            name: 'OBS Studio',
            fit: 'Подготовка кадра для наглядного объяснения',
            why: 'Выбирайте его, если зрителю важно одновременно видеть приложение и ведущего. Разместите окно и вебкамеру отдельными источниками, уберите лицо с элементов управления. Здесь полезнее заранее выстроить кадр, чем рассчитывать на текстовый монтаж после записи.',
            switch:
              'При замене OBS Studio сохраните исходную запись демонстрации и проверьте, что в ней слышны оба участника. Riverside рассмотрите для записи разговора и последующей подготовки клипов, а Descript — для сокращения готового интервью через расшифровку. До перехода выясните, как сохраните нужный экранный материал вместе с отредактированными ответами.',
          },
          {
            name: 'Riverside',
            fit: 'Разговор с последующим выпуском коротких фрагментов',
            why: 'Выбирайте его, когда интервью важнее оформления демонстрации. Запишите разговор локально, уберите лишнее через текст и попробуйте подготовить клипы с помощью ИИ. При таком подходе отдельно проверьте, что необходимые экранные действия действительно попали в материал.',
            switch:
              'Если уходите с Riverside, возьмите исходную запись разговора и список мест, где нужна демонстрация. OBS Studio подойдет для подготовки кадра с окном приложения и вебкамерой, Descript — для удаления повторных ответов в уже записанном интервью. Проверьте на одном фрагменте, не расходятся ли после сокращений объяснение и показ.',
          },
          {
            name: 'Descript',
            fit: 'Сокращение уже записанного интервью по расшифровке',
            why: 'Выбирайте его, если запись уже есть, а основная работа — убрать повторные ответы. Импортируйте интервью и сокращайте текст, прослушивая каждый стык. Это удобно для редакторской правки, но не заменяет проверку того, что нужная демонстрация была записана.',
            switch:
              'При замене Descript оставьте исходное интервью и отметьте конкретный повторный ответ, который нужно удалить. В Riverside проверьте редактирование разговора через текст и подготовку клипа, а OBS Studio используйте, если требуется заново записать объяснение с экраном и вебкамерой. Сравните стыки, подписи говорящих и сохранность экранного контекста.',
          },
        ],
      },
      es: {
        task: 'Entrevista con demostración',
        decision:
          'Elige OBS Studio si necesitas preparar una escena con la aplicación y tu cámara sin tapar los controles. Elige Riverside si el centro es la conversación y quieres editarla mediante texto, comprobando antes cómo incorporarás la demostración de pantalla.',
        trial:
          'Prueba ambos con la misma entrevista de ejemplo sobre cómo compartir un documento. En OBS Studio, coloca ventana y cámara por separado y revisa el medidor del micrófono. En Riverside, graba la conversación y elimina una respuesta mediante texto. Reproduce ambos resultados y comprueba voz, controles visibles y continuidad.',
        pitfall:
          'Editar palabras no garantiza que la demostración conserve su sentido visual. Antes de cambiar, elimina una explicación repetida y comprueba si las acciones visibles siguen correspondiendo con lo que se escucha.',
        products: [
          {
            name: 'OBS Studio',
            fit: 'Preparar la demostración en pantalla',
            why: 'Escógelo cuando la prioridad sea mostrar la aplicación y tu cámara en una misma escena. Ajusta las fuentes antes de grabar y aparta la cámara de los controles, a cambio de dedicar preparación a la composición.',
            switch:
              'Si dejas OBS Studio, conserva una grabación de muestra con voz y acciones en pantalla. Riverside encaja si buscas centrarte en grabar la conversación y editarla mediante texto. Descript sirve para recortar una entrevista importada. Comprueba cómo incorporarás la demostración en Riverside y escucha los cortes en Descript.',
          },
          {
            name: 'Riverside',
            fit: 'Grabar y reorganizar la conversación',
            why: 'Prefiérelo cuando quieras grabar la conversación localmente, editarla como un documento y después crear clips con IA. Frente a preparar una escena visual, este recorrido prioriza el contenido hablado y exige comprobar aparte cómo incorporar la demostración.',
            switch:
              'Si sustituyes Riverside, guarda la grabación original de una respuesta acompañada de una demostración. OBS Studio encaja para preparar ventana y cámara como fuentes separadas, pero comprueba cómo registrarás al entrevistado. Descript encaja para editar la entrevista importada mediante texto. Revisa las etiquetas de hablante y escucha las transiciones.',
          },
          {
            name: 'Descript',
            fit: 'Depurar respuestas después de grabar',
            why: 'Elígelo si ya tienes la entrevista grabada y necesitas quitar respuestas repetidas desde la transcripción. Su recorrido parte de importar material, no de preparar la captura, y requiere escuchar cada unión para detectar respiraciones cortadas o cambios bruscos.',
            switch:
              'Si reemplazas Descript, conserva el original y anota una respuesta repetida que quieras eliminar. Riverside encaja si también quieres grabar la conversación y luego editar mediante texto, comprobando el resultado del recorte. OBS Studio sirve para preparar una nueva captura de pantalla y cámara, no para sustituir ese paso de edición.',
          },
        ],
      },
      pt: {
        task: 'Entrevista com demonstração de tela',
        decision:
          'Escolha OBS Studio quando a demonstração precisar mostrar a janela do aplicativo e sua webcam na mesma cena, com enquadramento ajustado antes da gravação. Prefira Riverside quando a prioridade for gravar a conversa localmente e depois editar pelo texto ou criar clipes.',
        trial:
          'Faça a mesma entrevista curta nos dois, usando a pergunta “Como você organiza uma tarefa?” e demonstrando o aplicativo durante a resposta. No OBS Studio, confira janela, webcam, controles visíveis e medidor do microfone. No Riverside, revise a gravação local e um corte pelo texto. Verifique se a demonstração apareceu no material.',
        pitfall:
          'Uma edição correta no texto pode deixar uma explicação visual sem contexto. Antes de trocar de ferramenta, corte uma resposta de teste e confira se a ação mostrada ainda corresponde à fala.',
        products: [
          {
            name: 'OBS Studio',
            fit: 'Captura da demonstração com webcam',
            why: 'Prefira o OBS Studio quando precisar posicionar a webcam sem cobrir os controles do aplicativo. Monte as fontes separadamente e confira o microfone antes de começar. O foco aqui é preparar a captura, não editar pela transcrição.',
            switch:
              'Ao substituir o OBS Studio, use uma gravação de exemplo com fala e demonstração para avaliar o que precisa preservar. Riverside faz sentido para gravar a conversa localmente e editar por texto. Descript atende ao corte de uma entrevista importada pela transcrição. Confira se o material visual necessário acompanha o fluxo escolhido.',
          },
          {
            name: 'Riverside',
            fit: 'Conversa com edição e reaproveitamento',
            why: 'Escolha Riverside quando quiser partir da gravação local da conversa, editar como um documento e criar clipes com IA. Esse caminho favorece o reaproveitamento da entrevista, mas exige verificar como a demonstração de tela ficará registrada.',
            switch:
              'Se sair do Riverside, separe um trecho em que a resposta depende da tela. OBS Studio serve para preparar a captura da janela e da webcam na mesma cena. Descript permite importar a entrevista e cortar pela transcrição. Teste o enquadramento no primeiro e a continuidade entre fala e imagem no segundo.',
          },
          {
            name: 'Descript',
            fit: 'Corte de entrevista já gravada',
            why: 'Opte pelo Descript quando a entrevista já estiver gravada e o trabalho principal for remover respostas repetidas pela transcrição. Ouça cada emenda e mantenha o original disponível para corrigir os nomes dos participantes, sem confundir edição com preparação da captura.',
            switch:
              'Ao trocar o Descript, leve como referência uma resposta repetida que você removeria da transcrição. Riverside combina gravação local da conversa com edição textual e criação de clipes. OBS Studio é indicado para organizar a captura visual antes de gravar. Confira as emendas no Riverside e a posição da webcam no OBS Studio.',
          },
        ],
      },
    },
  },
  {
    slugs: ['deepl-translator', 'google-translate', 'immersive-translate'],
    copy: {
      en: {
        task: 'Support article translation',
        decision:
          'Choose DeepL Translator when revising a support article as a document whose layout you want to reuse. Choose Google Translate when the article arrives as a webpage, image, or document and you want to compare translations across those input formats.',
        trial:
          'Give DeepL Translator and Google Translate the same support article document containing a product name, a troubleshooting instruction, and a linked help reference. Compare terminology, instruction order, link destinations, and heading placement. Then revise the same sentence in each translated result and check how much cleanup is needed before reuse.',
        pitfall:
          'Preserved layout does not establish that product terms or links remain suitable for publication. Before switching, inspect the translated link labels and destinations separately, and compare product names against your approved wording.',
        products: [
          {
            name: 'DeepL Translator',
            fit: 'Document revision with reusable layout',
            why: 'Pick DeepL Translator when your next step is revising a translated document rather than reading a webpage alongside its source. Its stated layout preservation supports document reuse, but you should still review product terminology and linked references before publication.',
            switch:
              'When replacing DeepL Translator, move one representative support document first and compare headings, product terms, and links. Google Translate fits a workflow that also receives images or website addresses. Immersive Translate fits source comparison while reading webpages or PDFs, but check whether that reading workflow meets your revision needs.',
          },
          {
            name: 'Google Translate',
            fit: 'Translation across mixed source formats',
            why: 'Choose Google Translate when support content reaches you in several forms and you want to translate a document, image, or webpage without first standardizing the source. That input flexibility is the distinction, while document cleanup and source comparison still need checking.',
            switch:
              'If you leave Google Translate, test an article containing a linked troubleshooting step in its actual working format. DeepL Translator is the alternative for document translation with preserved layout. Immersive Translate suits bilingual webpage or PDF reading. Check whether either replacement covers the source formats you regularly receive.',
          },
          {
            name: 'Immersive Translate',
            fit: 'Bilingual review of unfamiliar support content',
            why: 'Use Immersive Translate when understanding the support article and checking its source wording matter more than producing a reusable translated document. Its original and translation display supports reading comparisons, while the document revision workflow remains something to assess separately.',
            switch:
              'When moving away from Immersive Translate, keep a source PDF or webpage available and test how you will compare a product term with its translation. DeepL Translator fits layout-conscious document reuse, while Google Translate handles varied source inputs. Check the extra effort needed to consult the original during revision.',
          },
        ],
      },
      zh: {
        task: '支持文章翻译与审校',
        decision:
          '如果要把支持文章译成可继续修订的文档，且需要沿用原有版式，选 DeepL Translator。如果文章仍在网页上，或还要翻译截图中的说明，选 Google Translate。前者适合文档交接，后者适合处理不同来源，再集中核对产品术语和链接。',
        trial:
          '用同一篇包含产品名、操作步骤和帮助链接的支持文章对比。将同一份文档分别交给 DeepL Translator 和 Google Translate，选择相同目标语言。逐项检查产品名是否一致、步骤是否遗漏、链接文字与目标是否对应，再把同一处术语改成团队用词，观察后续修订和阅读是否顺手。',
        pitfall:
          '译文读起来顺畅，不代表产品术语和帮助链接适合直接发布。切换前，先核对同一术语在标题与正文中的译法，并逐个打开关键链接，确认目标页面及其语言。',
        products: [
          {
            name: 'DeepL Translator',
            fit: '保留版式的文档翻译交接',
            why: '当支持文章已有文档版本，且译后还要交给同事修订时，优先选它。上传文档并沿用原有格式和布局，便于接着处理交付稿。相比直接翻译网页或双语阅读，这条路径更依赖你先准备好文档，术语和链接仍需另行核对。',
            switch:
              '如果准备替换 DeepL Translator，先拿一份带产品名和帮助链接的文档试迁移。Google Translate 适合接手文本、文档及图片等不同来源，Immersive Translate 更适合对照阅读网页或 PDF。前者要检查文档输出是否便于继续修订，后者要确认阅读方式是否满足交稿需求，别只比较译文是否通顺。',
          },
          {
            name: 'Google Translate',
            fit: '汇集网页与截图中的支持内容',
            why: '如果修订前需要先看懂网页正文、文档和截图里的说明，选它更贴合素材收集流程。按来源提交内容，再把译文整理到工作稿中。代价是不同来源仍需统一术语，不能把分别得到的译文直接当成已经校对好的完整文章。',
            switch:
              '离开 Google Translate 前，把正文和截图中的同一产品术语一起列入检查样本。DeepL Translator 适合接手需要保留版式的文档，Immersive Translate 适合接手网页或 PDF 的双语阅读。迁移时要确认截图内容是否另有可用文本，并检查整理后的文章有没有漏掉图片说明或帮助链接。',
          },
          {
            name: 'Immersive Translate',
            fit: '对照原文审读网页与 PDF',
            why: '当主要任务是理解支持文章、核对术语上下文，而不是立即形成交付文档时，选它。打开网页或 PDF，选择翻译引擎，借助原文与译文并列阅读来定位疑问。它更贴近审读环节，正式修订稿仍需安排后续整理和核对。',
            switch:
              '如果要从 Immersive Translate 转向交稿流程，先把审读时发现的一处术语问题和对应原文带到工作稿。DeepL Translator 适合翻译需要沿用版式的文档，Google Translate 适合补充处理文本、图片或网站内容。切换后检查上下文是否完整，并重新核对关键链接，避免只搬走译文而丢掉审读依据。',
          },
        ],
      },
      'zh-tw': {
        task: '支援文章翻譯選購',
        decision:
          '需要把支援文章譯成可重用的文件，並以原有版面逐段校稿時，選 DeepL Translator。若文章分散在網頁、文件與操作截圖，需要依素材類型送入翻譯，選 Google Translate。前者著重文件交付，後者適合處理不同來源，但仍要另外核對產品術語與連結。',
        trial:
          '拿同一篇含 Cloud Sync、設定步驟與說明連結的支援文章，將同一份文件交給 DeepL Translator 和 Google Translate，目標語言都設為繁體中文。逐段記錄術語是否一致、操作順序是否清楚，以及連結文字與目的地是否相符，再實際修正同一段，觀察哪份結果較容易整理交付。',
        pitfall:
          '版面保留不等於術語與連結都能直接沿用。切換前，挑出重複出現的產品名稱、畫面按鈕及內文連結，對照原文核查譯法，並開啟連結確認目的地。',
        products: [
          {
            name: 'DeepL Translator',
            fit: '保留文件版面後逐段修訂',
            why: '當支援文章已有整理好的文件版面，選它先翻譯整份文件，再對照原稿修訂術語與步驟。相較另外兩款，它更貼近沿用原有排版的交付流程，但不能因此省略連結與內容核對。',
            switch:
              '若要取代 DeepL Translator，先搬一篇含產品術語與連結的文件試做。Google Translate 適合接手同時包含網頁與圖片的翻譯需求，Immersive Translate 則適合原文並列閱讀。切換前應確認文件版面是否仍符合交付要求，以及人工修訂要放在哪份稿件。',
          },
          {
            name: 'Google Translate',
            fit: '彙整網頁與截圖中的支援內容',
            why: '當支援文章的資訊分散在網頁、文件及圖片，選它依來源送入翻譯，再人工彙整成修訂稿。比起優先保留文件版面或原文並列閱讀，這種流程更方便處理混合素材，但彙整時仍須統一產品名稱。',
            switch:
              '離開 Google Translate 前，先把正文、截圖文字與說明連結整理成可核對的來源清單。DeepL Translator 適合承接需要沿用版面的文件，Immersive Translate 適合閱讀網頁或 PDF 時對照原文。先測試圖片資訊如何另行保留，避免切換後漏掉操作提示。',
          },
          {
            name: 'Immersive Translate',
            fit: '並列閱讀原文與譯文查核語意',
            why: '若目前重點是讀懂支援文章，並隨時回看產品術語所在的原句，選它以網頁或 PDF 開始並挑選翻譯引擎。它的差異在於原文與譯文並列，適合閱讀查核，而非把保留版面的文件交付當作主要流程。',
            switch:
              '若要取代 Immersive Translate，先記下並列閱讀時發現的術語疑義與對應原句，再帶到新流程。DeepL Translator 適合處理需沿用版面的文件，Google Translate 適合接收網頁、文件與圖片。切換後要確認如何回查原文，以及修訂稿中的連結是否仍指向正確頁面。',
          },
        ],
      },
      ko: {
        task: '고객지원 문서 번역',
        decision:
          '고객지원 문서를 번역한 뒤 기존 서식을 활용해 수정본을 만들려면 DeepL Translator를, 문서뿐 아니라 웹페이지나 이미지도 번역 대상으로 다뤄야 한다면 Google Translate를 고르세요. 이번 작업에서는 제품 용어를 얼마나 쉽게 대조하고 링크를 확인할 수 있는지도 함께 살펴보는 편이 좋습니다.',
        trial:
          '제품명과 설정 메뉴 이름, 도움말 링크가 들어간 같은 고객지원 문서를 DeepL Translator와 Google Translate에 각각 업로드하고 목표 언어를 동일하게 지정하세요. 번역문에서 같은 제품명이 일관되게 쓰였는지, 메뉴 이름이 원문과 대응하는지, 링크 문구와 목적지가 맞는지 확인하세요. 이어 같은 문장을 수정해 보면서 편집에 필요한 과정과 원문을 대조하며 읽는 데 드는 수고를 비교하세요.',
        pitfall:
          '서식이 유지되어도 제품 용어나 링크까지 의도대로 처리됐다고 볼 수는 없습니다. 도구를 바꾸기 전에 실제 배포에 쓸 형태로 결과를 열어 제품명 표기를 원문과 대조하고 링크가 올바른 도움말로 연결되는지 직접 확인하세요.',
        products: [
          {
            name: 'DeepL Translator',
            fit: '기존 서식을 활용하는 문서 번역',
            why: '원본 문서의 배치를 살려 번역한 뒤 수정 작업을 이어가려면 선택하세요. 문서를 끌어 넣어 번역하고 유지된 서식을 재사용하는 흐름에 맞습니다. 웹페이지나 이미지를 직접 번역하는 범위보다 문서 결과물을 정리하는 작업이 우선일 때 어울리며, 제품 용어와 링크 검수는 별도로 남습니다.',
            switch:
              '이 도구에서 옮긴다면 제품명과 링크가 포함된 고객지원 문서 하나를 먼저 비교 대상으로 가져가세요. Google Translate는 문서와 함께 관련 웹페이지나 이미지도 번역해야 할 때 살펴볼 만합니다. Immersive Translate는 웹페이지나 PDF의 원문을 번역문 옆에 놓고 읽는 용도에 맞습니다. 수정본이 필요한지 대조 읽기가 필요한지 나누고, 서식과 링크를 다시 확인하세요.',
          },
          {
            name: 'Google Translate',
            fit: '여러 형식의 지원 자료 번역',
            why: '고객지원 본문 외에 이미지나 관련 웹페이지도 번역해야 한다면 선택하세요. 자료 형식에 따라 텍스트를 붙여 넣거나 파일을 올리고 웹사이트 주소를 입력하는 흐름을 사용할 수 있습니다. 입력 범위를 넓히는 대신, 문서 서식 재사용이나 원문 병렬 읽기가 핵심이라면 다른 도구도 비교할 필요가 있습니다.',
            switch:
              '이 도구를 대체하려면 본문에 이미지 설명과 도움말 링크가 함께 있는 지원 문서를 시험 자료로 삼으세요. DeepL Translator는 문서의 기존 서식을 활용한 번역본이 필요할 때, Immersive Translate는 웹페이지나 PDF를 원문과 나란히 읽을 때 검토하세요. 이미지 속 문구도 번역 대상인지 먼저 구분하고, 옮긴 뒤 빠진 내용과 링크 목적지를 확인하세요.',
          },
          {
            name: 'Immersive Translate',
            fit: '원문을 대조하는 지원 문서 읽기',
            why: '번역본 배포보다 낯선 지원 문서를 이해하고 제품 용어를 원문과 대조하는 일이 우선이라면 선택하세요. 웹페이지나 PDF에서 번역 엔진을 고르고 원문과 번역문을 함께 읽는 흐름입니다. 기존 문서 서식을 재사용해 수정본을 만드는 작업과는 목적이 다르므로, 읽기와 편집 중 무엇이 필요한지 먼저 정하세요.',
            switch:
              '이 도구에서 다른 도구로 옮길 때는 자주 참조하는 지원 PDF 하나로 읽기와 수정 작업을 나눠 시험하세요. DeepL Translator는 서식을 유지한 문서 번역을 재사용하려는 경우에, Google Translate는 텍스트와 문서 외에 이미지나 웹사이트도 번역하려는 경우에 맞습니다. 원문을 옆에서 보던 방식이 바뀌므로 제품 용어를 대조하는 과정과 링크 확인에 불편이 없는지 살펴보세요.',
          },
        ],
      },
      ja: {
        task: 'サポート記事の翻訳比較',
        decision:
          '翻訳したサポート記事を文書として再利用し、元のレイアウトを生かして修正を進めたいならDeepL Translatorを選びます。記事の本文だけでなく、公開ページや説明画像も翻訳対象として確認したいならGoogle Translateが候補です。どちらも、製品用語の訳し分けとリンク先の確認は、出力を見ながら別途行う前提で選びましょう。',
        trial:
          '製品名、操作手順、関連記事へのリンクを含む同じサポート記事を文書にして、DeepL TranslatorとGoogle Translateに渡します。翻訳先の言語をそろえ、製品名の表記、操作名の一貫性、否定文の意味、リンク文字と遷移先を照合してください。その後、同じ用語を修正し、修正箇所の探しやすさと文書を再利用するまでの手間を比べます。',
        pitfall:
          '見た目が整っていても、リンク先まで翻訳されているとは限りません。切り替える前に、本文中のリンクを開き、遷移先の言語と対象製品が読者向けの案内に合うか確かめてください。',
        products: [
          {
            name: 'DeepL Translator',
            fit: 'レイアウトを生かした文書の再利用',
            why: 'サポート記事を文書として受け取り、翻訳後も元の体裁を生かして修正したいときに選びます。文書を投入して翻訳する流れが合う一方、ウェブページや画像そのものを確認したい場合はGoogle Translate、原文と並べて読みたい場合はImmersive Translateも検討してください。',
            switch:
              'DeepL Translatorから移るなら、まず製品用語とリンクを含む記事を比較用に残します。Google Translateでは同じ文書に加えて公開ページも翻訳対象にし、確認範囲が合うか見ます。Immersive TranslateではウェブページかPDFを対訳表示し、用語を照合しやすいか試してください。どちらも、修正版を再利用する手順は別途確認が必要です。',
          },
          {
            name: 'Google Translate',
            fit: 'ページや画像も含めた翻訳対象の確認',
            why: '本文だけでなく、公開ページや説明画像も翻訳して内容を確かめたい場合に選びます。対象に応じてテキスト、文書、画像、ウェブサイトを渡せますが、文書の体裁を生かした再利用を重視するならDeepL Translator、原文との並行読みに重点を置くならImmersive Translateが比較対象になります。',
            switch:
              'Google Translateを置き換えるなら、公開ページの本文と説明画像を分けて、必要な作業を整理してください。DeepL Translatorには本文を含む文書を渡し、翻訳後の体裁と用語修正の手間を確認します。Immersive Translateでは元ページを対訳で読み、手順の照合に使えるか試します。画像内の説明も必要なら、その確認作業が移行先だけで済むか確かめましょう。',
          },
          {
            name: 'Immersive Translate',
            fit: '原文を参照しながらの対訳読解',
            why: '記事を書き直すより、原文を見失わずに製品用語や手順を読み解きたいときに選びます。ウェブページやPDFで翻訳エンジンを選び、原文と訳文を並べて確認できます。一方、翻訳済み文書の再利用ならDeepL Translator、画像も翻訳対象に含めるならGoogle Translateを検討してください。',
            switch:
              'Immersive Translateから移る場合は、対訳で確認していた記事と、判断に迷った製品用語を比較用に残します。DeepL Translatorでは同じ内容の文書を翻訳し、原文との照合作業と修正版の再利用を試してください。Google Translateでは元ページや説明画像を翻訳対象にできます。表示方法が変わっても、注意書きやリンクの確認が抜けないか点検しましょう。',
          },
        ],
      },
      fr: {
        task: 'Traduction d’articles d’assistance',
        decision:
          'Choisissez DeepL Translator pour traduire un article fourni comme document et réviser une version qui conserve sa présentation. Préférez Google Translate lorsque votre point de départ est une page web et que vous souhaitez traduire son contenu sans préparer un document.',
        trial:
          'Prenez le même article d’assistance contenant un terme produit, un lien et une liste. Traduisez son document avec DeepL Translator et Google Translate vers la même langue. Comparez le terme dans chaque occurrence, la destination du lien et la disposition de la liste, puis relevez les corrections nécessaires avant publication.',
        pitfall:
          'Une traduction lisible ne garantit pas que les liens et les termes produit restent adaptés. Avant de changer d’outil, ouvrez chaque lien et confrontez les appellations à votre documentation de référence.',
        products: [
          {
            name: 'DeepL Translator',
            fit: 'Révision d’un article en document',
            why: 'Privilégiez DeepL Translator si vous devez reprendre un document traduit pour préparer sa publication. La conservation annoncée de la mise en forme répond à ce besoin, mais ne dispense pas de vérifier les termes produit et les liens.',
            switch:
              'Pour remplacer DeepL Translator, reprenez un article déjà traduit et comparez les corrections nécessaires. Google Translate convient si vous partez désormais de sa page web. Immersive Translate répond plutôt à une lecture bilingue du site ou du PDF. Vérifiez que ce changement couvre toujours votre besoin de document réutilisable.',
          },
          {
            name: 'Google Translate',
            fit: 'Traduction depuis une page web',
            why: 'Retenez Google Translate pour traduire directement un article accessible sur un site, ou passer entre texte, document et image selon la source reçue. Cette variété convient à la consultation, avec une vérification distincte de la présentation avant toute réutilisation éditoriale.',
            switch:
              'Si vous quittez Google Translate, testez votre article avec ses liens dans le format réellement utilisé par l’équipe. DeepL Translator convient au document dont vous voulez conserver la présentation. Immersive Translate convient à la consultation bilingue. Contrôlez les termes produit et déterminez si vous cherchez une version à réviser ou simplement à lire.',
          },
          {
            name: 'Immersive Translate',
            fit: 'Lecture bilingue avec comparaison du texte',
            why: 'Choisissez Immersive Translate pour lire un article web ou un PDF tout en gardant le texte source à côté de la traduction. Cette comparaison aide à examiner les termes ambigus, mais ne remplace pas la préparation d’une version destinée à publication.',
            switch:
              'Pour remplacer Immersive Translate, reprenez un passage où un terme produit exige une comparaison avec l’original. Google Translate convient pour traduire la page ou le texte sélectionné. DeepL Translator convient pour travailler depuis un document en conservant sa présentation. Vérifiez comment vous consulterez la source pendant la révision, sans présumer d’un affichage bilingue équivalent.',
          },
        ],
      },
      de: {
        task: 'Supportartikel übersetzen und prüfen',
        decision:
          'Wähle DeepL Translator, wenn du den Supportartikel als Dokument weiterbearbeiten möchtest und dessen ursprüngliches Layout erhalten bleiben soll. Google Translate passt besser, wenn du den Artikel direkt als Webseite übersetzen willst oder für die Prüfung zwischen Text, Dokument und Bild wechselst.',
        trial:
          'Verwende denselben Supportartikel mit Produktnamen, verlinkten Hilfeseiten und einer Anleitung als Beispiel. Übersetze das Dokument mit DeepL Translator und Google Translate in dieselbe Zielsprache. Vergleiche Produktbegriffe, Absatzgrenzen und Linktexte. Öffne anschließend die Links und überarbeite denselben Absatz in beiden Ergebnissen, um den Aufwand für die spätere Freigabe einzuschätzen.',
        pitfall:
          'Ein übersetzter Linktext sagt noch nichts über das tatsächliche Linkziel aus. Prüfe vor dem Wechsel im weiterverwendeten Ergebnis, ob Verweise funktionieren und zur vorgesehenen Sprachversion führen, statt nur verständlich zu wirken.',
        products: [
          {
            name: 'DeepL Translator',
            fit: 'Dokumentfassung für die redaktionelle Überarbeitung',
            why: 'Nimm DeepL Translator, wenn du eine Dokumentfassung übersetzen und anschließend redaktionell bearbeiten möchtest. Die erhaltene Formatierung unterstützt die Weiterverwendung. Für die unmittelbare Übersetzung einer Webseite bietet Google Translate dagegen den passenderen Einstieg, für paralleles Lesen Immersive Translate.',
            switch:
              'Wenn du DeepL Translator ersetzen möchtest, teste einen bereits überarbeiteten Abschnitt samt Produktnamen und Hilfelink erneut. Google Translate eignet sich für den Einstieg über die Webseite, Immersive Translate für das Lesen neben dem Original. Prüfe, ob du deine bisherigen Korrekturen übernehmen kannst und welche Formatierungsarbeit im Zieldokument anfällt.',
          },
          {
            name: 'Google Translate',
            fit: 'Supportinhalte aus unterschiedlichen Quellen sichten',
            why: 'Wähle Google Translate, wenn der Supportartikel als Webseite vorliegt und ergänzende Inhalte auch als Bild oder Dokument geprüft werden sollen. Du kannst die jeweilige Quelle direkt übersetzen lassen. Für dokumentorientierte Weiterverwendung spricht dagegen DeepL Translator, für zweisprachiges Lesen Immersive Translate.',
            switch:
              'Beim Wechsel von Google Translate nimm einen Artikel mit verlinkten Anleitungen als Vergleichsfall mit. DeepL Translator passt zur Weiterarbeit an einer Dokumentfassung, Immersive Translate zur Gegenprüfung von Original und Übersetzung beim Lesen. Kontrolliere vorab, ob alle benötigten Inhalte in der gewählten Dokumentfassung beziehungsweise Webansicht enthalten sind und Produktbegriffe konsistent bleiben.',
          },
          {
            name: 'Immersive Translate',
            fit: 'Übersetzung beim Lesen am Original prüfen',
            why: 'Greife zu Immersive Translate, wenn du unbekannte Produktbegriffe im Zusammenhang prüfen und dafür Original und Übersetzung nebeneinander lesen möchtest. Beginne mit der Webseite oder einem PDF und wähle eine Übersetzungsengine. Für eine weiterzuverwendende Dokumentübersetzung ist DeepL Translator der gezieltere Ausgangspunkt.',
            switch:
              'Wenn du Immersive Translate ablösen möchtest, übertrage einen beim Lesen geprüften Absatz samt festgelegten Produktbegriffen in deinen Vergleich. DeepL Translator eignet sich für die Dokumentübersetzung mit erhaltenem Layout, Google Translate für unterschiedliche Quellen einschließlich Webseiten und Bildern. Prüfe, wie du ohne die parallele Ansicht strittige Formulierungen am Original kontrollierst.',
          },
        ],
      },
      ru: {
        task: 'Перевод статьи службы поддержки',
        decision:
          'Выбирайте DeepL Translator, если статью нужно перевести как документ и затем править с сохранением оформления. Google Translate подойдет, если исходник удобнее открыть как сайт или загрузить изображением. В обоих случаях отдельно проверьте термины продукта и ссылки.',
        trial:
          'Возьмите одну статью с термином «рабочее пространство», ссылкой «Настройки аккаунта» и нумерованными действиями. Загрузите одинаковый документ в DeepL Translator и Google Translate, выбрав один язык перевода. Сравните единообразие термина, адрес ссылки, перевод ее подписи и порядок шагов. Затем попробуйте исправить термин в обоих результатах и оцените удобство дальнейшей редакции.',
        pitfall:
          'Сохраненное оформление еще не означает, что ссылка ведет на нужную языковую версию справки. Перед переходом откройте ссылки из перевода и проверьте, совпадают ли названия разделов с интерфейсом продукта.',
        products: [
          {
            name: 'DeepL Translator',
            fit: 'Подготовка документа к редактуре',
            why: 'Выбирайте его, когда статья уже собрана в документе и после перевода потребуется редакторская правка. Сохранение исходного оформления помогает повторно использовать материал, но само по себе не подтверждает точность терминов продукта или корректность ссылок, их нужно проверять отдельно.',
            switch:
              'Если уходите с DeepL Translator, перенесите пробный документ с заголовками, термином продукта и ссылкой в Google Translate, чтобы сравнить результат перед редактурой. Immersive Translate рассмотрите для чтения исходной статьи рядом с переводом. Проверьте, нужен ли вам редактируемый материал или достаточно сопоставления текстов при чтении.',
          },
          {
            name: 'Google Translate',
            fit: 'Перевод статьи из разных источников',
            why: 'Предпочтите его, если материалы поддержки приходят как текст, документы, изображения или страницы сайта. Можно начать с доступного исходника, а не готовить отдельный документ. Для последующей публикации все равно сравните структуру результата с оригиналом и вычитайте продуктовые термины.',
            switch:
              'При замене Google Translate возьмите статью, которую раньше переводили по адресу сайта, и подготовьте ее документ для DeepL Translator, если важнее дальнейшая правка с сохранением оформления. Для параллельного чтения страницы попробуйте Immersive Translate. Проверьте, не потерялись ли ссылки и подписи при подготовке документа.',
          },
          {
            name: 'Immersive Translate',
            fit: 'Чтение с постоянной сверкой оригинала',
            why: 'Выбирайте его, когда важнее разобраться в статье и сверять незнакомые термины с оригиналом, чем сразу получить материал для редакции. Откройте страницу или PDF и выберите движок перевода. Отображение двух языков помогает сопоставлению, но не заменяет подготовку публикационной версии.',
            switch:
              'Если вместо чтения в Immersive Translate нужна редакционная заготовка, попробуйте документ в DeepL Translator и проверьте сохранность оформления. Google Translate подойдет для перевода исходной страницы, текста или изображения. Перенесите один спорный абзац и ссылку, затем проверьте терминологию и возможность дальнейшей правки без привычного параллельного отображения.',
          },
        ],
      },
      es: {
        task: 'Traducción de artículos técnicos',
        decision:
          'Elige DeepL Translator si vas a traducir un documento de soporte y reutilizar su formato después de revisarlo. Prefiere Google Translate si el artículo está en una web o necesitas trabajar también con imágenes, comprobando aparte los términos y enlaces.',
        trial:
          'Prueba ambos con el mismo artículo de soporte, incluido el término de ejemplo «Panel Atlas» y un enlace de ayuda. Carga el documento en DeepL Translator y Google Translate. Compara títulos, listas, traducción del término y destino del enlace. Después, revisa qué cambios necesitarías para publicar cada resultado.',
        pitfall:
          'Un enlace con texto traducido puede parecer correcto aunque ya no lleve al destino esperado. Antes de cambiar de herramienta, abre los enlaces del resultado y comprueba sus destinos.',
        products: [
          {
            name: 'DeepL Translator',
            fit: 'Documento traducido para revisar y reutilizar',
            why: 'Escógelo cuando tengas el artículo en un documento y quieras conservar su presentación para reutilizarlo. Traduce el archivo y revisa después los términos del producto. Su ventaja aquí es mantener el formato, no ofrecer una lectura bilingüe paralela.',
            switch:
              'Si dejas DeepL Translator, prueba primero con un documento que contenga listas y enlaces de soporte. Google Translate encaja si también necesitas traducir la página web o una imagen. Immersive Translate sirve para leer el original junto a la traducción en webs y PDF. Comprueba qué formato puedes reutilizar y cómo quedan los términos.',
          },
          {
            name: 'Google Translate',
            fit: 'Consulta de soporte en distintos formatos',
            why: 'Elígelo cuando el material de soporte llegue como texto, documento, imagen o página web. Puedes traducir el contenido desde esos puntos de partida. Frente a las otras opciones, prioriza la variedad de entradas sobre conservar el diseño o leer en paralelo.',
            switch:
              'Si sustituyes Google Translate, separa lo que necesitas publicar de lo que solo quieres entender. Lleva un documento de soporte a DeepL Translator y comprueba su formato traducido. Prueba la página o un PDF en Immersive Translate para contrastar ambas lenguas. Verifica especialmente los términos incluidos en imágenes y los destinos de los enlaces.',
          },
          {
            name: 'Immersive Translate',
            fit: 'Lectura bilingüe para contrastar términos',
            why: 'Prefiérelo para consultar un artículo web o PDF sin perder de vista el original. Elige un motor y lee ambas versiones en paralelo para contrastar términos. Encaja mejor en la comprensión y revisión que en preparar un documento traducido para reutilizar.',
            switch:
              'Si dejas Immersive Translate para preparar una versión publicable, prueba el documento en DeepL Translator y revisa la conservación del diseño. Google Translate encaja si necesitas traducir también imágenes o introducir directamente una web. Usa el mismo párrafo técnico para comprobar cuánto esfuerzo requiere contrastar términos cuando ya no lees ambas versiones juntas.',
          },
        ],
      },
      pt: {
        task: 'Tradução de artigos de suporte',
        decision:
          'Escolha DeepL Translator quando precisar traduzir um arquivo do artigo e reaproveitar sua diagramação na revisão. Prefira Google Translate quando o ponto de partida variar entre texto, documento, imagem e página da web, conferindo depois os termos de produto e os links.',
        trial:
          'Use o mesmo artigo de exemplo nas duas ferramentas, com o termo “Conta Pro”, um título, uma lista e um link de recuperação de senha. No DeepL Translator, traduza o documento. No Google Translate, envie esse mesmo arquivo. Compare a consistência do termo, a estrutura das instruções e o destino do link.',
        pitfall:
          'Preservar a aparência não garante que um link leve ao suporte no idioma desejado. Antes de trocar de ferramenta, abra os links traduzidos e confira destino, idioma e contexto.',
        products: [
          {
            name: 'DeepL Translator',
            fit: 'Revisão de artigo em documento',
            why: 'Prefira esta opção para traduzir o arquivo do artigo e reutilizar sua formatação na preparação da versão revisada. O foco é conservar a apresentação do documento, não oferecer a variedade de entradas ou a leitura bilíngue das alternativas.',
            switch:
              'Ao substituir DeepL Translator, leve um documento com títulos, listas e links para Google Translate e confira o que precisará ajustar antes de publicar. Immersive Translate faz mais sentido se a prioridade passar a ser ler o PDF junto do original. Verifique separadamente se esse fluxo atende à entrega de um artigo revisado.',
          },
          {
            name: 'Google Translate',
            fit: 'Tradução de materiais em formatos variados',
            why: 'Escolha Google Translate quando precisar traduzir tanto a página publicada quanto um trecho em imagem ou um documento de suporte. Essa variedade de entradas favorece a consulta a materiais dispersos, mas não substitui a conferência editorial dos termos e links.',
            switch:
              'Se sair de Google Translate, experimente levar o arquivo do artigo para DeepL Translator quando a diagramação for importante para a revisão. Para consultar a página com original e tradução juntos, avalie Immersive Translate. Confira como tratar trechos que só existem em imagens, pois as alternativas descritas não oferecem essa mesma entrada.',
          },
          {
            name: 'Immersive Translate',
            fit: 'Leitura bilíngue para conferir instruções',
            why: 'Prefira Immersive Translate para acompanhar o artigo em uma página ou PDF, consultando o original ao lado da tradução. Isso favorece a comparação de termos durante a leitura, enquanto a preparação da versão para publicação exige avaliar outro fluxo.',
            switch:
              'Ao trocar Immersive Translate, use um parágrafo com nomes de produto para verificar se consegue revisar sem a exibição lado a lado. DeepL Translator cabe na tradução de um documento com layout preservado. Google Translate atende à consulta por diferentes entradas. Confira se alternar entre original e tradução continua viável para sua leitura.',
          },
        ],
      },
    },
  },
  {
    slugs: ['suno', 'aiva', 'stable-audio'],
    copy: {
      en: {
        task: 'Trailer background audio',
        decision:
          'Choose Suno when you want to sketch a trailer’s musical direction from a simple idea and compare alternatives. Choose AIVA when you are developing an instrumental theme around a scene and need to judge its arrangement against the edit’s pace.',
        trial:
          'Give Suno and AIVA the same brief, such as an instrumental mystery trailer with restrained strings, an uneasy opening and a stronger finish. Compare each result against the same cut. Check whether the opening leaves dialogue clear, transitions match scene changes, and the ending supports the final title without an awkward cutoff.',
        pitfall:
          'A promising preview does not settle publishing permissions or export suitability. Before switching, check the rights attached to the actual generation plan and confirm that its available exports fit your editing workflow.',
        products: [
          {
            name: 'Suno',
            fit: 'Early musical direction sketches',
            why: 'Pick Suno to turn a genre, instrumentation and mood brief into demo alternatives before settling the trailer’s direction. Its role here is exploring ideas rather than assuming scene alignment, so audition section changes against the cut before committing.',
            switch:
              'When replacing Suno, carry over your instrumental brief and note where its section changes missed the edit. Try AIVA for a scene-oriented theme, or Stable Audio for a detailed instrument-and-mood description. Check whether either replacement improves those transitions, then verify the applicable publishing rights rather than carrying over Suno’s plan assumptions.',
          },
          {
            name: 'AIVA',
            fit: 'Scene-led instrumental theme development',
            why: 'Choose AIVA when the trailer already has a clear scene progression and you want to compare instrumental themes against that pace. This makes the edit your selection guide, but available exports and commercial permissions still depend on the selected plan.',
            switch:
              'If replacing AIVA, move the scene brief and your notes about pacing, rather than assuming another tool can preserve the arrangement. Suno fits a fresh round of broad demo exploration, while Stable Audio fits a more detailed sound description. Check both against the same edit and confirm export suitability and commercial permissions.',
          },
          {
            name: 'Stable Audio',
            fit: 'Detailed instrument-and-mood exploration',
            why: 'Pick Stable Audio when you can describe the desired instruments, mood and musical style precisely and want that description to guide exploration. Its fully licensed training-data basis is relevant background, but it does not replace checking the terms governing your intended release.',
            switch:
              'When moving away from Stable Audio, reuse a concrete description such as restrained strings with an uneasy mood, then document what missed the trailer’s needs. Suno suits broader demo comparisons, while AIVA suits instrumental themes evaluated around a scene. Check whether either improves pacing, and review publishing permissions separately from training-data claims.',
          },
        ],
      },
      zh: {
        task: '预告片背景音频选型',
        decision:
          '如果预告片还在找声音方向，想从风格、乐器和情绪描述入手比较草案，可选 Suno。如果画面节奏已经明确，需要围绕场景挑选纯器乐主题并调整编排，优先考虑 AIVA。两者的取舍重点是探索方向还是贴合剪辑，发布前都要核对所用方案的商业权利。',
        trial:
          '给 Suno 和 AIVA 同一份示例简报，例如空车站逐渐转入追逐场景，要求背景音频不含人声。把候选音频分别放进同一版预告片，保持相同播放音量，对照气氛转折是否贴合画面、段落衔接是否突兀，以及对白出现时是否难以听清。另行确认实际可用的导出方式。',
        pitfall:
          '素材来源获许可，不等于你已取得所有发布用途的授权。切换前应核对具体方案或模型对应的使用条款，并保存相关记录，尤其留意商业发布权利是否覆盖这支预告片的用途。',
        products: [
          {
            name: 'Suno',
            fit: '剪辑定调前的背景方向探索',
            why: '当团队尚未决定预告片的声音气质时，可用风格、乐器和情绪描述来比较草案，先筛选方向。相较 AIVA 的场景主题工作流，它更适合作为创意讨论起点，但仍须逐段试听重音与转折，不能只凭整体氛围决定。',
            switch:
              '替换 Suno 时，先迁移描述声音方向的简报，例如从冷清逐渐转为紧张的场景说明，不要预期其他工具会延续原有旋律。AIVA 适合接手贴合画面节奏的器乐主题，Stable Audio 适合细化乐器与情绪描述。重新检查段落衔接、导出条件和发布授权。',
          },
          {
            name: 'AIVA',
            fit: '围绕画面节奏选择器乐主题',
            why: '已有明确剪辑节奏，且希望比较适合场景的器乐主题时，选择 AIVA 更贴近这条工作流。先按风格筛选想法，再判断编排与画面推进是否一致。代价是可用导出选项与商业权利受所选方案影响，需要在交付前确认。',
            switch:
              '离开 AIVA 前，保留场景说明和剪辑中的转折位置，例如追逐开始处，供替代方案对照。Suno 可用于重新探索整体声音方向，Stable Audio 可承接更具体的乐器、风格和情绪描述。两者都应重新试听画面配合度，并核对交付格式及用途许可。',
          },
          {
            name: 'Stable Audio',
            fit: '用细致声音描述明确背景需求',
            why: '当你能清楚描述所需乐器、情绪与音乐风格时，可优先考虑 Stable Audio，把选择重点放在描述与候选音频的吻合程度。其模型家族采用获许可的数据训练，但这不能替代发布授权核查，也不能据此假定它具备按画面调整编排的能力。',
            switch:
              '替换 Stable Audio 时，可带走一份具体的声音描述，例如克制的打击乐与逐渐紧张的氛围。Suno 适合把这份描述用于探索不同草案，AIVA 则适合转向场景器乐主题与节奏匹配。检查新结果是否符合原定音色方向，并分别确认导出与商业使用条件。',
          },
        ],
      },
      'zh-tw': {
        task: '預告片配樂選擇',
        decision:
          '若想先用曲風、樂器與情緒描述探索預告片的聲音方向，選 Suno，重點是比較旋律與段落轉換。若已經有剪輯節奏，需要挑選器樂主題並配合場景調整編排，選 AIVA。前者適合前期試方向，後者更貼近以畫面推進為核心的選曲流程。',
        trial:
          '將同一份預告片需求交給 Suno 與 AIVA，例如懸疑開場、中段追逐、片名出現時收束，並指定弦樂、打擊樂與不含人聲。把候選音軌放進同一版剪輯，逐一檢查追逐開始時的推進感、片名落點、段落銜接，以及是否出現不需要的人聲；另外確認可用的匯出選項。',
        pitfall:
          '試聽合適不代表能直接公開發布。切換工具前，要確認生成當下所用方案的商用權利，而非只看目前訂閱狀態；也要核對實際匯出格式是否能接進剪輯流程。',
        products: [
          {
            name: 'Suno',
            fit: '剪輯定案前探索配樂方向',
            why: '當團隊還在討論預告片該走哪種情緒時，可用 Suno 描述曲風、樂器與氣氛，再比較不同旋律方向。相較於先對齊場景編排，這種流程更適合建立聲音共識，但仍須回到時間軸檢查段落轉換，並確認沒有不需要的人聲。',
            switch:
              '若要離開 Suno，可先搬移已確認的情緒描述與畫面節點，例如追逐開始及片名出現的位置。需要以器樂主題配合剪輯節奏時，試 AIVA；想從細緻的樂器與風格描述重新探索聲音時，試 Stable Audio。不要預期保留原旋律，並重新核對匯出條件與發布權利。',
          },
          {
            name: 'AIVA',
            fit: '依場景節奏挑選器樂主題',
            why: '當預告片已有明確的場景推進，可用 AIVA 選定風格、產生器樂構想，再把編排與剪輯節奏對照。比起只靠整體氣氛選曲，這更適合逐段判斷主題是否合用；取捨是必須先確認所選方案的匯出選項與商用權利。',
            switch:
              '若 AIVA 的工作方式不合需求，先保留場景節點表與風格描述，例如從安靜鋪陳轉為追逐的段落。Suno 適合重新比較旋律與整體情緒方向，Stable Audio 則適合用更細的樂器、氣氛描述探索候選音訊。切換後須重查畫面落點、段落銜接及商用條件，不能沿用原方案的授權判斷。',
          },
          {
            name: 'Stable Audio',
            fit: '以細緻描述探索聲音質感',
            why: '若你能清楚說出預告片需要的樂器、情緒與音樂風格，可選 Stable Audio，把需求集中在詳細描述上。相較於比較歌曲旋律或依場景調整器樂編排，這條路更偏向描述驅動的探索；其模型家族採用完整授權資料訓練，但發布前仍要另查輸出的使用條款。',
            switch:
              '若描述已寫得很細，結果仍難配合畫面，可把同一份需求與剪輯節點帶往其他工具，例如片名出現前需要收束的段落。Suno 適合比較旋律和情緒方向，AIVA 適合挑選器樂主題並對照場景節奏。重新試用時，要檢查人聲、收尾與匯出選項，也別把訓練資料授權視為輸出的發布許可。',
          },
        ],
      },
      ko: {
        task: '예고편 배경음 도구 선택',
        decision:
          '장르와 악기, 분위기를 바탕으로 예고편의 음악 방향을 빠르게 탐색하려면 Suno를, 장면에 맞는 연주곡 주제를 고르고 편집 호흡에 맞춰 구성을 검토하려면 AIVA를 선택하세요. 선택의 기준은 설명만으로 방향을 잡을지, 장면과 음악의 전개를 함께 살필지에 있습니다.',
        trial:
          'Suno와 AIVA에 같은 예시인 ‘버려진 도시를 탐색하다 위협을 발견하는 예고편, 낮은 현악기와 절제된 타악기, 불안한 분위기’를 적용하세요. 각 도구에서 해당 설명이나 스타일 선택으로 의도를 반영한 뒤, 같은 영상에 결과를 나란히 대조하세요. 첫 장면의 밀도, 위협이 드러나는 컷의 분위기 변화, 마지막 제목 화면에서 여운이 이어지는지 확인하세요. 설명대로 들리는 부분과 별도 편집이 필요한 부분을 각각 기록하세요.',
        pitfall:
          '도구를 바꾸면 사용 권리까지 그대로 이어진다고 생각하기 쉽습니다. 기존 결과물의 제작 당시 요금제와 이용 조건을 먼저 보관하고, 새 도구에서는 필요한 내보내기 방식과 공개 범위를 별도로 확인하세요.',
        products: [
          {
            name: 'Suno',
            fit: '설명으로 예고편 음악 방향 탐색',
            why: '장르와 악기, 분위기는 정했지만 어떤 음악적 방향이 영상에 어울릴지 아직 모를 때 고르세요. 같은 설명을 기준으로 후보를 듣고 방향을 좁히는 작업에 맞습니다. 다만 장면 전환과 음악의 구성이 자연스럽게 맞는지는 영상에 직접 대조해야 합니다.',
            switch:
              'Suno에서 사용한 분위기 설명과 채택한 후보의 선정 이유를 함께 옮기세요. 예를 들어 위협이 드러나는 장면의 긴장감이 부족했다면, AIVA에서는 장면에 어울리는 연주곡 주제와 편집 호흡을 살펴보세요. Stable Audio에서는 악기와 분위기를 더 구체적으로 적어 비교할 수 있습니다. 옮기기 전에는 기존 결과물의 상업 이용 조건과 새 도구에서 필요한 파일을 받을 수 있는지 확인하세요.',
          },
          {
            name: 'AIVA',
            fit: '장면 중심의 연주곡 주제 검토',
            why: '예고편의 장면 순서가 잡혀 있고, 그 흐름에 맞는 연주곡 주제를 비교하고 싶을 때 선택하세요. 스타일을 고른 뒤 여러 아이디어를 영상의 호흡과 대조하는 방식입니다. 원하는 결과를 실제 작업 파일로 가져올 수 있는지는 선택한 요금제의 내보내기 옵션에 달려 있습니다.',
            switch:
              'AIVA에서 고른 주제 자체보다 어떤 장면에서 효과적이었는지 적은 편집 메모를 옮기세요. 예를 들어 도입부는 차분하지만 후반부는 긴장감이 필요하다는 조건을 남기면 됩니다. Suno는 장르와 분위기 중심으로 다른 방향을 탐색할 때, Stable Audio는 악기 구성을 상세히 설명하며 비교할 때 검토하세요. 기존 파일의 이용 권리와 각 후보의 장면 전환 적합성은 다시 확인해야 합니다.',
          },
          {
            name: 'Stable Audio',
            fit: '악기와 분위기를 상세히 지정',
            why: '원하는 악기와 분위기, 음악 스타일을 구체적으로 설명할 수 있을 때 고려하세요. 장면별 주제를 고르는 접근보다 소리의 성격을 문장으로 정리해 비교하려는 작업에 맞습니다. 정식 라이선스를 받은 학습 데이터라는 설명만으로 결과물의 공개 조건까지 판단하지 말고 이용 약관을 확인하세요.',
            switch:
              'Stable Audio에 쓴 상세 설명에서 반드시 유지할 요소와 바꿔도 되는 요소를 나누세요. 예를 들어 낮은 현악기는 유지하되 타악기의 존재감은 달리 비교할 수 있습니다. Suno에서는 이를 장르와 분위기 중심의 방향 탐색에 활용하고, AIVA에서는 장면에 맞는 연주곡 주제를 고르는 기준으로 삼으세요. 표현이 달라져도 필요한 악기가 들리는지와 공개 권리가 충족되는지 확인하세요.',
          },
        ],
      },
      ja: {
        task: '予告編の背景音選び',
        decision:
          '映像に合わせる前に、ジャンルや楽器、雰囲気から曲の方向性を探したいならSuno。場面に合うインストゥルメンタルのテーマを作り、編集のテンポと編成を照らし合わせたいならAIVAを選びます。今回の用途では、曲の印象を先に決めるか、場面との対応を先に詰めるかが選び分けの軸になります。',
        trial:
          'SunoとAIVAに、同じ例として「静かなピアノから始まり、弦楽器で緊張を高める、歌声のない予告編用の曲」を入力します。同じ仮編集に重ね、タイトル表示と盛り上がりが合うか、場面転換で音楽が唐突に変わらないか、ナレーションを邪魔しないかを確認。意図しない声の有無と、公開に必要な利用条件も別に確認します。',
        pitfall:
          '乗り換え先で似た雰囲気を作れても、同じ位置に盛り上がりが来るとは限りません。先に仮編集へ重ね、音楽に合わせた映像の切り直しが必要か確認します。公開前には、素材を生成した時点のプランに付く権利も調べてください。',
        products: [
          {
            name: 'Suno',
            fit: '曲の方向性を探す初期デモ',
            why: 'ジャンル、楽器、雰囲気を変えながら、予告編の印象を先に探るときに選びます。同じ説明を基準に候補を聴き比べる進め方が向いています。一方、場面ごとのテンポ合わせを主軸にするならAIVAと比較し、歌声のない指定に沿った結果かも確認が必要です。',
            switch:
              'Sunoから移るなら、採用候補で気に入った楽器と雰囲気の説明を残します。例えば静かな導入から緊張が高まる案を、AIVAでは場面向けのテーマとして試し、Stable Audioでは楽器や音楽スタイルを詳しく記述して試します。元の映像に重ね、展開の位置、声の混入、公開時の利用条件を確認してください。',
          },
          {
            name: 'AIVA',
            fit: '場面のテンポに寄せる劇伴',
            why: 'インストゥルメンタルのテーマを複数作り、予告編の編集テンポと編成を照らし合わせたいときに選びます。曲の印象だけでなく、場面への収まりを比較の中心に置けます。ただし、必要な形式で書き出せるかと商用利用の権利は、選ぶプランの確認が先です。',
            switch:
              'AIVAを置き換えるなら、テーマの説明だけでなく、どの場面で緊張を高めたいかも記録します。Sunoはジャンルや雰囲気から別の曲案を探す候補、Stable Audioは楽器構成を詳しく伝える候補です。例えばタイトル直前の盛り上がりを仮編集で比較し、書き出し方法と公開に必要な権利が移行先でも足りるか調べます。',
          },
          {
            name: 'Stable Audio',
            fit: '楽器と雰囲気を詳しく指定する案出し',
            why: '欲しい楽器、雰囲気、音楽スタイルを具体的な文章にできるなら選びます。場面向けのテーマ作りを軸にするAIVAより、説明文から音の方向性を試す進め方を取りたい場合の候補です。学習データのライセンス情報だけで公開可否を判断せず、生成物の利用条件も確認してください。',
            switch:
              'Stable Audioから移るなら、使っていた説明文を保存し、例えば低い弦楽器と控えめな打楽器という条件を引き継ぎます。Sunoでは曲全体の雰囲気を探り、AIVAでは場面に合うインストゥルメンタルのテーマを比較します。説明が同じでも展開は変わるため、ナレーションとの重なり、終わり方、各プランの公開条件を確かめます。',
          },
        ],
      },
      fr: {
        task: 'Fond sonore de bande-annonce',
        decision:
          'Choisissez Suno si vous partez d’une idée musicale générale et souhaitez comparer des maquettes, en vérifiant leur pertinence sans voix. Préférez AIVA si votre priorité est un thème instrumental à adapter au rythme des images. Stable Audio convient davantage à une description sonore détaillée.',
        trial:
          'Comparez Suno et AIVA avec la même consigne, une ambiance orchestrale tendue pour une bande-annonce de mystère, sans voix. Placez chaque résultat sous le même montage. Vérifiez la présence éventuelle de voix, la progression avant la révélation, les transitions entre plans et la place laissée aux dialogues.',
        pitfall:
          'Un résultat adapté au montage ne garantit pas les droits nécessaires à sa diffusion. Avant de changer d’outil, vérifiez les conditions du forfait utilisé pour produire le fichier, pas seulement celles de votre abonnement actuel.',
        products: [
          {
            name: 'Suno',
            fit: 'Exploration d’une direction musicale',
            why: 'Retenez Suno pour explorer une intention à partir du genre, des instruments et de l’ambiance. Son approche orientée chanson demande toutefois de vérifier que la maquette convient à un fond sans voix, plutôt que de présumer ce résultat.',
            switch:
              'Si vous quittez Suno, reprenezz votre description d’ambiance et le montage de référence. AIVA convient à la recherche d’un thème instrumental lié à la scène, tandis que Stable Audio permet de repartir d’une description musicale détaillée. Vérifiez les possibilités d’export et les droits avant de remplacer les fichiers du projet.',
          },
          {
            name: 'AIVA',
            fit: 'Thème instrumental ajusté au montage',
            why: 'Privilégiez AIVA lorsque la scène et son rythme guident le choix musical. Comparez plusieurs idées instrumentales puis adaptez l’arrangement au montage. En contrepartie, les exports disponibles et les droits commerciaux doivent être vérifiés selon le forfait retenu.',
            switch:
              'Pour remplacer AIVA, conservez une version du montage montrant les changements de rythme importants. Suno sert à explorer une autre direction depuis une idée générale, sous réserve de vérifier l’absence de voix. Stable Audio convient à une description détaillée des instruments et de l’ambiance. Contrôlez leur adéquation aux transitions et les conditions de publication.',
          },
          {
            name: 'Stable Audio',
            fit: 'Recherche par description musicale détaillée',
            why: 'Choisissez Stable Audio si vous savez décrire les instruments, l’atmosphère et le style recherchés. Cette approche permet de formuler précisément votre intention, mais ne dispense pas de contrôler l’adéquation au montage. Les données sous licence ne remplacent pas la vérification des conditions d’utilisation.',
            switch:
              'Si vous remplacez Stable Audio, transférez votre description instrumentale et vos repères de montage. AIVA est à envisager pour adapter un thème instrumental à la scène. Suno permet d’explorer une idée plus générale, avec un contrôle particulier des voix éventuelles. Vérifiez aussi les exports et les droits applicables au nouvel outil.',
          },
        ],
      },
      de: {
        task: 'Hintergrundmusik für Trailer auswählen',
        decision:
          'Wähle Suno, wenn du aus einer knappen Idee einen Demoentwurf entwickeln und Varianten vergleichen möchtest. AIVA passt besser, wenn du instrumentale Themen gezielt auf eine Trailerszene ausrichten willst. Entscheidend ist, ob du zunächst Ideen suchst oder das Arrangement am Schnitttempo orientierst.',
        trial:
          'Teste Suno und AIVA mit derselben Szenenbeschreibung, etwa einer ruhigen Ankunft mit anschließendem hektischem Aufbruch. Vergleiche, ob die Ergebnisse ohne Gesang auskommen, der Stimmungswechsel zum Bild passt und Übergänge wichtige Schnitte unterstützen. Prüfe außerdem, ob der jeweilige Tarif die benötigte Veröffentlichung erlaubt und ob sich das Ergebnis passend weiterverarbeiten lässt.',
        pitfall:
          'Vollständig lizenzierte Trainingsdaten beantworten nicht automatisch jede Frage zur Nutzung des erzeugten Audios. Prüfe vor einem Wechsel die geltenden Nutzungsbedingungen für deine Trailerveröffentlichung und bei tarifabhängigen Rechten den tatsächlich verwendeten Tarif.',
        products: [
          {
            name: 'Suno',
            fit: 'Frühe Demoideen für den Trailer',
            why: 'Nimm Suno, wenn du zunächst eine einfache Traileridee in hörbare Entwürfe übersetzen und deren Wirkung vergleichen willst. Gegenüber AIVAs szenenbezogener Instrumentalarbeit steht hier die Ideenskizze im Vordergrund. Prüfe ausdrücklich, ob das Ergebnis ohne Gesang für deinen Hintergrundzweck funktioniert.',
            switch:
              'Wenn du Suno ersetzt, übernimm deine Szenenbeschreibung und markiere beispielsweise den Wechsel von Ankunft zu Verfolgung. AIVA passt zur weiteren Arbeit an einem instrumentalen Thema entlang des Schnitts. Stable Audio eignet sich für detailliertere Klangbeschreibungen. Prüfe bei beiden den Szenenübergang und die Bedingungen der geplanten Veröffentlichung.',
          },
          {
            name: 'AIVA',
            fit: 'Instrumentale Themen am Schnitt ausrichten',
            why: 'Wähle AIVA, wenn ein instrumentales Thema eine bestimmte Trailerszene tragen soll. Erzeuge mehrere Ideen und gleiche das Arrangement mit dem Schnitttempo ab. Das ist szenenbezogener als eine allgemeine Demoidee, verlangt aber einen Blick auf tarifabhängige Exporte und Nutzungsrechte.',
            switch:
              'Beim Abschied von AIVA solltest du die Szenenfolge und die benötigten Exportformate festhalten. Teste etwa, ob ein Spannungswechsel weiterhin am passenden Schnitt liegt. Suno passt zur erneuten Suche nach Demoideen, Stable Audio zur Arbeit mit detaillierten Beschreibungen. Kläre jeweils die Weiterverarbeitung und die Rechte für deine Veröffentlichung.',
          },
          {
            name: 'Stable Audio',
            fit: 'Klangvorstellungen über detaillierte Beschreibungen eingrenzen',
            why: 'Greife zu Stable Audio, wenn du deine Klangvorstellung bereits detailliert beschreiben kannst und diese Eingabe zum Ausgangspunkt machen möchtest. Anders als bei AIVAs Szenenanpassung liegt dein Hebel in der Beschreibung. Die lizenzierte Trainingsgrundlage ersetzt dabei keine Prüfung der Veröffentlichungsbedingungen.',
            switch:
              'Wenn du Stable Audio ersetzen möchtest, nimm deine bisherige Beschreibung als Vergleichsgrundlage mit und teste etwa denselben Stimmungswechsel im Trailer. Suno bietet sich für neue Demoideen an, AIVA für instrumentale Themen mit Bezug zum Szenentempo. Prüfe, welche Beschreibungsteile tatsächlich hörbar werden und ob Export sowie Veröffentlichungsrechte passen.',
          },
        ],
      },
      ru: {
        task: 'Выбор фонового аудио для трейлера',
        decision:
          'Выбирайте Suno, если хотите начать с общей идеи трейлера и сравнить музыкальные направления по описанию жанра, инструментов и настроения. AIVA подходит, когда отправной точкой служит конкретная сцена и важнее подобрать инструментальную тему под темп монтажа. Перед публикацией проверьте условия выбранного тарифа.',
        trial:
          'Для сравнения Suno и AIVA используйте один пример задания, напряжённый инструментальный фон для трейлера игры с тихим вступлением и энергичным финалом. Сопоставьте результаты с одной монтажной версией. Проверьте, совпадают ли смены разделов со склейками, не перекрывает ли музыка реплики и можно ли использовать нужный экспорт на вашем тарифе.',
        pitfall:
          'Возможность получить подходящее звучание ещё не означает право выпустить с ним коммерческий трейлер. До смены сервиса проверьте условия именно того тарифа, на котором создан выбранный материал, и доступность нужного формата экспорта.',
        products: [
          {
            name: 'Suno',
            fit: 'Поиск направления по общей идее',
            why: 'Выбирайте Suno вместо остальных, если сначала нужно превратить общую идею трейлера в несколько музыкальных направлений. Задайте жанр, инструменты и настроение, затем сравните характер вариантов. Такой старт удобен для поиска, но соответствие монтажным переходам придётся оценивать отдельно.',
            switch:
              'При уходе с Suno перенесите исходное описание настроения и отметьте переходы в монтаже, которым должен соответствовать фон. AIVA рассмотрите для подбора инструментальной темы к сцене, а Stable Audio для работы с подробным описанием звучания. Сравните попадание в темп трейлера, затем отдельно проверьте права и доступный экспорт.',
          },
          {
            name: 'AIVA',
            fit: 'Инструментальная тема под монтаж сцены',
            why: 'Предпочтите AIVA, когда монтаж уже задаёт развитие сцены и нужно подобрать инструментальную тему под его темп. Сравните несколько идей в выбранном стиле на одной видеодорожке. Здесь важнее соответствие аранжировки сцене, а доступные варианты экспорта зависят от тарифа.',
            switch:
              'Заменяя AIVA, возьмите одну сцену и сохраните заметки о местах, где аранжировка должна менять интенсивность. Suno подойдёт для повторного поиска направления от общей идеи, Stable Audio для задания инструментов и настроения подробным описанием. Проверьте, сохраняется ли связь музыки с монтажом, и уточните условия публикации в новом сервисе.',
          },
          {
            name: 'Stable Audio',
            fit: 'Поиск звучания через подробное описание',
            why: 'Выбирайте Stable Audio, если можете подробно описать желаемые инструменты, настроение и музыкальный стиль фона. Это позволяет строить поиск вокруг словесного задания, а не готовой сцены. При этом обучение на лицензированных данных само по себе не заменяет проверку условий использования результата.',
            switch:
              'При замене Stable Audio перенесите подробное описание инструментов и настроения, например сдержанное начало и более плотный финал. В Suno проверьте, помогает ли оно найти подходящее направление, в AIVA сравните инструментальные темы непосредственно со сценой. Не предполагайте одинаковую управляемость по описанию, отдельно оцените монтажные переходы и условия коммерческого использования.',
          },
        ],
      },
      es: {
        task: 'Audio para un tráiler',
        decision:
          'Elige Suno si quieres explorar el carácter musical del tráiler describiendo género, instrumentos y ambiente, y comprobar después si encaja sin voces. Prefiere AIVA cuando el montaje marque la decisión y necesites comparar temas instrumentales según el ritmo de la escena.',
        trial:
          'Prueba Suno y AIVA con la misma escena de ejemplo, una presentación tranquila que termina en una revelación tensa. Mantén iguales el estilo y el ambiente solicitados. Coloca los resultados bajo el mismo montaje y comprueba la ausencia de voces, los cambios de sección y la coincidencia del cierre con la imagen.',
        pitfall:
          'La licencia de los datos de entrenamiento no confirma por sí sola tus permisos de publicación. Antes de cambiar, revisa las condiciones del resultado, el plan utilizado y la exportación necesaria.',
        products: [
          {
            name: 'Suno',
            fit: 'Exploración del carácter musical',
            why: 'Escoge Suno para comparar enfoques a partir de una idea del tráiler y descripciones de género, instrumentación y ambiente. Frente al enfoque instrumental de AIVA, tendrás que comprobar especialmente que el resultado no incluya voces.',
            switch:
              'Si sustituyes Suno, traslada la descripción del ambiente y el montaje de referencia, sin dar por hecho que conservarás la misma música. AIVA encaja para desarrollar temas instrumentales ligados a la escena. Stable Audio permite explorar descripciones musicales detalladas. Comprueba el ajuste de las transiciones y los permisos del nuevo resultado.',
          },
          {
            name: 'AIVA',
            fit: 'Temas instrumentales ajustados al montaje',
            why: 'Prioriza AIVA cuando quieras generar varias ideas instrumentales para una escena y elegir el arreglo según el ritmo del montaje. Su enfoque encaja con esa comparación, pero las opciones de exportación y los derechos comerciales dependen del plan.',
            switch:
              'Al dejar AIVA, lleva una descripción de la escena y señala dónde cambia su intensidad. Suno sirve para explorar otro carácter musical desde una idea general. Stable Audio encaja si prefieres detallar instrumentos y ambiente. Revisa si los nuevos resultados acompañan esos cambios y si puedes publicarlos bajo sus condiciones.',
          },
          {
            name: 'Stable Audio',
            fit: 'Exploración mediante descripciones musicales detalladas',
            why: 'Elige Stable Audio si tu punto de partida es una descripción concreta de instrumentos, ambiente y estilo, en lugar de desarrollar un tema alrededor de la escena. Su entrenamiento con datos licenciados no sustituye revisar las condiciones aplicables.',
            switch:
              'Si reemplazas Stable Audio, conserva una descripción de los instrumentos y del ambiente como referencia común. Suno encaja para abrir la búsqueda desde una idea musical más general. AIVA resulta pertinente para trabajar temas instrumentales alrededor del montaje. Comprueba la ausencia de voces, las transiciones y las condiciones de exportación y publicación.',
          },
        ],
      },
      pt: {
        task: 'Áudio de fundo para trailers',
        decision:
          'Escolha Suno quando o trailer ainda precisar de uma direção musical e você quiser comparar propostas descritas por estilo, instrumentos e clima. Prefira AIVA quando a prioridade for desenvolver um tema instrumental para a cena e ajustar o arranjo ao ritmo da montagem.',
        trial:
          'Compare Suno e AIVA com a mesma referência, uma abertura contida, cordas tensas e percussão crescente até a revelação final. Coloque cada resultado sob o mesmo corte. Confira se a entrada deixa espaço para a fala, se as mudanças acompanham as imagens e se o encerramento cabe sem cortar uma passagem importante.',
        pitfall:
          'Dados de treinamento licenciados não esclarecem, por si só, as condições de publicação do resultado. Antes de trocar de ferramenta, confira os termos aplicáveis à faixa e ao plano utilizado.',
        products: [
          {
            name: 'Suno',
            fit: 'Exploração da direção musical',
            why: 'Prefira Suno para transformar uma ideia de clima em propostas musicais e comparar caminhos antes de fechar o corte. O foco é explorar alternativas por descrição, enquanto AIVA atende melhor à busca por um tema instrumental ligado à cena.',
            switch:
              'Ao sair do Suno, leve a descrição de instrumentos e clima usada na proposta aprovada. No AIVA, teste um tema instrumental contra as mudanças da montagem. No Stable Audio, use essa descrição como referência detalhada. Confira o encaixe das transições e os direitos comerciais, sem presumir resultados equivalentes.',
          },
          {
            name: 'AIVA',
            fit: 'Tema instrumental orientado pela montagem',
            why: 'Escolha AIVA quando o trabalho começar pela cena e exigir comparar ideias instrumentais, ajustando o arranjo ao andamento do corte. Em relação às alternativas guiadas por descrição, essa abordagem favorece o foco na montagem, mas exige conferir exportações e direitos do plano.',
            switch:
              'Se substituir AIVA, registre quais momentos do tema acompanham a abertura e a revelação do trailer. Suno serve para explorar outra direção de estilo e clima. Stable Audio cabe quando você consegue descrever os instrumentos e a atmosfera desejados. Teste novamente a sincronização e confira as condições de publicação.',
          },
          {
            name: 'Stable Audio',
            fit: 'Referência sonora descrita em detalhe',
            why: 'Considere Stable Audio quando você já souber descrever instrumentos, clima e estilo com precisão. A escolha se apoia nesse detalhamento, não na adaptação de um tema à cena. O treinamento com dados licenciados não dispensa verificar as condições do resultado.',
            switch:
              'Para deixar Stable Audio, leve a descrição aprovada e marque no corte onde a tensão deve mudar. Suno é uma opção para comparar novas propostas de direção musical. AIVA faz sentido para trabalhar um tema instrumental em função da cena. Verifique transições, formatos de exportação disponíveis e direitos antes da troca.',
          },
        ],
      },
    },
  },
  {
    slugs: ['runway', 'kling', 'pika'],
    copy: {
      en: {
        task: 'Product Image Motion Trials',
        decision:
          'Choose Runway when your product image needs to anchor a storyboard shot and you want to compare camera directions before extending it. Choose Kling AI when you prefer to establish one slow camera move first, then introduce subject motion while inspecting product details.',
        trial:
          'Give Runway and Kling AI the same product photo and request a slow camera move around the stationary package against a plain background. Compare framing, camera direction and apparent speed. Inspect the label, corners and silhouette frame by frame. If either drifts, simplify the motion request and compare new takes before adding rotation.',
        pitfall:
          'A convincing opening frame can hide label changes that appear only as the viewing angle shifts. Before switching tools, inspect the entire take and retry with a stationary subject to isolate camera-related distortion.',
        products: [
          {
            name: 'Runway',
            fit: 'Storyboard-led product shot exploration',
            why: 'Pick Runway when the product image is already a storyboard anchor and you need to explore how camera and subject movement work together. Compare short takes before extending the sequence, accepting that small details and cut continuity still need inspection.',
            switch:
              'When replacing Runway, move the original product still and your simplest camera description rather than assuming a generated take will transfer cleanly. Kling AI fits a camera-first pass with subject movement added later. Pika fits an effect-led variation. Check label consistency in Kling AI and effect distortion in Pika before rebuilding the sequence.',
          },
          {
            name: 'Kling AI',
            fit: 'Camera-first product motion checks',
            why: 'Choose Kling AI when you want to separate framing decisions from product movement. Start with the product photo and one slow camera move, then add subject motion only after framing looks right. Rotation still calls for frame-by-frame label and edge checks.',
            switch:
              'If replacing Kling AI, carry over the product photo and the camera request that gave you the clearest framing. Runway suits comparing storyboard-based takes before extending a shot. Pika suits testing a playful effect instead of a camera-led treatment. Recheck product edges in Runway and whether Pika’s effect obscures the label.',
          },
          {
            name: 'Pika',
            fit: 'Effect-led product image variations',
            why: 'Pick Pika when the creative goal is a playful effect on the product image rather than exploring camera direction first. Preview one effect at a time with a clear reference, keeping the background simple so distortions are easier to identify.',
            switch:
              'When moving away from Pika, reuse the clean reference photo rather than treating an effect-heavy preview as the visual baseline. Runway fits storyboard-led camera exploration, while Kling AI fits establishing a slow camera move before animating the product. Compare both against the untouched photo and inspect label shape before combining their clips.',
          },
        ],
      },
      zh: {
        task: '产品图片 动态试做',
        decision:
          '如果你要把产品图当作分镜锚点，先比较主体与镜头的运动，再挑选短片延展，选 Runway。如果你更想先校准构图，只试一次缓慢运镜，确认后才让产品动起来，选 Kling AI。两者都要先检查包装细节，别只凭运动是否流畅来决定。',
        trial:
          '给 Runway 和 Kling AI 上传同一张背景干净、标签清楚的产品图，并输入“产品保持静止，镜头缓慢向右移动”。先比较短片，逐帧检查标签文字、瓶盖轮廓、画面边缘和主体位置是否稳定。发现问题后，保持参考图不变，只修改运镜描述再试，记录哪一种修改能减少变形，而不是同时更换图片和动作。',
        pitfall:
          '单段看着稳定，不代表剪在一起仍然连贯。换工具前，用同一参考图分别生成相邻镜头，对照接点处的产品朝向、大小和标签位置，确认差异是否能接受，再决定是否迁移整段流程。',
        products: [
          {
            name: 'Runway',
            fit: '以产品分镜为锚点试拍',
            why: '当产品图已经对应某个分镜，需要一起推敲主体动作和镜头运动时，优先用 Runway。先比较短片，再延展选中的方向，比直接堆叠效果更贴合这类流程。代价是后续剪接仍要逐段核对细节，不能把单段满意当成连续镜头已经成立。',
            switch:
              '准备替换 Runway 时，先搬出产品参考图和一条已经试过的运镜描述，不要直接迁移整组分镜。若主要问题是构图不稳，可在 Kling AI 先测产品静止、镜头缓慢移动。若目标改成趣味效果，可用 Pika 单独试一种效果。分别检查标签边缘和效果造成的变形，再判断能否接回原有剪辑。',
          },
          {
            name: 'Kling AI',
            fit: '先定构图再加产品动作',
            why: '如果你想把问题拆开处理，先确认产品如何被拍，再决定它是否需要运动，选 Kling AI。用产品照片配合一次缓慢运镜，构图合适后再加入主体动作。这样的步骤便于定位问题，但产品旋转时仍需逐帧检查标签和边缘，不能只看整体观感。',
            switch:
              '离开 Kling AI 前，保留产品静止时的参考图与运镜描述，作为迁移基准。需要把多个产品镜头纳入分镜试做时，用 Runway 比较短片并检查接点。若只是想给现有照片或短片添加趣味变化，Pika 更贴近这个步骤。先测试同一标签在新结果中是否变形，再增加主体动作或效果。',
          },
          {
            name: 'Pika',
            fit: '给产品素材试加趣味效果',
            why: '当任务重点是给产品照片或短片尝试趣味效果，而不是先建立连贯的镜头运动时，选 Pika。提供清晰参考，一次只试一种效果，并在简单背景下预览。这样容易看清效果是否适合产品，但仍要区分有意的视觉变化与不希望出现的轮廓扭曲。',
            switch:
              '替换 Pika 时，先带走未加效果的产品图，而不是只拿效果成片继续加工。想围绕分镜比较主体与镜头运动，可转向 Runway，并检查相邻镜头的产品外观。想先把构图和一次慢运镜做稳，可试 Kling AI，逐帧核对标签与边缘。确认基础画面稳定后，再决定是否还需要效果。',
          },
        ],
      },
      'zh-tw': {
        task: '商品圖片動態選購',
        decision:
          '想把商品圖當成分鏡起點，同時探索主體動作與運鏡方向，可選 Runway，先比較短片再延伸。若希望從固定商品照逐步確認構圖，先試單純運鏡，之後才加入商品動作，則選 Kling AI。',
        trial:
          '在 Runway 與 Kling AI 上傳同一張白底茶罐圖，輸入相同要求「鏡頭緩慢向右移動，茶罐保持不動」。並排查看移動方向、罐身位置、標籤字樣及邊緣是否穩定。若出現變形，先刪去其他動作描述，只保留運鏡要求重新產生，再比較異常是否仍在相同位置出現。',
        pitfall:
          '單段看似穩定，接到下一鏡仍可能因罐身角度或標籤位置改變而跳動。換工具前，先把候選片段接在既有畫面後，檢查切點前後的商品外觀。',
        products: [
          {
            name: 'Runway',
            fit: '以商品分鏡探索運鏡',
            why: '若商品圖已是分鏡的一部分，選它來分別描述主體與鏡頭動作，先挑短片再延伸段落，比起先套效果更貼近鏡頭規劃。不過，選定動作後仍須逐鏡檢查細節與銜接，不能只看整體氣氛。',
            switch:
              '若要從 Runway 換走，可先帶同一張茶罐原圖與運鏡描述到 Kling AI，測試只移動鏡頭時的構圖，再決定是否加入罐身動作。Pika 則適合另做趣味效果版本。切換前保留原片作比較，確認新片的標籤、邊緣與接鏡位置是否仍符合需求。',
          },
          {
            name: 'Kling AI',
            fit: '先確認構圖再加商品動作',
            why: '若目前最需要確認商品照如何變成短鏡頭，選它先試緩慢運鏡，構圖合適後才加入主體動作，方便分開檢查問題。相較於分鏡延伸或趣味效果，這種流程更聚焦商品呈現，但旋轉時仍要逐格查看標籤與輪廓。',
            switch:
              '若要替換 Kling AI，可把茶罐原圖交給 Runway 作為分鏡依據，同時寫明罐身與鏡頭各自的動作，再比較短片是否方便接續下一鏡。若改做輕鬆活潑的素材，可在 Pika 單獨試一種效果。先確認構圖改動與效果變形不會影響商品辨識。',
          },
          {
            name: 'Pika',
            fit: '為商品素材試趣味效果',
            why: '若目標是替商品照或短片加上趣味變化，而非先規劃連續運鏡，可選它挑一種效果並預覽動態。使用背景簡單的參考圖，較容易辨認扭曲位置；代價是仍須把效果表現與商品外觀分開檢查。',
            switch:
              '若 Pika 的效果不適合商品展示，可保留未加效果的茶罐原圖，到 Kling AI 先測緩慢運鏡與固定主體。若需要把畫面發展成前後相接的分鏡，再用 Runway 比較不同短片。移轉前先確認原圖細節清楚，並檢查新片是否保留所需的標籤與罐身輪廓。',
          },
        ],
      },
      ko: {
        task: '제품 이미지 모션 비교',
        decision:
          'Runway는 제품 이미지에 피사체 움직임과 카메라 이동을 함께 지시하고, 짧은 결과들을 비교하며 영상 구성을 잡고 싶을 때 고르세요. Kling AI는 제품 사진에서 느린 카메라 이동부터 확인한 뒤 제품 자체의 움직임을 단계적으로 추가하려는 경우에 어울립니다. 두 도구 모두 작은 디테일의 유지 여부를 살펴보세요.',
        trial:
          '같은 제품 사진을 Runway와 Kling AI에 넣고 ‘제품은 가만히 두고 카메라만 천천히 가까워지게’라고 요청하세요. 각각 짧은 결과를 만든 뒤 시작, 중간, 끝 화면의 구도와 제품 크기 변화를 비교하세요. 라벨 글자, 모서리 형태, 배경 흔들림도 확인하세요. 문제가 보이면 피사체 움직임을 추가하지 말고 카메라 지시를 더 단순하게 바꿔 다시 비교하세요.',
        pitfall:
          '한 장면이 자연스러워도 다음 장면과 연결하면 제품 디테일 차이가 드러날 수 있습니다. 도구를 바꾸기 전에 같은 원본으로 만든 두 장면을 이어 보고 라벨과 윤곽이 유지되는지 확인하세요.',
        products: [
          {
            name: 'Runway',
            fit: '스토리보드 기준 제품 영상 구상',
            why: '제품 사진을 스토리보드의 기준 화면으로 삼고, 피사체와 카메라가 어떻게 움직일지 함께 지시하려면 선택하세요. 짧은 결과를 비교한 뒤 장면을 늘리는 흐름에 맞습니다. 효과 적용보다 장면 구성이 우선인 작업에 어울리지만, 컷 사이 디테일을 직접 점검해야 합니다.',
            switch:
              'Runway에서 옮긴다면 제품 원본 이미지와 카메라 이동 지시를 따로 정리해 가져가세요. Kling AI에서는 같은 사진으로 느린 이동만 먼저 시험하고 라벨과 모서리를 확인하세요. Pika는 장면 구상을 그대로 재현하기보다 사진에 효과를 적용할 때 검토하세요. 기존 컷과 연결할 예정이라면 새 결과의 시작 구도와 제품 형태가 맞는지도 살펴보세요.',
          },
          {
            name: 'Kling AI',
            fit: '카메라 이동부터 단계별 확인',
            why: '제품 사진에서 카메라 이동을 먼저 잡고, 구도가 괜찮을 때만 피사체 움직임을 추가하려면 고르세요. 여러 움직임을 한꺼번에 요청하기보다 단계를 나누는 작업에 맞습니다. 다만 제품이 회전하면 라벨과 가장자리를 프레임별로 확인하는 수고가 필요합니다.',
            switch:
              'Kling AI를 바꿀 때는 카메라 이동이 확인된 제품 사진과 지시문을 기준 자료로 남기세요. Runway에서는 이를 스토리보드 기준으로 삼아 짧은 장면들을 비교해 보세요. Pika는 정확한 구도 조정보다 효과 중심의 변형을 시도할 때 살펴보세요. 어느 쪽이든 기존 결과와 라벨 모양, 제품 윤곽, 움직임의 시작 지점이 맞는지 확인하세요.',
          },
          {
            name: 'Pika',
            fit: '제품 사진에 효과 중심 변형',
            why: '제품 사진에 눈에 띄는 효과를 적용하고 짧게 미리 보며 방향을 정하려면 선택하세요. 카메라 이동을 단계적으로 다듬는 방식보다 효과 자체를 비교하는 작업에 맞습니다. 단순한 배경에서 하나씩 시험하되, 효과가 제품 형태를 어떻게 바꾸는지 확인해야 합니다.',
            switch:
              'Pika에서 다른 도구로 옮긴다면 효과가 적용된 결과만 가져가기보다 제품 원본 사진도 준비하세요. Runway는 원본을 기준으로 피사체와 카메라 움직임을 지시하며 장면을 구상할 때, Kling AI는 느린 카메라 이동부터 확인할 때 검토하세요. 기존 효과가 그대로 이어진다고 가정하지 말고 제품 형태와 배경 변화, 편집할 컷 사이의 연결을 시험하세요.',
          },
        ],
      },
      ja: {
        task: '商品画像の動画化ツール選び',
        decision:
          '商品画像を起点に被写体とカメラの動きを組み立て、前後のカットとのつながりも検討するならRunwayが候補です。商品の見え方を優先し、ゆっくりしたカメラ移動から段階的に調整するならKling AIを選びましょう。まず構図を固めたいのか、映像全体の演出を探りたいのかで使い分けると、比較の軸が定まります。',
        trial:
          'RunwayとKling AIに同じ商品写真を渡し、「商品は静止したまま、カメラがゆっくり近づく」と指定して短い動画を比較します。開始時と終了時の構図、移動速度の変化、ラベルの文字、輪郭の揺れを確認しましょう。崩れた場合は被写体の動きを加えず、カメラ移動の指示だけを修正して再比較すると、直したい箇所を追いやすくなります。',
        pitfall:
          '動きが滑らかでも、商品のラベルや輪郭が途中で変わることがあります。乗り換え前には完成動画の印象だけで判断せず、向きが変わる場面をコマ送りし、商品の見た目を保てるか確かめてください。',
        products: [
          {
            name: 'Runway',
            fit: '商品カットの演出とつながりを検討',
            why: '商品画像を絵コンテの基準として使い、被写体とカメラの動きを指定しながら演出案を比べたい場合に選びます。短いテイクを見てからシーケンスを延ばす進め方に向きますが、生成したカットをつなぐ際は、細部だけでなく見た目の連続性も確認する手間が必要です。',
            switch:
              'Runwayから移るなら、元の商品写真と採用した動きの指示を比較用に残しましょう。Kling AIでは同じ写真でゆっくりしたカメラ移動を試し、構図が固まってから被写体の動きを追加します。Pikaは写真に遊びのある効果を加えたい場合の候補です。どちらも、元のカットにつないだときの商品形状や構図の違いを確認してください。',
          },
          {
            name: 'Kling AI',
            fit: '構図を確かめながら商品に動きを追加',
            why: '商品の見え方を先に決めたいなら、写真からゆっくりしたカメラ移動を試せるKling AIが候補です。構図を確認してから被写体にも動きを足すことで、調整の対象を分けられます。ただし、商品を回転させる場合はラベルと輪郭をコマ送りで確認する必要があります。',
            switch:
              'Kling AIで使った商品写真とカメラ移動の指示を持ち出し、Runwayでは絵コンテの基準画像として短いテイクを比較しましょう。前後のカットまで含めて演出を探る場合に向きます。Pikaは商品の動きより効果の印象を変えたい場合に試せます。移行先では、ラベルの変化と、修正した指示が意図した部分に反映されるかを確かめてください。',
          },
          {
            name: 'Pika',
            fit: '商品写真に遊びのある映像効果を追加',
            why: 'カメラワークを詰めるより、商品写真に映像効果を加えて見せ方を探りたいときに選びます。背景がシンプルな画像で効果をひとつずつ試すと、歪みを見つけやすくなります。複数の効果を含む編集に進む前に、それぞれの短いプレビューで商品がどう変形するか確認しましょう。',
            switch:
              'Pikaから切り替えるなら、効果を加える前の商品写真を比較の起点にしましょう。Runwayはその画像を基準に被写体とカメラの演出を組み立てる場合、Kling AIはゆっくりしたカメラ移動から構図を確かめる場合に候補になります。同じ効果の再現を前提にせず、必要な動きと商品輪郭の安定性を別々に確認してください。',
          },
        ],
      },
      fr: {
        task: 'Animation d’une photo produit',
        decision:
          'Choisissez Runway si votre photo produit doit servir de point de départ à une séquence préparée au storyboard, avec plusieurs prises à comparer. Préférez Kling AI pour régler d’abord un mouvement de caméra lent, puis ajouter une animation du produit.',
        trial:
          'Donnez aux deux outils la même photo d’un flacon sur fond uni et demandez un lent déplacement latéral de caméra, sans mouvement du flacon. Comparez la régularité du déplacement, la stabilité des contours et la lisibilité de l’étiquette. Si un défaut apparaît, simplifiez la consigne et comparez de nouvelles prises courtes.',
        pitfall:
          'Une prise convaincante seule peut présenter un raccord incohérent avec la suivante. Avant de changer d’outil, juxtaposez les plans prévus et vérifiez la position du produit, ses détails et le cadrage.',
        products: [
          {
            name: 'Runway',
            fit: 'Préparer des plans produit à partir d’un storyboard',
            why: 'Retenez Runway pour explorer plusieurs mouvements depuis une image de storyboard, puis comparer des prises courtes avant de prolonger la séquence. Cette démarche convient au montage de plusieurs plans, mais demande de surveiller les détails et les raccords.',
            switch:
              'Pour remplacer Runway, reprenez votre image de référence et la consigne de caméra dans Kling AI si vous souhaitez valider le cadrage avant d’animer le produit. Pika convient plutôt à un effet ludique sur cette image. Vérifiez les contours dans Kling AI et les déformations dans Pika avant de remonter vos plans.',
          },
          {
            name: 'Kling AI',
            fit: 'Régler progressivement le mouvement autour du produit',
            why: 'Choisissez Kling AI pour partir d’une photo produit et demander un seul mouvement lent de caméra. Ajoutez ensuite le mouvement du sujet si le cadrage convient. Cette progression facilite les vérifications, sans dispenser d’examiner les étiquettes et les bords.',
            switch:
              'Si vous quittez Kling AI, transférez votre photo et votre intention de mouvement vers Runway pour comparer des prises destinées à une séquence. Essayez Pika si vous cherchez plutôt un effet visuel ludique. Contrôlez les raccords entre plans dans Runway et prévisualisez chaque effet séparément dans Pika pour repérer les déformations.',
          },
          {
            name: 'Pika',
            fit: 'Explorer un effet visuel sur une photo produit',
            why: 'Préférez Pika pour essayer un effet ludique sur votre photo plutôt que construire d’abord un mouvement de caméra. Utilisez une référence claire et un fond simple, puis prévisualisez brièvement. Le compromis est de devoir distinguer l’effet recherché des déformations indésirables.',
            switch:
              'Pour remplacer Pika, repartez de la photo sans effet dans Kling AI si votre priorité devient un déplacement lent de caméra. Runway convient davantage à la préparation de plusieurs plans depuis un storyboard. Vérifiez les étiquettes pendant le mouvement dans Kling AI et la continuité entre les prises dans Runway.',
          },
        ],
      },
      de: {
        task: 'Produktbilder gezielt animieren',
        decision:
          'Wähle Runway, wenn dein Produktbild als Ausgangspunkt für eine geplante Einstellung dient und du mehrere kurze Bewegungsvarianten vor dem Verlängern vergleichen möchtest. Kling AI passt besser, wenn du zuerst eine langsame Kamerafahrt abstimmen und die Bewegung des Produkts erst danach ergänzen willst.',
        trial:
          'Verwende in Runway und Kling AI dasselbe Foto einer Flasche vor schlichtem Hintergrund. Fordere jeweils eine langsame Kamerafahrt nach rechts bei unbewegtem Produkt an. Vergleiche Bewegungsrichtung, gleichmäßigen Bildausschnitt und unveränderte Flaschenkonturen. Prüfe Etikett und Verschluss bildweise. Vereinfache bei Abweichungen zunächst die Bewegungsbeschreibung und wiederhole den Versuch mit derselben Vorlage.',
        pitfall:
          'Eine ruhige Kamerafahrt allein belegt noch keine stabile Produktdarstellung. Sobald eine Drehung hinzukommt, können Etiketten und Kanten abweichen. Prüfe deshalb vor dem Wechsel auch diese Bewegung bildweise mit demselben Referenzfoto.',
        products: [
          {
            name: 'Runway',
            fit: 'Produktaufnahme als geplante Einstellung',
            why: 'Nimm Runway, wenn du aus einem Produktbild eine Einstellung für eine längere Bildfolge entwickeln möchtest. Beschreibe Kamera und Motivbewegung, vergleiche kurze Varianten und verlängere erst die passende. Dafür musst du Details und Anschlüsse zwischen den Einstellungen gesondert kontrollieren.',
            switch:
              'Wenn du Runway ersetzt, nimm das ursprüngliche Flaschenfoto und die Beschreibung der gewünschten Kamerafahrt als Vergleichsgrundlage mit. Kling AI passt zum schrittweisen Abstimmen von Kamera und anschließender Produktbewegung. Pika eignet sich für eine bewusst effektbetonte Variante. Prüfe vor dem Umstieg, ob Etikett, Konturen und Übergänge weiterhin zum geplanten Schnitt passen.',
          },
          {
            name: 'Kling AI',
            fit: 'Kamerafahrt vor Produktbewegung abstimmen',
            why: 'Greife zu Kling AI, wenn du die Bewegung einer Produktaufnahme in getrennten Schritten abstimmen möchtest. Beginne mit dem Foto und einer langsamen Kamerafahrt, ergänze Motivbewegung erst bei passendem Bildausschnitt. Das erleichtert die Zuordnung von Fehlern, erfordert aber weitere Prüfschritte bei Drehungen.',
            switch:
              'Beim Wechsel von Kling AI solltest du beispielsweise die bereits abgestimmte Kamerafahrt mit demselben Produktfoto erneut ausprobieren. Runway passt, wenn daraus mehrere zusammenhängende Einstellungen entstehen sollen. Pika kommt infrage, wenn stattdessen ein spielerischer Effekt gewünscht ist. Kontrolliere jeweils neu, ob Bildausschnitt und Produktform erhalten bleiben, statt die bisherige Bewegungswirkung vorauszusetzen.',
          },
          {
            name: 'Pika',
            fit: 'Spielerische Effekte für Produktmotive',
            why: 'Wähle Pika, wenn ein spielerischer Effekt wichtiger ist als das schrittweise Abstimmen einer Kamerafahrt. Nutze ein klares Produktfoto mit einfachem Hintergrund und prüfe zunächst nur einen Effekt. Die Vorschau hilft beim Beurteilen von Verformungen, ersetzt aber keine Kontrolle der Produktdetails.',
            switch:
              'Wenn du Pika ablöst, verwende beispielsweise das ursprüngliche Produktfoto ohne den bisherigen Effekt für einen neuen Vergleich. Runway passt zur Planung einer Einstellung mit beschriebener Kamera- und Motivbewegung. Kling AI eignet sich zum getrennten Abstimmen dieser Bewegungen. Prüfe, welche Wirkung du tatsächlich brauchst und ob Etikett sowie Silhouette dabei unverändert bleiben.',
          },
        ],
      },
      ru: {
        task: 'Анимация товарного фото',
        decision:
          'Выбирайте Runway, если фото товара служит опорой для раскадровки и нужно сравнить движение объекта и камеры перед продолжением сцены. Kling AI подойдет, если сначала хотите отладить один медленный проход камеры вокруг товара, а движение самого предмета добавить позже.',
        trial:
          'Загрузите в Runway и Kling AI одно фото флакона на простом фоне и задайте одинаковое движение, медленный наезд камеры при неподвижном товаре. Сравните короткие результаты, проверяя плавность приближения, положение крышки, форму контура и читаемость этикетки. При искажениях уберите дополнительные указания о движении и повторите пробу, прежде чем усложнять сцену.',
        pitfall:
          'Красивое движение камеры может скрывать изменение формы упаковки, особенно при повороте. Перед переходом в другой инструмент просмотрите результат покадрово и сравните этикетку, крышку и края с исходным фото.',
        products: [
          {
            name: 'Runway',
            fit: 'Кадр товара для связной видеосцены',
            why: 'Выбирайте Runway вместо остальных, когда нужно превратить опорный кадр в заготовку сцены и сопоставить варианты движения камеры и предмета. Сначала сравните короткие дубли, затем продолжайте выбранный вариант, отдельно проверяя мелкие детали и непрерывность между планами.',
            switch:
              'Если уходите с Runway, перенесите исходное фото флакона и описание выбранного движения, а не рассчитывайте сохранить прежний результат. В Kling AI начните с медленного движения камеры и проверьте этикетку покадрово. Pika рассмотрите для отдельного ролика с эффектом, проверив, не меняет ли он форму упаковки и подходит ли для монтажа.',
          },
          {
            name: 'Kling AI',
            fit: 'Постепенная настройка движения вокруг товара',
            why: 'Предпочтите Kling AI, если важнее поэтапно поставить движение по фото товара, чем сразу собирать сцену или применять эффект. Сначала добейтесь нужного кадрирования одним медленным движением камеры, затем добавляйте движение предмета, проверяя надписи и края при повороте.',
            switch:
              'При замене Kling AI сохраните фото товара и отдельно запишите движение камеры, которое хотите повторить. Runway подойдет для сравнения коротких дублей с опорой на кадр раскадровки, но потребует проверки стыков между планами. Pika используйте для выразительного эффекта на том же фото, заранее сравнив сохранность контура и надписей.',
          },
          {
            name: 'Pika',
            fit: 'Выразительный эффект для товарного ролика',
            why: 'Выбирайте Pika, когда задача состоит в коротком эффектном превращении фото или клипа, а не в последовательной постановке движения камеры. Пробуйте по одному эффекту на простом фоне, оценивая искажения до монтажа, иначе будет сложнее понять источник изменений.',
            switch:
              'Если заменяете Pika ради более направленного движения камеры, возьмите исходное фото без примененного эффекта. В Runway сравните короткие варианты движения для будущей сцены и проверьте согласованность планов. В Kling AI начните с медленного прохода камеры без движения товара, затем изучите края и этикетку перед добавлением новых действий.',
          },
        ],
      },
      es: {
        task: 'Animación de imágenes de producto',
        decision:
          'Elige Runway si la imagen del producto forma parte de un guion visual y necesitas comparar tomas antes de alargar la secuencia. Escoge Kling AI si prefieres ajustar primero un movimiento lento de cámara y después añadir movimiento al producto.',
        trial:
          'Carga en Runway y Kling AI la misma foto de un frasco con etiqueta sobre fondo liso. Pide un acercamiento lento sin mover el frasco. Compara si la cámara avanza como pediste, si el contorno permanece estable y si cambia el texto. Si aparecen deformaciones, simplifica el movimiento y repite.',
        pitfall:
          'Una toma convincente por separado puede perder continuidad al unirla con otra. Antes de cambiar de herramienta, compara los fotogramas de enlace y comprueba que encuadre, detalles y posición del producto sean compatibles.',
        products: [
          {
            name: 'Runway',
            fit: 'Tomas de producto guiadas por storyboard',
            why: 'Prioriza Runway cuando debas convertir un fotograma del storyboard en una toma y decidir cómo continuarla. Describe por separado el movimiento del sujeto y de cámara, compara versiones cortas y revisa la continuidad antes de extender la secuencia.',
            switch:
              'Si dejas Runway, lleva a Kling AI la imagen original y la descripción del movimiento para comprobar primero el encuadre con una cámara lenta. Pika encaja si buscas aplicar un efecto lúdico a esa imagen. Revisa etiquetas, bordes y continuidad antes de sustituir las tomas del montaje.',
          },
          {
            name: 'Kling AI',
            fit: 'Movimiento de cámara antes de animar el producto',
            why: 'Escoge Kling AI si quieres separar las decisiones de cámara y sujeto al animar una foto comercial. Solicita primero un único movimiento lento y añade acción después de revisar el encuadre. Si introduces rotación, comprueba etiquetas y bordes fotograma a fotograma.',
            switch:
              'Al reemplazar Kling AI, prueba en Runway la misma foto como ancla de un fotograma del storyboard y compara tomas cortas antes de extenderlas. Recurre a Pika para explorar un efecto concreto. Comprueba que el nuevo movimiento conserve el contorno y que la etiqueta no cambie durante la toma.',
          },
          {
            name: 'Pika',
            fit: 'Efectos lúdicos sobre fotos de producto',
            why: 'Elige Pika cuando el objetivo sea probar un efecto visual sobre el producto, en vez de desarrollar una secuencia desde un storyboard o ajustar primero la cámara. Usa una referencia clara y previsualiza cada efecto por separado para detectar deformaciones antes del montaje.',
            switch:
              'Si sustituyes Pika, traslada la foto de referencia a Runway cuando necesites construir una toma vinculada al storyboard. Elige Kling AI para ensayar primero un movimiento lento de cámara sin animar el sujeto. Compara ambos con la referencia y verifica bordes y etiquetas, sin dar por hecho que reproducirán el efecto.',
          },
        ],
      },
      pt: {
        task: 'Animação de imagem de produto',
        decision:
          'Escolha Runway quando a imagem do produto servir de base para planejar movimentos de câmera e montar uma sequência. Prefira Kling AI quando quiser começar por um único movimento lento e conferir o enquadramento antes de acrescentar movimento ao próprio produto.',
        trial:
          'Use nos dois a mesma foto de uma embalagem sobre fundo liso e peça uma aproximação lenta, com o produto parado. Compare o caminho da câmera, a estabilidade do contorno e a legibilidade do rótulo. Se houver deformação, simplifique o pedido e gere outra tomada curta antes de ampliar a sequência.',
        pitfall:
          'Uma tomada convincente sozinha pode não combinar com a seguinte. Antes de trocar de ferramenta, coloque os trechos lado a lado e confira posição, escala e detalhes da embalagem no ponto de corte.',
        products: [
          {
            name: 'Runway',
            fit: 'Planejamento de tomadas a partir da foto',
            why: 'Prefira Runway para transformar a foto em referência de uma sequência planejada. Descreva separadamente o movimento do produto e o da câmera, compare tomadas curtas e só depois estenda a cena. A continuidade entre cortes exige atenção.',
            switch:
              'Ao sair do Runway, leve a imagem de referência e a descrição da tomada, sem presumir que o movimento será reproduzido igual. Kling AI faz sentido para testar uma aproximação lenta antes de mover o produto. Pika cabe quando o objetivo passa a ser um efeito visual. Confira rótulo, bordas e continuidade nos novos trechos.',
          },
          {
            name: 'Kling AI',
            fit: 'Movimento de câmera com produto estável',
            why: 'Escolha Kling AI para trabalhar por etapas numa apresentação do produto. Acerte primeiro um movimento lento de câmera usando a foto, depois acrescente movimento ao objeto. Essa ordem ajuda a separar os ajustes, mas rotações pedem inspeção cuidadosa de rótulos e bordas.',
            switch:
              'Se substituir Kling AI, transfira a foto e o pedido de câmera já avaliado, como uma aproximação com a embalagem parada. Runway se encaixa no planejamento de várias tomadas. Pika atende à exploração de efeitos sobre essa imagem. Antes de mudar, compare a estabilidade do enquadramento e veja se o rótulo continua reconhecível.',
          },
          {
            name: 'Pika',
            fit: 'Exploração de efeitos na imagem',
            why: 'Prefira Pika quando a intenção for experimentar um efeito divertido na foto, em vez de priorizar uma tomada de apresentação. Use uma referência clara e teste um efeito por vez. O fundo simples facilita perceber distorções antes de juntar os clipes.',
            switch:
              'Ao trocar Pika por uma abordagem centrada na câmera, leve a foto original e descreva o movimento desejado sem depender do efeito aplicado. Runway cabe para planejar tomadas que serão montadas em sequência. Kling AI serve para ajustar primeiro um movimento lento. Verifique se a nova versão preserva o contorno e os detalhes do produto.',
          },
        ],
      },
    },
  },
  {
    slugs: ['zapier', 'n8n', 'workato'],
    copy: {
      en: {
        task: 'Form response routing',
        decision:
          'Choose Zapier AI when form responses need classification, draft replies, tracker updates and review before sending. Choose n8n when your team needs to inspect individual steps, especially an order lookup and approval path where a failed action needs closer investigation.',
        trial:
          'Give Zapier AI and n8n the same sample refund form with an order reference and a missing email address. Submit it again unchanged, then make the order lookup fail. Check the assigned team, duplicate tracker entries, approval status and whether any reply goes out despite missing information or the failed lookup.',
        pitfall:
          'A repeated submission can look like a new request even when its contents match. Before switching, check which identifier survives the handoff and whether retrying a failed step repeats earlier updates.',
        products: [
          {
            name: 'Zapier AI',
            fit: 'Reviewed replies from incoming forms',
            why: 'Pick Zapier AI to turn incoming forms into classified requests, draft replies and tracker updates, with review before messages leave. This suits a daily intake workflow, while duplicate handling and failure recovery still need explicit testing.',
            switch:
              'When replacing Zapier AI, move one form classification and reply review flow first. Try n8n if inspecting the lookup and approval steps is the priority. Consider Workato for a process spanning business systems with centralized policies. Check that duplicate submissions and failed updates do not bypass the existing review.',
          },
          {
            name: 'n8n',
            fit: 'Inspectable refund request handling',
            why: 'Choose n8n when a form starts a refund request that needs order lookup, Slack approval and follow-up actions. Inspect each step to understand its handling, rather than centering the workflow on AI classification or centralized business governance.',
            switch:
              'If leaving n8n, carry over a refund example and its expected approval outcome. Zapier AI fits a shift toward form classification, reply drafting and tracker updates. Workato fits broader application coordination with centralized monitoring. Verify that the replacement preserves lookup context and does not repeat follow-up actions after a failed step.',
          },
          {
            name: 'Workato',
            fit: 'Governed intake across business systems',
            why: 'Pick Workato when form intake belongs to a business process spanning applications or databases and needs centralized policies, approvals and monitoring. Its distinguishing fit is coordinating that broader process, rather than focusing on reply drafting or inspecting a refund sequence.',
            switch:
              'When replacing Workato, isolate one intake path and record its approval requirements before moving it. Zapier AI suits classification and reviewed draft replies, while n8n suits an inspectable lookup and approval sequence. Check how required policies and monitoring will be maintained, particularly when a duplicate arrives or an update fails.',
          },
        ],
      },
      zh: {
        task: '表单请求团队分流',
        decision:
          '表单提交后主要要分类、起草回复并更新跟进表，选 Zapier AI，把发送前的人工审核接进日常工作。若团队更在意退款请求经过哪些处理环节，需要逐步检查订单查询、审批和后续动作，选 n8n。',
        trial:
          '在 Zapier AI 和 n8n 中使用同一条示例输入“订单甲申请退款，联系邮箱为空”，连续提交两次，再让订单查询步骤失败。逐项核对请求归属、跟进记录是否重复、缺失邮箱是否影响流转，以及失败后是否仍触发审批或发送动作，记录人工介入的位置。',
        pitfall:
          '重复提交不一定只是多出一条记录，也可能重复触发审批或回复。切换前用同一请求复测，检查团队能否识别重复项，并确认失败后的处理边界。',
        products: [
          {
            name: 'Zapier AI',
            fit: '表单分类、回复草稿与跟进表衔接',
            why: '当重点是把新表单送进日常应用，完成请求分类、回复草稿和跟进表更新时，优先选它。把人工审核放在消息发出之前，适合围绕现有工作安排流程，但仍需用不完整输入验证分流结果。',
            switch:
              '替换 Zapier AI 时，先搬一条“退款表单到回复审核”的流程。需要查看订单查询和审批各步如何处理，可试 n8n；若流程跨多个业务系统且要集中管理政策与监控，可看 Workato。迁移前核对分类结果、审核位置和重复记录处理是否一致。',
          },
          {
            name: 'n8n',
            fit: '逐步检查退款请求的处理链路',
            why: '若团队常要追查请求在哪一步改变去向，可选它连接订单查询、团队审批和后续动作，并逐步查看处理过程。相比围绕表单快速串接日常工作，这种方式更侧重流程检查，也需要明确每一步的预期结果。',
            switch:
              '替换 n8n 时，先保留一份退款请求各步的输入与输出作为核对样本。主要改做分类、草稿和跟进表更新，可转向 Zapier AI；需要跨应用集中治理，可评估 Workato。重点复测查询失败后审批是否继续，以及原有检查点能否在新流程中核对。',
          },
          {
            name: 'Workato',
            fit: '跨业务系统的表单处理与集中治理',
            why: '当表单只是跨应用或数据库业务流程的入口，而团队还要统一政策、审批与监控时，选它来组织系统间的处理。取舍在于工作重点转向整体治理，需要先厘清各系统职责，而不只是安排分类和回复。',
            switch:
              '替换 Workato 时，先挑一条跨应用审批流程，列出它涉及的政策和监控要求。若缩减为日常表单分类与回复审核，可看 Zapier AI；若重点转为逐步查看查询和后续动作，可试 n8n。切换前确认原有审批要求及失败记录仍有人负责核对。',
          },
        ],
      },
      'zh-tw': {
        task: '表單回覆團隊分流',
        decision:
          '若表單進來後要先分類、草擬回覆，再更新追蹤表，選 Zapier AI，並在寄出前安排人工審核。若團隊更在意每個步驟如何處理資料，像是查訂單後送 Slack 核准，再執行後續動作，選 n8n。',
        trial:
          '在 Zapier AI 與 n8n 都使用同一筆範例輸入，內容為訂單 A123 的退款申請，並附上申請人信箱。連續提交相同內容，再用查無訂單的版本測試失敗情況。逐步核對分類、核准對象、追蹤紀錄與待寄回覆，確認重複提交是否造成重複處理，以及失敗後是否仍進入後續步驟。',
        pitfall:
          '重複提交不一定是錯誤，也可能是申請人補充資料。切換前先約定辨識依據，再用相同訂單、不同申請內容測試，確認不會把有效更新當成重複件。',
        products: [
          {
            name: 'Zapier AI',
            fit: '表單分類、回覆草稿與人工審核',
            why: '表單需求以文字分類與回覆為主時，選它把 AI 步驟接到日常使用的應用程式，串起草稿與追蹤表更新。相較之下，若重點是逐步檢查退款處理或集中治理跨系統流程，應先評估另兩款是否更貼合。',
            switch:
              '替換 Zapier AI 時，先搬一條退款表單流程，保留分類規則、回覆草稿與審核要求。n8n 適合改成可逐步檢查的訂單查詢與 Slack 核准流程，Workato 則適合納入跨系統政策與監控。兩者都要重測重複送件與查詢失敗，確認沒有漏掉寄出前的審核。',
          },
          {
            name: 'n8n',
            fit: '可逐步檢查的退款分流與核准',
            why: '需要追查退款申請在哪個環節停住時，選它串接訂單查詢、Slack 核准與後續動作，逐步檢視處理情況。取捨是你得明確定義各步驟的交接，不能只看最後是否收到通知，也不能把逐步可見當成已有集中治理。',
            switch:
              '替換 n8n 時，以訂單查詢失敗的退款申請為樣本，搬移核准條件與後續動作的觸發規則。Zapier AI 適合把重心轉向表單分類、草稿和追蹤表，Workato 適合整合多個業務系統並集中管理。切換前核對失敗後的流程走向，以及同一申請是否產生多次核准要求。',
          },
          {
            name: 'Workato',
            fit: '跨系統表單流程與集中治理',
            why: '表單只是入口，後面還牽涉多個業務應用程式或資料庫時，選它協調流程，並集中處理政策、核准與監控。若需求只是分類後寫入追蹤表，先比較這些治理環節是否必要，避免讓單純分流背上不需要的流程要求。',
            switch:
              '替換 Workato 時，先挑一條跨系統申請流程，列出原有政策、核准關卡與監控需求。Zapier AI 適合承接分類、回覆草稿及追蹤表更新，n8n 適合重建可逐步檢查的查詢與核准鏈。搬移前逐項確認治理要求如何落實，再測重複提交及中途失敗，不能只驗證成功案例。',
          },
        ],
      },
      ko: {
        task: '팀 요청 접수 자동화',
        decision:
          '폼 응답을 분류하고 답변 초안을 만든 뒤 담당자 검토와 추적 기록으로 연결하려면 Zapier AI를 고르세요. 환불 요청처럼 주문 조회와 Slack 승인을 거치며 각 단계의 처리 내용을 살펴보는 일이 중요하다면 n8n을 선택하세요. 여러 업무 시스템의 정책까지 함께 관리해야 한다면 Workato도 비교할 만합니다.',
        trial:
          '두 도구에 주문 번호와 이메일이 담긴 같은 환불 요청을 넣고, 동일한 응답을 다시 제출하세요. Zapier AI에서는 분류 결과와 답변 초안, 검토 전 발송 여부, 추적 기록의 중복을 확인하세요. n8n에서는 주문 조회와 Slack 승인 흐름을 살펴보세요. 이어 조회 단계를 실패하게 만들어 후속 작업의 진행 여부와 담당자가 실패 지점을 확인할 수 있는지 비교하세요.',
        pitfall:
          '검토나 승인이 있어도 중복 요청의 별도 처리를 막는지는 알 수 없습니다. 전환 전에 같은 제출을 다시 보내 승인 대기 항목과 추적 기록이 각각 어떻게 남는지 직접 확인하세요.',
        products: [
          {
            name: 'Zapier AI',
            fit: '폼 분류와 답변 검토 연결',
            why: '접수 폼에서 요청을 분류하고 답변 초안을 만든 다음, 담당자 검토를 거쳐 추적 도구를 갱신하는 흐름에 적합합니다. 단계별 주문 처리나 중앙 정책 관리보다 일상 앱 사이의 접수 업무 연결이 우선일 때 선택하되, 불완전한 입력의 분류 결과를 확인하세요.',
            switch:
              'Zapier AI를 교체한다면 현재 쓰는 환불 폼의 필드와 검토 조건을 먼저 옮겨 보세요. n8n은 주문 조회와 Slack 승인을 단계별로 살펴보려는 경우에, Workato는 여러 시스템의 승인과 정책을 함께 관리하려는 경우에 비교하세요. 기존 답변 초안과 추적 기록이 새 흐름에서도 필요한 시점에 생성되는지, 중복 제출이 별도 요청으로 처리되는지 확인하세요.',
          },
          {
            name: 'n8n',
            fit: '주문 조회와 승인 단계 점검',
            why: '환불 폼을 주문 조회, Slack 승인, 후속 작업으로 연결하면서 요청이 각 단계를 어떻게 통과하는지 살펴보고 싶을 때 고르세요. 답변 초안 중심의 접수나 중앙 정책 관리보다 처리 과정의 확인이 우선인 팀에 맞으며, 단계별 실패 이후의 동작은 직접 검증해야 합니다.',
            switch:
              'n8n을 대신할 도구를 찾는다면 주문 조회가 실패한 환불 요청 하나를 옮겨 처리 경로를 비교하세요. Zapier AI는 폼 분류와 답변 초안, 발송 전 검토가 중심인 흐름에 어울립니다. Workato는 여러 업무 시스템을 중앙 정책과 승인 아래 묶을 때 검토하세요. 기존 단계에서 확인하던 입력과 처리 결과를 새 환경에서도 충분히 파악할 수 있는지 확인하세요.',
          },
          {
            name: 'Workato',
            fit: '여러 시스템의 접수 정책 관리',
            why: '폼 응답이 여러 업무 앱이나 데이터베이스를 거치고 승인과 모니터링을 중앙에서 관리해야 할 때 선택하세요. 개별 답변 작성이나 주문 처리 단계 점검보다 시스템 간 조율이 중요한 경우에 맞습니다. 단순한 접수 연결만 필요하다면 중앙 관리 범위가 실제 업무에 필요한지 먼저 따져보세요.',
            switch:
              'Workato에서 전환한다면 여러 시스템에 걸친 요청 하나의 승인 조건과 갱신 대상을 정리해 옮겨 보세요. Zapier AI는 분류와 답변 검토, 추적 기록 중심으로 범위를 좁힐 때 비교하고, n8n은 주문 조회부터 승인까지 각 단계를 살펴볼 때 비교하세요. 기존 중앙 정책과 모니터링에서 맡던 역할이 어디로 옮겨지는지, 실패한 단계 이후 기록이 일치하는지 확인하세요.',
          },
        ],
      },
      ja: {
        task: 'フォーム回答のチーム振り分け',
        decision:
          'フォーム回答を分類し、返信案の作成から管理表の更新までつなぎ、送信前に人が確認する流れならZapier AIを選びます。注文情報の照会やSlackでの承認を組み込み、処理を段階ごとに追って振り分けを確かめたいならn8nが候補です。',
        trial:
          '両方に同じ返金依頼を入力し、同じ内容を再送した場合と、途中の注文照会が失敗した場合を試します。担当先、管理表の登録件数、承認待ちの状態、返信の送信有無を照合してください。失敗した処理を再開したとき、登録や通知が重複しないかも確認します。',
        pitfall:
          '同じ回答の再送でも、受付時刻を識別に使うと別件になる可能性があります。移行前に回答を識別する項目と重複判定の条件を確認し、失敗後の再実行でも同じ依頼として扱えるか試してください。',
        products: [
          {
            name: 'Zapier AI',
            fit: '回答の分類と返信前の確認',
            why: 'フォームから届いた相談をAIで分類し、返信案と管理表の更新につなげたい場合に選びます。処理内部の追跡や全社共通の統制より、日常業務のアプリをつなぐ流れが中心です。誤分類を見逃さないよう、不足項目のある回答と送信前の確認を試してください。',
            switch:
              'Zapier AIから移すなら、分類結果、返信案、管理表への登録項目を整理して持ち出します。注文照会やSlack承認を段階ごとに確認したい場合はn8n、部門をまたぐ共通ポリシーや監視を重視する場合はWorkatoが候補です。移行先でも重複回答と承認前の送信防止を確かめてください。',
          },
          {
            name: 'n8n',
            fit: '照会と承認を段階別に確認',
            why: '返金フォームから注文を照会し、Slackで承認を得て後続処理へ進める流れに向きます。分類や返信案づくりを中心に据えるより、各段階で依頼がどう扱われたかを確認したいときの候補です。失敗箇所からの再開条件は、実際の接続先を使って検証してください。',
            switch:
              'n8nを置き換えるときは、注文照会の結果と承認状態を後続処理へ渡す条件を移行例にします。分類から返信案と管理表更新につなぐならZapier AI、複数システムを共通の承認や監視で管理するならWorkatoを検討できます。照会失敗後に承認が進まないか、再実行で通知が増えないかを確認してください。',
          },
          {
            name: 'Workato',
            fit: '部門横断の受付処理と統制',
            why: 'フォーム受付が複数の業務アプリやデータベースにまたがり、共通のポリシー、承認、監視を必要とする場合に選びます。個別の返信作成や処理段階の確認だけでなく、全体の運用をそろえる用途です。その分、接続先ごとの責任範囲と承認条件を先に整理してください。',
            switch:
              'Workatoから移すなら、受付から担当部署への引き渡しを一例に、適用中のポリシーと承認条件を洗い出します。日常アプリでの分類や返信確認に絞るならZapier AI、注文照会とSlack承認を追いたいならn8nが候補です。現在の監視範囲や承認条件を移行先でも保てるか、失敗した依頼で確認してください。',
          },
        ],
      },
      fr: {
        task: 'Acheminer les réponses de formulaire',
        decision:
          'Choisissez Zapier AI pour orienter les réponses du formulaire, préparer un message et le faire relire avant envoi. Préférez n8n si votre équipe veut examiner chaque étape du traitement, notamment pour comprendre où une soumission répétée ou une action échouée perturbe le parcours.',
        trial:
          'Dans Zapier AI et n8n, soumettez le même formulaire fictif demandant un remboursement pour la commande ABC. Envoyez ensuite une copie identique, puis provoquez l’échec d’une action sur un environnement de test. Vérifiez le nombre de demandes transmises, le passage en validation et les actions déjà exécutées avant toute nouvelle tentative.',
        pitfall:
          'Reprendre un traitement après un échec peut répéter une action déjà effectuée. Avant de changer d’outil, vérifiez sur une soumission témoin si la reprise crée une seconde demande ou renvoie un message.',
        products: [
          {
            name: 'Zapier AI',
            fit: 'Tri des formulaires avec relecture',
            why: 'Privilégiez Zapier AI pour classer les demandes entrantes, préparer les réponses et mettre à jour un tableau de suivi. Ce parcours convient quand la relecture avant envoi prime sur l’examen détaillé des étapes dans n8n ou la gouvernance centralisée de Workato.',
            switch:
              'Pour quitter Zapier AI, reprenez un formulaire avec sa règle de classement et son étape de relecture. Dans n8n, examinez le passage entre réception, approbation et suivi. Workato convient davantage à un processus traversant plusieurs applications sous des règles communes. Vérifiez dans les deux cas le traitement des doublons et la conservation de la validation avant envoi.',
          },
          {
            name: 'n8n',
            fit: 'Suivi détaillé des étapes de traitement',
            why: 'Retenez n8n pour suivre une demande depuis la recherche de commande jusqu’à l’approbation Slack et aux actions suivantes. Son intérêt ici est l’examen de chaque étape, plutôt que le classement avec rédaction de Zapier AI ou les politiques centralisées de Workato.',
            switch:
              'Si vous remplacez n8n, prenez comme référence une demande avec recherche de commande et approbation Slack. Zapier AI convient à un parcours recentré sur le classement, le brouillon et la relecture. Workato répond plutôt à une orchestration entre systèmes avec gouvernance commune. Vérifiez que le transfert préserve les approbations et permet de comprendre une action échouée.',
          },
          {
            name: 'Workato',
            fit: 'Coordination entre applications sous gouvernance commune',
            why: 'Choisissez Workato lorsque les réponses alimentent un processus réparti entre applications ou bases de données et nécessitent des politiques, approbations et suivis centralisés. Ce besoin le distingue du parcours de tri de Zapier AI et de l’inspection des étapes de n8n.',
            switch:
              'Avant de remplacer Workato, isolez un parcours reliant formulaire, approbation et mise à jour métier. Zapier AI peut convenir au volet classement et réponse relue, tandis que n8n sert un traitement dont chaque étape doit être examinée. Vérifiez séparément où seront gérées les politiques communes et comment seront repérés les doublons ou les échecs.',
          },
        ],
      },
      de: {
        task: 'Formularanfragen im Team bearbeiten',
        decision:
          'Wähle Zapier AI, wenn Formularantworten als Anfragen eingeordnet, Antwortentwürfe erstellt und nach Prüfung weitergegeben werden sollen. Nimm n8n, wenn dein Team den Ablauf einer Anfrage über Bestellabfrage, Slack-Freigabe und Folgeaktionen aufbauen und jeden Schritt einzeln nachvollziehen möchte.',
        trial:
          'Verwende in Zapier AI und n8n dieselbe Formularantwort mit Bestellnummer und Rückerstattungswunsch. Sende sie erneut und lasse anschließend die Bestellabfrage fehlschlagen. Prüfe, ob doppelte Aufgaben oder Nachrichten entstehen, wo der Fehler sichtbar wird und ob eine Freigabe weiterhin vor der Antwort liegt. Vergleiche auch den Aufwand zur Korrektur.',
        pitfall:
          'Eine erneut gestartete Anfrage kann bereits erledigte Aktionen wiederholen. Prüfe vor dem Wechsel mit einer doppelten Einsendung und einem absichtlich unterbrochenen Ablauf, welche Aufgaben, Freigaben oder Nachrichten danach mehrfach vorhanden sind.',
        products: [
          {
            name: 'Zapier AI',
            fit: 'Formularanfragen einordnen und Antworten prüfen',
            why: 'Wähle Zapier AI, wenn du neue Formularantworten klassifizieren, Antwortentwürfe vorbereiten und einen Tracker aktualisieren möchtest. Die Prüfung vor dem Versand passt zu betreuten Teamabläufen. Für die Entscheidung solltest du diesen Ablauf gegen n8ns schrittweise Prüfung und Workatos zentrale Richtlinien abwägen.',
            switch:
              'Übertrage beim Ersatz von Zapier AI zunächst eine Formularanfrage samt Klassifizierung, Antwortentwurf und Tracker-Aktualisierung. n8n passt, wenn du Bestellabfrage und Slack-Freigabe schrittweise prüfen möchtest. Workato kommt für anwendungsübergreifende Abläufe mit zentralen Richtlinien infrage. Kontrolliere bei beiden, ob unvollständige Angaben und doppelte Einsendungen vor unerwünschten Folgeaktionen auffallen.',
          },
          {
            name: 'n8n',
            fit: 'Rückerstattungsanfragen Schritt für Schritt verfolgen',
            why: 'Nimm n8n, wenn eine Formularanfrage erst eine Bestellabfrage, dann eine Slack-Freigabe und anschließend Folgeaktionen auslösen soll. Du kannst die einzelnen Schritte untersuchen. Gegenüber Zapier AIs beschriebenem Anfrageablauf steht damit die Prüfung des Prozesswegs im Vordergrund, nicht die Vorbereitung von Antwortentwürfen.',
            switch:
              'Wenn du n8n ersetzt, übernimm einen Rückerstattungsfall einschließlich Bestellabfrage und Freigabe als Vergleichsfall. Zapier AI passt zur Einordnung eingehender Formulare mit geprüften Antwortentwürfen. Workato passt zu Prozessen über mehrere Geschäftssysteme mit zentraler Steuerung. Prüfe ausdrücklich, ob du fehlgeschlagene Schritte ebenso nachvollziehen kannst und ein erneuter Start bereits erledigte Aktionen wiederholt.',
          },
          {
            name: 'Workato',
            fit: 'Formularprozesse über Geschäftssysteme hinweg steuern',
            why: 'Wähle Workato, wenn eine Formularantwort einen Geschäftsprozess über mehrere Anwendungen oder Datenbanken anstößt und zentrale Richtlinien, Freigaben sowie Überwachung wichtig sind. Gegenüber Zapier AIs Anfragebearbeitung und n8ns schrittweiser Ablaufprüfung liegt der Schwerpunkt auf der gemeinsamen Steuerung beteiligter Systeme.',
            switch:
              'Beim Wechsel von Workato solltest du einen Formularprozess samt beteiligten Systemen, Freigaben und geltenden Richtlinien dokumentieren. Zapier AI eignet sich für Klassifizierung, Antwortentwurf und Tracker-Pflege. n8n passt zur nachvollziehbaren Abfolge aus Abfrage, Slack-Freigabe und Folgeaktionen. Prüfe vor der Übernahme, wie die benötigten Richtlinien und die Überwachung im Zielablauf abgedeckt werden.',
          },
        ],
      },
      ru: {
        task: 'Маршрутизация заявок команды',
        decision:
          'Выбирайте Zapier AI, если ответы формы нужно классифицировать, подготовить черновик ответа и обновить реестр с проверкой перед отправкой. Выбирайте n8n, если важнее проследить обработку заявки по отдельным шагам, включая поиск заказа, согласование в Slack и последующие действия.',
        trial:
          'В Zapier AI и n8n подайте одинаковую заявку на возврат с номером заказа и описанием причины, затем отправьте её повторно. Проверьте маршрут, количество записей в реестре и сообщений команде. После этого вызовите сбой одного шага и выясните, виден ли он, какие действия уже выполнены и что повторяется при перезапуске.',
        pitfall:
          'Повторная отправка формы и повторный запуск после сбоя могут выглядеть одинаково, но требовать разной обработки. До перехода проверьте, как сохраняется идентификатор заявки и какие действия выполняются повторно.',
        products: [
          {
            name: 'Zapier AI',
            fit: 'Классификация заявок и подготовка ответов',
            why: 'Выбирайте Zapier AI для цепочки от ответа формы до классификации, черновика сообщения и обновления реестра. Добавьте проверку перед отправкой. Это подходит для повседневной обработки обращений, но поведение при неполных данных и повторных заявках нужно проверить отдельно.',
            switch:
              'При замене Zapier AI перенесите пример формы, правила классификации и точку проверки черновика. В n8n проверьте обработку заявки по шагам, особенно после сбоя. Workato рассмотрите для процесса между несколькими приложениями с общими согласованиями и мониторингом. Перед переходом сравните, не появляются ли повторные записи и сообщения при повторной подаче формы.',
          },
          {
            name: 'n8n',
            fit: 'Разбор обработки заявки по шагам',
            why: 'Выбирайте n8n, когда заявка требует поиска заказа, согласования в Slack и последующих действий, а команде важно видеть каждый переход. Начните с одного возврата и изучите шаги обработки. Классификацию текста и подготовку ответа оцените отдельно, если они тоже нужны.',
            switch:
              'При замене n8n сохраните пример возврата и ожидаемый результат каждого шага, включая согласование в Slack. Zapier AI рассмотрите для классификации формы, черновика ответа и обновления реестра. Workato подходит для координации нескольких систем с централизованными правилами. Проверьте, сохраняется ли порядок действий и что происходит с уже выполненными шагами после сбоя.',
          },
          {
            name: 'Workato',
            fit: 'Согласованная обработка между бизнес-системами',
            why: 'Выбирайте Workato, если заявка из формы запускает процесс между приложениями или базами данных, которому нужны централизованные правила, согласования и мониторинг. Сначала определите участвующие системы. Для одной цепочки классификации и ответа оцените, действительно ли требуется такое общее управление.',
            switch:
              'При замене Workato возьмите один маршрут заявки и перенесите его правила согласования вместе с ожидаемыми результатами в связанных системах. Zapier AI рассмотрите для обработки формы и подготовки ответа, n8n для последовательности с просмотром отдельных шагов. Отдельно проверьте, как будут организованы общие правила, контроль сбоев и обработка повторной отправки.',
          },
        ],
      },
      es: {
        task: 'Derivación de formularios',
        decision:
          'Elige Zapier AI si necesitas clasificar respuestas de formularios, preparar contestaciones y actualizar un registro con revisión antes del envío. Prefiere n8n cuando el equipo deba inspeccionar cada paso, especialmente al enlazar consultas de pedidos, aprobaciones en Slack y acciones posteriores.',
        trial:
          'Prueba Zapier AI y n8n con el mismo formulario de reembolso, incluyendo correo, número de pedido y motivo. Envíalo de nuevo sin cambios y provoca un fallo en la consulta del pedido. Comprueba si se repiten registros o avisos, dónde queda detenida la solicitud y qué ocurre al volver a ejecutarla.',
        pitfall:
          'Repetir un paso fallido puede volver a ejecutar acciones anteriores. Antes de cambiar de herramienta, comprueba con un formulario duplicado si reaparecen avisos, aprobaciones o actualizaciones que ya se habían realizado.',
        products: [
          {
            name: 'Zapier AI',
            fit: 'Clasificación y respuesta con revisión',
            why: 'Escógelo para convertir formularios entrantes en solicitudes clasificadas, borradores y actualizaciones del registro de seguimiento. Frente a las otras opciones, prioriza ese recorrido cotidiano con revisión humana, aunque debes probar expresamente las entradas incompletas y duplicadas.',
            switch:
              'Si sustituyes Zapier AI, traslada primero un formulario con su clasificación, borrador y actualización del registro. n8n encaja cuando quieras examinar cada paso del recorrido. Workato sirve para coordinar procesos entre aplicaciones con políticas centralizadas. Comprueba que la revisión siga precediendo al envío y que un reintento no duplique las actualizaciones.',
          },
          {
            name: 'n8n',
            fit: 'Reembolsos con pasos inspeccionables',
            why: 'Prefiérelo si cada solicitud exige consultar un pedido, pedir aprobación en Slack y ejecutar acciones posteriores. Su encaje está en inspeccionar cómo avanza el caso, más que en priorizar borradores de respuesta o gobierno centralizado.',
            switch:
              'Al dejar n8n, usa como referencia un reembolso que falle durante la consulta del pedido. Zapier AI encaja si el destino principal es clasificar formularios y preparar respuestas revisadas. Workato encaja si intervienen varios sistemas bajo políticas comunes. Verifica qué datos del fallo quedan visibles y cómo continúa la aprobación.',
          },
          {
            name: 'Workato',
            fit: 'Coordinación entre sistemas con gobierno',
            why: 'Elígelo cuando el formulario inicie un proceso entre aplicaciones o bases de datos que requiera políticas, aprobaciones y supervisión centralizadas. El criterio decisivo es coordinar ese conjunto, en lugar de centrarte solo en respuestas o inspección de pasos.',
            switch:
              'Si reemplazas Workato, toma un proceso que conecte el formulario, una base de datos y una aprobación. Zapier AI resulta pertinente para clasificación, borradores y seguimiento cotidiano. n8n permite plantear un recorrido con pasos inspeccionables. Comprueba por separado cómo conservar las políticas, las aprobaciones y la visibilidad de los fallos.',
          },
        ],
      },
      pt: {
        task: 'Encaminhamento de respostas de formulários',
        decision:
          'Escolha Zapier AI quando o formulário precisar virar uma solicitação classificada, com resposta preparada e revisão antes do envio. Prefira n8n quando a prioridade for acompanhar cada etapa do encaminhamento, como consulta de pedido, aprovação no Slack e ação de retorno.',
        trial:
          'Nos dois, envie o mesmo formulário de exemplo pedindo reembolso do pedido 123, depois repita o envio. Confira quantas solicitações chegaram à equipe e se houve respostas repetidas. Provoque uma falha na consulta do pedido e verifique onde o fluxo parou, o que ficou registrado e se alguma mensagem saiu sem revisão.',
        pitfall:
          'Uma etapa pode concluir sua ação mesmo quando o fluxo indica falha depois. Antes de trocar, interrompa o processo após atualizar o controle e confira se a retomada repete essa atualização.',
        products: [
          {
            name: 'Zapier AI',
            fit: 'Triagem com resposta revisada',
            why: 'Prefira Zapier AI para transformar respostas de formulário em classificação, rascunho e atualização de um controle, incluindo revisão antes do envio. O foco fica no encaminhamento diário, em vez da inspeção de etapas do n8n ou da governança centralizada do Workato.',
            switch:
              'Ao sair do Zapier AI, leve um exemplo de classificação e a regra de revisão da resposta. No n8n, teste o encaminhamento examinando cada etapa e a aprovação no Slack. No Workato, avalie o processo entre sistemas com políticas centralizadas. Confira se envios duplicados geram ações repetidas e se uma falha permite envio sem revisão.',
          },
          {
            name: 'n8n',
            fit: 'Encaminhamento com inspeção por etapa',
            why: 'Escolha n8n para acompanhar como uma solicitação passa pela consulta de pedido, aprovação no Slack e ações seguintes. Essa inspeção combina com investigar falhas no percurso, enquanto Zapier AI destaca a triagem com rascunhos e Workato enfatiza políticas entre sistemas.',
            switch:
              'Se substituir n8n, use uma solicitação de reembolso com falha na consulta como caso de migração. No Zapier AI, confira classificação, atualização do controle e revisão antes da resposta. No Workato, verifique a coordenação entre aplicações e aprovações. Compare também o tratamento do reenvio para não perder a visibilidade que você usava por etapa.',
          },
          {
            name: 'Workato',
            fit: 'Processos entre sistemas com governança',
            why: 'Considere Workato quando a resposta do formulário iniciar um processo entre aplicações ou bancos de dados que precise de políticas, aprovações e monitoramento centralizados. A escolha prioriza governança do conjunto, em vez da triagem do Zapier AI ou da inspeção por etapa do n8n.',
            switch:
              'Ao trocar Workato, separe um processo de formulário que atravesse aplicações e registre suas regras de aprovação. Zapier AI cabe na classificação com rascunho e revisão, enquanto n8n atende à inspeção do caminho até a aprovação no Slack. Confira como manter as políticas necessárias e identificar ações já concluídas após uma falha.',
          },
        ],
      },
    },
  },
]
