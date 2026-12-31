window.audioQuiz = {
    recognition: null,

    speakSequence: function (texts, lang, rate) {
        return new Promise(function (resolve) {
            if (!('speechSynthesis' in window)) {
                resolve(false);
                return;
            }

            window.speechSynthesis.cancel();
            let index = 0;

            const speakNext = function () {
                if (index >= texts.length) {
                    resolve(true);
                    return;
                }

                const utterance = new SpeechSynthesisUtterance(texts[index++]);
                utterance.lang = lang;
                utterance.rate = rate;
                utterance.onend = speakNext;
                utterance.onerror = function () { resolve(false); };
                window.speechSynthesis.speak(utterance);
            };

            speakNext();
        });
    },

    cancelSpeech: function () {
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

        recognition.onresult = function (event) {
            const transcript = event.results[0][0].transcript;
            dotNetRef.invokeMethodAsync('OnSpeechResult', transcript);
        };

        window.audioQuiz.recognition = recognition;
        recognition.start();
        return true;
    },

    stopListening: function () {
        const recognition = window.audioQuiz.recognition;
        if (recognition) {
            recognition.onresult = null;
            recognition.abort();
            window.audioQuiz.recognition = null;
        }
    }
};
