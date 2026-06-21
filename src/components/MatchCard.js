import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MatchCard.css';

export default function MatchCard({ match, featured = false }) {
  const navigate = useNavigate();
  const isLive = match.status === 'live';
  const isFinished = match.status === 'finished';
  const isUpcoming = match.status === 'upcoming';

  return (
    <div
      className={`match-card ${isLive ? 'live' : ''} ${featured ? 'featured' : ''}`}
      onClick={() => navigate(`/match/${match.id}`)}
    >
      {/* Header */}
      <div className="match-card-header">
        <span className="league-name">{match.leagueName}</span>
        {isLive && (
          <span className="live-badge">
            <span className="live-dot-sm" />
            مباشر · {match.minute}'
          </span>
        )}
        {isFinished && <span className="finished-badge">انتهت</span>}
        {isUpcoming && <span className="upcoming-badge">{match.time}</span>}
      </div>

      {/* Teams & Score */}
      <div className="match-teams">
        <div className="team home">
          <span className="team-logo">{match.homeLogo}</span>
          <span className="team-name">{match.homeTeam}</span>
        </div>

        <div className="score-block">
          {isUpcoming ? (
            <div className="vs-block">
              <span className="vs">VS</span>
              <span className="match-time-small">{match.time}</span>
            </div>
          ) : (
            <div className="score">
              <span className={isLive ? 'score-num live-score' : 'score-num'}>{match.homeScore}</span>
              <span className="score-sep">-</span>
              <span className={isLive ? 'score-num live-score' : 'score-num'}>{match.awayScore}</span>
            </div>
          )}
        </div>

        <div className="team away">
          <span className="team-logo">{match.awayLogo}</span>
          <span className="team-name">{match.awayTeam}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="match-card-footer">
        <span className="channel-name">📺 {match.channel}</span>
        {isLive && match.streams.length > 0 && (
          <button
            className="watch-btn"
            onClick={e => { e.stopPropagation(); navigate(`/match/${match.id}`); }}
          >
            ▶ شاهد الآن
          </button>
        )}
        {isUpcoming && (
          <span className="match-date">{match.date}</span>
        )}
      </div>
    </div>
  );
}
