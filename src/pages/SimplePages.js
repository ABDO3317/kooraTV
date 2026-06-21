import React, { useState } from 'react';
import MatchCard from '../components/MatchCard';
import { MOCK_MATCHES, LEAGUES } from '../utils/mockData';
import './SimplePages.css';

export function LivePage() {
  const liveMatches = MOCK_MATCHES.filter(m => m.status === 'live');
  return (
    <div className="simple-page">
      <div className="page-hero live-hero">
        <div className="container">
          <h1><span className="live-dot-page" /> المباريات المباشرة</h1>
          <p>{liveMatches.length} مباراة مباشرة الآن</p>
        </div>
      </div>
      <div className="container page-content">
        {liveMatches.length > 0 ? (
          <div className="matches-grid-full">
            {liveMatches.map(m => <MatchCard key={m.id} match={m} />)}
          </div>
        ) : (
          <div className="empty-big">
            <div className="empty-icon">📡</div>
            <h3>لا توجد مباريات مباشرة حالياً</h3>
            <p>تابع المباريات القادمة في جدول المباريات</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function SchedulePage() {
  const [filter, setFilter] = useState('all');
  const upcoming = MOCK_MATCHES.filter(m => m.status === 'upcoming');
  const filtered = filter === 'all' ? upcoming : upcoming.filter(m => m.league === filter);

  return (
    <div className="simple-page">
      <div className="page-hero schedule-hero">
        <div className="container">
          <h1>📅 جدول المباريات</h1>
          <p>المباريات القادمة في جميع البطولات</p>
        </div>
      </div>
      <div className="container page-content">
        <div className="filter-row">
          {LEAGUES.map(l => (
            <button key={l.id} className={`filter-btn ${filter === l.id ? 'active' : ''}`}
              onClick={() => setFilter(l.id)}>
              {l.icon} {l.name}
            </button>
          ))}
        </div>
        <div className="matches-grid-full">
          {filtered.map(m => <MatchCard key={m.id} match={m} />)}
        </div>
      </div>
    </div>
  );
}

export function ResultsPage() {
  const finished = MOCK_MATCHES.filter(m => m.status === 'finished');
  return (
    <div className="simple-page">
      <div className="page-hero results-hero">
        <div className="container">
          <h1>📊 النتائج</h1>
          <p>نتائج المباريات المنتهية</p>
        </div>
      </div>
      <div className="container page-content">
        <div className="matches-grid-full">
          {finished.map(m => <MatchCard key={m.id} match={m} />)}
        </div>
      </div>
    </div>
  );
}

export function LeaguesPage() {
  const leagues = LEAGUES.filter(l => l.id !== 'all');
  return (
    <div className="simple-page">
      <div className="page-hero leagues-hero">
        <div className="container">
          <h1>🏆 البطولات</h1>
          <p>جميع البطولات الكروية</p>
        </div>
      </div>
      <div className="container page-content">
        <div className="leagues-grid">
          {leagues.map(league => {
            const count = MOCK_MATCHES.filter(m => m.league === league.id).length;
            return (
              <div key={league.id} className="league-card">
                <span className="league-card-icon">{league.icon}</span>
                <h3>{league.name}</h3>
                <span className="league-match-count">{count} مباريات</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
