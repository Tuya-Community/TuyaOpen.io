// Copy for /deskbuddy (one-pager) and /deskbuddy/tech (technical overview).
// Hardware facts come from the DeskBuddy user guide (H77E, firmware 1.0.1).

const UI = '/img/deskbuddy/ui'

export const deskBuddyCopy = {
  en: {
    meta: {
      title: 'GD32H7 DeskBuddy — Agentic AI console built with GigaDevice & TuyaOpen',
      description:
        'A palm-sized AI desktop companion on GigaDevice GD32H7 and TuyaOpen. Voice AI, front and rear cameras, a 360 × 360 round touchscreen — and firmware you can vibe-code with TuyaOpen IDE.',
      keywords:
        'GD32H7 DeskBuddy, GigaDevice, TuyaOpen, AI hardware, agentic AI console, desktop companion, vibe coding firmware',
    },
    hero: {
      badge: 'New hardware · GigaDevice × TuyaOpen',
      title: 'GD32H7 DeskBuddy',
      tagline: 'Agentic AI console. Yours to Create',
      sentence:
        'A palm-sized companion on GigaDevice’s GD32H7, running TuyaOpen. Talk to it, show it what you see, then rebuild its firmware with TuyaOpen IDE.',
      primaryCta: 'Develop with TuyaOpen IDE',
      primaryHref: '/tuyaopen-ide',
      secondaryCta: 'Tech specs & downloads',
      secondaryHref: '/deskbuddy/tech',
      image: '/img/deskbuddy/deskbuddy-hero.jpg',
      imageAlt: 'GD32H7 DeskBuddy on a wooden desk in a bright home office',
      floatChips: ['600 MHz Cortex-M7', 'Dual cameras', 'Wi-Fi + BLE'],
    },
    specs: [
      { value: 'GD32H779 + GD32VW553', label: 'Arm Cortex-M7 @ 600 MHz · Wi-Fi + Bluetooth' },
      { value: '1.85″', label: 'Round touch display · 360 × 360' },
      { value: '2', label: 'Front and rear cameras' },
      { value: '8 MB', label: 'PSRAM + 32 MB asset flash' },
    ],
    face: {
      label: 'The face',
      title: 'A screen that feels alive',
      body: 'Clock by day, expressive eyes by night. The round 360 × 360 display renders every voice state in real time — idle, listening, transcribing, thinking and replying.',
      tabAria: 'DeskBuddy screen states',
      screens: [
        {
          id: 'clock',
          label: 'Clock',
          src: `${UI}/home_clock.png`,
          caption: 'Time, date, network and battery at a glance.',
        },
        {
          id: 'idle',
          label: 'Idle',
          src: `${UI}/conversation_idle.png`,
          caption: 'Two eyes that blink and follow the moment.',
        },
        {
          id: 'listen',
          label: 'Listening',
          src: `${UI}/conversation_listen.png`,
          caption: 'Hold the wheel and speak — recording starts.',
        },
        {
          id: 'asr',
          label: 'Transcribing',
          src: `${UI}/conversation_asr.png`,
          caption: 'Speech is transcribed before the model answers.',
        },
        {
          id: 'think',
          label: 'Thinking',
          src: `${UI}/conversation_think.png`,
          caption: 'The buddy thinks while the cloud model works.',
        },
        {
          id: 'speak',
          label: 'Replying',
          src: `${UI}/conversation_speak.png`,
          caption: 'Replies play through the built-in speaker.',
        },
      ],
    },
    apps: {
      label: 'Apps',
      title: 'One little screen, endless little apps.',
      body: 'The round 360 × 360 display runs whatever you dream up on the TuyaOpen stack — a radio for the desk, a stock ticker for the morning, a pocket pet for the nightstand. A taste of what it could build.',
      items: [
        { id: 'radio', label: 'Radio' },
        { id: 'stocks', label: 'Stocks' },
        { id: 'weather', label: 'Weather' },
        { id: 'clock', label: 'Clock' },
        { id: 'pet', label: 'Virtual pet' },
        { id: 'timer', label: 'Timer' },
        { id: 'assistant', label: 'Assistant' },
        { id: 'flappy', label: 'Flappy bird' },
        { id: 'game2048', label: '2048' },
        { id: 'music', label: 'Music' },
      ],
    },
    features: {
      label: 'What it does',
      title: 'Small body. Serious hardware.',
      items: [
        {
          id: 'voice',
          title: 'Talk naturally',
          body: 'Hold the wheel, speak, release. Audio goes through Tuya Cloud speech recognition and an AI model, and the answer comes back through the speaker — no app in the middle.',
          screens: [conversationListen()],
        },
        {
          id: 'cameras',
          title: 'Two cameras, one curious buddy',
          body: 'Front and rear cameras switch inside the camera app. Snap a shot with the shutter or the wheel, then ask AI what it sees in the album.',
          image: '/img/deskbuddy/deskbuddy-duo.jpg',
          imageAlt: 'DeskBuddy front and back, showing both cameras',
          wide: true,
        },
        {
          id: 'controls',
          title: 'One wheel, one touchscreen',
          body: 'A knurled rotary encoder with push-to-confirm and a responsive round touchscreen. Scroll to select, press to open, swipe to move.',
          screens: [settingsScreen()],
        },
        {
          id: 'vision',
          title: 'AI vision in the album',
          body: 'Photos stay on the device. Ask the built-in AI to describe any shot; browsing and deleting still work offline.',
          screens: [albumScreen()],
        },
        {
          id: 'play',
          title: 'A game worth a break',
          body: '2048 ships on the buddy. Swipe to move the tiles, press the wheel to head back home.',
          screens: [gameScreen()],
        },
        {
          id: 'ota',
          title: 'Quietly always current',
          body: 'Pair from the Tuya Smart app, update firmware over the air, and top up the 450 mAh battery over USB-C.',
          screens: [chargingScreen()],
        },
      ],
    },
    companion: {
      label: 'Where it lives',
      title: 'Desk by day. Nightstand by night. Your all-day personal agent.',
      body: 'At 71.9 × 64.9 × 26 mm it sits anywhere — beside the keyboard, in your palm, or on the nightstand. The face dims, the eyes close, and the room stays quiet.',
      points: [
        '450 mAh battery, USB-C charging',
        'Touch and wheel — no phone needed',
        'Photos, album and 2048 work offline',
      ],
      image: '/img/deskbuddy/deskbuddy-night.jpg',
      imageAlt: 'DeskBuddy glowing softly on a nightstand at night',
    },
    hardware: {
      label: 'Inside',
      title: 'High-performance silicon in a palm-sized shell.',
      body: 'GigaDevice GD32H7 runs the show, with 8 MB PSRAM for animation frames and a dedicated asset flash. Wi-Fi and Bluetooth live on a GD32VW553.',
      rows: [
        ['MCU', 'GD32H779 · Arm Cortex-M7 @ 600 MHz'],
        ['Wireless', 'GD32VW553 · Wi-Fi + Bluetooth'],
        ['Memory', '8 MB PSRAM · GD25Q256E 32 MB flash'],
        ['Display', '1.85″ round TFT · 360 × 360 · touch'],
        ['Cameras', 'Front + rear cameras · OV5640 rear'],
        ['Audio', 'Microphone + speaker · ASR / TTS pipeline'],
        ['Motion', 'SC7A20 3-axis accelerometer'],
        ['Battery', '450 mAh, 3.7 V · USB-C 5 V charging'],
      ],
      linkLabel: 'Full datasheet',
      linkHref: '/deskbuddy/tech#datasheet',
      image: '/img/deskbuddy/deskbuddy-teardown.jpg',
      imageAlt: 'DeskBuddy exploded view — round display, GD32H779 main board, battery and white shell',
      diagram: '/img/deskbuddy/deskbuddy-hardware-diagram.jpg',
      diagramAlt: 'DeskBuddy hardware stack architecture — GD32H779, GD32VW553, cameras, display and power',
      diagramTitle: "What's under the hood",
      diagramCaption:
        'Hardware stack architecture — GD32H7 core, GD32VW553 wireless, dual cameras and the full power path.',
      diagramZoom: 'Enlarge diagram',
      closeLabel: 'Close',
    },
    dev: {
      label: 'Develop',
      title: 'Yours to Build',
      body: 'The TuyaOpen IDE offers the complete SDK and demo suite, and works easily with Vibe Coding for development.',
      highlights: ['Works with VS Code, Cursor, Kiro editor extensions'],
      primaryCta: 'Open TuyaOpen IDE',
      primaryHref: '/tuyaopen-ide',
      secondaryCta: 'Reference code',
      secondaryHref: 'https://github.com/tuya/TuyaOpen/tree/master/apps/tuya.ai/your_chat_bot',
      tertiaryCta: 'TuyaOpen SDK docs',
      tertiaryHref: '/docs/about-tuyaopen',
      ideImage: 'https://images.tuyacn.com/fe-static/docs/img/83d924fd-d76b-4692-b844-5c15a4ddb0fe.png',
      ideImageAlt: 'TuyaOpen IDE interface',
    },
    resources: {
      label: 'Resources',
      title: 'Everything to get started',
      items: [
        {
          id: 'datasheet',
          title: 'Datasheet',
          body: 'Full specs, controls, power and firmware layout.',
          href: '/deskbuddy/tech#datasheet',
          cta: 'Open datasheet',
          icon: 'doc',
        },
        {
          id: 'guide',
          title: 'User guide',
          body: 'Setup, pairing, camera, AI chat and OTA in one PDF.',
          href: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
          cta: 'Download PDF',
          icon: 'download',
          external: true,
        },
        {
          id: 'code',
          title: 'Reference code',
          body: 'The your_chat_bot application in the TuyaOpen repository.',
          href: 'https://github.com/tuya/TuyaOpen/tree/master/apps/tuya.ai/your_chat_bot',
          cta: 'View on GitHub',
          icon: 'code',
          external: true,
        },
      ],
    },
    final: {
      title: 'Meet your desk buddy.',
      body: 'Available now. The retail link is coming soon — in the meantime, the firmware is open and the IDE is ready.',
      primaryCta: 'Develop with TuyaOpen IDE',
      primaryHref: '/tuyaopen-ide',
      secondaryCta: 'Read the user guide',
      secondaryHref: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
      note: 'DeskBuddy is a collaboration between GigaDevice and TuyaOpen.',
      inBox: 'In the box: DeskBuddy, USB-C cable, user guide.',
    },
    tech: {
      meta: {
        title: 'DeskBuddy technical overview — Datasheet, user guide & reference code',
        description:
          'GD32H7 DeskBuddy datasheet: GD32H779 Cortex-M7, GD32VW553 wireless, 360 × 360 round display, dual cameras, firmware layout, OTA and reference code.',
      },
      hero: {
        badge: 'Technical overview',
        title: 'DeskBuddy, under the hood',
        body: 'Datasheet, controls, firmware layout and everything you need to build on the GD32H7 + TuyaOpen stack.',
        primaryCta: 'Download user guide',
        primaryHref: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
        secondaryCta: 'Reference code',
        secondaryHref: 'https://github.com/tuya/TuyaOpen/tree/master/apps/tuya.ai/your_chat_bot',
        tertiaryCta: 'Develop with TuyaOpen IDE',
        tertiaryHref: '/tuyaopen-ide',
        backLabel: 'Back to DeskBuddy',
        backHref: '/deskbuddy',
      },
      nav: [
        { id: 'datasheet', label: 'Datasheet' },
        { id: 'controls', label: 'Controls' },
        { id: 'firmware', label: 'Firmware & OTA' },
        { id: 'downloads', label: 'Downloads' },
        { id: 'get-started', label: 'Get started' },
        { id: 'faq', label: 'FAQ' },
      ],
      datasheet: {
        label: 'Datasheet',
        title: 'Hardware specifications',
        intro: 'Measured from the DeskBuddy H77E development kit. Dimensions exclude the encoder and lanyard loop.',
        diagramAlt: 'DeskBuddy hardware block diagram — GD32H779, GD32VW553, cameras, display and power management',
        groups: [
          {
            title: 'Compute & memory',
            rows: [
              ['MCU', 'GD32H779 · Arm Cortex-M7 @ 600 MHz'],
              ['Wireless', 'GD32VW553 · Wi-Fi + Bluetooth'],
              ['PSRAM', '8 MB'],
              ['Asset flash', 'GD25Q256E · 32 MB, stores GIF animations and UI assets'],
            ],
          },
          {
            title: 'Display & audio',
            rows: [
              ['Display', '1.85″ round TFT · 360 × 360 · QSPI · touch'],
              ['Audio', 'Microphone + speaker, C1422 audio path'],
              ['Speech', 'Cloud ASR, LLM and TTS via Tuya Cloud AI'],
            ],
          },
          {
            title: 'Cameras & sensing',
            rows: [
              ['Rear camera', 'OV5640, switchable inside the camera app'],
              ['Front camera', 'Second lens for selfie-style capture and vision apps'],
              ['Motion', 'SC7A20 3-axis accelerometer'],
              ['Light', 'Ambient light sensor'],
            ],
          },
          {
            title: 'Power & body',
            rows: [
              ['Battery', '450 mAh rechargeable, 3.7 V'],
              ['Charging', 'USB-C, 5 V DC input'],
              ['Dimensions', '71.93 × 64.93 × 26.00 mm (STEP outer envelope)'],
              ['Indicators', 'RGB status LED, three-color charging LED'],
            ],
          },
          {
            title: 'Software',
            rows: [
              ['Framework', 'TuyaOpen SDK'],
              ['Application', 'your_chat_bot 1.0.1'],
              ['Provisioning', 'Tuya Smart app · Wi-Fi pairing'],
              ['Updates', 'Cloud OTA, A/B slots'],
            ],
          },
        ],
      },
      controls: {
        label: 'Controls',
        title: 'One wheel, one screen',
        intro: 'The rotary encoder is the primary control. The touchscreen handles everything else.',
        rows: [
          ['Power button', 'Long press to power on or off'],
          ['Rotary wheel', 'Turn to select or adjust · press to confirm'],
          ['Settings', 'Swipe up or hold the wheel for 3 seconds on the home screen'],
          ['AI chat', 'Single press the wheel while online'],
          ['Camera', 'Double press the wheel, or swipe left'],
          ['2048', 'Triple press the wheel, or swipe right'],
          ['Clock / animation', 'Swipe down to switch home styles'],
          ['Reset', 'Reboot the device'],
        ],
        notes: [
          'Settings: right swipe or 3-second wheel hold returns home.',
          'Conversation: single press ends the chat and returns home.',
          'Offline: photos, album, 2048, sound and brightness still work.',
        ],
      },
      firmware: {
        label: 'Firmware & OTA',
        title: 'A/B slots, cloud updates',
        intro: 'DeskBuddy 1.0.1 uses A/B flash slots so an update can be written without erasing the running image.',
        facts: [
          ['Application', 'your_chat_bot 1.0.1 · built with TuyaOpen'],
          ['Slot layout', '832 KiB CNVM + 3.5 MiB ECNVM per slot'],
          ['OTA scratch', '64 KiB shared working area'],
          ['OTA package', 'your_chat_bot_UG_1.0.1.bin · 2,548,300 bytes, includes an 18,696-byte slot patch'],
          ['Local flashing', 'Watch_RTOS.hex with bootloader'],
        ],
        note: 'Open Settings → OTA on the device to see the current version and update state. Updates are triggered from the Tuya app or a cloud task.',
      },
      downloads: {
        label: 'Downloads',
        title: 'Files and code',
        items: [
          {
            id: 'guide',
            title: 'User guide (PDF)',
            body: 'Simplified Chinese · 16 pages · setup, controls, AI chat, camera and OTA.',
            href: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
            cta: 'Download',
            external: true,
          },
          {
            id: 'code',
            title: 'Reference code',
            body: 'your_chat_bot on GitHub — the application that ships on DeskBuddy.',
            href: 'https://github.com/tuya/TuyaOpen/tree/master/apps/tuya.ai/your_chat_bot',
            cta: 'Open GitHub',
            external: true,
          },
          {
            id: 'ide',
            title: 'TuyaOpen IDE',
            body: 'AI coding-agent extension with build, flash and hardware-in-the-loop debug.',
            href: '/tuyaopen-ide',
            cta: 'Open TuyaOpen IDE',
          },
        ],
      },
      getStarted: {
        label: 'Get started',
        title: 'From clone to flash',
        steps: [
          {
            title: 'Install TuyaOpen IDE',
            body: 'Add the extension to VS Code or Cursor. The agent brings board context, build, flash and debug into one chat.',
            linkLabel: 'Install TuyaOpen IDE',
            linkHref: '/tuyaopen-ide#download',
          },
          {
            title: 'Clone TuyaOpen',
            body: 'Pull the SDK, source export.sh, then open apps/tuya.ai/your_chat_bot — the reference application for DeskBuddy.',
            code: 'git clone https://github.com/tuya/TuyaOpen.git\ncd TuyaOpen && . ./export.sh',
          },
          {
            title: 'Build and flash',
            body: 'Configure the board, build, and flash over USB-C. The app README in the repository lists the supported board configuration.',
            code: 'cd apps/tuya.ai/your_chat_bot\ntos.py config choice\ntos.py build\ntos.py flash',
          },
          {
            title: 'Pair and talk',
            body: 'Add DeskBuddy in the Tuya Smart app, confirm the network in Settings → Network, then single-press the wheel to start an AI conversation.',
            linkLabel: 'Read the user guide',
            linkHref: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
          },
        ],
      },
      faq: {
        label: 'FAQ',
        title: 'Common questions',
        items: [
          {
            q: 'What is in the box?',
            a: 'DeskBuddy, a USB-C cable and the printed user guide.',
          },
          {
            q: 'Does AI chat work offline?',
            a: 'No. Voice conversation needs Wi-Fi. Photos, the album, 2048, sound and brightness keep working offline; AI image descriptions in the album need a connection.',
          },
          {
            q: 'How do I update the firmware?',
            a: 'Open Settings → OTA to check the current version. The Tuya app or a cloud task starts the download; the device reboots when it finishes. For local development, flash Watch_RTOS.hex with the bootloader.',
          },
          {
            q: 'Where is the firmware source?',
            a: 'The your_chat_bot application lives in the TuyaOpen repository under apps/tuya.ai/your_chat_bot. Build it with TuyaOpen IDE or the tos.py CLI.',
          },
        ],
      },
      final: {
        title: 'Build something that looks back.',
        body: 'The datasheet is open, the firmware is open, and the IDE is ready.',
        primaryCta: 'Develop with TuyaOpen IDE',
        primaryHref: '/tuyaopen-ide',
        secondaryCta: 'Back to DeskBuddy',
        secondaryHref: '/deskbuddy',
      },
    },
  },
}

