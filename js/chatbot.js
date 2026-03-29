// ============================================
// FindGuru — AI Chatbot Widget
// ============================================

let chatOpen = false;
let chatMessages = [];

function initChatbot() {
  // Create chatbot HTML
  const widget = document.createElement('div');
  widget.id = 'chatbot-widget';
  widget.innerHTML = `
    <button class="chatbot-fab" id="chatbot-fab" onclick="toggleChatbot()" aria-label="Chat with GuruBot">
      <span class="chatbot-fab-icon" id="chatbot-fab-icon">💬</span>
      <span class="chatbot-fab-pulse"></span>
    </button>
    <div class="chatbot-window" id="chatbot-window">
      <div class="chatbot-header">
        <div class="chatbot-header-info">
          <div class="chatbot-avatar-small">🤖</div>
          <div>
            <div class="chatbot-name">GuruBot</div>
            <div class="chatbot-status">● Online</div>
          </div>
        </div>
        <button class="chatbot-close" onclick="toggleChatbot()">✕</button>
      </div>
      <div class="chatbot-messages" id="chatbot-messages">
        <div class="chatbot-welcome">
          <div class="chatbot-welcome-avatar">🤖</div>
          <h4>Hi! I'm GuruBot</h4>
          <p>Your 24/7 learning assistant. Ask me anything about FindGuru!</p>
        </div>
        <div class="chatbot-quick-actions">
          <button class="chatbot-quick-btn" onclick="sendQuickMessage('Find a tutor')">🔍 Find a Tutor</button>
          <button class="chatbot-quick-btn" onclick="sendQuickMessage('What subjects do you offer?')">📚 Subjects</button>
          <button class="chatbot-quick-btn" onclick="sendQuickMessage('How does it work?')">ℹ️ How it Works</button>
          <button class="chatbot-quick-btn" onclick="sendQuickMessage('What are the prices?')">💰 Pricing</button>
        </div>
      </div>
      <div class="chatbot-input-area">
        <input type="text" class="chatbot-input" id="chatbot-input" placeholder="Type a message..." onkeydown="if(event.key==='Enter')sendChatMessage()" />
        <button class="chatbot-send" onclick="sendChatMessage()">➤</button>
      </div>
    </div>
  `;
  document.body.appendChild(widget);
}

function toggleChatbot() {
  chatOpen = !chatOpen;
  const window = document.getElementById('chatbot-window');
  const fabIcon = document.getElementById('chatbot-fab-icon');
  if (chatOpen) {
    window.classList.add('open');
    fabIcon.textContent = '✕';
    document.getElementById('chatbot-input').focus();
  } else {
    window.classList.remove('open');
    fabIcon.textContent = '💬';
  }
}

function sendQuickMessage(text) {
  addMessage(text, 'user');
  setTimeout(() => {
    const response = getChatbotResponse(text);
    addMessage(response, 'bot');
  }, 600 + Math.random() * 800);
}

function sendChatMessage() {
  const input = document.getElementById('chatbot-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addMessage(text, 'user');
  
  // Typing indicator
  const msgs = document.getElementById('chatbot-messages');
  const typing = document.createElement('div');
  typing.className = 'chatbot-msg bot';
  typing.id = 'typing-indicator';
  typing.innerHTML = '<div class="chatbot-msg-bubble bot"><span class="typing-dots"><span>.</span><span>.</span><span>.</span></span></div>';
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;
  
  setTimeout(() => {
    typing.remove();
    const response = getChatbotResponse(text);
    addMessage(response, 'bot');
  }, 800 + Math.random() * 1000);
}

function addMessage(text, sender) {
  const msgs = document.getElementById('chatbot-messages');
  const msg = document.createElement('div');
  msg.className = `chatbot-msg ${sender}`;
  
  // Convert markdown-like formatting
  let formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  
  msg.innerHTML = `
    <div class="chatbot-msg-bubble ${sender}">
      ${sender === 'bot' ? '<span class="chatbot-msg-avatar">🤖</span>' : ''}
      <div class="chatbot-msg-text">${formatted}</div>
    </div>
  `;
  msgs.appendChild(msg);
  msgs.scrollTop = msgs.scrollHeight;
  chatMessages.push({ text, sender, time: new Date() });
}
