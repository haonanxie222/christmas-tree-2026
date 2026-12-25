(() => {
  'use strict';

  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d', { alpha: false });

  // DOM References
  const siteHint = document.getElementById('siteHint');
  const studioToggleBtn = document.getElementById('studioToggleBtn');
  const studioDrawer = document.getElementById('studioDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const zenToggleBtn = document.getElementById('zenToggleBtn');
  const zenRestoreBtn = document.getElementById('zenRestoreBtn');
  const musicBtn = document.getElementById('musicBtn');
  const musicLabel = document.getElementById('musicLabel');
  const nextSongBtn = document.getElementById('nextSongBtn');
  const photoDockBtn = document.getElementById('photoDockBtn');
  const photoCountEl = document.getElementById('photoCount');
  const photoFileInput = document.getElementById('photoFileInput');
  const dropOverlay = document.getElementById('dropOverlay');
  const wishBtn = document.getElementById('wishBtn');
  const wishCountEl = document.getElementById('wishCount');
  const fireworkBtn = document.getElementById('fireworkBtn');
  const snapshotBtn = document.getElementById('snapshotBtn');
  const wishModal = document.getElementById('wishModal');
  const closeWishBtn = document.getElementById('closeWishBtn');
  const wishForm = document.getElementById('wishForm');
  const wishInput = document.getElementById('wishInput');
  const inspireWishBtn = document.getElementById('inspireWishBtn');
  const wishTooltip = document.getElementById('wishTooltip');
  const wishTooltipDot = document.getElementById('wishTooltipDot');
  const wishTooltipText = document.getElementById('wishTooltipText');
  const wishTooltipMeta = document.getElementById('wishTooltipMeta');
  const toastEl = document.getElementById('toast');

  // Photo Lightbox Modal DOM
  const photoModal = document.getElementById('photoModal');
  const photoCounter = document.getElementById('photoCounter');
  const photoShowcaseImg = document.getElementById('photoShowcaseImg');
  const photoTitleInput = document.getElementById('photoTitleInput');
  const photoPrevBtn = document.getElementById('photoPrevBtn');
  const photoNextBtn = document.getElementById('photoNextBtn');
  const photoAddMoreBtn = document.getElementById('photoAddMoreBtn');
  const photoDeleteBtn = document.getElementById('photoDeleteBtn');
  const closePhotoBtn = document.getElementById('closePhotoBtn');

  // Studio Drawer Controls
  const fireworkSalvoBtn = document.getElementById('fireworkSalvoBtn');
  const trainWhistleBtn = document.getElementById('trainWhistleBtn');
  const meteorShowerBtn = document.getElementById('meteorShowerBtn');
  const auroraWaveBtn = document.getElementById('auroraWaveBtn');
  const openGiftsBtn = document.getElementById('openGiftsBtn');
  const windGustBtn = document.getElementById('windGustBtn');
  const drawerAddPhotoBtn = document.getElementById('drawerAddPhotoBtn');
  const drawerBrowsePhotoBtn = document.getElementById('drawerBrowsePhotoBtn');
  const windSlider = document.getElementById('windSlider');
  const windVal = document.getElementById('windVal');
  const trainThrottleSlider = document.getElementById('trainThrottleSlider');
  const trainThrottleVal = document.getElementById('trainThrottleVal');
  const spinSlider = document.getElementById('spinSlider');
  const spinVal = document.getElementById('spinVal');
  const bloomSlider = document.getElementById('bloomSlider');
  const bloomVal = document.getElementById('bloomVal');
  const snowSlider = document.getElementById('snowSlider');
  const snowVal = document.getElementById('snowVal');
  const zoomSlider = document.getElementById('zoomSlider');
  const zoomVal = document.getElementById('zoomVal');
  const togglePhotos = document.getElementById('togglePhotos');
  const toggleTrain = document.getElementById('toggleTrain');
  const toggleRays = document.getElementById('toggleRays');
  const toggleVillage = document.getElementById('toggleVillage');
  const toggleFireflies = document.getElementById('toggleFireflies');
  const toggleMirror = document.getElementById('toggleMirror');
  const resetSceneBtn = document.getElementById('resetSceneBtn');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =============================
  // 1. Themes & Palettes
  // =============================
  const THEMES = {
    gold: {
      name: '暖金冬夜',
      skyTop: '#030610',
      skyMid: '#091326',
      skyBot: '#13213a',
      aurora: ['#1db896', '#f5c774', '#467ad6'],
      foliageCore: '#04120d',
      foliageShades: ['#061c14', '#0c2e22', '#144634', '#215f47', '#b2cde0'],
      ribbonA: '#ffdf96',
      ribbonB: '#ff9d47',
      ornaments: ['#e63946', '#f6cf7f', '#ff9f43', '#fff4dc', '#48bfe3', '#c77dff'],
      starCore: '#fff9e8',
      starGlow: '#ffd16b',
      crystalTint: '#ffe8b8',
      heartTint: '#ff6f8c',
      fireworks: ['#ffd97d', '#ff6b6b', '#fff1d0', '#70d6ff', '#ff9770'],
      lakeTint: 'rgba(10, 19, 36, 0.8)',
      mountainFar: '#0d1a33',
      mountainMid: '#091428',
      mountainNear: '#060d1b',
      snowRidge: 'rgba(186, 218, 255, 0.24)',
      forestTint: '#06111c',
      windowGlow: '#ffcf75'
    },
    aurora: {
      name: '冰川极光',
      skyTop: '#020711',
      skyMid: '#061a2c',
      skyBot: '#0d2940',
      aurora: ['#38efb5', '#5de0ff', '#9c82ff'],
      foliageCore: '#051c26',
      foliageShades: ['#0a3242', '#124f64', '#1d768c', '#329fb2', '#daf8ff'],
      ribbonA: '#7be9f7',
      ribbonB: '#4bf0b8',
      ornaments: ['#7be9f7', '#4bf0b8', '#e0f7ff', '#a78bfa', '#60a5fa', '#f472b6'],
      starCore: '#f2ffff',
      starGlow: '#7be9f7',
      crystalTint: '#a6f4ff',
      heartTint: '#7be9f7',
      fireworks: ['#7be9f7', '#4bf0b8', '#c4b5fd', '#ffffff', '#60a5fa'],
      lakeTint: 'rgba(7, 22, 38, 0.82)',
      mountainFar: '#0b253d',
      mountainMid: '#071b2e',
      mountainNear: '#04111f',
      snowRidge: 'rgba(165, 243, 252, 0.28)',
      forestTint: '#04121f',
      windowGlow: '#9ef4ff'
    },
    rose: {
      name: '玫瑰香槟',
      skyTop: '#0d0511',
      skyMid: '#1f0d24',
      skyBot: '#30152d',
      aurora: ['#f497b0', '#ffc794', '#ba7df5'],
      foliageCore: '#1f0d1f',
      foliageShades: ['#321630', '#4f2448', '#753963', '#9d567e', '#ffe6ee'],
      ribbonA: '#ffd1dc',
      ribbonB: '#ffba82',
      ornaments: ['#ff8fa3', '#ffe5d9', '#f7c59f', '#e0aaff', '#ffccd5', '#ffd166'],
      starCore: '#fff5f7',
      starGlow: '#ffb0c4',
      crystalTint: '#ffd8e4',
      heartTint: '#ff7fa3',
      fireworks: ['#ff9eb5', '#ffd6a5', '#e0aaff', '#fff0f3', '#ff758f'],
      lakeTint: 'rgba(26, 12, 28, 0.8)',
      mountainFar: '#2b1333',
      mountainMid: '#1f0d26',
      mountainNear: '#130717',
      snowRidge: 'rgba(255, 214, 229, 0.24)',
      forestTint: '#120716',
      windowGlow: '#ffd8b0'
    },
    crimson: {
      name: '圣诞经典',
      skyTop: '#040b08',
      skyMid: '#0a1e15',
      skyBot: '#152d21',
      aurora: ['#2ebd74', '#ffd166', '#e63946'],
      foliageCore: '#061c10',
      foliageShades: ['#0c3a20', '#165a33', '#217d47', '#32a15e', '#e3f4ea'],
      ribbonA: '#ffd166',
      ribbonB: '#ff595e',
      ornaments: ['#e63946', '#ffd166', '#ffffff', '#ef476f', '#ff9f1c', '#52b788'],
      starCore: '#fffbe6',
      starGlow: '#ffd166',
      crystalTint: '#fff0c4',
      heartTint: '#ff4d6d',
      fireworks: ['#ffd166', '#e63946', '#ffffff', '#52b788', '#ff9f1c'],
      lakeTint: 'rgba(10, 24, 18, 0.82)',
      mountainFar: '#102b1f',
      mountainMid: '#0a1d14',
      mountainNear: '#06120c',
      snowRidge: 'rgba(220, 246, 232, 0.22)',
      forestTint: '#05110b',
      windowGlow: '#ffd670'
    },
    cyber: {
      name: '赛博极夜',
      skyTop: '#050312',
      skyMid: '#100829',
      skyBot: '#1c0f42',
      aurora: ['#38f2ff', '#f45bff', '#6366f1'],
      foliageCore: '#0a0d2e',
      foliageShades: ['#131b4d', '#1c3678', '#255da3', '#3588c9', '#d6f8ff'],
      ribbonA: '#38f2ff',
      ribbonB: '#f45bff',
      ornaments: ['#38f2ff', '#f45bff', '#a855f7', '#4ade80', '#fde047', '#ffffff'],
      starCore: '#f0ffff',
      starGlow: '#38f2ff',
      crystalTint: '#7cf6ff',
      heartTint: '#f45bff',
      fireworks: ['#38f2ff', '#f45bff', '#fde047', '#4ade80', '#ffffff'],
      lakeTint: 'rgba(13, 9, 34, 0.84)',
      mountainFar: '#1a1045',
      mountainMid: '#120a30',
      mountainNear: '#08041a',
      snowRidge: 'rgba(124, 246, 255, 0.28)',
      forestTint: '#070418',
      windowGlow: '#5ff4ff'
    }
  };

  const WISH_PRESETS = [
    '愿新岁平安喜乐，万事胜意',
    '愿凛冬散尽，星河长明',
    '愿爱与温暖常伴左右',
    '愿来年所求皆如愿，所行皆坦途',
    '祝我们勇敢、自由、永远闪闪发光',
    '愿每一场雪都落向温柔的明天',
    '愿代码零 Bug，灵感如星光涌现'
  ];

  const GIFT_SURPRISES = [
    '圣诞礼盒开启：收获一整年的好运与星光！',
    '圣诞礼盒开启：愿你心之所向，皆如所愿！',
    '圣诞礼盒开启：叮咚！一份来自北极星的温暖祝福！',
    '圣诞礼盒开启：2026 平安喜乐，惊喜连连！'
  ];

  // =============================
  // 2. Load Realistic Winter Valley & Memory Photo Assets
  // =============================
  function loadImg(src) {
    const im = new Image();
    im.src = src;
    return im;
  }

  const bgValleyImg = loadImg('assets/bg-winter-valley.jpg');

  const DEFAULT_PHOTOS = [
    { src: 'assets/photo-fireplace.jpg', title: '壁炉暖光与肉桂热可可', u: 0.34, angle: -0.55 },
    { src: 'assets/photo-cabin.jpg', title: '极光下的北欧雪原木屋', u: 0.56, angle: 0.82 },
    { src: 'assets/photo-gingerbread.jpg', title: '圣诞夜的手作姜饼屋', u: 0.27, angle: 2.35 },
    { src: 'assets/photo-lane.jpg', title: '飘雪的欧洲老城灯街', u: 0.48, angle: -2.18 }
  ];

  // =============================
  // 3. Web Audio Procedural Music Box + SFX
  // =============================
  class HolidayMusicBox {
    constructor(onNoteCallback) {
      this.ctx = null;
      this.master = null;
      this.delay = null;
      this.playing = false;
      this.songIndex = 0;
      this.stepIndex = 0;
      this.timer = null;
      this.onNote = onNoteCallback;

      this.freq = {
        F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
        C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
        C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
        C6: 1046.50, D6: 1174.66, E6: 1318.51
      };

      this.songs = [
        {
          name: '铃儿响叮当',
          tempo: 138,
          notes: [
            ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
            ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
            ['E5', 'C4', 1], ['G5', null, 1], ['C5', 'G4', 1.5], ['D5', null, 0.5],
            ['E5', 'C4', 3.5], [null, 'G4', 0.5],
            ['F5', 'F4', 1], ['F5', null, 1], ['F5', 'A4', 1.5], ['F5', null, 0.5],
            ['F5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 1], ['E5', null, 0.5], ['E5', null, 0.5],
            ['E5', 'D4', 1], ['D5', null, 1], ['D5', 'G4', 1], ['E5', null, 1],
            ['D5', 'G4', 2], ['G5', 'B4', 2],
            ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
            ['E5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 2],
            ['E5', 'C4', 1], ['G5', null, 1], ['C5', 'G4', 1.5], ['D5', null, 0.5],
            ['E5', 'C4', 3.5], [null, 'G4', 0.5],
            ['F5', 'F4', 1], ['F5', null, 1], ['F5', 'A4', 1.5], ['F5', null, 0.5],
            ['F5', 'C4', 1], ['E5', null, 1], ['E5', 'G4', 1], ['E5', null, 0.5], ['E5', null, 0.5],
            ['G5', 'G4', 1], ['G5', null, 1], ['F5', 'B4', 1], ['D5', null, 1],
            ['C5', 'C4', 4]
          ]
        },
        {
          name: '祝你圣诞快乐',
          tempo: 134,
          notes: [
            ['G4', null, 1],
            ['C5', 'C4', 1], ['C5', null, 0.5], ['D5', null, 0.5], ['C5', 'G4', 0.5], ['B4', null, 0.5],
            ['A4', 'F4', 1], ['A4', null, 1], ['A4', 'C4', 1],
            ['D5', 'G4', 1], ['D5', null, 0.5], ['E5', null, 0.5], ['D5', 'B4', 0.5], ['C5', null, 0.5],
            ['B4', 'G4', 1], ['G4', null, 1], ['G4', 'B3', 1],
            ['E5', 'C4', 1], ['E5', null, 0.5], ['F5', null, 0.5], ['E5', 'G4', 0.5], ['D5', null, 0.5],
            ['C5', 'A4', 1], ['A4', null, 1], ['G4', null, 0.5], ['G4', null, 0.5],
            ['A4', 'F4', 1], ['D5', 'G4', 1], ['B4', 'B3', 1],
            ['C5', 'C4', 2], ['G4', null, 1],
            ['C5', 'C4', 1], ['C5', 'G4', 1], ['C5', 'E4', 1],
            ['B4', 'G4', 2], ['B4', null, 1],
            ['C5', 'A4', 1], ['B4', 'G4', 1], ['A4', 'F4', 1],
            ['G4', 'G3', 2], ['D5', 'B4', 1],
            ['E5', 'C4', 1], ['D5', 'G4', 1], ['C5', 'E4', 1],
            ['G5', 'G4', 1], ['G4', null, 1], ['G4', null, 0.5], ['G4', null, 0.5],
            ['A4', 'F4', 1], ['D5', 'G4', 1], ['B4', 'G3', 1],
            ['C5', 'C4', 3]
          ]
        },
        {
          name: '平安夜',
          tempo: 92,
          notes: [
            ['G4', 'C4', 1.5], ['A4', null, 0.5], ['G4', 'E4', 1],
            ['E4', 'C4', 3],
            ['G4', 'C4', 1.5], ['A4', null, 0.5], ['G4', 'E4', 1],
            ['E4', 'C4', 3],
            ['D5', 'G4', 2], ['D5', null, 1],
            ['B4', 'G4', 3],
            ['C5', 'C4', 2], ['C5', null, 1],
            ['G4', 'E4', 3],
            ['A4', 'F4', 2], ['A4', null, 1],
            ['C5', 'F4', 1.5], ['B4', null, 0.5], ['A4', 'C4', 1],
            ['G4', 'C4', 1.5], ['A4', null, 0.5], ['G4', 'E4', 1],
            ['E4', 'C4', 3],
            ['D5', 'G4', 2], ['D5', null, 1],
            ['F5', 'G4', 1.5], ['D5', null, 0.5], ['B4', 'G3', 1],
            ['C5', 'C4', 3],
            ['E5', 'G4', 3],
            ['C5', 'C4', 1.5], ['G4', null, 0.5], ['E4', 'G3', 1],
            ['G4', 'G3', 1.5], ['F4', null, 0.5], ['D4', 'B3', 1],
            ['C4', 'C4', 4]
          ]
        },
        {
          name: '哦，圣诞树',
          tempo: 108,
          notes: [
            ['C4', null, 1],
            ['F4', 'F3', 0.75], ['F4', null, 0.25], ['F4', 'C4', 1], ['G4', null, 1],
            ['A4', 'F3', 0.75], ['A4', null, 0.25], ['A4', 'C4', 1.5], ['A4', null, 0.5],
            ['G4', 'C4', 0.5], ['A4', null, 0.5], ['B4', 'G3', 1], ['E4', 'C4', 1],
            ['G4', 'C4', 1], ['F4', 'F3', 1], ['C4', null, 1],
            ['F4', 'F3', 0.75], ['F4', null, 0.25], ['F4', 'C4', 1], ['G4', null, 1],
            ['A4', 'F3', 0.75], ['A4', null, 0.25], ['A4', 'C4', 1.5], ['A4', null, 0.5],
            ['G4', 'C4', 0.5], ['A4', null, 0.5], ['B4', 'G3', 1], ['E4', 'C4', 1],
            ['G4', 'C4', 1], ['F4', 'F3', 2],
            ['C5', 'C4', 0.5], ['C5', null, 0.5], ['A4', 'F3', 1], ['D5', 'B3', 1.5], ['C5', null, 0.5],
            ['C5', 'C4', 1], ['B4', 'G3', 1], ['B4', null, 1],
            ['B4', 'G3', 0.5], ['B4', null, 0.5], ['G4', 'C4', 1], ['C5', 'C4', 1.5], ['B4', null, 0.5],
            ['B4', 'G3', 1], ['A4', 'F3', 2]
          ]
        }
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.28;

        this.delay = this.ctx.createDelay(0.5);
        this.delay.delayTime.value = 0.26;
        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.34;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 2650;

        this.delay.connect(filter);
        filter.connect(feedback);
        feedback.connect(this.delay);
        filter.connect(this.master);
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }

    playBell(freq, duration = 1.4, volume = 0.26, isBass = false) {
      if (!this.ensureContext() || !freq) return;
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = isBass ? 'triangle' : 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * (isBass ? 2 : 3.01), now);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(isBass ? 0.14 : 0.18, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.38, duration * 0.45));

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      osc1.connect(gain);
      osc2.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(this.master);
      gain.connect(this.delay);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.04);
      osc2.stop(now + duration + 0.04);
    }

    playChime(pitchIndex = null) {
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51];
      const f = pentatonic[pitchIndex !== null ? pitchIndex % pentatonic.length : Math.floor(Math.random() * pentatonic.length)];
      this.playBell(f, 1.25, 0.22, false);
    }

    playArpeggio() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.50, 1318.51, 1567.98];
      notes.forEach((f, idx) => setTimeout(() => this.playBell(f, 1.5, 0.19, false), idx * 66));
    }

    playSleighBells() {
      const bells = [1318.5, 1567.9, 1760, 1567.9, 2093, 1760];
      bells.forEach((f, idx) => setTimeout(() => this.playBell(f, 0.65, 0.14, false), idx * 80));
    }

    playTrainWhistle() {
      if (!this.ensureContext()) return;
      const now = this.ctx.currentTime;
      [587.33, 739.99, 880.0].forEach((freq) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.075, now + 0.06);
        gain.gain.setValueAtTime(0.065, now + 0.22);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
        osc.connect(gain);
        gain.connect(this.master);
        osc.start(now);
        osc.stop(now + 0.65);
      });
    }

    playFireworkPop() {
      if (!this.ensureContext()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.26);
      this.playBell(1046.5 + Math.random() * 520, 0.85, 0.11, false);
    }

    start() {
      if (!this.ensureContext()) return;
      this.playing = true;
      this.scheduleNext();
    }

    stop() {
      this.playing = false;
      if (this.timer) { clearTimeout(this.timer); this.timer = null; }
    }

    toggle() {
      if (this.playing) { this.stop(); return false; }
      this.start();
      return true;
    }

    nextSong() {
      this.songIndex = (this.songIndex + 1) % this.songs.length;
      this.stepIndex = 0;
      if (this.playing) {
        if (this.timer) clearTimeout(this.timer);
        this.scheduleNext();
      }
      return this.songs[this.songIndex].name;
    }

    getCurrentSongName() {
      return this.songs[this.songIndex].name;
    }

    scheduleNext() {
      if (!this.playing) return;
      const song = this.songs[this.songIndex];
      const [melody, bass, beats] = song.notes[this.stepIndex];
      const beatMs = (60 / song.tempo) * 1000;
      const durSec = Math.max(0.7, (beats * beatMs) / 1000 * 1.35);

      if (melody && this.freq[melody]) {
        this.playBell(this.freq[melody], durSec, 0.24, false);
        if (this.onNote) this.onNote(this.freq[melody]);
      }
      if (bass && this.freq[bass]) {
        this.playBell(this.freq[bass], durSec * 1.15, 0.13, true);
      }

      this.stepIndex = (this.stepIndex + 1) % song.notes.length;
      this.timer = setTimeout(() => this.scheduleNext(), beats * beatMs);
    }
  }

  // =============================
  // 4. Cached Sprites: Glow, Crescent Moon & Botanical Pine Sprigs!
  // =============================
  const glowCache = new Map();
  function getGlowSprite(color, size = 64, hardCore = false) {
    const key = `${color}_${size}_${hardCore ? 1 : 0}`;
    if (glowCache.has(key)) return glowCache.get(key);
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    const half = size / 2;
    const grad = octx.createRadialGradient(half, half, 0, half, half, half);
    if (hardCore) {
      grad.addColorStop(0.0, '#ffffff');
      grad.addColorStop(0.14, color);
      grad.addColorStop(0.36, hexWithAlpha(color, 0.42));
      grad.addColorStop(0.66, hexWithAlpha(color, 0.1));
      grad.addColorStop(1.0, hexWithAlpha(color, 0));
    } else {
      grad.addColorStop(0.0, hexWithAlpha(color, 0.88));
      grad.addColorStop(0.22, hexWithAlpha(color, 0.46));
      grad.addColorStop(0.48, hexWithAlpha(color, 0.17));
      grad.addColorStop(0.76, hexWithAlpha(color, 0.04));
      grad.addColorStop(1.0, hexWithAlpha(color, 0));
    }
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
    glowCache.set(key, off);
    return off;
  }

  // Pre-rendered lush botanical pine-needle cluster sprite (makes tree dense & feathery!)
  const sprigCache = new Map();
  function getPineSprigSprite(color, frostTip = false) {
    const key = `${color}_${frostTip ? 1 : 0}`;
    if (sprigCache.has(key)) return sprigCache.get(key);
    const sz = 44;
    const off = document.createElement('canvas');
    off.width = sz;
    off.height = sz;
    const octx = off.getContext('2d');
    const c = sz * 0.5;

    // Soft dense evergreen heart
    const bg = octx.createRadialGradient(c, c, 2, c, c, c * 0.85);
    bg.addColorStop(0, hexWithAlpha(color, 0.92));
    bg.addColorStop(0.55, hexWithAlpha(color, 0.58));
    bg.addColorStop(1, hexWithAlpha(color, 0));
    octx.fillStyle = bg;
    octx.beginPath();
    octx.arc(c, c, c * 0.85, 0, Math.PI * 2);
    octx.fill();

    // 14 radiating crisp botanical pine needles
    octx.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + (i % 2) * 0.18;
      const len = c * (0.58 + (i % 3) * 0.13);
      octx.strokeStyle = frostTip && i % 3 === 0 ? 'rgba(225, 244, 252, 0.82)' : hexWithAlpha(color, 0.94);
      octx.lineWidth = 1.65;
      octx.beginPath();
      octx.moveTo(c, c);
      octx.lineTo(c + Math.cos(a) * len, c + Math.sin(a) * len);
      octx.stroke();
    }

    sprigCache.set(key, off);
    return off;
  }

  // Cached transparent crescent moon offscreen sprite
  const moonCache = new Map();
  function getCrescentSprite(color, size = 96) {
    const key = `${color}_${size}`;
    if (moonCache.has(key)) return moonCache.get(key);
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    const c = size * 0.5;
    const r = size * 0.36;

    octx.fillStyle = hexWithAlpha(color, 0.95);
    octx.beginPath();
    octx.arc(c, c, r, 0, Math.PI * 2);
    octx.fill();

    octx.globalCompositeOperation = 'destination-out';
    octx.beginPath();
    octx.arc(c - r * 0.44, c - r * 0.16, r * 0.88, 0, Math.PI * 2);
    octx.fill();

    moonCache.set(key, off);
    return off;
  }

  function hexWithAlpha(hex, alpha) {
    if (hex.startsWith('rgb')) {
      return hex.replace(/rgba?\(([^)]+)\)/, (_, inner) => {
        const parts = inner.split(',').slice(0, 3).map(s => s.trim());
        return `rgba(${parts.join(',')},${alpha})`;
      });
    }
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function shadeHex(hex, factor) {
    const clean = hex.replace('#', '');
    const r = Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * factor));
    const g = Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * factor));
    const b = Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * factor));
    return `rgb(${r},${g},${b})`;
  }

  // =============================
  // 5. Scene State & Grand Proportions (Taller Tree + Longer Trunk!)
  // =============================
  const state = {
    width: Math.max(window.innerWidth, 1),
    height: Math.max(window.innerHeight, 1),
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    themeKey: 'gold',
    mode: 'tree', // 'tree' | 'nebula' | 'crystal' | 'heart'
    lightShow: 'breathing',
    time: 0,
    rotY: 0,
    rotVelY: 0.0026,
    spinMultiplier: 1.0,
    bloomMultiplier: 1.15,
    pitch: 0.09,
    targetPitch: 0.09,
    zoom: 1.0,
    targetZoom: 1.0,
    dragging: false,
    dragDist: 0,
    lastX: 0,
    lastY: 0,
    pointerX: -999,
    pointerY: -999,
    auroraPulse: 0,
    musicPulse: 0,
    snowMode: 1,
    hasInteracted: false,
    selectedLanternColor: '#F7D288',
    hoveredWish: null,
    hoveredPhoto: null,
    activePhotoIdx: -1,
    crownScreenPos: { x: 0, y: 0, r: 32 },
    crystalPhase: 0,
    trainAngle: 0.65,
    trainWheelAngle: 0,
    trainLastChuffQuarter: 0,
    trainThrottle: 1.0,
    trainBoost: 0,
    trainScreenPos: { x: -999, y: -999, r: 44 },
    wind: 0.3,
    windGust: 0,
    layers: {
      photos: true,
      train: true,
      rays: true,
      village: true,
      fireflies: true,
      mirror: true
    }
  };

  // Grand-scale tree dimensions with an elongated, prominent sculpted wooden trunk!
  const TRUNK_BOTTOM_Y = -270;
  const TREE_BASE_Y = -172;      // Long 98-unit visible sculpted bark trunk beneath lower boughs!
  const TREE_H = 548;            // Towering lush canopy
  const TREE_TOP_Y = TREE_BASE_Y + TREE_H; // +376
  const TREE_MAX_R = 252;        // Full wide evergreen silhouette
  const TRAIN_TRACK_R = 228;

  // Collections
  const particles = [];
  const ribbonNodesA = [];
  const ribbonNodesB = [];
  const ornaments = [];
  const photoOrnaments = [];
  const giftBoxes = [];
  const fireflies = [];
  const villageHouses = [];
  const forestTrees = [];
  const chimneySmoke = [];
  const bgStars = [];
  const snowflakes = [];
  const fireworks = [];
  const shootingStars = [];
  const magicTrail = [];
  const trainSteam = [];
  const ripples = [];

  // Lush 10-tier scalloped evergreen radius profile
  function treeProfileRadius(u) {
    const baseCone = Math.pow(1 - u, 0.85) * TREE_MAX_R;
    const tiers = 9.5;
    const tierPhase = (u * tiers) % 1;
    const boughFlare = 0.74 + 0.34 * Math.pow(1 - tierPhase, 0.6);
    const tipSmooth = u > 0.9 ? 1 - (u - 0.9) * 2.3 : 1;
    return Math.max(5, baseCone * boughFlare * Math.max(0.22, tipSmooth));
  }

  function sampleSnowflakePos(idx) {
    const arm = idx % 6;
    const baseAngle = (arm * Math.PI) / 3 + Math.PI / 6;
    const roll = Math.random();
    let x = 0, y = 0, z = 0;

    if (roll < 0.36) {
      const t = 0.08 + Math.random() * 0.92;
      const rad = t * 255;
      const jitter = (Math.random() - 0.5) * 4.5;
      const perp = baseAngle + Math.PI / 2;
      x = Math.cos(baseAngle) * rad + Math.cos(perp) * jitter;
      y = Math.sin(baseAngle) * rad + Math.sin(perp) * jitter;
      z = (Math.random() - 0.5) * (18 * (1 - t * 0.6));
    } else if (roll < 0.76) {
      const tier = idx % 3;
      const branchOrigins = [82, 144, 198];
      const maxBranchLens = [82, 68, 44];
      const originR = branchOrigins[tier];
      const side = (Math.floor(idx / 6) % 2 === 0) ? 1 : -1;
      const subLen = Math.random() * maxBranchLens[tier];
      const subAngle = baseAngle + side * (Math.PI / 3);
      const jitter = (Math.random() - 0.5) * 3.0;
      x = Math.cos(baseAngle) * originR + Math.cos(subAngle) * subLen + jitter;
      y = Math.sin(baseAngle) * originR + Math.sin(subAngle) * subLen + jitter;
      z = (Math.random() - 0.5) * 11;
    } else if (roll < 0.92) {
      const ringR = idx % 2 === 0 ? 64 : 118;
      const nextAngle = baseAngle + Math.PI / 3;
      const mix = Math.random();
      x = (Math.cos(baseAngle) * (1 - mix) + Math.cos(nextAngle) * mix) * ringR;
      y = (Math.sin(baseAngle) * (1 - mix) + Math.sin(nextAngle) * mix) * ringR;
      z = (Math.random() - 0.5) * 12;
    } else {
      const rad = Math.random() * 68;
      const a = Math.random() * Math.PI * 2;
      x = Math.cos(a) * rad;
      y = Math.sin(a) * rad;
      z = (Math.random() < 0.5 ? 1 : -1) * (1 - rad / 74) * 55;
    }
    return { x, y: y + 50, z };
  }

  function sampleNebulaPos(idx) {
    const arms = 3;
    const arm = idx % arms;
    const r = 48 + Math.pow(Math.random(), 0.7) * 385;
    const spiralAngle = (arm * Math.PI * 2) / arms + r * 0.0135 + (Math.random() - 0.5) * 0.62;
    const spreadY = (Math.random() - 0.5) * (160 * Math.exp(-r / 310) + 40);
    return { x: Math.cos(spiralAngle) * r, y: spreadY + 55, z: Math.sin(spiralAngle) * r };
  }

  function sampleHeartPos(idx) {
    const t = ((idx * 137.508) % 360) * (Math.PI / 180);
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const shell = 0.42 + 0.58 * Math.pow(Math.random(), 0.36);
    const scale = 14.8 * shell;
    const maxZ = 96 * Math.sqrt(Math.max(0.02, 1 - shell * shell * 0.82));
    const z = (Math.random() - 0.5) * 2 * maxZ;
    return { x: hx * scale, y: hy * scale + 70, z };
  }

  function scatterSnowflakes() {
    const w = Math.max(state.width, 320);
    const h = Math.max(state.height, 320);
    for (let i = 0; i < snowflakes.length; i++) {
      snowflakes[i].x = Math.random() * w;
      snowflakes[i].y = Math.random() * h;
    }
  }

  function registerPhotoOrnament(src, title, u, angle, isCustom = false) {
    const img = new Image();
    img.src = src;
    const r = treeProfileRadius(u) * 1.04 + 14;
    const tx = Math.cos(angle) * r;
    const ty = TREE_BASE_Y + u * TREE_H;
    const tz = Math.sin(angle) * r;
    const idx = photoOrnaments.length;

    const item = {
      id: `photo_${Date.now()}_${idx}`,
      src,
      img,
      title,
      isCustom,
      u,
      angle,
      tx, ty, tz,
      x: tx, y: ty, z: tz,
      neb: sampleNebulaPos(idx * 131 + 22),
      cry: sampleSnowflakePos(idx * 131 + 22),
      hrt: sampleHeartPos(idx * 131 + 22),
      tilt: (idx % 2 === 0 ? 1 : -1) * (0.04 + (idx % 3) * 0.03),
      phase: idx * 1.7,
      hoverScale: 1,
      _screen: null
    };
    photoOrnaments.push(item);
    updatePhotoCount();
    return item;
  }

  function updatePhotoCount() {
    photoCountEl.textContent = String(photoOrnaments.length);
  }

  function buildSceneData() {
    particles.length = 0;
    ribbonNodesA.length = 0;
    ribbonNodesB.length = 0;
    ornaments.length = 0;
    photoOrnaments.length = 0;
    giftBoxes.length = 0;
    fireflies.length = 0;
    villageHouses.length = 0;
    forestTrees.length = 0;
    bgStars.length = 0;
    snowflakes.length = 0;

    // 1. Rich Starfield
    for (let i = 0; i < 290; i++) {
      bgStars.push({
        x: Math.random(),
        y: Math.random() * 0.72,
        r: 0.55 + Math.random() * 1.75,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.9,
        tint: Math.random() < 0.25 ? '#ffe7b8' : (Math.random() < 0.22 ? '#bceeff' : '#ffffff')
      });
    }

    // 2. Snow-Draped Pine Forest Silhouettes Flanking Both Sides of the Valley
    const forestZones = [
      { start: 0.0, end: 0.34, count: 24 },
      { start: 0.66, end: 1.0, count: 24 }
    ];
    forestZones.forEach((zone) => {
      for (let i = 0; i < zone.count; i++) {
        const nx = zone.start + (i / zone.count) * (zone.end - zone.start) + (Math.random() - 0.5) * 0.015;
        forestTrees.push({
          nx,
          h: 22 + Math.random() * 44,
          w: 11 + Math.random() * 15,
          layer: i % 2 // 0 = far, 1 = near
        });
      }
    });

    // 3. Detailed Nordic Alpine Village + Gothic Snowy Church Chapel Spire!
    const houseConfigs = [
      { nx: 0.04, w: 26, h: 20, roofH: 13, windows: 2, chimney: true, lamp: false },
      { nx: 0.085, w: 32, h: 24, roofH: 15, windows: 3, chimney: true, lamp: true },
      { nx: 0.145, w: 28, h: 36, roofH: 26, windows: 2, isChapel: true, lamp: true }, // Snowy Christmas Chapel!
      { nx: 0.205, w: 24, h: 19, roofH: 12, windows: 2, chimney: true, lamp: false },
      { nx: 0.25, w: 22, h: 16, roofH: 11, windows: 2, chimney: false, lamp: true },
      { nx: 0.75, w: 24, h: 17, roofH: 12, windows: 2, chimney: true, lamp: true },
      { nx: 0.798, w: 30, h: 23, roofH: 15, windows: 3, chimney: true, lamp: false },
      { nx: 0.855, w: 34, h: 26, roofH: 17, windows: 3, chimney: true, lamp: true },
      { nx: 0.912, w: 26, h: 20, roofH: 13, windows: 2, chimney: true, lamp: false },
      { nx: 0.96, w: 24, h: 18, roofH: 12, windows: 2, chimney: false, lamp: true }
    ];
    houseConfigs.forEach((h, i) => {
      villageHouses.push({ ...h, phase: i * 1.35 });
    });

    // 4. Ultra-Dense Lush Botanical Pine Foliage Sprigs (3,500 clusters!)
    const foliageCount = 3500;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < foliageCount; i++) {
      const u = Math.pow(i / foliageCount, 0.76);
      const maxR = treeProfileRadius(u);
      // Full-bodied interior + thick outer bough clusters
      const radialShell = 0.18 + 0.82 * Math.pow(Math.random(), 0.42);
      const r = maxR * radialShell;
      const theta = i * goldenAngle + (Math.random() - 0.5) * 0.28;
      const droop = -16 * Math.pow(radialShell, 1.9) * (1 - u * 0.62);

      const tx = Math.cos(theta) * r;
      const ty = TREE_BASE_Y + u * TREE_H + droop;
      const tz = Math.sin(theta) * r;

      const isFrost = radialShell > 0.84 && Math.random() < 0.28;
      const isFairyLight = radialShell > 0.8 && Math.random() < 0.095;
      const shadeIdx = isFrost
        ? 4
        : Math.min(3, Math.floor(radialShell * 3.85));

      particles.push({
        kind: isFairyLight ? 'fairy' : 'foliage',
        x: tx, y: ty, z: tz,
        tx, ty, tz,
        neb: sampleNebulaPos(i),
        cry: sampleSnowflakePos(i),
        hrt: sampleHeartPos(i),
        size: isFairyLight ? (2.1 + Math.random() * 1.6) : (10.5 + Math.random() * 8.5) * (1 - u * 0.34),
        phase: Math.random() * Math.PI * 2,
        depthMix: radialShell,
        shadeIdx,
        isFrost,
        u,
        colorSlot: i % 6
      });
    }

    // 5. Dual Helical Luminous Silk Light Ribbons
    const perStrand = 240;
    for (let strand = 0; strand < 2; strand++) {
      for (let j = 0; j < perStrand; j++) {
        const u = (j / (perStrand - 1)) * 0.94 + 0.03;
        const turns = 5.6;
        const theta = u * Math.PI * 2 * turns + strand * Math.PI;
        const r = treeProfileRadius(u) * 1.035 + 6;
        const tx = Math.cos(theta) * r;
        const ty = TREE_BASE_Y + u * TREE_H;
        const tz = Math.sin(theta) * r;
        const idx = 3600 + strand * perStrand + j;

        const pt = {
          kind: strand === 0 ? 'ribbonA' : 'ribbonB',
          x: tx, y: ty, z: tz,
          tx, ty, tz,
          neb: sampleNebulaPos(idx),
          cry: sampleSnowflakePos(idx),
          hrt: sampleHeartPos(idx),
          size: 1.6 + Math.sin(u * Math.PI) * 1.5,
          phase: u * 20 + strand * Math.PI,
          u,
          _proj: null
        };
        particles.push(pt);
        if (strand === 0) ribbonNodesA.push(pt);
        else ribbonNodesB.push(pt);
      }
    }

    // 6. Base Snow Halo & Train Track Sparkles
    for (let i = 0; i < 140; i++) {
      const angle = (i / 140) * Math.PI * 2;
      const r = TRAIN_TRACK_R + (Math.random() - 0.5) * 26;
      const tx = Math.cos(angle) * r;
      const ty = TRUNK_BOTTOM_Y + (Math.random() - 0.5) * 5;
      const tz = Math.sin(angle) * r;
      particles.push({
        kind: 'groundGlow',
        x: tx, y: ty, z: tz,
        tx, ty, tz,
        neb: sampleNebulaPos(i + 4200),
        cry: sampleSnowflakePos(i + 4200),
        hrt: sampleHeartPos(i + 4200),
        size: 1.5 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        u: 0
      });
    }

    // 7. 19 Rich, Varied-Size Stacked Realistic 3D Holiday Gifts (Big, Medium, Small, Stacked & Hatboxes!)
    const giftConfigs = [
      // Back & mid large anchor boxes
      { angle: -2.42, dist: 122, w: 56, h: 40, d: 44, boxCol: '#8b1e32', ribCol: '#f5d08a', pat: 'plaid' },
      { angle: -1.72, dist: 118, w: 50, h: 46, d: 42, boxCol: '#184e3c', ribCol: '#ffd166', pat: 'stripe' },
      { angle: -0.96, dist: 112, w: 54, h: 38, d: 42, boxCol: '#1e3c6b', ribCol: '#e8f4fc', pat: 'dots' },
      { angle: 0.36, dist: 116, w: 58, h: 36, d: 46, boxCol: '#9c2235', ribCol: '#f7d68d', pat: 'stripe' },
      { angle: 1.24, dist: 120, w: 48, h: 44, d: 40, boxCol: '#4b2a6b', ribCol: '#ffd98e', pat: 'plaid' },
      { angle: 2.18, dist: 114, w: 52, h: 42, d: 44, boxCol: '#1f5a46', ribCol: '#ffdf96', pat: 'dots' },
      { angle: 2.86, dist: 128, w: 46, h: 34, d: 38, boxCol: '#a86424', ribCol: '#fff3d6', pat: 'stripe' },
      // Mid-foreground medium boxes & cylindrical hatboxes
      { angle: -2.85, dist: 148, w: 36, h: 28, d: 32, boxCol: '#c4384b', ribCol: '#fff5e0', pat: 'dots' },
      { angle: -2.02, dist: 152, w: 38, h: 30, d: 38, boxCol: '#7a2949', ribCol: '#f7d288', pat: 'cylinder' },
      { angle: -1.28, dist: 146, w: 42, h: 26, d: 34, boxCol: '#b8742b', ribCol: '#fff2d2', pat: 'plaid' },
      { angle: -0.45, dist: 144, w: 40, h: 30, d: 36, boxCol: '#1b5e4a', ribCol: '#ffd166', pat: 'stripe' },
      { angle: 0.84, dist: 148, w: 36, h: 32, d: 36, boxCol: '#274d82', ribCol: '#f5d08a', pat: 'cylinder' },
      { angle: 1.72, dist: 150, w: 40, h: 26, d: 32, boxCol: '#b6263c', ribCol: '#ffffff', pat: 'dots' },
      { angle: 2.52, dist: 152, w: 34, h: 24, d: 30, boxCol: '#5e347a', ribCol: '#ffe2a8', pat: 'stripe' },
      // Cozy small accent parcels tucked in front
      { angle: -0.05, dist: 154, w: 26, h: 20, d: 24, boxCol: '#d94452', ribCol: '#fff4d4', pat: 'plain' },
      { angle: -1.62, dist: 162, w: 24, h: 18, d: 22, boxCol: '#d49a3a', ribCol: '#7a1929', pat: 'stripe' },
      // Stacked 2nd-tier smaller gifts resting ON TOP of large boxes!
      { angle: -0.96, dist: 112, w: 28, h: 22, d: 26, yOffset: 38, boxCol: '#d43d51', ribCol: '#fff5db', pat: 'stripe' },
      { angle: 0.36, dist: 116, w: 30, h: 22, d: 26, yOffset: 36, boxCol: '#d4a24c', ribCol: '#8a1c2e', pat: 'dots' },
      { angle: 2.18, dist: 114, w: 26, h: 20, d: 24, yOffset: 42, boxCol: '#8e2d4f', ribCol: '#ffe9b8', pat: 'plain' }
    ];
    giftConfigs.forEach((g, idx) => {
      const baseOff = g.yOffset || 0;
      giftBoxes.push({
        id: idx,
        x: Math.cos(g.angle) * g.dist,
        y: TRUNK_BOTTOM_Y + baseOff + g.h * 0.5,
        z: Math.sin(g.angle) * g.dist,
        baseOff,
        bounce: 0,
        _screen: null,
        ...g
      });
    });

    // 8. 136 Rich Curated 3D Tree Ornaments (Baubles, Candy Canes, Velvet Bows, Golden Bells, Pinecones/Holly, Crystals & Candles!)
    const ornCount = 136;
    const shapeCycle = ['bauble', 'candy', 'bauble', 'bow', 'crystal', 'bell', 'bauble', 'holly', 'candle', 'bauble', 'bell', 'bow'];
    for (let i = 0; i < ornCount; i++) {
      const u = 0.05 + (i / ornCount) * 0.87;
      const theta = i * 2.39996 + (Math.random() - 0.5) * 0.22;
      const r = treeProfileRadius(u) * 1.0 + 7;
      const shape = shapeCycle[i % shapeCycle.length];
      let rad = 5.4 + Math.random() * 3.6;
      if (shape === 'bow' || shape === 'candy') rad = 8.4 + Math.random() * 2.4;
      else if (shape === 'bell' || shape === 'holly') rad = 6.8 + Math.random() * 2.2;
      else if (shape === 'crystal') rad = 6.8 + Math.random() * 2.6;

      ornaments.push({
        id: `o_${i}`,
        shape,
        tx: Math.cos(theta) * r,
        ty: TREE_BASE_Y + u * TREE_H,
        tz: Math.sin(theta) * r,
        x: Math.cos(theta) * r,
        y: TREE_BASE_Y + u * TREE_H,
        z: Math.sin(theta) * r,
        neb: sampleNebulaPos(i * 23),
        cry: sampleSnowflakePos(i * 23),
        hrt: sampleHeartPos(i * 23),
        radius: rad,
        colorSlot: i % 6,
        customColor: null,
        phase: Math.random() * Math.PI * 2,
        u,
        spark: 0,
        wish: null,
        author: null,
        riseT: 1
      });
    }

    // 9. Pre-seeded Poetic Wish Lanterns
    const starterWishes = [
      { text: '愿凛冬散尽，星河长明', color: '#F7D288', u: 0.68, angle: 0.35 },
      { text: '愿爱与温暖，岁岁常伴左右', color: '#FF6B81', u: 0.44, angle: 2.58 },
      { text: 'Merry Christmas 2026 · 万事胜意', color: '#6EE7F5', u: 0.24, angle: 4.82 }
    ];
    starterWishes.forEach((w, idx) => {
      const r = treeProfileRadius(w.u) * 1.04 + 13;
      const tx = Math.cos(w.angle) * r;
      const ty = TREE_BASE_Y + w.u * TREE_H;
      const tz = Math.sin(w.angle) * r;
      ornaments.push({
        id: `wish_init_${idx}`,
        shape: 'wish',
        tx, ty, tz, x: tx, y: ty, z: tz,
        neb: sampleNebulaPos(idx * 97 + 12),
        cry: sampleSnowflakePos(idx * 97 + 12),
        hrt: sampleHeartPos(idx * 97 + 12),
        radius: 9.2,
        colorSlot: idx,
        customColor: w.color,
        phase: idx * 1.9,
        u: w.u,
        spark: 0,
        wish: w.text,
        author: '冬日初愿',
        riseT: 1
      });
    });
    updateWishCount();

    // 10. Pre-hung Realistic Christmas Memory Photo Frames on the Tree!
    DEFAULT_PHOTOS.forEach((p) => {
      registerPhotoOrnament(p.src, p.title, p.u, p.angle, false);
    });

    // 11. Orbiting 3D Fireflies
    for (let i = 0; i < 48; i++) {
      const u = 0.08 + Math.random() * 0.88;
      fireflies.push({
        angle: Math.random() * Math.PI * 2,
        speed: (0.26 + Math.random() * 0.48) * (Math.random() < 0.5 ? 1 : -1),
        u,
        radialOffset: 24 + Math.random() * 82,
        bobPhase: Math.random() * Math.PI * 2,
        bobAmp: 12 + Math.random() * 22,
        size: 1.8 + Math.random() * 1.8
      });
    }

    // 12. 3D Falling Snowflakes
    for (let i = 0; i < 320; i++) {
      snowflakes.push(createSnowflake(true));
    }
  }

  function createSnowflake(randomY = false) {
    const depth = 0.25 + Math.random() * 1.3;
    const w = Math.max(state.width, 320);
    const h = Math.max(state.height, 320);
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -12 - Math.random() * 60,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (0.45 + Math.random() * 1.15) * depth,
      r: (1.0 + Math.random() * 2.2) * depth,
      depth,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.6 + Math.random() * 1.2,
      alpha: Math.min(0.88, 0.26 + depth * 0.42)
    };
  }

  // =============================
  // 6. 3D Projection & Camera Framing
  // =============================
  function project3D(wx, wy, wz) {
    const cosY = Math.cos(state.rotY);
    const sinY = Math.sin(state.rotY);
    const cosP = Math.cos(state.pitch);
    const sinP = Math.sin(state.pitch);

    const x1 = wx * cosY - wz * sinY;
    const z1 = wx * sinY + wz * cosY;

    const y2 = wy * cosP - z1 * sinP;
    const z2 = wy * sinP + z1 * cosP;

    const camDist = 925 / state.zoom;
    const fov = Math.min(state.width, state.height) * 1.08;
    const denom = camDist + z2;
    if (denom < 60) return null;

    const scale = fov / denom;
    const cx = state.width * 0.5;
    const cy = state.height * 0.488;

    return { sx: cx + x1 * scale, sy: cy - y2 * scale, scale, z: z2 };
  }

  function screenToTreeSurface(sx, sy) {
    const cx = state.width * 0.5;
    const cy = state.height * 0.488;
    const fov = Math.min(state.width, state.height) * 1.08;
    const camDist = 925 / state.zoom;
    const baseScale = fov / camDist;

    const approxWy = (cy - sy) / baseScale;
    const approxWxScreen = (sx - cx) / baseScale;

    const u = (approxWy - TREE_BASE_Y) / TREE_H;
    if (u < 0.04 || u > 0.94) return null;

    const r = treeProfileRadius(u) * 1.02 + 6;
    if (Math.abs(approxWxScreen) > r * 1.12) return null;

    const clampedX = Math.max(-r * 0.96, Math.min(r * 0.96, approxWxScreen));
    const zCam = -Math.sqrt(Math.max(16, r * r - clampedX * clampedX));

    const cosY = Math.cos(-state.rotY);
    const sinY = Math.sin(-state.rotY);
    const wx = clampedX * cosY - zCam * sinY;
    const wz = clampedX * sinY + zCam * cosY;

    return { x: wx, y: approxWy, z: wz, u };
  }

  // =============================
  // 7. Spectacles, Photo Lightbox & File Handling
  // =============================
  function launchFirework(targetX, targetY) {
    const theme = THEMES[state.themeKey];
    const startX = targetX + (Math.random() - 0.5) * 80;
    const startY = state.height * 0.85;
    const colorA = theme.fireworks[Math.floor(Math.random() * theme.fireworks.length)];
    const colorB = theme.fireworks[Math.floor(Math.random() * theme.fireworks.length)];
    fireworks.push({
      stage: 'rocket',
      x: startX, y: startY,
      tx: targetX, ty: targetY,
      vx: (targetX - startX) / 16,
      vy: (targetY - startY) / 16,
      life: 16,
      colorA, colorB,
      sparks: []
    });
  }

  function launchFireworkSalvo() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const side = i % 2 === 0 ? 0.12 + Math.random() * 0.24 : 0.64 + Math.random() * 0.24;
        launchFirework(state.width * side, state.height * (0.12 + Math.random() * 0.22));
      }, i * 165);
    }
  }

  function spawnShootingStar(fromShower = false) {
    const w = state.width;
    const h = state.height;
    const startX = w * (0.15 + Math.random() * 0.78);
    const startY = h * (0.04 + Math.random() * 0.22);
    const speed = fromShower ? (13 + Math.random() * 8) : (10 + Math.random() * 6);
    const angle = Math.PI * (0.72 + Math.random() * 0.14);
    shootingStars.push({
      x: startX, y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 90,
      life: 1,
      decay: 0.018 + Math.random() * 0.012,
      color: Math.random() < 0.5 ? THEMES[state.themeKey].starCore : THEMES[state.themeKey].ribbonA
    });
  }

  function triggerMeteorShower() {
    musicBox.playArpeggio();
    for (let i = 0; i < 10; i++) setTimeout(() => spawnShootingStar(true), i * 155);
    showToast('冬夜流星雨划破天际，快许个心愿吧');
  }

  function triggerTrainWhistleBurst() {
    state.layers.train = true;
    toggleTrain.checked = true;
    state.trainBoost = 1.45;
    musicBox.playTrainWhistle();
    const pos = state.trainScreenPos;
    if (pos.x > 0 && pos.x < state.width) {
      spawnRipple(pos.x, pos.y, '#ffd166', 100);
      // Realistic pressurized cylinder steam hiss bursting from locomotive sides!
      for (let i = 0; i < 18; i++) {
        trainSteam.push({
          x: pos.x + (Math.random() - 0.5) * 32,
          y: pos.y + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 2.2 + state.wind * 0.8,
          vy: -1.1 - Math.random() * 1.4,
          r: 6 + Math.random() * 5,
          life: 1.15
        });
      }
    }
    showToast('呜—— 蒸汽机车鸣笛喷汽，全速绕树前行！');
  }

  function triggerWindGust() {
    state.windGust = 2.6 * (state.wind >= 0 ? 1 : -1);
    musicBox.playChime(6);
    showToast('一阵冬夜山风拂过雪谷，雪花、蒸汽与圣诞老人的围巾随风飘动！');
  }

  function triggerGiftSurprise(originScreen = null) {
    musicBox.playArpeggio();
    const theme = THEMES[state.themeKey];
    giftBoxes.forEach((g) => {
      g.bounce = 1.0;
      const p = g._screen || project3D(g.x, g.y, g.z);
      if (p) {
        spawnRipple(p.sx, p.sy, g.ribCol, 85);
        for (let k = 0; k < 14; k++) {
          const ang = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
          const spd = 2.0 + Math.random() * 4.5;
          magicTrail.push({
            x: p.sx, y: p.sy - 6,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 1.5,
            r: 2.0 + Math.random() * 2.2,
            life: 1.15,
            decay: 0.016 + Math.random() * 0.014,
            color: theme.fireworks[k % theme.fireworks.length]
          });
        }
      }
    });
    if (originScreen) spawnRipple(originScreen.sx, originScreen.sy, theme.starGlow, 145);
    showToast(GIFT_SURPRISES[Math.floor(Math.random() * GIFT_SURPRISES.length)]);
  }

  function spawnRipple(x, y, color, maxR = 95) {
    ripples.push({ x, y, r: 6, maxR, color, alpha: 0.92 });
  }

  function triggerAuroraCascade() {
    state.auroraPulse = 1.0;
    musicBox.playArpeggio();
    spawnRipple(state.crownScreenPos.x, state.crownScreenPos.y, THEMES[state.themeKey].starGlow, 195);
    launchFireworkSalvo();
    showToast('星冠已点亮 · 极光星潮与烟花为你绽放');
  }

  function addCustomOrnamentAt(hit, wishText = null, customColor = null) {
    const theme = THEMES[state.themeKey];
    const color = customColor || theme.ornaments[Math.floor(Math.random() * theme.ornaments.length)];
    const idx = ornaments.length;
    const isWish = Boolean(wishText);
    const shape = isWish ? 'wish' : (Math.random() < 0.32 ? 'crystal' : 'bauble');

    const orb = {
      id: `custom_${Date.now()}_${idx}`,
      shape,
      tx: hit.x, ty: hit.y, tz: hit.z,
      x: hit.x, y: isWish ? TREE_BASE_Y - 55 : hit.y, z: hit.z,
      neb: sampleNebulaPos(idx * 53 + 7),
      cry: sampleSnowflakePos(idx * 53 + 7),
      hrt: sampleHeartPos(idx * 53 + 7),
      radius: isWish ? 9.6 : (5.8 + Math.random() * 3.0),
      colorSlot: idx % 6,
      customColor: color,
      phase: Math.random() * Math.PI * 2,
      u: hit.u,
      spark: 1.0,
      wish: wishText,
      author: isWish ? '刚刚许下' : null,
      riseT: isWish ? 0 : 1
    };
    ornaments.push(orb);

    const p = project3D(hit.x, hit.y, hit.z);
    if (p) {
      spawnRipple(p.sx, p.sy, color, isWish ? 135 : 76);
      for (let i = 0; i < (isWish ? 26 : 14); i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.8 + Math.random() * 3.2;
        magicTrail.push({
          x: p.sx, y: p.sy,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.8,
          r: 1.8 + Math.random() * 2.2,
          life: 1, decay: 0.022 + Math.random() * 0.018, color
        });
      }
    }

    if (isWish) {
      musicBox.playArpeggio();
      updateWishCount();
      showToast('心愿灯已缓缓升上枝头，悬停可重温祝福');
    } else {
      musicBox.playChime();
    }
  }

  function handleUploadedPhotos(fileList, dropCoords = null) {
    const files = Array.from(fileList).filter(f => f.type.startsWith('image/'));
    if (files.length === 0) return;

    if (state.mode !== 'tree') {
      state.mode = 'tree';
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === 'tree'));
    }
    state.layers.photos = true;
    togglePhotos.checked = true;

    let added = 0;
    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        let u = 0.22 + Math.random() * 0.56;
        let angle = -state.rotY - Math.PI / 2 + (idx - (files.length - 1) / 2) * 0.55 + (Math.random() - 0.5) * 0.2;
        if (dropCoords && files.length === 1) {
          const hit = screenToTreeSurface(dropCoords.x, dropCoords.y);
          if (hit) {
            u = hit.u;
            angle = Math.atan2(hit.z, hit.x);
          }
        }
        const cleanTitle = file.name.replace(/\.[^.]+$/, '') || '我的圣诞回忆';
        const item = registerPhotoOrnament(ev.target.result, cleanTitle, u, angle, true);
        const p = project3D(item.tx, item.ty, item.tz);
        if (p) spawnRipple(p.sx, p.sy, THEMES[state.themeKey].starGlow, 125);
        added++;
        if (added === files.length) {
          musicBox.playArpeggio();
          showToast(`已将 ${files.length} 张照片挂上圣诞树，点击相框即可放大细看`);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // Photo Lightbox Open / Navigate / Close
  function openPhotoShowcase(index) {
    if (photoOrnaments.length === 0) return;
    state.activePhotoIdx = ((index % photoOrnaments.length) + photoOrnaments.length) % photoOrnaments.length;
    const item = photoOrnaments[state.activePhotoIdx];

    photoShowcaseImg.src = item.src;
    photoTitleInput.value = item.title;
    photoCounter.textContent = `圣诞记忆相片 ${state.activePhotoIdx + 1} / ${photoOrnaments.length}`;
    photoDeleteBtn.hidden = !item.isCustom;

    photoModal.classList.add('open');
    photoModal.setAttribute('aria-hidden', 'false');
    updateHoverTooltip(null, null);
    musicBox.playChime(4);
  }

  function closePhotoShowcase() {
    photoModal.classList.remove('open');
    photoModal.setAttribute('aria-hidden', 'true');
    state.activePhotoIdx = -1;
  }

  function updateWishCount() {
    wishCountEl.textContent = String(ornaments.filter(o => o.wish).length);
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2900);
  }

  // =============================
  // 8. Scenery & Photorealistic Winter Valley Rendering
  // =============================
  function hasRealValleyBg() {
    return state.layers.village && bgValleyImg.complete && bgValleyImg.naturalWidth > 0;
  }

  function drawSkyAndAurora(theme, t) {
    const { width: w, height: h } = state;
    const usePhotoBg = hasRealValleyBg();

    if (usePhotoBg) {
      // Draw photorealistic Nordic Alpine midnight valley & frozen lake (cover-fitted)
      const iw = bgValleyImg.naturalWidth;
      const ih = bgValleyImg.naturalHeight;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) * 0.5;
      const dy = (h - dh) * 0.48;
      ctx.drawImage(bgValleyImg, dx, dy, dw, dh);

      // Theme-responsive atmospheric color grading & subtle center vignette so foreground lights pop
      const themeTints = {
        gold: 'rgba(6, 11, 22, 0.22)',
        aurora: 'rgba(6, 36, 48, 0.28)',
        rose: 'rgba(42, 12, 34, 0.34)',
        crimson: 'rgba(6, 28, 18, 0.28)',
        cyber: 'rgba(22, 8, 52, 0.42)'
      };
      ctx.fillStyle = themeTints[state.themeKey] || themeTints.gold;
      ctx.fillRect(0, 0, w, h);

      // Gentle upper-sky and bottom-dock darkening vignette for crisp UI readability
      const vig = ctx.createLinearGradient(0, 0, 0, h);
      vig.addColorStop(0.0, 'rgba(3, 6, 15, 0.46)');
      vig.addColorStop(0.24, 'rgba(3, 6, 15, 0.08)');
      vig.addColorStop(0.76, 'rgba(3, 6, 15, 0.06)');
      vig.addColorStop(1.0, 'rgba(3, 6, 15, 0.56)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, theme.skyTop);
      grad.addColorStop(0.58, theme.skyMid);
      grad.addColorStop(1, theme.skyBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // Soft central celestial glow behind tree
    const glowCenterY = h * 0.44;
    const halo = ctx.createRadialGradient(w * 0.5, glowCenterY, 10, w * 0.5, glowCenterY, Math.min(w, h) * 0.56);
    halo.addColorStop(0, hexWithAlpha(theme.starGlow, (0.09 + state.auroraPulse * 0.12) * state.bloomMultiplier));
    halo.addColorStop(0.5, hexWithAlpha(theme.ribbonA, 0.035 * state.bloomMultiplier));
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Live Undulating Silky Aurora Borealis Veils overlaid seamlessly on the night sky
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const baseAuroraMult = usePhotoBg ? 0.68 : 1.0;
    const intensity = (1 + state.auroraPulse * 0.85) * Math.min(1.4, state.bloomMultiplier) * baseAuroraMult;
    for (let band = 0; band < theme.aurora.length; band++) {
      const col = theme.aurora[band];
      const sprite = getGlowSprite(col, 128, false);
      const puffCount = 9;
      for (let i = 0; i < puffCount; i++) {
        const frac = i / (puffCount - 1);
        const cx = (frac * 1.18 - 0.09) * w + Math.sin(t * 0.22 + i * 1.1 + band) * 42;
        const cy =
          h * (0.12 + band * 0.05) +
          Math.sin(frac * 4.4 + t * (0.28 + band * 0.08) + band * 2.1) * 40 +
          Math.cos(frac * 2.3 - t * 0.18 + band) * 18;
        const rx = w * (0.23 + 0.06 * Math.sin(i * 1.7 + band));
        const ry = h * (0.13 + 0.045 * Math.cos(t * 0.4 + i + band));
        const pulse = 0.55 + 0.45 * Math.sin(frac * 5.0 - t * 0.45 + band * 1.7);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.12 + 0.08 * Math.sin(t * 0.25 + i + band));
        ctx.globalAlpha = (0.072 + 0.052 * pulse) * intensity;
        ctx.drawImage(sprite, -rx, -ry, rx * 2, ry * 2);
        ctx.restore();
      }
    }
    ctx.restore();

    // Twinkling Live Stars (restricted to upper sky when photo mountains are active)
    const maxStarY = usePhotoBg ? 0.46 : 0.72;
    for (let i = 0; i < bgStars.length; i++) {
      const s = bgStars[i];
      if (s.y > maxStarY) continue;
      const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = hexWithAlpha(s.tint, twinkle * (usePhotoBg ? 0.68 : 0.86));
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw vector crescent moon only when photorealistic valley (which has its own real moon!) is toggled off
    if (!usePhotoBg) {
      const moonX = w * 0.87;
      const moonY = h * 0.155;
      const moonR = Math.min(w, h) * 0.036;
      ctx.save();
      const moonGlow = getGlowSprite(theme.starCore, 128, false);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.28 * state.bloomMultiplier;
      ctx.drawImage(moonGlow, moonX - moonR * 4.4, moonY - moonR * 4.4, moonR * 8.8, moonR * 8.8);
      ctx.restore();

      const crescent = getCrescentSprite(theme.starCore, 96);
      const drawMoonSize = moonR * 2.75;
      ctx.drawImage(crescent, moonX - drawMoonSize * 0.5, moonY - drawMoonSize * 0.5, drawMoonSize, drawMoonSize);
    }
  }

  // Ultra-Soft Feathered Volumetric God Rays
  function drawVolumetricGodRays(theme, t) {
    if (!state.layers.rays || state.mode === 'nebula') return;
    const starY = state.mode === 'tree' ? TREE_TOP_Y + 24 : 50;
    const p = project3D(0, starY, 0);
    if (!p) return;

    ctx.save();
    ctx.translate(p.sx, p.sy);
    ctx.globalCompositeOperation = 'lighter';
    const rayCount = 6;
    const raySprite = getGlowSprite(theme.starGlow, 128, false);
    const len = Math.max(state.width, state.height) * 0.62;
    const baseAlpha = (0.055 + state.auroraPulse * 0.065 + state.musicPulse * 0.025) * state.bloomMultiplier;

    for (let i = 0; i < rayCount; i++) {
      const spread = ((i / (rayCount - 1)) - 0.5) * 1.38 + Math.sin(t * 0.26 + i * 1.3) * 0.07;
      const angle = Math.PI * 0.5 + spread;
      const beamW = 54 + 28 * Math.sin(t * 0.55 + i * 2.1);

      ctx.save();
      ctx.rotate(angle);
      ctx.globalAlpha = Math.min(0.28, baseAlpha * (0.75 + 0.3 * Math.sin(t * 0.7 + i)));
      ctx.drawImage(raySprite, -len * 0.05, -beamW, len * 1.05, beamW * 2);
      ctx.restore();
    }
    ctx.restore();
  }

  function updateAndDrawShootingStars() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= st.decay;
      if (st.life <= 0) { shootingStars.splice(i, 1); continue; }

      const norm = Math.hypot(st.vx, st.vy) || 1;
      const tailX = st.x - (st.vx / norm) * st.len * st.life;
      const tailY = st.y - (st.vy / norm) * st.len * st.life;

      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, hexWithAlpha('#ffffff', st.life));
      grad.addColorStop(0.28, hexWithAlpha(st.color, st.life * 0.72));
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2 * st.life;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      const head = getGlowSprite(st.color, 32, true);
      const sz = 14 * st.life;
      ctx.drawImage(head, st.x - sz / 2, st.y - sz / 2, sz, sz);
    }
    ctx.restore();
  }

  // Rich Multi-Layer Alpine Mountains, Snow-Draped Pine Forests, Nordic Village & Snowy Chapel!
  function drawAlpineHorizon(theme, horizonY, t) {
    if (!state.layers.village) return;
    const w = state.width;

    // 1. Far Snow-Capped Glacier Range with Silvery Moonlit Snow Ridges
    const farPeaks = [
      [0.0, 62], [0.09, 134], [0.18, 86], [0.29, 148],
      [0.42, 72], [0.56, 132], [0.71, 152], [0.84, 98], [0.94, 138], [1.0, 74]
    ];
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    farPeaks.forEach(([fx, fh]) => ctx.lineTo(fx * w, horizonY - fh));
    ctx.lineTo(w, horizonY);
    ctx.closePath();
    ctx.fillStyle = theme.mountainFar;
    ctx.fill();

    // Moonlit snowy ridge highlight along far peaks
    ctx.strokeStyle = theme.snowRidge;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    farPeaks.forEach(([fx, fh], idx) => {
      if (idx === 0) ctx.moveTo(fx * w, horizonY - fh);
      else ctx.lineTo(fx * w, horizonY - fh);
    });
    ctx.stroke();

    // 2. Mid-Ground Misty Foothills
    const midPeaks = [
      [0.0, 38], [0.12, 82], [0.24, 48], [0.37, 88],
      [0.52, 34], [0.68, 84], [0.81, 56], [0.92, 78], [1.0, 40]
    ];
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    midPeaks.forEach(([fx, fh]) => ctx.lineTo(fx * w, horizonY - fh));
    ctx.lineTo(w, horizonY);
    ctx.closePath();
    ctx.fillStyle = theme.mountainMid;
    ctx.fill();

    // 3. Snow-Draped Evergreen Pine Forest Groves on Left & Right Shores
    for (let i = 0; i < forestTrees.length; i++) {
      const ft = forestTrees[i];
      const tx = ft.nx * w;
      const base = horizonY + 2;
      ctx.fillStyle = ft.layer === 0 ? theme.mountainNear : theme.forestTint;
      // 3-tier pine silhouette
      for (let tier = 0; tier < 3; tier++) {
        const ty = base - ft.h * (0.28 + tier * 0.26);
        const tw = ft.w * (1 - tier * 0.24);
        const th = ft.h * 0.44;
        ctx.beginPath();
        ctx.moveTo(tx, ty - th);
        ctx.lineTo(tx - tw, ty);
        ctx.lineTo(tx + tw, ty);
        ctx.closePath();
        ctx.fill();
      }
      // Frost snow dust on top of near pine trees
      if (ft.layer === 1) {
        ctx.strokeStyle = 'rgba(220, 240, 255, 0.22)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(tx - ft.w * 0.42, base - ft.h * 0.72);
        ctx.lineTo(tx, base - ft.h * 1.0);
        ctx.lineTo(tx + ft.w * 0.42, base - ft.h * 0.72);
        ctx.stroke();
      }
    }

    // 4. Detailed Nordic Wooden Chalets, Snowy Chapel Spire, Streetlamps & Chimney Smoke
    const winGlow = getGlowSprite(theme.windowGlow, 32, false);
    for (let i = 0; i < villageHouses.length; i++) {
      const vh = villageHouses[i];
      const hx = vh.nx * w;
      const hy = horizonY + 1;
      const flicker = 0.8 + 0.2 * Math.sin(t * 2.1 + vh.phase);

      // Cottage / Chapel Main Body
      ctx.fillStyle = 'rgba(6, 10, 20, 0.95)';
      ctx.fillRect(hx - vh.w / 2, hy - vh.h, vh.w, vh.h);

      if (vh.isChapel) {
        // Tall Gothic Snowy Bell-Tower Spire!
        ctx.beginPath();
        ctx.moveTo(hx - vh.w * 0.44, hy - vh.h);
        ctx.lineTo(hx, hy - vh.h - vh.roofH * 1.45);
        ctx.lineTo(hx + vh.w * 0.44, hy - vh.h);
        ctx.closePath();
        ctx.fill();

        // Tiny glowing star/cross on steeple tip
        ctx.strokeStyle = hexWithAlpha(theme.starGlow, 0.85);
        ctx.lineWidth = 1.2;
        const tipY = hy - vh.h - vh.roofH * 1.45;
        ctx.beginPath();
        ctx.moveTo(hx, tipY - 7);
        ctx.lineTo(hx, tipY);
        ctx.moveTo(hx - 3, tipY - 4.5);
        ctx.lineTo(hx + 3, tipY - 4.5);
        ctx.stroke();

        // Warm stained-glass rose window
        ctx.fillStyle = hexWithAlpha(theme.windowGlow, 0.95 * flicker);
        ctx.beginPath();
        ctx.arc(hx, hy - vh.h * 0.68, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.42 * flicker;
        ctx.drawImage(winGlow, hx - 16, hy - vh.h * 0.68 - 16, 32, 32);
        ctx.restore();

        // Arched glowing sanctuary windows
        [-6, 6].forEach((ox) => {
          ctx.fillStyle = hexWithAlpha(theme.windowGlow, 0.9 * flicker);
          ctx.fillRect(hx + ox - 2, hy - 14, 4, 8);
        });
      } else {
        // Pitched snow-draped chalet roof
        ctx.beginPath();
        ctx.moveTo(hx - vh.w / 2 - 3, hy - vh.h);
        ctx.lineTo(hx, hy - vh.h - vh.roofH);
        ctx.lineTo(hx + vh.w / 2 + 3, hy - vh.h);
        ctx.closePath();
        ctx.fill();

        // Crisp snow line along roof ridge
        ctx.strokeStyle = 'rgba(225, 242, 255, 0.42)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(hx - vh.w / 2 - 2, hy - vh.h);
        ctx.lineTo(hx, hy - vh.h - vh.roofH);
        ctx.lineTo(hx + vh.w / 2 + 2, hy - vh.h);
        ctx.stroke();

        // Stone chimney emitting curling winter woodsmoke!
        if (vh.chimney) {
          const cx = hx + vh.w * 0.24;
          const cy = hy - vh.h - vh.roofH * 0.65;
          ctx.fillStyle = 'rgba(14, 18, 30, 0.95)';
          ctx.fillRect(cx - 2.5, cy - 6, 5, 9);

          if (!prefersReducedMotion && Math.random() < 0.08) {
            chimneySmoke.push({
              x: cx, y: cy - 7,
              vx: 0.14 + Math.random() * 0.14,
              vy: -0.25 - Math.random() * 0.2,
              r: 2.2,
              life: 1
            });
          }
        }

        // Illuminated mullioned cottage windows + lake glint reflections
        for (let k = 0; k < vh.windows; k++) {
          const wx = hx - vh.w * 0.28 + k * (vh.w * 0.56 / Math.max(1, vh.windows - 1));
          const wy = hy - vh.h * 0.56;
          ctx.fillStyle = hexWithAlpha(theme.windowGlow, 0.92 * flicker);
          ctx.fillRect(wx - 2.4, wy - 2.4, 4.8, 5.2);

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.36 * flicker;
          ctx.drawImage(winGlow, wx - 12, wy - 12, 24, 24);
          if (state.layers.mirror) {
            ctx.globalAlpha = 0.22 * flicker;
            ctx.drawImage(winGlow, wx - 8, horizonY + 4, 16, 28);
          }
          ctx.restore();
        }
      }

      // Vintage glowing streetlamp beside cottage
      if (vh.lamp) {
        const lx = hx + vh.w * 0.5 + 9;
        ctx.strokeStyle = 'rgba(20, 26, 40, 0.95)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(lx, hy);
        ctx.lineTo(lx, hy - 14);
        ctx.stroke();

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.62 * flicker;
        ctx.drawImage(winGlow, lx - 10, hy - 24, 20, 20);
        ctx.restore();
      }
    }

    // Update & draw gentle curling chimney smoke wisps
    for (let i = chimneySmoke.length - 1; i >= 0; i--) {
      const sm = chimneySmoke[i];
      sm.x += sm.vx + Math.sin(t + i) * 0.08;
      sm.y += sm.vy;
      sm.r += 0.08;
      sm.life -= 0.012;
      if (sm.life <= 0) { chimneySmoke.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(215, 230, 248, ${(sm.life * 0.16).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawFrozenLake(theme, t) {
    const { width: w, height: h } = state;
    const baseProj = project3D(0, TRUNK_BOTTOM_Y, 0);
    const usePhotoBg = hasRealValleyBg();
    const horizonY = usePhotoBg
      ? h * 0.685
      : (baseProj ? Math.min(h * 0.85, Math.max(h * 0.68, baseProj.sy - 8)) : h * 0.78);

    if (!usePhotoBg) {
      drawAlpineHorizon(theme, horizonY, t);
      const lakeGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      lakeGrad.addColorStop(0, theme.lakeTint);
      lakeGrad.addColorStop(1, theme.skyTop);
      ctx.fillStyle = lakeGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);
    }

    const poolY = baseProj ? baseProj.sy : h * 0.8;
    const sc = baseProj ? baseProj.scale : 0.8;

    // 1. Subtle drifting nocturnal winter lake mist (weaves foreground tree seamlessly into mountain valley!)
    ctx.save();
    for (let m = 0; m < 4; m++) {
      const mx = w * (0.18 + m * 0.22) + Math.sin(t * 0.16 + m * 1.9) * 55;
      const my = horizonY + 12 + (m % 2) * 20;
      const mistSpr = getGlowSprite('#a8c8e8', 128, false);
      ctx.globalAlpha = 0.085;
      ctx.drawImage(mistSpr, mx - 240, my - 46, 480, 92);
    }
    ctx.restore();

    // 2. Sculpted Moonlit Snow Peninsula / Frosted Island Mound under the Tree & Train (eliminates "pasted-on" float!)
    if (state.mode === 'tree' && baseProj) {
      ctx.save();
      const islandW = 295 * sc;
      const islandH = 56 * sc;
      const snowGrad = ctx.createRadialGradient(baseProj.sx, poolY - 4 * sc, 12 * sc, baseProj.sx, poolY + 4 * sc, islandW);
      snowGrad.addColorStop(0.0, 'rgba(182, 204, 226, 0.42)');
      snowGrad.addColorStop(0.48, 'rgba(124, 152, 184, 0.24)');
      snowGrad.addColorStop(0.82, 'rgba(42, 64, 96, 0.12)');
      snowGrad.addColorStop(1.0, 'rgba(12, 22, 40, 0)');
      ctx.fillStyle = snowGrad;
      ctx.beginPath();
      ctx.ellipse(baseProj.sx, poolY + 2 * sc, islandW, islandH, 0, 0, Math.PI * 2);
      ctx.fill();

      // Deep realistic Ambient-Occlusion Ground Shadow beneath tree canopy, trunk & gifts!
      const aoShadow = ctx.createRadialGradient(baseProj.sx, poolY + 2 * sc, 14 * sc, baseProj.sx, poolY + 2 * sc, 195 * sc);
      aoShadow.addColorStop(0.0, 'rgba(2, 6, 14, 0.72)');
      aoShadow.addColorStop(0.55, 'rgba(4, 10, 22, 0.42)');
      aoShadow.addColorStop(1.0, 'rgba(4, 10, 22, 0)');
      ctx.fillStyle = aoShadow;
      ctx.beginPath();
      ctx.ellipse(baseProj.sx, poolY + 2 * sc, 195 * sc, 42 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Warm golden candlelight bounce spill radiating from the Christmas tree onto surrounding snow & ice!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const mist = ctx.createRadialGradient(w * 0.5, poolY, 10, w * 0.5, poolY, w * 0.32);
    mist.addColorStop(0, hexWithAlpha(theme.starGlow, (0.2 + state.musicPulse * 0.08) * state.bloomMultiplier));
    mist.addColorStop(0.5, hexWithAlpha(theme.ribbonA, 0.07 * state.bloomMultiplier));
    mist.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mist;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, poolY + 4, w * 0.34, 68 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (state.layers.mirror) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 14; i++) {
        const frac = i / 14;
        const ry = poolY - 6 + Math.pow(frac, 1.3) * (h - poolY + 8);
        const halfW = (1 - frac * 0.48) * 190 * state.zoom + Math.sin(t * 1.4 + i) * 12;
        const shimmer = (0.032 + 0.038 * Math.sin(t * 2.2 + i * 1.7)) * (1 - frac * 0.72);
        ctx.fillStyle = hexWithAlpha(theme.ribbonA, shimmer);
        ctx.fillRect(w * 0.5 - halfW + Math.sin(t + i) * 9, ry, halfW * 2, 1.3);
      }
      ctx.restore();
    }

    return horizonY;
  }

  // =============================
  // 9. Sculpted Tall Trunk & Dense Tree Core
  // =============================
  function drawTallSculptedTrunkAndCore(theme) {
    if (state.mode !== 'tree') return;

    // 1. Long, Prominent 3D Sculpted Wooden Bark Trunk!
    const topP = project3D(0, TREE_BASE_Y + 42, 0);
    const midP = project3D(0, (TREE_BASE_Y + TRUNK_BOTTOM_Y) * 0.5, 0);
    const botP = project3D(0, TRUNK_BOTTOM_Y, 0);
    if (topP && botP && midP) {
      const topHalfW = 24 * topP.scale;
      const botHalfW = 36 * botP.scale;
      const rootFlareW = 46 * botP.scale;

      ctx.save();
      // Main wooden cylinder gradient (3D shaded bark with warm golden edge bounce light!)
      const trunkGrad = ctx.createLinearGradient(botP.sx - botHalfW, 0, botP.sx + botHalfW, 0);
      trunkGrad.addColorStop(0.0, '#2c190e');
      trunkGrad.addColorStop(0.28, '#5a351f');
      trunkGrad.addColorStop(0.55, '#734529');
      trunkGrad.addColorStop(0.84, '#462715');
      trunkGrad.addColorStop(1.0, '#8a5d36'); // warm rim reflection from gifts/train

      ctx.beginPath();
      ctx.moveTo(topP.sx - topHalfW, topP.sy);
      ctx.lineTo(topP.sx + topHalfW, topP.sy);
      ctx.quadraticCurveTo(midP.sx + botHalfW * 0.85, midP.sy + 14 * midP.scale, botP.sx + rootFlareW, botP.sy + 3 * botP.scale);
      ctx.quadraticCurveTo(botP.sx, botP.sy + 10 * botP.scale, botP.sx - rootFlareW, botP.sy + 3 * botP.scale);
      ctx.quadraticCurveTo(midP.sx - botHalfW * 0.85, midP.sy + 14 * midP.scale, topP.sx - topHalfW, topP.sy);
      ctx.closePath();
      ctx.fillStyle = trunkGrad;
      ctx.fill();

      // Subtle vertical wood-bark ridges rotating gently with rotY
      ctx.strokeStyle = 'rgba(26, 13, 6, 0.45)';
      ctx.lineWidth = Math.max(1.0, 1.6 * midP.scale);
      for (let b = -3; b <= 3; b++) {
        const offsetFrac = Math.sin(b * 0.42 + state.rotY * 0.8) * 0.82;
        ctx.beginPath();
        ctx.moveTo(topP.sx + topHalfW * offsetFrac, topP.sy);
        ctx.lineTo(botP.sx + botHalfW * offsetFrac, botP.sy);
        ctx.stroke();
      }

      // Soft snow mound nestled around the trunk roots
      const snowMound = ctx.createRadialGradient(botP.sx, botP.sy + 4 * botP.scale, 6, botP.sx, botP.sy + 6 * botP.scale, rootFlareW * 2.1);
      snowMound.addColorStop(0, 'rgba(225, 240, 255, 0.34)');
      snowMound.addColorStop(0.6, 'rgba(180, 210, 240, 0.12)');
      snowMound.addColorStop(1, 'rgba(180, 210, 240, 0)');
      ctx.fillStyle = snowMound;
      ctx.beginPath();
      ctx.ellipse(botP.sx, botP.sy + 4 * botP.scale, rootFlareW * 2.1, 16 * botP.scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Dense Dark-Pine Inner Core Silhouette (eliminates empty see-through gaps between needles!)
    const tipP = project3D(0, TREE_TOP_Y - 10, 0);
    const baseL = project3D(-TREE_MAX_R * 0.84, TREE_BASE_Y + 4, 0);
    const baseR = project3D(TREE_MAX_R * 0.84, TREE_BASE_Y + 4, 0);
    if (tipP && baseL && baseR) {
      ctx.save();
      const coreGrad = ctx.createLinearGradient(tipP.sx, tipP.sy, tipP.sx, baseL.sy);
      coreGrad.addColorStop(0, hexWithAlpha(theme.foliageShades[1], 0.82));
      coreGrad.addColorStop(0.45, hexWithAlpha(theme.foliageCore, 0.92));
      coreGrad.addColorStop(1, hexWithAlpha(theme.foliageCore, 0.88));
      ctx.beginPath();
      ctx.moveTo(tipP.sx, tipP.sy);
      ctx.lineTo(baseR.sx, baseR.sy);
      ctx.quadraticCurveTo(tipP.sx, baseL.sy + 26 * baseL.scale, baseL.sx, baseL.sy);
      ctx.closePath();
      ctx.fillStyle = coreGrad;
      ctx.fill();
      ctx.restore();
    }
  }

  // Draw Hanging 3D Gilded Photo Ornament Frame on the Tree!
  function drawPhotoOrnament(photo, theme, t) {
    const p = photo._screen;
    if (!p) return;
    const isHovered = state.hoveredPhoto === photo;
    const targetScale = isHovered ? 1.24 : 1.0;
    photo.hoverScale += (targetScale - photo.hoverScale) * 0.16;

    const depthFade = Math.max(0.32, Math.min(1, 1 - p.z / 760));
    const frameW = 54 * p.scale * photo.hoverScale;
    const frameH = 62 * p.scale * photo.hoverScale;
    const pad = 4.2 * p.scale * photo.hoverScale;
    const bottomPad = 11 * p.scale * photo.hoverScale;
    const sway = Math.sin(t * 1.4 + photo.phase) * 0.04;

    ctx.save();
    ctx.translate(p.sx, p.sy);
    ctx.rotate(photo.tilt + sway);

    // Warm golden glow behind the hanging photo frame
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const aura = getGlowSprite(theme.starGlow, 64, false);
    const glowSize = frameW * (isHovered ? 3.2 : 2.15);
    ctx.globalAlpha = (isHovered ? 0.72 : 0.36) * depthFade * Math.min(1.25, state.bloomMultiplier);
    ctx.drawImage(aura, -glowSize * 0.5, -glowSize * 0.5, glowSize, glowSize);
    ctx.restore();

    // Hanging golden ribbon loop at top center
    ctx.strokeStyle = hexWithAlpha(theme.starGlow, 0.9 * depthFade);
    ctx.lineWidth = Math.max(1.0, 1.5 * p.scale);
    ctx.beginPath();
    ctx.arc(0, -frameH * 0.5 - 3.5 * p.scale, 3.8 * p.scale, 0, Math.PI * 2);
    ctx.stroke();

    // Drop shadow for crisp separation against pine needles
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 12 * p.scale;
    ctx.shadowOffsetY = 4 * p.scale;

    // Cream Polaroid / Vintage Gilded Frame Backing
    ctx.fillStyle = `rgba(252, 246, 234, ${(0.95 * depthFade).toFixed(2)})`;
    ctx.strokeStyle = isHovered ? '#ffffff' : hexWithAlpha(theme.starGlow, 0.92 * depthFade);
    ctx.lineWidth = Math.max(1.2, (isHovered ? 2.4 : 1.7) * p.scale);
    ctx.beginPath();
    ctx.roundRect(-frameW * 0.5, -frameH * 0.5, frameW, frameH, 4.5 * p.scale);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Photo Image inside the frame (cover-cropped)
    const imgX = -frameW * 0.5 + pad;
    const imgY = -frameH * 0.5 + pad;
    const imgW = frameW - pad * 2;
    const imgH = frameH - pad - bottomPad;

    if (photo.img && photo.img.complete && photo.img.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgW, imgH, 2.2 * p.scale);
      ctx.clip();

      const iw = photo.img.naturalWidth;
      const ih = photo.img.naturalHeight;
      const scaleCover = Math.max(imgW / iw, imgH / ih);
      const dw = iw * scaleCover;
      const dh = ih * scaleCover;
      ctx.globalAlpha = Math.max(0.45, depthFade);
      ctx.drawImage(photo.img, imgX + (imgW - dw) * 0.5, imgY + (imgH - dh) * 0.5, dw, dh);
      ctx.restore();
    }

    // Subtle glass sheen across photo corner
    const sheen = ctx.createLinearGradient(imgX, imgY, imgX + imgW, imgY + imgH);
    sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
    sheen.addColorStop(0.4, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    // Tiny golden ornament dot on bottom border
    ctx.fillStyle = hexWithAlpha(theme.starGlow, 0.8 * depthFade);
    ctx.beginPath();
    ctx.arc(0, frameH * 0.5 - bottomPad * 0.48, 1.7 * p.scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawSpiralThreads(theme, t) {
    if (state.mode !== 'tree') return;
    const strands = [
      { nodes: ribbonNodesA, col: theme.ribbonA },
      { nodes: ribbonNodesB, col: theme.ribbonB }
    ];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    strands.forEach(({ nodes, col }, sIdx) => {
      for (let i = 1; i < nodes.length; i++) {
        const p0 = nodes[i - 1]._proj;
        const p1 = nodes[i]._proj;
        if (!p0 || !p1) continue;
        const depthAlpha = Math.max(0.08, Math.min(0.48, 0.38 - (p1.z / 800) * 0.45));
        const flow = state.lightShow === 'spiral'
          ? (0.45 + 0.55 * Math.sin(t * 7.0 - nodes[i].u * 22 + sIdx * Math.PI))
          : 0.78;
        ctx.strokeStyle = hexWithAlpha(col, depthAlpha * flow * Math.min(1.3, state.bloomMultiplier));
        ctx.lineWidth = Math.max(0.8, 1.75 * p1.scale);
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
    });
    ctx.restore();
  }

  function drawCrystalFilaments(theme) {
    if (state.mode !== 'crystal') return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';

    const drawSeg = (ax, ay, az, bx, by, bz, alpha, width) => {
      const p1 = project3D(ax, ay + 50, az);
      const p2 = project3D(bx, by + 50, bz);
      if (!p1 || !p2) return;
      ctx.strokeStyle = hexWithAlpha(theme.crystalTint, alpha);
      ctx.lineWidth = Math.max(0.8, width * p1.scale);
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();
    };

    const branchOrigins = [82, 144, 198];
    const branchLens = [82, 68, 44];

    for (let arm = 0; arm < 6; arm++) {
      const a = (arm * Math.PI) / 3 + Math.PI / 6;
      const nextA = a + Math.PI / 3;
      const ca = Math.cos(a), sa = Math.sin(a);
      const cna = Math.cos(nextA), sna = Math.sin(nextA);

      drawSeg(0, 0, 0, ca * 256, sa * 256, 0, 0.45, 2.2);
      drawSeg(ca * 64, sa * 64, 0, cna * 64, sna * 64, 0, 0.36, 1.5);
      drawSeg(ca * 118, sa * 118, 0, cna * 118, sna * 118, 0, 0.26, 1.2);

      for (let t = 0; t < branchOrigins.length; t++) {
        const ox = ca * branchOrigins[t];
        const oy = sa * branchOrigins[t];
        const len = branchLens[t];
        const aL = a + Math.PI / 3;
        const aR = a - Math.PI / 3;
        drawSeg(ox, oy, 0, ox + Math.cos(aL) * len, oy + Math.sin(aL) * len, 0, 0.36, 1.4);
        drawSeg(ox, oy, 0, ox + Math.cos(aR) * len, oy + Math.sin(aR) * len, 0, 0.36, 1.4);
      }
    }
    ctx.restore();
  }

  // Realistic 3D Circular Track with Radial Wooden Sleepers & Snow-Dusted Steel Rails
  function drawTrainTrack(theme) {
    if (!state.layers.train || state.mode !== 'tree') return;
    ctx.save();
    const trackY = TRUNK_BOTTOM_Y;

    // 1. Radial dark timber sleepers around the track
    const tieCount = 56;
    for (let i = 0; i < tieCount; i++) {
      const a = (i / tieCount) * Math.PI * 2;
      const pIn = project3D(Math.cos(a) * (TRAIN_TRACK_R - 14), trackY, Math.sin(a) * (TRAIN_TRACK_R - 14));
      const pOut = project3D(Math.cos(a) * (TRAIN_TRACK_R + 14), trackY, Math.sin(a) * (TRAIN_TRACK_R + 14));
      if (!pIn || !pOut) continue;
      ctx.strokeStyle = 'rgba(42, 26, 16, 0.72)';
      ctx.lineWidth = Math.max(1.8, 3.2 * pIn.scale);
      ctx.beginPath();
      ctx.moveTo(pIn.sx, pIn.sy);
      ctx.lineTo(pOut.sx, pOut.sy);
      ctx.stroke();
    }

    // 2. Twin metallic steel/brass rails with moonlit specular glint
    const steps = 72;
    for (const offset of [-9, 9]) {
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const r = TRAIN_TRACK_R + offset;
        const p = project3D(Math.cos(a) * r, trackY + 1, Math.sin(a) * r);
        if (!p) continue;
        if (!started) { ctx.moveTo(p.sx, p.sy); started = true; }
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = 'rgba(180, 200, 224, 0.45)';
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.strokeStyle = hexWithAlpha(theme.starGlow, 0.34);
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // 9B. TRUE 3D PERSPECTIVE STEAM LOCOMOTIVE & COACHES (NO-SLIP v=Rω + SLIDER-CRANK!)
  // =========================================================================
  function buildCarFrame3D(angleCenter) {
    const trackY = TRUNK_BOTTOM_Y;
    const cx = Math.cos(angleCenter) * TRAIN_TRACK_R;
    const cz = Math.sin(angleCenter) * TRAIN_TRACK_R;
    // Unit tangent along forward motion (increasing track angle -> (-sin, 0, cos))
    const fwdX = -Math.sin(angleCenter);
    const fwdZ = Math.cos(angleCenter);
    // Outward radial right vector (cos, 0, sin)
    const outX = Math.cos(angleCenter);
    const outZ = Math.sin(angleCenter);

    // Map car-local (lx = along length, ly = height above rail, lz = across track width) -> 3D projected screen pt!
    const pt = (lx, ly, lz) => project3D(
      cx + fwdX * lx + outX * lz,
      trackY + ly,
      cz + fwdZ * lx + outZ * lz
    );
    return { pt, cx, cz, fwdX, fwdZ, outX, outZ };
  }

  function draw3DBoxPart(pt, x0, x1, y0, y1, z0, z1, baseCol, trimCol = null, winSpec = null) {
    const c = [
      pt(x0, y0, z0), pt(x1, y0, z0), pt(x1, y1, z0), pt(x0, y1, z0),
      pt(x0, y0, z1), pt(x1, y0, z1), pt(x1, y1, z1), pt(x0, y1, z1)
    ];
    if (c.some(p => !p)) return;

    const faces = [
      { idx: [0, 1, 2, 3], shade: 0.72, side: 'inner' },
      { idx: [4, 5, 6, 7], shade: 1.04, side: 'outer' },
      { idx: [0, 3, 7, 4], shade: 0.65, side: 'rear' },
      { idx: [1, 2, 6, 5], shade: 0.95, side: 'front' },
      { idx: [2, 3, 7, 6], shade: 1.24, side: 'roof' }
    ];

    const sorted = faces
      .map(f => ({ ...f, avgZ: f.idx.reduce((s, i) => s + c[i].z, 0) / 4 }))
      .sort((a, b) => b.avgZ - a.avgZ);

    sorted.forEach(f => {
      const pts = f.idx.map(i => c[i]);
      ctx.beginPath();
      ctx.moveTo(pts[0].sx, pts[0].sy);
      for (let k = 1; k < 4; k++) ctx.lineTo(pts[k].sx, pts[k].sy);
      ctx.closePath();

      if (f.side === 'roof' && winSpec?.snowRoof) {
        ctx.fillStyle = 'rgba(222, 238, 252, 0.92)';
      } else {
        ctx.fillStyle = shadeHex(baseCol, f.shade);
      }
      ctx.fill();

      if (trimCol) {
        ctx.strokeStyle = trimCol;
        ctx.lineWidth = Math.max(0.7, 1.05 * pts[0].scale);
        ctx.stroke();
      }

      // Project warm illuminated 3D perspective windows onto outer/inner carriage sides!
      if (winSpec && (f.side === 'outer' || f.side === 'inner')) {
        const zFace = f.side === 'outer' ? z1 + 0.3 : z0 - 0.3;
        const count = winSpec.count || 3;
        const len = x1 - x0;
        const padX = len * 0.12;
        const step = (len - padX * 2) / count;
        const wLen = step * 0.68;
        const wy0 = y0 + (y1 - y0) * 0.34;
        const wy1 = y0 + (y1 - y0) * 0.82;
        for (let k = 0; k < count; k++) {
          const wx0 = x0 + padX + k * step + step * 0.16;
          const wx1 = wx0 + wLen;
          const wp = [pt(wx0, wy0, zFace), pt(wx1, wy0, zFace), pt(wx1, wy1, zFace), pt(wx0, wy1, zFace)];
          if (wp.some(p => !p)) continue;
          const wg = ctx.createLinearGradient(wp[0].sx, wp[0].sy, wp[2].sx, wp[2].sy);
          wg.addColorStop(0, '#fff7cf');
          wg.addColorStop(0.6, '#ffcf6b');
          wg.addColorStop(1, '#e69432');
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.moveTo(wp[0].sx, wp[0].sy);
          ctx.lineTo(wp[1].sx, wp[1].sy);
          ctx.lineTo(wp[2].sx, wp[2].sy);
          ctx.lineTo(wp[3].sx, wp[3].sy);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#5c3118';
          ctx.lineWidth = Math.max(0.6, 0.9 * wp[0].scale);
          ctx.stroke();
        }
      }
    });
  }

  // Draws a True 3D Spoked Train Wheel with No-Slip Rolling Rotation (v = Rω)!
  function draw3DWheel(pt, lx, ly, lz, radius, wheelAngle, isDriver) {
    const center = pt(lx, ly, lz);
    if (!center) return;
    const segs = 14;
    const rimPts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const rp = pt(lx + Math.cos(a) * radius, ly + Math.sin(a) * radius, lz);
      if (rp) rimPts.push(rp);
    }
    if (rimPts.length < 6) return;

    ctx.save();
    ctx.beginPath();
    rimPts.forEach((rp, idx) => {
      if (idx === 0) ctx.moveTo(rp.sx, rp.sy);
      else ctx.lineTo(rp.sx, rp.sy);
    });
    ctx.closePath();
    ctx.fillStyle = '#1b1f2c';
    ctx.fill();
    ctx.strokeStyle = isDriver ? '#f2c96b' : '#b8c4d4';
    ctx.lineWidth = Math.max(1.2, (isDriver ? 2.1 : 1.5) * center.scale);
    ctx.stroke();

    // Rotating 3D spokes strictly locked to exact no-slip rolling angle!
    const spokeCount = isDriver ? 6 : 4;
    ctx.strokeStyle = isDriver ? '#d93848' : '#d4af37';
    ctx.lineWidth = Math.max(0.8, 1.2 * center.scale);
    for (let k = 0; k < spokeCount; k++) {
      const a = wheelAngle + (k * Math.PI * 2) / spokeCount;
      const sp = pt(lx + Math.cos(a) * radius * 0.88, ly + Math.sin(a) * radius * 0.88, lz);
      if (!sp) continue;
      ctx.beginPath();
      ctx.moveTo(center.sx, center.sy);
      ctx.lineTo(sp.sx, sp.sy);
      ctx.stroke();
    }

    // Center brass axle hub
    ctx.fillStyle = '#fff0b8';
    ctx.beginPath();
    ctx.arc(center.sx, center.sy, Math.max(1.4, 2.2 * center.scale), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draws True 3D Perspective Polar Express Steam Locomotive OR Passenger Coach on the Curved Track!
  function drawTrainCarriage(car, theme) {
    const frame = buildCarFrame3D(car.trackAngle);
    const { pt } = frame;
    const centerP = pt(0, 14, 0);
    if (!centerP) return;
    const sc = centerP.scale;
    const wheelAng = state.trainWheelAngle;

    // Ground AO contact shadow projected strictly along the 3D rail chord
    const sF = pt(car.isEngine ? 38 : 30, 0, 0);
    const sR = pt(car.isEngine ? -36 : -30, 0, 0);
    if (sF && sR) {
      ctx.save();
      ctx.strokeStyle = 'rgba(2, 6, 15, 0.62)';
      ctx.lineWidth = Math.max(10, 22 * sc);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sR.sx, sR.sy + 2 * sc);
      ctx.lineTo(sF.sx, sF.sy + 2 * sc);
      ctx.stroke();
      ctx.restore();
    }

    // Warm golden glow pooling on snow around the carriage
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const aura = getGlowSprite(car.isEngine ? theme.starGlow : '#ffbe55', 64, false);
    ctx.globalAlpha = (car.isEngine ? 0.44 : 0.3) * state.bloomMultiplier;
    ctx.drawImage(aura, centerP.sx - 68 * sc, centerP.sy - 46 * sc, 136 * sc, 92 * sc);
    ctx.restore();

    const halfW = 13.5;

    if (car.isEngine) {
      // === TRUE 3D PERSPECTIVE STEAM LOCOMOTIVE ===
      // 1. Volumetric 3D Brass Headlamp Cone projected forward along the curved track!
      const lampP = pt(41, 25, 0);
      const beamEndL = pt(155, 42, -26);
      const beamEndR = pt(155, 2, 26);
      if (lampP && beamEndL && beamEndR) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const bg = ctx.createLinearGradient(lampP.sx, lampP.sy, (beamEndL.sx + beamEndR.sx) * 0.5, (beamEndL.sy + beamEndR.sy) * 0.5);
        bg.addColorStop(0, hexWithAlpha('#fff5cc', 0.6 * state.bloomMultiplier));
        bg.addColorStop(0.45, hexWithAlpha('#ffd685', 0.22 * state.bloomMultiplier));
        bg.addColorStop(1, 'rgba(255,214,133,0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(lampP.sx, lampP.sy);
        ctx.lineTo(beamEndL.sx, beamEndL.sy);
        ctx.lineTo(beamEndR.sx, beamEndR.sy);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 2. Determine which side (inner z=-halfW or outer z=+halfW) faces the viewer for proper depth sort!
      const outerRef = pt(0, 10, halfW);
      const innerRef = pt(0, 10, -halfW);
      const outerInFront = outerRef && innerRef ? outerRef.z < innerRef.z : true;
      const farZ = outerInFront ? -halfW : halfW;
      const nearZ = outerInFront ? halfW : -halfW;

      // Far-side wheels first
      draw3DWheel(pt, -16, 10, farZ, 10, wheelAng, true);
      draw3DWheel(pt, 6, 10, farZ, 10, wheelAng, true);
      draw3DWheel(pt, 28, 7, farZ, 7, wheelAng * (10 / 7), false);

      // Heavy iron undercarriage chassis + 3D Cowcatcher Wedge at the very front!
      draw3DBoxPart(pt, -34, 38, 7, 14, -halfW + 1, halfW - 1, '#1c2130', '#545e75');
      const cowTip = pt(50, 4, 0);
      const cowL = pt(38, 12, -halfW + 1);
      const cowR = pt(38, 12, halfW - 1);
      const cowBL = pt(38, 4, -halfW + 1);
      const cowBR = pt(38, 4, halfW - 1);
      if (cowTip && cowL && cowR && cowBL && cowBR) {
        ctx.fillStyle = '#2a3042';
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = Math.max(0.8, 1.1 * sc);
        [[cowL, cowTip, cowBL], [cowR, cowTip, cowBR], [cowL, cowR, cowTip]].forEach((tri) => {
          ctx.beginPath();
          ctx.moveTo(tri[0].sx, tri[0].sy);
          ctx.lineTo(tri[1].sx, tri[1].sy);
          ctx.lineTo(tri[2].sx, tri[2].sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
      }

      // 3D Crimson Engineer Cab with glowing arched windows & snow-frosted roof
      draw3DBoxPart(pt, -35, -6, 13, 46, -halfW, halfW, '#a81c2f', '#f0c869', { count: 1, snowRoof: true });

      // 3D Cylindrical Crimson & Iron Boiler Barrel (true 8-segment 3D cylinder!)
      const bR = 11.5;
      const bCy = 25;
      const segs = 8;
      const boilerStrips = [];
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        const y0 = bCy + Math.sin(a0) * bR, z0 = Math.cos(a0) * bR;
        const y1 = bCy + Math.sin(a1) * bR, z1 = Math.cos(a1) * bR;
        const p00 = pt(-6, y0, z0), p10 = pt(39, y0, z0);
        const p11 = pt(39, y1, z1), p01 = pt(-6, y1, z1);
        if (!p00 || !p10 || !p11 || !p01) continue;
        const avgZ = (p00.z + p10.z + p11.z + p01.z) * 0.25;
        const shade = 0.65 + 0.55 * (0.5 + 0.5 * Math.sin((a0 + a1) * 0.5));
        boilerStrips.push({ pts: [p00, p10, p11, p01], avgZ, shade });
      }
      boilerStrips.sort((a, b) => b.avgZ - a.avgZ);
      boilerStrips.forEach((st) => {
        ctx.fillStyle = shadeHex('#b82034', st.shade);
        ctx.beginPath();
        ctx.moveTo(st.pts[0].sx, st.pts[0].sy);
        ctx.lineTo(st.pts[1].sx, st.pts[1].sy);
        ctx.lineTo(st.pts[2].sx, st.pts[2].sy);
        ctx.lineTo(st.pts[3].sx, st.pts[3].sy);
        ctx.closePath();
        ctx.fill();
      });

      // Polished Brass Boiler Bands wrapping around the 3D cylinder
      [2, 16, 28].forEach((bx) => {
        ctx.strokeStyle = '#f2cc6e';
        ctx.lineWidth = Math.max(1.2, 2.0 * sc);
        ctx.beginPath();
        for (let i = 0; i <= 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const bp = pt(bx, bCy + Math.sin(a) * (bR + 0.4), Math.cos(a) * (bR + 0.4));
          if (!bp) continue;
          if (i === 0) ctx.moveTo(bp.sx, bp.sy);
          else ctx.lineTo(bp.sx, bp.sy);
        }
        ctx.stroke();
      });

      // 3D Front Circular Dark-Iron Smokebox Door + Festive Evergreen Wreath + Glowing Brass Headlamp!
      const frontC = pt(39.5, bCy, 0);
      if (frontC) {
        ctx.fillStyle = '#1b202e';
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = Math.max(1.0, 1.6 * sc);
        ctx.beginPath();
        for (let i = 0; i <= 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const fp = pt(39.5, bCy + Math.sin(a) * bR, Math.cos(a) * bR);
          if (!fp) continue;
          if (i === 0) ctx.moveTo(fp.sx, fp.sy);
          else ctx.lineTo(fp.sx, fp.sy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Festive green wreath on front boiler nose + glowing brass headlamp above!
        const wr = 5.5 * sc;
        ctx.strokeStyle = '#2d8f58';
        ctx.lineWidth = Math.max(1.8, 2.6 * sc);
        ctx.beginPath();
        ctx.arc(frontC.sx, frontC.sy + 1 * sc, wr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#e63946';
        ctx.beginPath();
        ctx.arc(frontC.sx, frontC.sy - wr + 1 * sc, 2.4 * sc, 0, Math.PI * 2);
        ctx.fill();

        const hlP = pt(41, bCy + 9, 0);
        if (hlP) {
          ctx.fillStyle = '#fff9d6';
          ctx.beginPath();
          ctx.arc(hlP.sx, hlP.sy, 4.2 * sc, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3D Flared Smokestack + Golden Steam Dome on top of boiler
      draw3DBoxPart(pt, 26, 34, 34, 52, -4.5, 4.5, '#191e2a', '#f0c869');
      draw3DBoxPart(pt, 4, 14, 35, 43, -5, 5, '#e8be5a', '#fff0b8');

      // Near-side Driving & Leading Wheels (strict no-slip rolling!)
      draw3DWheel(pt, -16, 10, nearZ, 10, wheelAng, true);
      draw3DWheel(pt, 6, 10, nearZ, 10, wheelAng, true);
      draw3DWheel(pt, 28, 7, nearZ, 7, wheelAng * (10 / 7), false);

      // === REAL SLIDER-CRANK KINEMATICS ON LOCOMOTIVE SIDE: x(θ) = r*cos(θ) + l*sqrt(1 - (r/l)^2*sin^2(θ)) ===
      const rCrank = 5.4;
      const rodLen = 22.0;
      const pinRearX = -16 + Math.cos(wheelAng) * rCrank;
      const pinRearY = 10 + Math.sin(wheelAng) * rCrank;
      const pinLeadX = 6 + Math.cos(wheelAng) * rCrank;
      const pinLeadY = 10 + Math.sin(wheelAng) * rCrank;
      // Exact slider-crank crosshead displacement along horizontal piston axis (y = 10)!
      const sinT = Math.sin(wheelAng);
      const crossheadX = 6 + rCrank * Math.cos(wheelAng) + rodLen * Math.sqrt(Math.max(0.01, 1 - Math.pow(rCrank / rodLen, 2) * sinT * sinT));

      // Front Steam Cylinder housing (around x = 26..36, y = 7..14)
      draw3DBoxPart(pt, 27, 36, 6, 14, nearZ - 1, nearZ + 4, '#242a3a', '#d4af37');

      const pRearPin = pt(pinRearX, pinRearY, nearZ + (outerInFront ? 1.8 : -1.8));
      const pLeadPin = pt(pinLeadX, pinLeadY, nearZ + (outerInFront ? 1.8 : -1.8));
      const pCross = pt(crossheadX, 10, nearZ + (outerInFront ? 2.2 : -2.2));
      const pCyl = pt(34, 10, nearZ + (outerInFront ? 2.2 : -2.2));

      if (pRearPin && pLeadPin && pCross && pCyl) {
        ctx.save();
        ctx.lineCap = 'round';
        // Horizontal Coupling Side Rod (synchronizing the two coupled driving wheels!)
        ctx.strokeStyle = '#f5d98e';
        ctx.lineWidth = Math.max(2.0, 2.8 * sc);
        ctx.beginPath();
        ctx.moveTo(pRearPin.sx, pRearPin.sy);
        ctx.lineTo(pLeadPin.sx, pLeadPin.sy);
        ctx.stroke();

        // Oscillating Main Connecting Rod (crankpin -> reciprocating crosshead!)
        ctx.strokeStyle = '#d8e4f2';
        ctx.lineWidth = Math.max(1.8, 2.5 * sc);
        ctx.beginPath();
        ctx.moveTo(pLeadPin.sx, pLeadPin.sy);
        ctx.lineTo(pCross.sx, pCross.sy);
        ctx.stroke();

        // Pure 1D Linear Reciprocating Piston Rod entering Steam Cylinder!
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1.5, 2.0 * sc);
        ctx.beginPath();
        ctx.moveTo(pCross.sx, pCross.sy);
        ctx.lineTo(pCyl.sx, pCyl.sy);
        ctx.stroke();

        // Brass crankpins & crosshead wrist-pin
        ctx.fillStyle = '#ffe999';
        [pRearPin, pLeadPin, pCross].forEach(kp => {
          ctx.beginPath();
          ctx.arc(kp.sx, kp.sy, 2.2 * sc, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }
    } else {
      // === TRUE 3D PERSPECTIVE ORNATE CHRISTMAS PASSENGER COACH ===
      const outerRef = pt(0, 10, halfW);
      const innerRef = pt(0, 10, -halfW);
      const outerInFront = outerRef && innerRef ? outerRef.z < innerRef.z : true;
      const farZ = outerInFront ? -halfW : halfW;
      const nearZ = outerInFront ? halfW : -halfW;

      // Far-side bogie wheels
      [-20, -10, 10, 20].forEach(wx => draw3DWheel(pt, wx, 6.5, farZ, 6.5, wheelAng * (10 / 6.5), false));

      // Iron undercarriage & brass couplers
      draw3DBoxPart(pt, -32, 32, 6, 12, -halfW + 1, halfW - 1, '#1b202e', '#626d85');
      // 3D Ornate Wooden Coach Body with illuminated 3D windows & frosted clerestory roof
      draw3DBoxPart(pt, -30, 30, 12, 38, -halfW, halfW, car.color, '#f0c869', { count: 3, snowRoof: true });
      draw3DBoxPart(pt, -25, 25, 38, 43, -halfW + 3, halfW - 3, '#262d3f', '#f0c869', { snowRoof: true });

      // Near-side bogie wheels (rolling without slipping!)
      [-20, -10, 10, 20].forEach(wx => draw3DWheel(pt, wx, 6.5, nearZ, 6.5, wheelAng * (10 / 6.5), false));
    }

    // 3D Brass Coupler Bar connecting this car cleanly to the next car ahead!
    if (!car.isEngine && car.couplerAheadAngle !== undefined) {
      const pFront = pt(31, 9, 0);
      const aheadFrame = buildCarFrame3D(car.couplerAheadAngle);
      const pRearAhead = aheadFrame.pt(-33, 9, 0);
      if (pFront && pRearAhead) {
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = Math.max(1.8, 2.6 * sc);
        ctx.beginPath();
        ctx.moveTo(pFront.sx, pFront.sy);
        ctx.lineTo(pRearAhead.sx, pRearAhead.sy);
        ctx.stroke();
      }
    }
  }

  // Hyper-Realistic 3D Wrapped Gifts (Textured Wrapping Paper, Contact Shadows, Puffed Satin Bows & Hatboxes!)
  function drawGiftBox(g) {
    const bounceY = Math.sin(g.bounce * Math.PI) * 18;
    const baseCenter = project3D(g.x, TRUNK_BOTTOM_Y + (g.baseOff || 0), g.z);
    const centerP = project3D(g.x, g.y + bounceY, g.z);
    if (!baseCenter || !centerP) return;

    // 1. Soft Ground Contact Shadow on the snow or supporting box
    ctx.save();
    ctx.fillStyle = 'rgba(2, 6, 15, 0.56)';
    ctx.beginPath();
    ctx.ellipse(baseCenter.sx, baseCenter.sy + 3 * baseCenter.scale, g.w * 0.62 * baseCenter.scale, g.d * 0.24 * baseCenter.scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Cylindrical Luxury Hatbox Gift Variant!
    if (g.pat === 'cylinder') {
      const topP = project3D(g.x, g.y + g.h * 0.5 + bounceY, g.z);
      const botP = project3D(g.x, g.y - g.h * 0.5 + bounceY, g.z);
      if (!topP || !botP) return;
      const rx = g.w * 0.5 * centerP.scale;
      const ry = g.w * 0.2 * centerP.scale;

      ctx.save();
      const cylGrad = ctx.createLinearGradient(botP.sx - rx, 0, botP.sx + rx, 0);
      cylGrad.addColorStop(0.0, shadeHex(g.boxCol, 0.58));
      cylGrad.addColorStop(0.32, shadeHex(g.boxCol, 1.15));
      cylGrad.addColorStop(0.75, shadeHex(g.boxCol, 0.85));
      cylGrad.addColorStop(1.0, shadeHex(g.boxCol, 0.5));

      ctx.fillStyle = cylGrad;
      ctx.beginPath();
      ctx.ellipse(botP.sx, botP.sy, rx, ry, 0, 0, Math.PI);
      ctx.lineTo(topP.sx - rx, topP.sy);
      ctx.ellipse(topP.sx, topP.sy, rx, ry, 0, Math.PI, 0, true);
      ctx.closePath();
      ctx.fill();

      // Hatbox lid lip
      ctx.fillStyle = shadeHex(g.boxCol, 1.24);
      ctx.beginPath();
      ctx.ellipse(topP.sx, topP.sy, rx * 1.06, ry * 1.08, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Satin vertical ribbon & puffed bow on lid
      ctx.strokeStyle = g.ribCol;
      ctx.lineWidth = Math.max(2.0, 3.6 * centerP.scale);
      ctx.beginPath();
      ctx.moveTo(topP.sx, topP.sy + ry);
      ctx.lineTo(botP.sx, botP.sy + ry);
      ctx.stroke();

      // Puffed bow on hatbox lid
      const bowR = 6.2 * topP.scale;
      ctx.fillStyle = g.ribCol;
      ctx.beginPath();
      ctx.ellipse(topP.sx - bowR * 0.85, topP.sy - bowR * 0.35, bowR, bowR * 0.52, -0.35, 0, Math.PI * 2);
      ctx.ellipse(topP.sx + bowR * 0.85, topP.sy - bowR * 0.35, bowR, bowR * 0.52, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    // 3. Textured 3D Rectangular Gift Box with Patterned Wrapping Paper + Puffed Satin Bow!
    const hw = g.w * 0.5;
    const hh = g.h * 0.5;
    const hd = g.d * 0.5;
    const corners = [
      [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
      [-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd]
    ].map(([dx, dy, dz]) => project3D(g.x + dx, g.y + dy + bounceY, g.z + dz));
    if (corners.some(c => !c)) return;

    const faces = [
      { idx: [0, 1, 2, 3], shade: 1.04, ribbon: true },
      { idx: [4, 5, 6, 7], shade: 0.72, ribbon: true },
      { idx: [0, 3, 7, 4], shade: 0.92, ribbon: true },
      { idx: [1, 2, 6, 5], shade: 0.62, ribbon: true },
      { idx: [2, 3, 7, 6], shade: 1.22, ribbon: 'top' } // Warm top uplight from the Christmas tree!
    ];

    const sorted = faces
      .map(f => ({ ...f, avgZ: f.idx.reduce((s, i) => s + corners[i].z, 0) / 4 }))
      .sort((a, b) => b.avgZ - a.avgZ);

    ctx.save();
    sorted.forEach(f => {
      const pts = f.idx.map(i => corners[i]);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].sx, pts[0].sy);
      for (let k = 1; k < 4; k++) ctx.lineTo(pts[k].sx, pts[k].sy);
      ctx.closePath();

      // Metallic velvet sheen gradient across each box face (nocturnal alpine lighting blend)
      const fGrad = ctx.createLinearGradient(pts[0].sx, pts[0].sy, pts[2].sx, pts[2].sy);
      fGrad.addColorStop(0, shadeHex(g.boxCol, f.shade * 0.96));
      fGrad.addColorStop(1, shadeHex(g.boxCol, f.shade * 0.66));
      ctx.fillStyle = fGrad;
      ctx.fill();

      // Subtle cool midnight ambient shade at base + warm golden tree uplight near top
      const ambGrad = ctx.createLinearGradient(pts[0].sx, pts[0].sy, pts[3].sx, pts[3].sy);
      ambGrad.addColorStop(0, 'rgba(255, 224, 160, 0.12)');
      ambGrad.addColorStop(1, 'rgba(6, 14, 30, 0.28)');
      ctx.fillStyle = ambGrad;
      ctx.fill();

      // Wrapping paper patterns clipped cleanly to face!
      ctx.clip();
      if (g.pat === 'stripe' || g.pat === 'plaid') {
        ctx.strokeStyle = hexWithAlpha(g.ribCol, 0.22);
        ctx.lineWidth = Math.max(1.2, 2.2 * pts[0].scale);
        for (let s = 0.2; s <= 0.85; s += 0.22) {
          const ax = pts[0].sx + (pts[1].sx - pts[0].sx) * s;
          const ay = pts[0].sy + (pts[1].sy - pts[0].sy) * s;
          const bx = pts[3].sx + (pts[2].sx - pts[3].sx) * s;
          const by = pts[3].sy + (pts[2].sy - pts[3].sy) * s;
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        }
        if (g.pat === 'plaid') {
          for (let s = 0.25; s <= 0.8; s += 0.28) {
            const ax = pts[0].sx + (pts[3].sx - pts[0].sx) * s;
            const ay = pts[0].sy + (pts[3].sy - pts[0].sy) * s;
            const bx = pts[1].sx + (pts[2].sx - pts[1].sx) * s;
            const by = pts[1].sy + (pts[2].sy - pts[1].sy) * s;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
          }
        }
      } else if (g.pat === 'dots') {
        ctx.fillStyle = hexWithAlpha(g.ribCol, 0.34);
        for (let u = 0.22; u <= 0.82; u += 0.28) {
          for (let v = 0.25; v <= 0.82; v += 0.3) {
            const px = (1 - v) * (pts[0].sx + (pts[1].sx - pts[0].sx) * u) + v * (pts[3].sx + (pts[2].sx - pts[3].sx) * u);
            const py = (1 - v) * (pts[0].sy + (pts[1].sy - pts[0].sy) * u) + v * (pts[3].sy + (pts[2].sy - pts[3].sy) * u);
            ctx.beginPath(); ctx.arc(px, py, 1.8 * pts[0].scale, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // Metallic satin ribbon with highlight edge
      const midA = { x: (pts[0].sx + pts[1].sx) * 0.5, y: (pts[0].sy + pts[1].sy) * 0.5 };
      const midB = { x: (pts[2].sx + pts[3].sx) * 0.5, y: (pts[2].sy + pts[3].sy) * 0.5 };
      ctx.strokeStyle = g.ribCol;
      ctx.lineWidth = Math.max(2.2, 4.2 * pts[0].scale);
      ctx.beginPath(); ctx.moveTo(midA.x, midA.y); ctx.lineTo(midB.x, midB.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = Math.max(0.7, 1.1 * pts[0].scale);
      ctx.beginPath(); ctx.moveTo(midA.x, midA.y); ctx.lineTo(midB.x, midB.y); ctx.stroke();

      if (f.ribbon === 'top') {
        const midC = { x: (pts[1].sx + pts[2].sx) * 0.5, y: (pts[1].sy + pts[2].sy) * 0.5 };
        const midD = { x: (pts[3].sx + pts[0].sx) * 0.5, y: (pts[3].sy + pts[0].sy) * 0.5 };
        ctx.strokeStyle = g.ribCol;
        ctx.lineWidth = Math.max(2.2, 4.2 * pts[0].scale);
        ctx.beginPath(); ctx.moveTo(midC.x, midC.y); ctx.lineTo(midD.x, midD.y); ctx.stroke();
      }
      ctx.restore();

      // Soft moonlit frost dusting on top lid
      if (f.ribbon === 'top') {
        const frostGrad = ctx.createLinearGradient(pts[0].sx, pts[0].sy, pts[2].sx, pts[2].sy);
        frostGrad.addColorStop(0, 'rgba(220, 236, 255, 0.16)');
        frostGrad.addColorStop(1, 'rgba(255, 238, 198, 0.08)');
        ctx.fillStyle = frostGrad;
        ctx.beginPath();
        ctx.moveTo(pts[0].sx, pts[0].sy);
        for (let k = 1; k < 4; k++) ctx.lineTo(pts[k].sx, pts[k].sy);
        ctx.closePath();
        ctx.fill();
      }

      // Subtle beveled box seam edge
      ctx.strokeStyle = 'rgba(215, 232, 255, 0.14)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(pts[0].sx, pts[0].sy);
      for (let k = 1; k < 4; k++) ctx.lineTo(pts[k].sx, pts[k].sy);
      ctx.closePath();
      ctx.stroke();

      // Sculpted Puffed Double-Loop Satin Bow + Trailing Ribbon Tails + Tiny Gift Tag on Top Face!
      if (f.ribbon === 'top') {
        const topCx = (pts[0].sx + pts[1].sx + pts[2].sx + pts[3].sx) * 0.25;
        const topCy = (pts[0].sy + pts[1].sy + pts[2].sy + pts[3].sy) * 0.25;
        const bowR = Math.max(4.5, 6.4 * pts[0].scale);

        ctx.fillStyle = g.ribCol;
        ctx.strokeStyle = shadeHex(g.ribCol, 0.72);
        ctx.lineWidth = 0.8;

        // 4 puffed satin bow loops
        [
          [-bowR * 0.82, -bowR * 0.42, -0.35],
          [bowR * 0.82, -bowR * 0.42, 0.35],
          [-bowR * 0.55, -bowR * 0.85, -0.8],
          [bowR * 0.55, -bowR * 0.85, 0.8]
        ].forEach(([bx, by, rot]) => {
          ctx.beginPath();
          ctx.ellipse(topCx + bx, topCy + by, bowR * 0.9, bowR * 0.44, rot, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });

        // Center satin knot
        ctx.beginPath();
        ctx.arc(topCx, topCy - bowR * 0.25, bowR * 0.32, 0, Math.PI * 2);
        ctx.fill();

        // Crisp tiny white holiday gift tag resting beside bow
        ctx.fillStyle = 'rgba(255, 250, 240, 0.92)';
        ctx.save();
        ctx.translate(topCx + bowR * 0.9, topCy + bowR * 0.35);
        ctx.rotate(0.32);
        ctx.fillRect(-3.5 * pts[0].scale, -2.2 * pts[0].scale, 7 * pts[0].scale, 4.4 * pts[0].scale);
        ctx.restore();
      }
    });
    ctx.restore();
  }

  function drawCrownStar(theme, t) {
    if (state.mode === 'nebula') return;
    const starY = state.mode === 'tree' ? TREE_TOP_Y + 24 : (state.mode === 'heart' ? 70 : 50);
    const p = project3D(0, starY, 0);
    if (!p) return;

    const pulse = 1 + 0.1 * Math.sin(t * 3.1) + state.musicPulse * 0.25 + state.auroraPulse * 0.42;
    const baseR = state.mode === 'tree' ? 24 : 16;
    const r = baseR * p.scale * pulse;
    state.crownScreenPos = { x: p.sx, y: p.sy, r: Math.max(32, r * 1.5) };

    ctx.save();
    ctx.translate(p.sx, p.sy);
    ctx.globalCompositeOperation = 'lighter';

    const glowSprite = getGlowSprite(theme.starGlow, 128, false);
    const haloSize = r * (state.mode === 'tree' ? 9.4 : 6.6) * Math.min(1.4, state.bloomMultiplier);
    ctx.globalAlpha = (state.mode === 'tree' ? 0.88 : 0.6) * Math.min(1.15, state.bloomMultiplier);
    ctx.drawImage(glowSprite, -haloSize / 2, -haloSize / 2, haloSize, haloSize);
    ctx.globalAlpha = 1;

    if (state.mode === 'tree') {
      ctx.strokeStyle = hexWithAlpha(theme.starGlow, 0.45);
      ctx.lineWidth = Math.max(1.0, 1.3 * p.scale);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.85, r * 0.62, t * 0.55, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = hexWithAlpha(theme.starCore, 0.35);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.55, r * 0.54, -t * 0.42 + 1.1, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.rotate(t * 0.18);
    for (let k = 0; k < 2; k++) {
      ctx.save();
      ctx.rotate((k * Math.PI) / 2);
      const beamLen = r * (4.2 + state.auroraPulse * 2.2);
      const beamGrad = ctx.createLinearGradient(-beamLen, 0, beamLen, 0);
      beamGrad.addColorStop(0, 'rgba(255,255,255,0)');
      beamGrad.addColorStop(0.5, hexWithAlpha(theme.starCore, 0.78));
      beamGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(-beamLen, -1.25 * p.scale, beamLen * 2, 2.5 * p.scale);
      ctx.restore();
    }

    const drawStarPoly = (points, outerR, innerR, rot, fill) => {
      ctx.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const a = rot + (i * Math.PI) / points;
        const sx = Math.cos(a) * rad;
        const sy = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    };

    drawStarPoly(4, r * 1.42, r * 0.3, Math.PI / 4, hexWithAlpha(theme.starGlow, 0.68));
    drawStarPoly(4, r * 1.15, r * 0.25, 0, theme.starCore);

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  }

  // =============================
  // 10. Master Frame Loop
  // =============================
  function updateAndDrawScene(dt) {
    const theme = THEMES[state.themeKey];
    const t = state.time;

    state.pitch += (state.targetPitch - state.pitch) * 0.09;
    state.zoom += (state.targetZoom - state.zoom) * 0.09;
    state.auroraPulse = Math.max(0, state.auroraPulse - dt * 0.34);
    state.musicPulse = Math.max(0, state.musicPulse - dt * 2.6);
    state.trainBoost = Math.max(0, state.trainBoost - dt * 0.55);
    state.windGust *= Math.pow(0.28, dt);

    if (!prefersReducedMotion && Math.random() < dt * 0.14) {
      spawnShootingStar(false);
    }

    // Pause tree rotation automatically while viewing a zoomed photo OR hovering a hanging photo!
    const isPhotoPaused = photoModal.classList.contains('open') || Boolean(state.hoveredPhoto);

    if (!state.dragging) {
      if (isPhotoPaused) {
        state.rotVelY *= 0.78;
        state.rotY += state.rotVelY;
      } else if (state.mode === 'crystal') {
        state.crystalPhase += dt * (prefersReducedMotion ? 0.12 : 0.58 * Math.max(0.25, state.spinMultiplier));
        const targetRot = Math.sin(state.crystalPhase) * 0.44;
        const diff = Math.atan2(Math.sin(targetRot - state.rotY), Math.cos(targetRot - state.rotY));
        state.rotY += diff * 0.065;
        state.rotVelY *= 0.88;
      } else {
        const baseSpin = prefersReducedMotion ? 0.0004 : (state.mode === 'nebula' ? 0.0038 : 0.0025);
        const targetSpin = baseSpin * state.spinMultiplier;
        state.rotVelY += (targetSpin - state.rotVelY) * 0.04;
        state.rotY += state.rotVelY;
      }
    }

    // 1. Sky + Aurora + Starfield + Crescent Moon
    drawSkyAndAurora(theme, t);

    // 2. Feathered Volumetric God Rays
    drawVolumetricGodRays(theme, t);

    // 3. Shooting Stars + Fireworks
    updateAndDrawShootingStars();
    updateAndDrawFireworks();

    // 4. Rich Alpine Horizon (3-Ridge Mountains + Pine Forests + Nordic Village & Chapel) + Mirror Lake
    const horizonY = drawFrozenLake(theme, t);

    // 5. Inner Warm Candlelight Volumetric Tree Core Glow
    if (state.mode === 'tree') {
      const coreP = project3D(0, TREE_BASE_Y + TREE_H * 0.44, 0);
      if (coreP) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const coreSprite = getGlowSprite(theme.starGlow, 128, false);
        const cw = 360 * coreP.scale * state.bloomMultiplier;
        const ch = 500 * coreP.scale * state.bloomMultiplier;
        ctx.globalAlpha = 0.14 + state.musicPulse * 0.05;
        ctx.drawImage(coreSprite, coreP.sx - cw * 0.5, coreP.sy - ch * 0.5, cw, ch);
        ctx.restore();
      }
    }

    // 6. Train Track Ring & Tall Sculpted Trunk + Dense Inner Pine Silhouette
    drawTrainTrack(theme);
    drawTallSculptedTrunkAndCore(theme);

    // 7. Update & Project 3D Elements
    const morphEase = prefersReducedMotion ? 0.22 : 0.115;
    const renderList = [];
    const reflectionList = [];
    const heartPulse = state.mode === 'heart' ? (1 + 0.048 * Math.pow(Math.max(0, Math.sin(t * 3.2)), 4)) : 1;

    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      let targetX, targetY, targetZ;
      if (state.mode === 'tree') {
        targetX = pt.tx; targetY = pt.ty; targetZ = pt.tz;
      } else if (state.mode === 'nebula') {
        targetX = pt.neb.x; targetY = pt.neb.y + Math.sin(t * 0.9 + pt.phase) * 9; targetZ = pt.neb.z;
      } else if (state.mode === 'crystal') {
        targetX = pt.cry.x; targetY = pt.cry.y; targetZ = pt.cry.z;
      } else {
        targetX = pt.hrt.x * heartPulse; targetY = pt.hrt.y * heartPulse; targetZ = pt.hrt.z * heartPulse;
      }

      if (state.mode === 'tree' && !prefersReducedMotion && pt.kind !== 'groundGlow') {
        const effWind = state.wind + state.windGust;
        targetX += Math.sin(t * 1.35 + pt.u * 4.5 + pt.phase * 0.3) * (3.2 * pt.u) + effWind * (5.5 * pt.u);
      }

      pt.x += (targetX - pt.x) * morphEase;
      pt.y += (targetY - pt.y) * morphEase;
      pt.z += (targetZ - pt.z) * morphEase;

      const proj = project3D(pt.x, pt.y, pt.z);
      pt._proj = proj;
      if (!proj) continue;

      renderList.push({ type: 'particle', item: pt, proj });

      if (state.layers.mirror && state.mode === 'tree' && (pt.kind === 'ribbonA' || pt.kind === 'ribbonB' || pt.kind === 'fairy') && i % 2 === 0) {
        const mirrorY = 2 * TRUNK_BOTTOM_Y - pt.y;
        const rProj = project3D(pt.x, mirrorY, pt.z);
        if (rProj && rProj.sy > horizonY - 4 && rProj.sy < state.height) {
          reflectionList.push({ item: pt, proj: rProj });
        }
      }
    }

    // 8. Gift Boxes
    if (state.mode === 'tree') {
      for (let i = 0; i < giftBoxes.length; i++) {
        const g = giftBoxes[i];
        if (g.bounce > 0) g.bounce = Math.max(0, g.bounce - dt * 1.8);
        const proj = project3D(g.x, g.y, g.z);
        g._screen = proj;
        if (proj) renderList.push({ type: 'gift', item: g, proj });
      }
    }

    // 9. True 3D Perspective Steam Locomotive & Coaches (Strict No-Slip v=Rω + 4-Beat Chuffing Steam!)
    if (state.layers.train && state.mode === 'tree') {
      if (!prefersReducedMotion) {
        const dTrackAngle = dt * (0.28 * state.trainThrottle + state.trainBoost * 0.65);
        state.trainAngle += dTrackAngle;
        // STRICT NO-SLIP ROLLING KINEMATICS: dθ = (R_track * dAngle) / R_driving_wheel
        const linearArc = TRAIN_TRACK_R * dTrackAngle;
        state.trainWheelAngle += linearArc / 10.0;

        // 4-Beat Synchronized Chuffing Steam Exhaust (fires cleanly every 90° crankpin quarter-turn!)
        const curQuarter = Math.floor(state.trainWheelAngle / (Math.PI * 0.5));
        if (curQuarter !== state.trainLastChuffQuarter && dTrackAngle > 0.0001) {
          state.trainLastChuffQuarter = curQuarter;
          const engFrame = buildCarFrame3D(state.trainAngle);
          const stackTop = engFrame.pt(30, 54, 0);
          if (stackTop) {
            for (let puff = 0; puff < 2; puff++) {
              trainSteam.push({
                x: stackTop.sx + (Math.random() - 0.5) * 4,
                y: stackTop.sy - 2,
                vx: (Math.random() - 0.5) * 0.5,
                vy: -(1.35 + Math.random() * 0.75 + state.trainBoost * 0.6),
                r: (4.8 + Math.random() * 2.4) * stackTop.scale,
                life: 1.05
              });
            }
          }
        }
      }

      const carConfigs = [
        { offset: 0, isEngine: true, color: '#b81d30' },
        { offset: -0.34, isEngine: false, color: '#1b5a44' },
        { offset: -0.66, isEngine: false, color: '#1f4273' },
        { offset: -0.98, isEngine: false, color: '#8c2848' }
      ];
      const trackY = TRUNK_BOTTOM_Y;

      carConfigs.forEach((cfg, idx) => {
        const a = state.trainAngle + cfg.offset;
        const wx = Math.cos(a) * TRAIN_TRACK_R;
        const wz = Math.sin(a) * TRAIN_TRACK_R;
        const proj = project3D(wx, trackY + 14, wz);
        if (!proj) return;

        if (cfg.isEngine) {
          state.trainScreenPos = { x: proj.sx, y: proj.sy - 14 * proj.scale, r: Math.max(40, 48 * proj.scale) };
        }
        const couplerAheadAngle = idx > 0 ? state.trainAngle + carConfigs[idx - 1].offset : undefined;
        renderList.push({ type: 'train', item: { ...cfg, trackAngle: a, couplerAheadAngle }, proj });

        if (state.layers.mirror) {
          const rProj = project3D(wx, trackY - 22, wz);
          if (rProj && rProj.sy > horizonY - 2 && rProj.sy < state.height) {
            reflectionList.push({ customColor: '#ffd27a', proj: rProj, size: 30 });
          }
        }
      });
    }

    // 10. Orbiting 3D Fireflies
    if (state.layers.fireflies && state.mode === 'tree') {
      for (let i = 0; i < fireflies.length; i++) {
        const ff = fireflies[i];
        if (!prefersReducedMotion) ff.angle += dt * ff.speed;
        const r = treeProfileRadius(ff.u) + ff.radialOffset + Math.sin(t * 1.4 + ff.bobPhase) * 14;
        const wx = Math.cos(ff.angle) * r;
        const wz = Math.sin(ff.angle) * r;
        const wy = TREE_BASE_Y + ff.u * TREE_H + Math.sin(t * 1.9 + ff.bobPhase) * ff.bobAmp;
        const proj = project3D(wx, wy, wz);
        if (proj) renderList.push({ type: 'firefly', item: ff, proj });
      }
    }

    // 11. Ornaments & Wish Lanterns
    let nearestWish = null;
    let nearestWishDist = 28;

    for (let i = 0; i < ornaments.length; i++) {
      const orb = ornaments[i];
      if (orb.riseT < 1) orb.riseT = Math.min(1, orb.riseT + dt * 0.95);
      orb.spark = Math.max(0, orb.spark - dt * 1.4);

      let targetX, targetY, targetZ;
      if (state.mode === 'tree') {
        const riseEase = 1 - Math.pow(1 - orb.riseT, 3);
        const spiralOffset = (1 - riseEase) * 2.0;
        const cosS = Math.cos(spiralOffset);
        const sinS = Math.sin(spiralOffset);
        targetX = orb.tx * cosS - orb.tz * sinS;
        targetZ = orb.tx * sinS + orb.tz * cosS;
        targetY = TREE_BASE_Y - 55 + (orb.ty - (TREE_BASE_Y - 55)) * riseEase;
      } else if (state.mode === 'nebula') {
        targetX = orb.neb.x; targetY = orb.neb.y + Math.sin(t + orb.phase) * 10; targetZ = orb.neb.z;
      } else if (state.mode === 'crystal') {
        targetX = orb.cry.x; targetY = orb.cry.y; targetZ = orb.cry.z;
      } else {
        targetX = orb.hrt.x * heartPulse; targetY = orb.hrt.y * heartPulse; targetZ = orb.hrt.z * heartPulse;
      }

      const ease = orb.riseT < 1 ? 0.24 : morphEase;
      orb.x += (targetX - orb.x) * ease;
      orb.y += (targetY - orb.y) * ease;
      orb.z += (targetZ - orb.z) * ease;

      const proj = project3D(orb.x, orb.y, orb.z);
      if (!proj) continue;
      orb._screen = proj;
      renderList.push({ type: 'ornament', item: orb, proj });

      if (orb.wish && proj.z < 240) {
        const dist = Math.hypot(state.pointerX - proj.sx, state.pointerY - proj.sy);
        if (dist < nearestWishDist) {
          nearestWishDist = dist;
          nearestWish = orb;
        }
      }

      if (state.layers.mirror && state.mode === 'tree') {
        const mirrorY = 2 * TRUNK_BOTTOM_Y - orb.y;
        const rProj = project3D(orb.x, mirrorY, orb.z);
        if (rProj && rProj.sy > horizonY - 2 && rProj.sy < state.height) {
          reflectionList.push({ ornament: orb, proj: rProj });
        }
      }
    }

    // 12. Hanging 3D Photo Frames on the Tree!
    let nearestPhoto = null;
    let nearestPhotoZ = Infinity;

    if (state.layers.photos) {
      for (let i = 0; i < photoOrnaments.length; i++) {
        const ph = photoOrnaments[i];
        let targetX, targetY, targetZ;
        if (state.mode === 'tree') {
          targetX = ph.tx; targetY = ph.ty; targetZ = ph.tz;
        } else if (state.mode === 'nebula') {
          targetX = ph.neb.x; targetY = ph.neb.y; targetZ = ph.neb.z;
        } else if (state.mode === 'crystal') {
          targetX = ph.cry.x; targetY = ph.cry.y; targetZ = ph.cry.z;
        } else {
          targetX = ph.hrt.x * heartPulse; targetY = ph.hrt.y * heartPulse; targetZ = ph.hrt.z * heartPulse;
        }

        ph.x += (targetX - ph.x) * morphEase;
        ph.y += (targetY - ph.y) * morphEase;
        ph.z += (targetZ - ph.z) * morphEase;

        const proj = project3D(ph.x, ph.y, ph.z);
        ph._screen = proj;
        if (!proj) continue;

        renderList.push({ type: 'photo', item: ph, proj });

        // Hit-test front-facing photo frames (z < 180)
        if (!photoModal.classList.contains('open') && proj.z < 180) {
          const halfW = 30 * proj.scale * ph.hoverScale;
          const halfH = 34 * proj.scale * ph.hoverScale;
          if (Math.abs(state.pointerX - proj.sx) < halfW && Math.abs(state.pointerY - proj.sy) < halfH) {
            if (proj.z < nearestPhotoZ) {
              nearestPhotoZ = proj.z;
              nearestPhoto = ph;
            }
          }
        }
      }
    }

    // Update hover states & cursor hint
    updateHoverTooltip(nearestPhoto, nearestWish);
    canvas.style.cursor = state.dragging ? 'grabbing' : ((nearestPhoto || nearestWish) ? 'pointer' : 'grab');

    // 13. Mirror Lake Reflections
    if (state.layers.mirror && reflectionList.length > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, horizonY, state.width, state.height - horizonY);
      ctx.clip();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < reflectionList.length; i++) {
        const ref = reflectionList[i];
        const fade = Math.max(0, 1 - (ref.proj.sy - horizonY) / (state.height - horizonY + 1));
        const waveX = Math.sin(ref.proj.sy * 0.08 + t * 2.4) * 5 * (1 - fade * 0.5);
        const col = ref.customColor
          ? ref.customColor
          : (ref.ornament
            ? (ref.ornament.customColor || theme.ornaments[ref.ornament.colorSlot % theme.ornaments.length])
            : (ref.item.kind === 'ribbonB' ? theme.ribbonB : theme.ribbonA));
        const sprite = getGlowSprite(col, 32, false);
        const sz = (ref.size || (ref.ornament ? 20 : 12)) * ref.proj.scale;
        ctx.globalAlpha = 0.22 * fade * fade * Math.min(1.3, state.bloomMultiplier);
        ctx.drawImage(sprite, ref.proj.sx + waveX - sz * 0.65, ref.proj.sy - sz * 0.35, sz * 1.3, sz * 0.7);
      }
      ctx.restore();
    }

    // 14. Crystalline Filaments or Spiral Silk Threads
    drawCrystalFilaments(theme);
    drawSpiralThreads(theme, t);

    // 15. Depth-Sort Back-to-Front
    renderList.sort((a, b) => b.proj.z - a.proj.z);

    const wavePos = 1 - (1 - state.auroraPulse) * 1.15;
    const cascadePos = 1 - ((t * 0.36) % 1.25);
    const bloom = state.bloomMultiplier;

    for (let i = 0; i < renderList.length; i++) {
      const entry = renderList[i];
      const { sx, sy, scale, z } = entry.proj;
      const depthFade = Math.max(0.28, Math.min(1, 1 - z / 780));

      if (entry.type === 'gift') {
        drawGiftBox(entry.item);
        continue;
      }
      if (entry.type === 'train') {
        drawTrainCarriage(entry.item, theme);
        continue;
      }
      if (entry.type === 'photo') {
        drawPhotoOrnament(entry.item, theme, t);
        continue;
      }
      if (entry.type === 'firefly') {
        const ff = entry.item;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3.4 + ff.bobPhase));
        const sprite = getGlowSprite(state.lightShow === 'neon' ? theme.ribbonA : theme.starGlow, 48, true);
        const sz = ff.size * 5.8 * scale * bloom * (0.8 + 0.3 * blink);
        ctx.globalAlpha = blink * depthFade * (state.lightShow === 'firefly' ? 1.0 : 0.78);
        ctx.drawImage(sprite, sx - sz / 2, sy - sz / 2, sz, sz);
        ctx.restore();
        continue;
      }

      if (entry.type === 'particle') {
        const pt = entry.item;
        let waveBoost = 0;
        if (state.auroraPulse > 0.01) {
          const distU = Math.abs(pt.u - wavePos);
          if (distU < 0.16) waveBoost = (1 - distU / 0.16) * state.auroraPulse;
        }
        if (state.lightShow === 'cascade') {
          const dC = Math.abs(pt.u - cascadePos);
          if (dC < 0.15) waveBoost = Math.max(waveBoost, (1 - dC / 0.15) * 0.95);
        }

        if (state.mode === 'crystal') {
          const isSparkle = pt.kind === 'ribbonA' || pt.kind === 'ribbonB' || pt.kind === 'fairy';
          if (isSparkle) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const sprite = getGlowSprite(theme.crystalTint, 32, true);
            const sz = 7.0 * scale * bloom;
            const tw = 0.45 + 0.55 * Math.sin(t * 3.5 + pt.phase);
            ctx.globalAlpha = 0.44 * tw * depthFade;
            ctx.drawImage(sprite, sx - sz / 2, sy - sz / 2, sz, sz);
            ctx.restore();
          } else {
            ctx.fillStyle = hexWithAlpha(theme.crystalTint, 0.6 * depthFade);
            ctx.beginPath();
            ctx.arc(sx, sy, Math.max(0.85, 1.9 * scale), 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }

        if (state.mode === 'heart') {
          const isGlow = pt.kind === 'ribbonA' || pt.kind === 'ribbonB' || pt.kind === 'fairy';
          if (isGlow) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const col = pt.kind === 'ribbonB' ? theme.starGlow : theme.heartTint;
            const sprite = getGlowSprite(col, 48, true);
            const sz = 9.0 * scale * bloom;
            const tw = 0.5 + 0.5 * Math.sin(t * 4.0 + pt.phase);
            ctx.globalAlpha = 0.62 * tw * depthFade;
            ctx.drawImage(sprite, sx - sz / 2, sy - sz / 2, sz, sz);
            ctx.restore();
          } else {
            ctx.fillStyle = hexWithAlpha(theme.heartTint, 0.68 * depthFade);
            ctx.beginPath();
            ctx.arc(sx, sy, Math.max(0.9, 2.3 * scale), 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }

        if (pt.kind === 'foliage') {
          // Lush Botanical Pine-Needle Sprig Cluster!
          const shadeHexCol = theme.foliageShades[pt.shadeIdx] || theme.foliageShades[2];
          const sprig = getPineSprigSprite(shadeHexCol, pt.isFrost);
          const sz = pt.size * scale * 1.48;
          ctx.globalAlpha = Math.min(0.96, (state.lightShow === 'firefly' ? 0.72 : 0.9) * depthFade);
          ctx.drawImage(sprig, sx - sz * 0.5, sy - sz * 0.5, sz, sz);
          if (waveBoost > 0.12) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const wSprite = getGlowSprite(theme.starGlow, 32, false);
            ctx.globalAlpha = waveBoost * 0.36 * depthFade;
            ctx.drawImage(wSprite, sx - sz * 0.55, sy - sz * 0.55, sz * 1.1, sz * 1.1);
            ctx.restore();
          }
          ctx.globalAlpha = 1;
        } else {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          let col = theme.ribbonA;
          let twinkle = 0.6 + 0.4 * Math.sin(t * 3.0 + pt.phase);
          let baseAlpha = 0.7;

          if (pt.kind === 'ribbonB') {
            col = theme.ribbonB;
            twinkle = 0.55 + 0.45 * Math.sin(t * (state.lightShow === 'spiral' ? 8.5 : 4.0) - pt.u * 18);
            baseAlpha = state.lightShow === 'firefly' ? 0.32 : 0.74;
          } else if (pt.kind === 'ribbonA') {
            col = theme.ribbonA;
            twinkle = 0.58 + 0.42 * Math.sin(t * (state.lightShow === 'spiral' ? 8.5 : 4.0) - pt.u * 18 + 1.4);
            baseAlpha = state.lightShow === 'firefly' ? 0.36 : 0.78;
          } else if (pt.kind === 'fairy') {
            const slotOffset = state.lightShow === 'neon' ? Math.floor(t * 4) : 0;
            col = theme.ornaments[(pt.colorSlot + slotOffset) % theme.ornaments.length];
            twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (state.lightShow === 'symphony' ? 6.5 : 3.8) + pt.phase));
            baseAlpha = 0.76;
          } else if (pt.kind === 'groundGlow') {
            col = theme.starGlow;
            twinkle = 0.38 + 0.35 * Math.sin(t * 1.8 + pt.phase);
            baseAlpha = 0.46;
          }

          if (state.lightShow === 'symphony') {
            twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 5.2 + pt.u * 12 + pt.phase));
          }

          const apexTaper = state.mode === 'tree' && pt.u > 0.55 ? 1 - (pt.u - 0.55) * 0.66 : 1;
          const musicBoost = state.lightShow === 'symphony' ? state.musicPulse * 0.65 : state.musicPulse * 0.34;
          const boost = (1 + waveBoost * 1.25 + musicBoost) * bloom;
          const sprite = getGlowSprite(col, 48, pt.kind !== 'groundGlow');
          const drawSize = pt.size * 3.9 * scale * Math.min(1.85, boost) * (0.74 + 0.26 * apexTaper);
          ctx.globalAlpha = Math.min(0.98, baseAlpha * twinkle * depthFade * apexTaper * (0.88 + waveBoost * 0.75));
          ctx.drawImage(sprite, sx - drawSize / 2, sy - drawSize / 2, drawSize, drawSize);
          ctx.restore();
        }
      } else {
        const orb = entry.item;
        const slotShift = state.lightShow === 'neon' ? Math.floor(t * 3) : 0;
        const col = orb.customColor || theme.ornaments[(orb.colorSlot + slotShift) % theme.ornaments.length];
        const modeScale = state.mode === 'crystal' ? 0.62 : 1;
        const r = orb.radius * scale * modeScale * (1 + orb.spark * 0.3 + state.musicPulse * 0.09);
        const isHovered = state.hoveredWish === orb;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const haloSprite = getGlowSprite(col, 64, false);
        const haloMult = orb.wish ? (isHovered ? 6.2 : 4.6) : (orb.shape === 'candle' ? 4.4 : 3.0);
        const hSize = r * haloMult * Math.min(1.4, bloom);
        ctx.globalAlpha = (orb.wish ? 0.74 : (orb.shape === 'candle' ? 0.58 : 0.38)) * depthFade + orb.spark * 0.35;
        ctx.drawImage(haloSprite, sx - hSize / 2, sy - hSize / 2, hSize, hSize);
        ctx.restore();

        if (orb.wish) {
          const grad = ctx.createRadialGradient(sx - r * 0.25, sy - r * 0.25, r * 0.1, sx, sy, r);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.45, col);
          grad.addColorStop(1, hexWithAlpha(col, 0.32));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, r * (isHovered ? 1.18 : 1), 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = hexWithAlpha('#ffffff', isHovered ? 0.92 : 0.55);
          ctx.lineWidth = Math.max(0.9, 1.3 * scale);
          ctx.beginPath();
          ctx.ellipse(sx, sy, r * 1.54, r * 0.54, t * 0.6 + orb.phase, 0, Math.PI * 2);
          ctx.stroke();
        } else if (orb.shape === 'crystal') {
          ctx.save();
          ctx.translate(sx, sy);
          ctx.beginPath();
          ctx.moveTo(0, -r * 1.35);
          ctx.lineTo(r * 0.72, 0);
          ctx.lineTo(0, r * 1.45);
          ctx.lineTo(-r * 0.72, 0);
          ctx.closePath();
          const cGrad = ctx.createLinearGradient(-r * 0.6, -r, r * 0.6, r);
          cGrad.addColorStop(0, '#ffffff');
          cGrad.addColorStop(0.42, col);
          cGrad.addColorStop(1, hexWithAlpha(col, 0.45));
          ctx.fillStyle = cGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.68)';
          ctx.lineWidth = Math.max(0.7, 0.95 * scale);
          ctx.stroke();
          ctx.restore();
        } else if (orb.shape === 'candy') {
          // Red & White Striped Holiday Candy Cane!
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(Math.sin(orb.phase) * 0.35);
          ctx.lineCap = 'round';
          // White peppermint cane base
          ctx.strokeStyle = '#fff9f2';
          ctx.lineWidth = Math.max(2.6, r * 0.44);
          ctx.beginPath();
          ctx.moveTo(0, r * 1.15);
          ctx.lineTo(0, -r * 0.45);
          ctx.arc(r * 0.44, -r * 0.45, r * 0.44, Math.PI, 0, false);
          ctx.stroke();
          // Crimson candy stripes
          ctx.strokeStyle = '#d92638';
          ctx.lineWidth = Math.max(2.4, r * 0.4);
          ctx.setLineDash([r * 0.34, r * 0.32]);
          ctx.beginPath();
          ctx.moveTo(0, r * 1.15);
          ctx.lineTo(0, -r * 0.45);
          ctx.arc(r * 0.44, -r * 0.45, r * 0.44, Math.PI, 0, false);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        } else if (orb.shape === 'bow') {
          // Crimson Velvet Ribbon Bow with Flowing Tails!
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(Math.sin(orb.phase) * 0.16);
          // Flowing ribbon tails
          ctx.strokeStyle = '#b51d30';
          ctx.lineWidth = Math.max(1.8, r * 0.34);
          ctx.beginPath();
          ctx.moveTo(-r * 0.15, 0);
          ctx.quadraticCurveTo(-r * 0.55, r * 0.65, -r * 0.85, r * 1.25);
          ctx.moveTo(r * 0.15, 0);
          ctx.quadraticCurveTo(r * 0.55, r * 0.65, r * 0.85, r * 1.25);
          ctx.stroke();
          // Velvet bow wings
          ctx.fillStyle = '#d9263c';
          ctx.strokeStyle = '#f5d08a';
          ctx.lineWidth = Math.max(0.6, 0.9 * scale);
          ctx.beginPath();
          ctx.ellipse(-r * 0.58, -r * 0.1, r * 0.62, r * 0.38, -0.25, 0, Math.PI * 2);
          ctx.ellipse(r * 0.58, -r * 0.1, r * 0.62, r * 0.38, 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Gold-trimmed velvet center knot
          ctx.fillStyle = '#f2c96b';
          ctx.beginPath();
          ctx.arc(0, -r * 0.05, r * 0.24, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (orb.shape === 'bell') {
          // Sculpted Metallic Golden Jingle Bell!
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(Math.sin(t * 2.2 + orb.phase) * 0.14);
          const bGrad = ctx.createLinearGradient(-r * 0.7, -r, r * 0.7, r);
          bGrad.addColorStop(0, '#fff7cc');
          bGrad.addColorStop(0.45, '#f2bd4e');
          bGrad.addColorStop(1, '#996515');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.moveTo(0, -r * 0.9);
          ctx.bezierCurveTo(r * 0.65, -r * 0.8, r * 0.78, r * 0.35, r * 0.95, r * 0.7);
          ctx.lineTo(-r * 0.95, r * 0.7);
          ctx.bezierCurveTo(-r * 0.78, r * 0.35, -r * 0.65, -r * 0.8, 0, -r * 0.9);
          ctx.closePath();
          ctx.fill();
          // Clapper ball & red bow accent on top
          ctx.fillStyle = '#ffdf85';
          ctx.beginPath();
          ctx.arc(0, r * 0.82, r * 0.24, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#d92638';
          ctx.beginPath();
          ctx.arc(0, -r * 0.88, r * 0.22, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (orb.shape === 'holly') {
          // Frosted Natural Pinecone & Trio of Glossy Red Holly Berries!
          ctx.save();
          ctx.translate(sx, sy);
          // Pinecone oval with snow scales
          ctx.fillStyle = '#5c3822';
          ctx.beginPath();
          ctx.ellipse(0, r * 0.18, r * 0.58, r * 0.82, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(225, 240, 255, 0.58)';
          ctx.lineWidth = Math.max(0.8, 1.1 * scale);
          ctx.beginPath();
          ctx.arc(0, -r * 0.05, r * 0.42, 0.2, Math.PI - 0.2);
          ctx.arc(0, r * 0.32, r * 0.44, 0.2, Math.PI - 0.2);
          ctx.stroke();
          // Trio of glossy crimson holly berries on top
          ctx.fillStyle = '#e62e42';
          [[-r * 0.34, -r * 0.52], [r * 0.34, -r * 0.52], [0, -r * 0.78]].forEach(([bx, by]) => {
            ctx.beginPath();
            ctx.arc(bx, by, r * 0.28, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.7)';
            ctx.beginPath();
            ctx.arc(bx - r * 0.08, by - r * 0.08, r * 0.08, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#e62e42';
          });
          ctx.restore();
        } else if (orb.shape === 'candle') {
          const flameFlicker = 0.85 + 0.18 * Math.sin(t * 9 + orb.phase);
          ctx.fillStyle = 'rgba(246, 240, 224, 0.92)';
          ctx.fillRect(sx - r * 0.24, sy, r * 0.48, r * 1.05);
          ctx.beginPath();
          ctx.ellipse(sx, sy - r * 0.38 * flameFlicker, r * 0.34, r * 0.62 * flameFlicker, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#fff3b0';
          ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(sx - r * 0.34, sy - r * 0.34, r * 0.08, sx, sy, r);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.28, col);
          grad.addColorStop(0.85, hexWithAlpha(col, 0.88));
          grad.addColorStop(1, 'rgba(10, 12, 20, 0.72)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(245, 214, 142, 0.88)';
          ctx.fillRect(sx - r * 0.24, sy - r * 1.12, r * 0.48, r * 0.24);
        }
      }
    }

    // 16. Train Steam, Crown Star, Magic Effects & Foreground Snow
    updateAndDrawTrainSteam();
    drawCrownStar(theme, t);
    updateAndDrawEffects();
    updateAndDrawSnow(t);
  }

  function updateAndDrawTrainSteam() {
    const steamSprite = getGlowSprite('#d8ecff', 48, false);
    const effWind = (state.wind + state.windGust) * 0.48;
    ctx.save();
    for (let i = trainSteam.length - 1; i >= 0; i--) {
      const s = trainSteam[i];
      // Real hot-steam buoyancy & ambient wind entrainment
      s.vx += (effWind - s.vx) * 0.045;
      s.vy *= 0.985;
      s.x += s.vx;
      s.y += s.vy;
      s.r += 0.36;
      s.life -= 0.015;
      if (s.life <= 0) { trainSteam.splice(i, 1); continue; }
      const sz = s.r * 3.8;
      ctx.globalAlpha = Math.min(0.46, s.life * 0.44);
      ctx.drawImage(steamSprite, s.x - sz * 0.5, s.y - sz * 0.5, sz, sz);
    }
    ctx.restore();
  }

  function updateAndDrawFireworks() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      if (fw.stage === 'rocket') {
        fw.x += fw.vx;
        fw.y += fw.vy;
        fw.life--;
        const sprite = getGlowSprite(fw.colorA, 32, true);
        ctx.drawImage(sprite, fw.x - 10, fw.y - 10, 20, 20);
        magicTrail.push({
          x: fw.x, y: fw.y,
          vx: (Math.random() - 0.5) * 0.6, vy: 0.8 + Math.random() * 0.8,
          r: 1.5, life: 0.72, decay: 0.06, color: fw.colorA
        });

        if (fw.life <= 0) {
          fw.stage = 'burst';
          musicBox.playFireworkPop();
          const sparkCount = 68;
          for (let s = 0; s < sparkCount; s++) {
            const angle = (s / sparkCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.16;
            const ring = s % 3 === 0 ? 0.5 : 1.0;
            const speed = (1.8 + Math.random() * 5.0) * ring;
            fw.sparks.push({
              x: fw.x, y: fw.y,
              vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
              life: 1, decay: 0.012 + Math.random() * 0.011,
              size: 2.3 + Math.random() * 2.2,
              color: s % 2 === 0 ? fw.colorA : fw.colorB
            });
          }
        }
      } else {
        let alive = 0;
        for (let s = fw.sparks.length - 1; s >= 0; s--) {
          const sp = fw.sparks[s];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vx *= 0.968;
          sp.vy = sp.vy * 0.968 + 0.048;
          sp.life -= sp.decay;
          if (sp.life <= 0) { fw.sparks.splice(s, 1); continue; }
          alive++;
          const sprite = getGlowSprite(sp.color, 32, true);
          const sz = sp.size * 5.0 * sp.life * Math.min(1.35, state.bloomMultiplier);
          ctx.globalAlpha = Math.max(0, sp.life);
          ctx.drawImage(sprite, sp.x - sz / 2, sp.y - sz / 2, sz, sz);
        }
        if (alive === 0) fireworks.splice(i, 1);
      }
    }
    ctx.restore();
  }

  function updateAndDrawEffects() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += (rp.maxR - rp.r) * 0.12;
      rp.alpha *= 0.9;
      if (rp.alpha < 0.02) { ripples.splice(i, 1); continue; }
      ctx.strokeStyle = hexWithAlpha(rp.color, rp.alpha);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (let i = magicTrail.length - 1; i >= 0; i--) {
      const m = magicTrail[i];
      m.x += m.vx;
      m.y += m.vy;
      m.vy += 0.024;
      m.life -= m.decay;
      if (m.life <= 0) { magicTrail.splice(i, 1); continue; }
      const sprite = getGlowSprite(m.color, 32, true);
      const sz = m.r * 5.2 * Math.min(1, m.life);
      ctx.globalAlpha = Math.max(0, Math.min(1, m.life));
      ctx.drawImage(sprite, m.x - sz / 2, m.y - sz / 2, sz, sz);
    }
    ctx.restore();
  }

  function updateAndDrawSnow(t) {
    const counts = [65, 165, 250, 320];
    const speeds = [0.65, 1.0, 1.55, 2.35];
    const activeCount = counts[state.snowMode] || 165;
    const speedMult = speeds[state.snowMode] || 1.0;
    const wind = (state.wind + state.windGust) * 1.15;

    for (let i = 0; i < activeCount; i++) {
      const f = snowflakes[i];
      if (!prefersReducedMotion) {
        f.y += f.vy * speedMult;
        f.x += (f.vx + wind + Math.sin(t * f.swaySpeed + f.swayPhase) * 0.42) * f.depth;

        const dx = f.x - state.pointerX;
        const dy = f.y - state.pointerY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 9200 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const push = ((96 - dist) / 96) * 2.0;
          f.x += (dx / dist) * push;
          f.y += (dy / dist) * push;
        }
      }

      if (f.y > state.height + 12) { f.y = -12; f.x = Math.random() * state.width; }
      if (f.x > state.width + 12) f.x = -12;
      if (f.x < -12) f.x = state.width + 12;

      ctx.fillStyle = `rgba(235, 245, 255, ${f.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function updateHoverTooltip(photo, wishOrb) {
    state.hoveredPhoto = photo;
    state.hoveredWish = wishOrb;

    if (photo && photo._screen) {
      wishTooltip.style.left = `${photo._screen.sx}px`;
      wishTooltip.style.top = `${photo._screen.sy - 34 * photo._screen.scale}px`;
      wishTooltipDot.style.background = THEMES[state.themeKey].starGlow;
      wishTooltipDot.style.color = THEMES[state.themeKey].starGlow;
      wishTooltipText.textContent = photo.title;
      wishTooltipMeta.textContent = '已自动停留 · 点击放大细看';
      wishTooltip.classList.add('visible');
      wishTooltip.setAttribute('aria-hidden', 'false');
    } else if (wishOrb && wishOrb._screen) {
      wishTooltip.style.left = `${wishOrb._screen.sx}px`;
      wishTooltip.style.top = `${wishOrb._screen.sy}px`;
      wishTooltipDot.style.background = wishOrb.customColor;
      wishTooltipDot.style.color = wishOrb.customColor;
      wishTooltipText.textContent = wishOrb.wish;
      wishTooltipMeta.textContent = wishOrb.author || '圣诞心愿灯';
      wishTooltip.classList.add('visible');
      wishTooltip.setAttribute('aria-hidden', 'false');
    } else {
      wishTooltip.classList.remove('visible');
      wishTooltip.setAttribute('aria-hidden', 'true');
    }
  }

  // =============================
  // 11. Resize & Main Loop
  // =============================
  function resize() {
    const prevW = state.width;
    const prevH = state.height;
    const nextW = window.innerWidth;
    const nextH = window.innerHeight;
    if (nextW <= 0 || nextH <= 0) return;

    state.width = nextW;
    state.height = nextH;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

    if (snowflakes.length > 0 && (prevW <= 10 || prevH <= 10 || Math.abs(nextW - prevW) > 220)) {
      scatterSnowflakes();
    }
  }

  let lastFrame = performance.now();
  function animate(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    state.time += dt;
    updateAndDrawScene(dt);
    requestAnimationFrame(animate);
  }

  // =============================
  // 12. Events & Studio Wiring
  // =============================
  const musicBox = new HolidayMusicBox(() => { state.musicPulse = 1.0; });

  function markInteracted() {
    if (!state.hasInteracted) {
      state.hasInteracted = true;
      siteHint.classList.add('dimmed');
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    state.dragging = true;
    state.dragDist = 0;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    markInteracted();
  });

  canvas.addEventListener('pointermove', (e) => {
    state.pointerX = e.clientX;
    state.pointerY = e.clientY;

    if (state.dragging) {
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.dragDist += Math.hypot(dx, dy);
      state.rotY += dx * 0.0075;
      state.rotVelY = dx * 0.0045;
      state.targetPitch = Math.max(-0.26, Math.min(0.48, state.targetPitch + dy * 0.0035));
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    } else if (!prefersReducedMotion && Math.random() < 0.48) {
      const theme = THEMES[state.themeKey];
      magicTrail.push({
        x: e.clientX + (Math.random() - 0.5) * 6,
        y: e.clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.35 - Math.random() * 0.45,
        r: 1.2 + Math.random() * 1.4,
        life: 0.72,
        decay: 0.032,
        color: Math.random() < 0.65 ? theme.starGlow : theme.ribbonA
      });
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!state.dragging) return;
    state.dragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    if (state.dragDist < 7) handleSceneClick(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerleave', () => {
    state.pointerX = -999;
    state.pointerY = -999;
    updateHoverTooltip(null, null);
  });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    state.targetZoom = Math.max(0.72, Math.min(1.45, state.targetZoom - e.deltaY * 0.0008));
    zoomSlider.value = state.targetZoom.toFixed(2);
    zoomVal.textContent = `${Math.round(state.targetZoom * 100)}%`;
    markInteracted();
  }, { passive: false });

  function handleSceneClick(x, y) {
    // 1. Check Hanging Photo Frame Click -> Pause & Zoom Lightbox!
    if (state.layers.photos) {
      let bestIdx = -1;
      let bestZ = Infinity;
      for (let i = 0; i < photoOrnaments.length; i++) {
        const ph = photoOrnaments[i];
        const p = ph._screen;
        if (!p || p.z > 200) continue;
        const halfW = 32 * p.scale * ph.hoverScale;
        const halfH = 36 * p.scale * ph.hoverScale;
        if (Math.abs(x - p.sx) < halfW && Math.abs(y - p.sy) < halfH && p.z < bestZ) {
          bestZ = p.z;
          bestIdx = i;
        }
      }
      if (bestIdx !== -1) {
        openPhotoShowcase(bestIdx);
        return;
      }
    }

    // 2. Crown Star Click
    const distCrown = Math.hypot(x - state.crownScreenPos.x, y - state.crownScreenPos.y);
    if (state.mode !== 'nebula' && distCrown < state.crownScreenPos.r) {
      triggerAuroraCascade();
      return;
    }

    // 4. Holiday Train Click -> Authentic Whistle & Cylinder Steam Burst!
    if (state.layers.train && state.mode === 'tree') {
      const distTrain = Math.hypot(x - state.trainScreenPos.x, y - state.trainScreenPos.y);
      if (distTrain < state.trainScreenPos.r) {
        triggerTrainWhistleBurst();
        return;
      }
    }

    // 5. Gift Boxes Click
    if (state.mode === 'tree') {
      for (let i = 0; i < giftBoxes.length; i++) {
        const g = giftBoxes[i];
        if (g._screen && Math.hypot(x - g._screen.sx, y - g._screen.sy) < 30 * g._screen.scale) {
          triggerGiftSurprise(g._screen);
          return;
        }
      }
    }

    // 6. Existing Ornaments / Wish Lanterns
    for (let i = ornaments.length - 1; i >= 0; i--) {
      const orb = ornaments[i];
      if (!orb._screen) continue;
      const d = Math.hypot(x - orb._screen.sx, y - orb._screen.sy);
      if (d < Math.max(15, orb.radius * orb._screen.scale * 1.6)) {
        orb.spark = 1.0;
        const col = orb.customColor || THEMES[state.themeKey].ornaments[orb.colorSlot % 6];
        spawnRipple(orb._screen.sx, orb._screen.sy, col, 82);
        musicBox.playChime(i);
        if (orb.wish) showToast(`心愿：${orb.wish}`);
        return;
      }
    }

    // 7. Tree Surface -> Hang new glowing ornament
    if (state.mode === 'tree') {
      const hit = screenToTreeSurface(x, y);
      if (hit) {
        addCustomOrnamentAt(hit);
        return;
      }
    }

    // 8. Night Sky -> Firework
    launchFirework(x, Math.min(y, state.height * 0.62));
  }

  // Drag & Drop Image Files Directly Onto the Christmas Tree!
  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    dropOverlay.classList.add('active');
    dropOverlay.setAttribute('aria-hidden', 'false');
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      dropOverlay.classList.remove('active');
      dropOverlay.setAttribute('aria-hidden', 'true');
    }
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    dropOverlay.classList.remove('active');
    dropOverlay.setAttribute('aria-hidden', 'true');
    if (e.dataTransfer && e.dataTransfer.files) {
      handleUploadedPhotos(e.dataTransfer.files, { x: e.clientX, y: e.clientY });
    }
  });

  // Photo Upload & Lightbox Controls
  photoDockBtn.addEventListener('click', () => {
    photoFileInput.click();
    markInteracted();
  });
  drawerAddPhotoBtn.addEventListener('click', () => photoFileInput.click());
  photoAddMoreBtn.addEventListener('click', () => photoFileInput.click());
  drawerBrowsePhotoBtn.addEventListener('click', () => openPhotoShowcase(0));

  photoFileInput.addEventListener('change', () => {
    if (photoFileInput.files && photoFileInput.files.length > 0) {
      handleUploadedPhotos(photoFileInput.files);
      photoFileInput.value = '';
    }
  });

  closePhotoBtn.addEventListener('click', closePhotoShowcase);
  photoModal.addEventListener('click', (e) => {
    if (e.target === photoModal) closePhotoShowcase();
  });
  photoPrevBtn.addEventListener('click', () => openPhotoShowcase(state.activePhotoIdx - 1));
  photoNextBtn.addEventListener('click', () => openPhotoShowcase(state.activePhotoIdx + 1));
  photoTitleInput.addEventListener('input', () => {
    if (state.activePhotoIdx >= 0 && photoOrnaments[state.activePhotoIdx]) {
      photoOrnaments[state.activePhotoIdx].title = photoTitleInput.value.trim() || '圣诞回忆';
    }
  });
  photoDeleteBtn.addEventListener('click', () => {
    if (state.activePhotoIdx >= 0 && photoOrnaments[state.activePhotoIdx]?.isCustom) {
      photoOrnaments.splice(state.activePhotoIdx, 1);
      updatePhotoCount();
      showToast('已取下该照片');
      if (photoOrnaments.length === 0) closePhotoShowcase();
      else openPhotoShowcase(state.activePhotoIdx);
    }
  });

  // Studio Drawer Controls
  function toggleStudioDrawer(forceVal = null) {
    const next = forceVal !== null ? forceVal : !studioDrawer.classList.contains('open');
    studioDrawer.classList.toggle('open', next);
    studioDrawer.setAttribute('aria-hidden', String(!next));
    studioToggleBtn.classList.toggle('active', next);
    studioToggleBtn.setAttribute('aria-expanded', String(next));
  }
  studioToggleBtn.addEventListener('click', () => { toggleStudioDrawer(); markInteracted(); });
  closeDrawerBtn.addEventListener('click', () => toggleStudioDrawer(false));

  document.querySelectorAll('#lightShowGroup .mode-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.lightShow = chip.dataset.show;
      document.querySelectorAll('#lightShowGroup .mode-chip').forEach(c => c.classList.toggle('active', c === chip));
      musicBox.playChime();
      showToast(`灯效节目：${chip.textContent}`);
    });
  });

  fireworkSalvoBtn.addEventListener('click', () => { launchFireworkSalvo(); markInteracted(); });
  trainWhistleBtn.addEventListener('click', triggerTrainWhistleBurst);
  meteorShowerBtn.addEventListener('click', triggerMeteorShower);
  auroraWaveBtn.addEventListener('click', triggerAuroraCascade);
  openGiftsBtn.addEventListener('click', () => triggerGiftSurprise());
  windGustBtn.addEventListener('click', triggerWindGust);

  const snowNames = ['微雪', '细雪', '漫雪', '暴雪'];
  function formatWindLabel(v) {
    if (Math.abs(v) < 0.08) return '无风 0.0';
    const dir = v > 0 ? '右风' : '左风';
    const mag = Math.abs(v);
    const desc = mag > 1.4 ? '强' : (mag > 0.6 ? '清' : '微');
    return `${desc}${dir} ${v > 0 ? '+' : ''}${v.toFixed(1)}`;
  }

  windSlider.addEventListener('input', () => {
    state.wind = parseFloat(windSlider.value);
    windVal.textContent = formatWindLabel(state.wind);
  });
  trainThrottleSlider.addEventListener('input', () => {
    state.trainThrottle = parseFloat(trainThrottleSlider.value);
    trainThrottleVal.textContent = state.trainThrottle === 0 ? '停车' : `${state.trainThrottle.toFixed(1)}×`;
  });
  spinSlider.addEventListener('input', () => {
    state.spinMultiplier = parseFloat(spinSlider.value);
    spinVal.textContent = state.spinMultiplier === 0 ? '静止' : `${state.spinMultiplier.toFixed(1)}×`;
  });
  bloomSlider.addEventListener('input', () => {
    state.bloomMultiplier = parseFloat(bloomSlider.value);
    bloomVal.textContent = `${state.bloomMultiplier.toFixed(2)}×`;
  });
  snowSlider.addEventListener('input', () => {
    state.snowMode = parseInt(snowSlider.value, 10);
    snowVal.textContent = snowNames[state.snowMode];
  });
  zoomSlider.addEventListener('input', () => {
    state.targetZoom = parseFloat(zoomSlider.value);
    zoomVal.textContent = `${Math.round(state.targetZoom * 100)}%`;
  });

  togglePhotos.addEventListener('change', () => { state.layers.photos = togglePhotos.checked; });
  toggleTrain.addEventListener('change', () => { state.layers.train = toggleTrain.checked; });
  toggleRays.addEventListener('change', () => { state.layers.rays = toggleRays.checked; });
  toggleVillage.addEventListener('change', () => { state.layers.village = toggleVillage.checked; });
  toggleFireflies.addEventListener('change', () => { state.layers.fireflies = toggleFireflies.checked; });
  toggleMirror.addEventListener('change', () => { state.layers.mirror = toggleMirror.checked; });

  resetSceneBtn.addEventListener('click', () => {
    state.wind = 0.3;
    state.windGust = 0;
    state.trainThrottle = 1.0;
    state.spinMultiplier = 1.0;
    state.bloomMultiplier = 1.15;
    state.snowMode = 1;
    state.targetZoom = 1.0;
    state.targetPitch = 0.09;
    state.lightShow = 'breathing';
    state.layers = { photos: true, train: true, rays: true, village: true, fireflies: true, mirror: true };

    windSlider.value = '0.3'; windVal.textContent = formatWindLabel(0.3);
    trainThrottleSlider.value = '1'; trainThrottleVal.textContent = '1.0×';
    spinSlider.value = '1'; spinVal.textContent = '1.0×';
    bloomSlider.value = '1.15'; bloomVal.textContent = '1.15×';
    snowSlider.value = '1'; snowVal.textContent = '细雪';
    zoomSlider.value = '1'; zoomVal.textContent = '100%';
    togglePhotos.checked = true;
    toggleTrain.checked = true;
    toggleRays.checked = true;
    toggleVillage.checked = true;
    toggleFireflies.checked = true;
    toggleMirror.checked = true;
    document.querySelectorAll('#lightShowGroup .mode-chip').forEach(c => c.classList.toggle('active', c.dataset.show === 'breathing'));
    musicBox.playChime();
    showToast('已重置视角与全部光影参数');
  });

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.mode;
      if (nextMode === state.mode) return;
      state.mode = nextMode;
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      if (nextMode === 'crystal') {
        state.crystalPhase = 0;
        state.targetPitch = 0.05;
      } else {
        state.rotVelY = 0.04;
        state.targetPitch = 0.09;
      }
      musicBox.playArpeggio();
      const labels = {
        tree: '星光汇聚 · 圣诞圣树',
        nebula: '星尘绽放 · 冬夜星云',
        crystal: '冰晶凝结 · 六棱雪冠',
        heart: '星辉成心 · 炽爱冬日'
      };
      showToast(labels[nextMode]);
      markInteracted();
    });
  });

  document.querySelectorAll('.theme-orb').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTheme = btn.dataset.theme;
      state.themeKey = nextTheme;
      document.body.dataset.theme = nextTheme;
      document.querySelectorAll('.theme-orb').forEach(b => b.classList.toggle('active', b === btn));
      state.auroraPulse = 0.7;
      musicBox.playChime();
      showToast(`已切换光影主题：${THEMES[nextTheme].name}`);
      markInteracted();
    });
  });

  musicBtn.addEventListener('click', () => {
    const isPlaying = musicBox.toggle();
    musicBtn.classList.toggle('active', isPlaying);
    musicLabel.textContent = isPlaying ? musicBox.getCurrentSongName() : '八音盒';
    showToast(isPlaying ? `正在演奏：${musicBox.getCurrentSongName()}` : '八音盒已静音');
    markInteracted();
  });

  nextSongBtn.addEventListener('click', () => {
    const songName = musicBox.nextSong();
    if (!musicBox.playing) { musicBox.start(); musicBtn.classList.add('active'); }
    musicLabel.textContent = songName;
    showToast(`切换曲目：${songName}`);
    markInteracted();
  });

  function toggleZenMode(forceVal = null) {
    const next = forceVal !== null ? forceVal : !document.body.classList.contains('zen-mode');
    document.body.classList.toggle('zen-mode', next);
  }
  zenToggleBtn.addEventListener('click', () => toggleZenMode(true));
  zenRestoreBtn.addEventListener('click', () => toggleZenMode(false));

  fireworkBtn.addEventListener('click', () => { launchFireworkSalvo(); markInteracted(); });

  function openWishModal() {
    wishModal.classList.add('open');
    wishModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => wishInput.focus(), 80);
  }
  function closeWishModal() {
    wishModal.classList.remove('open');
    wishModal.setAttribute('aria-hidden', 'true');
  }
  wishBtn.addEventListener('click', () => { openWishModal(); markInteracted(); });
  closeWishBtn.addEventListener('click', closeWishModal);
  wishModal.addEventListener('click', (e) => { if (e.target === wishModal) closeWishModal(); });

  document.querySelectorAll('.color-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.selectedLanternColor = dot.dataset.color;
      document.querySelectorAll('.color-dot').forEach(d => d.classList.toggle('active', d === dot));
    });
  });

  inspireWishBtn.addEventListener('click', () => {
    wishInput.value = WISH_PRESETS[Math.floor(Math.random() * WISH_PRESETS.length)];
    wishInput.focus();
  });

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = wishInput.value.trim();
    if (!text) return;
    if (state.mode !== 'tree') {
      state.mode = 'tree';
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === 'tree'));
    }
    const u = 0.24 + Math.random() * 0.52;
    const r = treeProfileRadius(u) * 1.05 + 13;
    const frontAngle = -state.rotY - Math.PI / 2 + (Math.random() - 0.5) * 1.0;
    addCustomOrnamentAt({
      x: Math.cos(frontAngle) * r,
      y: TREE_BASE_Y + u * TREE_H,
      z: Math.sin(frontAngle) * r,
      u
    }, text, state.selectedLanternColor);
    wishInput.value = '';
    closeWishModal();
  });

  snapshotBtn.addEventListener('click', () => {
    const snap = document.createElement('canvas');
    snap.width = canvas.width;
    snap.height = canvas.height;
    const sctx = snap.getContext('2d');
    sctx.drawImage(canvas, 0, 0);

    const scale = state.dpr;
    const pad = 34 * scale;
    sctx.save();
    sctx.textAlign = 'left';
    sctx.fillStyle = 'rgba(247, 242, 232, 0.94)';
    sctx.font = `600 ${28 * scale}px "Cormorant Garamond", "Noto Serif SC", Georgia, serif`;
    sctx.fillText('冬至星冕 · Merry Christmas 2026', pad, snap.height - pad - 18 * scale);

    const wishTotal = ornaments.filter(o => o.wish).length;
    sctx.fillStyle = 'rgba(245, 208, 138, 0.84)';
    sctx.font = `400 ${13 * scale}px "Plus Jakarta Sans", "PingFang SC", sans-serif`;
    sctx.fillText(`已珍藏 ${photoOrnaments.length} 张记忆相片 · ${wishTotal} 盏圣诞心愿灯 · ${THEMES[state.themeKey].name}`, pad, snap.height - pad + 4 * scale);
    sctx.restore();

    const link = document.createElement('a');
    link.download = `christmas-tree-2026-${state.themeKey}.png`;
    link.href = snap.toDataURL('image/png');
    link.click();
    musicBox.playChime(5);
    showToast('高清圣诞明信片已保存');
  });

  window.addEventListener('keydown', (e) => {
    if (photoModal.classList.contains('open')) {
      if (e.key === 'Escape') closePhotoShowcase();
      else if (e.key === 'ArrowLeft' && document.activeElement !== photoTitleInput) openPhotoShowcase(state.activePhotoIdx - 1);
      else if (e.key === 'ArrowRight' && document.activeElement !== photoTitleInput) openPhotoShowcase(state.activePhotoIdx + 1);
      return;
    }
    if (wishModal.classList.contains('open')) {
      if (e.key === 'Escape') closeWishModal();
      return;
    }
    const key = e.key.toLowerCase();
    if (e.key === ' ') {
      e.preventDefault();
      const order = ['tree', 'nebula', 'crystal', 'heart'];
      const next = order[(order.indexOf(state.mode) + 1) % order.length];
      document.querySelector(`.seg-btn[data-mode="${next}"]`).click();
    } else if (key === 'm') musicBtn.click();
    else if (key === 'f') launchFireworkSalvo();
    else if (key === 'h') toggleZenMode();
    else if (key === 'c') toggleStudioDrawer();
    else if (key === 's') triggerMeteorShower();
  });

  window.addEventListener('resize', resize);

  // =============================
  // 13. Boot Sequence
  // =============================
  resize();
  buildSceneData();
  scatterSnowflakes();
  requestAnimationFrame(animate);

  setTimeout(() => { state.auroraPulse = 0.72; }, 350);
})();
