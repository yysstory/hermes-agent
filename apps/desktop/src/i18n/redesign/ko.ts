import { koreanWait } from '../ko_format'

import type { RedesignOverlay } from './types'

export const koRedesign: RedesignOverlay = {
  inbox: {
    emptyDesc:
      '수신함에는 이 에이전트의 루틴이 보낸 결과가 표시됩니다. 각 루틴의 전달 설정과 최근 실행은 루틴 메뉴에서 확인하세요.',
    newResultsTitle: count => `새 루틴 결과 ${count}개`
  },
  gatewayAutostart: {
    changeLater: '설정 → 시스템 → 시작에서 언제든 변경할 수 있습니다.'
  },
  sharedMetrics: {
    collectedReliability:
      '앱 상태: 비정상 종료, 시작·응답 속도, 업데이트, 메시징 연결, 연결한 컴퓨터의 유형별 개수, 컴퓨터의 로그인·시작 방식, 연결 성공 여부',
    collectedMilestones: '초기 설정: 완료한 단계, 제공업체 연결, 스킬·플러그인·루틴 수',
    sending:
      '공유하면 Hermes가 이 에이전트의 무작위 ID와 함께 하루 한 번 Nous에 통계를 보냅니다. Hermes가 설치되었다는 일회성 기록을 제외하면 동의하기 전의 통계는 전송하지 않습니다. 설정에서 언제든 바꿀 수 있습니다.',
    sendDesc:
      '이 에이전트의 무작위 ID와 함께 집계 수치만 하루 한 번 전송합니다. 메시지, 파일, 경로, 오류 내용은 절대 전송하지 않습니다.',
    consentBody:
      'Hermes는 대화 길이, 실행된 모델과 도구, 실패 시점 등 사용 방식을 집계할 수 있습니다. 메시지, 파일, 경로, 오류 내용은 절대 기록하지 않습니다.',
    collectedActivity: '대화: 길이, 결과, 오류 유형, 일별 활동 시간'
  },
  appTour: {
    capabilities: {
      text: '에이전트가 사용할 수 있는 스킬, 도구, 플러그인입니다. 여기에서 더 추가하세요.'
    },
    messaging: {
      text: 'Telegram, Slack, Discord 등에서 에이전트를 이용하세요.'
    },
    newSession: {
      text: '새 대화는 컨텍스트가 따로 유지됩니다. 작업마다 하나씩 사용하세요.'
    }
  },
  firstRun: {
    intro: {
      greeting: '안녕하세요, 에이전트입니다.'
    }
  },
  connectors: {
    disclaimer: '연결은 선택 사항입니다. 에이전트가 사용할 앱만 권한을 허용하세요.',
    namedAccount: (app, alias) => `에이전트가 이 ${app} 계정에 붙인 이름은 ${alias}입니다.`,
    unavailable: '이 대화에서는 커넥터를 사용할 수 없습니다.'
  },
  catalog: {
    toolsets: {
      mostUsedBlurb: '이 에이전트가 가장 자주 사용하는 도구 모음입니다.',
      essentialsBlurb: '일상적인 에이전트 작업에 쓰는 도구입니다.',
      themes: {
        recall: {
          blurb: '에이전트가 기억하는 내용과 검색할 수 있는 스킬 및 기록입니다.'
        },
        more: {
          blurb: '이 에이전트에서 켤 수 있는 나머지 도구입니다.'
        }
      }
    },
    installDescription: '이 스킬은 새 대화부터 사용할 수 있습니다. 신뢰하는 출처에서만 설치하세요.',
    installHint: '설치 전에 출처를 검토하세요. 변경 사항은 새 대화부터 적용됩니다.'
  },
  connectorsPage: {
    page: {
      noMatchBody: '일치하는 항목이 없습니다. MCP 서버를 직접 추가해 에이전트가 사용할 도구를 늘려 보세요.'
    },
    dialog: {
      disconnectBody:
        '이 에이전트뿐 아니라 같은 Nous 계정을 사용하는 모든 에이전트에서 계정 연결이 해제됩니다. 언제든 다시 연결할 수 있습니다.',
      appSwitch: name => `에이전트의 ${name} 사용 허용`,
      nousLine: 'Nous 앱 연결은 에이전트가 아니라 계정에 저장됩니다.',
      rulesSignIn: '여기서 에이전트가 할 수 있는 작업을 변경하려면 로그인하세요.'
    },
    accounts: {
      removeBody:
        '이 에이전트뿐 아니라 같은 Nous 계정을 사용하는 모든 에이전트에서 연결된 계정이 제거됩니다. 다른 계정은 연결된 상태로 유지됩니다.'
    },
    tools: {
      summaryTitle: name => `에이전트가 ${name}에서 할 수 있는 작업`,
      summaryPreviewTitle: name => `연결하면 에이전트가 ${name}에서 할 수 있는 작업`,
      goneBody:
        '에이전트가 더 이상 이 앱의 도구를 호출할 수 없습니다. 직접 제거할 때까지 행은 그대로 남아 있어 갑자기 사라지는 항목은 없습니다.'
    }
  },
  common: {
    bots: '에이전트'
  },
  boot: {
    steps: {
      connectingGateway: '컴퓨터에 연결 중',
      loadingSessions: '최근 대화 불러오는 중'
    },
    failure: {
      remoteTitle: '원격 컴퓨터 로그인이 필요합니다',
      remoteDescription:
        '원격 컴퓨터 세션이 만료되었습니다. 다시 연결하려면 다시 로그인하세요. 대화나 설정은 삭제되지 않습니다.',
      useLocalGateway: '로컬 컴퓨터 사용',
      gatewaySettings: '컴퓨터 설정',
      remoteSignInHint: signInLabel =>
        `저장된 원격 브라우저 세션에서 로그아웃한 후 '${signInLabel}' 화면을 엽니다. 내장 백엔드로 전환하려면 '로컬 컴퓨터 사용'을 선택하세요.`,
      remoteFailureHint: '컴퓨터 설정에서 URL과 로그인 상태를 확인하거나 로컬 컴퓨터로 전환하세요.',
      cloudDownDescription:
        '연결된 Nous 관리형 클라우드 에이전트가 서버 오류를 반환하고 있습니다. 여기서는 다시 시작할 수 없습니다. 상태를 확인하거나 로컬 컴퓨터로 전환하거나 지원을 요청하세요.',
      signedInMessage: '원격 컴퓨터에 다시 연결하는 중…',
      signInToRemoteGateway: '원격 컴퓨터에 로그인'
    }
  },
  notifications: {
    errors: {
      gatewayAuthFailed:
        '이 Hermes가 저장된 로그인 정보를 더 이상 받아들이지 않습니다. 설정 → 컴퓨터에서 다시 로그인하거나 새 액세스 토큰을 붙여넣은 후 다시 시도하세요.'
    },
    actions: {
      openGateways: '컴퓨터 설정 열기'
    },
    voice: {
      liveDelegationFailed: '요청을 에이전트에 전달하지 못했습니다',
      couldNotStartSession: '음성 대화를 시작하지 못했습니다',
      liveEnded: '실시간 음성 대화가 종료되었습니다',
      liveEndedConnectionLost: '실시간 음성 대화 연결이 끊겼습니다.',
      liveEndedClosed: '서비스에서 실시간 음성 대화를 종료했습니다.'
    },
    native: {
      inputBody: '에이전트가 응답을 기다리고 있습니다.',
      turnDoneTitle: '에이전트 작업 완료'
    }
  },
  promptNotices: {
    sessionCommands: {
      busy: command =>
        `이 대화는 작업 중입니다. 에이전트가 아직 응답하고 있습니다. '중지' 버튼 또는 터미널의 Ctrl+C로 현재 응답을 멈춘 뒤 명령을 실행하세요: /${command}`,
      busyCompressing: command =>
        `이 대화는 작업 중입니다. /compress가 실행 중이므로 완료된 뒤 명령을 실행하세요: /${command}`,
      titleSet: (title, queued) => `대화 제목을 설정했습니다: ${title}${queued ? '(대화가 시작되면 적용됩니다)' : ''}`,
      titleCleared: '대화 제목을 지웠습니다.'
    },
    desktopCommands: {
      configFooter:
        '설정 화면에서 변경하거나, Hermes를 실행 중인 컴퓨터에서 `hermes config edit`로 config.yaml을 편집하세요.',
      historyHermes: '에이전트',
      saveLegacyRefused:
        '저장하지 않았습니다. 연결된 컴퓨터의 Hermes는 민감 정보 가리기, 파일명 지정, JSON 이외 형식의 내보내기를 지원하지 않습니다. Hermes를 업데이트하거나 옵션 없이 /save를 실행해 해당 컴퓨터에 원본 JSON을 저장하세요.',
      savedOnHost: path => `Hermes를 실행 중인 컴퓨터에 저장했습니다: ${path}`,
      exportRemote:
        '/export는 이 컴퓨터가 아니라 Hermes를 실행 중인 컴퓨터에 있는 에이전트를 내보냅니다. 해당 컴퓨터에서 `hermes profile export`를 실행하세요.',
      importRemote:
        '/import는 이 컴퓨터가 아니라 Hermes를 실행 중인 컴퓨터에 에이전트를 설치합니다. 해당 컴퓨터에서 `hermes profile import <archive>`를 실행하세요.',
      checkpointsDisabled: '이 대화는 체크포인트가 꺼져 있습니다. config.yaml에서 checkpoints.enabled를 설정하세요.',
      backupUsage: '사용법: /backup export [agent] | /backup import — /backup snapshot은 터미널에서 실행됩니다'
    }
  },
  keybinds: {
    categories: {
      profiles: '에이전트',
      session: '대화'
    },
    actions: {
      'nav.profiles': '에이전트 열기',
      'nav.cron': '루틴 열기',
      'view.toggleProfileRail': '에이전트 바 표시/숨기기',
      'profile.default': '기본 에이전트로 전환',
      'profile.switch.1': '에이전트 1로 전환',
      'profile.switch.2': '에이전트 2로 전환',
      'profile.switch.3': '에이전트 3으로 전환',
      'profile.switch.4': '에이전트 4로 전환',
      'profile.switch.5': '에이전트 5로 전환',
      'profile.switch.6': '에이전트 6으로 전환',
      'profile.switch.7': '에이전트 7로 전환',
      'profile.switch.8': '에이전트 8로 전환',
      'profile.switch.9': '에이전트 9로 전환',
      'profile.switch.10': '에이전트 10으로 전환',
      'profile.switch.11': '에이전트 11로 전환',
      'profile.switch.12': '에이전트 12로 전환',
      'profile.switch.13': '에이전트 13으로 전환',
      'profile.switch.14': '에이전트 14로 전환',
      'profile.switch.15': '에이전트 15로 전환',
      'profile.switch.16': '에이전트 16으로 전환',
      'profile.switch.17': '에이전트 17로 전환',
      'profile.switch.18': '에이전트 18로 전환',
      'profile.next': '다음 에이전트',
      'profile.prev': '이전 에이전트',
      'profile.toggleAll': '전체 에이전트 보기 전환',
      'profile.create': '에이전트 만들기',
      'agents.new': '새 에이전트(에이전트 페이지)',
      'nav.artifacts': '라이브러리 열기',
      'session.new': '새 대화',
      'session.newTab': '새 대화 탭',
      'session.next': '다음 대화',
      'session.prev': '이전 대화',
      'session.slot.1': '최근 대화 1로 전환',
      'session.slot.2': '최근 대화 2로 전환',
      'session.slot.3': '최근 대화 3으로 전환',
      'session.slot.4': '최근 대화 4로 전환',
      'session.slot.5': '최근 대화 5로 전환',
      'session.slot.6': '최근 대화 6으로 전환',
      'session.slot.7': '최근 대화 7로 전환',
      'session.slot.8': '최근 대화 8로 전환',
      'session.slot.9': '최근 대화 9로 전환',
      'session.focusSearch': '대화 검색',
      'session.togglePin': '현재 대화 고정/해제',
      'session.archive': '현재 대화 보관',
      'view.toggleSidebar': '대화 사이드바 표시/숨기기',
      'view.cycleSidebarGrouping': '대화 그룹 방식 전환'
    }
  },
  settings: {
    subpages: {
      gatewayConnection: '기본 컴퓨터'
    },
    nav: {
      gateway: '컴퓨터',
      sessions: '대화 및 기록'
    },
    plugins: {
      installModal: {
        profileLabel: '플러그인을 설치할 에이전트',
        desktopTargetFromPackage: '위 패키지에서 이 앱으로 불러옵니다. 모든 에이전트에 동일하게 적용됩니다.'
      }
    },
    backup: {
      pitchPoints: [
        '항상 실행: 컴퓨터가 절전 모드이거나 꺼져 있어도 에이전트가 계속 작업하고 응답하며 루틴을 실행합니다.',
        '모바일 앱에서도 그대로: 휴대폰에서도 같은 에이전트와 지난 기록을 이어서 대화할 수 있습니다.',
        '어디서나 같은 에이전트: 데스크톱, 웹, 모바일이 모두 한곳에 연결됩니다.',
        '지금 쓰는 에이전트는 그대로: 옮기지 않고 복사합니다.'
      ],
      botNote: agent =>
        `${agent}에 복사된 메시징 봇(Telegram, Discord 등)은 꺼져 있고 루틴은 일시 중지되므로 이 컴퓨터가 계속 응답합니다. 로그인 정보는 복사되지 않습니다. 복사한 곳에서 다시 로그인하세요.`,
      backupHelp:
        '모든 에이전트, 설정, 메모리, 스킬, 루틴, 대화 기록, 키를 파일 하나에 모두 담습니다. 다른 사람에게 공개하지 마세요.',
      routinesPaused: (count, agent) =>
        `루틴 ${count}개가 ${agent}에 일시 중지된 상태로 복사되어, 지금은 여기서만 실행됩니다. 준비되면 루틴 페이지에서 전환하세요. 여기서는 일시 중지하고 해당 환경에서 재개하면 됩니다.`
    },
    vault: {
      otpHint:
        '2단계 인증을 켤 때 사이트에서 보여 주는 “설정 키”입니다. 저장해 두면 에이전트가 직접 인증 코드를 생성합니다.'
    },
    notifications: {
      kinds: {
        input: {
          description: '에이전트가 질문했거나 비밀번호 또는 비밀 값이 필요합니다.'
        },
        inbox: {
          label: '루틴 결과',
          description: '루틴이 끝나 결과가 수신함에 도착했습니다.'
        }
      }
    },
    searchPlaceholder: {
      gateway: '컴퓨터 연결…',
      sessions: '보관된 대화 검색…'
    },
    appearance: {
      reactionsDesc: 'iMessage처럼 메시지에 이모지로 반응합니다. 에이전트도 내 메시지에 반응할 수 있습니다.',
      tipsDesc:
        '앱과 에이전트가 가끔 팁을 보여 줍니다. 각 팁은 한 번만 표시됩니다. 처음 30일이 지나면 자동으로 꺼지며, 다시 켤 수 있습니다.',
      toursDesc:
        '앱 사용법을 안내하면서 에이전트가 각 단계를 강조 표시합니다. 처음 30일이 지나면 자동으로 꺼지며, 다시 켤 수 있습니다.',
      themeProfileNote: profile => `${profile}에 저장됩니다. 에이전트마다 테마를 별도로 유지합니다.`,
      sessionDensityTitle: '대화 목록 표시 밀도',
      sessionDensityDesc: '사이드바의 대화 제목 아래에 표시할 정보의 양을 선택하세요.'
    },
    uninstallSection: {
      options: {
        full: {
          description: '앱, 에이전트, 모든 사용자 데이터(설정, 대화, 루틴, 비밀 정보, 로그)를 제거합니다.'
        }
      }
    },
    memoryLayers: {
      noProviderDesc:
        '에이전트는 아래의 내장 메모리만 사용합니다. 외부 제공업체를 추가하려면 에이전트 설정 → 메모리 → 설정 더 보기에서 선택하세요.',
      builtinDesc:
        'MEMORY.md와 USER.md는 외부 제공업체와 별개인 에이전트 자체 메모리입니다. 기본적으로 두 파일을 모두 대화에 불러오며, 에이전트 설정 → 메모리에서 각각 끌 수 있습니다. 외부 제공업체는 이 메모리에 추가로 사용됩니다.',
      selectedDesc: current =>
        `아직 적용되지 않았습니다. 이 선택을 저장하기 전까지 대화에서는 기존 설정(${current})을 계속 사용합니다.`,
      providerDesc: name => `내장 계층에 더해, ${name}에 저장된 메모리도 모든 대화에 불러옵니다.`
    },
    about: {
      channel: {
        backendTitle: '컴퓨터 업데이트 채널',
        heldBody: v =>
          `이 빌드는 릴리스 ${v}보다 새 버전입니다. 대화가 이미 사용 중인 Hermes 런타임을 ${v}에서 열 수 없으므로, 더 새로운 릴리스가 나올 때까지 이 빌드를 유지합니다.`
      }
    },
    connections: {
      title: '등록된 컴퓨터',
      intro:
        '로컬 컴퓨터를 비롯해, 원격·SSH·클라우드 연결로 접근할 수 있고 Hermes가 실행 중인 모든 컴퓨터를 관리합니다.',
      stagedNote:
        '모든 컴퓨터가 연결된 상태로 유지됩니다. 에이전트, 대화, 메시징, 루틴은 각 컴퓨터에 그대로 남으며, 대화 목록에서 모든 컴퓨터의 대화를 한꺼번에 볼 수 있습니다.',
      launchModeTitle: '시작 시 마지막으로 사용한 컴퓨터의 대화로 돌아가기',
      launchModeDesc: '끄면 기본 컴퓨터의 대화를 엽니다.',
      searchPlaceholder: '컴퓨터 검색…',
      noSearchResults: '검색어와 일치하는 컴퓨터가 없습니다.',
      addConnection: '컴퓨터 추가',
      kindRemote: '원격 컴퓨터',
      kindRemoteDesc: 'LAN, Tailscale 또는 인터넷을 통해 HTTP(S)로 접근할 수 있는, Hermes가 실행 중인 컴퓨터입니다.',
      urlTitle: '컴퓨터 URL',
      headersTitle: '추가 연결 헤더',
      headersDesc:
        '해당 컴퓨터에 보내는 모든 HTTP 및 WebSocket 요청에 포함됩니다. Cloudflare Access(CF-Access-Client-Id / CF-Access-Client-Secret) 같은 접근 프록시에 사용합니다. 값은 암호화하지 않고 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다. Hermes가 관리하는 헤더(Authorization, Cookie, Host 등)는 무시됩니다.',
      duplicateUrl: label => `이 컴퓨터 URL을 사용하는 연결이 이미 있습니다(‘${label}’).`
    },
    managedUpdates: {
      intro:
        '데스크톱 앱이 관리하는 SSH 설치본을 일관된 절차로 업데이트합니다. 실행 중인 대화가 끝나기를 기다린 뒤 원격 체크아웃을 업데이트하고, 각 에이전트를 복원하며 결과 기록을 남깁니다.',
      progress: '실행 중인 대화를 마무리하고 원격 설치본을 업데이트한 뒤 에이전트를 복원하는 중…',
      scopesRestored: profiles => `복원된 에이전트: ${profiles}`,
      scopeNotRestored: (profile, error) => `“${profile}” 에이전트를 복원하지 못했습니다: ${error}`
    },
    gateway: {
      loading: '컴퓨터 설정 불러오는 중…',
      unavailableTitle: '컴퓨터 설정을 사용할 수 없음',
      webappHostDesc:
        '웹앱은 항상 이를 제공하는 컴퓨터에서 실행됩니다. 아래의 저장된 연결은 해당 컴퓨터의 목록이며 Hermes Desktop 앱과 공유됩니다. 다른 컴퓨터에는 해당 컴퓨터를 통해 연결합니다.',
      webappOauthPaste: {
        description:
          '로그인 탭의 마지막 페이지가 열리지 않았다면(이 브라우저가 Hermes를 실행 중인 컴퓨터에 있지 않은 경우) 그 페이지의 주소를 여기에 붙여넣으세요.'
      },
      webAccess: {
        pendingOn: '저장했습니다. Hermes가 다시 시작되면 웹앱을 사용할 수 있습니다.',
        pendingOff: '껐습니다. Hermes가 다시 시작될 때까지 웹앱을 계속 사용할 수 있습니다.',
        unavailableDetail: reason => `Hermes가 웹앱을 시작하지 못했습니다: ${reason}`,
        restartBusy:
          "저장했습니다. 대화가 실행 중이어서 Hermes를 다시 시작하지 않았습니다. 대화가 끝나면 'Hermes 다시 시작'을 선택하세요.",
        restartFailed: "저장했지만 Hermes를 다시 시작하지 못했습니다. 'Hermes 다시 시작'을 선택해 다시 시도하세요.",
        restartFailedBecause: reason => `Hermes를 다시 시작하지 못했습니다: ${reason}`,
        startTimedOut: 'Hermes가 90초 안에 웹앱을 시작하지 못했습니다.',
        stopTimedOut: 'Hermes가 90초 안에 웹앱을 중지하지 못했습니다.',
        startStages: {
          restarting: '웹앱을 시작하려고 Hermes를 다시 시작 중입니다.'
        },
        restartGateway: 'Hermes 다시 시작',
        multiAccount: providers =>
          `${providers} 로그인으로는 둘 이상의 계정이 들어올 수 있습니다. 로그인한 사람은 모두 사용자 본인으로 취급되어 같은 대화, 메모리, 에이전트, 터미널을 사용하게 됩니다. 사람마다 에이전트나 Hermes 설치본을 따로 사용하게 하세요.`
      },
      title: '컴퓨터 연결',
      intro:
        '기본값은 로컬입니다. 다른 곳에서 Hermes를 실행하려면 원격을 사용하세요. 컴퓨터를 연결하면 해당 컴퓨터의 에이전트를 찾을 수 있습니다.',
      localTitle: '로컬 컴퓨터',
      localDesc: '이 컴퓨터에서 실행되는 Hermes입니다.',
      cloudDesc: '클라우드에서 호스팅되므로 설치할 필요가 없습니다.',
      remoteDesc: '직접 운영하는 서버에서 실행되는 Hermes입니다.',
      sshDesc: 'SSH로 컴퓨터에 연결합니다.',
      remoteTitle: '원격 컴퓨터',
      remoteAuthHint:
        '호스팅 컴퓨터는 OAuth 또는 사용자 이름과 비밀번호를 사용합니다. 자체 호스팅 컴퓨터는 세션 토큰을 사용할 수 있습니다.',
      probing: '해당 컴퓨터의 인증 방식 확인 중…',
      authSignedInPassword:
        '해당 컴퓨터는 사용자 이름과 비밀번호를 사용합니다. 로그인되어 있으며 세션은 자동 갱신됩니다.',
      authSignedInOauth: '해당 컴퓨터는 OAuth를 사용합니다. 로그인되어 있으며 세션은 자동 갱신됩니다.',
      authNeedsPassword:
        '해당 컴퓨터는 사용자 이름과 비밀번호를 사용합니다. 로그인하여 이 데스크톱 앱에 권한을 허용하세요.',
      authNeedsOauth: provider =>
        `해당 컴퓨터는 OAuth를 사용합니다. ${provider} 계정으로 로그인하여 이 데스크톱 앱에 권한을 허용하세요.`,
      plainTextConfirmTitle: '액세스 토큰을 평문으로 저장할까요?',
      keychainEncryptionDesc:
        '기본값은 꺼짐입니다. 켜면 앱의 연결 설정 파일에 저장된 액세스 토큰을 시스템 키체인(키체인 접근, GNOME Keyring 또는 Windows DPAPI)으로 암호화하며, 시스템이 권한이나 비밀번호를 요청할 수 있습니다. 등록한 컴퓨터의 토큰과 로그인 인증 정보는 이 설정과 관계없이 현재 사용자 계정만 읽을 수 있는 일반 파일에 저장합니다.',
      diagnosticsDesc: '파일 관리자에서 desktop.log를 표시합니다. Hermes가 시작되지 않을 때 유용합니다.',
      incompleteTitle: '원격 컴퓨터 설정 미완료',
      restartingTitle: '컴퓨터 연결 다시 시작 중',
      savedTitle: '컴퓨터 설정을 저장했습니다',
      reachableTitle: '원격 컴퓨터 연결 가능',
      signedOutMessage: '원격 컴퓨터 세션을 지웠습니다.',
      failedLoad: '컴퓨터 설정을 불러오지 못했습니다',
      testFailed: '원격 컴퓨터 테스트 실패',
      applyFailed: '컴퓨터 설정을 적용하지 못했습니다',
      saveFailed: '컴퓨터 설정을 저장하지 못했습니다',
      webappHostTitle: 'Hermes 컴퓨터'
    },
    profileScope: {
      editsProfile: profile => `이 페이지의 변경 사항은 “${profile}” 에이전트에 적용됩니다.`
    },
    model: {
      tasks: {
        profile_describer: {
          label: '에이전트 설명 작성기',
          hint: '에이전트 설명 자동 작성'
        },
        title_generation: {
          hint: '대화 제목'
        }
      },
      subagents: {
        routing: {
          modes: {
            profile_routes: {
              label: '에이전트 라우트',
              description:
                '하위 에이전트를 내 에이전트 중 하나로 실행합니다. 그 에이전트의 모델, 스킬, 키를 사용합니다.'
            }
          },
          pluginMissing: '모델 라우트와 에이전트 라우트는 Advanced Delegation 플러그인에서 제공합니다.',
          pluginDisabled: 'Advanced Delegation이 설치되어 있지만 이 에이전트에서는 꺼져 있습니다.',
          blockedDisabled: '이 에이전트에서 Advanced Delegation을 켜야 하위 에이전트를 시작할 수 있습니다.',
          profileRoutesTitle: '하위 에이전트로 실행할 수 있는 에이전트',
          profileRoutesHint: '선택한 에이전트의 모델, 스킬, 지침, 키를 사용합니다.',
          profileEmpty: '아직 다른 에이전트가 없습니다. 에이전트 목록에서 만들어 보세요.',
          profileMissing: name => `${name}(찾을 수 없는 에이전트)`,
          inactiveProfiles: profile =>
            `각 하위 에이전트를 어느 에이전트로 실행할지는 에이전트 라우트가 정합니다. 라우트를 선택하지 않은 하위 에이전트는 “${profile}” 에이전트로 실행됩니다.`,
          inactiveProfilesNoDefault:
            '각 하위 에이전트를 어느 에이전트로 실행할지는 에이전트 라우트가 정합니다. 라우트를 선택하지 않은 하위 에이전트는 메인 에이전트의 모델을 사용합니다.'
        }
      },
      appliesDesc: '새 대화부터 적용됩니다. 현재 대화의 모델을 바로 바꾸려면 입력창의 모델 선택기를 사용하세요.',
      mainAppliedMessage: model => `새 대화에서 ${model} 모델을 사용합니다.`
    },
    billing: {
      errors: {
        remoteSpendingReconnect: who => `${who} 이 기기를 다시 승인하려면 설정 → 컴퓨터에서 다시 연결하세요.`,
        sessionRevoked: {
          message: '로그아웃되었습니다. 설정 → 컴퓨터에서 다시 로그인하세요.'
        },
        transport: {
          message: '결제 요청이 Hermes에 도달하지 못했습니다.'
        }
      }
    },
    toolsets: {
      browserRealProfile: {
        prompt: {
          body: '에이전트가 브라우저 프로필의 스냅샷으로 탐색하도록 허용하면, 에이전트와 앱 내 브라우저 탭 모두 로그인된 상태로 사이트를 열 수 있습니다.'
        },
        description:
          '브라우저의 로그인 정보와 쿠키를 Hermes가 관리하는 스냅샷으로 복사합니다. 에이전트는 이 스냅샷으로 탐색하며, 앱 내 브라우저 탭도 같은 정보로 로그인됩니다. 실제 프로필은 직접 열지 않습니다. 새 대화부터 적용됩니다.',
        enabledMessage: '새 대화에서는 브라우저 프로필의 스냅샷으로 탐색합니다.',
        disabledMessage:
          '프로필 스냅샷을 삭제하고 앱 내 브라우저에서도 로그아웃합니다. 새 대화는 초기 상태의 브라우저를 사용합니다.'
      },
      modelSelectedMessage: model => `${model} 모델은 새 대화부터 적용됩니다.`,
      terminalBackend: {
        selectedMessage: backend => `터미널 명령이 ${backend}에서 실행됩니다. 새 대화부터 적용됩니다.`,
        needsSetupConfirmDescription: detail =>
          `${detail} 이 변경 이후 시작하는 대화에서는 설정을 마칠 때까지 터미널 및 파일 도구를 사용할 수 없습니다.`,
        needsSetupConfirmDescriptionGeneric:
          '이 백엔드는 아직 설정되지 않았습니다. 이 변경 이후 시작하는 대화에서는 설정을 마칠 때까지 터미널 및 파일 도구를 사용할 수 없습니다.',
        switchedToLocal: '이제 터미널 명령이 로컬에서 실행됩니다. 새 대화부터 적용됩니다.'
      }
    },
    fieldDescriptions: {
      'display.personality': '새 대화의 기본 어시스턴트 스타일입니다.',
      'memory.memoryEnabled': '이후 대화에 도움이 되는 메모리를 오래 보관합니다.'
    },
    sessions: {
      loading: '보관된 대화 불러오는 중…',
      archivedTitle: '보관된 대화',
      defaultDirDesc:
        '다른 폴더를 선택하지 않으면 새 대화는 이 폴더에서 시작합니다. 설정하지 않으면 홈 폴더를 사용합니다.',
      failedLoad: '보관된 대화를 불러오지 못했습니다'
    },
    localModels: {
      sideloadAlreadyPresent: '이미 다운로드했습니다.'
    }
  },
  skills: {
    plugins: {
      agentBlurb: '선택한 에이전트에 도구, 훅, 제공업체를 추가합니다. 변경 사항은 Hermes를 다시 시작하면 적용됩니다.',
      halfDesktopHint: '이 앱, 모든 에이전트에 공통',
      halfAgentIn: profile => `에이전트: ${profile}`,
      defaultProfile: '기본 에이전트',
      installAgentHereNoOrigin:
        '이 에이전트에는 에이전트 구성 요소가 설치되어 있지 않습니다. 이 패키지는 수동으로 복사된 것이라(카탈로그 항목이나 git 원격 저장소 없음) 여기서 설치할 수 없습니다. 패키지 폴더를 에이전트 폴더 안의 plugins 폴더에 복사하거나 Git에서 다시 설치하세요.',
      empty: '이 에이전트에 설치된 플러그인이 없습니다.',
      alreadyInstalled: name => `${name} 플러그인은 이 에이전트에 이미 설치되어 있습니다.`,
      updated: name =>
        `${name} 플러그인을 현재 카탈로그 고정 버전으로 업데이트했습니다. 적용하려면 Hermes를 다시 시작하세요.`,
      autoUpdateTip: hours =>
        `Hermes가 확인할 때(${hours}시간마다) 플러그인 업데이트를 자동으로 적용합니다. 업데이트된 코드는 새 대화부터 불러옵니다.`,
      uninstallConfirmBody: (_name, profile) =>
        `${profile} 에이전트에서 플러그인 파일을 삭제합니다. 함께 제공된 데스크톱 구성 요소도 제거됩니다. 언제든 카탈로그나 Git에서 다시 설치할 수 있습니다.`,
      uninstalled: name => `${name} 플러그인을 제거했습니다. 완전히 해제하려면 Hermes를 다시 시작하세요.`,
      settingsForm: {
        secretStoredAs: env =>
          `config.yaml이 아니라 에이전트의 .env에 ${env} 변수로 저장됩니다. 현재 값을 유지하려면 비워 두세요.`
      }
    },
    remotePluginHint:
      '이 에이전트의 플러그인을 관리하려면 해당 컴퓨터에서 에이전트를 여세요. 플러그인은 연결된 컴퓨터에 설치됩니다.',
    openAgentSettings: '에이전트 설정',
    appliesToNewSessions: name => `${name} 스킬은 새 대화부터 적용됩니다.`,
    bulkUpdated: count => `항목 ${count}개를 업데이트했습니다. 새 대화부터 적용됩니다.`,
    changesApplyNewSessions: '변경 사항은 새 대화부터 적용됩니다.',
    openToolLibrary: '도구 카탈로그 둘러보기'
  },
  starmap: {
    emptyDesc: '에이전트가 작업을 위한 스킬과 메모리를 쌓으면 여기에 표시됩니다.'
  },
  gatewayGroupOpen: {
    lookupFailed: '컴퓨터에서 이 그룹을 조회하지 못했습니다. 다시 시도하세요.'
  },
  commandCenter: {
    sectionEntries: {
      system: {
        detail: '컴퓨터 상태, 로그, 진단'
      },
      sessions: {
        title: '대화 패널',
        detail: '대화 검색, 고정 및 관리'
      }
    },
    gatewayRunning: '메시징 실행 중',
    gatewayStopped: '메시징 중지됨',
    restartGateway: 'Hermes 다시 시작',
    gatewayRestartFailed: 'Hermes를 다시 시작하지 못했습니다.',
    sharedGatewayRestartTitle: '모든 에이전트의 Hermes를 다시 시작할까요?',
    sharedGatewayRestartDescription: bots => `다음 에이전트가 모두 다시 연결됩니다: ${bots}`,
    sharedGatewayRestarted: count => `Hermes를 다시 시작했습니다(에이전트 ${count}개)`,
    searchPlaceholder: '대화, 화면, 작업 검색',
    goToSession: '대화로 이동',
    newSessionInProject: project => `${project}에서 새 대화`,
    sections: {
      sessions: '대화'
    },
    nav: {
      newChat: {
        title: '새 대화',
        detail: '새 대화 시작'
      },
      artifacts: {
        title: '라이브러리'
      }
    },
    providerSessions: '대화',
    pinSession: '대화 고정',
    unpinSession: '대화 고정 해제',
    exportSession: '대화 내보내기',
    deleteSession: '대화 삭제',
    noSessions: '아직 대화가 없습니다.',
    hermesActiveSessions: (version, count) => `Hermes ${version} · 진행 중인 대화 ${count}개`,
    statSessions: '대화',
    maintenance: {
      backupDesc: '설정, 메모리, 스킬 및 대화를 ZIP으로 압축'
    }
  },
  messaging: {
    hintPendingRestart: '변경 사항을 적용하려면 상태 표시줄에서 Hermes를 재시작하세요.',
    hintGatewayStopped: '연결하려면 상태 표시줄에서 Hermes를 시작하세요.',
    gatewayStopped: '메시징 중지됨',
    restartToApply: '이 변경 사항은 Hermes를 다시 시작하면 적용됩니다.',
    restartToReconnect: '새 인증 정보는 Hermes를 다시 시작하면 적용됩니다.',
    appliedLive: 'Hermes를 다시 시작하지 않고 적용했습니다.',
    connectingLive: '새 인증 정보로 연결하는 중입니다.',
    restartNeeded: '저장했습니다. 메시징 설정을 적용하려면 Hermes를 다시 시작하세요.',
    telegramQr: {
      savedRestarting: 'Telegram 설정을 저장했습니다. Hermes 다시 시작 중…',
      savedRestartFailed: detail => `Telegram 설정을 저장했지만 Hermes를 다시 시작하지 못했습니다${detail}`
    },
    fieldCopy: {
      DISCORD_HOME_CHANNEL: {
        help: '봇이 먼저 보내는 메시지(루틴 결과, 알림 등)를 받을 채널입니다.'
      },
      QQBOT_HOME_CHANNEL: {
        help: '루틴 결과를 전송할 기본 채널 또는 그룹입니다.'
      }
    }
  },
  webhooks: {
    restarting: 'Hermes 다시 시작 중…',
    restartNeeded: '웹훅이 켜졌습니다. 이벤트를 받으려면 Hermes를 다시 시작하세요.',
    restartGateway: 'Hermes 다시 시작',
    restartFailed: detail => `Hermes를 다시 시작하지 못했습니다${detail}`,
    enabledRestarting: '웹훅을 켰습니다. Hermes 다시 시작 중…'
  },
  profiles: {
    close: '에이전트 닫기',
    title: '에이전트',
    count: count => `에이전트 ${count}개`,
    search: '에이전트 검색…',
    loading: '에이전트 불러오는 중…',
    newProfile: '새 에이전트',
    importProfile: '에이전트 가져오기…',
    exportProfile: '에이전트 내보내기…',
    imported: '에이전트를 가져왔습니다',
    exported: '에이전트를 내보냈습니다',
    failedImport: '에이전트를 가져오지 못했습니다',
    failedExport: '에이전트를 내보내지 못했습니다',
    exportNeedsHost: name =>
      `브라우저에서는 에이전트 아카이브를 저장할 수 없습니다. Hermes를 실행 중인 컴퓨터에서 다음을 실행하세요: hermes profile export ${name}`,
    allProfiles: '모든 에이전트',
    showAllProfiles: '모든 에이전트 보기',
    manageProfiles: '에이전트 관리…',
    connectGateway: '컴퓨터 관리…',
    fleet: {
      allOnGateway: '연결된 컴퓨터의 모든 에이전트',
      gateway: gateway => `${gateway}의 에이전트`,
      localDevice: '이 기기(로컬 백엔드 — Hermes가 없으면 설치하고, 있으면 새 대화를 엽니다)',
      installDeviceDesc:
        'Hermes를 로컬에 설치한 뒤 이 컴퓨터에서 새 대화를 엽니다. 확인하기 전까지는 아무것도 설치하지 않습니다.'
    },
    remoteOverride: {
      description: '이 에이전트의 대화는 이 컴퓨터 대신 선택한 원격 Hermes에서 실행됩니다.',
      collisionWarning: label =>
        `설정에 “${label}” 컴퓨터가 이미 있습니다. 이 에이전트 연결은 별개이며 기존 컴퓨터를 변경하지 않습니다.`,
      confirmTitle: '이 에이전트를 원격 컴퓨터에 연결할까요?',
      savedTitle: '에이전트를 연결했습니다',
      menuItem: '원격 컴퓨터에 연결…',
      title: profile => `${profile} 에이전트를 원격 컴퓨터에 연결`,
      confirmNote: (profile, host) =>
        `${profile}의 새 대화는 ${host}에서 실행됩니다. 명령 실행과 파일 읽기는 이 컴퓨터가 아닌 해당 컴퓨터에서 이루어집니다. 신뢰하는 컴퓨터에만 연결하세요.`,
      authFailedTitle: '원격 컴퓨터가 저장된 토큰을 거부했습니다'
    },
    defaultProfile: '기본 에이전트',
    defaultDescription: 'Hermes를 열 때와 새 대화에 사용됩니다. 기존 대화는 원래 에이전트에 그대로 남습니다.',
    failedSetDefault: '기본 에이전트를 설정하지 못했습니다',
    noProfiles: '아직 에이전트가 없습니다.',
    selectPrompt: '세부 정보를 볼 에이전트를 선택하세요.',
    refresh: '에이전트 새로고침',
    refreshing: '에이전트 새로고침 중',
    soulDesc: '이 에이전트의 동작을 안내하는 지침입니다.',
    soulMissing:
      '이 에이전트에는 아직 SOUL.md가 없습니다. 아래에 지침을 추가하고 저장하면 만들어집니다. config.yaml의 성격 프리셋은 별도로 관리됩니다.',
    soulPlaceholder: mode => `이 에이전트에 대한 지침입니다.\n비워 두면 ${mode} 기본값을 그대로 씁니다.`,
    deleteTitle: '에이전트를 삭제할까요?',
    createDesc: '에이전트마다 지침, 설정, 스킬, 대화가 따로 있습니다.',
    cloneFromDesc: '선택한 에이전트의 설정, 스킬, SOUL.md 지침을 복사합니다.',
    cloneFromDefaultDesc: '기본 에이전트의 설정, 스킬, SOUL.md 지침을 복사합니다.',
    createAction: '에이전트 만들기',
    renameTitle: '에이전트 이름 변경',
    renameDescPrefix: '이름을 변경하면 에이전트 폴더와 ',
    displayNameDesc: '앱 전체에 표시할 이름을 설정합니다. 내부 ID는 “default”로 유지됩니다.',
    created: '에이전트를 만들었습니다',
    renamed: '에이전트 이름 변경됨',
    deleted: '에이전트 삭제됨',
    failedLoad: '에이전트를 불러오지 못했습니다',
    failedDelete: '에이전트를 삭제하지 못했습니다',
    failedCreate: '에이전트를 만들지 못했습니다',
    failedRename: '에이전트 이름을 변경하지 못했습니다',
    status: {
      unread: count => `읽지 않은 대화 ${count}개`,
      needsInput: count => `답변이 필요한 대화 ${count}개`,
      working: count => `실행 중인 대화 ${count}개`
    }
  },
  cron: {
    close: '루틴 닫기',
    title: '루틴',
    count: count => `루틴 ${count}개`,
    search: '루틴 검색…',
    loading: '루틴 불러오는 중…',
    editJob: '루틴 편집',
    newCron: '새 루틴',
    emptyTitleNew: '아직 루틴이 없습니다',
    actionsTitle: '루틴 작업 메뉴',
    resume: '루틴 재개',
    pause: '루틴 일시 중지',
    edit: '루틴 편집',
    deleteTitle: '루틴을 삭제할까요?',
    deleteDescSuffix: '” 루틴을 영구 삭제합니다. 더 이상 실행되지 않습니다.',
    resumed: '루틴을 재개했습니다',
    paused: '루틴을 일시 중지했습니다',
    triggered: '루틴 실행을 요청했습니다',
    deleted: '루틴을 삭제했습니다',
    created: '루틴을 만들었습니다',
    updated: '루틴을 업데이트했습니다',
    failedLoad: '루틴을 불러오지 못했습니다',
    failedUpdate: '루틴을 업데이트하지 못했습니다',
    failedTrigger: '루틴 실행을 요청하지 못했습니다',
    failedDelete: '루틴을 삭제하지 못했습니다',
    failedSave: '루틴을 저장하지 못했습니다',
    editTitle: '루틴 편집',
    createTitle: '새 루틴',
    scriptOnlyEditHint: '이 루틴은 AI 프롬프트가 아닌 스크립트를 실행합니다. 루틴 ID:',
    createAction: '루틴 만들기',
    tabs: {
      jobs: '루틴'
    },
    blueprints: {
      scheduled: '템플릿으로 루틴을 만들었습니다'
    }
  },
  sidebar: {
    filter: {
      profile: '에이전트'
    },
    gatewayGroups: {
      grouping: '컴퓨터 및 에이전트',
      aliasHint: '표시 이름만 바뀌며, 컴퓨터와 에이전트 이름은 그대로 유지됩니다.'
    },
    hidePinnedDetails: '에이전트와 컴퓨터 숨기기',
    showPinnedDetails: '에이전트와 컴퓨터 표시',
    profileRail: '에이전트 바',
    nav: {
      cron: '루틴',
      'new-session': '새 대화',
      artifacts: '라이브러리'
    },
    cronJobs: '루틴',
    storageCorrupt: {
      action: '이 에이전트로 실행 중인 Hermes를 종료한 뒤, 파일을 변경하지 않고 검사하거나 스냅샷을 복원하세요:',
      title: '대화 데이터베이스가 손상되었습니다',
      body: profiles =>
        `Hermes가 ${profiles}의 대화 기록 일부를 읽을 수 없습니다. 목록에서 빠진 대화는 삭제된 것이 아닙니다. 대화가 저장된 파일이 손상되었습니다.`
    },
    projects: {
      createdInPreviousContext:
        '프로젝트가 이전 연결 또는 에이전트에 만들어졌습니다. 그쪽으로 다시 전환하면 찾을 수 있습니다. IDEA.md는 작성되지 않았습니다.',
      showAllSessions: '모든 대화 보기',
      moveFailed: '대화를 이동하지 못했습니다',
      toggle: (label, open) => `${label} 대화 ${open ? '표시' : '숨기기'}`,
      showAllCount: count => `대화 ${count}개 모두 보기`
    },
    row: {
      ownedByProfile: profile => `에이전트: ${profile}`,
      copyIdFailed: '대화 ID를 복사하지 못했습니다',
      sessionActions: '대화 작업',
      sessionRunning: '대화 실행 중',
      renameTitle: '대화 이름 변경',
      untitledPlaceholder: '제목 없는 대화',
      deleteTitle: '대화를 삭제할까요?',
      deleted: '대화를 삭제했습니다'
    },
    searchAria: '대화 검색',
    searchPlaceholder: '대화 검색…',
    noMatch: query => `“${query}” 검색어와 일치하는 대화가 없습니다.`,
    sessions: '대화',
    groupAriaGrouped: '대화를 하나의 목록으로 표시',
    groupAriaUngrouped: '작업 공간별로 대화 그룹화',
    showSessions: '대화 표시',
    groupTitleGrouped: '대화 그룹 해제',
    projectEmpty: '아직 대화가 없습니다',
    projectLoadFailed: '대화를 불러오지 못했습니다',
    noSessions: '아직 대화가 없습니다',
    noFilterMatches: '이 필터와 일치하는 대화가 없습니다',
    newSessionIn: label => `${label}에서 새 대화`
  },
  composer: {
    portalPlaceholders: [
      agent => `${agent}에게 무엇이든 물어보세요`,
      agent => `${agent}에게 작업 맡기기`,
      agent => `${agent}에게 맡길 루틴 만들기`
    ],
    voiceEngineChained: '음성 인식 + 에이전트 음성',
    voiceEngineLive: 'GPT-Live(동시에 듣고 말하기, 에이전트에 위임)',
    voiceEngineGeminiLive: 'Gemini Live(동시에 듣고 말하기, 에이전트에 위임)',
    voiceEngineGrokLive: 'Grok Voice(동시에 듣고 말하기, 에이전트에 위임)',
    voiceEngineElevenLabsLive: 'ElevenLabs Realtime(동시에 듣고 말하기, 에이전트에 위임)',
    commandDescs: {
      '/export': '에이전트(설정, 스킬, 테마)를 공유용 아카이브로 내보내기',
      '/import': '에이전트 아카이브를 새 에이전트로 가져오기',
      '/goal': '달성할 때까지 에이전트가 여러 단계에 걸쳐 진행할 상시 목표 설정',
      '/profile': '활성 에이전트 전환',
      '/clear': '새 대화 시작',
      '/resume': '이전 대화 이어가기',
      '/topic': 'Telegram DM 토픽 대화 켜기 또는 확인',
      '/title': '현재 대화 이름 변경',
      '/handoff': '이 대화를 메시징 플랫폼으로 전달',
      '/bg': '별도의 백그라운드 대화에서 프롬프트 실행',
      '/heartbeat': '대화가 유휴 상태가 되면 다시 입력할 반복 프롬프트 설정',
      '/loop': '이 대화에서 일정 간격으로 프롬프트 반복 실행',
      '/status': '현재 대화 상태 표시',
      '/model': '이 대화의 모델 전환'
    },
    attachUrlDesc: '에이전트가 페이지를 가져와 이번 응답의 컨텍스트에 포함합니다.',
    queueLostDiscardTip:
      '작업 진행 중 Hermes가 다시 시작되어 이 작업을 완료할 수 없습니다. 뒤에 대기 중인 메시지를 실행하려면 이 항목을 버리세요.',
    newSessionPlaceholders: [
      '무엇을 만들어 볼까요?',
      '에이전트에게 작업 맡기기',
      '무슨 생각을 하고 계신가요?',
      '필요한 것을 설명해 주세요',
      '무엇부터 해결할까요?',
      '무엇이든 물어보세요',
      '목표부터 정해 보세요'
    ],
    queueDroppedBody:
      '여러 번 시도했지만 대화를 이어가지 못해 이 백그라운드 대기열 항목이 삭제되었습니다. 대기열의 다른 항목에는 영향이 없습니다.',
    browseAllSessions: '모든 대화 둘러보기…',
    sessionControls: '대화 제어'
  },
  statusStack: {
    coding: {
      agentShip: '에이전트에게 PR 만들기 요청'
    },
    control: {
      waitSession: target => `대화 ${target} 대기 중`,
      loopDeferredNotice: '현재 진행 중인 목표가 대화를 제어하고 있습니다.',
      continuationBusy:
        "목표를 재개했습니다. 대화가 아직 작업 중입니다. 계속하려면 먼저 현재 응답을 중지하세요('중지' 버튼 또는 Esc).",
      controlUnavailable: msg => `대화 제어를 사용할 수 없음: ${msg}`
    }
  },
  install: {
    setupChoiceDesc: 'Hermes가 이미 실행 중인 컴퓨터에 연결하거나 이 컴퓨터에 Hermes를 설치하세요.',
    setupChoiceDescLocal: '이 컴퓨터의 Hermes를 사용하거나, Hermes가 이미 실행 중인 컴퓨터에 연결하세요.',
    remoteSetupDesc: '컴퓨터 URL을 입력하세요. Hermes Desktop이 토큰과 브라우저 로그인 중 무엇이 필요한지 확인합니다.',
    remoteUrlTitle: '컴퓨터 URL',
    remoteUrlDesc: '컴퓨터에서 실행 중인 Hermes의 기본 URL을 입력하세요. 원격 연결에는 https://를 포함하세요.',
    probing: '컴퓨터 인증 방식 확인 중…',
    enterUrlFirst: '먼저 컴퓨터 URL을 입력하세요.',
    tokenDesc: '원격 컴퓨터의 Hermes .env 파일에 있는 세션 토큰을 붙여넣으세요.',
    connectExistingDesc: '세션 토큰이나 브라우저 로그인으로 원격 컴퓨터를 사용합니다. 로컬 설치는 시작하지 않습니다.',
    remoteUrlPlaceholder: 'https://hermes.example.com'
  },
  onboarding: {
    headerTitle: '에이전트 초기 설정을 시작해 보세요'
  },
  shell: {
    gatewayMenu: {
      gateway: '컴퓨터',
      reconnectGateway: '컴퓨터 다시 연결',
      machineSettings: '컴퓨터',
      restartTitle: '해당 컴퓨터에서 Hermes를 다시 시작할까요?',
      switchToMachine: '해당 컴퓨터로 전환',
      restartBody: '해당 컴퓨터에서 실행 중인 작업이 중단됩니다. Hermes는 몇 초 안에 다시 시작되어 자동으로 연결됩니다.'
    },
    approvalMode: {
      perProfile: '에이전트별',
      perProfileDescription: '승인 모드는 에이전트별로 설정됩니다. 에이전트를 열어 모드를 변경하세요.'
    },
    statusbar: {
      gateway: '컴퓨터',
      gatewayTitle: '컴퓨터',
      cron: '루틴',
      openCron: '루틴 열기',
      toggleSessionTimer: '대화 타이머',
      cacheHitRateTitle:
        '이 대화의 프롬프트 캐시 적중률 — 캐시된 토큰은 더 저렴하므로 적중률이 높을수록 비용이 줄어듭니다'
    }
  },
  rightSidebar: {
    terminalGatewayRemoved: '제거된 컴퓨터',
    terminalGatewayRemovedBody: '이 터미널이 실행되던 컴퓨터가 제거되어 다시 열 수 없습니다. 이 탭을 닫으세요.',
    terminalGatewayNoShellBody:
      '연결된 컴퓨터에는 셸 접근 권한이 없어 이 터미널을 다시 열 수 없습니다. 이 탭을 닫으세요.',
    terminalGatewayTooOldBody:
      '연결된 컴퓨터의 Hermes가 너무 오래되어 원격 터미널을 지원하지 않습니다. 그 컴퓨터에서 Hermes를 업데이트한 뒤 새 터미널을 여세요.',
    terminalGatewayUnresolvedBody:
      '데스크톱 앱이 저장된 컴퓨터 목록을 불러오지 못해 이 터미널을 아직 열 수 없습니다. 목록을 불러오면 열립니다.'
  },
  preview: {
    saveScopeChanged: '이 초안을 저장하려면 원래 연결과 에이전트로 다시 전환하세요.',
    web: {
      restarting: '에이전트가 서버를 다시 시작 중…',
      askRestart: '에이전트에게 서버를 다시 시작하도록 요청',
      lookingRestart: taskId => `에이전트가 다시 시작할 미리보기 서버를 찾고 있습니다(${taskId})`,
      restartingMessage: '에이전트가 백그라운드에서 작업하고 있습니다. 미리보기 콘솔에서 진행 상황을 확인하세요.',
      blankPageBody: '위에 주소를 입력하거나 에이전트에게 페이지를 열어 달라고 요청하세요.',
      finishedRestarting: message => `에이전트가 미리보기 서버를 다시 시작했습니다${message ? `: ${message}` : ''}`,
      restartFailedMessage: '에이전트가 서버를 다시 시작하지 못했습니다.',
      stillWorking:
        '에이전트가 계속 작업 중이지만, 서버를 다시 시작했다는 결과는 아직 오지 않았습니다. 서버 명령이 포그라운드에서 실행 중일 수 있습니다.'
    }
  },
  interfaceMode: {
    hint: '표시되는 항목만 바뀌며, 에이전트가 할 수 있는 일은 바뀌지 않습니다.',
    simple: {
      description:
        '에이전트와 대화하는 데 집중합니다. 사이드바와 대화만 표시하고 터미널, 파일, 변경 내용 패널은 숨깁니다.'
    }
  },
  assistant: {
    thread: {
      loadingResponse: '에이전트가 응답을 불러오고 있습니다',
      errorLayers: {
        generic: '에이전트가 이 응답을 완료하지 못했습니다',
        runtime: '에이전트에 문제가 발생했습니다'
      },
      errorLayerBodies: {
        generic: '에이전트가 응답하는 중 문제가 발생했습니다. 다시 시도하고, 문제가 계속되면 세부 정보를 복사하세요.'
      },
      errorCodes: {
        no_reply: {
          body: "에이전트가 이 작업을 완료했지만 응답이 이 창에 도착하지 않았습니다. '다시 시도'를 누르면 메시지를 다시 보냅니다."
        },
        loop_error: {
          title: '에이전트가 이 단계를 끝내지 못했습니다'
        },
        SESSION_OWNER_BUSY: {
          title: '에이전트가 이 대화에서 작업 중입니다'
        },
        cron_session_read_only: {
          title: '루틴 전용 대화입니다',
          body: '이 대화는 루틴만 실행하므로 메시지가 처리되지 않았습니다. 메시지를 보내려면 새 대화를 시작하세요.'
        },
        SESSION_OWNER_UNCONFIRMED: {
          body: 'Hermes가 메시지를 받았다는 확인이 제시간에 오지 않았습니다. 대기열에 들어갔다면 이전 작업이 끝나거나 해결된 뒤 처리됩니다. 다시 보내기 전에 대화를 확인하세요.'
        },
        launch_credentials_unavailable: {
          body: '이 대화를 시작할 때 사용한 API 키가 이후 변경되거나 제거되어 메시지를 보내지 못했습니다. 열려 있는 대화에서는 키가 저절로 바뀌지 않습니다. 현재 키를 사용하려면 새 대화를 시작하세요.'
        }
      },
      errorToastTitle: '에이전트가 응답을 완료하지 못했습니다',
      loadingSession: '대화 불러오는 중',
      errorStartNewSession: '새 대화 시작'
    },
    approval: {
      access: {
        alwaysDescription:
          '폴더가 이 에이전트의 샌드박스에 추가됩니다. 이후 어떤 대화에서도 Hermes가 이 폴더에 대해 다시 묻지 않습니다.'
      },
      network: {
        alwaysDescription:
          '사이트가 이 에이전트의 허용 사이트 목록에 추가됩니다. 이후 어떤 대화에서도 Hermes가 이 사이트에 대해 다시 묻지 않습니다.'
      },
      timedOutSystemLine:
        '승인 시간이 초과되어 명령을 실행하지 않았습니다. 에이전트에게 다시 시도하도록 요청하거나, 설정에서 “승인 시간 제한”을 검색해 한도를 늘리세요.',
      alwaysDescription: pattern =>
        `“${pattern}” 패턴을 영구 허용 목록(~/.hermes/config.yaml)에 추가합니다. 에이전트는 이 대화와 앞으로의 모든 대화에서 이와 같은 명령에 대해 다시 묻지 않습니다.`,
      allowSession: '이 대화에서 허용'
    },
    themePicker: {
      basicDetail: '에이전트와 대화하는 데 집중합니다.'
    },
    catalogInstall: {
      targetProfile: profile => `${profile} 에이전트에 설치합니다`
    },
    tool: {
      cronRow: {
        running: '루틴 설정 중',
        leftOutUnnamed: '루틴 저장하지 않음',
        done: {
          create: name => `“${name}” 루틴 예약함`
        },
        unnamed: {
          create: '루틴 예약함',
          update: '루틴 업데이트함',
          remove: '루틴 삭제함',
          pause: '루틴 일시 중지함',
          resume: '루틴 재개함'
        }
      },
      titles: {
        cronjob: {
          done: '루틴',
          pending: '루틴 설정 중',
          pendingAction: '설정 중'
        },
        session_search_recall: {
          done: '대화 기록 검색함',
          pending: '대화 기록 검색 중'
        }
      }
    },
    mcpSetup: {
      reloadFailed: '서버를 저장했지만 MCP 도구를 다시 불러오지 못했습니다. 다음 대화에 적용됩니다.'
    }
  },
  prompts: {
    sudoInstallDesc:
      '에이전트가 실행 중인 컴퓨터에 Agent Screen 패키지(TigerVNC + Xfce)를 설치하려면 sudo 비밀번호가 필요합니다. 비밀번호는 그 컴퓨터에만 전송됩니다.',
    secretDesc: '에이전트가 계속하려면 인증 정보가 필요합니다.',
    vaultSaveDesc: origin =>
      `에이전트가 ${origin}의 로그인 페이지를 열었지만 저장된 로그인 정보가 없습니다. 여기에 한 번만 입력하세요. Hermes를 실행 중인 컴퓨터에 암호화되어 저장되고 페이지에 자동으로 입력되며, 모델은 비밀번호를 볼 수 없습니다.`,
    vaultCodeDesc: site =>
      `${site}에서 일회용 코드(문자 메시지, 이메일 또는 인증 앱)를 요청합니다. 여기에 입력하면 에이전트가 페이지에 대신 입력하며, 모델은 코드를 볼 수 없습니다.`,
    vaultCodeFootnote:
      '에이전트 설정 → 웹사이트 로그인 정보에 이 로그인과 함께 인증 앱 키를 저장하면 에이전트가 인증 코드를 자동으로 입력합니다.',
    sudoDesc:
      'sudo 비밀번호를 입력하기 전에 명령을 검토하세요. 비밀번호는 모델이 아니라 sudo에 전달되며, 이 대화에서 나중에 실행하는 sudo 명령에도 쓰이도록 임시로 보관됩니다. 명령의 출력은 모델에 전달됩니다.'
  },
  desktop: {
    profileStatus: current =>
      `에이전트: ${current}. 다른 에이전트와 대화하려면 /profile <name> 명령을 사용하거나 사이드바에서 에이전트를 선택해 새 대화를 시작하세요.`,
    unknownProfile: '알 수 없는 에이전트',
    noProfileNamed: (target, available) => `“${target}” 에이전트가 없습니다. 사용 가능: ${available}`,
    newChatsProfile: name => `새 대화는 ${name} 에이전트를 사용합니다.`,
    setProfileFailed: '에이전트를 지정하지 못했습니다',
    resumeStrandedBody:
      '자동으로 여러 번 다시 시도했지만 이 대화에 연결하지 못했습니다. 해당 컴퓨터에서 Hermes가 실행 중인지 확인한 뒤 다시 시도하세요.',
    poolSlotTimeoutBody:
      '이 컴퓨터의 동시 실행 한도에 도달해 더 많은 에이전트를 실행할 수 없습니다. 설정 → 고급에서 한도를 높이거나, 실행 중인 에이전트가 끝난 뒤 다시 시도하세요.',
    sessionUnavailable: '대화를 사용할 수 없음',
    createSessionFailed: '새 대화를 만들지 못했습니다',
    yoloSystem: active => `이 대화에서 YOLO를 ${active ? '켰습니다' : '껐습니다'}`,
    resumeStrandedTitle: '이 대화를 불러오지 못했습니다',
    sessionBusy: '대화 작업 중',
    cwdStagedMessage: '진행 중인 이 대화에 작업 디렉터리 변경을 적용하려면 데스크톱 백엔드를 다시 시작하세요.',
    sessionExported: '대화를 내보냈습니다',
    sessionExportFailed: '대화를 내보내지 못했습니다',
    sessionOpenFailed: '이 대화를 열지 못했습니다',
    sessionReconnectFailed: '이 대화에 다시 연결하지 못했습니다'
  },
  tips: {
    items: {
      skills: {
        text: '스킬은 작업에 필요할 때 에이전트가 불러오는 지침 폴더입니다.'
      },
      messaging: {
        title: '자리를 비워도 내 에이전트와 함께'
      },
      artifacts: {
        title: '에이전트가 만든 모든 것',
        text: '모든 대화의 이미지, 파일, 링크를 라이브러리에 모아 둡니다.'
      },
      cron: {
        text: '루틴은 프롬프트를 매시간, 매일 밤 또는 cron 표현식에 따라 실행합니다.'
      },
      profiles: {
        title: '에이전트는 서로 독립적입니다',
        text: '에이전트마다 지침, 설정, 메모리, 대화가 따로 있습니다.'
      },
      'command-palette': {
        text: '팔레트에서 대화, 설정, 스킬, 명령을 모두 찾을 수 있습니다.'
      }
    }
  },
  sessionImport: {
    action: '대화 가져오기',
    search: '불러온 대화 검색',
    scanError: '대화를 찾지 못했습니다',
    emptyHelp: '연결된 컴퓨터의 Claude Code 및 Codex 대화가 여기에 표시됩니다.',
    searchHelp: '다른 제목이나 폴더로 검색하거나 대화를 더 불러오세요.',
    more: '대화 더 불러오기',
    chooseHelp: 'Hermes로 가져오기 전에 대화를 선택해 기록을 확인하세요.'
  },
  titlebar: {
    searchTitle: '대화, 화면, 작업 검색',
    unreadSessions: count => `읽지 않은 대화 ${count}개`
  },
  skillDeepLink: {
    installDescription: '이 스킬은 새 대화부터 사용할 수 있습니다. 신뢰하는 출처에서만 설치하세요.'
  },
  artifacts: {
    search: '라이브러리 검색…',
    refresh: '라이브러리 새로고침',
    refreshing: '라이브러리 새로고침 중',
    indexing: '최근 대화의 결과물을 색인하는 중',
    noArtifactsTitle: '라이브러리에 아직 아무것도 없습니다',
    noArtifactsDesc: '대화에서 생성한 이미지와 파일이 여기에 표시됩니다.',
    failedLoad: '라이브러리를 불러오지 못했습니다',
    colSession: '대화'
  },
  artifactPreview: {
    missingTitle: '항목을 사용할 수 없습니다',
    missingBody: '이 항목은 더 이상 라이브러리에 없습니다.'
  },
  updates: {
    applyStatus: {
      noReturn:
        '백엔드가 다시 연결되지 않았습니다. 업데이트가 완료되지 않았을 수 있으니 Hermes를 실행 중인 컴퓨터를 확인하세요.'
    }
  },
  freeTier: {
    busyBody: wait =>
      `Nous 서비스가 혼잡해 Hermes가 로그인을 완료하지 못했습니다. ${koreanWait(wait)} 후에 다시 시도하세요. 그동안 대화는 그대로 유지됩니다.`,
    unreachableBody:
      'Hermes가 Nous 서비스에 연결하지 못해 로그인을 완료하지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요. 대화는 그대로 유지됩니다.'
  },
  zones: {
    closeRunningBody:
      '이 대화는 아직 작업 중이거나 입력을 기다리고 있습니다. 탭을 닫아도 대화의 진행 상황은 유지되며 사이드바에서 다시 열 수 있습니다.',
    newSessionTab: '새 대화 탭'
  }
}
