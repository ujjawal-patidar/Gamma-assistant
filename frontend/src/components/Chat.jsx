import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Message from './Message'
import logo from '../image/logo.jpeg'

const API_BASE = 'http://127.0.0.1:8000'

// Gamma Logo
const GammaLogo = ({ size = 32 }) => (
  <img 
    src={logo} 
    alt="Gamma Logo" 
    style={{
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '6px',
      objectFit: 'cover'
    }}
  />
)

function Chat({ username, userRole, onLogout }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      content: "Hello! I'm Gamma, an AI assistant for GammaEdge Technologies PVT LTD . Ask me about GammaEdge ",
      sender: 'ai'
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const messagesEndRef = useRef(null)
  const fileInputRef = useRef(null)
  const token = localStorage.getItem('token')

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = { id: Date.now(), content: inputValue, sender: 'user' }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    const typingId = Date.now() + 1
    setMessages(prev => [...prev, { id: typingId, sender: 'ai', isTyping: true }])

    try {
      const response = await fetch(
        `${API_BASE}/ask?question=${encodeURIComponent(inputValue)}&token=${encodeURIComponent(token)}`
      )
      if (response.status === 401) { onLogout(); return }

      if (!response.ok) {
        setMessages(prev => prev.filter(m => m.id !== typingId))
        setMessages(prev => [...prev, { id: Date.now(), content: 'Sorry, there was an error processing your question.', sender: 'ai' }])
        setIsLoading(false)
        return
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let fullResponse = ''

      setMessages(prev => prev.filter(m => m.id !== typingId))

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        fullResponse += chunk
        setMessages(prev => {
          const last = prev[prev.length - 1]
          if (last && last.sender === 'ai' && !last.isTyping) {
            return [...prev.slice(0, -1), { ...last, content: fullResponse }]
          }
          return [...prev, { id: Date.now(), content: fullResponse, sender: 'ai' }]
        })
      }
    } catch (error) {
      setMessages(prev => prev.filter(m => m.id !== typingId))
      setMessages(prev => [...prev, { id: Date.now(), content: 'Error: ' + error.message, sender: 'ai' }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploadStatus('uploading')
    const formData = new FormData()
    formData.append('file', file)
    formData.append('token', token)
    try {
      const response = await fetch(`${API_BASE}/upload?token=${encodeURIComponent(token)}`, {
        method: 'POST',
        body: formData
      })
      if (!response.ok) { setUploadStatus('error'); return }
      setUploadStatus('success:' + file.name)
      e.target.value = ''
    } catch (error) {
      setUploadStatus('error')
    }
    setTimeout(() => setUploadStatus(''), 4000)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(e)
    }
  }

  return (
    <div style={styles.root}>
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,107,0,0.3); border-radius: 10px; }
        textarea:focus, input:focus { outline: none; }
      `}</style>

      {/* ── Header ── */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <GammaLogo size={36} />
          <div>
            <div style={styles.headerTitle}>Gamma</div>
            <div style={styles.headerSub}>Knowledge Assistant</div>
          </div>
          <div style={styles.headerBadge}>BETA</div>
        </div>

        <div style={styles.headerRight}>
          <Link to="/docs" style={styles.reportBtn}>
            Project Report
          </Link>

          <div style={styles.userChip}>
            <span style={styles.userDot} />
            <span style={styles.userName}>{username}</span>
            <span style={styles.roleTag}>{userRole}</span>
          </div>

          {userRole === 'admin' && (
            <button
              style={styles.iconBtn}
              onClick={() => fileInputRef.current?.click()}
              title="Upload document"
            >
              <UploadIcon />
              <span>Upload</span>
            </button>
          )}

          <button style={{ ...styles.iconBtn, ...styles.logoutBtn }} onClick={onLogout} title="Logout">
            <LogoutIcon />
            <span>Logout</span>
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.docx"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
      </header>

      {/* ── Upload Toast ── */}
      {uploadStatus && (
        <div style={{
          ...styles.uploadToast,
          background: uploadStatus === 'uploading'
            ? 'rgba(255,107,0,0.15)'
            : uploadStatus === 'error'
            ? 'rgba(239,68,68,0.15)'
            : 'rgba(34,197,94,0.15)',
          borderColor: uploadStatus === 'uploading'
            ? 'rgba(255,107,0,0.4)'
            : uploadStatus === 'error'
            ? 'rgba(239,68,68,0.4)'
            : 'rgba(34,197,94,0.4)',
          color: uploadStatus === 'uploading'
            ? '#FF8C00'
            : uploadStatus === 'error'
            ? '#FCA5A5'
            : '#86EFAC',
        }}>
          {uploadStatus === 'uploading' && '⏳ Uploading document...'}
          {uploadStatus === 'error' && '❌ Upload failed. Please try again.'}
          {uploadStatus.startsWith('success:') && `✅ "${uploadStatus.slice(8)}" added to knowledge base`}
        </div>
      )}

      {/* ── Body ── */}
      <div style={styles.body}>

        {/* Sidebar */}
        {sidebarOpen && (
          <aside style={styles.sidebar}>
            <div style={styles.sidebarSection}>
              <div style={styles.sidebarLabel}>Session</div>
              <div style={styles.statRow}>
                <span style={styles.statLabel}>Messages</span>
                <span style={styles.statVal}>{messages.length}</span>
              </div>
              <div style={styles.statRow}>
                <span style={styles.statLabel}>Role</span>
                <span style={{ ...styles.statVal, color: userRole === 'admin' ? '#FF6B00' : '#999' }}>
                  {userRole}
                </span>
              </div>
            </div>

            <div style={styles.sidebarDivider} />

            <div style={styles.sidebarSection}>
              <div style={styles.sidebarLabel}>Quick Prompts</div>
              {[
                'Summarize key documents',
                'What are the main topics?',
                'Find recent updates',
                'List action items',
              ].map(prompt => (
                <button
                  key={prompt}
                  style={styles.quickPrompt}
                  onClick={() => setInputValue(prompt)}
                  onMouseEnter={e => Object.assign(e.target.style, styles.quickPromptHover)}
                  onMouseLeave={e => Object.assign(e.target.style, styles.quickPrompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>

            <div style={styles.sidebarDivider} />

            <div style={styles.sidebarSection}>
              <div style={styles.sidebarLabel}>Supported Formats</div>
              {['PDF', 'TXT', 'DOCX'].map(f => (
                <div key={f} style={styles.formatTag}>
                  <span style={styles.formatDot} /> {f}
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Chat area */}
        <div style={styles.chatArea}>
          {/* Toggle sidebar */}
          <button
            style={styles.sidebarToggle}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title="Toggle sidebar"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>

          {/* Messages */}
          <div style={styles.messages}>
            {messages.map(msg => (
              <Message key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div style={styles.inputBar}>
            <div style={styles.inputWrapper}>
              <textarea
                rows={1}
                placeholder="Ask Gamma anything about gammaedge..."
                value={inputValue}
                onChange={e => {
                  setInputValue(e.target.value)
                  // auto-grow
                  e.target.style.height = 'auto'
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
                }}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                style={styles.textarea}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                style={
                  isLoading || !inputValue.trim()
                    ? { ...styles.sendBtn, ...styles.sendBtnDisabled }
                    : styles.sendBtn
                }
              >
                {isLoading
                  ? <span style={styles.spinnerSm} />
                  : <SendIcon />
                }
              </button>
            </div>
            <div style={styles.inputHint}>
              Press <kbd style={styles.kbd}>Enter</kbd> to send &nbsp;·&nbsp; <kbd style={styles.kbd}>Shift+Enter</kbd> for new line
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Icon components ──
const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
)
const UploadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
)
const LogoutIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

// ── Styles ──
const styles = {
  root: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: '#F7F8FA',
    color: '#111111',
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    overflow: 'hidden',
  },
  header: {
    height: '60px',
    background: '#FFFFFF',
    borderBottom: '1px solid rgba(0,0,0,0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    flexShrink: 0,
  },
  headerLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
  headerTitle: { fontSize: '18px', fontWeight: '800', color: '#111111', letterSpacing: '-0.5px', lineHeight: 1 },
  headerSub: { fontSize: '10px', color: '#FF6B00', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase' },
  headerBadge: {
    fontSize: '9px',
    fontWeight: '700',
    letterSpacing: '0.12em',
    color: '#FF6B00',
    background: 'rgba(255,107,0,0.12)',
    border: '1px solid rgba(255,107,0,0.3)',
    borderRadius: '4px',
    padding: '2px 6px',
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: '10px' },
  userChip: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: '#F4F5F7',
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: '8px',
    padding: '6px 12px',
  },
  userDot: {
    width: '7px', height: '7px', borderRadius: '50%',
    background: '#22c55e',
    boxShadow: '0 0 6px rgba(34,197,94,0.6)',
  },
  userName: { fontSize: '13px', fontWeight: '600', color: '#111111' },
  roleTag: {
    fontSize: '10px',
    fontWeight: '700',
    background: 'rgba(255,107,0,0.15)',
    color: '#FF8C00',
    borderRadius: '4px',
    padding: '1px 6px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  iconBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: '#F4F5F7',
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: '8px',
    padding: '7px 12px',
    color: '#333333',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  reportBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px 12px',
    marginRight: '12px',
    borderRadius: '6px',
    textDecoration: 'none',
    background: '#FF6B00',
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: '14px',
    border: '1px solid rgba(255,107,0,0.25)',
    boxShadow: '0 2px 8px rgba(255,107,0,0.15)',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  logoutBtn: { color: '#999' },
  uploadToast: {
    margin: '0 20px',
    marginTop: '8px',
    padding: '10px 16px',
    borderRadius: '10px',
    border: '1px solid rgba(0,0,0,0.08)',
    background: '#FFFFFF',
    fontSize: '13px',
    fontWeight: '500',
    color: '#111111',
    flexShrink: 0,
    animation: 'fadeSlideIn 0.3s ease',
  },
  body: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
  },
  sidebar: {
    width: '220px',
    background: '#FFFFFF',
    borderRight: '1px solid rgba(0,0,0,0.08)',
    padding: '20px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '0',
    overflowY: 'auto',
    flexShrink: 0,
  },
  sidebarSection: { marginBottom: '4px' },
  sidebarLabel: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#444',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: '10px',
    paddingLeft: '2px',
  },
  sidebarDivider: {
    height: '1px',
    background: 'rgba(0,0,0,0.08)',
    margin: '16px 0',
  },
  statRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  statLabel: { fontSize: '12px', color: '#555' },
  statVal: { fontSize: '12px', fontWeight: '600', color: '#888' },
  quickPrompt: {
    display: 'block',
    width: '100%',
    textAlign: 'left',
    background: '#F7F8FA',
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: '7px',
    padding: '8px 10px',
    color: '#374151',
    fontSize: '12px',
    cursor: 'pointer',
    marginBottom: '6px',
    transition: 'all 0.15s',
  },
  quickPromptHover: {
    display: 'block',
    width: '100%',
    textAlign: 'left',
    background: '#FFFAF0',
    border: '1px solid rgba(255,107,0,0.25)',
    borderRadius: '7px',
    padding: '8px 10px',
    color: '#BF6A00',
    fontSize: '12px',
    cursor: 'pointer',
    marginBottom: '6px',
    transition: 'all 0.15s',
  },
  formatTag: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: '#555',
    marginBottom: '6px',
    paddingLeft: '2px',
  },
  formatDot: {
    width: '5px', height: '5px', borderRadius: '50%',
    background: 'rgba(255,107,0,0.5)',
    flexShrink: 0,
  },
  chatArea: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  },
  sidebarToggle: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    zIndex: 10,
    background: '#F4F5F7',
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: '6px',
    width: '26px',
    height: '26px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: '#4B5563',
    fontSize: '11px',
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px 24px 12px 48px',
  },
  inputBar: {
    padding: '12px 20px 16px',
    background: '#FFFFFF',
    borderTop: '1px solid rgba(0,0,0,0.08)',
    flexShrink: 0,
  },
  inputWrapper: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '10px',
    background: '#F4F5F7',
    border: '1px solid rgba(0,0,0,0.08)',
    borderRadius: '14px',
    padding: '10px 10px 10px 16px',
    boxShadow: '0 0 0 0px rgba(255,107,0,0)',
    transition: 'all 0.2s',
  },
  textarea: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    color: '#111111',
    fontSize: '14px',
    lineHeight: '1.6',
    resize: 'none',
    maxHeight: '120px',
    overflowY: 'auto',
    fontFamily: 'inherit',
  },
  sendBtn: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
    border: 'none',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    transition: 'all 0.15s',
    boxShadow: '0 4px 12px rgba(255,107,0,0.3)',
  },
  sendBtnDisabled: {
    background: '#E5E7EB',
    boxShadow: 'none',
    cursor: 'not-allowed',
    color: '#6B7280',
  },
  spinnerSm: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(0,0,0,0.12)',
    borderTopColor: '#111111',
    borderRadius: '50%',
    display: 'inline-block',
    animation: 'spin 0.7s linear infinite',
  },
  inputHint: {
    marginTop: '8px',
    fontSize: '11px',
    color: '#333',
    textAlign: 'center',
  },
  kbd: {
    background: '#F3F4F6',
    border: '1px solid #D1D5DB',
    borderRadius: '4px',
    padding: '0 4px',
    fontSize: '10px',
    color: '#374151',
    fontFamily: 'monospace',
  },
}

export default Chat