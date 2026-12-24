import { langs, type Lang } from './types'
const strings = {
  hub: 'Alternatives & comparisons|替代品与对比|替代方案與比較|대안 및 비교|代替ツールと比較|Alternatives et comparatifs|Alternativen und Vergleiche|Альтернативы и сравнения|Alternativas y comparativas|Alternativas e comparações',
  intro:
    'Choose a task, compare two products or see what to check before switching to another tool.|按任务选工具，查看两款产品的差异和迁移到替代品前要核实的事项。|依工作需求挑選工具，比較兩款產品的差異，並檢查轉換工具前的注意事項。|작업에 따라 두 제품을 비교하고 다른 도구로 옮기기 전에 확인할 사항을 살펴보세요.|目的別に2つの製品を比較し、別のツールへ移行する際の注意点を確認できます。|Choisissez une tâche, comparez deux produits et vérifiez les points sensibles avant de changer d’outil.|Zwei Produkte für eine Aufgabe vergleichen und prüfen, worauf es beim Wechsel ankommt.|Выберите задачу, сравните два продукта и узнайте, что проверить перед переходом.|Elige una tarea, compara dos productos y revisa qué comprobar antes de cambiar de herramienta.|Escolha uma tarefa, compare dois produtos e veja o que verificar antes de trocar de ferramenta.',
  alt: 'Alternatives to @|@ 的替代品|@ 的替代方案|@ 대안|@ の代替ツール|Alternatives à @|Alternativen zu @|Альтернативы @|Alternativas a @|Alternativas ao @',
  versus:
    '@ vs #|@ 与 # 对比|@ 與 # 比較|@ vs # 비교|@ と # の比較|@ ou #|@ oder #|@ или #|@ frente a #|@ ou #',
  keep: 'When to keep @|什么情况下继续用 @|何時繼續使用 @|계속 사용하기 좋은 경우 · @|@ を使い続ける場合|Quand conserver @|Wann sich @ weiterhin lohnt|Когда стоит оставить @|Cuándo seguir con @|Quando continuar com @',
  try: 'Try the same task|做一次同题测试|用相同任務測試|같은 작업으로 테스트|同じ課題で試す|Essai sur la même tâche|Dieselbe Aufgabe testen|Проверка на одной задаче|Prueba con la misma tarea|Teste com a mesma tarefa',
  risk: 'Before switching|换工具前先确认|切換前先確認|전환 전 확인 사항|乗り換え前の確認|Avant de changer|Vor dem Wechsel|Перед переходом|Antes de cambiar|Antes de trocar',
  fit: 'Best fit|适合的任务|適合的任務|추천 작업|適した用途|Cas d’usage|Einsatzbereich|Сценарий|Uso recomendado|Uso indicado',
  rates: 'Pricing|价格模式|收費方式|요금제|料金体系|Tarification|Preismodell|Оплата|Precios|Preços',
  how: 'How to choose|怎么选|如何選擇|선택 기준|選び方|Comment choisir|Entscheidungshilfe|Как выбрать|Cómo elegir|Como escolher',
  other:
    'More ways to compare|更多选型建议|更多比較建議|다른 비교 보기|その他の比較|Autres comparatifs|Weitere Vergleiche|Другие сравнения|Más comparativas|Outras comparações',
  source:
    'Plans, limits and availability may change. Check the linked publisher pages before committing.|方案、额度和地区限制可能变化，决定前请核对下方官方说明。|方案、額度和地區限制可能變動，決定前請查看下方官方說明。|요금과 한도, 지원 지역은 달라질 수 있으니 아래 공식 안내를 확인하세요.|プランや上限、提供地域は変更されることがあります。以下の公式情報をご確認ください。|Offres, limites et régions peuvent changer. Consultez les pages officielles ci-dessous.|Tarife, Limits und Verfügbarkeit können sich ändern. Prüfen Sie die offiziellen Angaben unten.|Тарифы, лимиты и доступность могут измениться. Проверьте данные на сайтах разработчиков.|Los planes, límites y regiones pueden cambiar. Consulta las fuentes oficiales antes de decidir.|Planos, limites e disponibilidade podem mudar. Consulte as informações oficiais abaixo.',
}
export function choicesText(lang: Lang) {
  const n = langs.indexOf(lang)
  return Object.fromEntries(Object.entries(strings).map(([k, s]) => [k, s.split('|')[n]])) as Record<
    keyof typeof strings,
    string
  >
}
export function choiceTitle(l: Lang, a: string, b?: string) {
  const t = choicesText(l)
  return (b ? t.versus : t.alt).replace('@', () => a).replace('#', () => b || '')
}
