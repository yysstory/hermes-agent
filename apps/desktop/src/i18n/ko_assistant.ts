import type { TranslationOverrides } from './define-locale'
import { koreanTime, theModel } from './ko_format'

export const koAssistant = {
  assistant: {
    thread: {
      loadingSession: '세션 불러오는 중',
      showEarlier: '이전 메시지 보기',
      showNewer: '이후 메시지 보기',
      loadingResponse: 'Hermes가 응답을 불러오고 있습니다',
      loadingLocalModel: model => `${model} 모델을 메모리에 불러오는 중`,
      processingPrompt: '프롬프트 처리 중',
      waitingForModel: model => `${model} 응답 대기 중`,
      waitingForResponse: '응답 대기 중',
      waitingFirstToken: model => `${model} 응답 대기 중 · 첫 토큰`,
      waitingSlowModel: model => `${model} 응답 대기 중 · 평소보다 오래 걸리고 있습니다`,
      waitingSlowResponse: '평소보다 오래 걸리고 있습니다',
      stillThinking: '아직 생각 중',
      reviewingToolOutput: '도구 출력 검토 중',
      continuingWithModel: model => `${model} 모델로 계속하는 중`,
      resumeWhenBackgroundDone: count => `백그라운드 작업 ${count}개가 끝나면 재개합니다`,
      thinking: '생각 중',
      thought: '생각함',
      thoughtBriefly: '잠시 생각함',
      thoughtFor: duration => `${koreanTime(duration)} 동안 생각함`,
      worked: '작업함',
      workedFor: duration => `${koreanTime(duration)} 동안 작업함`,
      work: {
        authorized: name => `${name} 권한 허용됨`,
        checkedConnections: '연결 확인함',
        checking: '진행 중',
        complete: '완료',
        connected: names => (names ? `${names} 연결됨` : '연결됨'),
        couldNotConnect: names => (names ? `${names} 연결 실패` : '연결 실패'),
        disabled: name => `${name} 꺼짐`,
        dispatched: '위임됨',
        enabled: name => `${name} 켜짐`,
        failed: '실패',
        installed: name => `${name} 설치됨`,
        openTask: goal => `새 창에서 “${goal}” 열기`,
        reconnected: name => `${name} 다시 연결됨`,
        removed: name => `${name} 제거됨`,
        renamed: name => `${name} 이름 변경됨`,
        skipped: names => (names ? `${names} 건너뜀` : '건너뜀'),
        tasksComplete: count => `작업 ${count}개 완료`,
        tasksFinished: (done, total) => `작업 ${total}개 중 ${done}개 완료`
      },
      turnDuration: duration => `이번 응답에 ${koreanTime(duration)} 걸림`,
      reviewGroup: count => `자기 개선 검토 ${count}건`,
      today: time => `오늘 ${time}`,
      yesterday: time => `어제 ${time}`,
      copy: '복사',
      refresh: '다시 생성',
      moreActions: '추가 작업',
      branchNewChat: '새 대화로 분기',
      react: '반응',
      reply: '답장',
      replyingTo: author => `${author}에게 답장`,
      replyTargetUser: '나',
      replyTargetAgent: 'Hermes',
      cancelReply: '답장 취소',
      dismissError: '오류 닫기',
      responseContinuing: '계속하는 중…',
      responseStopped: '응답이 중지되었습니다',
      contentRefusedNotice: '모델의 안전 필터가 이 메시지를 거부했습니다. 다른 질문으로 시도해 보세요.',
      failedTurnRetry: {
        before: '요청이 처리되지 않았습니다. 그래도 진행하려면 ',
        action: '다시 보내기',
        after: '를 선택하세요.'
      },
      errorUpgradePlan: '요금제 업그레이드',
      errorChooseCompressionModel: '압축 모델 선택',
      errorDataPolicyFreeModel: {
        title: '무료 모델은 이 대화를 읽을 수 없습니다',
        body: '이 대화에는 연결된 앱의 결과가 들어 있으며, 무료 모델은 사용자의 데이터를 학습에 사용할 수 있습니다. 학습에 사용하지 않는 모델을 쓰려면 업그레이드하거나, 해당 결과 없이 새 대화를 시작하세요.'
      },
      errorLayers: {
        auth: '로그인 문제',
        billing: '크레딧 소진',
        disk: '디스크 공간 부족',
        endpoint: '모델 서버에 연결할 수 없습니다',
        gateway: '메시지를 보내지 못했습니다',
        generic: 'Hermes가 이 응답을 완료하지 못했습니다',
        provider: 'AI 서비스가 오류를 반환했습니다',
        runtime: 'Hermes에 문제가 발생했습니다',
        streaming: '응답이 끊어졌습니다'
      },
      errorLayerBodies: {
        auth: 'AI 서비스가 로그인을 거부했습니다. 이 제공업체의 인증 정보를 확인한 뒤 메시지를 다시 보내세요.',
        billing: '이 제공업체 계정에 남은 크레딧이 없습니다. 충전하거나 제공업체를 전환한 뒤 다시 보내세요.',
        disk: '디스크가 가득 차서 Hermes가 이 대화를 저장하지 못했습니다. 공간을 확보한 뒤 다시 시도하세요.',
        endpoint:
          'Hermes가 사용자 지정 모델 서버에 연결할 수 없습니다. 서버가 실행 중인지 확인한 뒤 메시지를 다시 보내세요.',
        gateway:
          '응답을 시작하는 중 Hermes 내부 문제가 발생했습니다. 메시지를 다시 보내고, 문제가 계속되면 진단 정보를 보내세요.',
        generic: 'Hermes가 응답하는 중 문제가 발생했습니다. 다시 시도하고, 문제가 계속되면 세부 정보를 복사하세요.',
        provider: 'AI 서비스가 이 요청을 완료하지 못했습니다. 잠시 후 다시 시도하거나 제공업체를 전환하세요.',
        runtime:
          '응답을 시작하는 중 Hermes 내부 문제가 발생했습니다. 메시지를 다시 보내고, 문제가 계속되면 진단 정보를 보내세요.',
        streaming: "응답이 끝나기 전에 연결이 끊어졌습니다. '다시 시도'를 누르면 메시지를 다시 보냅니다."
      },
      errorCodes: {
        auth: {
          title: provider => `${provider}에서 API 키를 거부했습니다`,
          body: () =>
            '저장된 키가 올바르지 않거나 제공업체에서 삭제되었습니다. 키를 업데이트한 뒤 메시지를 다시 보내세요.'
        },
        auth_permanent: {
          title: provider => `${provider}에서 API 키를 거부했습니다`,
          body: () =>
            '저장된 키가 올바르지 않거나 제공업체에서 삭제되었습니다. 키를 업데이트한 뒤 메시지를 다시 보내세요.'
        },
        billing: {
          title: provider => `${provider} 크레딧이 부족합니다`,
          body: provider => `${provider}에서 유료 모델을 계속 사용하려면 크레딧을 충전하세요.`
        },
        rate_limit: {
          title: provider => `지금 ${provider}에 요청이 몰리고 있습니다`,
          body: provider => `${provider}의 요청 한도에 도달했습니다. 잠시 기다린 뒤 다시 시도하세요.`
        },
        upstream_rate_limit: {
          title: (_provider, model) => `지금 ${model || '이 모델'}에 요청이 몰리고 있습니다`,
          body: (provider, model) =>
            `${theModel(model, '이')} ${provider}의 상위 제공업체에서 요청 한도에 걸렸습니다. 내 계정의 한도에 걸린 것은 아닙니다. 잠시 후 다시 시도하세요.`
        },
        overloaded: {
          title: provider => `지금 ${provider}에 요청이 몰리고 있습니다`,
          body: provider => `${provider}에 과부하가 걸려 이 요청을 처리하지 못했습니다. 잠시 후 다시 시도하세요.`
        },
        server_error: {
          title: provider => `${provider}에 문제가 발생했습니다`,
          body: provider => `${provider}에서 서버 오류를 반환했습니다. 잠시 후 다시 시도하세요.`
        },
        timeout: {
          title: provider => `${provider}에 연결할 수 없습니다`,
          body: provider => `Hermes가 ${provider}에 연결하지 못했습니다. 연결 상태를 확인한 뒤 다시 시도하세요.`
        },
        stream_drop: {
          title: '응답이 끊어졌습니다',
          body: "응답이 끝나기 전에 연결이 끊어졌습니다. '다시 시도'를 누르면 메시지를 다시 보냅니다."
        },
        no_reply: {
          title: '응답이 도착하지 않았습니다',
          body: "Hermes가 이 작업을 완료했지만 응답이 이 창에 도착하지 않았습니다. '다시 시도'를 누르면 메시지를 다시 보냅니다."
        },
        upstream_blocked: {
          title: provider => `${provider}에서 이 요청을 차단했습니다`,
          body: provider =>
            `${provider} 앞단의 방화벽이 요청을 모델에 전달하기 전에 거부했습니다. 제공업체를 전환하거나 해당 제공업체에 사용자 지정 User-Agent를 설정하세요.`
        },
        ssl_cert_verification: {
          title: provider => `${provider} 연결을 확인할 수 없습니다`,
          body: provider =>
            `프록시 또는 오래된 인증서 저장소가 ${provider}에 대한 보안 연결을 차단했습니다. 해결 방법은 설정 가이드에서 확인하세요.`
        },
        context_overflow: {
          title: '대화가 너무 깁니다',
          body: (_provider, model) =>
            `대화가 ${model || '모델'}의 컨텍스트 한도를 초과했습니다. 대화를 압축한 후 계속하세요.`
        },
        payload_too_large: {
          title: '메시지가 너무 큽니다',
          body: provider =>
            `첨부 파일을 포함한 요청이 ${provider}의 크기 제한을 넘었습니다. 대화를 압축하거나 첨부 파일을 제거하세요.`
        },
        model_not_found: {
          title: (_provider, model) => `${theModel(model, '을')} 사용할 수 없습니다`,
          body: (provider, model) =>
            `현재 ${provider} 계정에서는 ${model || '이 모델'}을 사용할 수 없습니다. 다른 모델을 선택하세요.`
        },
        provider_policy_blocked: {
          title: (provider, model) => `${provider} 설정으로 ${theModel(model, '이')} 차단되었습니다`,
          body: provider =>
            `${provider} 개인정보 설정에서 이 모델의 엔드포인트가 모두 제외되어 있습니다. ${provider}에서 설정을 변경하거나 다른 모델을 선택하세요.`
        },
        data_policy_denied: {
          title: '이 대화에는 사용자의 데이터를 학습에 사용하지 않는 모델이 필요합니다',
          body: (provider, model) =>
            `이 대화에는 연결된 앱의 결과가 포함되어 있습니다. ${provider}의 ${theModel(model, '은')} 사용자 데이터를 학습에 활용할 수 있어 Hermes가 전송을 중단했습니다. 데이터를 학습에 사용하지 않는 모델을 선택하거나 새 대화를 시작하세요.`
        },
        content_policy_blocked: {
          title: provider => `${provider}에서 이 메시지를 거부했습니다`,
          body: provider => `${provider}의 안전 필터가 메시지를 거부했습니다. 메시지를 수정해 다시 보내세요.`
        },
        format_error: {
          title: provider => `${provider}에서 이 요청을 거부했습니다`,
          body: provider =>
            `${provider}에서 이 대화의 구조를 받아들이지 못했습니다. 제공업체를 전환하거나, 같은 문제가 계속되면 새 대화를 시작하세요.`
        },
        truncated: {
          title: '응답이 중간에 끊겼습니다',
          body: (_provider, model) =>
            `${theModel(model, '이')} 답변을 마치기 전에 멈췄습니다. 이어서 답변을 받으려면 ‘계속’을 선택하세요.`
        },
        invalid_response: {
          title: '응답을 읽지 못했습니다',
          body: provider => `${provider}에서 비어 있거나 손상된 응답을 보냈습니다. 잠시 후 다시 시도하세요.`
        },
        empty_response: {
          title: '응답을 받지 못했습니다',
          body: provider => `${provider}에서 이 메시지에 아무 응답도 보내지 않았습니다. 잠시 후 다시 시도하세요.`
        },
        loop_error: {
          title: 'Hermes가 이 단계를 끝내지 못했습니다',
          body: '응답을 처리하는 중 문제가 발생했습니다. 다시 시도하고, 같은 문제가 반복되면 세부 정보에서 진단 정보를 보내세요.'
        },
        SESSION_OWNER_BUSY: {
          title: 'Hermes가 이 대화에서 작업 중입니다',
          body: '다른 작업이 실행 중이며 메시지를 대기열에 넣지 못했습니다. 아무것도 전송되지 않았습니다. 해당 작업이 끝난 뒤 다시 시도하세요.'
        },
        cron_session_read_only: {
          title: '예약 작업 전용 대화입니다',
          body: '이 대화는 예약 작업만 실행하므로 메시지가 처리되지 않았습니다. 메시지를 보내려면 새 대화를 시작하세요.'
        },
        session_read_only: {
          title: '읽기 전용 대화입니다',
          body: '이 대화는 저장된 기록이라 Hermes가 보여 줄 수는 있지만 이어갈 수는 없습니다. 그래서 메시지가 처리되지 않았습니다. 메시지를 보내려면 새 대화를 시작하세요.'
        },
        workspace_unavailable: {
          title: '이 대화의 폴더가 없습니다',
          body: "이 대화의 작업 폴더가 이동되거나 삭제되어 메시지를 처리하지 않았습니다. 폴더를 다시 만들거나 '프로젝트로 이동'으로 대화에 다른 폴더를 지정한 뒤 다시 시도하세요."
        },
        launch_credentials_unavailable: {
          title: '이 대화의 API 키가 변경되었습니다',
          body: '이 세션을 시작할 때 사용한 API 키가 이후 변경되거나 제거되어 메시지를 보내지 못했습니다. 열려 있는 세션에서는 키가 저절로 바뀌지 않습니다. 현재 키를 사용하려면 새 세션을 시작하세요.'
        },
        local_runtime_unavailable: {
          title: '로컬 모델 서버에 연결할 수 없습니다',
          body: '로컬 모델 서버가 아직 응답하지 않습니다. 시작 중일 수 있습니다. 잠시 후 다시 시도하거나 다른 모델로 전환하세요.',
          bodyNoRetry:
            "Hermes Desktop 앱의 설정 → 제공업체 및 키 → 로컬에서 모델 실행(기존 인터페이스: 설정 → 제공업체 → 로컬 모델)에서 런타임이 없으면 설치하고, 설치되어 있으면 '켜기'를 선택하세요. 터미널에서 `hermes model`을 실행하거나 다른 모델로 전환할 수도 있습니다."
        },
        SESSION_OWNER_UNCONFIRMED: {
          title: '메시지가 이미 대기열에 있을 수 있습니다',
          body: '게이트웨이가 메시지를 받았다는 확인이 제시간에 오지 않았습니다. 대기열에 들어갔다면 이전 작업이 끝나거나 해결된 뒤 처리됩니다. 다시 보내기 전에 대화를 확인하세요.'
        },
        agent_init_failed: {
          title: '이 대화를 시작하지 못했습니다',
          body: provider =>
            `Hermes가 이 대화에 사용할 ${provider}에 연결하지 못했습니다. 다시 시도하고, 계속 실패하면 설정에서 제공업체를 확인하세요.`
        },
        SESSION_NOT_OWNED: {
          title: '대화가 다른 곳에서 열려 있습니다',
          body: '이 대화는 다른 Hermes 창이나 터미널에서 열려 있습니다. 여기서 새 대화를 시작하거나, 먼저 그곳에서 닫으세요.'
        },
        disk_full: {
          title: '디스크가 가득 찼습니다',
          body: 'Hermes가 이 대화를 저장하지 못했습니다. 공간을 확보한 뒤 다시 시도하세요.'
        },
        free_tier_disabled: {
          title: '계속 대화하려면 로그인하세요',
          body: '계속 대화하려면 Nous 계정으로 로그인하세요. 무료입니다.'
        },
        free_tier_rate_limited: {
          title: '무료 제공량을 모두 썼습니다',
          body: '계속하려면 Nous Portal에 로그인 또는 가입하거나 다른 제공업체를 연결하세요.'
        },
        free_tier_at_capacity: {
          title: '지금 무료 요금제 이용자가 많습니다',
          body: '무료로 로그인하면 대기 없이 사용할 수 있습니다. 또는 잠시 후 다시 시도하세요.'
        },
        free_tier_model_not_free: {
          title: '이 모델은 로그인해야 사용할 수 있습니다',
          body: '지금은 Hermes가 무료 모델을 사용합니다. 더 많은 모델을 사용하려면 Nous 계정으로 로그인하세요. 무료입니다.'
        },
        free_tier_route: {
          title: '무료 모델에 연결할 수 없습니다',
          body: 'Nous 계정으로 무료로 로그인하거나 NOUS_INFERENCE_BASE_URL 설정을 확인하세요.'
        },
        free_tier_outage: {
          title: '무료 모델에 문제가 있습니다',
          body: '잠시 후 메시지를 다시 보내세요.'
        },
        free_tier_refused: {
          title: '계속 대화하려면 로그인하세요',
          body: 'Nous 계정 로그인은 무료입니다.'
        },
        usage_window: {
          title: '기본 제공 사용량을 모두 썼습니다',
          body: '요금제의 기본 제공 사용량을 모두 사용했습니다. 초기화 전에 계속 사용하려면 /billing topup으로 크레딧을 충전하세요.'
        }
      },
      errorAuthKinds: {
        api_key: {
          title: provider => `${provider}에서 API 키를 거부했습니다`,
          body: () =>
            '저장된 키가 올바르지 않거나 제공업체에서 삭제되었습니다. 키를 업데이트한 뒤 메시지를 다시 보내세요.'
        },
        oauth: {
          title: provider => `${provider}에 다시 로그인하세요`
        }
      },
      errorDetails: '오류 세부 정보 표시',
      errorHideDetails: '오류 세부 정보 숨기기',
      errorDetailsCopy: '세부 정보 복사',
      errorCopyRaw: '오류 복사',
      errorContinue: '계속',
      errorOpenProviderSettings: provider => `${provider} 설정 열기`,
      errorOpenSetupGuide: '설정 가이드 열기',
      errorSetupGuideLink: '설정 가이드',
      errorOpenModelSettings: '모델 설정 열기',
      errorStartNewChatLink: '새 대화 시작',
      errorChooseModelLink: '다른 모델 선택',
      errorRetryAtResetShort: time => `${time}에 다시 시도`,
      errorRateLimitResetBody: (provider, time) => `${provider}의 요청 한도에 도달했습니다. ${time}에 초기화됩니다.`,
      errorRateLimitQuotaTitle: provider => `${provider} 사용 한도에 도달했습니다`,
      errorRateLimitQuotaResetBody: provider =>
        `${provider} 사용 한도가 초기화되었습니다. '다시 시도'를 누르면 메시지를 다시 보냅니다.`,
      errorResolvedNote: title => `${title} · 해결되었습니다. 이후 응답은 정상적으로 도착했습니다.`,
      errorGenericProvider: 'AI 서비스',
      errorToastTitle: 'Hermes가 응답을 완료하지 못했습니다',
      errorRetry: '다시 시도',
      errorRetryScheduled: (time, wait) => `${time}에 다시 시도 · ${koreanTime(wait)} 남음`,
      errorRetryScheduledCancel: '취소',
      errorStartNewSession: '새 세션 시작',
      errorSwitchProvider: '제공업체 전환',
      errorChooseModel: '모델 선택',
      errorSwitchToModel: (model, note) => (note ? `${model} 모델로 전환(${note})` : `${model} 모델로 전환`),
      errorSwitchModelFailed: '모델을 전환하지 못했습니다',
      errorUseCredits: "'크레딧으로 계속 사용' 켜기",
      errorUseCreditsFailed: "'크레딧으로 계속 사용'을 켜지 못했습니다",
      errorAddCredits: '크레딧 충전',
      errorOpenBillingSettings: '결제 설정 열기',
      errorCompressConversation: '대화 압축',
      errorCompressFailed: '대화를 압축하지 못했습니다',
      errorOpenHermesFolder: 'Hermes 폴더 열기',
      errorOpenHermesFolderFailed: 'Hermes 폴더를 열지 못했습니다',
      errorUpdateApiKey: 'API 키 업데이트',
      errorSignInAgain: provider => `${provider}에 다시 로그인`,
      errorSignInFreeTier: 'Nous Portal 로그인 또는 가입',
      errorConnectProvider: '다른 제공업체 사용',
      errorOauthExpired: provider =>
        `${provider} 로그인이 만료되었거나 권한이 취소되었습니다. 계속 대화하려면 다시 로그인하세요.`,
      errorOpenLogs: '로그 열기',
      errorOpenLogsFailed: '로그 폴더를 열지 못했습니다',
      errorOpenDesktopLogs: '데스크톱 로그 열기',
      errorSendDiagnostics: '진단 정보 보내기',
      filesChanged: count => `파일 ${count}개 변경됨`,
      reviewChanges: '검토',
      readAloudFailed: '읽어 주기 실패',
      saidAloud: '음성으로 말한 내용',
      youSaid: '내가 한 말:',
      preparingAudio: '오디오 준비 중…',
      stopReading: '읽기 중지',
      readAloud: '읽어 주기',
      copyFullResponse: '전체 응답 복사',
      readAloudFullResponseHint: 'Shift+클릭: 전체 응답 읽어 주기',
      editMessage: '메시지 편집',
      expandMessage: '메시지 펼치기',
      pinPrompts: '프롬프트 고정',
      unpinPrompts: '프롬프트 고정 해제',
      scrollToBottom: '맨 아래로 이동',
      stop: '중지',
      restorePrevious: '이전 체크포인트 복원',
      restoreCheckpoint: '체크포인트 복원',
      restoreFromHere: '체크포인트 복원 — 이 프롬프트부터 다시 실행',
      restoreTitle: '이 체크포인트로 복원할까요?',
      restoreBody: '이 프롬프트 이후의 모든 내용을 대화에서 제거하고 여기서부터 프롬프트를 다시 실행합니다.',
      restoreConfirm: '복원 후 다시 실행',
      restoreNext: '다음 체크포인트 복원',
      goForward: '앞으로',
      sendEdited: '편집한 메시지 보내기',
      attachingFile: '첨부 중…'
    },
    approval: {
      gatewayDisconnected:
        'Hermes가 지금 오프라인입니다. 명령은 승인 시간이 초과될 때까지 계속 답변을 기다립니다. 다시 연결한 뒤 답변을 다시 보내세요.',
      sendFailed: '답변을 보내지 못했습니다',
      reconnect: '다시 연결',
      timedOutSystemLine:
        '승인 시간이 초과되어 명령을 실행하지 않았습니다. Hermes에게 다시 시도하도록 요청하거나, 설정에서 “승인 시간 제한”을 검색해 한도를 늘리세요.',
      openSafetySettings: '안전 설정 열기',
      run: '실행',
      command: '명령',
      commandDetails: '명령 세부 정보',
      moreOptions: '추가 승인 옵션',
      allowSession: '이 세션에서 허용',
      alwaysAllowMenu: '항상 허용…',
      jumpToApproval: '승인 필요',
      reject: '거부',
      alwaysTitle: '이 명령을 항상 허용할까요?',
      alwaysDescription: pattern =>
        `“${pattern}” 패턴을 영구 허용 목록(~/.hermes/config.yaml)에 추가합니다. Hermes는 이 세션과 앞으로의 모든 세션에서 이와 같은 명령에 대해 다시 묻지 않습니다.`,
      alwaysAllow: '항상 허용',
      deny: '거부',
      allow: '허용',
      allowHint: '샌드박스를 끌 때까지',
      denyReason: '거부 사유',
      denyReasonPlaceholder: 'Hermes에게 이유를 알려 주세요(선택 사항)',
      access: {
        title: '폴더 접근',
        readOnly: '읽기 전용',
        readWrite: '읽기 및 쓰기',
        timedOut: folder =>
          `요청 시간이 초과되어 ${folder} 폴더 접근이 허용되지 않았습니다. Hermes에게 다시 시도해 달라고 하세요.`,
        alwaysTitle: '이 폴더를 항상 허용할까요?',
        alwaysDescription:
          '폴더가 이 프로필의 샌드박스에 추가됩니다. 이후 어떤 대화에서도 Hermes가 이 폴더에 대해 다시 묻지 않습니다.'
      },
      network: {
        title: '웹사이트 접근',
        timedOut: site =>
          `요청 시간이 초과되어 ${site} 접근이 허용되지 않았습니다. Hermes에게 다시 시도해 달라고 하세요.`,
        alwaysTitle: '이 사이트를 항상 허용할까요?',
        alwaysDescription:
          '사이트가 이 프로필의 허용 사이트 목록에 추가됩니다. 이후 어떤 대화에서도 Hermes가 이 사이트에 대해 다시 묻지 않습니다.'
      },
      effect: {
        sendsTo: '보낼 대상',
        draftFor: '받는 사람(초안)',
        draftNotSent: '초안으로만 저장되며 전송되지 않습니다.',
        deletesIn: '삭제 위치',
        actsAs: '사용할 계정',
        accountUnknown: '로그인된 계정(어느 계정인지는 연결된 앱을 한 번 사용해야 알 수 있음)',
        undoable: '이 작업은 되돌릴 수 있습니다.',
        notUndoable: '이 작업은 되돌릴 수 없습니다.',
        recipientsUnread: 'Hermes가 확인하지 못함',
        undoUnknown: 'Hermes는 이 작업을 되돌릴 수 있는지 알 수 없습니다.',
        unread: 'Hermes가 확인하지 못한 항목'
      },
      device: {
        badge: '내 컴퓨터',
        badgeHint: '에이전트가 실행되는 곳이 아니라 내 컴퓨터에서 실행되었습니다.',
        askTitle: (agent, machine) => `${machine}의 ${agent}에게 이 컴퓨터 사용을 허용할까요?`,
        askBody:
          "허용하면 이 에이전트가 이 컴퓨터에서 명령을 실행하고, 파일을 편집하며, 앱을 사용할 수 있습니다. 명령 승인은 평소와 똑같이 적용됩니다. '허용 안 함'을 누르면 이 에이전트의 원격 실행이 꺼지며, 에이전트 페이지(기존 인터페이스: 설정 → 컴퓨터)에서 다시 켤 수 있습니다.",
        allow: '허용',
        deny: '허용 안 함',
        askFailed: '답변을 저장하지 못했습니다'
      },
      fileEdit: {
        title: '이 파일을 변경하도록 허용할까요?',
        partial: '변경 내용이 너무 길어 중간 부분을 생략했습니다.'
      },
      schedule: {
        title: '이 루틴을 예약할까요?',
        allowSession: '이 대화에서 허용',
        alwaysAllowMenu: '새 루틴 항상 허용…',
        alwaysTitle: '새 루틴을 항상 허용할까요?',
        alwaysDescription:
          'Hermes가 제안하는 루틴 가운데 나에게 메시지만 보내는 루틴은 먼저 묻지 않고 저장합니다. 결과를 다른 곳으로 보내거나 스크립트 실행, 파일 수정 같은 다른 작업도 할 수 있는 루틴을 만들 때와 루틴을 변경할 때는 계속 묻습니다. 새 루틴도 다시 묻게 하려면 이 에이전트의 config.yaml에 있는 command_allowlist에서 cron_create를 제거하세요.',
        timedOutSystemLine:
          '승인 시간이 초과되어 루틴을 만들지 않았습니다. Hermes에게 다시 시도하도록 요청하거나, 설정에서 “승인 시간 제한”을 검색해 한도를 늘리세요.',
        editTitle: '이 루틴을 변경할까요?',
        editTimedOutSystemLine:
          '승인 시간이 초과되어 루틴을 변경하지 않았습니다. Hermes에게 다시 시도하도록 요청하거나, 설정에서 “승인 시간 제한”을 검색해 한도를 늘리세요.',
        batchTitle: '다음 루틴을 예약할까요?',
        batchSelected: (kept, total) => `${total}개 중 ${kept}개 선택됨`,
        batchNone: '허용할 루틴을 하나 이상 선택하세요',
        savedJob: name => `“${name}” 루틴 저장함`,
        undo: '실행 취소',
        undone: '삭제됨',
        undoFailed: '삭제하지 못함'
      },
      runsOn: {
        device: '내 컴퓨터에서 실행',
        deviceHint:
          '에이전트가 실행되는 컴퓨터나 샌드박스 밖에서 이 앱을 통해 실행됩니다. 이 컴퓨터에서 해도 되는 작업만 승인하세요.',
        ssh: '에이전트의 SSH 호스트에서 실행',
        docker: '에이전트의 Docker 컨테이너에서 실행',
        sandbox: '에이전트의 클라우드 샌드박스에서 실행',
        other: name => `에이전트의 ${name} 환경에서 실행`,
        agentHint: '이 환경에서 접근할 수 있는 폴더와 파일에 영향을 줄 수 있습니다.'
      },
      boundary: {
        hostLabel: '실행 위치',
        toolHost: '에이전트의 도구 실행 환경',
        device: '내 컴퓨터',
        availabilityLabel: '사용 가능 여부',
        availability: {
          verified: '사용 가능, 방금 확인됨',
          configured: '설정됨, 아직 확인하지 않음',
          unavailable: '사용할 수 없음',
          unknown: '알 수 없음'
        },
        unavailableNotice:
          '지금은 사용할 수 없습니다. 이 명령은 실행되지 않으며, Hermes가 다른 곳에서 대신 실행하지도 않습니다.',
        filesLabel: '파일',
        files: {
          host: '해당 호스트 전체',
          device: '내 컴퓨터 전체',
          unknown: '정보 없음'
        },
        filesNone: '실행 환경에 연결된 폴더 없음',
        filesMore: count => `그 외 ${count}개`,
        hostAccess: '호스트 접근 허용됨',
        networkLabel: '네트워크',
        network: {
          unrestricted: '샌드박스 제한 없음',
          on: '켜짐',
          off: '꺼짐',
          unknown: '정보 없음'
        },
        source: {
          verified: '확인됨',
          configured: '설정 기준',
          unknown: '알 수 없음'
        }
      }
    },
    clarify: {
      notReady: '추가 질문이 아직 준비되지 않았습니다',
      gatewayDisconnected: 'Hermes가 지금 오프라인입니다. 다시 연결한 뒤 다시 보내세요.',
      sendFailed: '추가 질문에 대한 답변을 보내지 못했습니다',
      loadingQuestion: '질문 불러오는 중…',
      other: '기타(직접 입력)',
      placeholder: '답변을 입력하세요…',
      skip: '건너뛰기',
      skipped: '건너뜀',
      noAnswer: '답변 없음',
      confirmAndContinueLabel: '확인 후 계속',
      singleSelectHint: '하나를 선택하세요',
      multiSelectHint: '해당하는 항목을 모두 선택하세요',
      oneQuestion: '질문 1개',
      questionProgress: (answered, total) => `${total}개 중 ${answered}개 답변`,
      notDelivered:
        "이 질문이 앱에 전달되지 않아 여기서 답할 수 없습니다. '중지'를 눌러 응답을 끝낸 뒤 대화에서 답하세요."
    },
    themePicker: {
      accent: '강조 색상',
      layout: '레이아웃',
      mode: '색상 모드',
      customColor: '사용자 지정 색상',
      themeAccent: '테마 기본값',
      basic: '기본',
      basicDetail: 'Hermes와 대화하는 데 집중합니다.',
      elite: '엘리트',
      eliteDetail: '개발자용: 터미널, 파일, 변경 내용.',
      noPick: '선택 안 함'
    },
    catalogInstall: {
      preparing: '설치 준비 중…',
      install: '설치',
      advanced: '고급',
      skip: '건너뛰기',
      installing: '설치 중…',
      installed: '설치됨',
      notInstalled: '설치되지 않음',
      failed: '실패',
      showNames: '이름 표시',
      hideNames: '이름 숨기기',
      skill: name => `스킬 ${name}`,
      kind: {
        plugin: '플러그인',
        skill: '스킬'
      },
      tier: {
        official: '공식',
        verified: '검증됨',
        community: '커뮤니티'
      },
      targetProfile: profile => `${profile} 프로필에 설치합니다`,
      sendFailed: '답변을 보내지 못했습니다. 다시 시도하세요.',
      commitLabel: '커밋',
      subdirLabel: '폴더',
      securityHeading: '보안',
      scan: {
        passed: '검사 통과',
        warnings: '검사에서 경고 발견',
        failed: '검사 실패'
      },
      requirementsLabel: '필수 조건',
      requiresHermes: range => `Hermes ${range}`,
      envVar: name => `${name} 환경 변수`,
      credentialsHeading: '인증 정보',
      phase: {
        downloading: '다운로드 중…',
        python_packages: 'Python 패키지 설치 중…',
        loading_tools: '도구 불러오는 중…'
      },
      serverNotConnected: (server, reason) => `${server} MCP 서버가 연결되지 않았습니다${reason ? `: ${reason}` : ''}`,
      notEnabled: '설치되었지만 꺼져 있음',
      missingEnv: names => `설정을 완료하려면 ${names} 값을 지정하세요`,
      alreadyInstalled: '이미 설치되어 있어 그대로 두었습니다'
    },
    mcpSetup: {
      installTitle: 'MCP 서버 추가',
      updateTitle: 'MCP 서버 업데이트',
      enableTitle: 'MCP 서버 켜기',
      disableTitle: 'MCP 서버 끄기',
      removeTitle: 'MCP 서버 제거',
      authorizeTitle: 'MCP 서버 권한 허용',
      installAction: '설치',
      updateAction: '업데이트',
      enableAction: '켜기',
      disableAction: '끄기',
      removeAction: '제거',
      authorizeAction: '권한 허용',
      installed: server => `${server} 설치됨`,
      updated: server => `${server} 업데이트됨`,
      enabled: server => `${server} 켜짐`,
      disabled: server => `${server} 꺼짐`,
      removed: server => `${server} 제거됨`,
      authorized: server => `${server} 권한 허용됨`,
      failed: server => `${server} 설정 실패`,
      toolCount: count => `도구 ${count}개`,
      launchCommand: target => `실행: ${target}`,
      launchRemote: target => `연결 대상: ${target}`,
      launchPrevious: target => `이전: ${target}`,
      launchEnv: keys => `환경 변수: ${keys}`,
      launchCwd: dir => `작업 디렉터리: ${dir}`,
      envRequired: '먼저 필수 인증 정보를 입력하세요',
      sendFailed: 'MCP 설정에 대한 답변을 보내지 못했습니다',
      reloadFailed: '서버를 저장했지만 MCP 도구를 다시 불러오지 못했습니다. 다음 세션에 적용됩니다.',
      gatewayDisconnected: 'Hermes가 지금 오프라인입니다. 다시 연결한 뒤 다시 보내세요.'
    },
    tool: {
      copyCode: '코드 복사',
      renderingImage: '이미지 렌더링 중',
      copyOutput: '출력 복사',
      copyCommand: '명령 복사',
      copyContent: '내용 복사',
      copyUrl: 'URL 복사',
      copyResults: '결과 복사',
      copyQuery: '검색어 복사',
      copyFile: '파일 복사',
      copyPath: '경로 복사',
      failedCalls: count => `도구 호출 ${count}회 실패`,
      notRecordedCalls: count => `도구 호출 ${count}회가 더 있지만 기록되지 않았습니다`,
      skillActivity: {
        loading: '스킬 불러오는 중',
        loaded: '스킬 불러옴',
        loadFailed: '스킬을 불러오지 못함',
        readingResource: '스킬 리소스 읽는 중',
        readResource: '스킬 리소스 읽음',
        resourceFailed: '스킬 리소스를 읽지 못함',
        listing: '스킬 목록 조회 중',
        listed: '스킬 목록 조회함',
        listFailed: '스킬 목록을 조회하지 못함',
        unavailable: '스킬 결과를 확인할 수 없음'
      },
      outputAlt: '도구 출력',
      rawResponse: '원본 응답',
      copyActivity: '활동 복사',
      recoveredOne: '1개 단계 실패 후 복구됨',
      recoveredMany: count => `${count}개 단계 실패 후 복구됨`,
      failedOne: '1개 단계 실패',
      failedMany: count => `${count}개 단계 실패`,
      statusRunning: '실행 중',
      delegateDone: (done, total) => `${total}개 중 ${done}개 끝남`,
      delegateRunning: count => `${count}개 실행 중`,
      delegateWaiting: count => `${count}개 대기 중`,
      delegateCancelled: count => `${count}개 취소됨`,
      statusError: '오류',
      statusRecovered: '복구됨',
      statusDone: '완료',
      resultUnavailable: '결과를 확인할 수 없음',
      resultInterrupted: '중단됨',
      connectorOutcome: {
        unknown: '결과를 알 수 없음',
        unknownDetail:
          '응답을 받지 못했지만 연결된 앱에서는 이미 실행되었을 수 있습니다. 앱의 내용을 변경하는 작업이라면 다시 시도하기 전에 앱에서 확인하세요.'
      },
      memoryWriteNoted: '메모리 저장 시도함',
      previewSummary: size => `미리보기 표시 중(전체 ${size})`,
      previewSummaryUnknown: '미리보기 표시 중',
      showAllOutput: '모두 보기',
      loadingFullOutput: '불러오는 중…',
      loadFullOutputFailed: '전체 출력을 불러오지 못했습니다',
      retryLoadFullOutput: '다시 시도',
      actions: {
        read: '읽음',
        reading: '읽는 중',
        opened: '열었음',
        opening: '여는 중',
        failedToOpen: '열지 못함',
        searched: '검색함',
        searching: '검색 중',
        ran: '실행함',
        running: '실행 중',
        ranCode: '코드 실행함',
        runningCode: '코드 실행 중'
      },
      prefixes: {
        browser: '브라우저',
        web: '웹'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${command} ${action}`,
        actionQuoted: (action, value) => `“${value}” ${action}`,
        actionTarget: (action, target) => `${target} ${action}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix} ${action} 실행 중`,
        runningTool: action => `${action} 실행 중`
      },
      cronRow: {
        savedNotScheduled: '루틴을 저장했지만 예약하지 못함',
        running: '예약 작업 설정 중',
        leftOut: name => `“${name}” 루틴 저장하지 않음`,
        leftOutUnnamed: '예약 작업 저장하지 않음',
        proposed: name => `“${name}” 루틴 제안함`,
        proposedUnnamed: '루틴 제안함',
        done: {
          create: name => `“${name}” 예약 작업 예약함`,
          update: name => `“${name}” 루틴 업데이트함`,
          remove: name => `“${name}” 루틴 삭제함`,
          pause: name => `“${name}” 루틴 일시 중지함`,
          resume: name => `“${name}” 루틴 재개함`
        },
        unnamed: {
          create: '예약 작업 예약함',
          update: '예약 작업 업데이트함',
          remove: '예약 작업 삭제함',
          pause: '예약 작업 일시 중지함',
          resume: '예약 작업 재개함'
        }
      },
      titles: {
        browser_click: {
          done: '페이지 요소 클릭함',
          pending: '페이지 요소 클릭 중',
          pendingAction: '클릭 중'
        },
        browser_fill: {
          done: '양식 입력함',
          pending: '양식 입력 중',
          pendingAction: '입력 중'
        },
        browser_navigate: {
          done: '페이지 열었음',
          pending: '페이지 여는 중',
          pendingAction: '여는 중'
        },
        browser_snapshot: {
          done: '페이지 스냅샷 캡처함',
          pending: '페이지 스냅샷 캡처 중',
          pendingAction: '캡처 중'
        },
        browser_take_screenshot: {
          done: '스크린샷 캡처함',
          pending: '스크린샷 캡처 중',
          pendingAction: '캡처 중'
        },
        browser_type: {
          done: '페이지에 입력함',
          pending: '페이지에 입력 중',
          pendingAction: '입력 중'
        },
        clarify: {
          done: '질문함',
          pending: '질문 중',
          pendingAction: '질문 중'
        },
        cronjob: {
          done: '예약 작업',
          pending: '예약 작업 설정 중',
          pendingAction: '예약 중'
        },
        edit_file: {
          done: '파일 편집함',
          pending: '파일 편집 중',
          pendingAction: '편집 중'
        },
        execute_code: {
          done: '코드 실행함',
          pending: '코드 실행 중',
          pendingAction: '코드 실행 중'
        },
        image_generate: {
          done: '이미지 생성함',
          pending: '이미지 생성 중',
          pendingAction: '생성 중'
        },
        list_files: {
          done: '파일 목록 조회함',
          pending: '파일 목록 조회 중',
          pendingAction: '조회 중'
        },
        memory: {
          done: '메모리 업데이트함',
          pending: '메모리 업데이트 중',
          pendingAction: '업데이트 중'
        },
        patch: {
          done: '파일 패치함',
          pending: '파일 패치 중',
          pendingAction: '패치 중'
        },
        read_file: {
          done: '파일 읽음',
          pending: '파일 읽는 중',
          pendingAction: '읽는 중'
        },
        search_files: {
          done: '파일 검색함',
          pending: '파일 검색 중',
          pendingAction: '검색 중'
        },
        session_search_recall: {
          done: '세션 기록 검색함',
          pending: '세션 기록 검색 중',
          pendingAction: '검색 중'
        },
        terminal: {
          done: '명령 실행함',
          pending: '명령 실행 중',
          pendingAction: '실행 중'
        },
        todo: {
          done: '할 일 업데이트함',
          pending: '할 일 업데이트 중',
          pendingAction: '업데이트 중'
        },
        vision_analyze: {
          done: '이미지 분석함',
          pending: '이미지 분석 중',
          pendingAction: '분석 중'
        },
        web_extract: {
          done: '웹페이지 읽음',
          pending: '웹페이지 읽는 중',
          pendingAction: '읽는 중'
        },
        web_search: {
          done: '웹 검색함',
          pending: '웹 검색 중',
          pendingAction: '검색 중'
        },
        write_file: {
          done: '파일 편집함',
          pending: '파일 편집 중',
          pendingAction: '편집 중'
        }
      }
    }
  },
  agents: {
    extendedTranscript: '상세 기록',
    transcriptTruncated: '최근 16 KiB만 표시합니다',
    transcriptUnavailable: '실시간 기록을 볼 수 없습니다',
    close: '하위 에이전트 트리 닫기',
    title: '하위 에이전트 트리',
    subtitle: '현재 작업의 하위 에이전트 활동을 실시간으로 표시합니다.',
    emptyTitle: '실행 중인 하위 에이전트가 없습니다',
    emptyDesc: '작업을 위임하면 하위 에이전트의 진행 상황이 여기에 실시간으로 표시됩니다.',
    running: '실행 중',
    failed: '실패',
    done: '완료',
    streaming: '스트리밍 중',
    files: '파일',
    moreFiles: count => `파일 ${count}개 더`,
    moreAgents: count => `에이전트 ${count}개 더`,
    queued: '대기 중',
    waitingActivity: '활동 대기 중',
    steer: '지시 추가',
    steerPlaceholder: '이 하위 에이전트에 보낼 지시',
    steerQueued: '다음 체크포인트에서 전달 예정',
    stopRequested: '중지 요청됨',
    requestRejected: '하위 에이전트가 요청을 받아들이지 않았습니다',
    delegation: index => `위임 ${index}`,
    workers: count => `하위 에이전트 ${count}개`,
    workersActive: count => `${count}개 활성`,
    agentsCount: count => `에이전트 ${count}개`,
    activeCount: count => `${count}개 활성`,
    failedCount: count => `${count}개 실패`,
    toolsCount: count => `도구 ${count}개`,
    filesCount: count => `파일 ${count}개`,
    updatedAgo: age => `${age} 업데이트`,
    ageNow: '방금',
    ageSeconds: seconds => `${seconds}초 전`,
    ageMinutes: minutes => `${minutes}분 전`,
    ageHours: hours => `${hours}시간 전`,
    ageDays: days => `${days}일 전`,
    durationSeconds: seconds => `${seconds}초`,
    durationMinutes: (minutes, seconds) => `${minutes}분 ${seconds}초`,
    tokens: value => `${value} 토큰`
  },
  statusStack: {
    hideStack: '상태 패널 숨기기',
    showStack: '상태 패널 표시',
    agents: '에이전트',
    background: count => `백그라운드 작업 ${count}개`,
    backgroundTask: '백그라운드 작업',
    subagent: '하위 에이전트',
    goalActive: '목표 진행 중',
    goalBlocked: '목표 진행 불가',
    goalNeedsYou: '목표에 답변 필요',
    goalDone: '목표 완료',
    goalPaused: '목표 일시 중지됨',
    goalWaiting: '목표 대기 중',
    subagents: count => `하위 에이전트 ${count}개`,
    todos: (done, total) => `할 일 ${done}/${total}`,
    previousTodos: (done, total) => `이전 할 일 ${done}/${total}`,
    running: '실행 중',
    tasksRunning: count => `작업 ${count}개 실행 중`,
    stop: '중지',
    dismiss: '닫기',
    exit: code => `종료 코드 ${code}`,
    control: {
      goalActiveTurns: (turn, maxTurns) => `턴 ${turn}/${maxTurns}`,
      goalDoneTurns: turns => `${turns}턴`,
      goalTurn: turn => `턴 ${turn}`,
      goalActions: '목표 작업',
      copyGoal: '목표 복사',
      editGoal: '목표 편집',
      stopGoal: '목표 중지',
      viewDetails: '세부 정보 보기',
      addCriterion: '기준 추가',
      addCriterionDialogTitle: '기준 추가',
      addCriterionPlaceholder: '기준을 입력하세요…',
      criterionLabel: '기준',
      pauseGoal: '목표 일시 중지',
      resumeGoal: '목표 재개',
      continueGoal: turns => `${turns}턴 더 계속`,
      resumeNow: '지금 재개',
      clearGoal: '목표 지우기',
      clearGoalConfirmTitle: '목표를 지울까요?',
      clearGoalConfirmBody: '진행 중인 목표를 지울까요? 이 작업은 되돌릴 수 없습니다.',
      copyCriterion: index => `기준 ${index} 복사`,
      removeCriterion: index => `기준 ${index} 제거`,
      removeCriterionConfirmTitle: index => `기준 ${index}번을 제거할까요?`,
      removeCriterionConfirmBody: index => `기준 ${index}번을 정말 제거할까요?`,
      clearCriteria: '모든 기준 지우기',
      clearCriteriaConfirmTitle: '모든 기준을 지울까요?',
      clearCriteriaConfirmBody: '이 목표의 모든 기준을 지울까요?',
      criteriaHeader: count => `기준 · ${count}`,
      noCriteria: '기준 없음',
      goalDetailsTitle: '목표 세부 정보',
      objectiveLabel: '목표',
      goalChangedReopen: "이 창을 연 뒤에 목표가 변경되었습니다. 현재 목표를 편집하려면 '취소'를 누르고 다시 여세요.",
      contractOutcome: '기대 결과',
      contractVerification: '검증',
      contractConstraints: '제약 조건',
      contractBoundaries: '범위',
      contractStopWhen: '중지 조건',
      waitBarrierTitle: '대기 조건',
      waitUntil: target => `${target}까지 대기 중`,
      waitSession: target => `세션 ${target} 대기 중`,
      waitPid: pid => `프로세스 ${pid} 대기 중`,
      qualityGatesTitle: '품질 검증',
      gateCommand: '명령',
      gateAttempts: (attempts, max) => `${attempts}/${max}회 시도`,
      gateTimeout: seconds => `시간 제한 ${seconds}초`,
      gateLastExit: code => (code === null ? '대기 중' : `종료 코드: ${code}`),
      loopActive: '반복 실행 중',
      loopPaused: '반복 일시 중지됨',
      loopDeferred: '반복 실행 보류',
      loopFinished: '반복 완료',
      loopRuns: runs => `${runs}회 실행`,
      loopRunCount: (current, total) => `실행 ${current}/${total}`,
      loopNext: time => `다음 실행까지 ${koreanTime(time)}`,
      loopEverySeconds: seconds => `${seconds}초마다`,
      loopEveryMinutes: minutes => `${minutes}분마다`,
      loopEveryHours: hours => `${hours}시간마다`,
      loopSelfPaced: '자율 주기',
      loopActions: '반복 작업',
      pauseLoop: '반복 일시 중지',
      resumeLoop: '반복 재개',
      stopLoop: '반복 중지',
      stopLoopConfirmTitle: '반복을 중지할까요?',
      stopLoopConfirmBody: '이 반복 실행을 중지할까요?',
      dismissLoop: '반복 닫기',
      dismissGoal: '목표 닫기',
      goalIdleHours: hours => `${hours}시간째 활동 없음`,
      goalIdleDays: days => `${days}일째 활동 없음`,
      loopPromptLabel: '프롬프트',
      loopCadenceLabel: '실행 주기',
      loopUntilLabel: '종료 조건',
      loopDeferredNotice: '현재 진행 중인 목표가 세션을 제어하고 있습니다.',
      loopAwaitingResponse: '응답 대기 중',
      heartbeatActive: '하트비트 활성',
      heartbeatPaused: '하트비트 일시 중지됨',
      heartbeatEveryMinutes: minutes => `${minutes}분마다`,
      heartbeatEveryHours: hours => `${hours}시간마다`,
      heartbeatEverySeconds: seconds => `${seconds}초마다`,
      heartbeatNext: time => `다음 실행까지 ${koreanTime(time)}`,
      dueWaitingForIdle: '실행 시각 도달 — 진행 중인 작업이 끝날 때까지 대기 중',
      heartbeatActions: '하트비트 작업',
      pauseHeartbeat: '하트비트 일시 중지',
      resumeHeartbeat: '하트비트 재개',
      clearHeartbeat: '하트비트 지우기',
      clearHeartbeatConfirmTitle: '하트비트를 지울까요?',
      clearHeartbeatConfirmBody: '이 하트비트를 지울까요?',
      heartbeatFiredCount: count => `${count}회 실행됨`,
      actionFailed: msg => `작업 실패: ${msg}`,
      actionSucceeded: '작업 성공',
      copySuccess: '기준을 클립보드에 복사했습니다',
      copyFailure: '기준을 클립보드에 복사하지 못했습니다',
      continuationFailed: '목표 계속 진행 요청을 보내지 못했습니다',
      continuationQueued: '목표를 재개했습니다. 현재 응답이 끝나면 계속 진행합니다.',
      continuationBusy:
        "목표를 재개했습니다. 세션이 아직 작업 중입니다. 계속하려면 먼저 현재 응답을 중지하세요('중지' 버튼 또는 Esc).",
      controlUnavailable: msg => `세션 제어를 사용할 수 없음: ${msg}`,
      dismissError: '오류 닫기',
      add: '추가'
    },
    coding: {
      title: '작업 트리',
      noBranch: '브랜치 없음',
      detached: 'HEAD 분리됨',
      clean: '변경 없음',
      changed: count => `${count}개 변경`,
      ahead: count => `${count}개 앞섬`,
      behind: count => `${count}개 뒤처짐`,
      review: '검토',
      close: '닫기',
      openChanges: '변경 사항 열기',
      openFile: '파일 열기',
      stage: '스테이징',
      unstage: '스테이징 해제',
      stageAll: '모두 스테이징',
      viewAsTree: '트리로 보기',
      viewAsList: '목록으로 보기',
      revert: '되돌리기',
      revertAll: '모두 되돌리기',
      revertConfirm: '이 파일의 변경 사항을 버리고 커밋된 상태로 되돌릴까요? 이 작업은 되돌릴 수 없습니다.',
      revertAllConfirm: '모든 변경 사항을 버리고 파일을 커밋된 상태로 되돌릴까요? 이 작업은 되돌릴 수 없습니다.',
      staged: '스테이징됨',
      noChanges: '변경 사항 없음',
      notRepo: 'git 저장소가 아닙니다',
      noDiff: '표시할 변경 내용 없음',
      scopeUncommitted: '커밋 전',
      scopeBranch: '브랜치',
      scopeLastTurn: '마지막 응답',
      pinnedTo: title => `${title}에 고정됨`,
      pinnedToOtherChat: '다른 대화에 고정됨',
      readOnlyScope: "읽기 전용 보기입니다. 스테이징, 되돌리기, 커밋은 '커밋 전' 보기에서 할 수 있습니다.",
      commit: '커밋',
      commitAndPush: '커밋 후 푸시',
      commitPlaceholder: shortcut => `메시지(${shortcut} 키로 커밋)`,
      generateCommitMessage: '커밋 메시지 생성',
      stopGenerating: '생성 중지',
      createPr: 'PR 만들기',
      openPr: 'PR 열기',
      ghMissing: 'PR을 열려면 GitHub CLI(gh)를 설치하고 로그인하세요',
      agentShip: 'Hermes에게 PR 만들기 요청',
      agentShipUnavailable: '이 변경 사항을 만든 대화가 화면에 열려 있지 않습니다.',
      agentShipPrompt:
        '현재 변경 사항을 검토하고 명확한 Conventional Commits 형식의 메시지로 커밋한 뒤 브랜치를 푸시하고 풀 리퀘스트를 열어 주세요.',
      newBranch: '새 브랜치',
      branchOffFrom: base => `${base}에서 새 브랜치`,
      switchTo: branch => `${branch} 브랜치로 전환`,
      switchFailed: branch => `${branch} 브랜치로 전환하지 못했습니다`,
      branchInFolder: (branch, folder) => `${branch}, ${folder}에 체크아웃됨`,
      sessionBranches: count => `브랜치 ${count}개`,
      sessionBranchesTitle: '이 대화에서 작업 중인 브랜치',
      mainLane: '이 대화',
      worktrees: '워크트리'
    }
  }
} satisfies TranslationOverrides
