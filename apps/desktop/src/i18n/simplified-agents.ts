import type { PortalAgentMaskId } from '@/lib/portal-profile-color'

import { RU_NOUN } from './ru_plural'
import type { BundledLocale } from './types'

export interface SimplifiedAgentsCopy {
  avatar: {
    artwork: string
    colorMask: string
    invert: string
    random: string
    label: (n: number) => string
    colors: Record<PortalAgentMaskId, string>
  }
  title: string
  description: string
  chats: string
  agents: string
  settings: string
  library: string
  /** The open Chats rail destination toggles the chat sidebar (Figma 1057:8047 / 1057:8049). */
  hideChats: string
  showChats: string
  /** The open Agents, Schedules or Settings destination toggles its page panel the same way. */
  hidePanel: string
  showPanel: string
  /** An agent card's second line when nothing else describes it. */
  noChats: string
  chatCount: (count: number) => string
  /** The same line when more chats exist than the list has loaded: a floor ("100+ chats"). */
  chatCountAtLeast: (count: number) => string
  /** Under an agent's most recent chats: reveal the rest ("Show all (15)") or fold them back. */
  showAllChats: (count: number) => string
  showMoreChats: string
  switchBackToClassic: string
  showFewerChats: string
  /** An agent card's disclosure while a search holds it open: why it does not fold. */
  clearSearchToCollapse: string
  feedbackTitle: string
  feedbackPlaceholder: string
  feedbackThanks: string
  feedbackReasons: {
    missing_chats: string
    hard_to_navigate: string
    missing_features: string
    prefer_classic: string
    performance: string
    other: string
  }
}

