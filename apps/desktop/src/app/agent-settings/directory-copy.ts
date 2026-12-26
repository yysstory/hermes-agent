import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

interface AgentDirectoryCopy {
  yourAgents: string
  accountsAndKeys: string
  sharedAccountsHint: string
  addSection: string
  createAgent: string
  importAgent: string
  sectionDialog: {
    create: string
    helper: string
    name: string
    title: string
  }
}

const COPY: Record<BundledLocale, AgentDirectoryCopy> = {
  en: {
    yourAgents: 'Your agents',
    accountsAndKeys: 'AI accounts & keys',
    sharedAccountsHint: 'Shared by all your agents. Managed in Settings.',
    addSection: 'Add section',
    importAgent: 'Import agent from file…',
    createAgent: 'Create agent',
    sectionDialog: {
      title: 'Add section',
      name: 'Section name',
      create: 'Create section',
      helper:
        "Organize agents under a heading, like Clients. After you create it, use an agent's menu to move it here."
    }
  },
  fr: {
    yourAgents: 'Vos agents',
    accountsAndKeys: 'Comptes et clés d’IA',
    sharedAccountsHint: 'Partagés par tous vos agents. À gérer dans les réglages.',
    addSection: 'Ajouter une section',
    importAgent: 'Importer un agent depuis un fichier…',
    createAgent: 'Créer un agent',
    sectionDialog: {
      title: 'Ajouter une section',
      name: 'Nom de la section',
      create: 'Créer la section',
      helper:
        'Organisez les agents sous un titre, comme Clients. Une fois la section créée, utilisez le menu d’un agent pour l’y déplacer.'
    }
  },
  de: {
    yourAgents: 'Deine Agenten',
    accountsAndKeys: 'KI-Konten und Schlüssel',
    sharedAccountsHint: 'Alle Agenten nutzen sie gemeinsam. Du verwaltest sie in den Einstellungen.',
    addSection: 'Abschnitt hinzufügen',
    importAgent: 'Agent aus Datei importieren…',
    createAgent: 'Agent erstellen',
    sectionDialog: {
      title: 'Abschnitt hinzufügen',
      name: 'Name des Abschnitts',
      create: 'Abschnitt erstellen',
      helper:
        'Ordne Agenten unter einer Überschrift wie Kunden an. Nachdem du den Abschnitt erstellt hast, kannst du einen Agenten über sein Menü hierher verschieben.'
    }
  },
  es: {
    yourAgents: 'Tus agentes',
    accountsAndKeys: 'Cuentas y claves de IA',
    sharedAccountsHint: 'Se comparten con todos tus agentes y se gestionan en Ajustes.',
    addSection: 'Añadir sección',
    importAgent: 'Importar agente desde archivo…',
    createAgent: 'Crear agente',
    sectionDialog: {
      title: 'Añadir sección',
      name: 'Nombre de la sección',
      create: 'Crear sección',
      helper:
        'Organiza agentes bajo un encabezado, como Clientes. Después de crearla, usa el menú de un agente para moverlo aquí.'
    }
  },
  ko: {
    yourAgents: '내 에이전트',
    accountsAndKeys: 'AI 계정 및 키',
    sharedAccountsHint: '모든 에이전트가 함께 사용합니다. 설정에서 관리하세요.',
    addSection: '섹션 추가',
    importAgent: '파일에서 에이전트 가져오기…',
    createAgent: '에이전트 만들기',
    sectionDialog: {
      title: '섹션 추가',
      name: '섹션 이름',
      create: '섹션 만들기',
      helper: '“고객”처럼 제목을 붙여 에이전트를 묶어 정리합니다. 만든 뒤 에이전트 메뉴에서 이 섹션으로 옮기세요.'
    }
  },
  ja: {
    yourAgents: '自分のエージェント',
    accountsAndKeys: 'AI アカウントとキー',
    sharedAccountsHint: 'すべてのエージェントで共有します。設定で管理できます。',
    addSection: 'セクションを追加',
    importAgent: 'ファイルからエージェントを読み込む…',
    createAgent: 'エージェントを作成',
    sectionDialog: {
      title: 'セクションを追加',
      name: 'セクション名',
      create: 'セクションを作成',
      helper:
        '「クライアント」のような見出しの下にエージェントを整理します。作成後は、エージェントのメニューからここへ移動できます。'
    }
  },
  zh: {
    yourAgents: '我的智能体',
    accountsAndKeys: 'AI 账户与密钥',
    sharedAccountsHint: '所有智能体共享，可在设置中管理。',
    addSection: '添加分区',
    importAgent: '从文件导入智能体…',
    createAgent: '创建智能体',
    sectionDialog: {
      title: '添加分区',
      name: '分区名称',
      create: '创建分区',
      helper: '在“客户”这样的标题下整理智能体。创建后，使用智能体的菜单将其移到这里。'
    }
  },
  'zh-hant': {
    yourAgents: '我的智慧體',
    accountsAndKeys: 'AI 帳號與金鑰',
    sharedAccountsHint: '所有智慧體共用，可在設定中管理。',
    addSection: '新增分區',
    importAgent: '從檔案匯入智慧體…',
    createAgent: '建立智慧體',
    sectionDialog: {
      title: '新增分區',
      name: '分區名稱',
      create: '建立分區',
      helper: '在「客戶」這樣的標題下整理智慧體。建立後，使用智慧體的選單將其移到這裡。'
    }
  },
  ru: {
    yourAgents: 'Ваши агенты',
    accountsAndKeys: 'Аккаунты и ключи ИИ',
    sharedAccountsHint: 'Общие для всех ваших агентов. Управляются в настройках.',
    addSection: 'Добавить раздел',
    importAgent: 'Импортировать агента из файла…',
    createAgent: 'Создать агента',
    sectionDialog: {
      title: 'Добавить раздел',
      name: 'Название раздела',
      create: 'Создать раздел',
      helper:
        'Соберите агентов под заголовком, например «Клиенты». После создания используйте меню агента, чтобы переместить его сюда.'
    }
  },
  ar: {
    yourAgents: 'وكلاؤك',
    accountsAndKeys: 'حسابات الذكاء الاصطناعي والمفاتيح',
    sharedAccountsHint: 'يستخدمها جميع وكلائك، ويمكنك إدارتها من الإعدادات.',
    addSection: 'إضافة قسم',
    importAgent: 'استيراد وكيل من ملف…',
    createAgent: 'إنشاء وكيل',
    sectionDialog: {
      title: 'إضافة قسم',
      name: 'اسم القسم',
      create: 'إنشاء قسم',
      helper: 'نظّم الوكلاء تحت عنوان مثل العملاء. بعد إنشائه، استخدم قائمة الوكيل لنقله إلى هنا.'
    }
  }
}

export const agentDirectoryCopy = redesignCopy('agentDirectory', COPY)

export function useAgentDirectoryCopy() {
  const { locale } = useI18n()

  return agentDirectoryCopy(locale)
}
