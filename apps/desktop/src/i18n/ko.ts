// Korean translations adapted from hermes-lang-ko-plus 0.4.21.
// See ko.LICENSE for source, author credits and license.
import { defineLocale, type TranslationOverrides } from './define-locale'
import { introKo } from './intro-ko'
import { koAccountSettings } from './ko_account_settings'
import { koAssistant } from './ko_assistant'
import { koChat } from './ko_chat'
import { koConnections } from './ko_connections'
import { koreanWait } from './ko_format'
import { koModelSettings } from './ko_model_settings'
import { koPreferencesSettings } from './ko_preferences_settings'
import { koSystem } from './ko_system'
import { koWorkspace } from './ko_workspace'
import { simplifiedAgentsCopy } from './simplified-agents'

export const koOverrides = {
  intro: introKo,
  simplifiedAgents: simplifiedAgentsCopy.ko,
  ...koAssistant,
  ...koChat,
  ...koConnections,
  ...koSystem,
  ...koWorkspace,
  settings: { ...koAccountSettings, ...koModelSettings, ...koPreferencesSettings },
  externalOpenFailed: {
    title: '링크를 열지 못했습니다',
    message: '이 주소를 열 브라우저가 등록되어 있지 않습니다. 링크를 복사해 직접 여세요.',
    copyUrl: '링크 복사',
    close: '닫기',
    missing: {
      title: '파일을 찾을 수 없습니다',
      message: '이 파일을 찾을 수 없습니다. 삭제되었거나 이동되었을 수 있고, 다른 컴퓨터에 있을 수도 있습니다.'
    }
  },
  githubPrLink: {
    stateMerged: '병합됨',
    stateOpen: '열림',
    stateDraft: '초안',
    stateClosed: '닫힘',
    branch: '브랜치',
    privateRepo: '비공개 저장소'
  },
  linearIssueLink: {
    stateTriage: '분류 대기',
    stateBacklog: '백로그',
    stateUnstarted: '할 일',
    stateStarted: '진행 중',
    stateCompleted: '완료',
    stateCanceled: '취소됨',
    priorityUrgent: '긴급',
    priorityHigh: '높음',
    priorityMedium: '보통',
    priorityLow: '낮음',
    priority: '우선순위',
    assignee: '담당자',
    labels: '레이블'
  },
  sharedMetrics: {
    consentTitle: '사용 통계를 공유할까요?',
    dialogTitle: '사용 통계',
    consentBody:
      'Hermes는 세션 길이, 실행된 모델과 도구, 실패 시점 등 사용 방식을 집계할 수 있습니다. 메시지, 파일, 경로, 오류 내용은 절대 기록하지 않습니다.',
    whatIsCollected: '집계 항목',
    collectedActivity: '세션: 길이, 결과, 오류 유형, 일별 활동 시간',
    collectedModels:
      '사용한 모델, 토큰 합계, Welcome 또는 Portal 경로, 재시도와 대체 모델 전환, 설치를 시작한 계기, 중단된 작업, 통계 전송 상태',
    collectedNames:
      '사용한 내장 도구와 명령, 앱에서 사용한 기능, 변경하거나 끈 설정. 매일 기본값을 포함해 화면 유형(기존 또는 새 화면), 저장된 사이드바 스타일, 화면과 대화 목록의 표시 밀도를 기록합니다. 통계 공유를 선택한 신규 설치 환경에서는 기능 비교를 위해 새 기능이 늦게 제공될 수 있으며, 어느 그룹에 속하는지도 집계합니다.',
    collectedMilestones: '초기 설정: 완료한 단계, 제공업체 연결, 스킬·플러그인·예약 작업 수',
    collectedReliability:
      '앱 상태: 비정상 종료, 시작·응답 속도, 업데이트, 메시징 연결, 연결한 게이트웨이의 유형별 개수, 게이트웨이의 로그인·시작 방식, 연결 성공 여부',
    collectedUsage: '에이전트 품질: 실패한 편집, 잘못된 도구 호출, 빠져나오지 못한 반복, 작업당 비용',
    collectedMachine: '컴퓨터: OS, RAM 범위, GPU 종류, Hermes 버전, 로컬 모델 사용 여부',
    sending:
      '공유하면 Hermes가 이 프로필의 무작위 ID와 함께 하루 한 번 Nous에 통계를 보냅니다. Hermes가 설치되었다는 일회성 기록을 제외하면 동의하기 전의 통계는 전송하지 않습니다. 설정에서 언제든 바꿀 수 있습니다.',
    readDocs: '자세한 내용 보기',
    share: 'Nous와 공유',
    off: '공유 안 함',
    saveFailed: '선택을 저장하지 못했습니다',
    sendLabel: 'Nous와 사용 통계 공유',
    sendDesc:
      '이 프로필의 무작위 ID와 함께 집계 수치만 하루 한 번 전송합니다. 메시지, 파일, 경로, 오류 내용은 절대 전송하지 않습니다.',
    unavailable: '이 설정을 바꾸려면 Hermes 백엔드를 업데이트하세요.',
    stripBody: '집계 수치만 전송합니다. 메시지나 파일은 절대 전송하지 않습니다.',
    stripReaskBody: "한 번 더 여쭙니다. 이전 버전에서는 이 안내를 보기 전에 '공유 안 함'이 저장될 수 있었습니다.",
    stripChoices: {
      share: 'Nous와 공유',
      off: '공유 안 함'
    },
    stripDetails: '세부 정보'
  },
  sandbox: {
    starting: '샌드박스 시작 중…',
    stopping: '샌드박스 중지 중…',
    restarting: '샌드박스 다시 시작 중…'
  },
  gatewayAutostart: {
    sectionTitle: '시작',
    title: '로그인 시 Hermes를 백그라운드에서 실행',
    tooltip:
      '앱을 열지 않아도 루틴과 휴대폰 연결이 동작합니다. 이 설정이 꺼져 있으면 컴퓨터에 로그인한 뒤 Hermes를 열어야 사용할 수 있습니다.',
    changeLater: '설정 → 게이트웨이에서 언제든 변경할 수 있습니다.',
    infoLabel: 'Hermes 백그라운드 실행 정보',
    status: {
      updating: '변경 중…',
      activeLaunchd: '활성 · macOS LaunchAgent',
      activeSystemd: '활성 · systemd 사용자 서비스',
      activeWindows: '활성 · Windows 로그인 시 시작',
      activeGeneric: '활성 · 로그인 시 시작되는 서비스 설치됨'
    },
    applyFailed: '백그라운드 실행을 켜지 못했습니다. 나중에 설정에서 변경할 수 있습니다.',
    loadFailed: '백그라운드 설정을 읽지 못했습니다',
    saveFailed: '백그라운드 설정을 변경하지 못했습니다',
    unavailable: {
      managed: '시스템 구성에서 관리하는 항목이어서 Hermes가 여기서 변경할 수 없습니다.',
      aliasUnavailable:
        'Windows 설정 → 앱 → 고급 앱 설정 → 앱 실행 별칭에서 Hermes 앱 실행 별칭을 켠 뒤 다시 시도하세요.',
      container: 'Hermes를 컨테이너에서 실행할 때는 사용할 수 없습니다.',
      unsupported: '이 컴퓨터에서는 로그인 시 Hermes를 백그라운드에서 실행할 수 없습니다.'
    }
  },
  appTour: {
    sessions: {
      title: '내 대화',
      text: '모든 대화가 여기에 모입니다. 검색하거나 고정하거나 다시 열 수 있습니다.'
    },
    composer: {
      title: '여기에 요청하세요',
      text: '원하는 작업을 말하세요. @를 입력하면 파일을 가져올 수 있습니다.'
    },
    newSession: {
      title: '새로 시작',
      text: '새 세션은 컨텍스트가 따로 유지됩니다. 작업마다 하나씩 사용하세요.'
    },
    model: {
      title: '모델 선택기',
      text: '응답할 모델을 선택합니다.'
    },
    modelLocal: "이 컴퓨터에서 로컬 모델을 실행할 수 있습니다. 모델 선택기를 열고 맨 위의 '로컬 실행'을 선택하세요.",
    capabilities: {
      title: '기능',
      text: 'Hermes가 사용할 수 있는 스킬, 도구, 플러그인입니다. 여기에서 더 추가하세요.'
    },
    messaging: {
      title: '메시징',
      text: 'Telegram, Slack, Discord 등에서 Hermes를 이용하세요.'
    },
    rightPane: {
      title: '작업 패널',
      text: '오른쪽에서 파일, 터미널, 검토, 앱 내 브라우저를 엽니다.'
    }
  },
  inbox: {
    title: '수신함',
    unreadCount: count => `읽지 않음 ${count}개`,
    loading: '수신함 불러오는 중…',
    loadFailed: '수신함을 불러오지 못했습니다',
    emptyTitle: '아직 결과가 없습니다',
    emptyDesc:
      '수신함에는 이 프로필의 예약 작업이 보낸 결과가 표시됩니다. 각 예약 작업의 전달 설정과 최근 실행은 예약 작업 메뉴에서 확인하세요.',
    running: '실행 중',
    unread: '읽지 않음',
    noPreview: '응답 없이 끝났습니다.',
    refresh: '새로고침',
    refreshing: '새로고침 중…',
    markReadFailed: '결과를 읽음으로 표시하지 못했습니다',
    newResultsTitle: count => `새 예약 작업 결과 ${count}개`,
    newResultsBody: '수신함을 열어 확인하세요.'
  },
  common: {
    apply: '적용',
    back: '뒤로',
    save: '저장',
    saving: '저장 중…',
    cancel: '취소',
    change: '변경',
    choose: '선택',
    clear: '지우기',
    close: '닫기',
    collapse: '접기',
    confirm: '확인',
    connect: '연결',
    connecting: '연결 중',
    continue: '계속',
    bots: '봇',
    copied: '복사됨',
    copy: '복사',
    copyFailed: '복사 실패',
    delete: '삭제',
    docs: '문서',
    done: '완료',
    error: '오류',
    expand: '펼치기',
    failed: '실패',
    formatJson: 'JSON 서식 정리',
    free: '무료',
    loading: '불러오는 중…',
    notSet: '설정되지 않음',
    refresh: '새로고침',
    remove: '제거',
    replace: '교체',
    retry: '다시 시도',
    run: '실행',
    send: '보내기',
    set: '설정',
    skip: '건너뛰기',
    update: '업데이트',
    tryHint: term => `“${term}” 검색해 보기`,
    on: '켜짐',
    off: '꺼짐'
  },
  chatAgentChip: {
    hideAgentName: '에이전트 이름 숨기기',
    showAgentName: '에이전트 이름 표시'
  },
  remoteDisplayBanner: {
    message: reason =>
      `원격 화면이 감지되어 소프트웨어 렌더링을 사용 중입니다(${reason}). 깜빡임을 방지하기 위해 GPU 가속을 껐습니다.`
  },
  butterbar: {
    goTo: (index, total) => `알림 ${index}/${total} 보기`,
    legal: {
      before: 'Hermes Agent 이용에는 ',
      terms: '서비스 약관',
      between: ' 및 ',
      privacy: '개인정보처리방침',
      after: '이 적용됩니다.'
    }
  },
  keepAwakeOffer: {
    title: 'Hermes가 작업하는 동안 컴퓨터가 절전 상태로 전환되었습니다',
    message:
      '작업 중에는 Hermes가 컴퓨터의 절전을 막을 수 있습니다. 화면은 평소처럼 꺼지며, 배터리 사용 중에는 컴퓨터가 절전 상태로 전환될 수 있습니다.',
    action: '작업 중 절전 방지'
  },
  connectorOffer: {
    heading: '연결한 앱을 계정에 저장하세요',
    body: '무료 Nous 계정으로 로그인하면 Gmail, Slack 등 연결한 앱을 계정에 저장할 수 있습니다.'
  },
  freePlanLimit: {
    title: '무료 한도에 도달했습니다',
    body: time =>
      (time ? `무료 사용량은 ${time}에 초기화됩니다. ` : '') +
      '요금제는 월 $20부터이며, 모든 모델에 쓸 수 있는 기본 제공 사용량과 컴퓨터가 꺼져 있어도 계속 작동하는 클라우드 Hermes가 포함됩니다.',
    status: time => (time ? `무료 한도 도달 · ${time}에 초기화` : '무료 한도 도달'),
    viewPlans: '요금제 보기',
    sendWhenResets: '초기화되면 보내기',
    sendsAt: time => `${time}에 전송`,
    welcomeBack: '다시 오셨네요! 이전 프롬프트를 보낼까요?',
    sendPrompt: '이전 프롬프트 보내기'
  },
  billingBlock: {
    titleNous: 'Nous 크레딧 부족',
    titleProvider: provider => `크레딧 부족 — ${provider}`,
    fallbackMessage: '계정의 크레딧이 부족합니다. 계속하려면 크레딧을 충전하세요.',
    openBilling: '결제 관리 열기',
    addCredits: '크레딧 충전',
    dismiss: '닫기'
  },
  sendDiagnostics: {
    title: 'Nous에 진단 정보 보내기',
    privacyNotice:
      '진단 정보를 공개 붙여넣기 서비스가 아닌 Nous 내부 저장소에 업로드합니다. 시스템 정보(OS, 버전, 제공업체, 설정된 API 키 종류 — 키 값은 제외)와 에이전트·Hermes 서비스·데스크톱 로그 전체(각 최대 512KB)가 포함됩니다. 로그에는 대화 내용, 도구 출력, 파일 경로가 포함되어 있을 가능성이 높습니다. 비밀 정보는 업로드 전에 가려집니다. Nous 직원과 허용 목록에 등록된 Discord 운영자만 열람할 수 있으며, 14일 후 자동 삭제됩니다.',
    upload: '업로드',
    uploading: '업로드 중…',
    cancel: '취소',
    close: '닫기',
    copyLink: '링크 복사',
    uploadIdFallback: id => `보기 링크 없음 — 지원 문의용 업로드 ID: ${id}`,
    doneTitle: '진단 정보를 보냈습니다',
    doneDescription:
      '진단 정보를 비공개로 업로드했습니다. 지원 문의 스레드에 아래 링크를 공유하면 담당자가 로그를 확인할 수 있습니다.',
    failedTitle: '업로드 실패',
    failedHint:
      '터미널에서 `hermes debug share --nous`를 실행할 수도 있습니다. 업로드 없이 보고서를 출력하려면 `hermes debug share --local`을 실행하세요.',
    handoffLead: '다음 채널에서 문의를 이어가세요:',
    links: {
      github: 'GitHub 이슈',
      portal: 'Nous Portal 지원',
      discord: 'Discord'
    }
  },
  findInPage: {
    next: '다음 일치 항목',
    previous: '이전 일치 항목'
  },
  language: {
    label: '언어',
    description: '데스크톱 인터페이스의 언어를 선택하세요.',
    saving: '언어 설정 저장 중…',
    saveError: '언어 설정을 저장하지 못했습니다',
    switchTo: '언어 변경',
    searchPlaceholder: '언어 검색…',
    noResults: '일치하는 언어가 없습니다'
  },
  starmap: {
    title: '메모리 그래프',
    subtitle: (nodes, clusters) => `카테고리 ${clusters}개 · 스킬 ${nodes}개`,
    close: '메모리 그래프 닫기',
    refresh: '새로고침',
    memory: '메모리',
    filterAll: '전체',
    filterUsed: '사용됨',
    filterLearned: '학습됨',
    viewGraph: '그래프',
    loadFailed: '메모리 그래프를 불러오지 못했습니다',
    loading: '불러오는 중…',
    emptyTitle: '아직 학습한 내용이 없습니다',
    emptyDesc: 'Hermes가 작업을 위한 스킬과 메모리를 쌓으면 여기에 표시됩니다.',
    share: '지도 공유',
    shareHint:
      '코드를 복사하여 이 지도를 공유하거나 코드를 붙여넣어 불러오세요. 배치 정보만 포함되며 메모리나 스킬 본문은 포함되지 않습니다.',
    shareTitle: '지도 가져오기 / 내보내기',
    sharePlaceholder: '지도 코드 붙여넣기…',
    copy: '지도 코드 복사',
    copied: '복사됨!',
    importMap: '지도 가져오기',
    importBtn: '불러오기',
    importEmpty: '불러올 지도 코드를 붙여넣으세요.',
    importSuccess: nodes => `노드 ${nodes}개가 있는 지도를 불러왔습니다.`,
    importedBadge: '가져온 지도',
    resetToMine: '내 지도로 돌아가기'
  },
  gatewayGroupOpen: {
    opening: '그룹 대화 여는 중…',
    lookupFailed: '게이트웨이에서 이 그룹을 조회하지 못했습니다. 다시 시도하세요.',
    missing: '이 그룹 대화는 더 이상 없습니다.'
  },
  modelAssignment: {
    saveFailed: 'Hermes가 모델 변경을 저장하지 못했습니다.',
    confirmTitle: '모델 선택 경고',
    confirmDetail: "이 점을 감수할 수 있을 때만 '확인'을 누르세요.",
    confirmAction: '확인',
    declined: '데이터를 학습에 사용하는 모델이라는 경고에 동의하지 않아 모델 변경을 취소했습니다.'
  },
  artifactCard: {
    kind: {
      code: '코드',
      html: '인터랙티브 페이지',
      svg: '그래픽'
    },
    generating: lines => `생성 중… ${lines}줄`,
    versionBadge: count => `버전 ${count}개`,
    open: '열기'
  },
  artifactPreview: {
    versionOf: (current, total) => `전체 ${total}개 중 v${current}`,
    olderVersion: '이전 버전',
    newerVersion: '다음 버전',
    latest: '최신',
    copyContent: '내용 복사',
    download: '다운로드',
    openInBrowser: '브라우저에서 열기',
    openInBrowserFailed: '브라우저에서 열지 못했습니다',
    missingTitle: '아티팩트를 사용할 수 없습니다',
    missingBody: '이 항목은 더 이상 아티팩트에 없습니다.'
  },
  freeTier: {
    providerRowTitle: 'Nous · 무료 요금제',
    providerRowPitch: 'Nous 계정으로 로그인하면 더 많은 모델과 도구를 사용할 수 있습니다.',
    readyTitle: 'Hermes가 준비되었습니다.',
    readyCaption: '무료 · 커넥터 포함',
    begin: '시작',
    signInInstead: '대신 Nous 계정으로 로그인',
    otherProviders: '다른 제공업체',
    stripTitle: '이제 무료 Nous 모델과 커넥터를 사용할 수 있습니다.',
    stripBody: '모델 선택기를 열어 사용해 보거나 Nous 계정으로 로그인하세요.',
    openModelPicker: '모델 선택기 열기',
    dismiss: '닫기',
    providerName: 'Nous',
    statusLabel: model => `Nous \xB7 ${model}`,
    signIn: '로그인',
    signInHeading: 'Nous 계정으로 로그인하면 더 많은 모델과 도구를 사용할 수 있습니다.',
    settingUp: '무료 모델 설정 중…',
    finishInBrowser: '브라우저에서 완료하세요',
    doNotShare: '다른 사람과 공유하지 마세요.',
    openPageAgain: '페이지 다시 열기',
    waiting: '로그인 대기 중…',
    finishingHeading: '로그인 마무리 중…',
    finishingBody: '브라우저에서 승인되었습니다. 계정 토큰을 가져오는 중입니다.',
    signedInAsLabel: '로그인 계정',
    signedIn: '로그인했습니다.',
    completedBody: '이제 계정에서 모델과 도구를 사용할 수 있습니다.',
    reconnect: '다시 연결',
    openConnectors: '커넥터 열기',
    defaultModel: '기본 모델',
    change: '변경',
    done: '완료',
    notNow: '나중에',
    tryAgain: '다시 시도',
    didNotComplete: '로그인이 완료되지 않았습니다',
    timedOutHeading: '로그인 링크가 만료되었습니다',
    timedOutBody: '준비되면 언제든 다시 시작하세요. 계속 무료 Nous 서비스를 이용할 수 있습니다.',
    errorBody: '로그인이 완료되지 않았습니다. 준비되면 언제든 다시 시도하세요.',
    busyHeading: '거의 다 됐습니다',
    busyBody: wait =>
      `Nous 서비스가 혼잡해 Hermes가 로그인을 완료하지 못했습니다. ${koreanWait(wait)} 후에 다시 시도하세요. 그동안 세션은 그대로 유지됩니다.`,
    unreachableBody:
      'Hermes가 Nous 서비스에 연결하지 못해 로그인을 완료하지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요. 세션은 그대로 유지됩니다.',
    alreadySignedInHeading: '이미 로그인되어 있습니다.',
    alreadySignedInBody: '이 Hermes는 이미 Nous 계정으로 로그인되어 있습니다.',
    offer: {
      heading: 'Hermes를 계속 사용하세요',
      body: '현재 무료 제공량으로 이용하고 있습니다. Hermes를 계속 사용하면 곧 한도에 도달합니다. 무료 Nous 계정으로 로그인하면 더 많이 사용할 수 있습니다.',
      signIn: '로그인',
      notNow: '나중에'
    },
    setupFailed: {
      gateClosed:
        '이 버전의 Hermes는 Nous 계정 없이 시작할 수 없습니다. 로그인하거나 계정을 만드세요. 무료이며 1분이면 됩니다.',
      paused:
        '로그인 없이 Hermes를 사용하는 기능이 잠시 중지되었습니다. Hermes가 계속 확인합니다. 로그인은 무료이며 바로 시작할 수 있습니다.',
      rateLimited: wait =>
        `지금 시작하는 사용자가 많아 Hermes가 ${koreanWait(wait)} 후에 다시 시도합니다. 무료로 로그인하면 기다리지 않아도 됩니다.`,
      unreachable:
        'Hermes가 Nous 서비스에 연결하지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도하거나, 우선 다른 제공업체를 연결하세요.',
      serverError:
        'Nous 서비스에 일시적인 문제가 생겼습니다. 잠시 후 다시 시도하거나, 우선 다른 제공업체를 연결하세요.',
      powRequired:
        'Nous 서버가 작업 증명(proof of work)을 요구했지만 현재 에이전트에는 아직 구현되어 있지 않습니다. 계속하려면 로그인하거나 무료 Nous 계정을 만드세요.',
      locked: '로그인하지 않으면 계속할 수 없습니다. 계속하려면 로그인하거나 무료 Nous 계정을 만드세요.',
      generic: 'Hermes가 로그인 없이 무료 이용을 설정하지 못했습니다. 무료로 로그인하거나 다른 제공업체를 연결하세요.',
      signInBelow: '로그인은 무료입니다. 아래에서 Nous를 선택하세요.',
      tryAgain: '다시 시도',
      retrying: '다시 시도 중…'
    }
  },
  modelVisibility: {
    title: '모델',
    search: '모델 검색',
    noAuthenticatedProviders: '인증된 제공업체가 없습니다.',
    addProvider: '제공업체 추가…',
    addCustomModel: '사용자 지정 모델 추가',
    removeCustomModel: '사용자 지정 모델 제거',
    resetToDefaults: '기본값으로 초기화',
    resetConfirm: '모델 표시 설정을 기본값으로 초기화할까요?',
    resetDescription:
      '모델별 표시·숨김 설정이 지워지고 각 제공업체의 기본 목록이 복원됩니다. 직접 추가한 사용자 지정 모델은 유지되며 표시됩니다.',
    resetAction: '초기화'
  },
  interfaceMode: {
    title: '인터페이스 모드',
    hint: '표시되는 항목만 바뀌며, Hermes가 할 수 있는 일은 바뀌지 않습니다.',
    sessionNote:
      '간단 모드에서 설정한 값입니다. 여기서 바꾸면 이 세션에만 적용됩니다. 계속 유지하려면 고급 모드로 전환하세요.',
    simple: {
      label: '간단',
      description:
        'Hermes와 대화하는 데 집중합니다. 사이드바와 대화만 표시하고 터미널, 파일, 변경 내용 패널은 숨깁니다.'
    },
    advanced: {
      label: '고급',
      description: '개발자용입니다. 터미널, 파일, 변경 내용, 상태 표시줄, 레이아웃을 설정한 대로 표시합니다.'
    },
    actions: {
      switchToAdvanced: '고급 모드로 전환',
      switchToSimple: '간단 모드로 전환',
      currentlySimple: '현재 간단 모드',
      currentlyAdvanced: '현재 고급 모드'
    }
  },
  contextMenu: {
    link: {
      openInApp: '앱 내 브라우저에서 열기',
      openExternal: '외부 브라우저에서 열기',
      copyUrl: 'URL 복사',
      copyResolvedUrl: '실제 접속 URL 복사'
    },
    image: {
      copyImage: '이미지 복사',
      copyImageAddress: '이미지 주소 복사',
      saveImageAs: '이미지를 다른 이름으로 저장…'
    },
    edit: {
      cut: '잘라내기',
      paste: '붙여넣기',
      selectAll: '모두 선택',
      addToDictionary: '사전에 추가'
    },
    page: {
      copyPageUrl: '페이지 URL 복사',
      inspectElement: '요소 검사'
    }
  },
  tips: {
    close: '이 팁 다시 표시하지 않기',
    items: {
      'new-session': {
        title: '새로 시작',
        text: '새 대화에는 컨텍스트, 터미널, 작업 디렉터리가 따로 생깁니다.'
      },
      skills: {
        title: '한 번만 가르치세요',
        text: '스킬은 작업에 필요할 때 Hermes가 불러오는 지침 폴더입니다.'
      },
      messaging: {
        title: '자리를 비워도 내 Hermes와 함께',
        text: 'Telegram, Discord, Slack 등을 연결하여 같은 에이전트와 메모리를 사용하세요.'
      },
      artifacts: {
        title: 'Hermes가 만든 모든 것',
        text: '모든 세션의 이미지, 파일, 링크를 라이브러리에 모아 둡니다.'
      },
      cron: {
        title: '알아서 실행되는 작업',
        text: '예약 작업은 프롬프트를 매시간, 매일 밤 또는 cron 표현식에 따라 실행합니다.'
      },
      'command-palette': {
        title: '한곳에서 모두 찾기',
        text: '팔레트에서 세션, 설정, 스킬, 명령을 모두 찾을 수 있습니다.'
      },
      profiles: {
        title: '프로필은 서로 독립적입니다',
        text: 'Hermes마다 지침, 설정, 메모리, 세션이 따로 있습니다.'
      },
      'composer-mentions': {
        title: '첨부와 명령',
        text: '@를 입력하면 대화에 파일을 가져오고 /를 입력하면 명령을 실행합니다.'
      },
      'local-runtime-update': {
        title: '로컬 엔진 업데이트가 있습니다',
        text: '로컬 모델을 실행하는 엔진을 업데이트합니다. 진행 중인 로컬 요청이 중단될 수 있습니다.',
        action: '지금 업데이트'
      },
      'right-pane': {
        title: '작업 패널',
        text: '오른쪽에서 파일, 터미널, 변경 사항 검토, 앱 내 브라우저를 사용할 수 있습니다.'
      }
    }
  },
  pageDescriptions: {
    library: '에이전트가 만들거나 저장한 이미지, 파일, 링크를 한곳에서 확인합니다.',
    agent: '이 에이전트가 할 수 있는 일, 알고 있는 것, 스스로 작업하는 시점을 설정합니다.',
    providers: '에이전트가 사용하는 AI 서비스입니다. 계정으로 로그인하거나 키를 추가하세요.',
    toolsKeys: '에이전트가 웹 검색이나 음성 같은 외부 도구를 쓸 때 필요한 키입니다.',
    mainModel: '새 대화를 시작할 때 사용하는 모델, 실패했을 때 쓸 대체 모델, 추론 수준입니다.',
    behavior: '에이전트가 대화하는 방식과 대화에 표시하는 내용입니다.',
    projectsDiscovery: '에이전트가 작업하는 위치와 Hermes가 프로젝트를 찾는 폴더입니다.'
  },
  errors: {
    genericFailure: '문제가 발생했습니다',
    boundaryTitle: '화면에 오류가 발생했습니다',
    boundaryDesc: '예기치 않은 오류가 발생했습니다. 대화와 설정은 그대로 유지됩니다.',
    boundaryDetails: '세부 정보',
    sendDiagnostics: '진단 정보 보내기',
    reloadWindow: '창 새로고침',
    openLogs: '로그 열기'
  },
  ui: {
    search: {
      clear: '검색 지우기'
    },
    logs: {
      bottom: '로그 맨 아래',
      search: '로그 검색…',
      top: '로그 맨 위'
    },
    pagination: {
      label: '페이지 탐색',
      previous: '이전',
      previousAria: '이전 페이지로 이동',
      next: '다음',
      nextAria: '다음 페이지로 이동'
    },
    sidebar: {
      title: '사이드바',
      description: '모바일 사이드바를 표시합니다.',
      toggle: open => `사이드바 ${open ? '표시' : '숨기기'}`
    }
  }
} satisfies TranslationOverrides

export const ko = defineLocale(koOverrides)
