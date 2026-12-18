(function () {
    'use strict';
    if (window.HapsetmeProClient) return;
    window.HapsetmeProClient = true;

    // ─────────────────────────────────────────────────────────────────
    //  DRAXYED VOICE CONFIGURATION & PERSISTENCE (UP TO 600% BOOST)
    // ─────────────────────────────────────────────────────────────────
    const DEFAULT_CONFIG = {
        enabled: true,
        monitor: false,
        lang: 'tr',
        currentVoice: 'Deep Male',
        voiceVolume: 200,     // 10% to 600% (Default 200% — clean & loud)
        speechSpeed: 1.0,     // 1.00x to 3.00x
        pitchShift: -3.5,
        timbre: 80,
        intonation: 12,
        strength: 200,        // 10% to 600%
        bassBoost: 92,        // 0% to 100% Deep Bass Power
        vocalFocusGate: true, // Noise & Room Air Gate
        gateThreshold: -45,   // -60dB to -20dB
        clarityBoost: true,
        eq: [10, 11, 8, 4, 0, 1, 3, 4, 3, 1], // 10 bands with strong bass
        effectsEnabled: true,
        echoEnabled: true,
        echoLevel: 65,
        delayMs: 720,
        distortionEnabled: false,
        distortionLevel: 15,
        robotEnabled: false,
        robotRate: 55,
        radioEnabled: false,
        bitcrushEnabled: false,
        reverbLevel: 0,
        outputVolume: 100,
        noiseReduction: 55,
        trebleGain: 0,
        effectIntensity: 100,
        customPresets: [],
        shortcuts: { F1: 'DEMON', F2: 'MONSTER', F3: 'NORMAL', F4: 'SOUNDPAD', F5: 'STOP' }
    };

    let CONFIG = Object.assign({}, DEFAULT_CONFIG);
    const STORAGE_KEY = 'DRAXYED_PRO_MORPHVOX_CONFIG_V9';

    function loadConfig() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                Object.assign(CONFIG, parsed);
            }
        } catch (e) {
            console.warn('[DRAXYED VOICE] Config load error:', e);
        }
    }

    function saveConfig() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(CONFIG));
        } catch (e) {
            console.warn('[DRAXYED VOICE] Config save error:', e);
        }
    }

    loadConfig();

    // ─────────────────────────────────────────────────────────────────
    //  DISTINCT, HEAVY-BASS VOICE PROFILES
    // ─────────────────────────────────────────────────────────────────
    const VOICE_PROFILES = {
        'Deep Male': {
            desc: 'Tok, baslı ve karizmatik radyo spikeri bariton tonu',
            pitch: -3.5, timbre: 80, intonation: 12, strength: 220,
            speed: 1.0, bass: 85, distortion: 0, robot: 0, radio: 0,
            avatar: '🎙️'
        },
        'Bass God': {
            desc: 'Maksimum alt bas gücü, odayı titreten göğüs tonu',
            pitch: -4.5, timbre: 68, intonation: 10, strength: 280,
            speed: 1.0, bass: 100, distortion: 10, robot: 0, radio: 0,
            avatar: '🔊'
        },
        'Monster': {
            desc: 'Korkunç, çok derin ve sarsıcı dev canavar sesi',
            pitch: -7.0, timbre: 50, intonation: 8, strength: 250,
            speed: 0.95, bass: 95, distortion: 25, robot: 0, radio: 0,
            avatar: '💀'
        },
        'Fast Talker': {
            desc: 'Kelimeleri anında seri, hızlı ve akıcı konuşturan mod',
            pitch: 0.4, timbre: 105, intonation: 18, strength: 200,
            speed: 1.85, bass: 50, distortion: 0, robot: 0, radio: 0,
            avatar: '⚡'
        },
        'Ultra Turbo': {
            desc: 'Aşırı hızlı, roket gibi konuşma (2.5x - 3.0x hızlandırma)',
            pitch: 1.2, timbre: 110, intonation: 25, strength: 220,
            speed: 2.60, bass: 45, distortion: 0, robot: 0, radio: 0,
            avatar: '🚀'
        },
        'Middle Aged Male': {
            desc: 'Doğal, sıcak ve net yetişkin erkek konuşması',
            pitch: -1.2, timbre: 95, intonation: 18, strength: 160,
            speed: 1.0, bass: 50, distortion: 0, robot: 0, radio: 0,
            avatar: '👔'
        },
        'Young Male': {
            desc: 'Net, enerjik ve parlak genç erkek tonu',
            pitch: 0.6, timbre: 105, intonation: 22, strength: 160,
            speed: 1.05, bass: 40, distortion: 0, robot: 0, radio: 0,
            avatar: '🧢'
        },
        'Old Male': {
            desc: 'Ses telleri titreyen gerçekçi yaşlı dede konuşması',
            pitch: -2.8, timbre: 120, intonation: 70, strength: 180,
            speed: 0.95, bass: 45, distortion: 15, robot: 0, radio: 0,
            avatar: '👴'
        },
        'Female': {
            desc: 'Doğal, akıcı ve pürüzsüz kadın sesi',
            pitch: 5.2, timbre: 130, intonation: 28, strength: 160,
            speed: 1.0, bass: 20, distortion: 0, robot: 0, radio: 0,
            avatar: '👩'
        },
        'Young Female': {
            desc: 'Tiz, neşeli ve enerjik anime/genç kız sesi',
            pitch: 7.2, timbre: 140, intonation: 35, strength: 170,
            speed: 1.08, bass: 15, distortion: 0, robot: 0, radio: 0,
            avatar: '🎀'
        },
        'Child': {
            desc: 'Çok sevimli, tiz çocuk sesi',
            pitch: 9.2, timbre: 155, intonation: 42, strength: 180,
            speed: 1.15, bass: 10, distortion: 0, robot: 0, radio: 0,
            avatar: '👶'
        },
        'Chipmunk': {
            desc: 'Aşırı hızlı konuşan, çok tiz sincap sesi',
            pitch: 11.0, timbre: 165, intonation: 50, strength: 200,
            speed: 1.70, bass: 10, distortion: 0, robot: 0, radio: 0,
            avatar: '🐿️'
        },
        'Robot': {
            desc: '55Hz mekanik halka modülatörlü sibernetik robot',
            pitch: -2.2, timbre: 85, intonation: 0, strength: 190,
            speed: 1.0, bass: 60, distortion: 15, robot: 65, radio: 0,
            avatar: '🤖'
        },
        'Alien': {
            desc: 'Garip uzaylı frekans dalgalanması ve uzay rezonansı',
            pitch: 4.2, timbre: 120, intonation: 70, strength: 180,
            speed: 1.15, bass: 35, distortion: 20, robot: 40, radio: 0,
            avatar: '👽'
        },
        'Radio Host': {
            desc: '300-3400Hz telsiz/polis anonsu bandpass filtresi',
            pitch: -0.5, timbre: 100, intonation: 20, strength: 180,
            speed: 1.05, bass: 40, distortion: 10, robot: 0, radio: 1,
            avatar: '📻'
        },
        'Demon': {
            desc: 'Cehennemden gelen çift katmanlı distorsiyonlu iblis',
            pitch: -9.5, timbre: 45, intonation: 0, strength: 260,
            speed: 0.95, bass: 95, distortion: 45, robot: 25, radio: 0,
            avatar: '😈'
        }
    };

    // ─────────────────────────────────────────────────────────────────
    //  LOCALIZATION (TR & EN)
    // ─────────────────────────────────────────────────────────────────
    const I18N = {
        tr: {
            appTitle: 'DRAXYED VOICE',
            appSubtitle: 'Gerçek Zamanlı Ses Değiştirici & Efekt Konsolu',
            morphToggle: 'Dönüştür (Morph)',
            listenToggle: 'Dinle (Monitor)',
            secVoiceSel: 'Ses Seçimi (Voice Selection)',
            secTweakVoice: 'Sesi İnce Ayarla (Tweak Voice)',
            secEqualizer: 'Grafik Ekolayzer (10-Band EQ)',
            secSounds: 'Ses Efektleri / Soundboard',
            secVoiceEffects: 'Ses Efektleri & Eklentiler (Plugins)',
            pitchShift: 'Ses Perdesi (Pitch Shift):',
            speechSpeed: 'Ses Hızlandırma (Speed):',
            voiceVolume: 'Ses Arttırma (Boost %600):',
            bassBoost: 'Derin Bas Gücü (Bass Boost):',
            vocalFocus: 'Gürültü & Hava Kesici:',
            gateCutoff: 'Hava Kesme Eşiği (Gate):',
            timbre: 'Tını (Timbre):',
            intonation: 'Tonlama / Titreme (Intonation):',
            strength: 'Mikrofon Gücü (Strength %600):',
            btnReset: 'Sıfırla',
            btnSave: '💾 Kaydet',
            btnExport: '📤 Dışa Aktar',
            btnImport: '📥 İçe Aktar',
            btnDiscord: 'DRAXYED AUDIO',
            statusReady: 'Hazır',
            statusActive: 'DRAXYED: AKTİF (DSP AÇIK)',
            statusBypass: 'DRAXYED: PASİF (BYPASS)',
            devInfo: 'Geliştirici: Furkan Albayrak | Yardımcı: KARARSIZ DIFFNY',
            soundPlay: 'Çal',
            soundStop: 'Durdur',
            soundAdd: 'Ses Ekle'
        },
        en: {
            appTitle: 'DRAXYED VOICE',
            appSubtitle: 'Real-time Voice Changer & Audio Console',
            morphToggle: 'Morph',
            listenToggle: 'Listen',
            secVoiceSel: 'Voice Selection',
            secTweakVoice: 'Tweak Voice',
            secEqualizer: 'Graphic Equalizer',
            secSounds: 'Sounds',
            secVoiceEffects: 'Voice Effects',
            pitchShift: 'Pitch Shift:',
            speechSpeed: 'Speech Speedup:',
            voiceVolume: 'Volume Boost (%600):',
            bassBoost: 'Deep Bass Power:',
            vocalFocus: 'Air & Noise Cut:',
            gateCutoff: 'Air Gate Cutoff:',
            timbre: 'Timbre:',
            intonation: 'Intonation / Vibrato:',
            strength: 'Mic Strength (%600):',
            btnReset: 'Reset',
            btnSave: '💾 Save',
            btnExport: '📤 Export',
            btnImport: '📥 Import',
            btnDiscord: 'DRAXYED AUDIO',
            statusReady: 'Ready',
            statusActive: 'DRAXYED: ACTIVE',
            statusBypass: 'DRAXYED: BYPASS',
            devInfo: 'Creator: Furkan Albayrak | Co-Dev: KARARSIZ DIFFNY',
            soundPlay: 'Play',
            soundStop: 'Stop',
            soundAdd: 'Add Sound'
        }
    };
    const t = k => (I18N[CONFIG.lang] && I18N[CONFIG.lang][k]) || I18N.tr[k] || k;

    // ─────────────────────────────────────────────────────────────────
    //  FAST O(1) DSP WORKLET (NO LAG, NO CRACKLE, INSTANT SPEECH SPEEDUP)
    // ─────────────────────────────────────────────────────────────────
    const WORKLET_PROCESSOR_CODE = `
class HapsetmeDspProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.params = {
            enabled: true,
            pitchShift: -3.5,
            timbre: 80,
            speechSpeed: 1.0,
            voiceVolume: 200,
            strength: 200,
            bassBoost: 85,
            vocalFocusGate: true,
            gateThreshold: -45,
            intonation: 12,
            eq: [10, 11, 8, 4, 0, 1, 3, 4, 3, 1],
            effectsEnabled: true,
            echoEnabled: false,
            echoLevel: 65,
            distortionEnabled: false,
            distortionLevel: 15,
            robotEnabled: false,
            robotRate: 55,
            radioEnabled: false,
            bitcrushEnabled: false
        };

        // Pitch ring buffer (Yedekten birebir - sıfır cızırtı, kusursuz kaydırma)
        this.pbSz = 8192;
        this.pbL = new Float32Array(this.pbSz);
        this.pbR = new Float32Array(this.pbSz);
        this.pbW = 0;
        this.pbRd = 0.0;

        // Gate HPF (100Hz rumble kesici) & Gate Envelope
        this.hpCoef = Math.exp(-2 * Math.PI * 100 / 48000);
        this.hpX1 = 0;
        this.hpY1 = 0;
        this.gEnv = 0.0;

        // Formant / Timbre state (Yedekten)
        this.fm1L = 0; this.fm2L = 0;
        this.fm1R = 0; this.fm2R = 0;

        // 10-Band EQ + Bas Güçlendirici DF2-T
        this.eqFreqs = [30, 60, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
        this.eqQ = [1.2, 1.4, 1.2, 1.4, 1.2, 1.2, 1.2, 1.2, 1.2, 1.2];
        this.eqB = Array.from({ length: 10 }, () => new Float64Array(9));
        this.eqGp = new Float32Array(10).fill(1.0);
        this._initEQ();

        // Echo Buffer
        this.echoSize = 144000;
        this.echoBuf = new Float32Array(this.echoSize);
        this.echoPos = 0;

        // Robot & Intonation
        this.robotPhase = 0;
        this.intonationPhase = 0;

        this.port.onmessage = e => {
            if (e.data && e.data.type === 'UPDATE_CONFIG') {
                Object.assign(this.params, e.data.config);
            }
        };
    }

    _bqPeak(f0, Q, gainLin) {
        const SR = 48000;
        const dB = 20 * Math.log10(Math.max(gainLin, 1e-9));
        const A = Math.pow(10, dB / 40);
        const w0 = 2 * Math.PI * f0 / SR;
        const cw = Math.cos(w0), sw = Math.sin(w0);
        const al = sw / (2 * Q);
        const b0 = 1 + al * A, b1 = -2 * cw, b2 = 1 - al * A;
        const a0 = 1 + al / A, a1 = -2 * cw, a2 = 1 - al / A;
        const i = 1 / a0;
        return [b0 * i, b1 * i, b2 * i, a1 * i, a2 * i];
    }

    _initEQ() {
        for (let b = 0; b < 10; b++) {
            const [b0, b1, b2, a1, a2] = this._bqPeak(this.eqFreqs[b], this.eqQ[b], this.eqGp[b]);
            const bd = this.eqB[b];
            bd[0] = b0; bd[1] = b1; bd[2] = b2; bd[3] = a1; bd[4] = a2;
        }
    }

    _bqL(bd, x) {
        const y = bd[0] * x + bd[5];
        bd[5] = bd[1] * x - bd[3] * y + bd[6];
        bd[6] = bd[2] * x - bd[4] * y;
        return y;
    }

    process(inputs, outputs) {
        const inp = inputs[0];
        const out = outputs[0];
        if (!inp || !inp[0]) return true;

        const inL = inp[0];
        const inR = inp[1] || inp[0];
        const oL = out[0];
        const oR = out[1] || out[0];
        const len = inL.length;

        if (!this.params.enabled) {
            for (let i = 0; i < len; i++) {
                oL[i] = inL[i];
                if (out[1]) oR[i] = inR[i];
            }
            return true;
        }

        // EQ Gains güncelleme (Bas boost ile harmanlanmış)
        const bassLevel = (this.params.bassBoost !== undefined ? this.params.bassBoost : 80) / 100;
        let eqDirty = false;
        for (let b = 0; b < 10; b++) {
            let gainDb = this.params.eq[b] || 0;
            // 30Hz, 60Hz, 125Hz bas frekanslarına BassBoost faderını yedir
            if (b === 0) gainDb += bassLevel * 14;
            if (b === 1) gainDb += bassLevel * 18;
            if (b === 2) gainDb += bassLevel * 10;
            if (b >= 6) gainDb += ((this.params.trebleGain || 0) / 100) * (b - 5) * 1.2;

            const gainLin = Math.pow(10, gainDb / 20);
            if (Math.abs(gainLin - this.eqGp[b]) > 0.005) {
                this.eqGp[b] = gainLin;
                eqDirty = true;
            }
        }
        if (eqDirty) this._initEQ();

        // Kazanç (Volume & Strength - Temiz ve patlamayan yüksek ses)
        const volumeFactor = Math.max(0.1, (this.params.voiceVolume || 200) / 100);
        const strengthFactor = Math.max(0.2, (this.params.strength || 200) / 100);
        const outputFactor = Math.max(0, Math.min(1.5, (this.params.outputVolume || 100) / 100));
        const totalGain = Math.min(4.0, Math.sqrt(volumeFactor * strengthFactor) * 1.5) * outputFactor;

        // Pitch Shift & Intonation
        let currentPitch = this.params.pitchShift || 0;
        const intonAmt = (this.params.intonation || 0) / 100;
        if (intonAmt > 0.01) {
            this.intonationPhase = (this.intonationPhase + 0.008) % (Math.PI * 2);
            currentPitch += Math.sin(this.intonationPhase) * (intonAmt * 1.6);
        }
        const speed = Math.max(1.0, Math.min(3.0, this.params.speechSpeed || 1.0));
        // Pitch oranı: speed faderı da hızı ve adımı artırır
        const pitchRatio = Math.pow(2, currentPitch / 12) * speed;

        // Gate
        const gateActive = this.params.vocalFocusGate !== false;
        const gateThresh = Math.pow(10, (this.params.gateThreshold !== undefined ? this.params.gateThreshold : -45) / 20);

        // Formant / Timbre
        const formant = (this.params.timbre || 100) / 100;

        // Efektler
        const pEcho = this.params.effectsEnabled && this.params.echoEnabled;
        const echoMix = pEcho ? (this.params.echoLevel || 25) / 100 * Math.max(0, Math.min(1.5, (this.params.effectIntensity || 100) / 100)) : 0;
        const pDist = this.params.effectsEnabled && this.params.distortionEnabled;
        const distDrive = 1 + ((this.params.distortionLevel || 15) / 100) * 8 * Math.max(0, Math.min(1.5, (this.params.effectIntensity || 100) / 100));
        const pRobot = this.params.effectsEnabled && this.params.robotEnabled;
        const robotRate = 20 + ((this.params.robotRate || 55) / 100) * 110;
        const robotInc = (2 * Math.PI * robotRate) / 48000;
        const pRadio = this.params.effectsEnabled && this.params.radioEnabled;
        const pBitcrush = this.params.effectsEnabled && this.params.bitcrushEnabled;

        for (let i = 0; i < len; i++) {
            let L = inL[i];
            let R = inR[i];

            // 1. Gürültü ve Hava Kesici (HPF Gate - Yedekten)
            if (gateActive) {
                const mono = (L + R) * 0.5;
                const hp = mono - this.hpX1 + this.hpCoef * this.hpY1;
                this.hpX1 = mono; this.hpY1 = hp;
                const det = Math.abs(hp);
                if (det >= gateThresh) {
                    this.gEnv = this.gEnv + (1 - this.gEnv) * 0.15; // Hızlı açılma
                } else {
                    this.gEnv = this.gEnv * 0.985; // Yumuşak kapanma
                }
                L *= this.gEnv;
                R *= this.gEnv;
            }

            // 2. 10-Band EQ + Güçlü Bas
            for (let b = 0; b < 10; b++) {
                const bd = this.eqB[b];
                L = this._bqL(bd, L);
                R = this._bqL(bd, R);
            }

            // 3. Formant / Tını Şekillendirme
            if (Math.abs(formant - 1.0) > 0.02) {
                const fF = Math.min(0.45, 0.105 * formant);
                const fW = 2 * Math.PI * fF;
                const fA = Math.sin(fW) / 1.7;
                const fa0i = 1 / (1 + fA);
                const nL = (fA * L - fA * this.fm2L - (1 - fA) * this.fm1L) * fa0i;
                const nR = (fA * R - fA * this.fm2R - (1 - fA) * this.fm1R) * fa0i;
                this.fm2L = this.fm1L; this.fm1L = nL;
                this.fm2R = this.fm1R; this.fm1R = nR;
                L = L * 0.5 + nL * 0.5;
                R = R * 0.5 + nR * 0.5;
            }

            // 4. Doğal Pitch Shifter (Gecikmesiz, kesilmeyen Ring Buffer - Yedekten)
            this.pbL[this.pbW] = L;
            this.pbR[this.pbW] = R;
            this.pbW = (this.pbW + 1) & (this.pbSz - 1);

            if (Math.abs(pitchRatio - 1.0) > 0.005) {
                const ri = Math.floor(this.pbRd) & (this.pbSz - 1);
                const rf = this.pbRd - Math.floor(this.pbRd);
                const ri2 = (ri + 1) & (this.pbSz - 1);
                L = this.pbL[ri] + rf * (this.pbL[ri2] - this.pbL[ri]);
                R = this.pbR[ri] + rf * (this.pbR[ri2] - this.pbR[ri]);
                this.pbRd = (this.pbRd + pitchRatio) % this.pbSz;
            } else {
                const ri = (this.pbW - 1) & (this.pbSz - 1);
                L = this.pbL[ri];
                R = this.pbR[ri];
                this.pbRd = ri;
            }

            // 5. Efektler
            if (pDist) {
                L = Math.tanh(L * distDrive) / Math.tanh(distDrive);
                R = Math.tanh(R * distDrive) / Math.tanh(distDrive);
            }
            if (pRobot) {
                this.robotPhase = (this.robotPhase + robotInc) % (2 * Math.PI);
                const rm = Math.sin(this.robotPhase);
                L = L * 0.35 + (L * rm) * 0.65;
                R = R * 0.35 + (R * rm) * 0.65;
            }
            if (pRadio) {
                L = Math.tanh(L * 2.5) * 0.85;
                R = Math.tanh(R * 2.5) * 0.85;
            }
            if (pBitcrush) {
                const step = 0.05;
                L = Math.round(L / step) * step;
                R = Math.round(R / step) * step;
            }
            if (pEcho || (this.params.reverbLevel || 0) > 0) {
                const delaySamples = Math.max(2400, Math.min(this.echoSize - 1, (this.params.delayMs || 720) * 48));
                const echoRead = (this.echoPos - delaySamples + this.echoSize) % this.echoSize;
                const eSigL = this.echoBuf[echoRead];
                this.echoBuf[this.echoPos] = L + eSigL * 0.4;
                this.echoPos = (this.echoPos + 1) % this.echoSize;
                L = L * (1 - echoMix) + eSigL * echoMix;
                R = R * (1 - echoMix) + eSigL * echoMix;
            }
            // Short diffuse reflection layer: lightweight reverb control, sharing the existing delay line.
            const reverbMix = Math.max(0, Math.min(0.35, (this.params.reverbLevel || 0) / 300));
            if (reverbMix > 0) {
                const r1 = this.echoBuf[(this.echoPos - 1450 + this.echoSize) % this.echoSize] || 0;
                const r2 = this.echoBuf[(this.echoPos - 2350 + this.echoSize) % this.echoSize] || 0;
                const r3 = this.echoBuf[(this.echoPos - 3650 + this.echoSize) % this.echoSize] || 0;
                const r4 = this.echoBuf[(this.echoPos - 5100 + this.echoSize) % this.echoSize] || 0;
                const rv = r1 * 0.40 + r2 * 0.28 + r3 * 0.20 + r4 * 0.12;
                L = L * (1 - reverbMix) + rv * reverbMix;
                R = R * (1 - reverbMix) + rv * reverbMix;
            }

            // 6. Bas Doygunluğu & Kazanç (Asimetrik Saturation)
            L *= totalGain;
            R *= totalGain;

            // Yedekteki yumuşak Janicord Soft-Clip (Asla kulak tırmalamaz veya cızırdamaz)
            const softClip = v => {
                const a = Math.abs(v);
                return a <= 0.95 ? v : Math.sign(v) * (0.95 + Math.tanh((a - 0.95) * 4) * 0.04);
            };

            oL[i] = softClip(L);
            if (out[1]) oR[i] = softClip(R);
        }

        return true;
    }
}
registerProcessor('hapsetme-pro-dsp', HapsetmeDspProcessor);
`;

    // ─────────────────────────────────────────────────────────────────
    //  AUDIO CONTEXT & MULTI-CHANNEL STREAM MANAGEMENT
    // ─────────────────────────────────────────────────────────────────
    window.DiscordAudioContext = null;
    const NativeAudioContext = window.AudioContext || window.webkitAudioContext;

    function getOrCreateAudioContext() {
        if (!window.DiscordAudioContext || window.DiscordAudioContext.state === 'closed') {
            try {
                window.DiscordAudioContext = new NativeAudioContext({ latencyHint: 'interactive' });
            } catch (_) {
                window.DiscordAudioContext = new NativeAudioContext();
            }
        }
        if (window.DiscordAudioContext.state === 'suspended') {
            window.DiscordAudioContext.resume().catch(() => {});
        }
        return window.DiscordAudioContext;
    }

    window.AudioContext = function(...args) {
        let ctx;
        try { ctx = new NativeAudioContext(...args); } catch (_) { ctx = new NativeAudioContext(); }
        window.DiscordAudioContext = ctx;
        return ctx;
    };
    window.AudioContext.prototype = NativeAudioContext.prototype;

    let workletModulePromise = null;
    async function ensureWorkletLoaded(ctx) {
        if (ctx.__hapsetmeWorkletLoaded) return;
        if (!workletModulePromise) {
            const blob = new Blob([WORKLET_PROCESSOR_CODE], { type: 'application/javascript' });
            const blobUrl = URL.createObjectURL(blob);
            workletModulePromise = ctx.audioWorklet.addModule(blobUrl).then(() => {
                ctx.__hapsetmeWorkletLoaded = true;
            }).catch(e => {
                console.warn('[DRAXYED VOICE] Worklet already loaded or warning:', e);
                ctx.__hapsetmeWorkletLoaded = true;
            });
        }
        await workletModulePromise;
    }

    const CoreEngine = {
        activeNodes: new Set(),
        activeStreams: new Set(),
        monitorGain: null,

        async initWorklet(stream) {
            const ctx = getOrCreateAudioContext();
            if (ctx.state === 'suspended') {
                await ctx.resume().catch(() => {});
            }

            await ensureWorkletLoaded(ctx);

            const src = ctx.createMediaStreamSource(stream);
            const dst = ctx.createMediaStreamDestination();

            if (!this.monitorGain) {
                this.monitorGain = ctx.createGain();
                this.monitorGain.gain.value = CONFIG.monitor ? 1.0 : 0.0;
                this.monitorGain.connect(ctx.destination);
            }

            try {
                const node = new AudioWorkletNode(ctx, 'hapsetme-pro-dsp', {
                    numberOfInputs: 1,
                    numberOfOutputs: 1,
                    outputChannelCount: [2]
                });

                src.connect(node);
                node.connect(dst);
                node.connect(this.monitorGain);

                this.activeNodes.add(node);
                this.activeStreams.add({ src, dst, node, stream });

                node.port.postMessage({
                    type: 'UPDATE_CONFIG',
                    config: CONFIG
                });

                const audioTrack = stream.getAudioTracks()[0];
                if (audioTrack) {
                    audioTrack.addEventListener('ended', () => {
                        this.activeNodes.delete(node);
                        for (const rec of this.activeStreams) if (rec.node === node) this.activeStreams.delete(rec);
                        try { node.disconnect(); src.disconnect(); } catch (_) {}
                    });
                }

                console.log('[DRAXYED VOICE] Stream connected! Active channels:', this.activeNodes.size);
            } catch (err) {
                console.warn('[DRAXYED VOICE] Node creation fallback:', err);
                src.connect(dst);
            }

            window._DRAXYED_ENGINE = this;
            return dst.stream;
        },

        syncConfig() {
            this.activeNodes.forEach(node => {
                try {
                    node.port.postMessage({
                        type: 'UPDATE_CONFIG',
                        config: CONFIG
                    });
                } catch (_) {}
            });

            if (this.monitorGain && window.DiscordAudioContext) {
                this.monitorGain.gain.setValueAtTime(CONFIG.monitor ? 1.0 : 0.0, window.DiscordAudioContext.currentTime);
            }
        }
    };

    // ─────────────────────────────────────────────────────────────────
    //  MICROPHONE HOOK (ENABLE NATIVE NOISE SUPPRESSION + HARDWARE MIC)
    // ─────────────────────────────────────────────────────────────────
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const nativeGum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = async (constraints) => {
            if (constraints) {
                if (constraints.audio === true) {
                    constraints.audio = {
                        noiseSuppression: true,
                        echoCancellation: false,
                        autoGainControl: false
                    };
                } else if (constraints.audio && typeof constraints.audio === 'object') {
                    // Turn on browser AI noise suppression to clean hardware input
                    constraints.audio.noiseSuppression = true;
                    // Disable AGC so it does not fight or crush our 600% manual boost
                    constraints.audio.autoGainControl = false;
                }
            }
            try {
                const stream = await nativeGum(constraints);
                return await CoreEngine.initWorklet(stream);
            } catch (e) {
                console.warn('[DRAXYED VOICE] GUM Fallback:', e);
                return nativeGum(constraints);
            }
        };
    }

    // ─────────────────────────────────────────────────────────────────
    //  MORPHVOX PRO 3D CONSOLE UI (EXPANDED TO 600% BOOST & AIR CUTTER)
    // ─────────────────────────────────────────────────────────────────
    let isUiVisible = true;

    const UI = {
        panel: null,
        launcherBtn: null,

        init() {
            this.injectStyles();
            this.createLauncher();
            this.createConsole();
            this.bindEvents();
            this.applyVoice(CONFIG.currentVoice, false);
            initUltimateUI();
        },

        injectStyles() {
            const st = document.createElement('style');
            st.textContent = `
/* ── MORPHVOX PRO 3D RETRO-MODERN METALLIC DARK & RED STYLES ── */
#mv-console {
  position: fixed;
  top: 25px;
  right: 15px;
  width: 880px;
  background: linear-gradient(180deg, #2c2c2c 0%, #181818 100%);
  border: 1px solid #444;
  border-radius: 8px;
  box-shadow: 0 18px 60px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.22);
  z-index: 999999;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #e2e2e2;
  user-select: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.mv-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  background: linear-gradient(180deg, #222 0%, #111 100%);
  border-bottom: 1px solid #000;
  cursor: move;
}
.mv-tb-brand { display: flex; align-items: center; gap: 8px; }
.mv-logo-icon {
  width: 22px; height: 22px;
  background: linear-gradient(180deg, #d32f2f 0%, #8b0000 100%);
  border-radius: 4px;
  display: flex; align-items: center; justify-content: center;
  font: 900 13px/1 'Arial Black', sans-serif; color: #fff;
  border: 1px solid #ff5252; box-shadow: inset 0 1px 1px rgba(255,255,255,0.5);
}
.mv-tb-title { font-weight: 700; font-size: 13px; color: #fff; text-shadow: 0 1px 2px #000; }
.mv-tb-actions { display: flex; align-items: center; gap: 6px; }

.mv-btn-close {
  background: linear-gradient(180deg, #d32f2f 0%, #8b0000 100%);
  border: 1px solid #ff5252;
  border-radius: 3px;
  color: #fff; font-size: 11px; font-weight: 900;
  width: 22px; height: 20px;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
}
.mv-btn-close:hover { background: #f44336; }

.mv-menubar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 10px;
  background: linear-gradient(180deg, #333 0%, #202020 100%);
  border-bottom: 1px solid #111;
  font-size: 12px;
}
.mv-menu-links { display: flex; gap: 14px; color: #bbb; }
.mv-menu-links span:hover { color: #fff; cursor: pointer; }

.mv-toolbar-icons { display: flex; align-items: center; gap: 6px; }
.mv-icon-btn {
  padding: 3px 8px;
  background: linear-gradient(180deg, #444 0%, #222 100%);
  border: 1px solid #555;
  border-radius: 4px;
  font-size: 11px; font-weight: 600; color: #ddd;
  cursor: pointer; box-shadow: 0 1px 2px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
  display: flex; align-items: center; gap: 4px;
}
.mv-icon-btn:hover { background: linear-gradient(180deg, #555 0%, #333 100%); color: #fff; }
.mv-icon-btn.primary {
  background: linear-gradient(180deg, #c62828 0%, #800000 100%);
  border-color: #e53935; color: #fff;
}

.mv-grid {
  display: grid;
  grid-template-columns: 260px 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 10px;
  padding: 12px;
  background: #1c1c1c;
}

.mv-panel {
  background: #151515;
  border: 1px solid #2d2d2d;
  border-radius: 5px;
  box-shadow: inset 1px 1px 3px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.mv-header {
  background: linear-gradient(180deg, #c62828 0%, #8e0000 50%, #560000 100%);
  border-top: 1px solid #ff7961;
  border-bottom: 1px solid #330000;
  padding: 5px 8px;
  font-size: 11px; font-weight: 700; color: #fff;
  text-shadow: 0 1px 2px #000;
  display: flex; align-items: center; justify-content: space-between;
}

.mv-content { padding: 10px; display: flex; flex-direction: column; gap: 8px; }

.mv-voice-avatar-box {
  display: flex; align-items: center; gap: 10px;
  background: #101010; border: 1px solid #262626; border-radius: 4px; padding: 6px;
}
.mv-avatar-img {
  width: 50px; height: 50px;
  background: radial-gradient(circle, #333 0%, #0a0a0a 100%);
  border: 1px solid #d32f2f; border-radius: 4px;
  display: flex; align-items: center; justify-content: center;
  font-size: 26px;
}
.mv-voice-info { display: flex; flex-direction: column; gap: 2px; }
.mv-voice-name { font-weight: 800; font-size: 13px; color: #fff; }
.mv-voice-desc { font-size: 10px; color: #888; }

.mv-btn-row { display: flex; gap: 6px; margin-top: 4px; }
.mv-btn-toggle {
  flex: 1; padding: 5px 8px;
  background: linear-gradient(180deg, #333 0%, #202020 100%);
  border: 1px solid #444; border-radius: 4px;
  color: #aaa; font-weight: 700; font-size: 11px;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 4px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.15), 0 1px 2px rgba(0,0,0,0.5);
}
.mv-btn-toggle.active {
  background: linear-gradient(180deg, #2e7d32 0%, #1b5e20 100%);
  border-color: #4caf50; color: #fff;
  box-shadow: 0 0 10px rgba(76,175,80,0.4);
}

.mv-voice-list {
  height: 230px;
  background: #0d0d0d;
  border: 1px solid #222;
  border-radius: 4px;
  overflow-y: auto;
  padding: 4px 0;
}
.mv-voice-item {
  display: flex; align-items: center; gap: 8px;
  padding: 4px 10px;
  font-size: 11px; font-weight: 600; color: #ccc;
  cursor: pointer;
}
.mv-voice-item:hover { background: #222; color: #fff; }
.mv-voice-item.selected {
  background: #0d47a1; color: #fff;
  border-left: 3px solid #64b5f6;
}
.mv-led { width: 6px; height: 6px; border-radius: 50%; background: #4caf50; box-shadow: 0 0 6px #4caf50; }

.mv-fader-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.mv-fader-lbl { width: 130px; font-size: 11px; color: #ccc; font-weight: 600; }
.mv-fader-wrap { flex: 1; position: relative; height: 16px; display: flex; align-items: center; }
.mv-fader-track { width: 100%; height: 4px; background: #000; border-radius: 2px; box-shadow: inset 0 1px 2px #000; }
.mv-fader-input {
  position: absolute; width: 100%; height: 16px;
  opacity: 0; cursor: pointer; margin: 0; z-index: 2;
}
.mv-fader-thumb {
  position: absolute; width: 12px; height: 14px;
  background: linear-gradient(180deg, #d32f2f 0%, #8b0000 100%);
  border: 1px solid #ff5252; border-radius: 2px;
  top: 1px; pointer-events: none;
  box-shadow: 0 1px 3px #000;
}
.mv-fader-val {
  width: 52px; text-align: center;
  background: #080808; border: 1px solid #333; border-radius: 3px;
  padding: 2px 4px; font-size: 10px; font-weight: 700; color: #ff8a80;
}

.mv-eq-container {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 125px;
  padding: 8px 4px;
  background: #0a0a0a;
  border: 1px solid #222;
  border-radius: 4px;
}
.mv-eq-col {
  display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1;
}
.mv-eq-freq { font-size: 9px; color: #888; font-weight: 700; }
.mv-eq-vtrack {
  position: relative; width: 8px; height: 75px;
  background: #000; border-radius: 3px; box-shadow: inset 0 1px 3px #000;
  display: flex; align-items: center; justify-content: center;
}
.mv-eq-vthumb {
  position: absolute; width: 14px; height: 8px;
  background: linear-gradient(180deg, #e53935 0%, #8e0000 100%);
  border: 1px solid #ff8a80; border-radius: 2px;
  box-shadow: 0 1px 3px #000; pointer-events: none;
}
.mv-eq-input {
  position: absolute; width: 75px; height: 16px;
  transform: rotate(-90deg); opacity: 0; cursor: pointer; margin: 0;
}
.mv-eq-db { font-size: 9px; color: #ff8a80; font-weight: 700; }

.mv-sound-list {
  height: 110px; background: #0c0c0c; border: 1px solid #252525; border-radius: 4px;
  overflow-y: auto;
}
.mv-sound-item {
  display: flex; align-items: center; gap: 8px; padding: 4px 8px;
  font-size: 11px; cursor: pointer; color: #ccc;
}
.mv-sound-item:hover { background: #222; color: #fff; }
.mv-sound-item.selected { background: #1565c0; color: #fff; }

.mv-effects-tree {
  height: 110px; background: #0c0c0c; border: 1px solid #252525; border-radius: 4px;
  overflow-y: auto; padding: 4px;
  display: flex; flex-direction: column; gap: 4px;
}
.mv-effect-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 3px 6px; font-size: 11px; border-radius: 3px;
}
.mv-effect-row:hover { background: #1a1a1a; }
.mv-effect-lbl { display: flex; align-items: center; gap: 6px; font-weight: 600; }

.mv-statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 12px;
  background: #111;
  border-top: 1px solid #282828;
  font-size: 11px; color: #888;
}

#mv-launcher {
  position: fixed;
  top: 14px;
  right: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: linear-gradient(180deg, #2b2b2b 0%, #151515 100%);
  border: 1.5px solid #d32f2f;
  border-radius: 20px;
  color: #fff;
  font: 800 11px/1 'Segoe UI', sans-serif;
  cursor: pointer;
  z-index: 999999;
  box-shadow: 0 4px 20px rgba(0,0,0,0.8), 0 0 10px rgba(211,47,47,0.4);
}
#mv-launcher:hover { transform: translateY(-1px); }
#mv-console {
  width:min(960px, calc(100vw - 24px)); max-height:calc(100vh - 24px);
  top:12px; right:12px; border:1px solid #30384a; border-radius:18px;
  background:linear-gradient(145deg,#111827 0%,#090d16 100%);
  box-shadow:0 24px 80px rgba(0,0,0,.72),0 0 0 1px rgba(139,92,246,.12);
  color:#e8edf8; font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
}
#mv-console * { box-sizing:border-box; }
.mv-titlebar { padding:12px 16px; background:linear-gradient(90deg,#171f32,#101522); border-bottom:1px solid #273249; cursor:move; }
.mv-logo-icon { width:30px;height:30px;border:0;border-radius:10px;background:linear-gradient(135deg,#8b5cf6,#2563eb);box-shadow:0 5px 18px #6d28d955;font-size:15px; }
.mv-tb-title { font-size:14px;letter-spacing:.08em;text-shadow:none; }
.mv-menubar { padding:9px 16px;background:#0d1422;border-bottom:1px solid #263248;color:#9eacc5; }
.mv-menu-links { gap:18px; }
.mv-icon-btn { padding:7px 11px;border:1px solid #35425b;border-radius:9px;background:#1a263b;color:#dbe6fb;box-shadow:none; }
.mv-icon-btn:hover { background:#263653; }
.mv-icon-btn.primary { background:linear-gradient(135deg,#7c3aed,#2563eb);border:0;color:white; }
.mv-btn-close { width:28px;height:28px;border:0;border-radius:8px;background:#29354b; }
.mv-grid { grid-template-columns:minmax(210px,260px) minmax(0,1fr) minmax(0,1fr);gap:12px;padding:14px;background:transparent;overflow:auto; }
.mv-panel { background:#111a2a;border:1px solid #29364d;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.18); }
.mv-header { padding:10px 12px;background:linear-gradient(90deg,#202e48,#172238);border:0;border-bottom:1px solid #33435e;border-radius:13px 13px 0 0;color:#dce8ff;text-shadow:none;font-size:12px;letter-spacing:.04em; }
.mv-content { padding:12px;gap:10px; }
.mv-voice-avatar-box,.mv-voice-list,.mv-eq-container,.mv-sound-list,.mv-effects-tree { background:#0b1220;border:1px solid #27364f;border-radius:10px; }
.mv-avatar-img { border:1px solid #7056b8;border-radius:12px;background:radial-gradient(circle,#283653,#0b1220); }
.mv-voice-item { padding:8px 10px;border-radius:7px;font-size:12px; }
.mv-voice-item:hover { background:#1b2940; }
.mv-voice-item.selected { background:#26365a;color:#fff;border-left:3px solid #9b8afb; }
.mv-btn-toggle { padding:9px 10px;border:1px solid #35445e;border-radius:10px;background:#1b2940;color:#c5d2e8;box-shadow:none; }
.mv-btn-toggle.active { background:linear-gradient(135deg,#166534,#15803d);border-color:#22c55e;box-shadow:0 0 16px #22c55e20; }
.mv-fader-lbl { color:#c7d3e8;font-size:12px; }
.mv-fader-track { background:#27364d;height:5px; }
.mv-fader-thumb { background:linear-gradient(135deg,#a78bfa,#3b82f6);border:1px solid #c4b5fd;border-radius:5px; }
.mv-fader-val { background:#0a1220;border:1px solid #33435d;border-radius:7px;color:#c4b5fd; }
.mv-eq-vtrack { background:#1d2b43; }
.mv-eq-vthumb { background:linear-gradient(135deg,#a78bfa,#3b82f6);border:1px solid #c4b5fd;border-radius:4px; }
.mv-eq-db { color:#c4b5fd; }
.mv-effect-row { border-radius:8px; }
.mv-effect-row:hover { background:#18253a; }
.mv-statusbar { padding:10px 16px;background:#0b1220;border-top:1px solid #26364e;color:#93a4bf; }
#mv-launcher { top:12px;right:12px;padding:9px 14px;border:1px solid #7255bd;border-radius:13px;background:linear-gradient(135deg,#17243b,#101827);box-shadow:0 8px 24px #0008,0 0 20px #7c3aed22;font-size:12px; }
@media (max-width:760px) {
 #mv-console { top:6px;right:6px;width:calc(100vw - 12px);max-height:calc(100vh - 12px);border-radius:12px; }
 .mv-grid { grid-template-columns:1fr;grid-template-rows:auto;gap:9px;padding:9px; }
 .mv-panel[style*="grid-row"] { grid-row:auto !important; }
 .mv-voice-list { height:150px; }
 .mv-titlebar { padding:9px; }
 .mv-tb-title { font-size:11px; }
 .mv-menubar { padding:7px 10px; }
}
`;
            document.head.appendChild(st);
        },

        createLauncher() {
            const b = document.createElement('div');
            b.id = 'mv-launcher';
            b.innerHTML = `
              <div class="mv-logo-icon">D</div>
              <span>DRAXYED VOICE</span>
              <div class="mv-led" style="background:${CONFIG.enabled ? '#4caf50' : '#f44336'};box-shadow:0 0 8px ${CONFIG.enabled ? '#4caf50' : '#f44336'}"></div>
            `;
            b.addEventListener('click', () => this.toggleConsole());
            document.body.appendChild(b);
            this.launcherBtn = b;
        },

        createConsole() {
            const p = document.createElement('div');
            p.id = 'mv-console';
            p.innerHTML = this.renderHTML();
            document.body.appendChild(p);
            this.panel = p;
            this.makeDraggable(p.querySelector('.mv-titlebar'));
        },

        renderHTML() {
            const curVoice = VOICE_PROFILES[CONFIG.currentVoice] || VOICE_PROFILES['Deep Male'];
            const eqFreqLabels = ['30', '60', '125', '250', '500', '1K', '2K', '4K', '8K', '16K'];

            return `
<!-- TITLEBAR -->
<div class="mv-titlebar">
  <div class="mv-tb-brand">
    <div class="mv-logo-icon">D</div>
    <span class="mv-tb-title">DRAXYED VOICE — BASS / DELAY</span>
  </div>
  <div class="mv-tb-actions">
    <button class="mv-icon-btn primary" id="btn-discord-join">DRAXYED AUDIO</button>
    <button class="mv-icon-btn" id="btn-lang-toggle">${CONFIG.lang === 'tr' ? 'EN' : 'TR'}</button>
    <button class="mv-btn-close" id="mv-close-btn">✕</button>
  </div>
</div>

<!-- MENU TOOLBAR -->
<div class="mv-menubar">
  <div class="mv-menu-links">
    <span id="mv-menu-app">DRAXYED</span>
    <span id="mv-menu-save">${t('btnSave')}</span>
    <span id="mv-menu-export">${t('btnExport')}</span>
    <span id="mv-menu-import">${t('btnImport')}</span>
  </div>
  <div class="mv-toolbar-icons">
    <button class="mv-btn-toggle ${CONFIG.enabled ? 'active' : ''}" id="tb-morph-toggle" style="padding:3px 10px">
      ${CONFIG.enabled ? '✔ ' + t('morphToggle') + ' ON' : '✖ ' + t('morphToggle') + ' OFF'}
    </button>
    <button class="mv-btn-toggle ${CONFIG.monitor ? 'active' : ''}" id="tb-listen-toggle" style="padding:3px 10px">
      🎧 ${t('listenToggle')}
    </button>
    <input type="file" id="mv-config-file-input" accept=".json" style="display:none">
  </div>
</div>

<!-- MAIN GRID (MORPHVOX PRO LAYOUT) -->
<div class="mv-grid">

  <!-- ══ 1. VOICE SELECTION (LEFT) ══ -->
  <div class="mv-panel" style="grid-row: 1 / 3;">
    <div class="mv-header"><span>${t('secVoiceSel')}</span></div>
    <div class="mv-content">
      <div class="mv-voice-avatar-box">
        <div class="mv-avatar-img" id="mv-avatar-view">${curVoice.avatar}</div>
        <div class="mv-voice-info">
          <span class="mv-voice-name" id="mv-voice-title">${CONFIG.currentVoice}</span>
          <span class="mv-voice-desc" id="mv-voice-desc">${curVoice.desc}</span>
        </div>
      </div>

      <div class="mv-btn-row">
        <button class="mv-btn-toggle ${CONFIG.enabled ? 'active' : ''}" id="btn-morph-main">
          ▶ ${t('morphToggle')}
        </button>
        <button class="mv-btn-toggle ${CONFIG.monitor ? 'active' : ''}" id="btn-listen-main">
          🎧 ${t('listenToggle')}
        </button>
      </div>

      <!-- Quick Volume Boost (10% to 600%) -->
      <div style="display:flex;align-items:center;gap:6px;margin-top:2px">
        <span style="font-size:10px;color:#888;font-weight:700">BOOST:</span>
        <div class="mv-fader-wrap">
          <div class="mv-fader-track"></div>
          <div class="mv-fader-thumb" id="thumb-vol" style="left:${((CONFIG.voiceVolume - 10) / 590) * 100}%"></div>
          <input type="range" class="mv-fader-input" id="fader-vol" min="10" max="600" step="5" value="${CONFIG.voiceVolume}">
        </div>
        <span style="font-size:10px;font-weight:700;color:#ff5252" id="val-vol">${CONFIG.voiceVolume}%</span>
      </div>

      <!-- Voice Tree List -->
      <div class="mv-voice-list" id="mv-voice-list">
        ${Object.keys(VOICE_PROFILES).map(name => `
          <div class="mv-voice-item ${CONFIG.currentVoice === name ? 'selected' : ''}" data-name="${name}">
            <div class="mv-led"></div>
            <span>${name}</span>
          </div>
        `).join('')}
      </div>
    </div>
  </div>

  <!-- ══ 2. TWEAK VOICE (CENTER TOP) ══ -->
  <div class="mv-panel">
    <div class="mv-header">
      <span>${t('secTweakVoice')}</span>
      <button class="mv-icon-btn" id="btn-reset-tweak" style="padding:1px 6px">${t('btnReset')}</button>
    </div>
    <div class="mv-content">
      <!-- Pitch Shift -->
      <div class="mv-fader-row">
        <span class="mv-fader-lbl">${t('pitchShift')}</span>
        <div class="mv-fader-wrap">
          <div class="mv-fader-track"></div>
          <div class="mv-fader-thumb" id="thumb-pitch" style="left:${((CONFIG.pitchShift + 12) / 24) * 100}%"></div>
          <input type="range" class="mv-fader-input" id="fader-pitch" min="-12" max="12" step="0.1" value="${CONFIG.pitchShift}">
        </div>
        <span class="mv-fader-val" id="val-pitch">${CONFIG.pitchShift.toFixed(1)}</span>
      </div>

      <!-- Real-Time Speech Speedup (1.00x to 3.50x) -->
      <div class="mv-fader-row">
        <span class="mv-fader-lbl">${t('speechSpeed')}</span>
        <div class="mv-fader-wrap">
          <div class="mv-fader-track"></div>
          <div class="mv-fader-thumb" id="thumb-speed" style="left:${((CONFIG.speechSpeed - 1.0) / 2.0) * 100}%"></div>
          <input type="range" class="mv-fader-input" id="fader-speed" min="1.0" max="3.0" step="0.05" value="${CONFIG.speechSpeed}">
        </div>
        <span class="mv-fader-val" id="val-speed" style="color:#00e676">${CONFIG.speechSpeed.toFixed(2)}x</span>
      </div>

      <!-- Deep Bass Harmonizer (0% to 100%) -->
      <div class="mv-fader-row">
        <span class="mv-fader-lbl">${t('bassBoost')}</span>
        <div class="mv-fader-wrap">
          <div class="mv-fader-track"></div>
          <div class="mv-fader-thumb" id="thumb-bass" style="left:${CONFIG.bassBoost}%"></div>
          <input type="range" class="mv-fader-input" id="fader-bass" min="0" max="100" step="1" value="${CONFIG.bassBoost}">
        </div>
        <span class="mv-fader-val" id="val-bass" style="color:#ff5252">${CONFIG.bassBoost}%</span>
      </div>

      <!-- Strength / Volume Boost (Up to 600%) -->
      <div class="mv-fader-row">
        <span class="mv-fader-lbl">${t('strength')}</span>
        <div class="mv-fader-wrap">
          <div class="mv-fader-track"></div>
          <div class="mv-fader-thumb" id="thumb-strength" style="left:${((CONFIG.strength - 10) / 590) * 100}%"></div>
          <input type="range" class="mv-fader-input" id="fader-strength" min="10" max="600" step="5" value="${CONFIG.strength}">
        </div>
        <span class="mv-fader-val" id="val-strength" style="color:#ff5252">${CONFIG.strength}%</span>
      </div>

      <!-- Studio Air & Noise Cut (Gate Threshold Fader) -->
      <div class="mv-fader-row">
        <span class="mv-fader-lbl">${t('gateCutoff')}</span>
        <div class="mv-fader-wrap">
          <div class="mv-fader-track"></div>
          <div class="mv-fader-thumb" id="thumb-gate" style="left:${((CONFIG.gateThreshold + 60) / 45) * 100}%"></div>
          <input type="range" class="mv-fader-input" id="fader-gate" min="-60" max="-15" step="1" value="${CONFIG.gateThreshold}">
        </div>
        <span class="mv-fader-val" id="val-gate" style="color:#64b5f6">${CONFIG.gateThreshold}dB</span>
      </div>

      <!-- Timbre -->
      <div class="mv-fader-row">
        <span class="mv-fader-lbl">${t('timbre')}</span>
        <div class="mv-fader-wrap">
          <div class="mv-fader-track"></div>
          <div class="mv-fader-thumb" id="thumb-timbre" style="left:${(((CONFIG.timbre || 100) - 40) / 120) * 100}%"></div>
          <input type="range" class="mv-fader-input" id="fader-timbre" min="40" max="160" value="${CONFIG.timbre}">
        </div>
        <span class="mv-fader-val" id="val-timbre">${CONFIG.timbre}</span>
      </div>
    </div>
  </div>

  <!-- ══ 3. 10-BAND GRAPHIC EQUALIZER (RIGHT TOP) ══ -->
  <div class="mv-panel">
    <div class="mv-header">
      <span>${t('secEqualizer')}</span>
      <button class="mv-icon-btn" id="btn-reset-eq" style="padding:1px 6px">${t('btnReset')}</button>
    </div>
    <div class="mv-content">
      <div class="mv-eq-container">
        ${CONFIG.eq.map((val, i) => `
          <div class="mv-eq-col">
            <span class="mv-eq-freq">${eqFreqLabels[i]}</span>
            <div class="mv-eq-vtrack">
              <div class="mv-eq-vthumb" id="thumb-eq-${i}" style="bottom:${((val + 12) / 24) * 67}px"></div>
              <input type="range" class="mv-eq-input" id="fader-eq-${i}" data-index="${i}" min="-12" max="12" step="0.5" value="${val}">
            </div>
            <span class="mv-eq-db" id="val-eq-${i}">${val > 0 ? '+' : ''}${val}</span>
          </div>
        `).join('')}
      </div>
    </div>
  </div>

  <!-- ══ 4. SOUND EFFECTS / SOUNDBOARD (CENTER BOTTOM) ══ -->
  <div class="mv-panel">
    <div class="mv-header">
      <span>${t('secSounds')}</span>
      <input type="file" id="mv-sound-upload-input" accept="audio/*" style="display:none">
      <button class="mv-icon-btn" id="btn-add-sound" style="padding:1px 6px">+ ${t('soundAdd')}</button>
    </div>
    <div class="mv-content">
      <div class="mv-sound-list" id="mv-sound-list">
        <div class="mv-sound-item selected" data-sound="alarm">🔔 Alarm</div>
        <div class="mv-sound-item" data-sound="boom">💥 Boom Effect</div>
        <div class="mv-sound-item" data-sound="ding">✨ Bell Ding</div>
        <div class="mv-sound-item" data-sound="heartbeat">💓 Heartbeat</div>
        <div class="mv-sound-item" data-sound="laser">🔫 Sci-Fi Laser</div>
        <div class="mv-sound-item" data-sound="scream">😱 Monster Scream</div>
      </div>
      <div style="display:flex;gap:6px">
        <button class="mv-icon-btn primary" id="btn-play-sound" style="flex:1">▶ ${t('soundPlay')}</button>
        <button class="mv-icon-btn" id="btn-stop-sound" style="flex:1">■ ${t('soundStop')}</button>
      </div>
    </div>
  </div>

  <!-- ══ 5. VOICE EFFECTS & PLUGINS (RIGHT BOTTOM) ══ -->
  <div class="mv-panel">
    <div class="mv-header">
      <div style="display:flex;align-items:center;gap:6px">
        <input type="checkbox" id="chk-effects-master" ${CONFIG.effectsEnabled ? 'checked' : ''}>
        <span>${t('secVoiceEffects')}</span>
      </div>
    </div>
    <div class="mv-content">
      <div class="mv-effects-tree">
        <!-- Echo -->
        <div class="mv-effect-row">
          <div class="mv-effect-lbl">
            <input type="checkbox" id="chk-fx-echo" ${CONFIG.echoEnabled ? 'checked' : ''}>
            <span>🔊 Echo (Delay)</span>
          </div>
          <span style="font-size:10px;color:#888">${CONFIG.echoLevel}%</span>
        </div>
        <div class="mv-effect-row" style="display:block;padding:7px 8px">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:5px">
            <span class="mv-effect-lbl">⏱ Delay süresi</span>
            <strong id="val-delay" style="color:#a78bfa">${CONFIG.delayMs || 720} ms</strong>
          </div>
          <input id="fader-delay" type="range" min="50" max="2500" step="10" value="${CONFIG.delayMs || 720}" style="width:100%;accent-color:#8b5cf6">
        </div>

        <!-- Distortion -->
        <div class="mv-effect-row">
          <div class="mv-effect-lbl">
            <input type="checkbox" id="chk-fx-dist" ${CONFIG.distortionEnabled ? 'checked' : ''}>
            <span>🔥 Tube Distortion Overdrive</span>
          </div>
          <span style="font-size:10px;color:#888">${CONFIG.distortionLevel}%</span>
        </div>

        <!-- Robotic Modulator -->
        <div class="mv-effect-row">
          <div class="mv-effect-lbl">
            <input type="checkbox" id="chk-fx-robot" ${CONFIG.robotEnabled ? 'checked' : ''}>
            <span>🤖 Cybernetic Ring Modulator</span>
          </div>
          <span style="font-size:10px;color:#888">${CONFIG.robotRate}Hz</span>
        </div>

        <!-- Walkie-Talkie Radio -->
        <div class="mv-effect-row">
          <div class="mv-effect-lbl">
            <input type="checkbox" id="chk-fx-radio" ${CONFIG.radioEnabled ? 'checked' : ''}>
            <span>📻 Walkie-Talkie Bandpass</span>
          </div>
          <span style="font-size:10px;color:#888">300-3400Hz</span>
        </div>

        <!-- Lo-Fi Bitcrusher -->
        <div class="mv-effect-row">
          <div class="mv-effect-lbl">
            <input type="checkbox" id="chk-fx-bitcrush" ${CONFIG.bitcrushEnabled ? 'checked' : ''}>
            <span>👾 8-Bit Digital Bitcrusher</span>
          </div>
          <span style="font-size:10px;color:#888">Lo-Fi</span>
        </div>
      </div>
    </div>
  </div>

</div>

<!-- BOTTOM STATUS BAR -->
<div class="mv-statusbar">
  <span>${CONFIG.enabled ? t('statusActive') : t('statusBypass')}</span>
  <span>${t('devInfo')}</span>
</div>
`;
        },

        bindEvents() {
            const $ = id => document.getElementById(id);

            $('mv-close-btn').addEventListener('click', () => this.toggleConsole());

            $('btn-discord-join').addEventListener('click', () => {
                window.open('https://discord.com/app', '_blank');
            });

            $('btn-lang-toggle').addEventListener('click', () => {
                CONFIG.lang = CONFIG.lang === 'tr' ? 'en' : 'tr';
                saveConfig();
                this.refreshUI();
            });

            const toggleMorph = () => {
                CONFIG.enabled = !CONFIG.enabled;
                saveConfig();
                CoreEngine.syncConfig();
                this.updateButtonStates();
            };
            $('btn-morph-main').addEventListener('click', toggleMorph);
            $('tb-morph-toggle').addEventListener('click', toggleMorph);

            const toggleListen = () => {
                CONFIG.monitor = !CONFIG.monitor;
                saveConfig();
                CoreEngine.syncConfig();
                this.updateButtonStates();
            };
            $('btn-listen-main').addEventListener('click', toggleListen);
            $('tb-listen-toggle').addEventListener('click', toggleListen);

            this.panel.querySelectorAll('.mv-voice-item').forEach(el => {
                el.addEventListener('click', () => {
                    const name = el.dataset.name;
                    this.applyVoice(name, true);
                });
            });

            // Quick Volume Boost Fader (10% to 600%)
            $('fader-vol').addEventListener('input', e => {
                const val = +e.target.value;
                CONFIG.voiceVolume = val;
                $('thumb-vol').style.left = (((val - 10) / 590) * 100) + '%';
                $('val-vol').textContent = val + '%';
                saveConfig();
                CoreEngine.syncConfig();
            });

            // Real-Time Speech Speedup Fader (1.00x to 3.50x)
            $('fader-speed').addEventListener('input', e => {
                const val = +e.target.value;
                CONFIG.speechSpeed = val;
                $('thumb-speed').style.left = (((val - 1.0) / 2.0) * 100) + '%';
                $('val-speed').textContent = val.toFixed(2) + 'x';
                saveConfig();
                CoreEngine.syncConfig();
            });

            // Deep Bass Harmonizer Fader (0% to 100%)
            $('fader-bass').addEventListener('input', e => {
                const val = +e.target.value;
                CONFIG.bassBoost = val;
                $('thumb-bass').style.left = val + '%';
                $('val-bass').textContent = val + '%';
                saveConfig();
                CoreEngine.syncConfig();
            });

            // Strength / Volume Boost in Tweak Voice (10% to 600%)
            $('fader-strength').addEventListener('input', e => {
                const val = +e.target.value;
                CONFIG.strength = val;
                $('thumb-strength').style.left = (((val - 10) / 590) * 100) + '%';
                $('val-strength').textContent = val + '%';
                saveConfig();
                CoreEngine.syncConfig();
            });

            // Studio Noise & Air Cut Threshold Fader (-60dB to -20dB)
            $('fader-gate').addEventListener('input', e => {
                const val = +e.target.value;
                CONFIG.gateThreshold = val;
                $('thumb-gate').style.left = (((val + 60) / 45) * 100) + '%';
                $('val-gate').textContent = val + 'dB';
                saveConfig();
                CoreEngine.syncConfig();
            });

            // Pitch Shift Fader
            $('fader-pitch').addEventListener('input', e => {
                const val = +e.target.value;
                CONFIG.pitchShift = val;
                $('thumb-pitch').style.left = (((val + 12) / 24) * 100) + '%';
                $('val-pitch').textContent = val.toFixed(1);
                saveConfig();
                CoreEngine.syncConfig();
            });

            // Timbre Fader
            $('fader-timbre').addEventListener('input', e => {
                const val = +e.target.value;
                CONFIG.timbre = val;
                $('thumb-timbre').style.left = (((val - 40) / 120) * 100) + '%';
                $('val-timbre').textContent = val;
                saveConfig();
                CoreEngine.syncConfig();
            });

            // Reset Tweak Button
            $('btn-reset-tweak').addEventListener('click', () => {
                const v = VOICE_PROFILES[CONFIG.currentVoice] || VOICE_PROFILES['Deep Male'];
                CONFIG.pitchShift = v.pitch;
                CONFIG.timbre = v.timbre;
                CONFIG.intonation = v.intonation;
                CONFIG.strength = v.strength;
                CONFIG.speechSpeed = v.speed || 1.0;
                CONFIG.bassBoost = v.bass !== undefined ? v.bass : 75;
                saveConfig();
                CoreEngine.syncConfig();
                this.refreshUI();
            });

            // 10-Band EQ Vertical Faders
            for (let i = 0; i < 10; i++) {
                const fader = $(`fader-eq-${i}`);
                if (!fader) continue;
                fader.addEventListener('input', e => {
                    const val = +e.target.value;
                    CONFIG.eq[i] = val;
                    $(`thumb-eq-${i}`).style.bottom = (((val + 12) / 24) * 67) + 'px';
                    $(`val-eq-${i}`).textContent = (val > 0 ? '+' : '') + val;
                    saveConfig();
                    CoreEngine.syncConfig();
                });
            }

            // Reset EQ Button
            $('btn-reset-eq').addEventListener('click', () => {
                CONFIG.eq = [10, 11, 8, 4, 0, 1, 3, 4, 3, 1];
                saveConfig();
                CoreEngine.syncConfig();
                for (let i = 0; i < 10; i++) {
                    const f = $(`fader-eq-${i}`);
                    if (f) { f.value = CONFIG.eq[i]; }
                    const t = $(`thumb-eq-${i}`);
                    if (t) { t.style.bottom = (((CONFIG.eq[i] + 12) / 24) * 67) + 'px'; }
                    const v = $(`val-eq-${i}`);
                    if (v) { v.textContent = (CONFIG.eq[i] > 0 ? '+' : '') + CONFIG.eq[i]; }
                }
            });

            // Effects Toggles
            const bindEffectChk = (id, key) => {
                const el = $(id);
                if (el) {
                    el.addEventListener('change', () => {
                        CONFIG[key] = el.checked;
                        saveConfig();
                        CoreEngine.syncConfig();
                    });
                }
            };
            $('fader-delay').addEventListener('input', e => {
                CONFIG.delayMs = +e.target.value;
                $('val-delay').textContent = CONFIG.delayMs + ' ms';
                saveConfig();
                CoreEngine.syncConfig();
            });

            bindEffectChk('chk-effects-master', 'effectsEnabled');
            bindEffectChk('chk-fx-echo', 'echoEnabled');
            bindEffectChk('chk-fx-dist', 'distortionEnabled');
            bindEffectChk('chk-fx-robot', 'robotEnabled');
            bindEffectChk('chk-fx-radio', 'radioEnabled');
            bindEffectChk('chk-fx-bitcrush', 'bitcrushEnabled');

            // Save / Export / Import
            $('mv-menu-save').addEventListener('click', () => {
                saveConfig();
                alert('Ayarlar kaydedildi!');
            });

            $('mv-menu-export').addEventListener('click', () => {
                const blob = new Blob([JSON.stringify(CONFIG, null, 2)], { type: 'application/json' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'hapsetme_pro_config.json';
                a.click();
            });

            $('mv-menu-import').addEventListener('click', () => $('mv-config-file-input').click());
            $('mv-config-file-input').addEventListener('change', e => {
                const f = e.target.files?.[0];
                if (!f) return;
                const r = new FileReader();
                r.onload = ev => {
                    try {
                        const parsed = JSON.parse(ev.target.result);
                        Object.assign(CONFIG, parsed);
                        saveConfig();
                        CoreEngine.syncConfig();
                        this.refreshUI();
                        alert('Config başarıyla yüklendi!');
                    } catch (_) {
                        alert('Geçersiz config!');
                    }
                };
                r.readAsText(f);
            });

            // Soundboard Play Synthesizer
            let currentSoundOsc = null;
            $('btn-play-sound').addEventListener('click', () => {
                const ctx = window.DiscordAudioContext || getOrCreateAudioContext();
                if (currentSoundOsc) {
                    try { currentSoundOsc.stop(); } catch(_) {}
                }
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const now = ctx.currentTime;

                const selected = this.panel.querySelector('.mv-sound-item.selected');
                const sType = selected ? selected.dataset.sound : 'alarm';

                if (sType === 'alarm') {
                    osc.type = 'sawtooth';
                    osc.frequency.setValueAtTime(800, now);
                    osc.frequency.linearRampToValueAtTime(1400, now + 0.3);
                    osc.frequency.linearRampToValueAtTime(800, now + 0.6);
                } else if (sType === 'boom') {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(150, now);
                    osc.frequency.exponentialRampToValueAtTime(30, now + 0.8);
                } else if (sType === 'laser') {
                    osc.type = 'sawtooth';
                    osc.frequency.setValueAtTime(2200, now);
                    osc.frequency.exponentialRampToValueAtTime(120, now + 0.25);
                } else {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(440, now);
                }

                gain.gain.setValueAtTime(0.5, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

                osc.connect(gain);
                CoreEngine.activeStreams.forEach(item => {
                    if (item.dst) gain.connect(item.dst);
                });
                gain.connect(ctx.destination);

                osc.start(now);
                osc.stop(now + 0.8);
                currentSoundOsc = osc;
            });

            $('btn-stop-sound').addEventListener('click', () => {
                if (currentSoundOsc) {
                    try { currentSoundOsc.stop(); } catch(_) {}
                    currentSoundOsc = null;
                }
            });

            this.panel.querySelectorAll('.mv-sound-item').forEach(item => {
                item.addEventListener('click', () => {
                    this.panel.querySelectorAll('.mv-sound-item').forEach(x => x.classList.remove('selected'));
                    item.classList.add('selected');
                });
            });

            $('btn-add-sound').addEventListener('click', () => $('mv-sound-upload-input').click());
            $('mv-sound-upload-input').addEventListener('change', e => {
                const f = e.target.files?.[0];
                if (f) {
                    const list = $('mv-sound-list');
                    const div = document.createElement('div');
                    div.className = 'mv-sound-item';
                    div.dataset.sound = 'custom';
                    div.textContent = '🎵 ' + f.name.slice(0, 20);
                    div.addEventListener('click', () => {
                        this.panel.querySelectorAll('.mv-sound-item').forEach(x => x.classList.remove('selected'));
                        div.classList.add('selected');
                    });
                    list.appendChild(div);
                }
            });
        },

        applyVoice(name, shouldSync) {
            const v = VOICE_PROFILES[name];
            if (!v) return;

            CONFIG.currentVoice = name;
            CONFIG.pitchShift = v.pitch;
            CONFIG.timbre = v.timbre;
            CONFIG.intonation = v.intonation;
            if (v.strength !== undefined) CONFIG.strength = v.strength;
            if (v.speed !== undefined) CONFIG.speechSpeed = v.speed;
            if (v.bass !== undefined) CONFIG.bassBoost = v.bass;

            CONFIG.distortionEnabled = v.distortion > 0;
            CONFIG.distortionLevel = v.distortion || 0;
            CONFIG.robotEnabled = v.robot > 0;
            CONFIG.robotRate = v.robot || 55;
            CONFIG.radioEnabled = v.radio > 0;

            saveConfig();
            if (shouldSync) CoreEngine.syncConfig();

            const $ = id => document.getElementById(id);
            if ($('mv-voice-title')) $('mv-voice-title').textContent = name;
            if ($('mv-voice-desc')) $('mv-voice-desc').textContent = v.desc;
            if ($('mv-avatar-view')) $('mv-avatar-view').textContent = v.avatar;

            if ($('fader-pitch')) {
                $('fader-pitch').value = v.pitch;
                $('thumb-pitch').style.left = (((v.pitch + 12) / 24) * 100) + '%';
                $('val-pitch').textContent = v.pitch.toFixed(1);
            }
            if ($('fader-speed')) {
                const sp = CONFIG.speechSpeed;
                $('fader-speed').value = sp;
                $('thumb-speed').style.left = (((sp - 1.0) / 2.0) * 100) + '%';
                $('val-speed').textContent = sp.toFixed(2) + 'x';
            }
            if ($('fader-bass')) {
                const b = CONFIG.bassBoost;
                $('fader-bass').value = b;
                $('thumb-bass').style.left = b + '%';
                $('val-bass').textContent = b + '%';
            }
            if ($('fader-strength')) {
                $('fader-strength').value = v.strength;
                $('thumb-strength').style.left = (((v.strength - 10) / 590) * 100) + '%';
                $('val-strength').textContent = v.strength + '%';
            }
            if ($('fader-timbre')) {
                $('fader-timbre').value = v.timbre;
                $('thumb-timbre').style.left = (((v.timbre - 40) / 120) * 100) + '%';
                $('val-timbre').textContent = v.timbre;
            }

            if ($('chk-fx-dist')) $('chk-fx-dist').checked = CONFIG.distortionEnabled;
            if ($('chk-fx-robot')) $('chk-fx-robot').checked = CONFIG.robotEnabled;
            if ($('chk-fx-radio')) $('chk-fx-radio').checked = CONFIG.radioEnabled;

            this.panel.querySelectorAll('.mv-voice-item').forEach(el => {
                el.classList.toggle('selected', el.dataset.name === name);
            });
        },

        updateButtonStates() {
            const btnMain = document.getElementById('btn-morph-main');
            const tbMorph = document.getElementById('tb-morph-toggle');
            if (btnMain) btnMain.classList.toggle('active', CONFIG.enabled);
            if (tbMorph) {
                tbMorph.classList.toggle('active', CONFIG.enabled);
                tbMorph.textContent = CONFIG.enabled ? '✔ ' + t('morphToggle') + ' ON' : '✖ ' + t('morphToggle') + ' OFF';
            }

            const btnListen = document.getElementById('btn-listen-main');
            const tbListen = document.getElementById('tb-listen-toggle');
            if (btnListen) btnListen.classList.toggle('active', CONFIG.monitor);
            if (tbListen) tbListen.classList.toggle('active', CONFIG.monitor);

            const led = this.launcherBtn?.querySelector('.mv-led');
            if (led) {
                led.style.background = CONFIG.enabled ? '#4caf50' : '#f44336';
                led.style.boxShadow = `0 0 8px ${CONFIG.enabled ? '#4caf50' : '#f44336'}`;
            }
        },

        refreshUI() {
            if (!this.panel) return;
            this.panel.innerHTML = this.renderHTML();
            this.bindEvents();
            this.updateButtonStates();
            this.makeDraggable(this.panel.querySelector('.mv-titlebar'));
            initUltimateUI();
        },

        toggleConsole() {
            isUiVisible = !isUiVisible;
            if (this.panel) this.panel.style.display = isUiVisible ? 'flex' : 'none';
        },

        makeDraggable(handle) {
            if (!handle) return;
            const target = this.panel;
            let ox = 0, oy = 0, dragging = false;

            handle.addEventListener('mousedown', e => {
                if (e.target.closest('button, input, a')) return;
                dragging = true;
                const r = target.getBoundingClientRect();
                ox = e.clientX - r.left;
                oy = e.clientY - r.top;
            });

            document.addEventListener('mousemove', e => {
                if (!dragging) return;
                target.style.left = (e.clientX - ox) + 'px';
                target.style.top = (e.clientY - oy) + 'px';
                target.style.right = 'auto';
            });

            document.addEventListener('mouseup', () => { dragging = false; });
        }
    };


    // ─────────────────────────────────────────────────────────────────
    // DRAXYED ULTIMATE PANEL — additive layer; original voice UI remains intact.
    // ─────────────────────────────────────────────────────────────────
    const DXY_DB = 'dxy-soundpad-v1';
    let dxyDbPromise = null;
    let dxyMicTimer = null;
    const dxyPlaying = new Map();
    const DXY_PROFILES = {
        DEMON:   { pitchShift:-9, timbre:48, bassBoost:96, trebleGain:-18, echoEnabled:true, echoLevel:32, delayMs:820, reverbLevel:48, distortionEnabled:true, distortionLevel:38, robotEnabled:false, radioEnabled:false, voiceVolume:115, strength:170 },
        MONSTER: { pitchShift:-7, timbre:42, bassBoost:100, trebleGain:-12, echoEnabled:false, echoLevel:0, reverbLevel:12, distortionEnabled:true, distortionLevel:48, robotEnabled:false, radioEnabled:false, voiceVolume:110, strength:190 },
        NIGHTMARE:{ pitchShift:-5.5, timbre:58, bassBoost:78, trebleGain:8, echoEnabled:true, echoLevel:48, delayMs:1050, reverbLevel:75, distortionEnabled:true, distortionLevel:18, robotEnabled:false, radioEnabled:false, voiceVolume:105, strength:160 },
        DEEP:    { pitchShift:-4.5, timbre:68, bassBoost:92, trebleGain:-5, echoEnabled:false, reverbLevel:8, distortionEnabled:false, distortionLevel:0, robotEnabled:false, radioEnabled:false, voiceVolume:115, strength:180 },
        GHOST:   { pitchShift:-2, timbre:112, bassBoost:28, trebleGain:12, echoEnabled:true, echoLevel:58, delayMs:920, reverbLevel:95, distortionEnabled:false, robotEnabled:false, radioEnabled:false, voiceVolume:95, strength:120 },
        ROBOT:   { pitchShift:-1, timbre:100, bassBoost:42, trebleGain:18, echoEnabled:false, reverbLevel:8, distortionEnabled:true, distortionLevel:22, robotEnabled:true, robotRate:72, radioEnabled:false, voiceVolume:100, strength:135 },
        RADIO:   { pitchShift:0, timbre:100, bassBoost:22, trebleGain:22, echoEnabled:false, reverbLevel:0, distortionEnabled:true, distortionLevel:12, robotEnabled:false, radioEnabled:true, voiceVolume:100, strength:130 },
        DARK:    { pitchShift:-3.5, timbre:72, bassBoost:82, trebleGain:-8, echoEnabled:true, echoLevel:22, delayMs:520, reverbLevel:28, distortionEnabled:true, distortionLevel:10, robotEnabled:false, radioEnabled:false, voiceVolume:108, strength:155 },
        NORMAL:  { pitchShift:0, timbre:100, bassBoost:0, trebleGain:0, echoEnabled:false, echoLevel:0, reverbLevel:0, distortionEnabled:false, distortionLevel:0, robotEnabled:false, radioEnabled:false, voiceVolume:100, strength:100 }
    };
    const dxyEsc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    function dxyOpenDB() {
        if (dxyDbPromise) return dxyDbPromise;
        dxyDbPromise = new Promise((resolve,reject) => {
            if (!window.indexedDB) return reject(new Error('IndexedDB is not supported in this browser.'));
            const req = indexedDB.open(DXY_DB,1);
            req.onupgradeneeded = () => { const db=req.result; if(!db.objectStoreNames.contains('sounds')) db.createObjectStore('sounds',{keyPath:'id'}); };
            req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
        });
        return dxyDbPromise;
    }
    async function dxyDb(op, value) {
        const db=await dxyOpenDB();
        return new Promise((resolve,reject)=>{
            const tx=db.transaction('sounds', op==='getAll'?'readonly':'readwrite');
            const store=tx.objectStore('sounds');
            const req=op==='put'?store.put(value):op==='delete'?store.delete(value):store.getAll();
            req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
        });
    }
    function dxyApplyProfile(name, profile) {
        const p=profile || DXY_PROFILES[name]; if(!p) return;
        Object.assign(CONFIG,p,{currentVoice:name,enabled:name==='NORMAL'?false:true});
        saveConfig(); CoreEngine.syncConfig();
        const title=document.getElementById('dxy-current'); if(title) title.textContent=name;
        document.querySelectorAll('[data-dxy-profile]').forEach(b=>b.classList.toggle('active',b.dataset.dxyProfile===name));
        dxyRefreshControls();
    }
    function dxyRefreshControls() {
        ['pitchShift','bassBoost','trebleGain','echoLevel','reverbLevel','distortionLevel','voiceVolume'].forEach(k=>{
            const el=document.querySelector(`[data-dxy-setting="${k}"]`);
            if(el) el.value=CONFIG[k] ?? 0;
            const v=document.querySelector(`[data-dxy-value="${k}"]`);
            if(v) v.textContent=String(CONFIG[k] ?? 0);
        });
    }
    function dxyAddStyles() {
        if(document.getElementById('dxy-ultimate-style')) return;
        const st=document.createElement('style'); st.id='dxy-ultimate-style';
        st.textContent=`
#dxy-ultimate{margin:0 12px 14px;padding:14px;background:linear-gradient(145deg,#101019,#17131f);border:1px solid #3b2853;border-radius:13px;color:#f2eff8;font:13px/1.45 system-ui,Arial;user-select:text}
#dxy-ultimate *{box-sizing:border-box}#dxy-ultimate .dxy-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}
#dxy-ultimate .dxy-brand{font-weight:900;letter-spacing:1.4px;color:#fff;font-size:15px}#dxy-ultimate .dxy-brand em{color:#b66cff;font-style:normal}
#dxy-ultimate .dxy-status{color:#b9a9ca;font-size:11px}
#dxy-ultimate .dxy-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
#dxy-ultimate button,#dxy-ultimate select,#dxy-ultimate input[type=text]{background:#211a2c;color:#f6f0ff;border:1px solid #49345f;border-radius:8px;padding:8px 10px;font:inherit}
#dxy-ultimate button{cursor:pointer;font-weight:700}#dxy-ultimate button:hover{border-color:#b46cff;background:#30203f}#dxy-ultimate button.active{background:#6927a5;border-color:#c17cff}
#dxy-ultimate .dxy-view{display:none}#dxy-ultimate .dxy-view.active{display:block}
#dxy-ultimate .dxy-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#dxy-ultimate .dxy-profile{min-height:62px;text-align:left;background:linear-gradient(135deg,#211a2b,#17141d)}
#dxy-ultimate .dxy-profile small{display:block;color:#bda9d0;font-weight:400;margin-top:3px}
#dxy-ultimate .dxy-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
#dxy-ultimate .dxy-control{background:#1a1621;border:1px solid #30253c;border-radius:9px;padding:9px;margin:7px 0}
#dxy-ultimate .dxy-control label{display:flex;justify-content:space-between;gap:8px;color:#e4d9f0;margin-bottom:5px}
#dxy-ultimate input[type=range]{width:100%;accent-color:#b35cff}
#dxy-ultimate .dxy-sound{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:7px;align-items:center;background:#1b1722;border:1px solid #352941;padding:9px;border-radius:9px;margin:7px 0}
#dxy-ultimate .dxy-sound small{display:block;color:#b6a8c3}#dxy-ultimate .dxy-muted{color:#a99bb5}
#dxy-ultimate .dxy-danger{border-color:#7b303e!important;color:#ffb6c1!important}
#dxy-ultimate .dxy-wide{width:100%}#dxy-ultimate .dxy-file{max-width:100%;font-size:12px}
@media(max-width:620px){#mv-console{left:2vw!important;right:2vw!important;top:8px!important;width:96vw!important;max-height:94vh;overflow:auto}#dxy-ultimate .dxy-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#dxy-ultimate .dxy-sound{grid-template-columns:1fr 1fr}#dxy-ultimate .dxy-sound .dxy-sound-name{grid-column:1/-1}}
`;
        document.head.appendChild(st);
    }
    function initUltimateUI() {
        if(!UI.panel || !document.body) return;
        dxyAddStyles();
        const old=document.getElementById('dxy-ultimate'); if(old) old.remove();
        const root=document.createElement('section'); root.id='dxy-ultimate';
        root.innerHTML=`
          <div class="dxy-head"><div><div class="dxy-brand">DRAXYED <em>ULTIMATE</em></div><div class="dxy-status">REAL-TIME VOICE • LOCAL SOUNDPAD</div></div><div class="dxy-row"><span class="dxy-status">Current: <b id="dxy-current">${dxyEsc(CONFIG.currentVoice||'NORMAL')}</b></span><button id="dxy-toggle">${CONFIG.enabled?'VOICE ON':'VOICE OFF'}</button></div></div>
          <nav class="dxy-tabs"><button class="active" data-dxy-tab="voice">Voice Changer</button><button data-dxy-tab="sound">Soundpad</button><button data-dxy-tab="presets">My Presets</button><button data-dxy-tab="settings">Settings</button></nav>
          <div class="dxy-view active" data-dxy-view="voice">
            <div class="dxy-row" style="margin-bottom:8px"><b>VOICE PROFILES</b><span class="dxy-muted" id="dxy-mic-status">Microphone: waiting for permission</span></div>
            <div class="dxy-grid">${Object.keys(DXY_PROFILES).map(n=>`<button class="dxy-profile ${CONFIG.currentVoice===n?'active':''}" data-dxy-profile="${n}">${n}<small>${({DEMON:'Infernal low tone',MONSTER:'Aggressive creature',NIGHTMARE:'Horror ambience',DEEP:'Deep voice',GHOST:'Ethereal echo',ROBOT:'Synthetic modulation',RADIO:'Narrow-band radio',DARK:'Dark cinematic',NORMAL:'Unprocessed voice'})[n]}</small></button>`).join('')}</div>
            <div class="dxy-row" style="margin:12px 0 5px"><b>LIVE CONTROLS</b><button id="dxy-original">Original Voice</button><button id="dxy-test">Test Voice / Monitor</button></div>
            ${[['pitchShift','Pitch',-12,12,0.5],['bassBoost','Bass',0,100,1],['trebleGain','Treble',-100,100,1],['echoLevel','Echo',0,100,1],['reverbLevel','Reverb',0,100,1],['distortionLevel','Distortion',0,100,1],['timbre','Voice Depth',40,160,1],['voiceVolume','Output Volume',10,300,1]].map(([k,l,min,max,step])=>`<div class="dxy-control"><label>${l}<b data-dxy-value="${k}">${CONFIG[k]??0}</b></label><input type="range" data-dxy-setting="${k}" min="${min}" max="${max}" step="${step}" value="${CONFIG[k]??0}"></div>`).join('')}
            <div class="dxy-control"><label>Effect Intensity <b id="dxy-intensity-val">100</b></label><input id="dxy-intensity" type="range" min="0" max="150" value="100"></div>
            <div class="dxy-control"><label>Noise Reduction <b id="dxy-noise-val">55</b></label><input id="dxy-noise" type="range" min="0" max="100" value="${CONFIG.noiseReduction??55}"></div>
            <div class="dxy-row"><button id="dxy-stop-all" class="dxy-danger">STOP ALL SOUNDS</button><span class="dxy-muted">Processed microphone + Soundpad route through the active Discord capture stream.</span></div>
          </div>
          <div class="dxy-view" data-dxy-view="sound">
            <div class="dxy-row"><b>YOUR SOUNDS</b><label class="dxy-file">Add MP3 <input id="dxy-upload" type="file" accept="audio/mpeg,.mp3" multiple></label></div>
            <div class="dxy-row" style="margin:9px 0"><input id="dxy-search" type="text" placeholder="Search sounds..." style="flex:1;min-width:140px"><select id="dxy-category"><option value="all">All categories</option><option>Memes</option><option>Horror</option><option>Music</option><option>Effects</option><option>Other</option></select></div>
            <div id="dxy-sound-list"><p class="dxy-muted">Loading your local sound library…</p></div>
            <p class="dxy-muted">Playback is mixed into Discord's processed microphone stream only while a captured microphone stream is active. Otherwise it plays locally and is not sent to Discord.</p>
          </div>
          <div class="dxy-view" data-dxy-view="presets">
            <b>MY CUSTOM PRESETS</b><div id="dxy-custom-list"></div>
            <div class="dxy-control"><label>Preset name</label><input id="dxy-preset-name" type="text" placeholder="e.g. My Haunted Voice" style="width:100%"><button id="dxy-save-preset" class="dxy-wide" style="margin-top:8px">SAVE CURRENT SETTINGS</button></div>
          </div>
          <div class="dxy-view" data-dxy-view="settings">
            <b>KEYBOARD SHORTCUTS</b><p class="dxy-muted">Click a key field and press a new key. Shortcuts are ignored while typing in text fields.</p>
            <div id="dxy-shortcuts"></div><p class="dxy-muted">Storage: settings in local browser storage; MP3 files in IndexedDB. Browser storage limits still apply.</p>
          </div>`;
        UI.panel.appendChild(root);
        root.querySelectorAll('[data-dxy-tab]').forEach(b=>b.addEventListener('click',()=>{
            root.querySelectorAll('[data-dxy-tab]').forEach(x=>x.classList.toggle('active',x===b));
            root.querySelectorAll('[data-dxy-view]').forEach(x=>x.classList.toggle('active',x.dataset.dxyView===b.dataset.dxyTab));
            if(b.dataset.dxyTab==='sound') dxyRenderSounds();
        }));
        root.querySelectorAll('[data-dxy-profile]').forEach(b=>b.addEventListener('click',()=>dxyApplyProfile(b.dataset.dxyProfile)));
        root.querySelector('#dxy-toggle').addEventListener('click',()=>{CONFIG.enabled=!CONFIG.enabled;saveConfig();CoreEngine.syncConfig();root.querySelector('#dxy-toggle').textContent=CONFIG.enabled?'VOICE ON':'VOICE OFF';});
        root.querySelector('#dxy-original').addEventListener('click',()=>{CONFIG.enabled=false;CONFIG.currentVoice='NORMAL';saveConfig();CoreEngine.syncConfig();root.querySelector('#dxy-current').textContent='NORMAL';});
        root.querySelector('#dxy-test').addEventListener('click',()=>{CONFIG.monitor=!CONFIG.monitor;saveConfig();CoreEngine.syncConfig();});
        root.querySelector('#dxy-stop-all').addEventListener('click',dxyStopAll);
        root.querySelectorAll('[data-dxy-setting]').forEach(el=>el.addEventListener('input',()=>{
            const k=el.dataset.dxySetting; CONFIG[k]=Number(el.value);
            if(k==='echoLevel') CONFIG.echoEnabled=CONFIG.echoLevel>0;
            if(k==='distortionLevel') CONFIG.distortionEnabled=CONFIG.distortionLevel>0;
            if(k==='trebleGain'){ /* Applied by DSP EQ high bands. */ }
            const val=root.querySelector(`[data-dxy-value="${k}"]`);if(val)val.textContent=el.value;
            saveConfig();CoreEngine.syncConfig();
        }));
        root.querySelector('#dxy-intensity').value=CONFIG.effectIntensity??100;
        root.querySelector('#dxy-intensity-val').textContent=String(CONFIG.effectIntensity??100);
        root.querySelector('#dxy-intensity').addEventListener('input',e=>{
            CONFIG.effectIntensity=Number(e.target.value); root.querySelector('#dxy-intensity-val').textContent=e.target.value;saveConfig();CoreEngine.syncConfig();
        });
        root.querySelector('#dxy-noise').addEventListener('input',e=>{
            CONFIG.noiseReduction=Number(e.target.value); CONFIG.vocalFocusGate=CONFIG.noiseReduction>0;
            CONFIG.gateThreshold=-60+(CONFIG.noiseReduction*0.35);root.querySelector('#dxy-noise-val').textContent=e.target.value;saveConfig();CoreEngine.syncConfig();
        });
        root.querySelector('#dxy-upload').addEventListener('change',async e=>{
            const files=Array.from(e.target.files||[]);
            for(const f of files){if(!f.type.includes('mpeg')&&!/\.mp3$/i.test(f.name))continue;
                try{await dxyDb('put',{id:crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random(),name:f.name.replace(/\.mp3$/i,''),category:'Other',blob:f,size:f.size,created:Date.now()});}catch(err){alert('Could not save '+f.name+': '+err.message);}
            }
            e.target.value='';dxyRenderSounds();
        });
        root.querySelector('#dxy-search').addEventListener('input',dxyRenderSounds);
        root.querySelector('#dxy-category').addEventListener('change',dxyRenderSounds);
        root.querySelector('#dxy-save-preset').addEventListener('click',()=>{
            const name=root.querySelector('#dxy-preset-name').value.trim();if(!name){alert('Enter a preset name.');return;}
            const keys=['pitchShift','timbre','bassBoost','trebleGain','echoEnabled','echoLevel','delayMs','reverbLevel','distortionEnabled','distortionLevel','robotEnabled','robotRate','radioEnabled','voiceVolume','strength','effectIntensity','vocalFocusGate','gateThreshold'];
            const data={};keys.forEach(k=>data[k]=CONFIG[k]);CONFIG.customPresets=CONFIG.customPresets||[];CONFIG.customPresets.push({id:Date.now(),name,settings:data});saveConfig();root.querySelector('#dxy-preset-name').value='';dxyRenderPresets();
        });
        dxyRenderPresets();dxyRenderShortcuts();dxyRefreshControls();dxyRenderSounds();
        const updateMic=()=>{const micNow=document.getElementById('dxy-mic-status');if(!micNow)return;const active=[...CoreEngine.activeStreams].some(r=>r.stream?.getAudioTracks?.().some(t=>t.readyState==='live'));micNow.textContent=active?'Microphone: active / Discord route ready':'Microphone: no active captured stream';};
        updateMic();if(!dxyMicTimer)dxyMicTimer=setInterval(updateMic,2500);
    }
    async function dxyRenderSounds(){
        const list=document.getElementById('dxy-sound-list');if(!list)return;
        try{
            const all=await dxyDb('getAll');const q=(document.getElementById('dxy-search')?.value||'').toLowerCase();const cat=document.getElementById('dxy-category')?.value||'all';
            const rows=all.filter(x=>x.name.toLowerCase().includes(q)&&(cat==='all'||x.category===cat));
            if(!rows.length){list.innerHTML='<p class="dxy-muted">No sounds yet. Upload MP3 files to begin.</p>';return;}
            list.innerHTML=rows.map(x=>`<div class="dxy-sound" data-sound-id="${dxyEsc(x.id)}"><div class="dxy-sound-name"><b>${dxyEsc(x.name)}</b><small>${(x.size/1048576).toFixed(1)} MB · ${dxyEsc(x.category||'Other')}</small></div><button data-play="${dxyEsc(x.id)}">PLAY</button><button data-stop="${dxyEsc(x.id)}">STOP</button><label><input type="checkbox" data-loop="${dxyEsc(x.id)}"> LOOP</label><select data-cat="${dxyEsc(x.id)}"><option ${x.category==='Other'?'selected':''}>Other</option><option ${x.category==='Memes'?'selected':''}>Memes</option><option ${x.category==='Horror'?'selected':''}>Horror</option><option ${x.category==='Music'?'selected':''}>Music</option><option ${x.category==='Effects'?'selected':''}>Effects</option></select><input type="range" min="0" max="100" value="100" data-volume="${dxyEsc(x.id)}" title="Volume"><button data-rename="${dxyEsc(x.id)}">Rename</button><button class="dxy-danger" data-delete="${dxyEsc(x.id)}">Delete</button></div>`).join('');
            list.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>dxyPlay(b.dataset.play)));
            list.querySelectorAll('[data-stop]').forEach(b=>b.addEventListener('click',()=>dxyStop(b.dataset.stop)));
            list.querySelectorAll('[data-loop]').forEach(b=>b.addEventListener('change',e=>{const rec=dxyPlaying.get(e.target.dataset.loop);if(rec)rec.audio.loop=e.target.checked;}));
            list.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('change',async()=>{const all=await dxyDb('getAll');const rec=all.find(x=>x.id===b.dataset.cat);if(rec){rec.category=b.value;await dxyDb('put',rec);dxyRenderSounds();}}));
            list.querySelectorAll('[data-volume]').forEach(b=>b.addEventListener('input',e=>{const rec=dxyPlaying.get(e.target.dataset.volume);if(rec)rec.gain.gain.value=Number(e.target.value)/100;}));
            list.querySelectorAll('[data-rename]').forEach(b=>b.addEventListener('click',async()=>{const all=await dxyDb('getAll');const rec=all.find(x=>x.id===b.dataset.rename);if(!rec)return;const n=prompt('New sound name',rec.name);if(n&&n.trim()){rec.name=n.trim();await dxyDb('put',rec);dxyRenderSounds();}}));
            list.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',async()=>{dxyStop(b.dataset.delete);await dxyDb('delete',b.dataset.delete);dxyRenderSounds();}));
        }catch(e){list.textContent='Soundpad storage unavailable: '+e.message;}
    }
    async function dxyPlay(id){
        try{
            dxyStop(id);
            const rec=(await dxyDb('getAll')).find(x=>x.id===id);if(!rec)return;
            const ctx=getOrCreateAudioContext();await ctx.resume();
            // HTMLMediaElement streams MP3 data instead of decoding the whole file into RAM.
            const audio=new Audio();const objectUrl=URL.createObjectURL(rec.blob);audio.src=objectUrl;audio.preload='auto';
            const source=ctx.createMediaElementSource(audio),gain=ctx.createGain();
            const loop=document.querySelector(`[data-loop="${CSS.escape(id)}"]`);audio.loop=!!loop?.checked;gain.gain.value=Number(document.querySelector(`[data-volume="${CSS.escape(id)}"]`)?.value??100)/100;
            source.connect(gain);
            const targets=[...CoreEngine.activeStreams].filter(r=>r.node&&r.stream?.getAudioTracks?.().some(t=>t.readyState==='live'));
            if(targets.length){gain.connect(targets[0].node);}
            else{gain.connect(ctx.destination);console.warn('[DRAXYED] No active microphone capture: sound is local only, not routed to Discord.');}
            const playing={audio,source,gain,objectUrl,targets:targets.length};dxyPlaying.set(id,playing);
            audio.onended=()=>{if(dxyPlaying.get(id)===playing){dxyPlaying.delete(id);try{source.disconnect();gain.disconnect();}catch(_){}URL.revokeObjectURL(objectUrl);}};
            await audio.play();
        }catch(e){alert('Playback failed: '+e.message);}
    }
    function dxyStop(id){const r=dxyPlaying.get(id);if(!r)return;dxyPlaying.delete(id);try{r.audio.pause();r.audio.currentTime=0;r.source.disconnect();r.gain.disconnect();URL.revokeObjectURL(r.objectUrl);}catch(_){}}
    function dxyStopAll(){for(const id of [...dxyPlaying.keys()])dxyStop(id);}
    function dxyRenderPresets(){
        const el=document.getElementById('dxy-custom-list');if(!el)return;const ps=CONFIG.customPresets||[];
        el.innerHTML=ps.length?ps.map(p=>`<div class="dxy-sound"><b>${dxyEsc(p.name)}</b><button data-use-preset="${p.id}">APPLY</button><button data-del-preset="${p.id}" class="dxy-danger">DELETE</button></div>`).join(''):'<p class="dxy-muted">No custom presets saved yet.</p>';
        el.querySelectorAll('[data-use-preset]').forEach(b=>b.addEventListener('click',()=>{const p=ps.find(x=>String(x.id)===b.dataset.usePreset);if(p)dxyApplyProfile(p.name,p.settings);}));
        el.querySelectorAll('[data-del-preset]').forEach(b=>b.addEventListener('click',()=>{CONFIG.customPresets=ps.filter(x=>String(x.id)!==b.dataset.delPreset);saveConfig();dxyRenderPresets();}));
    }
    function dxyRenderShortcuts(){
        const el=document.getElementById('dxy-shortcuts');if(!el)return;
        const keys=CONFIG.shortcuts||{F1:'DEMON',F2:'MONSTER',F3:'NORMAL',F4:'SOUNDPAD',F5:'STOP'};
        el.innerHTML=Object.entries(keys).map(([key,action])=>`<div class="dxy-sound"><b>${dxyEsc(action)}</b><button data-shortcut="${dxyEsc(key)}">${dxyEsc(key)} — change</button></div>`).join('');
        el.querySelectorAll('[data-shortcut]').forEach(b=>b.addEventListener('click',()=>{
            const old=b.dataset.shortcut;b.textContent='Press a key…';
            const handler=e=>{e.preventDefault();e.stopPropagation();const next=e.key.toUpperCase();if(!/^F([1-9]|1[0-2])$/.test(next)){document.removeEventListener('keydown',handler,true);dxyRenderShortcuts();return;}
                const action=keys[old];delete keys[old];keys[next]=action;CONFIG.shortcuts=keys;saveConfig();document.removeEventListener('keydown',handler,true);dxyRenderShortcuts();};
            document.addEventListener('keydown',handler,true);
        }));
    }
    document.addEventListener('keydown',e=>{
        if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
        const t=e.target;if(t&&(t.isContentEditable||t.closest?.('[contenteditable="true"], [role="textbox"]')||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
        const keys=CONFIG.shortcuts||{F1:'DEMON',F2:'MONSTER',F3:'NORMAL',F4:'SOUNDPAD',F5:'STOP'};
        const action=keys[e.key.toUpperCase()];if(!action)return;
        if(action==='STOP'){dxyStopAll();return;}
        if(action==='SOUNDPAD'){const tab=document.querySelector('[data-dxy-tab="sound"]');tab?.click();return;}
        if(DXY_PROFILES[action]){e.preventDefault();dxyApplyProfile(action);}
    },true);

    const boot = () => UI.init();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