function conversationListen() {
  return `${UI}/conversation_listen.png`
}
function settingsScreen() {
  return `${UI}/settings_0.png`
}
function albumScreen() {
  return `${UI}/album_ai_result.png`
}
function gameScreen() {
  return `${UI}/game_2048.png`
}
function chargingScreen() {
  return `${UI}/home_charging.png`
}

deskBuddyCopy.zh = {
  ...deskBuddyCopy.en,
  meta: {
    title: 'GD32H7 DeskBuddy — 兆易创新 × TuyaOpen 联合打造的智能体 AI 桌面终端',
    description:
      '基于 GD32H7 与 TuyaOpen 的手掌大小 AI 桌面伙伴。语音对话、前后双摄、360 × 360 圆形触屏，还可以用 TuyaOpen IDE 以 Vibe Coding 方式开发固件。',
    keywords: 'GD32H7 DeskBuddy, 兆易创新, GD32, TuyaOpen, AI 硬件, 智能体, 桌面机器人, Vibe Coding',
  },
  hero: {
    ...deskBuddyCopy.en.hero,
    badge: '全新硬件 · 兆易创新 × TuyaOpen',
    tagline: '智能体 AI 桌面终端，由你创造。',
    sentence:
      '一台基于兆易创新 GD32H7、运行 TuyaOpen 的手掌大小桌面伙伴。和它说话，让它看见世界，再用 TuyaOpen IDE 重新编写它的固件。',
    primaryCta: '使用 TuyaOpen IDE 开发',
    secondaryCta: '技术规格与下载',
    imageAlt: '放在木质桌面上的 GD32H7 DeskBuddy',
  },
  specs: [
    { value: 'GD32H779 + GD32VW553', label: 'Arm Cortex-M7 @ 600 MHz · Wi-Fi + 蓝牙' },
    { value: '1.85 英寸', label: '圆形触屏 · 360 × 360' },
    { value: '2', label: '前后双摄像头' },
    { value: '8 MB', label: 'PSRAM + 32 MB 素材 Flash' },
  ],
  face: {
    ...deskBuddyCopy.en.face,
    label: '屏幕表情',
    title: '一块会呼吸的屏幕',
    body: '白天是时钟，夜晚是一双会眨的眼睛。360 × 360 圆形屏幕实时呈现每个语音状态——待命、聆听、识别、思考与回复。',
    tabAria: 'DeskBuddy 屏幕状态',
    screens: [
      { id: 'clock', label: '时钟', src: `${UI}/home_clock.png`, caption: '时间、日期、网络与电量，一眼可见。' },
      { id: 'idle', label: '待命', src: `${UI}/conversation_idle.png`, caption: '一双会眨、会回应的眼睛。' },
      { id: 'listen', label: '聆听', src: `${UI}/conversation_listen.png`, caption: '按住滚轮说话，录音随即开始。' },
      { id: 'asr', label: '识别', src: `${UI}/conversation_asr.png`, caption: '语音先被识别成文字，再交给模型。' },
      {
        id: 'think',
        label: '思考',
        src: `${UI}/conversation_think.png`,
        caption: '云端模型运算时，它会安静地想一想。',
      },
      { id: 'speak', label: '回复', src: `${UI}/conversation_speak.png`, caption: '回答通过机身扬声器播放。' },
    ],
  },
  apps: {
    ...deskBuddyCopy.en.apps,
    label: '应用',
    title: '一块小屏，无数小应用。',
    body: '这块 360 × 360 圆形屏幕能运行你在 TuyaOpen 上的任何想象——桌面上的电台、清晨的股票行情、床头的电子宠物。这里展示的只是它能力的一小部分。',
    items: [
      { id: 'radio', label: '电台' },
      { id: 'stocks', label: '股票' },
      { id: 'weather', label: '天气' },
      { id: 'clock', label: '时钟' },
      { id: 'pet', label: '虚拟宠物' },
      { id: 'timer', label: '计时器' },
      { id: 'assistant', label: '智能助理' },
      { id: 'flappy', label: '像素鸟' },
      { id: 'game2048', label: '2048' },
      { id: 'music', label: '音乐' },
    ],
  },
  features: {
    label: '能力',
    title: '小机身，硬实力。',
    items: [
      {
        id: 'voice',
        title: '自然地说话',
        body: '按住滚轮说话，松手发送。音频经过涂鸦云语音识别与大模型，回答从扬声器播放——中间不需要打开手机 App。',
        screens: [conversationListen()],
      },
      {
        id: 'cameras',
        title: '一双好奇的眼睛',
        body: '拍照页可在前后摄像头之间切换。用快门或滚轮拍下画面，再在相册里让 AI 说说它看见了什么。',
        image: '/img/deskbuddy/deskbuddy-duo.jpg',
        imageAlt: 'DeskBuddy 正面与背面，展示前后摄像头',
        wide: true,
      },
      {
        id: 'controls',
        title: '一个滚轮，一块触屏',
        body: '带纹理的旋转编码器支持按压确认，配合灵敏的圆形触屏。转动选择、按下打开、滑动切换。',
        screens: [settingsScreen()],
      },
      {
        id: 'vision',
        title: '相册里的 AI 识图',
        body: '照片保存在设备本地。可以让内置 AI 描述任意一张照片；离线时浏览和删除依然可用。',
        screens: [albumScreen()],
      },
      {
        id: 'play',
        title: '值得休息一下的小游戏',
        body: '机身内置 2048。滑动移动数字，按下滚轮回到主页。',
        screens: [gameScreen()],
      },
      {
        id: 'ota',
        title: '安静地保持最新',
        body: '通过涂鸦 App 配网，云端 OTA 升级固件，450 mAh 电池用 USB-C 充电。',
        screens: [chargingScreen()],
      },
    ],
  },
  companion: {
    label: '陪伴场景',
    title: '白天在桌面，夜晚在床头。你的全天候个人智能体。',
    body: '71.9 × 64.9 × 26 mm 的机身可以放在任何地方——键盘旁、掌心里，或床头柜上。屏幕变暗，眼睛闭上，房间安静下来。',
    points: ['450 mAh 电池，USB-C 充电', '触屏与滚轮操作，无需手机', '相册、2048 可离线使用'],
    imageAlt: '夜晚床头柜上柔和发光的 DeskBuddy',
  },
  hardware: {
    ...deskBuddyCopy.en.hardware,
    label: '内部',
    title: '手掌大小的机身，高性能的芯片。',
    body: '兆易创新 GD32H7 负责主控，8 MB PSRAM 承载动画帧，另有独立素材 Flash。Wi-Fi 与蓝牙由 GD32VW553 提供。',
    rows: [
      ['主控', 'GD32H779 · Arm Cortex-M7 @ 600 MHz'],
      ['无线', 'GD32VW553 · Wi-Fi + 蓝牙'],
      ['存储', '8 MB PSRAM · GD25Q256E 32 MB Flash'],
      ['显示', '1.85 英寸圆形 TFT · 360 × 360 · 触控'],
      ['摄像头', '前置 + 后置 · 后置 OV5640'],
      ['音频', '麦克风 + 扬声器 · ASR / TTS 链路'],
      ['传感', 'SC7A20 三轴加速度计'],
      ['电池', '450 mAh，3.7 V · USB-C 5 V 充电'],
    ],
    linkLabel: '完整数据手册',
    imageAlt: 'DeskBuddy 拆解堆叠图——圆形显示屏、GD32H779 主板、电池与白色外壳',
    diagramAlt: 'DeskBuddy 硬件堆叠架构图——GD32H779、GD32VW553、双摄、显示屏与电源管理',
    diagramTitle: '机身内部一览',
    diagramCaption: '硬件堆叠架构——GD32H7 主控、GD32VW553 无线、双摄与完整电源链路。',
    diagramZoom: '放大查看',
    closeLabel: '关闭',
  },
  dev: {
    ...deskBuddyCopy.en.dev,
    label: '开发',
    title: '你的创意, 由你来构建',
    body: 'TuyaOpen IDE 提供完整的 SDK 与示例工程，配合 Vibe Coding 即可轻松完成开发。',
    highlights: ['支持 VS Code、Cursor、Kiro 编辑器插件'],
    primaryCta: '打开 TuyaOpen IDE',
    secondaryCta: '参考代码',
    tertiaryCta: 'TuyaOpen SDK 文档',
    ideImageAlt: 'TuyaOpen IDE 界面',
  },
  resources: {
    label: '资源',
    title: '开始所需的一切',
    items: [
      {
        id: 'datasheet',
        title: '数据手册',
        body: '完整规格、按键、电源与固件布局。',
        href: '/deskbuddy/tech#datasheet',
        cta: '查看数据手册',
        icon: 'doc',
      },
      {
        id: 'guide',
        title: '使用说明书',
        body: '配网、拍照、AI 对话与 OTA，一份 PDF 全掌握。',
        href: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
        cta: '下载 PDF',
        icon: 'download',
        external: true,
      },
      {
        id: 'code',
        title: '参考代码',
        body: 'TuyaOpen 仓库中的 your_chat_bot 应用。',
        href: 'https://github.com/tuya/TuyaOpen/tree/master/apps/tuya.ai/your_chat_bot',
        cta: '在 GitHub 查看',
        icon: 'code',
        external: true,
      },
    ],
  },
  final: {
    title: '认识你的桌面伙伴。',
    body: '现已上市。购买链接即将公布——在此之前，固件已经开源，IDE 也已就绪。',
    primaryCta: '使用 TuyaOpen IDE 开发',
    secondaryCta: '阅读使用说明书',
    note: 'DeskBuddy 由兆易创新与 TuyaOpen 联合打造。',
    inBox: '包装清单：DeskBuddy 主机、USB-C 线、使用说明书。',
  },
  tech: {
    ...deskBuddyCopy.en.tech,
    meta: {
      title: 'DeskBuddy 技术页 — 数据手册、使用说明与参考代码',
      description:
        'GD32H7 DeskBuddy 数据手册：GD32H779 Cortex-M7、GD32VW553 无线、360 × 360 圆屏、双摄、固件布局、OTA 与参考代码。',
    },
    hero: {
      ...deskBuddyCopy.en.tech.hero,
      badge: '技术概览',
      title: 'DeskBuddy，内在全貌',
      body: '数据手册、按键定义、固件布局，以及在 GD32H7 + TuyaOpen 平台上开发所需的一切。',
      primaryCta: '下载使用说明书',
      secondaryCta: '参考代码',
      tertiaryCta: '使用 TuyaOpen IDE 开发',
      backLabel: '返回 DeskBuddy',
    },
    nav: [
      { id: 'datasheet', label: '数据手册' },
      { id: 'controls', label: '按键与操作' },
      { id: 'firmware', label: '固件与 OTA' },
      { id: 'downloads', label: '下载' },
      { id: 'get-started', label: '快速开始' },
      { id: 'faq', label: '常见问题' },
    ],
    datasheet: {
      label: '数据手册',
      title: '硬件规格',
      intro: '数据取自 DeskBuddy H77E 开发套件，尺寸不含滚轮与挂绳孔。',
      diagramAlt: 'DeskBuddy 硬件框图——GD32H779、GD32VW553、摄像头、显示屏与电源管理',
      groups: [
        {
          title: '计算与存储',
          rows: [
            ['主控', 'GD32H779 · Arm Cortex-M7 @ 600 MHz'],
            ['无线', 'GD32VW553 · Wi-Fi + 蓝牙'],
            ['PSRAM', '8 MB'],
            ['素材 Flash', 'GD25Q256E · 32 MB，存放 GIF 动画与 UI 素材'],
          ],
        },
        {
          title: '显示与音频',
          rows: [
            ['显示屏', '1.85 英寸圆形 TFT · 360 × 360 · QSPI · 触控'],
            ['音频', '麦克风 + 扬声器，C1422 音频通路'],
            ['语音', '涂鸦云 AI 的云端 ASR、LLM 与 TTS'],
          ],
        },
        {
          title: '摄像与传感',
          rows: [
            ['后置摄像头', 'OV5640，可在拍照页切换'],
            ['前置摄像头', '自拍与视觉应用的第二颗镜头'],
            ['运动传感', 'SC7A20 三轴加速度计'],
            ['光线传感', '环境光传感器'],
          ],
        },
        {
          title: '电源与机身',
          rows: [
            ['电池', '450 mAh 可充电，3.7 V'],
            ['充电', 'USB-C，5 V 输入'],
            ['尺寸', '71.93 × 64.93 × 26.00 mm（STEP 外壳尺寸）'],
            ['指示灯', 'RGB 状态灯、三色充电灯'],
          ],
        },
        {
          title: '软件',
          rows: [
            ['框架', 'TuyaOpen SDK'],
            ['应用', 'your_chat_bot 1.0.1'],
            ['配网', '涂鸦 App · Wi-Fi 配网'],
            ['升级', '云端 OTA，A/B 双槽'],
          ],
        },
      ],
    },
    controls: {
      label: '按键与操作',
      title: '一个滚轮，一块屏幕',
      intro: '旋转编码器是主要控件，其余操作交给触屏。',
      rows: [
        ['电源键', '长按开机或关机'],
        ['滚轮', '转动选择或调节 · 按下确认'],
        ['打开设置', '主页上滑，或长按滚轮 3 秒'],
        ['AI 对话', '联网时单击滚轮'],
        ['拍照', '双击滚轮，或左滑'],
        ['2048', '三击滚轮，或右滑'],
        ['时钟 / 动画主页', '下滑切换'],
        ['复位', '重启设备'],
      ],
      notes: [
        '设置页：右滑或长按滚轮 3 秒返回主页。',
        '对话页：单击滚轮结束对话并返回主页。',
        '离线：拍照、相册、2048、音量与亮度仍然可用。',
      ],
    },
    firmware: {
      label: '固件与 OTA',
      title: 'A/B 双槽，云端升级',
      intro: 'DeskBuddy 1.0.1 采用 A/B Flash 双槽，升级时无需擦除正在运行的系统。',
      facts: [
        ['应用', 'your_chat_bot 1.0.1 · 使用 TuyaOpen 构建'],
        ['槽位布局', '每槽 832 KiB CNVM + 3.5 MiB ECNVM'],
        ['OTA 工作区', '64 KiB 共享 scratch'],
        ['OTA 升级包', 'your_chat_bot_UG_1.0.1.bin · 2,548,300 字节，含 18,696 字节槽位补丁'],
        ['本地烧录', 'Watch_RTOS.hex（带引导程序）'],
      ],
      note: '在设备上打开「设置 → OTA」可查看当前版本与升级状态。升级由涂鸦 App 或云端任务发起。',
    },
    downloads: {
      label: '下载',
      title: '文件与代码',
      items: [
        {
          id: 'guide',
          title: '使用说明书（PDF）',
          body: '简体中文 · 16 页 · 配网、操作、AI 对话、拍照与 OTA。',
          href: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
          cta: '下载',
          external: true,
        },
        {
          id: 'code',
          title: '参考代码',
          body: 'GitHub 上的 your_chat_bot——DeskBuddy 出厂运行的示例应用。',
          href: 'https://github.com/tuya/TuyaOpen/tree/master/apps/tuya.ai/your_chat_bot',
          cta: '打开 GitHub',
          external: true,
        },
        {
          id: 'ide',
          title: 'TuyaOpen IDE',
          body: '集编译、烧录与硬件在环调试于一体的 AI Coding Agent 插件。',
          href: '/tuyaopen-ide',
          cta: '打开 TuyaOpen IDE',
        },
      ],
    },
    getStarted: {
      label: '快速开始',
      title: '从克隆到烧录',
      steps: [
        {
          title: '安装 TuyaOpen IDE',
          body: '在 VS Code 或 Cursor 中安装插件。AI Agent 会把板卡上下文、编译、烧录与调试带进同一个对话。',
          linkLabel: '安装 TuyaOpen IDE',
          linkHref: '/tuyaopen-ide#download',
        },
        {
          title: '克隆 TuyaOpen',
          body: '拉取 SDK、执行 export.sh，然后打开 apps/tuya.ai/your_chat_bot——DeskBuddy 的参考应用。',
          code: 'git clone https://github.com/tuya/TuyaOpen.git\ncd TuyaOpen && . ./export.sh',
        },
        {
          title: '编译并烧录',
          body: '选择板卡配置、编译，通过 USB-C 烧录。支持的板卡配置见仓库内应用 README。',
          code: 'cd apps/tuya.ai/your_chat_bot\ntos.py config choice\ntos.py build\ntos.py flash',
        },
        {
          title: '配网并对话',
          body: '在涂鸦 App 中添加 DeskBuddy，在「设置 → 网络」确认联网，然后单击滚轮开始 AI 对话。',
          linkLabel: '阅读使用说明书',
          linkHref: '/downloads/deskbuddy/DeskBuddy-User-Guide-zh.pdf',
        },
      ],
    },
    faq: {
      label: '常见问题',
      title: '常见疑问',
      items: [
        { q: '包装里有什么？', a: 'DeskBuddy 主机、USB-C 数据线和纸质使用说明书。' },
        {
          q: '离线可以使用 AI 对话吗？',
          a: '不能。语音对话需要 Wi-Fi。拍照、相册、2048、音量与亮度离线可用；相册中的 AI 识图需要联网。',
        },
        {
          q: '如何升级固件？',
          a: '打开「设置 → OTA」查看当前版本。涂鸦 App 或云端任务会发起下载，完成后设备自动重启。本地开发可用带引导程序的 Watch_RTOS.hex 烧录。',
        },
        {
          q: '固件源代码在哪里？',
          a: 'your_chat_bot 应用位于 TuyaOpen 仓库的 apps/tuya.ai/your_chat_bot，可用 TuyaOpen IDE 或 tos.py CLI 构建。',
        },
      ],
    },
    final: {
      title: '做一个会回望你的产品。',
      body: '数据手册已公开，固件已开源，IDE 已就绪。',
      primaryCta: '使用 TuyaOpen IDE 开发',
      secondaryCta: '返回 DeskBuddy',
    },
  },
}

deskBuddyCopy.ko = {
  ...deskBuddyCopy.en,
}
