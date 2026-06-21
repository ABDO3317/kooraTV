import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MatchCard from '../components/MatchCard';
import { MOCK_MATCHES, LEAGUES } from '../utils/mockData';
import './Home.css';

export default function Home() {
  const [activeLeague, setActiveLeague] = useState('all');

  const liveMatches = MOCK_MATCHES.filter(m => m.status === 'live');
  const upcomingMatches = MOCK_MATCHES.filter(m => m.status === 'upcoming');
  const finishedMatches = MOCK_MATCHES.filter(m => m.status === 'finished');

  const filtered = activeLeague === 'all'
    ? MOCK_MATCHES
    : MOCK_MATCHES.filter(m => m.league === activeLeague);

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-eyebrow">
              <span className="live-dot-hero" />
              {liveMatches.length} مباريات مباشرة الآن
            </span>
            <h1 className="hero-title">
              شاهد المباريات<br />
              <span className="hero-accent">بجودة عالية</span>
            </h1>
            <p className="hero-sub">بث مباشر لأهم المباريات من جميع البطولات العالمية</p>
            <div className="hero-btns">
              <Link to="/live" className="btn-primary">
                ▶ المباريات المباشرة
              </Link>
              <Link to="/schedule" className="btn-outline">
                📅 جدول المباريات
              </Link>
            </div>
          </div>

          {/* Live Match Preview */}
          {liveMatches[0] && (
            <div className="hero-match-preview">
              <div className="preview-badge">
                <span className="live-dot-sm-hero" />مباشر الآن
              </div>
              <div className="preview-league">{liveMatches[0].leagueName}</div>
              <div className="preview-teams">
                <div className="preview-team">
                  <span className="preview-logo">{liveMatches[0].homeLogo}</span>
                  <span>{liveMatches[0].homeTeam}</span>
                </div>
                <div className="preview-score">
                  <span>{liveMatches[0].homeScore}</span>
                  <span className="preview-sep">-</span>
                  <span>{liveMatches[0].awayScore}</span>
                </div>
                <div className="preview-team away">
                  <span className="preview-logo">{liveMatches[0].awayLogo}</span>
                  <span>{liveMatches[0].awayTeam}</span>
                </div>
              </div>
              <div className="preview-minute">الدقيقة {liveMatches[0].minute}'</div>
              <Link to={`/match/${liveMatches[0].id}`} className="btn-watch-now">
                ▶ شاهد الآن
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="container stats-inner">
          <div className="stat-item">
            <span className="stat-num text-green">{liveMatches.length}</span>
            <span className="stat-label">مباشر الآن</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num">{upcomingMatches.length}</span>
            <span className="stat-label">قادمة اليوم</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num">{finishedMatches.length}</span>
            <span className="stat-label">انتهت</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num text-green">HD</span>
            <span className="stat-label">جودة البث</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container main-content">

        {/* League Filter */}
        <div className="league-filter">
          <div className="filter-scroll">
            {LEAGUES.map(league => (
              <button
                key={league.id}
                className={`filter-btn ${activeLeague === league.id ? 'active' : ''}`}
                onClick={() => setActiveLeague(league.id)}
              >
                <span>{league.icon}</span>
                {league.name}
              </button>
            ))}
          </div>
        </div>

        {/* Live Matches */}
        {(activeLeague === 'all' || filtered.some(m => m.status === 'live')) && (
          <section className="matches-section">
            <div className="section-header">
              <h2 className="section-title">
                <span className="section-dot live-dot-title" />
                مباشر الآن
              </h2>
              <Link to="/live" className="see-all">عرض الكل ←</Link>
            </div>
            {liveMatches.filter(m => activeLeague === 'all' || m.league === activeLeague).length > 0 ? (
              <div className="matches-grid">
                {(activeLeague === 'all' ? liveMatches : filtered.filter(m => m.status === 'live')).map(m => (
                  <MatchCard key={m.id} match={m} />
                ))}
              </div>
            ) : (
              <div className="empty-state">لا توجد مباريات مباشرة حالياً</div>
            )}
          </section>
        )}

        {/* Upcoming Matches */}
        <section className="matches-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">📅</span>
              المباريات القادمة
            </h2>
            <Link to="/schedule" className="see-all">عرض الكل ←</Link>
          </div>
          <div className="matches-grid">
            {(activeLeague === 'all' ? upcomingMatches : filtered.filter(m => m.status === 'upcoming')).map(m => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>

        {/* Finished Matches */}
        <section className="matches-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">✅</span>
              نتائج المباريات
            </h2>
            <Link to="/results" className="see-all">عرض الكل ←</Link>
          </div>
          <div className="matches-grid">
            {(activeLeague === 'all' ? finishedMatches : filtered.filter(m => m.status === 'finished')).map(m => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
