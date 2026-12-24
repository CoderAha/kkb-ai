import type { Lang } from './types'

export const allText = {
  en: {
    title: 'All tools',
    intro:
      'Browse the full directory by category. Select a tool to check its features, pricing and alternatives.',
    top: 'Back to top',
  },
  zh: {
    title: '全部工具',
    intro: '按分类浏览已收录的全部产品，点击名称查看功能、价格和替代方案。',
    top: '回到顶部',
  },
  'zh-tw': {
    title: '全部工具',
    intro: '依分類瀏覽所有收錄的產品，點選名稱即可查看功能、價格和替代方案。',
    top: '回到頂端',
  },
  ko: {
    title: '전체 도구',
    intro: '모든 도구를 카테고리별로 살펴보세요. 이름을 선택하면 기능, 요금 및 대안을 확인할 수 있습니다.',
    top: '맨 위로',
  },
  ja: {
    title: 'すべてのツール',
    intro:
      '掲載中の全ツールをカテゴリー別に一覧できます。名前を選ぶと、機能や料金、代替ツールを確認できます。',
    top: '先頭に戻る',
  },
  fr: {
    title: 'Tous les outils',
    intro:
      'Parcourez le répertoire par catégorie. Sélectionnez un outil pour découvrir ses fonctionnalités, ses tarifs et les alternatives.',
    top: 'Haut de page',
  },
  de: {
    title: 'Alle Tools',
    intro:
      'Durchsuche das gesamte Verzeichnis nach Kategorie. Wähle ein Tool aus, um Funktionen, Preise und Alternativen zu sehen.',
    top: 'Nach oben',
  },
  ru: {
    title: 'Все инструменты',
    intro:
      'Все инструменты каталога сгруппированы по категориям. Выберите название, чтобы узнать о функциях, ценах и аналогах.',
    top: 'Наверх',
  },
  es: {
    title: 'Todas las herramientas',
    intro:
      'Explora el directorio completo por categoría. Selecciona una herramienta para ver sus funciones, precios y alternativas.',
    top: 'Volver arriba',
  },
  pt: {
    title: 'Todas as ferramentas',
    intro:
      'Explore o catálogo completo por categoria. Selecione uma ferramenta para ver seus recursos, preços e alternativas.',
    top: 'Voltar ao topo',
  },
} satisfies Record<Lang, { title: string; intro: string; top: string }>
