import type { TranslationOverrides } from './define-locale'
import { koreanTime } from './ko_format'

export const koAccountSettings = {
  billing: {
    perMonth: amount => `월 ${amount}`,
    creditsPerMonth: amount => `월 ${amount} 크레딧`,
    usageLabel: label => `${label} 사용량`,
    freeTier: {
      signIn: '로그인',
      title: 'Nous 무료 요금제를 사용 중입니다',
      message: 'Nous 계정으로 로그인하면 더 많은 모델과 도구를 사용할 수 있습니다.',
      caption:
        'nous/welcome으로 실행되며 커넥터가 포함됩니다. 로그인하면 커넥터는 그대로 유지되고, 계정이 필요한 도구와 그 밖의 모든 모델이 추가됩니다.',
      name: 'Nous · 무료 요금제',
      footnote: '무료 요금제에는 잔액도 결제할 금액도 없습니다. Nous 계정으로 로그인하면 결제와 사용량이 표시됩니다.',
      plan: '무료 요금제',
      model: '모델',
      connectors: '커넥터',
      included: '포함'
    },
    amountValidation: {
      reloadTo: '충전 목표 금액',
      greaterThanThreshold: '충전 목표 금액은 기준 금액보다 커야 합니다.',
      decimal: label => `${label}: 소수점 이하 최대 2자리까지 달러 금액을 입력하세요.`,
      positive: label => `${label}: 금액은 $0보다 커야 합니다.`,
      minimum: (label, amount) => `${label}: 최소 ${amount}입니다.`,
      maximum: (label, amount) => `${label}: 최대 ${amount}입니다.`
    },
    stepUp: {
      openVerification: '인증 페이지 열기',
      dismiss: '닫기',
      waiting: '인증 링크 대기 중…',
      verify: '인증하고 계속하기',
      deniedTitle: '인증이 승인되지 않았습니다',
      deniedBody: '인증은 끝났지만 이 터미널의 원격 지출이 허용되지 않았습니다.',
      successTitle: '인증을 완료했습니다',
      successBody: '이 터미널의 원격 지출이 허용되었습니다.'
    },
    charge: {
      added: amount => (amount ? `$${amount} 크레딧이 추가되었습니다.` : '크레딧이 추가되었습니다.'),
      failedTitle: '결제 실패',
      unconfirmedTitle: '결제 결과 미확인',
      unconfirmedBody: message =>
        `${message} 마지막 결제 결과를 확인하지 못했습니다. 다시 시도하기 전에 잔액과 결제 내역을 확인하세요.`,
      checkTitle: '결제 상태를 확인하지 못했습니다',
      checkBody: '결제 상태를 확인하지 못했습니다.',
      untrackedTitle: '결제를 추적하지 못했습니다',
      untrackedBody: '결제 서비스가 요청을 받았지만 결제 ID를 반환하지 않았습니다.',
      timeoutTitle: '5분이 지나도 처리 중입니다',
      timeoutBody: '결제가 뒤늦게 완료될 수도 있습니다. 다시 시도하기 전에 포털을 확인하세요.',
      authenticationRequired: '카드사에서 본인 인증(3DS)을 요구합니다. 포털에서 인증을 완료해야 구매가 마무리됩니다.',
      expired: '카드가 만료되었습니다. 포털에서 카드 정보를 업데이트하세요.',
      declined: '카드가 거절되었습니다. 포털에서 다른 카드를 사용해 보세요.',
      failedBody: reason => `결제가 처리되지 않았습니다(${reason}).`
    },
    title: '결제',
    preview: '미리보기',
    summary: {
      balance: '잔액',
      plan: '요금제',
      autoRefill: '자동 충전'
    },
    sections: {
      invoices: '청구서',
      plan: '요금제',
      paymentAndCredits: '결제 및 크레딧',
      usage: '요금제 한도'
    },
    usage: {
      title: '요금제 한도'
    },
    buyCredits: {
      customAmount: '사용자 지정 크레딧 금액',
      title: '지금 크레딧 구매',
      buyButton: '구매',
      portalAction: '크레딧 구매',
      processing: '처리 중… 결제 완료 확인 중',
      added: amount => `${amount} 충전이 완료되었습니다. 잔액을 새로고침하는 중입니다.`,
      retry: '다시 시도',
      openPortal: '포털 열기'
    },
    plan: {
      title: '요금제',
      changePlan: '요금제 변경',
      viewPlans: '요금제 보기',
      backAria: '결제로 돌아가기',
      current: '현재 요금제',
      scheduled: '예약됨',
      empty: '지금 변경할 수 있는 요금제가 없습니다.',
      undo: '실행 취소',
      undoing: '실행 취소 중…',
      downgrade: '다운그레이드',
      confirmDowngrade: '다운그레이드 확인',
      tryAgain: '다시 시도',
      checkingChange: '변경 사항 확인 중…',
      cannotChange: '여기서는 이 변경을 할 수 없습니다.',
      alreadyOn: name => `이미 ${name} 요금제를 사용 중입니다. 변경할 내용이 없습니다.`,
      notScheduleable: '여기서는 이 변경을 예약할 수 없습니다.',
      scheduling: '예약 중…',
      cancel: '취소',
      effectScheduled: (targetName, effectiveAt, creditsDelta) =>
        `${targetName} 요금제로 변경 — ${effectiveAt}에 적용됩니다. 지금은 결제되지 않으며 그때까지 현재 요금제가 유지됩니다.${creditsDelta ? ` 월간 크레딧 변경: ${creditsDelta}.` : ''}`
    },
    keepGoingOnCredits: {
      title: '크레딧으로 계속 사용',
      description: '기본 제공 사용량을 다 쓰면 크레딧을 사용합니다. 끄면 사용량이 초기화될 때까지 Hermes가 기다립니다.',
      approveInBrowser:
        '이 설정을 바꾸려면 브라우저에서 원격 지출(Remote Spending)을 승인하세요. 승인 즉시 적용됩니다.',
      openAgain: '다시 열기',
      cancel: '취소',
      approvedRetry: '원격 지출은 승인되었지만 변경 사항을 저장하지 못했습니다.',
      tryAgain: '다시 시도'
    },
    autoReload: {
      threshold: '기준 금액',
      thresholdAria: '자동 충전 기준 금액',
      reloadTo: '충전 목표 금액',
      reloadToAria: '자동 충전 목표 금액',
      turnOffConfirm: '자동 충전을 끌까요?',
      turnOff: '끄기',
      disable: '끄기',
      updated: '자동 충전 설정을 업데이트했습니다.',
      turnedOff: '자동 충전을 껐습니다.',
      manage: '관리',
      save: '저장',
      saving: '저장 중…',
      cancel: '취소'
    },
    state: {
      notice: {
        loggedOut: {
          title: 'Nous 계정 연결',
          message: 'Nous 계정으로 로그인하면 잔액, 요금제, 사용량을 여기서 볼 수 있습니다.',
          action: '로그인'
        },
        openPortal: '포털 열기 ↗',
        noCard: {
          title: '등록된 결제 수단이 없습니다',
          message:
            '카드를 등록하기 전까지 충전 크레딧을 구매하거나 자동 충전을 사용할 수 없습니다. 포털에서 카드를 추가하세요.',
          action: '카드 추가 ↗'
        }
      },
      paymentMethod: {
        title: '결제 수단',
        description: '충전과 구독 갱신에 사용할 카드를 관리합니다.',
        addAction: '결제 수단 추가',
        updateAction: '업데이트',
        manageAction: '관리',
        managePaymentMethodAction: '결제 수단 관리',
        provenance: {
          autoRefill: '자동 충전 카드',
          customerDefault: '기본 카드',
          subPin: '구독 카드',
          suffix: label => ` - ${label}`
        }
      },
      buyCredits: {
        description: '카드로 한 번 결제하면 오늘 바로 잔액에 추가됩니다.'
      },
      autoRefill: {
        title: '잔액 부족 시 충전',
        genericDescription: '잔액이 기준 금액 아래로 떨어지면 자동으로 충전합니다.',
        offPill: '꺼짐',
        enabledPill: '켜짐',
        notAvailablePill: '—',
        manageCaption: '포털에서 자동 충전을 관리하세요.',
        turnOnCaption: '포털에서 자동 충전을 켜세요',
        chargesDescription: (reloadTo, threshold) =>
          `잔액이 ${threshold} 아래로 떨어지면 ${reloadTo}씩 자동으로 결제합니다.`,
        distinctCardCaption: cardLabel => `자동 충전은 ${cardLabel}에서 결제됩니다. 포털에서 결제 카드를 맞추세요.`,
        distinctCardFallback: '다른 카드',
        reconcileAction: '카드 맞추기 ↗'
      },
      usage: {
        subscriptionCredits: {
          title: '구독 크레딧',
          barLabel: '남은 구독 크레딧',
          captionResets: date => `${date} 초기화`,
          valueOf: (remaining, monthly) => `${monthly} 중 ${remaining} 남음`,
          valueOver: (remaining, monthly, over) => `${monthly} 중 ${remaining} 남음 · ${over} 초과`
        },
        topupCredits: {
          title: '충전 크레딧',
          caption: '만료되지 않음'
        },
        monthlyCap: {
          title: '월 지출 한도',
          barLabel: '월 지출 한도 사용량',
          captionDefault: '기본 한도',
          captionSpending: '월 원격 지출액',
          valueUsed: (spent, limit) => `${limit} 중 ${spent} 사용`
        },
        window: {
          today: '오늘',
          week: '이번 주',
          month: '이번 달',
          topTier: '대형 모델(월간)',
          barLabel: title => `${title} 기본 제공 사용량 중 사용한 양`,
          captionPaused: '일시 중지됨: 구독 결제 실패',
          captionPausedOther: '일시 중지됨: 포털의 결제 정보를 확인하세요',
          captionTopTierUsedUp: '월간 제공량을 모두 사용했습니다. 이후에는 크레딧을 사용합니다.',
          captionTopTierUsedUpKeepGoingOff:
            '월간 제공량을 모두 사용했습니다. 다른 기본 제공 모델은 계속 사용할 수 있습니다.',
          captionResetsIn: duration => `${koreanTime(duration)} 후 초기화`,
          captionIncluded: '기본 제공 사용량',
          valueUsed: percent => `${percent} 사용`
        }
      },
      planCard: {
        freeTier: '무료',
        chooseAction: '선택 ↗',
        adjustPlanAction: '요금제 조정 ↗',
        unavailableCaption: '구독 세부 정보를 불러올 수 없지만 포털은 열 수 있습니다.',
        downgradeCaption: (tierName, when) => `${when}에 ${tierName} 요금제로 변경됩니다.`,
        cancellationCaption: when => `${when}에 해지됩니다.`,
        renewsCaption: date => `${date} 갱신`,
        noSubscriptionCaption: '활성 구독이 없습니다. 유료 모델을 사용하면 충전 크레딧이 차감됩니다.'
      }
    },
    errors: {
      consentRequired: {
        title: '카드 확인 필요',
        message: '포털에서 이 카드를 터미널 결제용으로 확인하세요'
      },
      insufficientScope: {
        title: '원격 지출 승인 필요',
        message: "원격 지출 허용이 필요합니다. '인증하고 계속하기'를 눌러 허용한 뒤 다시 시도하세요."
      },
      remoteSpendingRevoked: {
        title: '원격 지출이 중지되었습니다',
        messageByAdmin: '관리자가 이 터미널의 원격 지출을 중지했습니다.',
        messageBySelf: '이 터미널의 원격 지출을 직접 중지했습니다.'
      },
      remoteSpendingReconnect: who => `${who} 이 기기를 다시 승인하려면 설정 → 게이트웨이에서 다시 연결하세요.`,
      sessionRevoked: {
        title: '세션 로그아웃됨',
        message: '로그아웃되었습니다. 설정 → 게이트웨이에서 다시 로그인하세요.'
      },
      cliBillingDisabled: {
        title: '원격 지출이 꺼져 있습니다',
        message: '이 계정은 원격 지출이 꺼져 있습니다. 결제 관리자가 포털의 Hermes Agent 페이지에서 켤 수 있습니다.'
      },
      roleRequired: {
        title: '관리자 권한 필요',
        message:
          '금액을 충전하려면 조직 관리자 또는 소유자 권한이 필요합니다. 관리자에게 요청하거나 포털에서 관리하세요.'
      },
      idempotencyConflict: {
        title: '충전을 새로 시작하세요',
        message: '🔴 이 결제 키는 이미 다른 금액에 사용되었습니다. 충전을 새로 시작하세요.'
      },
      noPaymentMethod: {
        title: '저장된 카드 없음',
        message:
          '💳 터미널 결제에 쓸 저장된 카드가 아직 없습니다. 포털에서 등록하세요(일회성 크레딧 구매로는 재사용 가능한 카드가 저장되지 않습니다).'
      },
      orgAccessDenied: {
        title: '조직 접근 거부',
        message: '이 토큰은 관리 권한이 있는 조직에 연결되어 있지 않습니다'
      },
      monthlyCapExceeded: {
        title: '월 지출 한도 도달',
        messageReached: '🔴 월 지출 한도에 도달했습니다.',
        messageHeadroom: remaining => `🔴 월 지출 한도에 도달했습니다. 남은 여유분은 \$${remaining}입니다.`
      },
      rateLimited: {
        title: '지금은 결제 요청이 너무 많습니다',
        message: mins =>
          mins > 0
            ? `🟡 지금 결제 요청이 너무 많습니다(약 ${mins}분 후 다시 시도하세요). 결제 실패가 아닙니다.`
            : '🟡 지금 결제 요청이 너무 많습니다. 결제 실패가 아닙니다.'
      },
      stripeUnavailable: {
        title: 'Stripe에 문제가 발생했습니다',
        message: mins =>
          mins > 0
            ? `Stripe에 문제가 있습니다 — 약 ${mins}분 후 다시 시도하세요.`
            : 'Stripe에 문제가 있습니다 — 잠시 후 다시 시도하세요.'
      },
      upgradeCapExceeded: {
        title: '일일 요금제 변경 한도 도달',
        message: '오늘 요금제 변경 한도에 도달했습니다. 내일 다시 시도하세요.'
      },
      endpointUnavailable: {
        title: '결제 엔드포인트를 사용할 수 없습니다',
        message: '결제 엔드포인트가 JSON이 아닌 응답을 반환했습니다(이 배포 환경에서는 사용할 수 없을 수 있습니다).'
      },
      timeout: {
        title: '결제 요청 시간 초과',
        message: '결제 요청 시간이 초과되었습니다.'
      },
      transport: {
        title: '결제 연결 실패',
        message: '결제 요청이 게이트웨이에 도달하기 전에 실패했습니다.'
      },
      default: {
        title: '결제 요청 실패',
        message: '결제 요청을 처리하지 못했습니다.'
      }
    }
  },
  connections: {
    title: '등록된 게이트웨이',
    intro:
      '로컬 게이트웨이를 비롯해, 원격·SSH·클라우드 연결로 접근할 수 있고 Hermes가 실행 중인 모든 게이트웨이를 관리합니다.',
    stagedNote:
      '모든 게이트웨이가 연결된 상태로 유지됩니다. 프로필, 세션, 메시징, 예약 작업은 각 게이트웨이에 그대로 남으며, 세션 목록에서 모든 게이트웨이의 세션을 한꺼번에 볼 수 있습니다.',
    launchModeTitle: '시작 시 마지막으로 사용한 게이트웨이의 세션으로 돌아가기',
    launchModeDesc: '끄면 기본 게이트웨이의 세션을 엽니다.',
    searchPlaceholder: '게이트웨이 검색…',
    noSearchResults: '검색어와 일치하는 게이트웨이가 없습니다.',
    loadFailed: '연결을 불러오지 못했습니다',
    currentPill: '현재',
    primaryPill: '기본',
    managedPill: '앱에서 관리',
    addConnection: '연결 추가',
    editConnection: '편집',
    removeConnection: '제거',
    removeConfirmTitle: '이 연결을 제거할까요?',
    removeConfirmDesc: label =>
      `“${label}” 연결을 이 앱에서 제거합니다. 인스턴스 자체는 변경되지 않으며 언제든 다시 추가할 수 있습니다.`,
    makePrimary: '기본으로 설정',
    testConnection: '테스트',
    testOk: '연결 가능',
    testFailed: '연결 테스트 실패',
    saveFailed: '연결을 저장하지 못했습니다',
    removeFailed: '연결을 제거하지 못했습니다',
    updateAll: '모든 인스턴스 업데이트',
    updateAllRunning: '모든 인스턴스 업데이트 중…',
    updateAllDone: '업데이트를 요청했습니다',
    updateAllFailed: '일괄 업데이트 요청 실패',
    updateAllConfirmTitle: '모든 곳의 Hermes를 업데이트할까요?',
    updateAllConfirmDesc:
      '각 대상에서 Hermes가 업데이트되고 다시 시작됩니다. 그곳에서 진행 중인 작업은 Hermes가 다시 켜질 때까지 중단됩니다.',
    updateSkippedCloud: 'Hermes Cloud에서 관리',
    updateSkippedTargetChanged: '업데이트하지 않음: 확인한 주소와 다른 주소를 가리키고 있습니다',
    updateUpToDate: '최신 버전',
    updateAvailableShort: '업데이트 있음',
    updateAllNothing: '모든 인스턴스가 최신 버전입니다.',
    updateAllUnknown: '확인하지 못해 그대로 둡니다',
    kindLocal: '로컬',
    kindRemote: '원격 게이트웨이',
    kindCloud: 'Hermes Cloud',
    kindSsh: 'SSH',
    kindLocalDesc: '이 앱이 관리하는 Hermes 런타임입니다.',
    kindRemoteDesc: 'LAN, Tailscale 또는 인터넷을 통해 HTTP(S)로 접근할 수 있는, Hermes가 실행 중인 게이트웨이입니다.',
    kindCloudDesc: '로그인하면 자동으로 저장되는 Hermes Cloud 컴퓨터입니다.',
    kindSshDesc: 'SSH로 접근하는 Hermes 설치본입니다.',
    labelTitle: '이름',
    labelDesc:
      '필수 항목입니다. 인스턴스가 표시되는 모든 곳에 사용하며, 중복되지 않아야 합니다(예: “홈 서버”, “업무용 노트북”).',
    labelPlaceholder: '홈 서버',
    urlTitle: '게이트웨이 URL',
    sshHostTitle: 'SSH 호스트',
    headersTitle: '추가 게이트웨이 헤더',
    headersDesc:
      '해당 게이트웨이에 보내는 모든 HTTP 및 WebSocket 요청에 포함됩니다. Cloudflare Access(CF-Access-Client-Id / CF-Access-Client-Secret) 같은 접근 프록시에 사용합니다. 값은 암호화하지 않고 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다. Hermes가 관리하는 헤더(Authorization, Cookie, Host 등)는 무시됩니다.',
    headerValuePlaceholder: '값',
    headerValueSaved: '저장됨 — 유지하려면 비워 두세요',
    headerAdd: '헤더 추가',
    headerRemove: '제거',
    duplicateLocal: '이 앱이 관리하는 로컬 연결이 이미 있습니다. 로컬 연결은 하나만 사용할 수 있습니다.',
    duplicateUrl: label => `이 게이트웨이 URL을 사용하는 연결이 이미 있습니다(‘${label}’).`,
    duplicateSsh: label => `이 SSH 호스트의 연결이 이미 있습니다(“${label}”).`,
    sameBackendHint: label => `“${label}” 연결과 같은 백엔드`,
    localAddHint:
      '로컬은 선택할 수 없습니다. 이 앱이 관리하는 로컬 연결이 이미 있으며, 로컬 연결은 하나만 둘 수 있습니다.',
    cloudAddHint:
      '팁: 위의 Hermes Cloud에서 로그인하면 컴퓨터가 자동으로 추가됩니다. 알고 있는 컴퓨터 URL을 직접 등록할 때만 이 양식을 사용하세요.',
    save: '연결 저장',
    saving: '저장 중…',
    cancel: '취소',
    empty: '아직 등록된 연결이 없습니다.'
  },
  gateway: {
    loading: '게이트웨이 설정 불러오는 중…',
    unavailableTitle: '게이트웨이 설정을 사용할 수 없음',
    unavailableDesc: '연결 설정은 Hermes를 실행 중인 컴퓨터의 Hermes Desktop 앱에서만 변경할 수 있습니다.',
    webappHostTitle: 'Hermes 호스트',
    webappHostDesc:
      '웹앱은 항상 이를 제공하는 게이트웨이에서 실행됩니다. 아래의 저장된 연결은 해당 게이트웨이의 목록이며 Hermes Desktop 앱과 공유됩니다. 다른 게이트웨이에는 해당 게이트웨이를 통해 연결합니다.',
    webappOauthPaste: {
      title: '로그인 마무리',
      description:
        '로그인 탭의 마지막 페이지가 열리지 않았다면(이 브라우저가 Hermes를 실행 중인 게이트웨이에 있지 않은 경우) 그 페이지의 주소를 여기에 붙여넣으세요.',
      placeholder: 'http://127.0.0.1:…/webapp/gateway-connections/oauth/callback?…',
      finish: '완료',
      failed: '로그인을 마무리하지 못했습니다'
    },
    webAccess: {
      title: '웹 접속',
      intro:
        '휴대폰이나 다른 컴퓨터에서 Nous 계정으로 로그인해 이 컴퓨터의 Hermes를 엽니다. 로그인한 사람은 누구든 이 컴퓨터에서 명령을 실행할 수 있습니다.',
      failed: '웹 접속 설정을 변경하지 못했습니다',
      running: '실행 중',
      stopped: '중지됨',
      starting: '시작 중',
      stopping: '중지 중',
      restartNeeded: '다시 시작 필요',
      unavailable: '사용할 수 없음',
      notRunningDetail: '다른 기기에서 Hermes를 열려면 시작하세요.',
      needsNous: '먼저 제공업체 설정에서 Nous 계정에 로그인하세요.',
      runningLan: '같은 네트워크에 있는 기기에서 이 주소를 여세요.',
      runningPublic: '내 URL을 통해 제공 중입니다.',
      runningLocal: '이 컴퓨터에서만 열 수 있습니다. 다른 기기에서 열려면 중지한 뒤 다시 시작하세요.',
      pendingOn: '저장했습니다. 게이트웨이가 다시 시작되면 웹앱을 사용할 수 있습니다.',
      pendingOff: '껐습니다. 게이트웨이가 다시 시작될 때까지 웹앱을 계속 사용할 수 있습니다.',
      unavailableDetail: reason => `게이트웨이가 웹앱을 시작하지 못했습니다: ${reason}`,
      restartBusy:
        "저장했습니다. 대화가 실행 중이어서 게이트웨이를 다시 시작하지 않았습니다. 대화가 끝나면 '게이트웨이 다시 시작'을 선택하세요.",
      restartFailed:
        "저장했지만 게이트웨이를 다시 시작하지 못했습니다. '게이트웨이 다시 시작'을 선택해 다시 시도하세요.",
      restartFailedBecause: reason => `게이트웨이를 다시 시작하지 못했습니다: ${reason}`,
      startTimedOut: '게이트웨이가 90초 안에 웹앱을 시작하지 못했습니다.',
      stopTimedOut: '게이트웨이가 90초 안에 웹앱을 중지하지 못했습니다.',
      startStages: {
        preparing: '웹앱을 준비하는 중입니다. 빌드에 몇 분이 걸릴 수 있습니다.',
        building: '웹앱을 빌드하는 중입니다. 몇 분이 걸릴 수 있습니다.',
        registering: '이 주소에서 사용할 Nous 로그인을 설정하는 중입니다.',
        restarting: '웹앱을 시작하려고 게이트웨이를 다시 시작 중입니다.'
      },
      startElapsed: time => `${koreanTime(time)} 지남`,
      start: '시작',
      stop: '중지',
      restartGateway: '게이트웨이 다시 시작',
      modeLan: '이 네트워크',
      modeLanDetail: url =>
        `같은 Wi-Fi에 있는 기기에서 ${url} 주소를 엽니다. 신뢰할 수 있는 네트워크에서만 사용하세요.`,
      lanUnencrypted: '연결이 암호화되지 않습니다. 주고받는 내용을 이 네트워크의 다른 사람이 볼 수 있습니다.',
      noLan: '이 컴퓨터에는 다른 기기에서 접근할 수 있는 네트워크 주소가 없습니다.',
      modePublic: '내 URL',
      modePublicDetail: port =>
        `Tailscale Serve나 터널처럼 이미 운영 중이며, 요청을 http://127.0.0.1:${port}에 전달하는 HTTPS 주소입니다.`,
      multiAccount: providers =>
        `${providers} 로그인으로는 둘 이상의 계정이 들어올 수 있습니다. 로그인한 사람은 모두 사용자 본인으로 취급되어 같은 대화, 메모리, 프로필, 터미널을 사용하게 됩니다. 사람마다 프로필이나 Hermes 설치본을 따로 사용하게 하세요.`,
      multiAccountDocs: 'Hermes 하나에 소유자 한 명'
    },
    userDevice: {
      section: '이 컴퓨터',
      title: '원격 실행',
      description:
        '이 원격·클라우드 에이전트가 이 컴퓨터에서 명령을 실행하고, 파일을 편집하며, 앱을 사용하도록 허용합니다. 명령 승인은 다른 곳과 똑같이 적용됩니다.',
      overviewDescription: '이 컴퓨터에서 명령 실행, 파일 편집, 앱 사용',
      status: (os, shell) => `${os} \xB7 ${shell}`,
      noGitBash:
        '여기서 명령을 실행하려면 Git for Windows가 필요합니다. git-scm.com에서 설치한 뒤 Hermes를 다시 시작하세요.',
      computerUseOn: '컴퓨터 조작 가능',
      computerUseOff: '컴퓨터 조작을 사용할 수 없음',
      failed: '이 설정을 변경하지 못했습니다',
      notAsked: '아직 묻지 않았습니다. 이 에이전트가 처음 이 컴퓨터를 사용하려 할 때 Hermes가 묻습니다.'
    },
    title: '게이트웨이 연결',
    envOverride: '환경 변수 우선 적용',
    intro:
      '기본값은 로컬입니다. 다른 곳에서 Hermes를 실행하려면 원격을 사용하세요. 게이트웨이를 연결하면 해당 게이트웨이의 프로필을 찾을 수 있습니다.',
    envOverrideTitle: '이 연결은 Hermes 실행 방식에 따라 고정되었습니다.',
    envOverrideDesc:
      '앱 외부의 시작 설정이 이 연결을 지정했으므로 아래 옵션은 읽기 전용입니다. 여기서 변경하려면 해당 설정 없이 Hermes를 다시 시작하거나 설정한 사람에게 문의하세요.',
    modeTitle: '연결 모드',
    localTitle: '로컬 게이트웨이',
    localDesc: '이 컴퓨터의 localhost에서 전용 Hermes 백엔드를 시작합니다. 기본 설정이며 오프라인에서도 작동합니다.',
    remoteTitle: '원격 게이트웨이',
    remoteDesc: '이 데스크톱 앱을 원격 Hermes 백엔드에 연결합니다.',
    remoteAuthHint:
      '호스팅 게이트웨이는 OAuth 또는 사용자 이름과 비밀번호를 사용합니다. 자체 호스팅 게이트웨이는 세션 토큰을 사용할 수 있습니다.',
    cloudTitle: 'Hermes Cloud',
    cloudDesc: 'Hermes Cloud에 한 번 로그인하면 URL을 붙여넣을 필요 없이 계정의 에이전트를 선택할 수 있습니다.',
    cloudBrowserPendingTitle: '브라우저에서 로그인을 완료하세요',
    cloudBrowserPendingDesc: '기본 브라우저에 Hermes Cloud 로그인 페이지가 열려 있습니다.',
    cloudCopySignInLink: '로그인 링크 복사',
    cloudCancelSignIn: '로그인 취소',
    cloudSignInLinkCopied: '로그인 링크를 복사했습니다',
    cloudSignInLinkCopiedMessage: '브라우저에 붙여넣어 로그인을 계속하세요.',
    cloudConnectFailed: '에이전트에 연결하지 못했습니다',
    cloudSignInFailed: 'Hermes Cloud 로그인 실패',
    remoteUrlTitle: '원격 URL',
    remoteUrlDesc: '원격 대시보드 백엔드의 기본 URL입니다. /hermes 같은 경로 접두사도 지원합니다.',
    probing: '해당 게이트웨이의 인증 방식 확인 중…',
    probeError:
      'Hermes가 해당 주소에 연결할 수 없습니다. URL이 맞는지, 상대 컴퓨터에서 Hermes가 실행 중인지 확인하세요. 응답이 오면 로그인 옵션이 표시됩니다.',
    signedIn: '로그인됨',
    signIn: '로그인',
    signOut: '로그아웃',
    signInWith: provider => `${provider} 계정으로 로그인`,
    authTitle: '인증',
    authSignedInPassword:
      '해당 게이트웨이는 사용자 이름과 비밀번호를 사용합니다. 로그인되어 있으며 세션은 자동 갱신됩니다.',
    authSignedInOauth: '해당 게이트웨이는 OAuth를 사용합니다. 로그인되어 있으며 세션은 자동 갱신됩니다.',
    authNeedsPassword:
      '해당 게이트웨이는 사용자 이름과 비밀번호를 사용합니다. 로그인하여 이 데스크톱 앱에 권한을 허용하세요.',
    authNeedsOauth: provider =>
      `해당 게이트웨이는 OAuth를 사용합니다. ${provider} 계정으로 로그인하여 이 데스크톱 앱에 권한을 허용하세요.`,
    tokenTitle: '세션 토큰',
    tokenDesc: 'REST 및 WebSocket 접근에 사용하는 대시보드 세션 토큰입니다. 저장된 토큰을 유지하려면 비워 두세요.',
    existingToken: value => `기존 토큰 ${value}`,
    savedToken: '저장됨',
    pasteSessionToken: '세션 토큰 붙여넣기',
    plainTextConfirmTitle: '게이트웨이 토큰을 평문으로 저장할까요?',
    plainTextConfirmDesc:
      '이 컴퓨터에서 운영체제 키체인 서비스를 찾지 못했습니다. 토큰이 앱의 연결 설정 파일에 암호화되지 않은 상태로 저장되며, 이 사용자로 실행되는 모든 프로세스가 읽을 수 있습니다. 암호화하여 저장하려면 시스템 키체인을 설치하거나 켜세요(Linux에서는 GNOME Keyring 또는 KWallet).',
    plainTextConfirmAction: '평문으로 저장',
    plainTextStoredTitle: '토큰이 평문으로 저장됨',
    plainTextStoredDesc:
      '보안 저장소를 사용할 수 없어 이 컴퓨터의 앱 연결 설정 파일에 토큰이 암호화되지 않은 상태로 저장되어 있습니다. 암호화하려면 시스템 키체인을 설치하거나 켜세요(Linux에서는 GNOME Keyring 또는 KWallet).',
    keychainEncryptionTitle: '운영체제 키체인으로 비밀 정보 암호화',
    keychainEncryptionDesc:
      '기본값은 꺼짐입니다. 켜면 앱의 연결 설정 파일에 저장된 액세스 토큰을 시스템 키체인(키체인 접근, GNOME Keyring 또는 Windows DPAPI)으로 암호화하며, 시스템이 권한이나 비밀번호를 요청할 수 있습니다. 등록한 게이트웨이의 토큰과 로그인 인증 정보는 이 설정과 관계없이 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다.',
    keychainEncryptionFailed: '비밀 정보 암호화 설정을 변경하지 못했습니다',
    testRemote: '원격 연결 테스트',
    saveForRestart: '다시 시작할 때 적용하도록 저장',
    saveAndReconnect: '저장 후 다시 연결',
    diagnostics: '진단',
    diagnosticsDesc: '파일 관리자에서 desktop.log를 표시합니다. 게이트웨이가 시작되지 않을 때 유용합니다.',
    openLogs: '로그 열기',
    incompleteTitle: '원격 게이트웨이 설정 미완료',
    incompleteSignIn: '원격으로 전환하기 전에 원격 URL을 입력하고 로그인하세요.',
    incompleteToken: '원격으로 전환하기 전에 원격 URL과 세션 토큰을 입력하세요.',
    incompleteSignInTest: '테스트하기 전에 원격 URL을 입력하고 로그인하세요.',
    incompleteTokenTest: '테스트하기 전에 원격 URL과 세션 토큰을 입력하세요.',
    enterUrlFirst: '먼저 원격 URL을 입력하세요.',
    restartingTitle: '게이트웨이 연결 다시 시작 중',
    savedTitle: '게이트웨이 설정을 저장했습니다',
    restartingMessage: '저장된 설정으로 Hermes Desktop이 다시 연결됩니다. 앱 화면은 열린 상태로 유지됩니다.',
    savedMessage: '다시 시작할 때 적용하도록 저장했습니다.',
    connectedTo: (baseUrl, version) => `${baseUrl}에 연결했습니다${version ? ` · Hermes ${version}` : ''}`,
    reachableTitle: '원격 게이트웨이 연결 가능',
    signedOutTitle: '로그아웃했습니다',
    signOutUnconfirmed: '이 앱에서 로그아웃했습니다. 원격 컴퓨터에서도 로그아웃되었는지는 확인하지 못했습니다.',
    signedOutMessage: '원격 게이트웨이 세션을 지웠습니다.',
    failedLoad: '게이트웨이 설정을 불러오지 못했습니다',
    signInFailed: '로그인 실패',
    signOutFailed: '로그아웃 실패',
    testFailed: '원격 게이트웨이 테스트 실패',
    applyFailed: '게이트웨이 설정을 적용하지 못했습니다',
    saveFailed: '게이트웨이 설정을 저장하지 못했습니다',
    sshTitle: 'SSH로 연결',
    sshDesc:
      'SSH로 원격 호스트에서 Hermes를 시작하고 이 앱까지 터널로 연결합니다. 직접 서비스를 시작하거나 외부에 공개할 필요가 없습니다. 해당 호스트에 SSH 키로 접속할 수 있어야 합니다.',
    sshTrustHint: '처음 제시된 호스트 키를 신뢰하고 고정합니다. 이후 키가 바뀌면 연결을 차단합니다.',
    sshHostTitle: '호스트',
    sshHostDesc: 'user@host 또는 ~/.ssh/config의 Host 별칭입니다.',
    sshHostPick: '호스트 선택…',
    sshHostPickTitle: '호스트',
    sshHostPickDesc: "~/.ssh/config의 Host 별칭을 선택하거나, '사용자 지정'으로 직접 입력하세요.",
    sshHostCustom: '사용자 지정(직접 입력)…',
    sshUserTitle: '사용자',
    sshUserDesc: '비워 두면 ~/.ssh/config 또는 현재 사용자를 사용합니다.',
    sshUserPlaceholder: '~/.ssh/config의 값',
    sshPortTitle: '포트',
    sshPortDesc: '비워 두면 22 또는 ~/.ssh/config의 포트를 사용합니다.',
    sshKeyTitle: '인증 키 파일',
    sshKeyDesc: '개인 키 경로입니다. 비워 두면 ssh-agent 또는 ~/.ssh/config를 사용합니다.',
    sshHermesPathTitle: 'Hermes 경로(선택 사항)',
    sshHermesPathDesc: '원격 hermes 실행 파일의 전체 경로입니다. 비워 두면 자동 감지합니다.',
    sshHermesPathPlaceholder: '자동 감지',
    sshTestConnection: 'SSH 테스트',
    sshConnect: '연결',
    sshButtonsHint: "'저장'을 누르면 다음 실행 시 적용되고, '연결'을 누르면 지금 바로 다시 연결됩니다.",
    sshReachable: (host, platform) => `연결 가능: ${host}(${platform}) — Hermes 발견`,
    sshIncompleteHost: '연결하기 전에 SSH 호스트를 입력하세요.',
    sshErrUnreachable: 'SSH로 호스트에 연결하지 못했습니다. 호스트, 포트, 네트워크를 확인하세요.',
    sshErrAuth:
      'SSH 인증을 완료하지 못했습니다. ssh-agent에 키를 등록(ssh-add)하거나 ~/.ssh/config에 IdentityFile을 설정하세요. Hermes는 SSH를 비대화형으로 실행합니다.',
    sshErrHostKey:
      '마지막 연결 이후 호스트 키가 변경되었습니다. 예상한 변경인지 확인한 뒤 ssh-keygen -R <host>를 실행하고 다시 연결하세요.',
    sshErrNotInstalled:
      '원격 호스트에 Hermes가 설치되어 있지 않습니다. 해당 호스트에 설치(curl -fsSL https://hermes-agent.nousresearch.com/install.sh | sh)하거나 Hermes 경로를 설정하세요.',
    sshErrPlatform:
      '지원하지 않는 원격 플랫폼입니다. Hermes Desktop SSH 모드는 Linux, macOS, Windows 원격 호스트를 지원합니다.',
    sshRetryPaused: seconds => `${seconds}초 후에 다시 시도할 수 있습니다.`,
    sshErrTimeout: 'SSH 연결 시간이 초과되었습니다. 호스트에 연결할 수 없거나 절전 상태일 수 있습니다.',
    sshErrUpdateRequired: 'Hermes Desktop SSH로 연결하기 전에 원격 호스트의 Hermes를 업데이트하세요.',
    sshErrInteractiveAuth:
      'Tailscale SSH는 브라우저에서 대화형 확인이 필요합니다. 터미널에서 `ssh <host> true`를 실행해 확인을 완료한 뒤 다시 시도하세요. Hermes는 SSH를 비대화형으로 실행합니다.',
    sshErrUnknown: 'SSH로 연결하지 못했습니다.'
  },
  vault: {
    title: '비밀번호 및 로그인',
    blurb:
      '“GitHub에 로그인해 줘”라고 말하면 에이전트가 대신 로그인합니다. 처음 로그인 페이지를 만나면 그 자리에서 로그인 정보를 물어보고, 그다음부터는 알아서 처리합니다. 비밀번호는 Hermes를 실행 중인 컴퓨터에 암호화되어 저장되고 페이지에 바로 입력되므로 모델은 비밀번호를 볼 수 없습니다.',
    count: n => `${n}개 저장됨`,
    loadFailed: '인증 정보 보관함 항목을 불러오지 못했습니다',
    empty: '저장된 항목이 없습니다',
    emptyDesc:
      "여기에 미리 추가하지 않아도 됩니다. 에이전트에게 사이트 로그인을 요청하면 그 자리에서 로그인 정보를 한 번 물어봅니다. 미리 입력해 두려면 '추가'를 누르세요.",
    add: '추가',
    addTitle: '로그인 정보, 카드 또는 주소 추가',
    addDescription: 'Hermes를 실행 중인 컴퓨터에 암호화되어 저장됩니다. 에이전트는 비밀번호를 볼 수 없습니다.',
    added: '저장했습니다.',
    adding: '저장 중…',
    addConfirm: '저장',
    kindField: '종류',
    kinds: {
      login: '로그인 정보',
      payment: '결제 카드',
      address: '주소'
    },
    labelField: '이름',
    labelPlaceholder: '예: GitHub 업무 계정',
    labelRequired: '이름을 입력하세요.',
    originField: '사이트 주소',
    originPlaceholder: 'https://github.com',
    originPlaceholderCheckout: 'https://shop.example.com',
    originInvalid: 'https://example.com 같은 올바른 URL을 입력하세요.',
    identifierTypeField: '아이디 유형',
    identifierTypes: {
      email: '이메일',
      phone: '전화번호',
      username: '사용자 이름'
    },
    identifierField: '아이디',
    identifierShown: identifier => identifier,
    passwordField: '비밀번호',
    loginFieldsRequired: '아이디와 비밀번호를 입력하세요.',
    cardNumberField: '카드 번호',
    cardNameField: '카드 소유자 이름',
    expMonthField: '만료 월',
    expYearField: '만료 연도',
    cvcField: 'CVC',
    postalField: '우편번호',
    addressLine1Field: '주소 1',
    addressLine2Field: '주소 2',
    cityField: '도시',
    stateField: '주/지역',
    countryField: '국가',
    optional: '(선택 사항)',
    createdOn: date => `${date}에 추가됨`,
    deleteAction: '저장된 항목 삭제',
    editAction: '저장된 항목 편집',
    editTitle: '저장된 항목 편집',
    editDescription: '저장된 비밀 값은 다시 표시되지 않습니다. 비밀 값 입력란을 비워 두면 저장된 값이 유지됩니다.',
    editConfirm: '변경 사항 저장',
    saving: '저장 중…',
    updated: '저장된 항목을 업데이트했습니다',
    keepSecretPlaceholder: '비워 두면 유지',
    editOutdated: '이 항목이 변경되었습니다. 닫았다가 다시 열어 최신 내용을 편집하세요.',
    editUnsupported:
      '이 Hermes 버전에서는 저장된 항목을 아직 편집할 수 없습니다. Hermes를 업데이트하거나, 이 항목을 삭제한 뒤 다시 추가하세요.',
    otpField: '인증 앱 키',
    otpPlaceholder: 'Base32 비밀 값 또는 otpauth:// 링크',
    otpHint:
      '2단계 인증을 켤 때 사이트에서 보여 주는 “설정 키”입니다. 저장해 두면 Hermes가 직접 인증 코드를 생성합니다.',
    twoFactorBadge: '2단계 인증 자동',
    deleteTitle: '이 항목을 삭제할까요?',
    deleteDescription: label => `“${label}” 항목이 삭제됩니다. 이 작업은 되돌릴 수 없습니다.`,
    deleteConfirm: '삭제',
    sources: {
      title: '비밀번호 관리자',
      blurb:
        '설치된 비밀번호 관리자는 자동으로 감지됩니다. 로그인 정보가 처음 필요할 때 에이전트가 잠금 해제를 요청하며(세션당 한 번), 메모리에는 세션 토큰만 남습니다. 에이전트는 마스터 비밀번호나 로그인 정보를 볼 수 없습니다.',
      toggleFailed: '비밀번호 관리자 설정을 변경하지 못했습니다',
      notInstalled: name =>
        `감지되지 않았습니다. ${name} 명령줄 도구를 설치하고 로그인하면 Hermes가 자동으로 감지합니다.`,
      disabledDesc: '감지되었지만 Hermes에서 꺼져 있습니다.',
      lockedDesc:
        '감지되었습니다. 로그인 정보가 필요할 때 에이전트가 잠금 해제를 요청합니다. 지금 잠금 해제할 수도 있습니다.',
      unlockedDesc:
        "'잠금'을 선택하거나 Hermes가 종료될 때까지 잠금 해제 상태가 유지되어 루틴과 대화에서 계속 접근할 수 있습니다. 대화형 1Password 세션은 더 일찍 만료될 수 있습니다.",
      statusLocked: '잠김',
      statusNotDetected: '감지되지 않음',
      statusOff: '꺼짐',
      statusUnlocked: '잠금 해제됨',
      unlock: '잠금 해제',
      unlocking: '잠금 해제 중…',
      lock: '잠금',
      unlocked: name => `이 세션 동안 ${name} 잠금이 해제되었습니다.`,
      unlockTitle: name => `${name} 잠금 해제`,
      unlockDescription:
        '마스터 비밀번호를 입력하세요. Hermes를 실행 중인 컴퓨터의 비밀번호 관리자에 전달한 뒤 폐기하며, 저장하거나 기록하지 않고 에이전트에도 표시하지 않습니다.',
      masterPasswordPlaceholder: '마스터 비밀번호'
    }
  },
  backup: {
    intro: '에이전트를 파일로 저장하거나 Hermes Cloud로 복사합니다.',
    backupCommand: 'Hermes 전체 백업',
    transferCommand: 'Hermes Cloud로 이전',
    backupTitle: 'Hermes 전체 백업',
    backupHelp:
      '모든 프로필, 설정, 메모리, 스킬, 예약 작업, 대화 기록, 키를 파일 하나에 모두 담습니다. 다른 사람에게 공개하지 마세요.',
    unavailableHere:
      '이 에이전트에서는 사용할 수 없습니다. 설정이 해당 컴퓨터의 설정 파일이 아니라 원격 구성에 있는데, 백업과 이전은 그 파일을 복사하기 때문입니다.',
    backup: '백업',
    backupRunning: '백업 중…',
    backupSaved: '저장했습니다.',
    backupKept: path => `Hermes를 실행 중인 컴퓨터에 보관됨: ${path}`,
    backupFailed: '백업을 완료하지 못했습니다',
    transferTitle: 'Hermes Cloud로 이전',
    transferHelp: '에이전트를 Hermes Cloud로 복사합니다. 지금 쓰는 에이전트는 바뀌지 않습니다.',
    signInTitle: 'Hermes Cloud에 로그인',
    signInHelp: '클라우드 에이전트가 속한 Nous 계정을 사용하세요.',
    signIn: '로그인',
    allowAccessTitle: 'Hermes Cloud 컴퓨터 접근 허용',
    allowAccessHelp:
      'Nous Portal에 로그인되어 있습니다. Hermes가 Hermes Cloud 컴퓨터에 접근할 수 있도록 한 번만 허용하면 여기에 표시됩니다.',
    allowAccess: 'Hermes Cloud 컴퓨터 접근 허용',
    signInWebappHelp: '제공업체 설정에서 Nous Portal에 로그인한 뒤 여기로 돌아오세요.',
    openProviders: '제공업체 열기',
    pickOrg: '팀 선택',
    chooseAgent: '복사할 곳을 선택하세요',
    provisioning: '설정 중…',
    down: '오프라인',
    noAgentsTitle: '아직 클라우드 컴퓨터가 없습니다',
    noAgentsHelp: 'Nous Portal에서 만든 뒤 여기로 돌아오세요.',
    openPortal: '포털 열기',
    newAgentTitle: '새 클라우드 컴퓨터',
    machinesNotListed: '아직 클라우드 컴퓨터 목록을 불러오지 못했습니다.',
    newAgentHelp: 'Nous Portal에서 만든 뒤 여기로 돌아오세요.',
    pitchTitle: 'Hermes Cloud로 이전하면 좋은 점',
    pitchPoints: [
      '항상 실행: 컴퓨터가 절전 모드이거나 꺼져 있어도 에이전트가 계속 작업하고 응답하며 예약 작업을 실행합니다.',
      '모바일 앱에서도 그대로: 휴대폰에서도 같은 에이전트와 지난 기록을 이어서 대화할 수 있습니다.',
      '어디서나 같은 에이전트: 데스크톱, 웹, 모바일이 모두 한곳에 연결됩니다.',
      '지금 쓰는 에이전트는 그대로: 옮기지 않고 복사합니다.'
    ],
    agentsTitle: '복사할 에이전트',
    collision: (cloud, name) =>
      `${cloud}에 이름이 ${name}인 에이전트가 이미 있습니다. 이 에이전트의 새 이름을 입력하세요.`,
    invalidName: '영문 소문자, 숫자, 하이픈(-), 밑줄(_)만 사용할 수 있습니다. “default”는 사용할 수 없습니다.',
    duplicateName: '복사할 다른 에이전트와 이름이 같습니다.',
    renameLabel: agent => `${agent}의 새 이름`,
    copyAgents: (count, cloud) => `에이전트 ${count}개를 ${cloud}에 복사`,
    botNote: agent =>
      `${agent}에 복사된 메시징 봇(Telegram, Discord 등)은 꺼져 있고 예약 작업은 일시 중지되므로 이 컴퓨터가 계속 응답합니다. 로그인 정보는 복사되지 않습니다. 복사한 곳에서 다시 로그인하세요.`,
    cancel: '취소',
    stepBackup: '에이전트 파일 준비 중',
    stepUpload: '업로드 중',
    stepRestore: agent => `${agent}에 적용 중`,
    doneTitle: '에이전트를 복사했습니다',
    doneAgents: (count, cloud) => `에이전트 ${count}개를 ${cloud}에 추가했습니다. 기존 에이전트는 그대로 유지됩니다.`,
    signInsAgain: (providers, cloud) =>
      `${cloud}에서 ${providers}에 다시 로그인하세요. 로그인 정보는 함께 복사되지 않습니다.`,
    notAdded: (name, error) => `${name} 에이전트를 추가하지 못했습니다. ${error}`,
    botsOff: (bots, agent) =>
      `${bots} 봇은 ${agent}에 꺼진 상태로 복사되었습니다. 준비되면 연결 → 메시징(기존 인터페이스: 메시징)에서 전환하세요. 여기서는 끄고 해당 환경에서 켜면 됩니다.`,
    routinesPaused: (count, agent) =>
      `예약 작업 ${count}개가 ${agent}에 일시 중지된 상태로 복사되어, 지금은 여기서만 실행됩니다. 준비되면 예약 작업 페이지에서 전환하세요. 여기서는 일시 중지하고 해당 환경에서 재개하면 됩니다.`,
    undo: '실행 취소',
    undoing: '실행 취소 중…',
    openAgent: '에이전트 열기',
    undoneTitle: '실행 취소했습니다',
    undoneHelp: agent => `이번 작업으로 ${agent}에서 바뀐 내용을 모두 되돌렸습니다.`,
    startAgain: '처음부터 다시',
    errorTitle: '이전이 중단되었습니다',
    sourceChanged:
      '원본 주소가 변경되었거나 주소를 확인하지 못했습니다. 처음부터 다시 시작해 원본을 확인한 후 이전하세요.',
    partialHelp: agent =>
      `${agent}에 이번 이전의 일부가 이미 반영되었을 수 있습니다. 실행 취소하면 이전하기 전 상태로 되돌립니다.`,
    retry: '다시 시도'
  },
  providers: {
    connectAccount: '계정 연결',
    haveApiKey: 'API 키로 연결하시겠어요?',
    intro: 'API 키를 복사할 필요 없이 구독 계정으로 로그인하세요. Hermes가 앱에서 브라우저 로그인을 진행합니다.',
    connected: '연결됨',
    collapse: '접기',
    connectAnother: '다른 제공업체 연결',
    otherProviders: '다른 제공업체',
    disconnect: '연결 해제',
    disconnectInTerminal: '연결 해제(터미널에서 제거 명령 실행)',
    removeConfirm: provider => `${provider} 계정을 제거할까요?`,
    removeExternalGeneric: provider => `${provider} 계정은 자체 CLI에서 관리합니다. 해당 CLI에서 제거하세요.`,
    removeKeyManaged: provider => `${provider} 계정은 API 키로 설정되어 있습니다. API 키 페이지에서 제거하세요.`,
    removeTerminalConfirm: (provider, command) =>
      `${provider} 연결을 해제할까요? 터미널에서 “${command}” 명령을 실행하여 인증 정보를 지웁니다.`,
    removeTerminalRunning: provider => `터미널에서 ${provider} 연결 해제 중…`,
    removedTitle: '계정을 제거했습니다',
    removedMessage: provider => `${provider} 계정을 제거했습니다.`,
    revokeFailedTitle: '로컬 인증 정보 제거됨 — 제공업체 접근 권한 취소 실패',
    revokeFailedMessage: provider =>
      `${provider}의 로컬 로그인은 제거했지만 제공업체 쪽 접근 권한은 취소하지 못했습니다.`,
    revokeFailedMessageWithUrl: (provider, url) =>
      `${provider}의 로컬 로그인은 제거했지만 제공업체 쪽 접근 권한은 취소하지 못했습니다. ${url}에서 접근 권한을 취소하세요.`,
    manageConnections: '연결된 앱 관리',
    signOutLocal: '이 Hermes에서 로그아웃',
    disconnectAccount: '계정 연결 해제',
    signOutConfirm: '이 계정으로 로그인한 다른 기기는 연결된 상태로 유지됩니다.',
    disconnectConfirm: '제공업체에서 Hermes의 접근 권한을 취소하고, 이 Hermes에 저장된 인증 정보를 제거합니다.',
    failedRemove: provider => `${provider} 계정을 제거하지 못했습니다`,
    noProviderKeys: '사용 가능한 제공업체 API 키가 없습니다.',
    searchKeys: '제공업체 검색…',
    noKeysMatch: '검색어와 일치하는 제공업체가 없습니다.',
    localEndpoint: {
      title: '로컬 / 사용자 지정 엔드포인트',
      description: 'Hermes를 OpenAI 호환 엔드포인트(Zyphra, vLLM, llama.cpp, Ollama 등)에 연결합니다.'
    },
    loading: '제공업체 불러오는 중…'
  },
  credentials: {
    pasteKey: '키 붙여넣기',
    pasteLabelKey: label => `${label} 키 붙여넣기`,
    optional: '선택 사항',
    enterValueFirst: '먼저 값을 입력하세요.',
    couldNotSave: '인증 정보를 저장하지 못했습니다.',
    remove: '제거',
    getKey: '키 발급받기',
    saving: '저장 중'
  },
  uninstallSection: {
    dangerZone: '위험 구역',
    checkingInstalled: '설치된 항목 확인 중…',
    uninstallHermes: 'Hermes 제거',
    managedBody: '이 설치본은 시스템에서 관리하므로 Hermes에서 직접 제거할 수 없습니다.',
    dataKept: path => `설정, 대화, 비밀 정보는 ${path}에 저장되어 있습니다. 앱을 제거해도 삭제되지 않습니다.`,
    openAppsSettings: 'Windows 앱 설정 열기',
    chooseHowMuch:
      '제거할 범위를 선택하세요. 작업을 마무리하기 위해 앱이 종료되며, 설치 프로그램을 다시 실행하면 언제든 다시 설치할 수 있습니다.',
    confirmUninstall: '제거 확인',
    confirmBody: what => `다음 항목을 제거합니다. 이 작업은 되돌릴 수 없습니다.\n${what}`,
    appLabel: '앱:',
    couldNotStart: '제거를 시작하지 못했습니다.',
    uninstalling: '제거 중…',
    yesUninstall: '제거',
    options: {
      gui: {
        title: '대화 GUI만 제거',
        description: '이 데스크톱 앱을 제거합니다. Hermes Agent, 설정, 대화는 모두 유지됩니다.',
        consequence: '데스크톱 대화 GUI(이 앱과 앱 데이터)'
      },
      lite: {
        title: 'GUI와 에이전트 제거, 데이터 유지',
        description: '앱과 Hermes Agent를 제거하되, 나중에 다시 설치할 수 있도록 설정, 대화, 비밀 정보는 유지합니다.',
        consequence: '대화 GUI와 Hermes Agent(설정, 대화, 비밀 정보는 유지)'
      },
      full: {
        title: '모두 제거',
        description: '앱, 에이전트, 모든 사용자 데이터(설정, 대화, 예약 작업, 비밀 정보, 로그)를 제거합니다.',
        consequence: '모든 항목 — 대화 GUI, Hermes Agent, 그리고 모든 설정, 대화, 비밀 정보, 로그'
      }
    }
  }
} satisfies NonNullable<TranslationOverrides['settings']>
