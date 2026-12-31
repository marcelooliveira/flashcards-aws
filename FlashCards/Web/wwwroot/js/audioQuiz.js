window.audioQuiz = {
    recognition: null,
    speechGen: 0,

    speakSequence: function (texts, lang, rate) {
        return new Promise(function (resolve) {
            if (!('speechSynthesis' in window)) {
                resolve(false);
                return;
            }

            const generation = ++window.audioQuiz.speechGen;
            window.speechSynthesis.cancel();
            let index = 0;

            const speakNext = function () {
                if (generation !== window.audioQuiz.speechGen) {
                    resolve(false);
                    return;
                }

                if (index >= texts.length) {
                    resolve(true);
                    return;
                }

                const text = texts[index++];
                let finished = false;
                let watchdog = null;

                const next = function () {
                    if (finished) {
                        return;
                    }
                    finished = true;
                    clearTimeout(watchdog);
                    speakNext();
                };

                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = lang;
                utterance.rate = rate;
                utterance.onend = next;
                utterance.onerror = next;
                watchdog = setTimeout(next, Math.max(8000, text.length * 150));
                window.speechSynthesis.speak(utterance);
            };

            speakNext();
        });
    },

    playBeep: function () {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) {
            return;
        }

        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
        osc.onended = function () { ctx.close(); };
    },

    cancelSpeech: function () {
        window.audioQuiz.speechGen++;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    },

    startListening: function (dotNetRef, lang) {
        const SpeechRecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognitionApi) {
            return false;
        }

        window.audioQuiz.stopListening();

        const recognition = new SpeechRecognitionApi();
        recognition.lang = lang;
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 3;

        let gotResult = false;
        let errorCode = '';

        recognition.onresult = function (event) {
            gotResult = true;
            const transcript = event.results[0][0].transcript;
            dotNetRef.invokeMethodAsync('OnSpeechResult', transcript);
        };

        recognition.onerror = function (event) {
            errorCode = event.error || '';
        };

        recognition.onend = function () {
            if (window.audioQuiz.recognition !== recognition) {
                return;
            }
            window.audioQuiz.recognition = null;
            if (!gotResult) {
                setTimeout(function () {
                    dotNetRef.invokeMethodAsync('OnSpeechEnded', errorCode);
                }, 0);
            }
        };

        window.audioQuiz.recognition = recognition;
        try {
            recognition.start();
            return true;
        } catch (e) {
            window.audioQuiz.recognition = null;
            return false;
        }
    },

    stopListening: function () {
        const recognition = window.audioQuiz.recognition;
        if (recognition) {
            recognition.onresult = null;
            recognition.onerror = null;
            recognition.onend = null;
            recognition.abort();
            window.audioQuiz.recognition = null;
        }
    }
};
