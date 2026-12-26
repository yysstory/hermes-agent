import type { TranslationOverrides } from './define-locale'
import { koreanTime, koreanWord } from './ko_format'

export const koConnections = {
  messaging: {
    sections: {
      setUp: '설정됨',
      notSetUp: '설정되지 않음'
    },
    manage: '관리',
    setUp: '설정',
    filter: '필터',
    filterShow: '표시',
    clearSearch: '검색 지우기',
    waitingChip: count => `${count}개 대기 중`,
    turnOn: name => `${name} 켜기`,
    noChanges: '저장할 변경 사항이 없습니다',
    emptyTitle: '메시징 플랫폼을 찾을 수 없습니다',
    emptyQuery: query => `“${query}” 검색어와 일치하는 플랫폼이 없습니다.`,
    emptyBody: '다른 검색어나 필터를 사용해 보세요.',
    catalog: {
      sectionTitle: '설치 가능',
      badges: {
        official: '공식',
        verified: '검증됨'
      },
      notInstalled: '설치되지 않음',
      intro: name =>
        `${name} 플랫폼은 Hermes 카탈로그의 플러그인으로 제공됩니다. 설치하면 바로 켜지고, 그다음 여기에 인증 정보를 입력할 수 있습니다.`,
      disclosure: '고지:',
      install: '설치',
      installing: '설치 중…',
      installed: name => `${name} 플러그인을 설치했습니다`,
      installedDetail: '연결하려면 인증 정보를 입력하세요.',
      installFailed: name => `${name} 플러그인을 설치하지 못했습니다`,
      lazyOff: '플러그인 자동 설치가 꺼져 있어(security.allow_lazy_installs) Hermes가 여기서 설치하지 않습니다.',
      runCommand: '터미널에서 설치하세요:'
    },
    search: '메시징 검색…',
    statusFilter: {
      all: '전체',
      bad: '오류',
      good: '연결됨',
      muted: '비활성',
      warn: '확인 필요'
    },
    loading: '메시징 플랫폼 불러오는 중…',
    loadFailed: '메시징 플랫폼을 불러오지 못했습니다',
    states: {
      connected: '연결됨',
      connecting: '연결 중',
      disabled: '꺼짐',
      fatal: '오류',
      gateway_stopped: '메시징 중지됨',
      not_configured: '설정 필요',
      pending_restart: '다시 시작 필요',
      retrying: '다시 시도 중',
      startup_failed: '시작 실패'
    },
    unknown: '알 수 없음',
    hintPendingRestart: '변경 사항을 적용하려면 상태 표시줄에서 게이트웨이를 재시작하세요.',
    sharedListenerUrl: '다음 주소에서 사용할 수 있습니다:',
    hintGatewayStopped: '연결하려면 상태 표시줄에서 게이트웨이를 시작하세요.',
    credentialsSet: '인증 정보 설정됨',
    needsSetup: '설정 필요',
    gatewayStopped: '메시징 게이트웨이 중지됨',
    getCredentials: '인증 정보 받기',
    openSetupGuide: '설정 가이드 열기',
    required: '필수',
    recommended: '권장',
    advanced: count => `고급(${count})`,
    noTokenNeeded: '이 플랫폼은 여기서 토큰을 입력할 필요가 없습니다. 위 설정 가이드를 따른 후 플랫폼을 켜세요.',
    enabled: '켜짐',
    disabled: '꺼짐',
    unsavedChanges: '저장하지 않은 변경 사항',
    saving: '저장 중…',
    saveChanges: '변경 사항 저장',
    saved: '저장됨',
    replaceValue: '현재 값 교체',
    openDocs: '문서 열기',
    clearField: key => `${key} 지우기`,
    clearConfirmTitle: key => `${key} 값을 지울까요?`,
    clearConfirmDesc: platform => `${platform} 설정에 저장된 이 값이 삭제됩니다. 복원하려면 다시 붙여넣으세요.`,
    addListEntry: '하나 더 추가',
    removeListEntry: '제거',
    listEntryPlaceholder: 'ID 입력',
    enableAria: name => `${name} 켜기`,
    disableAria: name => `${name} 끄기`,
    platformEnabled: platform => `${platform} 사용을 설정했습니다`,
    platformDisabled: platform => `${platform} 사용을 중지했습니다`,
    restartToApply: '이 변경 사항은 게이트웨이를 다시 시작하면 적용됩니다.',
    setupSaved: name => `${name} 설정을 저장했습니다`,
    restartToReconnect: '새 인증 정보는 게이트웨이를 다시 시작하면 적용됩니다.',
    appliedLive: '실행 중인 게이트웨이에 변경 사항을 적용했습니다.',
    connectingLive: '실행 중인 게이트웨이가 새 인증 정보로 연결하는 중입니다.',
    keyCleared: key => `${key} 값을 지웠습니다`,
    setupUpdated: name => `${name} 설정을 업데이트했습니다.`,
    failedUpdate: name => `${name} 설정을 변경하지 못했습니다`,
    failedSave: name => `${name} 설정을 저장하지 못했습니다`,
    failedClear: key => `${key} 값을 지우지 못했습니다`,
    pendingRequests: count => `대기 중인 요청(${count})`,
    pendingAria: count => `대기 중인 페어링 요청 ${count}개`,
    approvedUsers: count => `승인된 사용자(${count})`,
    approve: '승인',
    approving: '승인 중…',
    revoke: '권한 취소',
    revoking: '권한 취소 중…',
    revokeAria: name => `${name} 접근 권한 취소`,
    revokeTitle: '접근 권한 취소',
    revokeDesc: name => `${name}의 접근 권한이 취소되며 다음 메시지부터 승인된 사용자로 인식되지 않습니다.`,
    approvedUser: name => `${name} 사용자를 승인했습니다`,
    approvedHint: '다음 메시지부터 자동으로 인식됩니다.',
    revokedUser: name => `${name} 사용자의 권한을 취소했습니다`,
    failedApprove: name => `${name} 사용자를 승인하지 못했습니다`,
    failedRevoke: name => `${name} 사용자의 권한을 취소하지 못했습니다`,
    pairingLockedOut: '승인 실패 횟수가 너무 많아 이 플랫폼이 잠겼습니다. 나중에 다시 시도하세요.',
    waitingSince: minutes => (minutes < 1 ? '방금' : `${minutes}분 전`),
    restartNeeded: '저장했습니다. 메시징 설정을 적용하려면 게이트웨이를 다시 시작하세요.',
    restartNow: '지금 다시 시작',
    restarting: '다시 시작 중…',
    restartFailedManual: 'Hermes를 다시 시작하지 못해 메시징 설정이 적용되지 않았습니다',
    restartFailedManualDetail: "'다시 시작 재시도'를 눌러 보고, 그래도 실패하면 로그를 열어 진단 정보를 보내세요.",
    restartAgain: '다시 시작 재시도',
    openLogs: '로그 열기',
    relayLink: {
      title: 'Team Gateway',
      badge: '봇 토큰 필요 없음',
      intro: platform =>
        `${platform} 플랫폼은 공용 Hermes 봇을 통해 이 에이전트에 연결됩니다. ${platform} 계정을 봇에 연결한 뒤 봇에 메시지를 보내 에이전트와 대화하세요.`,
      link: platform => `${platform} 연결`,
      linkAnother: platform => `다른 ${platform} 계정 연결`,
      linkedAccounts: '연결된 계정',
      unlink: '연결 해제',
      unlinkFailed: '해당 계정의 연결을 해제하지 못했습니다',
      unlinkConfirmTitle: '이 계정의 연결을 해제할까요?',
      unlinkConfirmDesc: (account, platform) =>
        `${account} 계정은 다시 연결할 때까지 ${platform}에서 Hermes에 메시지를 보낼 수 없습니다.`,
      stepOpen: platform => `1. 휴대폰으로 코드를 스캔하거나 ${platform}에서 봇을 여세요.`,
      stepSend: '2. 연결하려는 계정에서 봇에 다음 메시지를 보내세요:',
      open: platform => `${platform} 열기`,
      copy: '메시지 복사',
      copied: '복사했습니다',
      copyFailed: command => `복사하지 못했습니다. 대신 직접 입력하세요: ${command}`,
      waiting: '봇이 메시지를 확인하기를 기다리는 중입니다. 코드는 한 번만 사용할 수 있습니다.',
      linked: platform => `${platform} 계정이 연결되었습니다. 봇에 메시지를 보내 에이전트와 대화하세요.`,
      expired: '사용하기 전에 코드가 만료되었습니다. 새 코드를 받아 다시 시도하세요.',
      refused: platform => `${platform}에서 연결을 거부했습니다. 새 코드를 받아 다시 시도하세요.`,
      qrAlt: platform => `공용 ${platform} 봇의 QR 코드`,
      managed: 'Team Gateway에서 관리',
      managedNote: platform =>
        `이 배포 환경에서는 Team Gateway가 메시지 전달을 맡으므로, Hermes가 시작할 때마다 ${platform} 직접 연결을 끕니다. 릴레이와 함께 실행하려면 Hermes 서비스의 환경 변수에 GATEWAY_RELAY_ALLOW_DIRECT_PLATFORMS=true를 설정하세요(직접 연결을 사용하면 인스턴스가 0으로 축소되지 않으며 메시지가 두 번 전달될 수 있습니다).`,
      managedIntro: '이 에이전트의 계정은 Nous Portal에서 연결합니다.',
      openPortal: 'Nous Portal에서 계정 연결',
      noNewAccount: platform =>
        `코드가 더 이상 유효하지 않으며 새 계정이 나타나지 않았습니다. ${platform} 계정이 목록에 없다면 새 코드를 받아 다시 시도하세요.`
    },
    telegramQr: {
      title: 'Telegram 봇 연결 방법 선택',
      subtitle: '두 방법 모두 직접 관리하는 봇을 연결하며, 인증 정보는 이 Hermes 설치본에만 저장됩니다.',
      quickSetup: '빠른 설정',
      recommended: '권장',
      quickHelp:
        'QR 코드를 스캔하고 Telegram에서 확인하세요. Hermes가 봇을 만들고 Telegram 사용자 ID를 자동으로 감지합니다.',
      createWithQr: 'QR로 만들기',
      starting: '시작 중…',
      replaceWarning:
        'Telegram 인증 정보가 이미 설정되어 있습니다. 새 QR 설정이나 봇 토큰을 저장하면 현재 봇이 교체됩니다.',
      scanHint: '휴대폰의 Telegram 앱으로 스캔하거나 이 컴퓨터에서 링크를 여세요.',
      waiting: 'Telegram 응답 대기 중…',
      expiresIn: time => `${koreanTime(time)} 후 만료`,
      expired: '만료',
      openTelegram: 'Telegram 열기',
      ready: '봇을 만들었습니다',
      allowedUsers: '허용된 사용자',
      ownerDetected: '소유자 감지됨',
      addAtLeastOne: 'Telegram 사용자 ID를 하나 이상 추가하세요.',
      userIdPlaceholder: 'Telegram 사용자 ID',
      add: '추가',
      numericOnly: '허용할 Telegram 사용자 ID는 숫자여야 합니다.',
      saveAndRestart: '저장 후 다시 시작',
      applying: '저장 중…',
      pairingExpired: 'Telegram 페어링이 만료되었습니다. 새 QR 설정을 시작해 다시 시도하세요.',
      stillWaiting: detail => `아직 Telegram 응답 대기 중입니다. 오류가 발생해 다시 시도합니다: ${detail}`,
      savedRestarting: 'Telegram 설정을 저장했습니다. 게이트웨이 다시 시작 중…',
      savedRestartFailed: detail => `Telegram 설정을 저장했지만 게이트웨이를 다시 시작하지 못했습니다${detail}`
    },
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: '봇 토큰',
        help: '@BotFather로 봇을 만든 다음 발급받은 토큰을 붙여넣으세요.',
        placeholder: 'Telegram 봇 토큰 붙여넣기'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: '허용된 Telegram 사용자 ID',
        help: '권장 사항입니다. @userinfobot에서 확인한 숫자 ID를 한 칸에 하나씩 입력하세요. 설정하지 않으면 모르는 사람이 보낸 메시지에도 봇이 페어링 코드로 답합니다. 승인하기 전에는 그 사람이 봇과 대화할 수 없습니다.'
      },
      TELEGRAM_PROXY: {
        label: '프록시 URL',
        help: 'Telegram이 차단된 네트워크에서만 필요합니다.'
      },
      DISCORD_BOT_TOKEN: {
        label: '봇 토큰',
        help: 'Discord Developer Portal에서 애플리케이션을 만들고 봇을 추가한 후 토큰을 붙여넣으세요.'
      },
      DISCORD_ALLOWED_USERS: {
        label: '허용된 Discord 사용자 ID',
        help: '권장 사항입니다. Discord 사용자 ID를 한 칸에 하나씩 입력하세요.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: '답장 방식',
        help: 'first, all 또는 off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: '모든 Discord 사용자 허용',
        help: '개발 전용입니다. true로 설정하면 허용 목록 없이 누구나 봇에 DM을 보낼 수 있습니다.'
      },
      DISCORD_HOME_CHANNEL: {
        label: '기본 채널 ID',
        help: '봇이 먼저 보내는 메시지(예약 작업 결과, 알림 등)를 받을 채널입니다.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: '기본 채널 이름',
        help: '로그와 상태 출력에 표시할 기본 채널 이름입니다.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: '모든 iMessage 사용자 허용',
        help: 'true로 설정하면 BlueBubbles 허용 목록을 확인하지 않습니다.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: '모든 Mattermost 사용자 허용'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: '기본 채널'
      },
      QQ_ALLOW_ALL_USERS: {
        label: '모든 QQ 사용자 허용'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ 기본 채널',
        help: '예약 작업 결과를 전송할 기본 채널 또는 그룹입니다.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ 기본 채널 이름'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack 봇 토큰',
        help: 'Slack 앱을 설치한 후 OAuth & Permissions의 봇 토큰을 사용하세요.',
        placeholder: 'Slack 봇 토큰 붙여넣기'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack 앱 토큰',
        help: 'Socket Mode에 필요한 앱 수준 토큰을 사용하세요.',
        placeholder: 'Slack 앱 토큰 붙여넣기'
      },
      SLACK_ALLOWED_USERS: {
        label: '허용된 Slack 사용자 ID',
        help: '권장 사항입니다. Slack 사용자 ID를 한 칸에 하나씩 입력하세요.'
      },
      MATTERMOST_URL: {
        label: '서버 URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: '봇 토큰'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: '허용된 사용자 ID',
        help: '권장 사항입니다. Mattermost 사용자 ID를 한 칸에 하나씩 입력하세요.'
      },
      MATRIX_HOMESERVER: {
        label: '홈서버 URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: '액세스 토큰'
      },
      MATRIX_USER_ID: {
        label: '봇 사용자 ID',
        placeholder: '@hermes:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: '허용된 Matrix 사용자 ID',
        help: '권장 사항입니다. @user:server 형식의 사용자 ID를 한 칸에 하나씩 입력하세요.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal 브리지 URL',
        placeholder: 'http://127.0.0.1:8080',
        help: '실행 중인 signal-cli REST 브리지의 URL입니다.'
      },
      SIGNAL_ACCOUNT: {
        label: '전화번호',
        help: 'signal-cli 브리지에 등록한 번호입니다.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: '허용된 Signal 사용자',
        help: '권장 사항입니다. Signal 식별자를 한 칸에 하나씩 입력하세요.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp 브리지 켜기',
        help: '이 플랫폼을 켜거나 끄면 자동으로 설정됩니다. 필요한 경우에만 변경하세요.'
      },
      WHATSAPP_MODE: {
        label: '브리지 모드'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: '허용된 WhatsApp 사용자',
        help: '권장 사항입니다. 전화번호 또는 WhatsApp ID를 한 칸에 하나씩 입력하세요.'
      }
    }
  },
  connectorsPage: {
    title: '커넥터',
    searchPlaceholder: count => `앱 ${count}개 검색`,
    filterCategory: '카테고리',
    categoryAll: '모든 카테고리',
    uncategorised: '미분류',
    residencyLocal: '로컬 서버',
    segment: {
      all: '전체',
      available: '사용 가능',
      connected: '연결됨',
      off: '꺼짐'
    },
    group: {
      connected: '연결됨',
      connectedNote: '끊어진 연결이 먼저 표시됩니다.',
      available: '사용 가능',
      off: '꺼짐',
      offNote: '로그인 정보는 유지됩니다.'
    },
    card: {
      kindManaged: '관리형',
      kindCustom: 'MCP · 사용자 지정',
      kindPlugin: plugin => `MCP · 플러그인 ${plugin}`,
      inCatalog: 'Hermes 카탈로그에 있음',
      open: name => `${name} 열기`,
      turnServerOn: name => `${name} 켜기`,
      turnServerOff: name => `${name} 끄기`,
      state: {
        accessExpired: '접근 권한 만료',
        available: '사용 가능',
        connected: '연결됨',
        connecting: '연결 중',
        connectionUnknown: '상태 알 수 없음',
        couldNotConnect: '연결 실패',
        offByYourOrganisation: '조직에서 꺼 둠',
        offForYou: '내 계정에서 꺼짐',
        serverConnecting: '연결 중…',
        serverError: '오류',
        serverNeedsAuth: '인증 필요',
        serverOff: '꺼짐',
        serverOn: '켜짐',
        serverOnUnused: '켜짐, 미사용'
      },
      fact: {
        tools: count => `도구 ${count}개`,
        toolsOff: count => `도구 ${count}개 꺼짐`,
        toolsOn: count => `도구 ${count}개 켜짐`,
        toolsSomeOn: (total, on) => `도구 ${total}개 중 ${on}개 켜짐`
      },
      verb: {
        authenticate: '인증',
        connect: '연결',
        openLogs: '로그 열기',
        reconnect: '다시 연결',
        stopWaiting: '대기 중지',
        tryAgain: '다시 시도',
        turnBackOn: '다시 켜기'
      },
      reason: {
        finishSignIn: '브라우저에서 로그인을 완료하세요.',
        reconnect: '이 앱을 계속 사용하려면 다시 연결하세요.',
        serverError: '서버가 연결을 거부했습니다.',
        serverNeedsAuth: '이 서버의 응답을 받으려면 로그인하세요.'
      }
    },
    page: {
      loading: '카탈로그와 로컬 서버를 읽는 중',
      emptyTitle: '아직 앱이 없습니다. 서버를 추가해 시작하세요.',
      noMatchTitle: '일치하는 앱이 없습니다',
      noMatchBody: '일치하는 항목이 없습니다. MCP 서버를 직접 추가해 Hermes가 사용할 도구를 늘려 보세요.',
      clearSearch: '검색 지우기',
      hostedFailedTitle: '호스팅된 앱에 연결하지 못했습니다.',
      hostedFailedBody: '로컬 서버는 영향을 받지 않고 계속 실행 중입니다. 꺼진 항목은 없습니다.',
      retry: '다시 시도',
      matchesElsewhere: count => `다른 그룹에 일치하는 항목이 ${count}개 더 있습니다.`,
      showAllMatches: '전체 검색 결과 보기',
      segmentNoMatch: segment => `'${segment}'에는 일치하는 항목이 없어 전체 검색 결과를 표시합니다.`,
      freeTierNote: '로그인하기 전까지 연결은 Hermes를 실행 중인 컴퓨터에만 유지됩니다.',
      signInLine: '관리형 앱을 사용하려면 Nous에 로그인하세요.',
      signIn: '로그인',
      managedUnavailable: '이 계정에서는 아직 관리형 앱을 사용할 수 없습니다.',
      writeFailed: '변경 사항을 저장하지 못했습니다.',
      refreshFailed: '도구 목록을 새로고침하지 못했습니다.',
      disconnectNoAccount: '연결을 해제할 계정이 없습니다. 페이지를 새로고침한 뒤 다시 시도하세요.',
      disconnectRefused:
        'Nous에서 지금 이 로그인 정보를 제거하지 못했습니다. 대신 스위치로 앱을 끄거나 나중에 다시 시도하세요.'
    },
    add: {
      action: '직접 추가',
      title: '사용자 지정 MCP 연결',
      hint: 'mcp.json에 새 항목 하나를 추가합니다',
      pasteLabel: '명령이나 코드 조각 붙여넣기',
      pastePlaceholder: 'npx -y @modelcontextprotocol/server-filesystem /path/to/dir',
      pasteNoMatch: '서버로 인식할 수 있는 내용이 없습니다. 아래 항목을 직접 입력하세요.',
      name: '이름',
      nameTaken: '이미 사용 중인 이름입니다.',
      type: '유형',
      typeStdio: 'STDIO',
      typeHttp: 'Streamable HTTP',
      command: '실행 명령',
      args: '인수',
      addArg: '+ 인수 추가',
      envVars: '환경 변수',
      addEnvVar: '+ 환경 변수 추가',
      passthrough: '환경 변수 전달',
      addPassthrough: '+ 변수 추가',
      cwd: '작업 디렉터리',
      url: 'URL',
      headers: '헤더',
      addHeader: '+ 헤더 추가',
      auth: '인증',
      authNone: '없음',
      authOauth: 'OAuth',
      authBearer: 'Bearer 토큰',
      keyPlaceholder: 'KEY',
      valuePlaceholder: '값',
      removeRow: '이 행 제거',
      editJson: 'mcp.json 편집',
      saveFailed: '서버를 저장하지 못했습니다.'
    },
    dialog: {
      disconnect: '연결 해제',
      disconnectTitle: name => `${name} 연결을 해제할까요?`,
      disconnectBody:
        '이 Hermes뿐 아니라 같은 Nous 계정을 사용하는 모든 Hermes에서 계정 연결이 해제됩니다. 언제든 다시 연결할 수 있습니다.',
      menuRefreshTools: '도구 새로고침',
      moreActions: '추가 작업',
      removeServerTitle: name => `${name} 서버를 제거할까요?`,
      removeServerBody: 'mcp.json에서 해당 항목만 제거됩니다. 다른 것은 삭제되지 않습니다.',
      appSwitch: name => `Hermes의 ${name} 사용 허용`,
      providedByPlugin: plugin => `${plugin} 플러그인에서 제공`,
      openPlugins: '플러그인 탭 열기',
      nousLine: 'Nous 앱 연결은 프로필이 아니라 계정에 저장됩니다.',
      rulesReadOnly: '지금은 규칙을 변경할 수 없습니다.',
      rulesAppOff: name => `도구를 변경하려면 ${name} 앱을 켜세요.`,
      rulesSignIn: '여기서 Hermes가 할 수 있는 작업을 변경하려면 로그인하세요.',
      orgNote: count => `조직에서 도구 ${count}개를 껐습니다.`,
      orgLink: '커넥터 관리 페이지 열기',
      connectEnded: '로그인이 완료되지 않았습니다.',
      connectOpenAgain: '링크 다시 열기',
      tokensPerCall: '토큰 / 호출',
      usesPerMonth: '회 / 30일',
      advanced: '고급',
      advancedHint: 'mcp.json 항목과 로그'
    },
    accounts: {
      heading: '계정',
      count: count => `계정 ${count}개`,
      addAnother: '다른 계정 추가',
      aliasLabel: '계정 이름',
      aliasHint: '영문 소문자, 숫자, 대시로 최대 32자입니다. 예: work, home.',
      aliasInvalid: '영문 소문자, 숫자, 대시만 쓰고 영문자나 숫자로 시작하세요.',
      aliasTaken: '이미 사용 중인 이름입니다.',
      add: '연결',
      rename: '이름 변경',
      renameLabel: name => `${name}의 새 이름`,
      renameGone: '이 계정이 더 이상 없습니다. 제거되었거나 다시 연결하면서 교체되었습니다.',
      remove: '제거',
      removeTitle: (app, name) => `${name} ${app} 계정을 제거할까요?`,
      removeBody:
        '이 Hermes뿐 아니라 같은 Nous 계정을 사용하는 모든 Hermes에서 연결된 계정이 제거됩니다. 다른 계정은 연결된 상태로 유지됩니다.',
      retiredCount: count => `${count}개 교체됨`,
      status: {
        expired: '접근 권한 만료',
        failed: '연결 실패',
        inactive: '비활성',
        pending: '로그인 대기 중',
        retired: '다시 연결하면서 교체됨',
        revoked: '접근 권한 취소됨'
      }
    },
    tools: {
      title: '도구',
      summaryTitle: name => `Hermes가 ${name}에서 할 수 있는 작업`,
      summaryPreviewTitle: name => `연결하면 Hermes가 ${name}에서 할 수 있는 작업`,
      summaryCount: count => `도구 ${count}개`,
      summaryAllTools: '모든 도구',
      summaryOther: '기타',
      allToolsSwitch: '모든 도구 켜기/끄기',
      summaryAllOn: '모두 켜짐',
      summarySomeOn: (on, total) => `${total}개 중 ${on}개 켜짐`,
      summaryOff: '꺼짐',
      showAllTools: count => `도구 ${count}개 모두 보기`,
      showSummary: '요약 보기',
      facetSwitch: facet => `${facet} 도구 켜기/끄기`,
      moreHints: count => `+${count}`,
      staleSignIn: '최신 도구 목록을 보려면 로그인하세요.',
      searchCountPlaceholder: count => `도구 ${count}개 검색`,
      toolList: name => `${name} 도구`,
      categorySelect: count => `카테고리 ${count}개`,
      showDeprecated: count => `지원 중단된 ${count}개 표시`,
      hideDeprecated: count => `지원 중단된 ${count}개 숨기기`,
      quickReadOnly: '읽기 전용',
      quickNoDestructive: '되돌릴 수 없는 작업 끄기',
      quickEverythingOn: '모두 켜기',
      lockedHint: '조직에서 꺼 둠',
      turnToolOn: tool => `${tool} 켜기`,
      turnToolOff: tool => `${tool} 끄기`,
      showDetails: tool => `${tool} 설명 표시`,
      hideDetails: tool => `${tool} 설명 숨기기`,
      noMatch: '이 필터와 일치하는 도구가 없습니다.',
      loading: '도구 목록 읽는 중',
      unavailableLine: '도구 목록을 볼 수 없습니다.',
      needsAuthTitle: name => `도구 목록을 보려면 ${name}에 로그인하세요.`,
      needsAuthBody: '로그인 정보는 Hermes를 실행 중인 컴퓨터에만 남으며 외부로 나가지 않습니다.',
      retry: '다시 시도',
      goneTitle: name => `${name} 앱이 카탈로그에서 빠졌습니다.`,
      goneBody:
        'Hermes가 더 이상 이 앱의 도구를 호출할 수 없습니다. 직접 제거할 때까지 행은 그대로 남아 있어 갑자기 사라지는 항목은 없습니다.',
      remove: '제거',
      offTitle: name => `${name} 서버가 꺼져 있습니다.`,
      offBody: '제공되는 도구를 보려면 서버를 켜세요.',
      signedOutTitle: '도구 목록을 보려면 Nous에 로그인하세요.',
      signedOutBody: '로컬 서버는 영향을 받지 않습니다.',
      conflictTitle: '편집하는 동안 다른 사람이 이 규칙을 변경했습니다.',
      conflictBody: (theyOff, theyOn) => {
        const kept = '내 편집 내용은 화면에 그대로 있으며, 아무것도 저장되지 않았습니다.'

        if (theyOff > 0 && theyOn > 0) {
          return `상대방이 내가 켜 둔 도구 ${theyOff}개를 끄고, 내가 끈 도구 ${theyOn}개를 켜 두었습니다. ${kept}`
        }

        if (theyOff > 0) {
          return `상대방이 내가 켜 둔 도구 ${theyOff}개를 껐습니다. ${kept}`
        }

        if (theyOn > 0) {
          return `상대방이 내가 끈 도구 ${theyOn}개를 켜 두었습니다. ${kept}`
        }

        return kept
      },
      conflictReload: '상대방 버전 다시 불러오기',
      conflictSave: '내 버전으로 덮어쓰기',
      saveFailed: '도구 규칙을 저장하지 못했습니다.',
      footerDirty: (off, backOn) => {
        if (!backOn) {
          return `도구 ${off}개 끔`
        }
        return off ? `도구 ${off}개 끔, ${backOn}개 다시 켬` : `도구 ${backOn}개 다시 켬`
      },
      discard: '변경 사항 버리기',
      save: '변경 사항 저장',
      saving: '저장 중…'
    },
    vocabulary: {
      facetRead: {
        label: '읽기',
        long: '이 앱의 데이터를 읽기만 하고 아무것도 변경하지 않습니다.'
      },
      facetWrite: {
        label: '쓰기',
        long: '이 앱에서 항목을 만들거나 변경합니다.'
      },
      facetDestructive: {
        label: '되돌릴 수 없는 작업',
        long: '이 앱의 항목을 영구적으로 삭제할 수 있습니다.'
      },
      facetUnclassified: {
        label: '영향 알 수 없음',
        long: '앱이 이 도구의 동작을 밝히지 않았습니다.'
      },
      hintReadOnly: {
        label: '읽기 전용',
        long: '이 도구는 읽기만 한다고 명시되어 있습니다.'
      },
      hintCreate: {
        label: '만들기',
        long: '새 항목을 만듭니다.'
      },
      hintUpdate: {
        label: '수정',
        long: '기존 항목을 변경합니다.'
      },
      hintDelete: {
        label: '삭제',
        long: '항목을 삭제합니다.'
      },
      hintDestructive: {
        label: '되돌릴 수 없는 작업',
        long: '이 도구로 인한 변경은 여기서 되돌릴 수 없습니다.'
      },
      hintIdempotent: {
        label: '반복 가능',
        long: '두 번 실행해도 한 번 실행한 것과 결과가 같습니다.'
      },
      hintOpenWorld: {
        label: '외부',
        long: '이 앱 외부의 대상에 접근합니다.'
      }
    }
  },
  connectors: {
    title: '앱 연결',
    connect: '연결',
    skip: '나중에',
    skipRemaining: '나머지 건너뛰기',
    cancel: '대기 중지',
    retry: '다시 시도',
    grant: '다시 연결',
    connected: '연결됨',
    checking: '앱 확인 중…',
    notConnected: '연결되지 않음',
    skipped: '건너뜀',
    disabled: '사용할 수 없음',
    failed: '연결 실패',
    needsAuth: '접근 권한 만료',
    opening: '로그인 화면 여는 중…',
    waiting: '브라우저에서 완료 대기 중…',
    timeout: '아직 권한 허용 대기 중입니다.',
    refresh: '상태 새로고침',
    connectError: '권한 허용을 시작하지 못했습니다. 다시 시도하세요.',
    connectErrorFor: app => `${app} 권한 허용을 시작하지 못했습니다`,
    unavailable: '이 세션에서는 커넥터를 사용할 수 없습니다.',
    ownerMissing: '연결을 관리하려면 이 대화를 다시 여세요.',
    search: '앱 찾기',
    empty: '일치하는 앱이 없습니다',
    disclaimer: '연결은 선택 사항입니다. Hermes가 사용할 앱만 권한을 허용하세요.',
    execution: '커넥터 도구',
    setup: server => `${server} 설정`,
    openInBrowser: '브라우저에서 열기',
    setupCancel: '취소',
    authorizedToolsUnavailable: '권한이 허용되었지만 도구를 사용할 수 없습니다.',
    required: '필수',
    namedAccount: (app, alias) => `Hermes가 이 ${app} 계정에 붙인 이름은 ${alias}입니다.`,
    renameAccount: '이름 변경',
    directory: {
      suggested: '추천',
      allApps: '모든 앱',
      receiptConnected: apps => `연결됨: ${apps}`,
      receiptNone: '새로 연결된 앱이 없습니다',
      receiptTimedOut: '10분이 지나 닫혔습니다',
      finishInBrowser: '브라우저에서 완료하세요',
      signInFailed: '연결하지 못했습니다. 클릭해 다시 시도하세요.'
    }
  },
  webhooks: {
    search: '웹훅 검색…',
    loading: '웹훅 불러오는 중…',
    loadFailed: '웹훅을 불러오지 못했습니다',
    subscriptions: count => `구독(${count})`,
    hint: '수신기가 실행 중이면 구독 변경 사항이 즉시 반영됩니다. 꺼진 구독은 수신 이벤트를 거부합니다.',
    empty: '아직 웹훅 구독이 없습니다.',
    disabledTitle: '웹훅 수신기 꺼짐',
    disabledBody:
      '웹훅은 메시징 채널과 별개로 작동합니다. 외부에서 보내는 HTTP 이벤트를 받으려면 여기서 켜세요. 메시징 채널은 구독 결과를 Telegram, Discord, Slack 등의 채널로 전달할 때만 필요합니다.',
    enable: '웹훅 켜기',
    enabling: '켜는 중…',
    enabled: name => `켜짐: “${name}”`,
    disabled: name => `꺼짐: “${name}”`,
    enableRow: '켜기',
    disableRow: '끄기',
    delete: '삭제',
    deleting: '삭제 중…',
    deleted: '웹훅을 삭제했습니다',
    deleteTitle: '웹훅 삭제',
    deleteDescPrefix: '',
    deleteDescSuffix: ' 항목을 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다.',
    deleteFailed: name => `“${name}” 웹훅을 삭제하지 못했습니다`,
    toggleFailed: (name, enabled) => `“${name}” 웹훅을 ${enabled ? '켜지' : '끄지'} 못했습니다`,
    newSubscription: '새 구독',
    restarting: '게이트웨이 다시 시작 중…',
    restartNeeded: '웹훅이 켜졌습니다. 이벤트를 받으려면 게이트웨이를 다시 시작하세요.',
    restartGateway: '게이트웨이 다시 시작',
    restartingGateway: '다시 시작 중…',
    restartFailed: detail => `게이트웨이를 다시 시작하지 못했습니다${detail}`,
    enabledRestarting: '웹훅을 켰습니다. 게이트웨이 다시 시작 중…',
    all: '(전체)',
    deliverOnly: '전달만',
    createdTitle: '구독을 만들었습니다',
    createdSecretHint: '비밀 값은 한 번만 표시됩니다. 지금 복사하세요.',
    webhookUrl: '웹훅 URL',
    secretOnce: '비밀 값(한 번만 표시)',
    done: '완료',
    fieldName: '이름',
    fieldNamePlaceholder: '예: github-push',
    fieldDescription: '설명',
    fieldDescriptionPlaceholder: '이 웹훅의 역할(선택 사항)',
    fieldEvents: '이벤트',
    fieldEventsPlaceholder: '쉼표로 구분. 비워 두면 전체 선택',
    fieldSkills: '스킬',
    fieldSkillsPlaceholder: '쉼표로 구분한 스킬 이름(선택 사항)',
    fieldDeliver: '전달 대상',
    fieldDeliverOnly: '데이터만 전달',
    fieldSignature: '서명',
    fieldSignatureHint:
      '이 경로는 이 서명 방식만 허용합니다. GitHub, GitLab, Linear에서 보내는 웹훅은 각각 해당 방식을 선택해야 합니다.',
    signatureOptions: {
      generic: '일반(타임스탬프 포함)',
      github: 'GitHub',
      gitlab: 'GitLab',
      linear: 'Linear'
    },
    fieldPrompt: '프롬프트',
    fieldPromptPlaceholder: '이 웹훅이 호출될 때 에이전트에게 전달할 지침(선택 사항)',
    nameRequired: '이름을 입력하세요',
    create: '만들기',
    creating: '만드는 중…',
    created: '만들었습니다',
    createFailed: detail => (detail ? `만들지 못했습니다: ${detail}` : '웹훅을 만들지 못했습니다'),
    copy: '복사',
    deliverOptions: {
      log: '로그',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: '이메일',
      github_comment: 'GitHub 댓글'
    }
  },
  catalog: {
    add: '추가',
    added: '추가됨',
    discover: '둘러보기',
    featured: '추천',
    explorePlugins: '플러그인 둘러보기',
    exploreSkills: '스킬 둘러보기',
    mostStarred: '별표 많은 순',
    newest: '최신 등록순',
    recentlyUpdated: '최근 업데이트순',
    mostUsed: '많이 사용한 순',
    relevance: '관련도순',
    updateAvailable: '업데이트',
    updatesAvailable: count => `업데이트 · ${count}`,
    alphabetical: '이름순',
    sortBy: '정렬 기준',
    seeAll: '모두 보기',
    related: '비슷한 항목',
    tags: '태그',
    screenshots: '스크린샷',
    listView: '목록 보기',
    cardView: '카드 보기',
    installTitle: name => `“${name}” 스킬을 설치할까요?`,
    installDescription: '이 스킬은 새 세션부터 사용할 수 있습니다. 신뢰하는 출처에서만 설치하세요.',
    installTo: '설치 위치',
    thisComputer: '이 컴퓨터',
    installing: '설치 중…',
    installComplete: name => `“${name}” 설치를 완료했습니다`,
    destinationChanged: '설치 위치가 바뀌었습니다. 이 창을 닫고 설치 링크를 다시 여세요.',
    install: '설치',
    installed: '설치됨',
    searchSkills: '스킬 검색',
    searchCategories: '카테고리 검색',
    noCategoryMatches: query => `“${query}” 검색어와 일치하는 카테고리가 없습니다.`,
    clearSearch: '검색 지우기',
    showAllCategories: count => `${count}개 모두 보기`,
    searchPlugins: '플러그인 검색',
    allSources: '모든 출처',
    allCategories: '모든 카테고리',
    about: '소개',
    author: '제작자',
    source: '출처',
    category: '카테고리',
    version: '버전',
    platforms: '플랫폼',
    requires: '필수 조건',
    tools: '도구',
    hooks: '훅',
    middleware: '미들웨어',
    commands: '명령',
    license: '라이선스',
    addedDate: '등록일',
    updatedDate: '업데이트일',
    repository: '저장소',
    documentation: '문서',
    noResults: '일치하는 항목이 없습니다',
    tryAnother: '다른 검색어를 입력하거나 필터를 지워 보세요.',
    clearFilters: '필터 지우기',
    filters: '필터',
    filtersActive: count => `필터(${count}개 적용 중)`,
    sortedBy: label => `정렬: ${label}`,
    updatesFilter: count => `업데이트 ${count}`,
    updateAllCount: count => `모두 업데이트(${count})`,
    loadFailed: '카탈로그를 불러오지 못했습니다',
    retry: '다시 시도',
    more: '더 보기',
    pinned: '검토한 커밋',
    snapshotHint: 'Hermes 카탈로그의 정보입니다. 둘러보는 동안 원본 저장소에 접속하지 않습니다.',
    installHint: '설치 전에 출처를 검토하세요. 변경 사항은 새 세션부터 적용됩니다.',
    results: count => `결과 ${count}개`,
    back: '결과로 돌아가기',
    tier: '등급',
    previousSlide: '이전 추천',
    nextSlide: '다음 추천',
    slideOf: (index, count) => `${count}개 중 ${index}번째`,
    tierLabels: {
      official: '공식',
      verified: '검증됨',
      community: '커뮤니티'
    },
    tiers: {
      official: {
        title: '공식 플러그인',
        blurb: 'Nous Research에서 만들고 관리합니다.'
      },
      verified: {
        title: '검증된 플러그인',
        blurb: '연동 서비스의 운영사가 만들고 Nous가 검증했습니다.'
      }
    },
    moreToExplore: '더 둘러보기',
    moreToExploreBlurb: '항목이 적은 카테고리를 한곳에 모았습니다.',
    skillsFor: category => `${category} 관련 스킬입니다.`,
    discoverKind: kind => `${kind} 둘러보기`,
    developer: {
      heading: '개발자 모드',
      title: 'Hermes용으로 개발하기',
      pitch: '도구, 커넥터, 플러그인 또는 Mod를 만드셨나요?',
      pitchFollowUp: '만들고 싶은데 방법을 모르시나요?',
      submit: 'Mod 제출',
      docs: '개발자 문서'
    },
    provider: {
      review: action => `${action} 검토`,
      confirm: action => `${action} 진행`,
      actions: {
        install: '설치',
        update: '업데이트',
        uninstall: '제거'
      },
      managed:
        '이 출처에서 설치했습니다. 업데이트와 제거는 먼저 검토한 뒤 진행되며, 직접 수정한 내용을 어떻게 처리할지는 출처가 정합니다.',
      loading: '출처 불러오는 중…',
      empty: '이 출처에는 일치하는 스킬이 없습니다.',
      signIn: '이 출처를 둘러보려면 출처를 제공하는 플러그인에서 로그인하세요.',
      unavailable: '이 출처를 사용할 수 없습니다. 로컬 스킬은 그대로 유지됩니다.',
      incomplete: '검토 내용이 완전하지 않거나 이 출처의 정책에서 허용하지 않아 진행할 수 없습니다.',
      changed: '이 검토 내용은 더 이상 최신이 아닙니다. 창을 닫고 검토를 다시 시작하세요.',
      unknown: '아직 결과를 알 수 없습니다. 다른 작업을 시작하기 전에 원래 작업을 재개하세요.',
      recover: '원래 작업 재개',
      setup: '설정 방법 안내입니다. 진행해도 아래 단계가 자동으로 실행되지는 않습니다.',
      more: source => `${source}에서 더 불러오기`,
      scanVerdict: '보안 검사 결과',
      verdicts: {
        safe: '안전',
        caution: '주의',
        dangerous: '위험',
        unknown: '알 수 없음'
      },
      preview: '스킬 미리보기',
      status: {
        not_installed: '설치되지 않음',
        installed: '설치됨',
        removed: '이 출처를 거치지 않고 제거됨',
        unmanaged_local: '출처에서 관리하지 않는 로컬 사본',
        pending: '작업이 아직 끝나지 않음',
        unavailable: '출처를 사용할 수 없음',
        unknown: '결과를 알 수 없음',
        completed: '완료',
        failed: '작업이 거부됨'
      }
    },
    toolsets: {
      mostUsed: '자주 사용하는 도구 모음',
      mostUsedBlurb: '이 프로필이 가장 자주 사용하는 도구 모음입니다.',
      essentials: '필수 도구',
      essentialsBlurb: '일상적인 Hermes 작업에 쓰는 도구입니다.',
      toolCount: count => `도구 ${count}개`,
      callCount: (count, _calls) => `${count}회 호출`,
      themes: {
        work: {
          label: '탐색, 작업, 자동화',
          blurb: '브라우저와 데스크톱을 제어하고, 파일을 편집하고, 코드를 실행하고, 작업을 예약합니다.'
        },
        create: {
          label: '보고, 듣고, 만들기',
          blurb: '이미지와 영상을 보고, 음성을 텍스트로 변환하고, 미디어를 생성합니다.'
        },
        recall: {
          label: '메모리와 지식',
          blurb: 'Hermes가 기억하는 내용과 검색할 수 있는 스킬 및 기록입니다.'
        },
        connect: {
          label: '연결과 소통',
          blurb: '계정, 다른 에이전트, 스마트 홈과 연결하고 웹 이외의 정보도 검색합니다.'
        },
        more: {
          label: '그 밖의 도구',
          blurb: '이 프로필에서 켤 수 있는 나머지 도구입니다.'
        }
      }
    }
  },
  skills: {
    inventoryScopeHint:
      '설치는 선택한 에이전트와 컴퓨터에만 적용됩니다. 에이전트별 도구 켜기/끄기와 직접 지정한 값은 에이전트 설정에서 관리합니다. 호스팅 커넥터 계정은 같은 Nous 계정을 사용하는 에이전트끼리 공유됩니다.',
    agentScopeHint: '변경 사항은 이 에이전트에만 적용됩니다. 기존 대화는 현재 도구를 그대로 유지합니다.',
    toolSecretsHint:
      '이 에이전트가 사용하는 API 키, 엔드포인트, 제공업체입니다. 제공업체 로그인은 에이전트 간에 공유할 수 있으며, 호스팅 커넥터 계정은 같은 Nous 계정을 사용하는 에이전트끼리 공유됩니다.',
    openAgentSettings: '프로필 설정',
    openToolLibrary: '도구 라이브러리 둘러보기',
    remotePluginHint:
      '이 프로필의 플러그인을 관리하려면 해당 게이트웨이에서 프로필을 여세요. 플러그인은 연결된 게이트웨이에 설치됩니다.',
    showAllToolsets: count => `${count}개 모두 보기`,
    tabSkills: '스킬',
    tabToolsets: '도구',
    configuringProfile: '설정 대상:',
    all: '전체',
    searchSkills: '스킬 검색…',
    searchToolsets: '도구 검색…',
    refresh: '스킬 새로고침',
    refreshing: '스킬 새로고침 중',
    loading: '기능 불러오는 중…',
    noSkillsTitle: '스킬을 찾을 수 없습니다',
    noSkillsDesc: '검색 범위를 넓히거나 다른 카테고리를 선택하세요.',
    noToolsetsTitle: '도구 모음을 찾을 수 없습니다',
    noToolsetsDesc: '검색 범위를 넓혀 보세요.',
    noDescription: '설명이 없습니다.',
    configured: '설정됨',
    needsKeys: '키 필요',
    visionModelHint:
      '이미지 분석에는 보조 모델 설정을 사용합니다. 이미지 지원 모델은 여기서 제공업체별로 설정하지 않고 보조 모델 설정에서 선택합니다.',
    visionModelLink: '설정 → 모델에서 이미지 분석 모델 선택',
    toolsetsEnabled: (enabled, total) => `도구 모음 ${enabled}/${total}개 켜짐`,
    configureToolset: label => `${label} 설정`,
    toggleToolset: (label, enabled) => `${label} 도구 모음 ${enabled ? '켜기' : '끄기'}`,
    skillsLoadFailed: '스킬을 불러오지 못했습니다',
    toolsetsRefreshFailed: '도구 모음을 새로고침하지 못했습니다',
    skillEnabled: '스킬 켜짐',
    skillDisabled: '스킬 꺼짐',
    toolsetEnabled: '도구 모음 켜짐',
    toolsetDisabled: '도구 모음 꺼짐',
    appliesToNewSessions: name => `${name} 스킬은 새 세션부터 적용됩니다.`,
    failedToUpdate: name => `${name} 설정을 변경하지 못했습니다`,
    sortMostUsed: '많이 사용한 순',
    sortAlpha: '이름순',
    sortMostUsedDesc: '↓ 많이 사용한 순',
    sortLeastUsedAsc: '↑ 적게 사용한 순',
    enableAll: '모두 켜기',
    disableAll: '모두 끄기',
    disableUnused: '안 쓰는 항목 끄기',
    bulkUpdated: count => `항목 ${count}개를 업데이트했습니다. 새 세션부터 적용됩니다.`,
    bulkNoChange: '변경할 항목이 없습니다.',
    usageCount: count => `${count}회 사용`,
    provenance: {
      agent: '학습됨',
      bundled: '내장',
      hub: '허브'
    },
    emptyNoneFound: noun => `일치하는 ${koreanWord(noun)} 항목이 없습니다`,
    emptyNothingMatches: query => `“${query}” 검색어와 일치하는 항목이 없습니다.`,
    emptyNoneAvailable: noun => `아직 사용할 수 있는 ${koreanWord(noun)} 항목이 없습니다.`,
    changesApplyNewSessions: '변경 사항은 새 세션부터 적용됩니다.',
    skillUpdated: '스킬을 업데이트했습니다',
    edit: '편집',
    archive: '보관',
    skillArchivedTitle: '스킬을 보관했습니다',
    lock: '잠금',
    locked: '잠김',
    lockHint: '잠겨 있는 동안에는 에이전트가 이 스킬을 변경할 수 없습니다. 직접 편집은 계속할 수 있습니다.',
    unlockedHint: '잠그면 에이전트가 이 스킬을 변경하지 못합니다. 직접 편집은 계속할 수 있습니다.',
    skillArchivedMessage: 'hermes curator restore 명령으로 복원할 수 있습니다.',
    tabPlugins: '플러그인',
    plugins: {
      agentTitle: '에이전트 플러그인',
      agentBlurb: '선택한 프로필에 도구, 훅, 제공업체를 추가합니다. 변경 사항은 게이트웨이를 다시 시작하면 적용됩니다.',
      pageBlurb: '플러그인은 이 앱, 에이전트 또는 둘 다를 확장할 수 있으며, 구성 요소마다 별도의 스위치가 있습니다.',
      halfDesktop: '데스크톱',
      halfDesktopHint: '이 앱, 모든 프로필에 공통',
      halfAgent: '에이전트',
      halfAgentIn: profile => `${profile} 프로필의 에이전트`,
      defaultProfile: '기본 Hermes',
      pluginOptions: '플러그인 옵션',
      updatesSection: '업데이트',
      autoUpdateHint: '실행 시 자동으로 업데이트',
      localFilesSection: '로컬 파일',
      reloadLocalPlugins: '로컬 플러그인 다시 불러오기',
      reloadLocalPluginsHint: '디스크에서 직접 수정한 내용을 다시 읽습니다',
      kindAgent: '에이전트',
      kindDesktop: '데스크톱',
      kindBoth: '에이전트 + 데스크톱',
      installAgentHere: '여기에 설치',
      installAgentHereTip: profile =>
        `데스크톱 구성 요소는 이 앱에 불러왔지만 에이전트 구성 요소는 ${profile}에 설치되어 있지 않습니다. 에이전트 구성 요소도 설치하세요.`,
      installAgentHereNoOrigin:
        '이 프로필에는 프로필 구성 요소가 설치되어 있지 않습니다. 이 패키지는 수동으로 복사된 것이라(카탈로그 항목이나 git 원격 저장소 없음) 여기서 설치할 수 없습니다. 패키지 폴더를 프로필 폴더 안의 plugins 폴더에 복사하거나 Git에서 다시 설치하세요.',
      desktopHalfPending: '복사 중…',
      desktopHalfPendingTip:
        "이 패키지의 데스크톱 구성 요소가 아직 앱에 복사되지 않았습니다. '플러그인 옵션' 메뉴의 '로컬 플러그인 다시 불러오기'(기존 인터페이스: '다시 검색' 버튼)를 누르거나 앱을 다시 시작하세요.",
      desktopHalfRemote: '사용할 수 없음(원격 백엔드)',
      desktopHalfRemoteTip:
        "이 패키지의 데스크톱 구성 요소는 원격 백엔드의 디스크에 있어 이 앱에서 읽을 수 없습니다. 여기서 사용하려면 Hermes Market → 플러그인(기존 인터페이스: 기능 → 플러그인)에서 패키지의 저장소 URL로 'Git에서 설치'를 실행하세요. 그러면 데스크톱 구성 요소가 이 컴퓨터에 클론됩니다.",
      emptyAll: '아직 플러그인이 없습니다.',
      empty: '이 프로필에 설치된 플러그인이 없습니다.',
      emptyHint: '아래 카탈로그를 둘러보고 검토된 플러그인을 클릭 한 번으로 설치하세요.',
      loadFailed: '에이전트 플러그인을 불러오지 못했습니다',
      toggleFailed: name => `${name} 플러그인을 켜거나 끄지 못했습니다`,
      restartRequired: '다시 시작 필요',
      restartRequiredTip: '이 플러그인을 적용하려면 Hermes를 다시 시작하세요.',
      restartRequiredToast: name => `${name} 플러그인을 켰습니다. 적용하려면 Hermes를 다시 시작하세요.`,
      restartRequiredBanner: (count, names) =>
        `플러그인 ${count}개를 적용하려면 Hermes를 다시 시작해야 합니다: ${names}.`,
      toolsetOn: (name, profile) => `${profile}에서 ${name} 에이전트 도구를 켰습니다`,
      toolsetOff: (name, profile) => `${profile}에서 ${name} 에이전트 도구를 껐습니다`,
      toolsetToggleFailed: name =>
        `${name} 에이전트 도구를 켜거나 끄지 못했습니다. 데스크톱 패널은 변경하지 않았습니다.`,
      legacyBackend:
        '이 백엔드는 이전 버전이라 키로 지정한 플러그인을 켜고 끄는 기능을 지원하지 않습니다. 여기서 관리하려면 Hermes를 업데이트하세요.',
      portableBadge: '포터블',
      serverStates: {
        connected: '연결됨',
        app_not_running: '앱 실행 안 됨',
        hermes_not_connected: 'MCP 연결 없음',
        endpoint_unavailable: '엔드포인트를 사용할 수 없음',
        no_interactive_session: '데스크톱 세션 없음',
        version_too_old: '버전이 너무 오래됨',
        missing_app: '앱 없음',
        unsupported_gpu: '지원하지 않는 GPU',
        unknown: '상태 알 수 없음'
      },
      alreadyInstalled: name => `${name} 플러그인은 이 프로필에 이미 설치되어 있습니다.`,
      catalogProvenance: sha => `Hermes 카탈로그에서 설치했습니다${sha ? `(고정 커밋 ${sha})` : ''}.`,
      pinnedProvenance: sha =>
        `커밋 ${sha}에 고정되어 있습니다. 새 고정 커밋으로 다시 설치하기 전까지 업데이트는 거부됩니다.`,
      pinnedBadge: sha => `고정됨 @ ${sha}`,
      capabilitiesTitle: '호스트 권한',
      pinInspectionFailed: (pin, reason) => `${pin} 커밋을 검사하지 못했습니다: ${reason}`,
      pinInspectionMismatch: pin => `${pin} 커밋은 아직 검사되지 않았습니다. 설치하기 전에 검토를 다시 시도하세요.`,
      folderAccess: {
        title: '폴더 접근',
        hint: name => `${name} 플러그인이 이 폴더의 파일을 읽고 변경할 수 있습니다. 권한을 취소하면 즉시 적용됩니다.`,
        revoke: '권한 취소',
        revokeLabel: path => `${path} 접근 권한 취소`,
        revoked: (name, path) => `${name} 플러그인이 더 이상 ${path} 폴더를 사용할 수 없습니다.`,
        revokeFailed: name => `${name}의 폴더 접근 권한을 취소하지 못했습니다`,
        pickerTitle: name => `${name}에 사용할 폴더 선택`,
        pickerButton: '접근 허용',
        refusedProtected: name =>
          `${name} 플러그인은 그 폴더를 사용할 수 없습니다. Hermes 설정, 키 또는 플러그인 데이터가 들어 있습니다. 이런 항목이 없는 폴더를 선택하세요.`,
        loadFailed: name => `${name} 플러그인과 공유된 폴더를 불러오지 못했습니다.`
      },
      updateToPin: sha => `${sha} 버전으로 업데이트`,
      updateFailed: name => `${name} 플러그인을 업데이트하지 못했습니다`,
      updateDesktopHalfFailed: (name, reason) =>
        `Hermes에서 ${name} 플러그인을 업데이트했지만 이 앱의 플러그인 화면은 업데이트하지 못했습니다. ${reason}`,
      updated: name =>
        `${name} 플러그인을 현재 카탈로그 고정 버전으로 업데이트했습니다. 적용하려면 게이트웨이를 다시 시작하세요.`,
      updateConsentTitle: name => `${name} 플러그인이 추가 권한을 요청합니다`,
      updateConsentBody: (name, sha) =>
        `${name}의 새 카탈로그 고정 버전(${sha})은 설치된 버전에 없는 항목을 추가합니다. 신뢰할 수 있을 때만 적용하세요:`,
      updateConsentConfirm: '업데이트 적용',
      updateScanTitle: name => `보안 검사가 ${name}에서 주의가 필요한 항목을 발견했습니다`,
      updateScanBody: (name, count) =>
        `${name} 업데이트가 주의 판정을 받았습니다(발견 사항 ${count}건). 모든 업데이트는 보안 검사를 거칩니다. 출처를 신뢰하는 경우에만 적용하세요:`,
      updateScanMore: count => `외 ${count}건`,
      updateScanConfirm: '그래도 업데이트',
      updateScanBlocked: name =>
        `보안 검사가 위험 판정으로 ${name} 업데이트를 차단했습니다. 강제로 진행할 수 없습니다.`,
      updatedGit: name => `${name} 플러그인을 최신 커밋으로 업데이트했습니다.`,
      updateAll: '모두 업데이트',
      updatingAll: '업데이트 중…',
      updateAllTip: '설치된 모든 플러그인을 확인하고 검토가 필요 없는 업데이트를 적용합니다',
      updateAllDone: (updated, review, failed) => {
        const results = [
          ...(updated ? [`${updated}개를 업데이트했습니다`] : []),
          ...(review ? [`${review}개는 검토가 필요합니다`] : []),
          ...(failed ? [`${failed}개는 업데이트하지 못했습니다`] : [])
        ]
        return results.length
          ? `플러그인 ${results.join('. ')}${results.length > 1 ? '.' : ''}`
          : '업데이트한 플러그인이 없습니다'
      },
      updateAllNone: '모든 플러그인이 최신 버전입니다',
      updateAllFailed: '플러그인을 업데이트하지 못했습니다',
      checkForUpdates: '업데이트 확인',
      checkingForUpdates: '확인 중…',
      updatesAvailable: count => `플러그인 업데이트 ${count}개 있음`,
      checkFailed: '업데이트를 확인하지 못했습니다',
      checkUnsupported:
        '이 백엔드는 플러그인 업데이트를 확인할 수 없습니다. 이 기능을 사용하려면 Hermes를 업데이트하세요.',
      autoUpdate: '자동 업데이트',
      autoUpdateTip: hours =>
        `Hermes가 확인할 때(${hours}시간마다) 플러그인 업데이트를 자동으로 적용합니다. 업데이트된 코드는 새 세션부터 불러옵니다.`,
      autoUpdateFailed: '플러그인 자동 업데이트 설정을 변경하지 못했습니다',
      desktopHalfMismatch: (agent, agentVersion, appVersion) =>
        `${agent}에는 ${agentVersion} 설치됨 · 앱은 ${appVersion} 실행 중`,
      useDesktopHalfInApp: version => `앱에서 ${version} 사용`,
      desktopHalfInApp: (name, version) => `앱이 이제 ${name} ${version} 버전을 실행합니다`,
      desktopHalfAdoptFailed: name => `앱에 있는 ${name} 사본을 전환하지 못했습니다`,
      desktopHalfRefused: (name, reason) =>
        `앱이 ${name}의 기존 사본을 유지했습니다. 패키지의 새 데스크톱 구성 요소가 거부되었습니다(${reason}).`,
      previewScriptPromptTitle: plugin => `${plugin} 플러그인이 이 페이지에서 스크립트를 실행하도록 허용할까요?`,
      previewScriptPromptBody: (plugin, origin) =>
        `${plugin} 플러그인이 미리보기 브라우저의 ${origin} 페이지에서 JavaScript를 실행하려고 합니다.`,
      previewScriptPromptRisk:
        '스크립트는 해당 사이트에서 로그인한 계정의 페이지를 포함해 사이트의 모든 내용을 읽고 변경할 수 있습니다.',
      previewScriptPromptRevokeHint:
        '이 사이트에만 적용됩니다. Hermes Market → 플러그인(기존 인터페이스: 기능 → 플러그인)에서 권한을 취소할 수 있습니다.',
      previewScriptAllow: '이 사이트에서 허용',
      previewScriptDeny: '허용 안 함',
      previewScriptAccessLabel: '페이지 스크립트',
      previewScriptAccessNone: '페이지에서 스크립트를 실행하기 전에 묻습니다',
      previewScriptRevoke: origin => `${origin} 접근 권한 취소`,
      previewScriptRevoked: (plugin, origin) =>
        `${plugin} 플러그인이 더 이상 ${origin}에서 스크립트를 실행할 수 없습니다.`,
      previewScriptRevokeUnsaved: (plugin, origin) =>
        `변경 사항을 저장하지 못해 Hermes를 다시 시작할 때까지만 유지됩니다. 지금은 ${plugin} 플러그인이 ${origin}에서 차단되어 있습니다.`,
      uninstall: '제거',
      uninstallTip: (name, profile) => `${profile}에서 ${name} 제거`,
      uninstallConfirmTitle: name => `${name} 플러그인을 제거할까요?`,
      uninstallConfirmBody: (_name, profile) =>
        `${profile} 프로필에서 플러그인 파일을 삭제합니다. 함께 제공된 데스크톱 구성 요소도 제거됩니다. 언제든 카탈로그나 Git에서 다시 설치할 수 있습니다.`,
      uninstallFailed: name => `${name} 플러그인을 제거하지 못했습니다`,
      uninstalled: name => `${name} 플러그인을 제거했습니다. 완전히 해제하려면 게이트웨이를 다시 시작하세요.`,
      uninstallDesktopTip: name => `이 앱에서 ${name} 제거`,
      uninstallDesktopConfirmBody: name =>
        `이 앱의 desktop-plugins 폴더에서 ${name} 플러그인을 삭제하고 바로 해제합니다. 언제든 Git에서 다시 설치하거나 폴더를 다시 넣을 수 있습니다.`,
      uninstalledDesktop: name => `${name} 플러그인을 제거했습니다.`,
      deepLinkErrorTitle: '플러그인 설치 링크가 거부되었습니다',
      deepLinkCatalogInvalidName: '링크에 카탈로그 이름이 없거나 올바르지 않습니다.',
      deepLinkCatalogUnknown: name =>
        `“${name}” 플러그인은 Hermes 플러그인 카탈로그에 없습니다. 아무것도 설치하지 않았습니다.`,
      deepLinkCatalogUnavailable: 'Hermes 플러그인 카탈로그를 불러오지 못했습니다. 연결을 확인하고 링크를 다시 여세요.',
      settingsToggle: name => `설정: ${name}`,
      settingsForm: {
        save: '설정 저장',
        saved: name => `${name} 설정을 저장했습니다.`,
        saveFailed: name => `${name} 설정을 저장하지 못했습니다`,
        required: '필수',
        optional: '(선택 사항)',
        secretSet: '•••••••• (설정됨)',
        secretStoredAs: env =>
          `config.yaml이 아니라 프로필의 .env에 ${env} 변수로 저장됩니다. 현재 값을 유지하려면 비워 두세요.`
      }
    },
    officialCatalog: '설치 가능',
    officialPill: '공식',
    hub: {
      searchPlaceholder: '스킬 허브 검색',
      search: '검색',
      searching: '검색 중…',
      connectingHubs: '스킬 허브 연결 중…',
      connectedHubs: '연결된 허브:',
      featured: '추천 스킬',
      landingHint: '허브를 검색하여 공식 색인, GitHub 및 커뮤니티에서 설치할 수 있는 스킬을 찾아보세요.',
      noResults: '허브에서 일치하는 스킬을 찾을 수 없습니다.',
      resultCount: (count, ms) => `결과 ${count}개${ms !== null ? `(${ms}ms)` : ''}`,
      timedOut: sources => `시간 초과: ${sources}`,
      installed: '설치됨',
      install: '설치',
      installing: '설치 중…',
      uninstall: '제거',
      uninstalling: '제거 중…',
      updateAll: '설치된 스킬 업데이트',
      updating: '업데이트 중…',
      preview: '미리보기',
      scan: '검사',
      scanning: '검사 중…',
      close: '닫기',
      files: '파일',
      noReadme: '이 스킬에는 SKILL.md 미리보기가 없습니다.',
      trust: {
        builtin: '내장',
        trusted: '신뢰됨',
        community: '커뮤니티'
      },
      verdictSafe: '안전',
      verdictCaution: '주의',
      verdictDangerous: '위험',
      policyAllow: '설치 허용',
      policyAsk: '설치 전 검토 필요',
      policyBlock: '정책에 따라 설치 차단됨',
      findings: count => `발견 사항 ${count}건`,
      noFindings: '보안 문제가 발견되지 않았습니다.',
      installStarted: name => `${name} 설치 중…`,
      uninstallStarted: name => `${name} 제거 중…`,
      updateStarted: '설치된 스킬 업데이트 중…',
      actionFailed: '스킬 작업 실패',
      installBlockedTitle: name => `${name} 스킬을 설치하지 못했습니다`,
      installBlockedMessage: (findings, unverified) =>
        `보안 검사에서 ${findings > 0 ? `검토가 필요한 항목 ${findings}개가` : '위험한 패턴이'} 발견되었습니다.${unverified ? ' 이 스킬의 출처는 검증되지 않았습니다.' : ''} 제작자를 신뢰할지 결정하기 전에 검사 결과를 확인하세요.`,
      viewScan: '검사 결과 보기',
      openLog: '로그 열기',
      actionLog: '작업 로그',
      alreadyInstalled: name => `“${name}” 스킬은 이미 설치되어 있습니다`,
      loadFailed: '스킬 허브를 불러오지 못했습니다',
      previewFailed: '스킬 미리보기 실패',
      scanFailed: '보안 검사 실패',
      searchFailed: '허브 검색 실패'
    }
  },
  skillDeepLink: {
    installTitle: name => `“${name}” 스킬을 설치할까요?`,
    installDescription: '이 스킬은 새 세션부터 사용할 수 있습니다. 신뢰하는 출처에서만 설치하세요.',
    installTo: '설치 위치',
    thisComputer: '이 컴퓨터',
    installing: '설치 중…',
    installComplete: name => `“${name}” 설치를 완료했습니다`,
    destinationChanged: '설치 위치가 바뀌었습니다. 이 창을 닫고 설치 링크를 다시 여세요.',
    installed: '설치됨',
    source: '출처'
  }
} satisfies TranslationOverrides