export const simplifiedAgentsCopy: Record<BundledLocale, SimplifiedAgentsCopy> = {
  en: {
    avatar: {
      artwork: 'Agent artwork',
      colorMask: 'Color mask',
      invert: 'Invert',
      random: 'Random artwork',
      label: n => `Avatar ${n}`,
      colors: {
        blue: 'Blue',
        violet: 'Violet',
        pink: 'Pink',
        red: 'Red',
        orange: 'Orange',
        yellow: 'Yellow',
        green: 'Green',
        cyan: 'Cyan'
      }
    },
    title: 'Redesigned interface',
    description: 'Use the new navigation, sidebar, and chat layout. Turn off to restore the classic interface.',
    chats: 'Chats',
    agents: 'Agents',
    settings: 'Agent settings',
    library: 'Library',
    hideChats: 'Hide chats',
    showChats: 'Show chats',
    hidePanel: 'Hide panel',
    showPanel: 'Show panel',
    noChats: 'No chats yet',
    chatCount: n => (n === 1 ? '1 chat' : `${n} chats`),
    chatCountAtLeast: n => `${n}+ chats`,
    showAllChats: n => `Show all (${n})`,
    showMoreChats: 'Show more',
    switchBackToClassic: 'Switch back to classic',
    showFewerChats: 'Show less',
    clearSearchToCollapse: 'Clear search to collapse chats',
    feedbackTitle: 'Why switch back? (optional)',
    feedbackPlaceholder: 'Choose a reason',
    feedbackThanks: 'Thanks for the feedback.',
    feedbackReasons: {
      missing_chats: 'I couldn’t find my chats',
      hard_to_navigate: 'It was harder to navigate',
      missing_features: 'A feature I need was missing',
      prefer_classic: 'I prefer the classic interface',
      performance: 'It felt slow or buggy',
      other: 'Something else'
    }
  },
  fr: {
    avatar: {
      artwork: 'Illustration de l’agent',
      colorMask: 'Masque de couleur',
      invert: 'Inverser',
      random: 'Illustration aléatoire',
      label: n => `Avatar ${n}`,
      colors: {
        blue: 'Bleu',
        violet: 'Violet',
        pink: 'Rose',
        red: 'Rouge',
        orange: 'Orange',
        yellow: 'Jaune',
        green: 'Vert',
        cyan: 'Cyan'
      }
    },
    title: 'Interface repensée',
    description:
      'Utiliser la nouvelle navigation, la barre latérale et la disposition des discussions. Désactiver pour retrouver l’interface classique.',
    chats: 'Discussions',
    agents: 'Agents',
    settings: 'Paramètres de l’agent',
    library: 'Bibliothèque',
    hideChats: 'Masquer les discussions',
    showChats: 'Afficher les discussions',
    hidePanel: 'Masquer le panneau',
    showPanel: 'Afficher le panneau',
    noChats: 'Aucune discussion',
    chatCount: n => (n === 1 ? '1 discussion' : `${n} discussions`),
    chatCountAtLeast: n => `${n}+ discussions`,
    showAllChats: n => `Tout afficher (${n})`,
    showMoreChats: 'Afficher plus',
    switchBackToClassic: 'Revenir à l’interface classique',
    showFewerChats: 'Afficher moins',
    clearSearchToCollapse: 'Effacez la recherche pour replier les discussions',
    feedbackTitle: 'Pourquoi revenir en arrière ? (facultatif)',
    feedbackPlaceholder: 'Choisir une raison',
    feedbackThanks: 'Merci pour votre retour.',
    feedbackReasons: {
      missing_chats: 'Je ne retrouvais pas mes discussions',
      hard_to_navigate: 'La navigation était plus difficile',
      missing_features: 'Une fonctionnalité me manquait',
      prefer_classic: 'Je préfère l’interface classique',
      performance: 'C’était lent ou instable',
      other: 'Autre raison'
    }
  },
  de: {
    avatar: {
      artwork: 'Agentenbild',
      colorMask: 'Farbmaske',
      invert: 'Umkehren',
      random: 'Zufälliges Bild',
      label: n => `Avatar ${n}`,
      colors: {
        blue: 'Blau',
        violet: 'Violett',
        pink: 'Pink',
        red: 'Rot',
        orange: 'Orange',
        yellow: 'Gelb',
        green: 'Grün',
        cyan: 'Cyan'
      }
    },
    title: 'Neue Benutzeroberfläche',
    description:
      'Neue Navigation, Seitenleiste und Chatansicht verwenden. Ausschalten, um zur klassischen Oberfläche zurückzukehren.',
    chats: 'Chats',
    agents: 'Agenten',
    settings: 'Agenteneinstellungen',
    library: 'Bibliothek',
    hideChats: 'Chats ausblenden',
    showChats: 'Chats einblenden',
    hidePanel: 'Seitenleiste ausblenden',
    showPanel: 'Seitenleiste einblenden',
    noChats: 'Noch keine Chats',
    chatCount: n => (n === 1 ? '1 Chat' : `${n} Chats`),
    chatCountAtLeast: n => `${n}+ Chats`,
    showAllChats: n => `Alle anzeigen (${n})`,
    showMoreChats: 'Mehr anzeigen',
    switchBackToClassic: 'Zur klassischen Oberfläche wechseln',
    showFewerChats: 'Weniger anzeigen',
    clearSearchToCollapse: 'Suche löschen, um Chats einzuklappen',
    feedbackTitle: 'Warum zurückwechseln? (optional)',
    feedbackPlaceholder: 'Grund auswählen',
    feedbackThanks: 'Danke für dein Feedback.',
    feedbackReasons: {
      missing_chats: 'Ich konnte meine Chats nicht finden',
      hard_to_navigate: 'Die Navigation war schwieriger',
      missing_features: 'Eine benötigte Funktion fehlte',
      prefer_classic: 'Ich bevorzuge die klassische Oberfläche',
      performance: 'Es war langsam oder fehlerhaft',
      other: 'Etwas anderes'
    }
  },
  es: {
    avatar: {
      artwork: 'Imagen del agente',
      colorMask: 'Máscara de color',
      invert: 'Invertir',
      random: 'Imagen aleatoria',
      label: n => `Avatar ${n}`,
      colors: {
        blue: 'Azul',
        violet: 'Violeta',
        pink: 'Rosa',
        red: 'Rojo',
        orange: 'Naranja',
        yellow: 'Amarillo',
        green: 'Verde',
        cyan: 'Cian'
      }
    },
    title: 'Interfaz rediseñada',
    description:
      'Usar la nueva navegación, barra lateral y distribución del chat. Desactivar para volver a la interfaz clásica.',
    chats: 'Chats',
    agents: 'Agentes',
    settings: 'Ajustes del agente',
    library: 'Biblioteca',
    hideChats: 'Ocultar chats',
    showChats: 'Mostrar chats',
    hidePanel: 'Ocultar panel',
    showPanel: 'Mostrar panel',
    noChats: 'Aún no hay chats',
    chatCount: n => (n === 1 ? '1 chat' : `${n} chats`),
    chatCountAtLeast: n => `${n}+ chats`,
    showAllChats: n => `Mostrar todo (${n})`,
    showMoreChats: 'Mostrar más',
    switchBackToClassic: 'Volver a la interfaz clásica',
    showFewerChats: 'Mostrar menos',
    clearSearchToCollapse: 'Borra la búsqueda para contraer los chats',
    feedbackTitle: '¿Por qué volver? (opcional)',
    feedbackPlaceholder: 'Elige un motivo',
    feedbackThanks: 'Gracias por tus comentarios.',
    feedbackReasons: {
      missing_chats: 'No encontraba mis chats',
      hard_to_navigate: 'Era más difícil navegar',
      missing_features: 'Faltaba una función que necesito',
      prefer_classic: 'Prefiero la interfaz clásica',
      performance: 'Era lento o tenía errores',
      other: 'Otro motivo'
    }
  },
  ko: {
    avatar: {
      artwork: '에이전트 그림',
      colorMask: '색상 마스크',
      invert: '색상 반전',
      random: '무작위 그림 선택',
      label: n => `아바타 ${n}`,
      colors: {
        blue: '파랑',
        violet: '보라',
        pink: '분홍',
        red: '빨강',
        orange: '주황',
        yellow: '노랑',
        green: '초록',
        cyan: '청록'
      }
    },
    title: '새 인터페이스',
    description: '새로운 탐색, 사이드바, 대화 레이아웃을 사용합니다. 끄면 기존 인터페이스로 돌아갑니다.',
    chats: '대화',
    agents: '에이전트',
    settings: '에이전트 설정',
    library: '라이브러리',
    hideChats: '대화 숨기기',
    showChats: '대화 표시',
    hidePanel: '패널 숨기기',
    showPanel: '패널 표시',
    noChats: '아직 대화가 없습니다',
    chatCount: n => `대화 ${n}개`,
    chatCountAtLeast: n => `대화 ${n}개 이상`,
    showAllChats: n => `모두 보기(${n})`,
    showMoreChats: '더 보기',
    switchBackToClassic: '기존 인터페이스로 돌아가기',
    showFewerChats: '간략히 보기',
    clearSearchToCollapse: '대화를 접으려면 검색을 지우세요',
    feedbackTitle: '돌아가는 이유가 무엇인가요? (선택 사항)',
    feedbackPlaceholder: '이유 선택',
    feedbackThanks: '의견을 보내 주셔서 감사합니다.',
    feedbackReasons: {
      missing_chats: '내 대화를 찾지 못했습니다',
      hard_to_navigate: '탐색하기가 더 어려웠습니다',
      missing_features: '필요한 기능이 없었습니다',
      prefer_classic: '기존 인터페이스가 더 좋습니다',
      performance: '느리거나 버그가 있었습니다',
      other: '기타'
    }
  },
  ja: {
    avatar: {
      artwork: 'エージェントの画像',
      colorMask: 'カラーマスク',
      invert: '反転',
      random: '画像をランダムに選択',
      label: n => `アバター ${n}`,
      colors: {
        blue: 'ブルー',
        violet: 'バイオレット',
        pink: 'ピンク',
        red: 'レッド',
        orange: 'オレンジ',
        yellow: 'イエロー',
        green: 'グリーン',
        cyan: 'シアン'
      }
    },
    title: '新しいインターフェース',
    description:
      '新しいナビゲーション、サイドバー、チャットレイアウトを使用します。オフにすると従来のインターフェースに戻ります。',
    chats: 'チャット',
    agents: 'エージェント',
    settings: 'エージェント設定',
    library: 'ライブラリ',
    hideChats: 'チャットを隠す',
    showChats: 'チャットを表示',
    hidePanel: 'パネルを隠す',
    showPanel: 'パネルを表示',
    noChats: 'チャットはまだありません',
    chatCount: n => `${n} 件のチャット`,
    chatCountAtLeast: n => `${n} 件以上のチャット`,
    showAllChats: n => `すべて表示 (${n})`,
    showMoreChats: 'さらに表示',
    switchBackToClassic: 'クラシック表示に戻す',
    showFewerChats: '表示を減らす',
    clearSearchToCollapse: 'チャットを折りたたむには検索をクリアしてください',
    feedbackTitle: '元に戻した理由は？（任意）',
    feedbackPlaceholder: '理由を選択',
    feedbackThanks: 'ご意見ありがとうございます。',
    feedbackReasons: {
      missing_chats: 'チャットが見つからなかった',
      hard_to_navigate: '操作が分かりにくかった',
      missing_features: '必要な機能がなかった',
      prefer_classic: '従来のインターフェースの方が好き',
      performance: '動作が遅い、または不具合があった',
      other: 'その他'
    }
  },
  zh: {
    avatar: {
      artwork: '智能体图案',
      colorMask: '颜色蒙版',
      invert: '反色',
      random: '随机图案',
      label: n => `头像 ${n}`,
      colors: {
        blue: '蓝色',
        violet: '紫色',
        pink: '粉色',
        red: '红色',
        orange: '橙色',
        yellow: '黄色',
        green: '绿色',
        cyan: '青色'
      }
    },
    title: '全新界面',
    description: '使用全新的导航、侧边栏和对话布局。关闭后恢复经典界面。',
    chats: '对话',
    agents: '智能体',
    settings: '智能体设置',
    library: '资源库',
    hideChats: '隐藏对话',
    showChats: '显示对话',
    hidePanel: '隐藏面板',
    showPanel: '显示面板',
    noChats: '还没有对话',
    chatCount: n => `${n} 个对话`,
    chatCountAtLeast: n => `${n}+ 个对话`,
    showAllChats: n => `显示全部 (${n})`,
    showMoreChats: '显示更多',
    switchBackToClassic: '切回经典界面',
    showFewerChats: '收起',
    clearSearchToCollapse: '清除搜索以折叠对话',
    feedbackTitle: '为什么切换回来？（可选）',
    feedbackPlaceholder: '选择原因',
    feedbackThanks: '感谢你的反馈。',
    feedbackReasons: {
      missing_chats: '找不到我的对话',
      hard_to_navigate: '导航更难用了',
      missing_features: '缺少需要的功能',
      prefer_classic: '更喜欢经典界面',
      performance: '运行缓慢或出现问题',
      other: '其他原因'
    }
  },
  'zh-hant': {
    avatar: {
      artwork: '智慧體圖案',
      colorMask: '顏色遮罩',
      invert: '反相',
      random: '隨機圖案',
      label: n => `頭像 ${n}`,
      colors: {
        blue: '藍色',
        violet: '紫色',
        pink: '粉紅色',
        red: '紅色',
        orange: '橘色',
        yellow: '黃色',
        green: '綠色',
        cyan: '青色'
      }
    },
    title: '全新介面',
    description: '使用全新的導覽、側邊欄和對話版面。關閉後恢復經典介面。',
    chats: '對話',
    agents: '智慧體',
    settings: '智慧體設定',
    library: '資源庫',
    hideChats: '隱藏對話',
    showChats: '顯示對話',
    hidePanel: '隱藏面板',
    showPanel: '顯示面板',
    noChats: '尚無對話',
    chatCount: n => `${n} 個對話`,
    chatCountAtLeast: n => `${n}+ 個對話`,
    showAllChats: n => `顯示全部 (${n})`,
    showMoreChats: '顯示更多',
    switchBackToClassic: '切回經典介面',
    showFewerChats: '收合',
    clearSearchToCollapse: '清除搜尋以收合對話',
    feedbackTitle: '為什麼切換回來？（選填）',
    feedbackPlaceholder: '選擇原因',
    feedbackThanks: '感謝你的回饋。',
    feedbackReasons: {
      missing_chats: '找不到我的對話',
      hard_to_navigate: '導覽更難用了',
      missing_features: '缺少需要的功能',
      prefer_classic: '比較喜歡經典介面',
      performance: '執行緩慢或出現問題',
      other: '其他原因'
    }
  },
  ru: {
    avatar: {
      artwork: 'Изображение агента',
      colorMask: 'Цветовая маска',
      invert: 'Инвертировать',
      random: 'Случайное изображение',
      label: n => `Аватар ${n}`,
      colors: {
        blue: 'Синий',
        violet: 'Фиолетовый',
        pink: 'Розовый',
        red: 'Красный',
        orange: 'Оранжевый',
        yellow: 'Жёлтый',
        green: 'Зелёный',
        cyan: 'Голубой'
      }
    },
    title: 'Обновлённый интерфейс',
    description: 'Новая навигация, боковая панель и оформление чата. Выключите, чтобы вернуть классический интерфейс.',
    chats: 'Чаты',
    agents: 'Агенты',
    settings: 'Настройки агента',
    library: 'Библиотека',
    hideChats: 'Скрыть чаты',
    showChats: 'Показать чаты',
    hidePanel: 'Скрыть панель',
    showPanel: 'Показать панель',
    noChats: 'Чатов пока нет',
    chatCount: n => `${n} ${RU_NOUN(n, 'чат', 'чата', 'чатов')}`,
    chatCountAtLeast: n => `${n}+ чатов`,
    showAllChats: n => `Показать все (${n})`,
    showMoreChats: 'Показать больше',
    switchBackToClassic: 'Вернуться к классическому виду',
    showFewerChats: 'Показать меньше',
    clearSearchToCollapse: 'Очистите поиск, чтобы свернуть чаты',
    feedbackTitle: 'Почему вернулись? (необязательно)',
    feedbackPlaceholder: 'Выберите причину',
    feedbackThanks: 'Спасибо за отзыв.',
    feedbackReasons: {
      missing_chats: 'Не удалось найти чаты',
      hard_to_navigate: 'Навигация стала сложнее',
      missing_features: 'Не хватало нужной функции',
      prefer_classic: 'Предпочитаю классический интерфейс',
      performance: 'Медленно работает или есть ошибки',
      other: 'Другая причина'
    }
  },
  ar: {
    avatar: {
      artwork: 'صورة الوكيل',
      colorMask: 'قناع اللون',
      invert: 'عكس الألوان',
      random: 'صورة عشوائية',
      label: n => `صورة رمزية ${n}`,
      colors: {
        blue: 'أزرق',
        violet: 'بنفسجي',
        pink: 'وردي',
        red: 'أحمر',
        orange: 'برتقالي',
        yellow: 'أصفر',
        green: 'أخضر',
        cyan: 'سماوي'
      }
    },
    title: 'الواجهة الجديدة',
    description: 'استخدم التنقل والشريط الجانبي وتخطيط المحادثات الجديد. أوقف الخيار لاستعادة الواجهة الكلاسيكية.',
    chats: 'المحادثات',
    agents: 'الوكلاء',
    settings: 'إعدادات الوكيل',
    library: 'المكتبة',
    hideChats: 'إخفاء المحادثات',
    showChats: 'إظهار المحادثات',
    hidePanel: 'إخفاء اللوحة',
    showPanel: 'إظهار اللوحة',
    noChats: 'لا توجد محادثات بعد',
    chatCount: n => (n === 1 ? 'محادثة واحدة' : `${n} محادثات`),
    chatCountAtLeast: n => `أكثر من ${n} محادثة`,
    showAllChats: n => `عرض الكل (${n})`,
    showMoreChats: 'عرض المزيد',
    switchBackToClassic: 'العودة إلى الواجهة الكلاسيكية',
    showFewerChats: 'عرض أقل',
    clearSearchToCollapse: 'امسح البحث لطيّ المحادثات',
    feedbackTitle: 'لماذا عدت للوضع السابق؟ (اختياري)',
    feedbackPlaceholder: 'اختر سببًا',
    feedbackThanks: 'شكرًا على ملاحظاتك.',
    feedbackReasons: {
      missing_chats: 'لم أجد محادثاتي',
      hard_to_navigate: 'أصبح التنقل أصعب',
      missing_features: 'ميزة أحتاجها غير متوفرة',
      prefer_classic: 'أفضل الواجهة الكلاسيكية',
      performance: 'كان بطيئًا أو به أخطاء',
      other: 'سبب آخر'
    }
  }
}
