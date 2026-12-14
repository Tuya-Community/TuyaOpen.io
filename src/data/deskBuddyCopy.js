// Copy for /deskbuddy (one-pager) and /deskbuddy/tech (technical overview).
// Hardware facts come from the DeskBuddy user guide (H77E, firmware 1.0.1).

const UI = '/img/deskbuddy/ui'
const USER_GUIDE_URL =
  'https://images.tuyacn.com/tuyaopen/tuyaopen-site-assets/hardware/GD32/说明书-H77E修订版20261211.pdf'
const SCHEMATIC_URL = 'https://images.tuyacn.com/tuyaopen/tuyaopen-site-assets/hardware/GD32/H779_TY1_SCH_20261123.pdf'

export const deskBuddyCopy = {
  en: {
    meta: {
      title: 'GD32 DeskBuddy — Agentic AI console built with GigaDevice & TuyaOpen',
      description:
        'A palm-sized AI desktop companion on GigaDevice GD32H7 and TuyaOpen. Voice AI, front and rear cameras, a 360 × 360 round touchscreen — and firmware you can vibe-code with TuyaOpen IDE.',
      keywords:
        'GD32H7 DeskBuddy, GigaDevice, TuyaOpen, AI hardware, agentic AI console, desktop companion, vibe coding firmware',
    },
    hero: {
      badge: 'New hardware · GigaDevice × TuyaOpen',
      title: 'GD32 DeskBuddy',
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
      { value: 'Round touchscreen', label: '1.85″ · 360 × 360' },
      { value: 'Dual cameras', label: 'Front + rear' },
      { value: 'External memory & storage', label: '8 MB PSRAM · 32 MB Flash · SD slot' },
      { value: 'Accelerometer', label: 'SC7A20 · 3-axis motion sensing' },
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
          screens: [`${UI}/camera_preview.png`],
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
          body: '2048 ships on the buddy. Swipe or use the direction buttons to move tiles. Hold the wheel for 1.5 seconds and release to return home.',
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
        ['MCU', 'GD32H77E · Arm Cortex-M7 @ 600 MHz'],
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
      imageAlt: 'DeskBuddy exploded view — round display, GD32H77E main board, battery and white shell',
      diagram: '/img/deskbuddy/deskbuddy-hardware-diagram.jpg',
      diagramAlt: 'DeskBuddy hardware stack architecture — GD32H77E, GD32VW553, cameras, display and power',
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
          href: USER_GUIDE_URL,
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
      secondaryHref: USER_GUIDE_URL,
      note: 'DeskBuddy is a collaboration between GigaDevice and TuyaOpen.',
      inBox: 'In the box: DeskBuddy, USB-C cable, user guide.',
    },
    tech: {
      meta: {
        title: 'DeskBuddy technical & user guide',
        description:
          'GD32H77E + GD32VW553 hardware, expansion ports, wheel and touch controls, network setup, voice AI, camera, album and OTA guide.',
      },
      hero: {
        badge: 'Technical overview',
        title: 'DeskBuddy, under the hood',
        body: 'Explore the hardware and ports, learn the everyday controls, and find the resources to develop your own firmware.',
        primaryCta: 'Download user guide',
        primaryHref: USER_GUIDE_URL,
        secondaryCta: 'Reference code',
        secondaryHref: 'https://github.com/tuya/GD32_DeskBuddy',
        tertiaryCta: 'Develop with TuyaOpen IDE',
        tertiaryHref: '/tuyaopen-ide',
        backLabel: 'Back to DeskBuddy',
        backHref: '/deskbuddy',
      },
      nav: [
        {
          id: 'datasheet',
          label: 'Hardware',
        },
        {
          id: 'controls',
          label: 'Wheel & touch',
        },
        {
          id: 'functions',
          label: 'Using DeskBuddy',
        },
        {
          id: 'firmware',
          label: 'OTA updates',
        },
        {
          id: 'downloads',
          label: 'Resources',
        },
      ],
      datasheet: {
        label: 'Datasheet',
        title: 'Hardware specifications',
        intro:
          'GD32H77E is the main controller; GD32VW553 provides Wi-Fi and Bluetooth. PSRAM and asset flash below are external components, separate from on-chip memory.',
        diagramAlt: 'DeskBuddy hardware block diagram — GD32H77E, GD32VW553, cameras, display and power management',
        groups: [
          {
            title: 'Compute & external memory',
            rows: [
              ['MCU', 'GD32H77E · Arm Cortex-M7 · 600 MHz'],
              ['Wireless', 'GD32VW553 · Wi-Fi + Bluetooth'],
              ['External PSRAM', '8 MB'],
              ['Asset flash', 'GD25Q256E · 32 MB for GIF animations and image assets'],
            ],
          },
          {
            title: 'Display, cameras & audio',
            rows: [
              ['Touchscreen', '1.85″ round touchscreen · 360 × 360 · QSPI'],
              ['Front / rear cameras', 'Two OV5640 cameras, switchable on the camera page'],
              ['Fill light', 'Off, automatic and on modes on the camera page'],
              ['Audio', 'CI3422 · microphone + speaker'],
              ['Motion', 'SC7A20 3-axis accelerometer'],
            ],
          },
          {
            title: 'Input & expansion',
            rows: [
              ['Wheel', 'Rotate to select or adjust; press to confirm'],
              ['TF card slot', 'Storage expansion interface'],
              ['Grove port', 'I²C peripheral expansion'],
              ['Expansion connector', 'Peripheral connection; see the parts diagram in the user guide'],
              ['Reset hole', 'Device reset'],
            ],
          },
          {
            title: 'Power & enclosure',
            rows: [
              ['Battery', 'Built-in rechargeable battery · 3.7 V · 450 mAh'],
              ['Side USB-C', '5 V power and charging'],
              ['Bottom USB-C', '5 V power, charging and development/debugging'],
              ['Dimensions', 'Approx. 71.93 × 64.93 × 26.00 mm'],
              ['Stand', 'Supports the device on a surface'],
            ],
          },
        ],
      },
      controls: {
        title: 'Wheel & touch controls',
        intro:
          'On power-up, a startup screen appears before the clock home screen. Most shortcuts below start from home; the five-press unbind shortcut works on any page.',
        rows: [
          ['Rotate / press wheel', 'Select or adjust an item / confirm selection'],
          ['Hold and rotate wheel', 'Open Settings'],
          ['Single press', 'Enter AI chat standby when connected'],
          ['Double press', 'Open Camera'],
          ['Triple press', 'Open 2048'],
          ['Swipe down from the top edge', 'Enter the animation home screen'],
          ['Hold wheel for about 3 s', 'Power on or off; leave AI chat first'],
          ['Five rapid presses', 'Unbind the device and erase saved Wi-Fi information'],
        ],
        notes: [
          'In Settings and most subpages, hold the wheel for 1.5 seconds, then release to go back. A hold-action icon appears when the threshold is reached.',
          'After about 30 seconds of inactivity, or a swipe down from the top edge, a random idle animation plays. Tap the screen, press or rotate the wheel to return to the clock.',
          'Wheel controls change inside a conversation; see AI voice chat below.',
        ],
      },
      firmware: {
        title: 'OTA updates',
        intro:
          'The OTA page queries version information after the device connects to the cloud. Updates can start through the Tuya app or a silent cloud upgrade task.',
        facts: [
          [
            'Platform setup',
            {
              before:
                'First upload the OTA firmware to the Tuya Developer Platform and configure an OTA upgrade task. ',
              emphasis: 'Enable automatic upgrades both on the platform and in the mobile app',
              after: '; both settings must be on for the device to find upgrade tasks.',
            },
            { label: 'Firmware upgrade tutorial', href: '/docs/quick-start/firmware-ota' },
          ],
          [
            'Check version',
            'Hold and rotate the wheel at home to open Settings, then choose OTA. When connected to the cloud, the page starts a version query after about 1 second.',
          ],
          [
            'Query status',
            'Offline, it shows the current version and an up-to-date message. If a request is not sent or times out, it shows the current version and Please Retry. A cloud error produces Check Failed.',
          ],
          [
            'Start update',
            'A main-firmware update notification can display the target version. Follow the app update prompt; the device also supports silent cloud upgrade tasks.',
          ],
          [
            'Download & restart',
            'When a task starts, the OTA page opens automatically, first showing preparation and then download progress. Keep power and connectivity available; wait for the automatic restart and check the version again.',
          ],
          [
            'Retry',
            'If the update fails and the version is unchanged, choose Try Later to return to Settings. Check the network, then start the update again in the app.',
          ],
        ],
        note: 'The offline up-to-date message does not confirm a successful cloud query. Use the top-left return control or briefly press the wheel to leave version-result screens; on a failure screen, choose Try Later.',
      },
      downloads: {
        label: 'Downloads',
        title: 'User guide & development resources',
        items: [
          {
            id: 'guide',
            title: 'User guide (PDF)',
            body: 'Chinese user guide: parts, ports, pairing, voice chat, camera, AI vision, 2048 and OTA.',
            href: USER_GUIDE_URL,
            cta: 'Download',
            external: true,
          },
          {
            id: 'schematic',
            title: 'Schematic (PDF)',
            body: 'Circuit schematic for hardware connections and peripheral interfaces.',
            href: SCHEMATIC_URL,
            cta: 'Download',
            external: true,
          },
          {
            id: 'code',
            title: 'Reference code',
            body: 'The DeskBuddy reference project, with firmware source and development documentation.',
            href: 'https://github.com/tuya/GD32_DeskBuddy',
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
      faq: {
        title: 'Troubleshooting',
        items: [
          {
            q: 'The screen stays off. What should I check?',
            a: 'Connect a 5 V USB-C power source to charge the battery, check the cable, and allow the device to start.',
          },
          {
            q: 'Pairing times out or the connection drops.',
            a: 'Move the device near your router and phone, retry in the app, and watch the screen prompts. Pairing returns after about a 3-minute timeout; add the device again to retry.',
          },
          {
            q: 'Why is voice chat or AI vision unavailable?',
            a: 'Confirm connectivity in Settings → Network. For AI vision, select a photo in the album and choose AI. Capture, photo browsing and deletion, and 2048 still work offline.',
          },
          {
            q: 'Why is the wheel effect silent?',
            a: 'Set system volume above 0 and enable the effect under Sound → Encoder Effects. Rotate the wheel on the main settings menu to listen.',
          },
          {
            q: 'Why did older photos disappear?',
            a: 'The guide describes a 10-photo recent album; further captures remove older photos. An empty album offers a shortcut back to Camera.',
          },
          {
            q: 'Why is there no date on the home screen?',
            a: 'The date and weekday appear after the device obtains a valid clock. Connect it and check the time again.',
          },
          {
            q: 'Does the album use the asset flash?',
            a: 'The guide assigns GD25Q256E to GIF animations and image assets and lists saving album photos to it as a future extension. Its capacity is not a statement of current album capacity.',
          },
          {
            q: 'How do I recover from a failed OTA update?',
            a: 'Choose Try Later, restore connectivity, keep the device powered, and retry from the app.',
          },
        ],
      },
      final: {
        title: 'Know the device. Build your idea.',
        body: 'Learn the controls with the user guide, then make DeskBuddy your own with TuyaOpen.',
        primaryCta: 'Develop with TuyaOpen IDE',
        primaryHref: '/tuyaopen-ide',
        secondaryCta: 'Back to DeskBuddy',
        secondaryHref: '/deskbuddy',
      },
      functions: {
        title: 'Using DeskBuddy',
        intro:
          'Connect first to use voice AI and image recognition. Camera capture, photo browsing and deletion, 2048, volume and brightness controls also work offline.',
        items: [
          {
            id: 'network',
            title: 'Connect to Wi-Fi',
            image: '/img/deskbuddy/ui/home_clock.png',
            alt: 'Clock home screen with the network status bar',
            steps: [
              'Open the Tuya or Tuya Smart app, sign in, and keep your phone near DeskBuddy. Follow the app to add the device and configure Wi-Fi.',
              'DeskBuddy shows pairing progress when it receives a request. After connecting to the cloud, it shows success, a version-check hint for about 1 second, then returns. Check the connection in Settings → Network.',
              'Pairing times out after about 3 minutes; binding failure or cancellation in the app shows Pairing Failed. Restart pairing in the app to retry.',
              'To re-pair, press the wheel rapidly five times on any page to unbind and erase saved Wi-Fi information. If offline on a new network, enable Bluetooth on a nearby phone, remove the device using the original bound account, then add it again.',
            ],
          },
          {
            id: 'voice',
            title: 'AI voice chat',
            image: '/img/deskbuddy/ui/conversation_listen.png',
            alt: 'Listening screen while holding to talk',
            steps: [
              'When online, single-press the wheel at home to enter standby. Hold the wheel or screen animation, wait for the recording icon, then speak and release. Power-off by long press is suppressed while recording.',
              'The device recognizes, thinks and replies, then returns to standby. While it is speaking, hold the wheel or animation to interrupt and ask another question.',
              'A single wheel press ends standby, recognition, thinking or playback; a goodbye screen appears for about 1 second before returning home. Standby and not-heard states also exit after about 30 seconds of inactivity.',
            ],
          },
          {
            id: 'camera',
            title: 'Camera & fill light',
            image: '/img/deskbuddy/ui/camera_preview.png',
            alt: 'Camera screen with shutter, lens switch and fill-light controls',
            steps: [
              'Double-press the wheel at home, or open Camera from Settings. The preview is 240 × 160; front and rear cameras have different fields of view. The button to the right of the shutter switches lenses.',
              'Open the fill-light options at the top right: Off, Auto or On. Switching lenses resets the fill light to Off. The top-left control returns to the previous page.',
              'Tap the center shutter, or select it with the wheel and press. Capture and save status appear below the preview. The thumbnail to the left of the shutter opens the album.',
            ],
          },
          {
            id: 'album',
            title: 'Album & AI vision',
            image: '/img/deskbuddy/ui/album_ai_result.png',
            alt: 'AI image description displayed over the album',
            steps: [
              'Tap the side arrows to change photos, or select an arrow with the wheel and press. Choose Delete and confirm to remove the current photo; the empty album offers a shortcut back to Camera.',
              'When connected, select a photo and tap AI, or select it with the wheel and press. Scroll longer replies; at the bottom, new text is followed automatically. Closing the overlay interrupts image recognition and speech playback and returns to the album.',
              'Album display fills the frame proportionally and crops overflow; saved JPEGs keep the original aspect ratio. The guide describes a limit of 10 recent photos, with older photos removed as new ones are taken.',
              'Use the top-left return control, or hold the wheel for 1.5 seconds and release, to return to Camera.',
            ],
          },
          {
            id: 'sound',
            title: 'Sound, brightness & wheel effects',
            image: '/img/deskbuddy/ui/settings_0.png',
            alt: 'Settings menu for volume and brightness',
            steps: [
              'Open Sound or Brightness in Settings. Rotate the wheel or drag the slider. Volume at 0 is muted; startup brightness is 100%, and 0% retains a minimum backlight. Hold the wheel for 1.5 seconds and release to go back.',
              'Open Encoder Effects on the volume page. With the wheel, press once to finish volume adjustment, then rotate to the entry and press to open it.',
              'Effects start off by default. Cycle between ratchet wrench, revolver cylinder and rolling bead sounds; the setting is saved. Enable the effect and rotate the wheel on the main settings menu to listen. Effects follow system volume.',
            ],
          },
          {
            id: 'game',
            title: '2048',
            image: '/img/deskbuddy/ui/game_2048.png',
            alt: '2048 game board',
            steps: [
              'Triple-press the wheel at home. Swipe on the board, tap the bottom direction buttons, or select a direction with the wheel and briefly press to move. Merged tile values contribute to the score.',
              'Reaching 2048 shows 2048! and the score; play can continue. GAME OVER appears when no moves remain.',
              'The top-left return control preserves the board and score for the next visit; the top-right restart control resets them. Both support wheel selection and a short press. You can also hold the wheel for 1.5 seconds and release to leave.',
            ],
          },
        ],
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
    title: 'GD32 DeskBuddy — 兆易创新 × TuyaOpen 联合打造的智能体 AI 桌面终端',
    description:
      '基于 GD32H7 与 TuyaOpen 的手掌大小 AI 桌面伙伴。语音对话、前后双摄、360 × 360 圆形触屏，还可以用 TuyaOpen IDE 以 Vibe Coding 方式开发固件。',
    keywords: 'GD32H7 DeskBuddy, 兆易创新, GD32, TuyaOpen, AI 硬件, 智能体, 桌面机器人, Vibe Coding',
  },
  hero: {
    ...deskBuddyCopy.en.hero,
    badge: '全新硬件 · 兆易创新 × TuyaOpen',
    tagline: '智能体 AI 桌面终端，由你创造。',
    sentence:
      '这是一台运行 TuyaOpen 的掌上桌面伙伴，采用兆易创新 GD32H77E 与 GD32VW553 组成的双芯片架构。你可以和它对话，让它看见世界，也可以用 TuyaOpen IDE 改写它的固件。',
    primaryCta: '使用 TuyaOpen IDE 开发',
    secondaryCta: '技术规格与下载',
    imageAlt: '放在木质桌面上的 GD32H7 DeskBuddy',
  },
  specs: [
    { value: '圆形触控屏', label: '1.85 英寸 · 360 × 360' },
    { value: '双摄像头', label: '前置 + 后置' },
    { value: '外扩存储', label: '8 MB PSRAM · 32 MB Flash · SD 卡' },
    { value: '加速度计', label: 'SC7A20 · 三轴加速度' },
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
        screens: [`${UI}/camera_preview.png`],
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
        body: '机身内置 2048。滑动棋盘或使用方向键移动数字，按住滚轮满 1.5 秒后松手可返回主页。',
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
    ...deskBuddyCopy.en.companion,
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
      ['主控', 'GD32H77E · Arm Cortex-M7 @ 600 MHz'],
      ['无线', 'GD32VW553 · Wi-Fi + 蓝牙'],
      ['外扩存储', '8 MB PSRAM · GD25Q256E 32 MB Flash'],
      ['显示', '1.85 英寸圆形 TFT · 360 × 360 · 触控'],
      ['摄像头', '前置 + 后置 · 后置 OV5640'],
      ['音频', '麦克风 + 扬声器 · ASR / TTS 链路'],
      ['传感', 'SC7A20 三轴加速度计'],
      ['电池', '450 mAh，3.7 V · USB-C 5 V 充电'],
    ],
    linkLabel: '完整数据手册',
    imageAlt: 'DeskBuddy 拆解堆叠图——圆形显示屏、GD32H77E 主板、电池与白色外壳',
    diagramAlt: 'DeskBuddy 硬件堆叠架构图——GD32H77E、GD32VW553、双摄、显示屏与电源管理',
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
        href: USER_GUIDE_URL,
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
    meta: {
      title: 'DeskBuddy 技术与使用指南',
      description:
        'GD32H77E + GD32VW553 双芯片，硬件规格、扩展接口、滚轮与触摸操作、配网、AI 对话、拍照识图和 OTA 使用指南。',
    },
    hero: {
      badge: '技术概览',
      title: 'DeskBuddy，内在全貌',
      body: '从硬件与接口到日常操作，了解 DeskBuddy 的功能、使用方法与开发入口。',
      primaryCta: '下载使用说明书',
      primaryHref: USER_GUIDE_URL,
      secondaryCta: '参考代码',
      secondaryHref: 'https://github.com/tuya/GD32_DeskBuddy',
      tertiaryCta: '使用 TuyaOpen IDE 开发',
      tertiaryHref: '/tuyaopen-ide',
      backLabel: '返回 DeskBuddy',
      backHref: '/deskbuddy',
    },
    nav: [
      {
        id: 'datasheet',
        label: '硬件规格',
      },
      {
        id: 'controls',
        label: '滚轮与触摸',
      },
      {
        id: 'functions',
        label: '功能使用',
      },
      {
        id: 'firmware',
        label: 'OTA 升级',
      },
      {
        id: 'downloads',
        label: '开发资料',
      },
    ],
    datasheet: {
      label: '数据手册',
      title: '硬件规格',
      intro:
        'GD32H77E 负责主控，GD32VW553 提供 Wi-Fi 与蓝牙连接。下表中的 PSRAM 和素材 Flash 均为外置器件，不含芯片内置容量。',
      diagramAlt: 'DeskBuddy 硬件框图——GD32H77E、GD32VW553、摄像头、显示屏与电源管理',
      groups: [
        {
          title: '芯片与外扩存储',
          rows: [
            ['主控', 'GD32H77E · Arm Cortex-M7 · 600 MHz'],
            ['无线', 'GD32VW553 · Wi-Fi + 蓝牙'],
            ['外置 PSRAM', '8 MB'],
            ['素材 Flash', 'GD25Q256E · 32 MB，用于 GIF 动画与图片素材'],
          ],
        },
        {
          title: '显示、摄像与音频',
          rows: [
            ['触摸屏', '1.85 英寸圆形触摸屏 · 360 × 360 · QSPI'],
            ['前后摄像头', '两颗 OV5640，可在拍照页切换'],
            ['补光灯', '拍照页支持关闭、自动和开启三种模式'],
            ['音频', 'CI3422 · 麦克风 + 扬声器'],
            ['运动传感', 'SC7A20 三轴加速度计'],
          ],
        },
        {
          title: '输入与扩展接口',
          rows: [
            ['滚轮', '旋转选择或调节，按压确认'],
            ['TF 卡槽', '存储扩展接口'],
            ['Grove 接口', 'I²C 外设扩展'],
            ['扩展口', '用于外设连接，位置见使用说明书部件图'],
            ['复位孔', '设备复位'],
          ],
        },
        {
          title: '电源与机身',
          rows: [
            ['电池', '内置可充电电池 · 3.7 V · 450 mAh'],
            ['侧面 Type-C', '5 V 供电与充电'],
            ['底部 Type-C', '5 V 供电、充电与开发调试'],
            ['机身尺寸', '约 71.93 × 64.93 × 26.00 mm'],
            ['支架', '用于支撑机身'],
          ],
        },
      ],
    },
    controls: {
      title: '滚轮与触摸操作',
      intro: '开机后显示启动画面，随后进入时钟主页。以下快捷操作主要从主页发起，五连击解绑适用于任意页面。',
      rows: [
        ['转动 / 按下滚轮', '选择或调节项目 / 确认选中项'],
        ['按住滚轮并转动', '打开设置'],
        ['单击滚轮', '联网时进入 AI 对话待命'],
        ['双击滚轮', '打开拍照'],
        ['三击滚轮', '打开 2048'],
        ['从屏幕上缘下滑', '进入动画主页'],
        ['长按滚轮约 3 秒', '开机或关机；对话时请先返回主页'],
        ['连续快速按下滚轮五次', '解除绑定，并清除设备保存的 Wi-Fi 信息'],
      ],
      notes: [
        '设置及多数设置子页可按住滚轮满 1.5 秒后松手返回，达到时长后会显示操作图标。',
        '主页约 30 秒无操作，或从屏幕上缘下滑，会随机播放待机动画；点按屏幕、按下或转动滚轮可回到时钟。',
        '对话中的单击、长按与主页含义不同，详见下方「AI 语音对话」。',
      ],
    },
    firmware: {
      title: 'OTA 升级',
      intro: '进入 OTA 页面后，设备在连上云端时查询版本信息。升级可通过涂鸦 App 提示操作，也支持云端静默升级任务。',
      facts: [
        [
          '平台准备',
          {
            before: '先在涂鸦开发者平台上传 OTA 固件并配置 OTA 升级任务。配置时，',
            emphasis: '平台和手机 App 中的「自动升级」都必须开启',
            after: '，设备才能查询到升级任务。',
          },
          { label: '查看固件升级教程', href: '/docs/quick-start/firmware-ota' },
        ],
        ['查看版本', '主页按住滚轮并转动打开设置，再选择「OTA」。进入该页且已连上云端时，约 1 秒后发起版本查询。'],
        [
          '查询状态',
          '离线时显示当前版本和「已是最新版本」。请求未发出或等待超时时，显示当前版本和「请再试」；云端明确返回错误时显示「检测失败」。',
        ],
        [
          '发起升级',
          '收到主固件的新版本通知时，页面可显示目标版本。按涂鸦 App 的更新提示操作，设备也支持云端静默升级任务。',
        ],
        [
          '下载与重启',
          '任务开始后自动进入 OTA 页，先显示「正在准备升级」，再显示下载进度。保持联网和供电，等待自动重启，再回到 OTA 页核对版本。',
        ],
        ['失败重试', '出现「升级失败」和「版本并未变更」时，点「稍后再试」返回设置，检查网络后从 App 重新发起。'],
      ],
      note: '离线显示「已是最新版本」不代表已完成云端查询。版本结果页可点左上角返回或短按滚轮回到设置；失败页选择「稍后再试」返回。',
    },
    downloads: {
      label: '下载',
      title: '说明书与开发资料',
      items: [
        {
          id: 'guide',
          title: '使用说明书（PDF）',
          body: '中文使用说明：部件与接口、配网、语音对话、拍照识图、2048 与 OTA。',
          href: USER_GUIDE_URL,
          cta: '下载',
          external: true,
        },
        {
          id: 'schematic',
          title: '硬件原理图（PDF）',
          body: '用于查阅硬件连接、电路设计与外设接口。',
          href: SCHEMATIC_URL,
          cta: '下载',
          external: true,
        },
        {
          id: 'code',
          title: '参考代码',
          body: 'DeskBuddy 参考工程，用于查看固件源码与开发说明。',
          href: 'https://github.com/tuya/GD32_DeskBuddy',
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
    faq: {
      title: '常见问题',
      items: [
        {
          q: '屏幕无显示怎么办？',
          a: '接入 5 V Type-C 电源充电，确认充电线连接牢固，再等待设备启动。',
        },
        {
          q: '配网超时或频繁断网怎么办？',
          a: '让设备靠近路由器与手机，在 App 中重新发起配网，并观察屏幕提示。配网约 3 分钟超时后会自动返回，可重新添加。',
        },
        {
          q: '为什么对话或 AI 识图不可用？',
          a: '先在「设置 → 网络」确认已联网。AI 识图还需在相册中选中一张照片，再点 AI。离线仍可拍照、浏览、删除照片和使用 2048。',
        },
        {
          q: '滚轮音效为什么没有声音？',
          a: '检查系统音量是否大于 0，并在「声音 → 编码器音效」中开启音效。回到设置主页后转动滚轮试听。',
        },
        {
          q: '相册照片为什么变少了？',
          a: '说明书所述相册最多保留最近 10 张照片，继续拍摄会清理较早照片。相册为空时可点「去拍一张」返回拍照。',
        },
        {
          q: '主页为什么没有显示日期？',
          a: '设备取得有效时钟后才显示日期与星期，联网后再核对时间。',
        },
        {
          q: '相册照片保存在素材 Flash 中吗？',
          a: '说明书将 GD25Q256E 定义为 GIF 动画与图片素材存储，并把相册照片写入该 Flash 列为后续扩展；不能把素材 Flash 容量当作当前相册容量。',
        },
        {
          q: 'OTA 升级失败后怎么办？',
          a: '点「稍后再试」返回设置，确认设备重新联网并保持供电，再按 App 提示重试。',
        },
      ],
    },
    final: {
      ...deskBuddyCopy.en.tech.final,
      title: '从了解设备，到实现想法。',
      body: '用说明书熟悉操作，用 TuyaOpen 开发自己的桌面伙伴。',
      primaryCta: '使用 TuyaOpen IDE 开发',
      secondaryCta: '返回 DeskBuddy',
    },
    functions: {
      title: '功能使用',
      intro: '先完成配网，再体验语音对话和相册 AI 识图。拍照、照片浏览与删除、2048、音量和亮度调节可离线使用。',
      items: [
        {
          id: 'network',
          title: '连接网络',
          image: '/img/deskbuddy/ui/home_clock.png',
          alt: 'DeskBuddy 时钟主页与网络状态栏',
          steps: [
            '在手机上打开「涂鸦」或 Tuya Smart 并登录，保持手机靠近设备，按 App 提示添加设备、设置 Wi-Fi。',
            '设备收到请求后显示配网进度。连上云端后显示成功，再显示约 1 秒的版本检测提示并返回，可在「设置 → 网络」确认连接状态。',
            '约 3 分钟未完成会提示超时；绑定失败或在 App 中取消会显示「配网失败」。之后可在 App 中重新发起配网。',
            '重新配网前，可在任意页面连续快速按下滚轮五次，解除绑定并清除 Wi-Fi 信息。若换网后离线，可用原绑定账号在手机端开启蓝牙、靠近设备，在 App 移除设备后重新添加。',
          ],
        },
        {
          id: 'voice',
          title: 'AI 语音对话',
          image: '/img/deskbuddy/ui/conversation_listen.png',
          alt: '按住说话时的聆听画面',
          steps: [
            '联网后，在主页单击滚轮进入待命。按住滚轮或屏幕动画，看到录音图标后开始说话，说完再松手；录音期间会屏蔽长按关机。',
            '设备依次进入识别、思考与回复，播报后回到待命。播报时再次按住滚轮或动画，可打断回复并继续提问。',
            '待命、识别、思考或回复时，单击滚轮可结束对话；设备显示「先走啦」约 1 秒后回主页。待命或「没听清」状态约 30 秒无操作也会自动退出。',
          ],
        },
        {
          id: 'camera',
          title: '拍照与补光',
          image: '/img/deskbuddy/ui/camera_preview.png',
          alt: '拍照界面中的快门、镜头切换与补光按钮',
          steps: [
            '主页双击滚轮进入拍照，也可从设置菜单打开。取景框为 240 × 160，前后镜头的取景范围有所不同；快门右侧的按钮用于切换镜头。',
            '右上角可设置补光为「自动」「开启」或「关闭」，切换镜头后会恢复为关闭。左上角为返回按钮。',
            '点中间快门，或用滚轮选中后按下。预览下缘显示拍照与保存结果，快门左侧缩略图可打开相册。',
          ],
        },
        {
          id: 'album',
          title: '相册与 AI 识图',
          image: '/img/deskbuddy/ui/album_ai_result.png',
          alt: '相册中显示的 AI 识图文字结果',
          steps: [
            '点两侧箭头换图，也可用滚轮选中箭头后按下。点「删除」并确认可删除当前照片，空相册可点「去拍一张」。',
            '联网后，选中照片并点「AI」，或用滚轮选中后按下。长回复可滑动阅读，停在底部时会跟随新文字；点「关闭」会中断识图和语音播报并回到相册。',
            '浏览时照片等比铺满相框并裁切溢出部分，保存的 JPEG 保留原始画幅。说明书所述相册保留最近 10 张，继续拍摄会清理较早照片。',
            '点左上角返回，或按住滚轮满 1.5 秒后松手，可从相册回到拍照。',
          ],
        },
        {
          id: 'sound',
          title: '声音、亮度与滚轮音效',
          image: '/img/deskbuddy/ui/settings_0.png',
          alt: '通过设置菜单调节声音与亮度',
          steps: [
            '在设置中打开「声音」或「亮度」，转动滚轮或拖动滑块调节。音量为 0 时静音，开机亮度为 100%，调到 0% 仍保留最低背光。按住滚轮满 1.5 秒后松手可返回。',
            '在音量页打开「编码器音效」。使用滚轮时，先按一下结束音量调节，再转动选中入口并按下。',
            '音效首次使用默认关闭，可循环选择棘轮扳手、手枪转轮和转珠，设置会保存。开启后回到设置主页转动滚轮试听，音效跟随系统音量。',
          ],
        },
        {
          id: 'game',
          title: '2048 小游戏',
          image: '/img/deskbuddy/ui/game_2048.png',
          alt: '2048 游戏棋盘',
          steps: [
            '主页三击滚轮打开 2048。在棋盘内四向滑动，或点底部方向键移动；也可转动滚轮选中方向键，再短按执行。合并同值方块可得分。',
            '合成 2048 后显示「2048!」与分数，可以继续游戏；无可用移动时显示「GAME OVER」。',
            '左上角返回会保留棋盘和分数，再次进入可继续；右上角重开会重置本局。两个按钮均支持滚轮选中后短按，也可按住滚轮满 1.5 秒后松手返回。',
          ],
        },
      ],
    },
  },
}

deskBuddyCopy.ko = {
  ...deskBuddyCopy.en,
}
