import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_MATCHES } from '../utils/mockData';
import './WatchMatch.css';

const STREAM_SERVERS = [
  { id: 1, name: 'سيرفر 1', quality: 'FHD', ping: 12 },
  { id: 2, name: 'سيرفر 2', quality: 'HD', ping: 28 },
  { id: 3, name: 'سيرفر 3', quality: '480p', ping: 45 },
];

export default function WatchMatch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeServer, setActiveServer] = useState(1);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, user: 'محمد', text: '⚽ هدف رائع!', time: '20:14' },
    { id: 2, user: 'أحمد', text: 'ما شاء الله على اللاعب', time: '20:15' },
    { id: 3, user: 'سعد', text: '🔥🔥🔥', time: '20:16' },
  ]);

  const match = MOCK_MATCHES.find(m => m.id === parseInt(id));

  if (!match) return (
    <div className="not-found">
      <h2>المباراة غير موجودة</h2>
      <button onClick={() => navigate('/')}>العودة للرئيسية</button>
    </div>
  );

  const isLive = match.status === 'live';

  const sendMsg = () => {
    if (!chatMsg.trim()) return;
    setMessages(prev => [...prev, {
      id: Date.now(), user: 'أنت', text: chatMsg,
      time: new Date().toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' })
    }]);
    setChatMsg('');
  };

  return (
    <div className="watch-page">
      {/* Back Button */}
      <div className="watch-topbar">
        <div className="container watch-topbar-inner">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← رجوع
          </button>
          <div className="match-title-bar">
            <span className="league-tag">{match.leagueName}</span>
            {isLive && <span className="live-tag"><span className="live-dot-sm2"/>مباشر · {match.minute}'</span>}
          </div>
        </div>
      </div>

      <div className="container watch-layout">
        {/* Player Column */}
        <div className="player-column">
          {/* Score Header */}
          <div className="score-header">
            <div className="sh-team">
              <span className="sh-logo">{match.homeLogo}</span>
              <span className="sh-name">{match.homeTeam}</span>
            </div>
            <div className="sh-score">
              {isLive ? (
                <>
                  <span className="sh-num">{match.homeScore}</span>
                  <span className="sh-sep">-</span>
                  <span className="sh-num">{match.awayScore}</span>
                  <div className="sh-minute">{match.minute}'</div>
                </>
              ) : (
                <div className="vs-big">VS</div>
              )}
            </div>
            <div className="sh-team away">
              <span className="sh-logo">{match.awayLogo}</span>
              <span className="sh-name">{match.awayTeam}</span>
            </div>
          </div>

          {/* Video Player */}
          <div className="player-wrapper">
            {isLive ? (
              <div className="player-placeholder">
                <div className="player-overlay">
                  <div className="play-icon-big">▶</div>
                  <p>اضغط للمشاهدة</p>
                  <span className="player-live-badge">
                    <span className="live-dot-sm2"/>بث مباشر
                  </span>
                </div>
                {/* Replace this div with an actual <iframe src="YOUR_STREAM_URL" /> */}
              </div>
            ) : (
              <div className="player-placeholder upcoming">
                <div className="upcoming-overlay">
                  <div className="upcoming-icon">⏱</div>
                  {match.status === 'upcoming'
                    ? <><h3>المباراة لم تبدأ بعد</h3><p>الموعد: {match.time} - {match.date}</p></>
                    : <><h3>انتهت المباراة</h3><p>النتيجة النهائية: {match.homeScore} - {match.awayScore}</p></>
                  }
                </div>
              </div>
            )}
          </div>

          {/* Server Selection */}
          {isLive && (
            <div className="server-section">
              <h3 className="server-title">🎯 اختر السيرفر</h3>
              <div className="server-list">
                {STREAM_SERVERS.map(s => (
                  <button
                    key={s.id}
                    className={`server-btn ${activeServer === s.id ? 'active' : ''}`}
                    onClick={() => setActiveServer(s.id)}
                  >
                    <span className="server-name">{s.name}</span>
                    <span className="server-quality">{s.quality}</span>
                    <span className={`server-ping ${s.ping < 20 ? 'good' : s.ping < 40 ? 'ok' : 'bad'}`}>
                      {s.ping}ms
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Match Info */}
          <div className="match-info-box">
            <div className="info-row">
              <span className="info-label">البطولة</span>
              <span className="info-value">{match.leagueName}</span>
            </div>
            <div className="info-row">
              <span className="info-label">القناة</span>
              <span className="info-value">📺 {match.channel}</span>
            </div>
            <div className="info-row">
              <span className="info-label">التاريخ</span>
              <span className="info-value">{match.date} - {match.time}</span>
            </div>
          </div>
        </div>

        {/* Chat Column */}
        <div className={`chat-column ${chatOpen ? 'open' : ''}`}>
          <div className="chat-header">
            <h3>💬 الدردشة المباشرة</h3>
            <button className="chat-toggle-mobile" onClick={() => setChatOpen(!chatOpen)}>
              {chatOpen ? '✕' : '💬'}
            </button>
          </div>
          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`chat-msg ${msg.user === 'أنت' ? 'own' : ''}`}>
                <span className="msg-user">{msg.user}</span>
                <span className="msg-text">{msg.text}</span>
                <span className="msg-time">{msg.time}</span>
              </div>
            ))}
          </div>
          <div className="chat-input-row">
            <input
              className="chat-input"
              placeholder="اكتب تعليقاً..."
              value={chatMsg}
              onChange={e => setChatMsg(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMsg()}
            />
            <button className="chat-send" onClick={sendMsg}>↩</button>
          </div>
        </div>
      </div>
    </div>
  );
}
