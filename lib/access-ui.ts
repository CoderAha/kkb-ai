import { langs, type Lang } from './types'

export const dimensions = {
  kind: ['ai', 'general'],
  os: ['web', 'windows', 'mac', 'linux', 'ios', 'android', 'extension', 'api', 'cli'],
  offline: ['yes', 'partial', 'no', 'unknown'],
  quota: ['free', 'limited', 'self', 'trial', 'paid'],
} as const
export const fields = Object.keys(dimensions) as (keyof typeof dimensions)[]
export type Choices = Partial<Record<keyof typeof dimensions, string>>
export type Spec = {
  ai: boolean
  os: (typeof dimensions.os)[number][]
  offline: (typeof dimensions.offline)[number]
  quota: (typeof dimensions.quota)[number]
  source: string
  output: string
  limit?: [number, keyof typeof units, keyof typeof periods]
}
export type RecordSpec = Omit<Spec, 'output'> & {
  name: string
  website: string
  outputs: string[]
  publishedAt?: string
  pricing?: import('./types').Price
}
export function validChoice(key: string, value: string) {
  return fields.some((k) => k === key && dimensions[k].some((x) => x === value))
}
export function matchesSelection(spec: Spec | undefined, f: Choices) {
  if (!spec) return !fields.some((k) => f[k])
  return (
    (!f.kind || (spec.ai ? 'ai' : 'general') === f.kind) &&
    (!f.os || spec.os.some((s) => s === f.os)) &&
    (!f.offline || spec.offline === f.offline) &&
    (!f.quota || spec.quota === f.quota)
  )
}
// In language-code order from types.ts. A limit describes a published allowance, not an estimate.
const labels = {
  kind: 'Product type|产品类型|產品類型|제품 유형|製品タイプ|Type de produit|Produkttyp|Тип продукта|Tipo de producto|Tipo de produto',
  ai: 'AI tools|AI 工具|AI 工具|AI 도구|AI ツール|Outils IA|KI-Tools|ИИ-инструменты|Herramientas de IA|Ferramentas de IA',
  general:
    'General tools|通用工具（非 AI）|通用工具（非 AI）|일반 도구|一般ツール|Outils classiques|Klassische Tools|Обычные инструменты|Otras herramientas|Ferramentas gerais',
  os: 'Platform|适用平台|適用平台|플랫폼|対応環境|Plateforme|Plattform|Платформа|Plataforma|Plataforma',
  web: 'Web|网页版|網頁版|웹|ブラウザ|Web|Web|Веб|Web|Web',
  extension:
    'Browser extension|浏览器扩展|瀏覽器擴充功能|브라우저 확장|ブラウザ拡張|Extension de navigateur|Browser-Erweiterung|Расширение браузера|Extensión del navegador|Extensão do navegador',
  cli: 'Command line|命令行|命令列|명령줄|コマンドライン|Ligne de commande|Kommandozeile|Командная строка|Línea de comandos|Linha de comando',
  offline:
    'Offline use|离线使用|離線使用|오프라인 사용|オフライン利用|Mode hors ligne|Offline-Nutzung|Работа офлайн|Uso sin conexión|Uso offline',
  yes: 'Works offline|支持离线|支援離線|오프라인 가능|オフライン対応|Utilisable hors ligne|Offline nutzbar|Доступно офлайн|Funciona sin conexión|Funciona offline',
  partial:
    'Partly offline|部分功能可离线|部分功能可離線|일부 가능|一部のみ対応|Certaines fonctions|Teilweise offline|Частично офлайн|Algunas funciones|Algumas funções',
  no: 'Online required|需要联网|需要連網|인터넷 필요|接続が必要|Connexion requise|Internet erforderlich|Нужен интернет|Requiere conexión|Requer internet',
  unknown:
    'Unconfirmed|尚未确认|尚未確認|미확인|未確認|Non confirmé|Unbestätigt|Нет данных|Sin confirmar|Sem confirmação',
  quota:
    'Free allowance|免费额度|免費額度|무료 제공량|無料枠|Offre gratuite|Kostenloses Angebot|Бесплатный доступ|Acceso gratuito|Acesso gratuito',
  free: 'Free to use|免费使用|免費使用|무료 사용|無料で利用可能|Utilisation gratuite|Kostenlos|Бесплатно|Uso gratuito|Uso gratuito',
  limited:
    'Limited free plan|有免费额度|有免費額度|제한된 무료 플랜|制限付き無料枠|Offre gratuite limitée|Begrenzter Gratisplan|Бесплатно с лимитами|Plan gratuito limitado|Plano grátis limitado',
  self: 'Free to run yourself|自行部署免费|自行部署免費|자체 설치 무료|自己運用は無料|Auto-hébergement gratuit|Selbstbetrieb kostenlos|Установка у себя бесплатно|Instalación propia gratis|Instalação própria grátis',
  trial:
    'Free trial only|仅免费试用|僅免費試用|무료 체험만|無料体験のみ|Essai gratuit seulement|Nur Gratis-Test|Только пробный период|Solo prueba gratuita|Só teste grátis',
  paid: 'Paid access|付费使用|付費使用|유료|有料|Accès payant|Kostenpflichtig|Платный доступ|Acceso de pago|Acesso pago',
  output: 'Output|常见产出|常見產出|결과물|出力例|Résultat|Ergebnis|Результат|Resultado|Resultado',
  source:
    'Official details|查看官方说明|查看官方說明|공식 정보|公式情報|Détails officiels|Offizielle Angaben|Официальные сведения|Información oficial|Informações oficiais',
}
const names: Record<string, string> = {
  windows: 'Windows',
  mac: 'macOS',
  linux: 'Linux',
  api: 'API',
  ios: 'iOS',
  android: 'Android',
}
export function label(l: Lang, k: string) {
  return names[k] || labels[k as keyof typeof labels].split('|')[langs.indexOf(l)]
}
const units = {
  credits: 'credits|积分|點數|크레딧|クレジット|crédits|Credits|кред.|créditos|créditos',
  minutes: 'min|分钟|分鐘|분|分|min|Min.|мин|min|min',
  projects: 'projects|个项目|個專案|개 프로젝트|プロジェクト|projets|Projekte|проектов|proyectos|projetos',
  boards: 'boards|块白板|個白板|개 보드|ボード|tableaux|Boards|досок|tableros|quadros',
  users: 'users|位用户|位使用者|명|人|utilisateurs|Nutzer|пользователей|usuarios|usuários',
  tasks: 'tasks|个任务|項任務|개 작업|タスク|tâches|Aufgaben|задач|tareas|tarefas',
  words: 'words|词|詞|단어|語|mots|Wörter|слов|palabras|palavras',
  videos: 'videos|个视频|部影片|개 영상|本の動画|vidéos|Videos|видео|vídeos|vídeos',
  pages: 'pages|页|頁|페이지|ページ|pages|Seiten|стр.|páginas|páginas',
  images: 'images|张图片|張圖片|장|枚|images|Bilder|изобр.|imágenes|imagens',
  messages: 'messages|条消息|則訊息|개 메시지|メッセージ|messages|Nachrichten|сообщ.|mensajes|mensagens',
  gb: 'GB|GB|GB|GB|GB|Go|GB|ГБ|GB|GB',
  files: 'files|个文件|個檔案|개 파일|ファイル|fichiers|Dateien|файлов|archivos|arquivos',
  runs: 'runs|次运行|次執行|회 실행|回実行|exécutions|Ausführungen|запусков|ejecuciones|execuções',
  days: 'days|天|天|일|日|jours|Tage|дн.|días|dias',
}
const periods = {
  month: 'monthly|每月|每月|매월|月ごと|par mois|monatlich|в месяц|al mes|por mês',
  week: 'weekly|每周|每週|매주|毎週|par semaine|wöchentlich|в неделю|por semana|por semana',
  day: 'daily|每天|每天|매일|毎日|par jour|täglich|в день|al día|por dia',
  once: 'once|一次性|一次性|1회|一度のみ|une fois|einmalig|однократно|una vez|uma vez',
  total: 'total|合计|合計|총|合計|au total|insgesamt|всего|en total|no total',
}
export function allowance(l: Lang, s: Spec) {
  const text = label(l, s.quota)
  if (!s.limit) return text
  const [n, unit, period] = s.limit,
    i = langs.indexOf(l)
  return [text, n + ' ' + units[unit].split('|')[i], periods[period].split('|')[i]].join(' · ')
}
