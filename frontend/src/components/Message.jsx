function Message({ message }) {
  if (message.isTyping) {
    return (
      <div style={styles.messageWrapper('ai')}>
        <div style={styles.avatar('ai')}>γ</div>
        <div style={styles.typingBubble}>
          <span style={{ ...styles.dot, animationDelay: '0ms' }} />
          <span style={{ ...styles.dot, animationDelay: '180ms' }} />
          <span style={{ ...styles.dot, animationDelay: '360ms' }} />
        </div>
      </div>
    )
  }

  const isAI = message.sender === 'ai'

  return (
    <div style={styles.messageWrapper(message.sender)}>
      {isAI && <div style={styles.avatar('ai')}>γ</div>}
      <div style={styles.bubble(message.sender)}>
        <div style={styles.content}>{message.content}</div>
      </div>
      {!isAI && <div style={styles.avatar('user')}>U</div>}
    </div>
  )
}

const styles = {
  messageWrapper: (sender) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: '10px',
    justifyContent: sender === 'user' ? 'flex-end' : 'flex-start',
    marginBottom: '16px',
    animation: 'fadeSlideIn 0.3s ease',
  }),
  avatar: (type) => ({
    width: '32px',
    height: '32px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: type === 'ai' ? '16px' : '13px',
    fontWeight: '700',
    flexShrink: 0,
    background: type === 'ai'
      ? 'linear-gradient(135deg, #FF6B00, #FF8C00)'
      : 'rgba(255,255,255,0.08)',
    color: '#fff',
    border: type === 'ai' ? 'none' : '1px solid rgba(255,255,255,0.1)',
    letterSpacing: '-0.5px',
  }),
  bubble: (sender) => ({
    maxWidth: '72%',
    padding: '12px 16px',
    borderRadius: sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
    background: sender === 'user'
      ? 'linear-gradient(135deg, #FF6B00, #FF8000)'
      : '#1C1C1C',
    border: sender === 'user'
      ? 'none'
      : '1px solid rgba(255,255,255,0.07)',
    boxShadow: sender === 'user'
      ? '0 4px 16px rgba(255,107,0,0.25)'
      : '0 2px 8px rgba(0,0,0,0.3)',
  }),
  content: {
    fontSize: '14px',
    lineHeight: '1.65',
    color: '#FFFFFF',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  },
  typingBubble: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '14px 18px',
    background: '#1C1C1C',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '16px 16px 16px 4px',
  },
  dot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: '#FF6B00',
    display: 'inline-block',
    animation: 'typingBounce 1.1s ease-in-out infinite',
  },
}

export default Message