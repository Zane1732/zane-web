class ZaneCloudBrowser {
    constructor() {
        this.currentSessionId = null;
        this.apiBaseUrl = '';
        
        this.elements = {
            launchBtn: document.getElementById('launchBtn'),
            closeBtn: document.getElementById('closeBtn'),
            urlInput: document.getElementById('browserUrl'),
            statusMessage: document.getElementById('statusMessage')
        };
        
        this.initializeEventListeners();
        console.log('🚀 ZANE Cloud Web initialized');
    }

    initializeEventListeners() {
        this.elements.launchBtn.addEventListener('click', () => this.launchBrowser());
        this.elements.closeBtn.addEventListener('click', () => this.closeSession());
        
        this.elements.urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.launchBrowser();
            }
        });
    }

    showStatus(message, type = 'info') {
        const statusEl = this.elements.statusMessage;
        statusEl.textContent = message;
        statusEl.className = 'status-message show ' + type;
    }

    hideStatus() {
        this.elements.statusMessage.className = 'status-message';
    }

    async launchBrowser() {
        try {
            this.elements.launchBtn.disabled = true;
            this.showStatus('Creating your cloud browser session...', 'info');
            
            const url = this.elements.urlInput.value.trim();
            const requestBody = {};
            
            if (url) {
                if (!url.startsWith('http://') && !url.startsWith('https://')) {
                    this.showStatus('Please enter a valid URL starting with http:// or https://', 'error');
                    this.elements.launchBtn.disabled = false;
                    return;
                }
                requestBody.url = url;
            }

            console.log('📡 Creating session...', requestBody);

            const response = await fetch(`${this.apiBaseUrl}/api/create-session`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            
            if (!data.embedUrl) {
                throw new Error('No embed URL received from server');
            }
            
            this.currentSessionId = data.sessionId;
            
            console.log('✅ Session created:', data.sessionId);
            console.log('📊 Analytics Event: SESSION_CREATED', {
                sessionId: data.sessionId,
                timestamp: new Date().toISOString(),
                startUrl: url || 'default'
            });

            window.open(data.embedUrl, '_blank', 'width=1200,height=800,menubar=no,toolbar=no,location=no');
            
            this.showStatus('Cloud browser opened in new tab!', 'success');
            
            this.elements.launchBtn.disabled = true;
            this.elements.closeBtn.disabled = false;
            
            setTimeout(() => {
                this.hideStatus();
            }, 3000);

        } catch (error) {
            console.error('❌ Error launching browser:', error);
            this.showStatus(`Error: ${error.message}`, 'error');
            this.elements.launchBtn.disabled = false;
        }
    }

    async closeSession() {
        try {
            this.elements.closeBtn.disabled = true;
            this.showStatus('Closing browser session...', 'info');

            if (this.currentSessionId) {
                console.log('🗑️ Destroying session:', this.currentSessionId);

                const response = await fetch(`${this.apiBaseUrl}/api/destroy-session`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        sessionId: this.currentSessionId
                    })
                });

                if (response.ok) {
                    console.log('✅ Session destroyed successfully');
                } else {
                    console.warn('⚠️ Session destroy failed, but continuing cleanup');
                }
            }
            
            this.currentSessionId = null;
            this.elements.launchBtn.disabled = false;
            this.elements.closeBtn.disabled = true;
            
            this.showStatus('Browser session closed successfully!', 'success');
            setTimeout(() => this.hideStatus(), 2000);

        } catch (error) {
            console.error('❌ Error closing session:', error);
            this.showStatus('Session closed (cleanup error)', 'info');
            
            this.currentSessionId = null;
            this.elements.launchBtn.disabled = false;
            this.elements.closeBtn.disabled = true;
            
            setTimeout(() => this.hideStatus(), 2000);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.zaneCloud = new ZaneCloudBrowser();
});

