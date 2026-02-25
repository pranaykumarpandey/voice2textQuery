// Voice Recognition and Text-to-Speech Assistant
class VoiceAssistant {
    constructor() {
        // Speech Recognition Setup
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.language = 'en-US';

        // Speech Synthesis Setup
        this.synth = window.speechSynthesis;

        // DOM Elements
        this.recordBtn = document.getElementById('recordBtn');
        this.recordBtnText = document.getElementById('recordBtnText');
        this.recordingIndicator = document.getElementById('recordingIndicator');
        this.statusText = document.getElementById('status');
        this.statusDot = document.getElementById('status-dot');

        this.sections = {
            transcript: document.getElementById('transcriptSection'),
            intent: document.getElementById('intentSection'),
            results: document.getElementById('resultsSection'),
            response: document.getElementById('responseSection'),
            error: document.getElementById('errorSection'),
            loading: document.getElementById('loadingSection')
        };

        this.currentTranscript = '';
        this.isRecording = false;

        this.setupEventListeners();
    }

    setupEventListeners() {
        this.recordBtn.addEventListener('click', () => this.toggleRecording());

        // Speech Recognition Events
        this.recognition.onstart = () => {
            this.isRecording = true;
            this.recordBtn.classList.add('recording');
            this.recordBtnText.textContent = 'Listening...';
            this.recordingIndicator.style.display = 'flex';
            this.updateStatus('Listening...', 'recording');
        };

        this.recognition.onresult = (event) => {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            this.currentTranscript = transcript;
        };

        this.recognition.onend = () => {
            this.isRecording = false;
            this.recordBtn.classList.remove('recording');
            this.recordBtnText.textContent = 'Click to Speak';
            this.recordingIndicator.style.display = 'none';

            if (this.currentTranscript.trim()) {
                this.processQuery(this.currentTranscript);
            }
        };

        this.recognition.onerror = (event) => {
            this.showError(`Microphone error: ${event.error}`);
            this.resetRecording();
        };

        // Play Audio Button
        document.getElementById('playAudioBtn')?.addEventListener('click', () => this.playAudio());

        // Retry Button
        document.getElementById('retryBtn')?.addEventListener('click', () => this.resetAll());
    }

    toggleRecording() {
        if (this.isRecording) {
            this.recognition.stop();
        } else {
            this.resetAll();
            this.recognition.start();
        }
    }

    async processQuery(transcript) {
        this.updateStatus('Processing...', 'processing');
        this.hideAllSections();
        this.sections.loading.style.display = 'block';

        try {
            // Show transcript
            document.getElementById('transcriptText').textContent = transcript;
            this.sections.transcript.style.display = 'block';

            // Call backend API
            const response = await fetch('/.netlify/functions/process-query', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ transcript })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to process query');
            }

            const data = await response.json();

            // Display query intent
            document.getElementById('intentType').textContent = data.query_intent.query_type || 'General Query';
            document.getElementById('searchTerm').textContent = data.query_intent.search_term || 'Multiple results';
            this.sections.intent.style.display = 'block';

            // Display database results
            if (data.search_results.found) {
                const resultsHtml = this.formatResults(data.search_results.data);
                document.getElementById('resultsBox').innerHTML = resultsHtml;
                this.sections.results.style.display = 'block';
            }

            // Display verified response
            document.getElementById('responseText').textContent = data.verified_response;
            this.currentResponseText = data.verified_response;
            this.sections.response.style.display = 'block';

            this.updateStatus('Ready', 'success');
            this.sections.loading.style.display = 'none';

        } catch (error) {
            console.error('Error:', error);
            this.showError(error.message);
        }
    }

    formatResults(data) {
        if (Array.isArray(data)) {
            return data.map(item => `
                <div style="margin-bottom: 15px; padding: 10px; background: #f1f5f9; border-radius: 5px;">
                    <strong>${item.name || item.course || 'Item'}</strong>
                    <p>${item.description || item.fee || JSON.stringify(item).substring(0, 100)}</p>
                </div>
            `).join('');
        } else {
            return `
                <div style="margin-bottom: 10px;">
                    <strong>${data.name || data.course || 'Result'}</strong>
                    <p>${data.description || data.fee || data.hours || JSON.stringify(data)}</p>
                </div>
            `;
        }
    }

    playAudio() {
        if (this.synth.speaking) {
            this.synth.cancel();
            return;
        }

        const utterance = new SpeechSynthesisUtterance(this.currentResponseText);
        utterance.rate = 0.95;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => {
            this.updateStatus('Speaking...', 'speaking');
        };

        utterance.onend = () => {
            this.updateStatus('Ready', 'success');
        };

        this.synth.speak(utterance);
    }

    updateStatus(text, type) {
        this.statusText.textContent = text;
        this.statusDot.style.background = this.getStatusColor(type);
    }

    getStatusColor(type) {
        const colors = {
            'success': '#10b981',
            'recording': '#ef4444',
            'processing': '#f59e0b',
            'speaking': '#3b82f6'
        };
        return colors[type] || '#10b981';
    }

    showError(message) {
        this.sections.error.style.display = 'block';
        document.getElementById('errorText').textContent = message;
        this.updateStatus('Error', 'error');
        this.sections.loading.style.display = 'none';
    }

    hideAllSections() {
        Object.values(this.sections).forEach(section => {
            if (section) section.style.display = 'none';
        });
    }

    resetRecording() {
        this.isRecording = false;
        this.recordBtn.classList.remove('recording');
        this.recordBtnText.textContent = 'Click to Speak';
        this.recordingIndicator.style.display = 'none';
        this.updateStatus('Ready to listen', 'success');
    }

    resetAll() {
        this.hideAllSections();
        this.resetRecording();
        this.synth.cancel();
        this.currentTranscript = '';
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const assistant = new VoiceAssistant();
});
