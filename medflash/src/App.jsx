import { useState, useEffect } from "react";

const INITIAL_CARDS = [
  { id: 1, subject: "Cardiology", question: "What are the classic signs of aortic stenosis?", answer: "Angina, Syncope, Dyspnea (ASD triad). Harsh systolic ejection murmur at right 2nd intercostal space radiating to carotids. Slow-rising pulse (pulsus parvus et tardus).", author: "Marie_MD3", votes: 42, tags: ["murmur", "valvular"], difficulty: "hard", reviews: 0, nextReview: null },
  { id: 2, subject: "Pharmacology", question: "Mechanism of action of beta-blockers?", answer: "Competitively block β-adrenergic receptors → reduce heart rate, contractility, and conduction velocity. Decrease cAMP via Gi protein coupling. β1-selective agents (metoprolol, atenolol) preferred in asthma/COPD.", author: "PharmQueen", votes: 38, tags: ["beta-blockers", "autonomic"], difficulty: "medium", reviews: 0, nextReview: null },
  { id: 3, subject: "Anatomy", question: "Which nerve is injured in a 'Saturday night palsy'?", answer: "Radial nerve (C5-C8, T1) compressed in the spiral groove of the humerus. Presents with wrist drop, loss of finger extension, and loss of brachioradialis reflex. Sensation over dorsal hand affected.", author: "NeuroNerd", votes: 55, tags: ["nerve", "upper-limb"], difficulty: "easy", reviews: 0, nextReview: null },
  { id: 4, subject: "Pathology", question: "Describe Reed-Sternberg cells", answer: "Large binucleated or multinucleated cells with prominent 'owl-eye' nucleoli. CD15+ and CD30+. Derived from B-cells. Classic finding in Hodgkin's lymphoma. Lacunar variants seen in nodular sclerosis subtype.", author: "PathoPro", votes: 31, tags: ["lymphoma", "histology"], difficulty: "medium", reviews: 0, nextReview: null },
  { id: 5, subject: "Biochemistry", question: "Explain the Cori cycle", answer: "Anaerobic glycolysis in muscle → lactate → transported to liver → gluconeogenesis → glucose released back to blood → taken up by muscle. Net: transfers energy burden from muscle to liver. Active during intense exercise.", author: "BioChem_Boss", votes: 27, tags: ["metabolism", "glucose"], difficulty: "hard", reviews: 0, nextReview: null },
  { id: 6, subject: "Microbiology", question: "Key virulence factors of Staph. aureus?", answer: "Protein A (binds IgG Fc, evades opsonization), coagulase (fibrin clot formation), toxins (TSST-1, exfoliatin, PVL), biofilm formation, beta-lactamase. MRSA: altered PBP2a via mecA gene.", author: "MicroMaster", votes: 49, tags: ["bacteria", "virulence"], difficulty: "medium", reviews: 0, nextReview: null },
];

const SUBJECTS = ["All", "Cardiology", "Pharmacology", "Anatomy", "Pathology", "Biochemistry", "Microbiology", "Physiology", "Surgery", "Neurology"];
const DIFFICULTIES = { easy: "#22c55e", medium: "#f59e0b", hard: "#ef4444" };

export default function MedFlash() {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [view, setView] = useState("browse"); // browse | study | create | leaderboard
  const [activeSubject, setActiveSubject] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [studyCards, setStudyCards] = useState([]);
  const [studyIndex, setStudyIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [newCard, setNewCard] = useState({ subject: "Cardiology", question: "", answer: "", difficulty: "medium", tags: "" });
  const [userVotes, setUserVotes] = useState({});
  const [studyComplete, setStudyComplete] = useState(false);
  const [sortBy, setSortBy] = useState("votes");
  const [notification, setNotification] = useState(null);

  const showNotif = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 2500);
  };

  const filteredCards = cards
    .filter(c => activeSubject === "All" || c.subject === activeSubject)
    .filter(c => !searchQuery || c.question.toLowerCase().includes(searchQuery.toLowerCase()) || c.tags.some(t => t.includes(searchQuery.toLowerCase())))
    .sort((a, b) => sortBy === "votes" ? b.votes - a.votes : b.id - a.id);

  const startStudy = (cardsToStudy) => {
    const shuffled = [...cardsToStudy].sort(() => Math.random() - 0.5);
    setStudyCards(shuffled);
    setStudyIndex(0);
    setFlipped(false);
    setStudyComplete(false);
    setView("study");
  };

  const handleVote = (id) => {
    if (userVotes[id]) return;
    setCards(prev => prev.map(c => c.id === id ? { ...c, votes: c.votes + 1 } : c));
    setUserVotes(prev => ({ ...prev, [id]: true }));
    showNotif("Vote recorded! 🔥");
  };

  const handleCreate = () => {
    if (!newCard.question.trim() || !newCard.answer.trim()) return showNotif("Fill in question and answer!", "error");
    const card = {
      id: Date.now(),
      ...newCard,
      tags: newCard.tags.split(",").map(t => t.trim()).filter(Boolean),
      author: "You",
      votes: 0,
      reviews: 0,
      nextReview: null,
    };
    setCards(prev => [card, ...prev]);
    setNewCard({ subject: "Cardiology", question: "", answer: "", difficulty: "medium", tags: "" });
    setShowCreate(false);
    showNotif("Card added to the community! 🎉");
  };

  const nextStudyCard = (rating) => {
    setCards(prev => prev.map(c => c.id === studyCards[studyIndex].id ? { ...c, reviews: c.reviews + 1 } : c));
    setFlipped(false);
    setTimeout(() => {
      if (studyIndex + 1 >= studyCards.length) {
        setStudyComplete(true);
      } else {
        setStudyIndex(i => i + 1);
      }
    }, 200);
  };

  const totalReviews = cards.reduce((a, c) => a + c.reviews, 0);
  const topContributors = [...new Set(cards.map(c => c.author))].slice(0, 5);

  return (
    <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", background: "#fafaf8", minHeight: "100vh", color: "#1a1a1a" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #c8b89a; border-radius: 2px; }
        .card-hover { transition: transform 0.18s ease, box-shadow 0.18s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.1); }
        .flip-container { perspective: 1000px; height: 320px; }
        .flip-inner { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 0.55s cubic-bezier(0.4,0,0.2,1); }
        .flip-inner.flipped { transform: rotateY(180deg); }
        .flip-front, .flip-back { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 16px; display: flex; align-items: center; justify-content: center; padding: 32px; }
        .flip-back { transform: rotateY(180deg); }
        .btn { border: none; cursor: pointer; font-family: inherit; transition: all 0.15s; }
        .btn:active { transform: scale(0.97); }
        .tag { display: inline-block; background: #f0ebe0; color: #7a6a50; font-size: 11px; font-family: 'JetBrains Mono', monospace; padding: 2px 8px; border-radius: 4px; margin: 2px; }
        .notif { position: fixed; top: 20px; right: 20px; z-index: 9999; padding: 12px 20px; border-radius: 8px; font-size: 14px; font-weight: 600; animation: slideIn 0.3s ease; }
        @keyframes slideIn { from { transform: translateX(80px); opacity:0; } to { transform: translateX(0); opacity:1; } }
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
        input, textarea, select { font-family: inherit; outline: none; }
        input:focus, textarea:focus, select:focus { border-color: #c8a96e !important; }
        .progress-bar { height: 4px; background: #ece8df; border-radius: 2px; overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #c8a96e, #e8c87e); border-radius: 2px; transition: width 0.4s ease; }
      `}</style>

      {notification && (
        <div className="notif" style={{ background: notification.type === "error" ? "#fef2f2" : "#f0fdf4", color: notification.type === "error" ? "#dc2626" : "#16a34a", border: `1px solid ${notification.type === "error" ? "#fca5a5" : "#86efac"}` }}>
          {notification.msg}
        </div>
      )}

      {/* Header */}
      <header style={{ background: "#1a1a1a", color: "#fafaf8", padding: "0 24px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>Med</span>
            <span style={{ fontSize: 22, fontWeight: 300, color: "#c8a96e" }}>Flash</span>
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#666", marginLeft: 4 }}>β community</span>
          </div>
          <nav style={{ display: "flex", gap: 4 }}>
            {[["browse", "📚 Browse"], ["study", "🧠 Study"], ["leaderboard", "🏆 Top"]].map(([v, label]) => (
              <button key={v} className="btn" onClick={() => { setView(v); if (v === "study") startStudy(filteredCards); }} style={{ padding: "6px 14px", borderRadius: 6, background: view === v ? "#c8a96e" : "transparent", color: view === v ? "#1a1a1a" : "#ccc", fontSize: 13, fontWeight: 600 }}>
                {label}
              </button>
            ))}
          </nav>
          <button className="btn" onClick={() => setShowCreate(true)} style={{ padding: "7px 16px", background: "#c8a96e", color: "#1a1a1a", borderRadius: 8, fontWeight: 700, fontSize: 13 }}>
            + Add Card
          </button>
        </div>
      </header>

      {/* Stats Bar */}
      <div style={{ background: "#1a1a1a", borderTop: "1px solid #2a2a2a", padding: "8px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 32 }}>
          {[["Cards", cards.length], ["Reviews", totalReviews], ["Contributors", new Set(cards.map(c=>c.author)).size], ["Subjects", SUBJECTS.length - 1]].map(([label, val]) => (
            <div key={label} style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ color: "#c8a96e", fontWeight: 700, fontSize: 18 }}>{val}</span>
              <span style={{ color: "#666", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>

        {/* BROWSE VIEW */}
        {view === "browse" && (
          <>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24, alignItems: "center" }}>
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search questions, tags..." style={{ flex: 1, minWidth: 200, padding: "10px 16px", border: "1.5px solid #e0d8cc", borderRadius: 8, background: "#fff", fontSize: 15 }} />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: "10px 12px", border: "1.5px solid #e0d8cc", borderRadius: 8, background: "#fff", fontSize: 14, color: "#555" }}>
                <option value="votes">Sort: Most Voted</option>
                <option value="recent">Sort: Most Recent</option>
              </select>
              <button className="btn" onClick={() => startStudy(filteredCards)} style={{ padding: "10px 20px", background: "#1a1a1a", color: "#fafaf8", borderRadius: 8, fontWeight: 700, fontSize: 14 }}>
                Study {filteredCards.length} cards →
              </button>
            </div>

            {/* Subject filters */}
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 24 }}>
              {SUBJECTS.map(s => (
                <button key={s} className="btn" onClick={() => setActiveSubject(s)} style={{ padding: "6px 14px", border: "1.5px solid", borderColor: activeSubject === s ? "#1a1a1a" : "#ddd", borderRadius: 20, background: activeSubject === s ? "#1a1a1a" : "#fff", color: activeSubject === s ? "#fafaf8" : "#555", whiteSpace: "nowrap", fontSize: 13, fontWeight: 600 }}>
                  {s}
                </button>
              ))}
            </div>

            {filteredCards.length === 0 ? (
              <div style={{ textAlign: "center", padding: 80, color: "#999" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                <p style={{ fontSize: 18 }}>No cards found. Be the first to add one!</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
                {filteredCards.map(card => (
                  <div key={card.id} className="card-hover" style={{ background: "#fff", border: "1.5px solid #e8e0d4", borderRadius: 14, padding: 20, display: "flex", flexDirection: "column", gap: 12 }} onClick={() => startStudy([card])}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#c8a96e", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{card.subject}</span>
                      <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: DIFFICULTIES[card.difficulty], fontWeight: 600, background: `${DIFFICULTIES[card.difficulty]}18`, padding: "2px 8px", borderRadius: 4 }}>{card.difficulty}</span>
                    </div>
                    <p style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.4, color: "#1a1a1a", flex: 1 }}>{card.question}</p>
                    <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {card.answer}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      {card.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                      <span style={{ fontSize: 12, color: "#aaa" }}>by <strong style={{ color: "#888" }}>{card.author}</strong> · {card.reviews} reviews</span>
                      <button className="btn" onClick={e => { e.stopPropagation(); handleVote(card.id); }} style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", border: "1.5px solid", borderColor: userVotes[card.id] ? "#c8a96e" : "#e0d8cc", borderRadius: 6, background: userVotes[card.id] ? "#fdf6e8" : "#fafaf8", color: userVotes[card.id] ? "#c8a96e" : "#888", fontWeight: 700, fontSize: 13 }}>
                        ▲ {card.votes}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* STUDY VIEW */}
        {view === "study" && (
          <div style={{ maxWidth: 620, margin: "0 auto" }}>
            {studyComplete ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
                <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Session Complete!</h2>
                <p style={{ color: "#888", fontSize: 18, marginBottom: 32 }}>You reviewed {studyCards.length} cards</p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="btn" onClick={() => startStudy(studyCards)} style={{ padding: "12px 28px", background: "#1a1a1a", color: "#fafaf8", borderRadius: 10, fontWeight: 700, fontSize: 16 }}>Study Again</button>
                  <button className="btn" onClick={() => setView("browse")} style={{ padding: "12px 28px", border: "1.5px solid #ddd", borderRadius: 10, fontWeight: 700, fontSize: 16 }}>Back to Browse</button>
                </div>
              </div>
            ) : studyCards.length === 0 ? (
              <div style={{ textAlign: "center", padding: 60 }}>
                <p style={{ color: "#999", fontSize: 18 }}>No cards to study. Browse the library first!</p>
                <button className="btn" onClick={() => setView("browse")} style={{ marginTop: 20, padding: "10px 24px", background: "#1a1a1a", color: "#fafaf8", borderRadius: 8, fontWeight: 700, fontSize: 14 }}>Go to Library</button>
              </div>
            ) : (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#999" }}>Card {studyIndex + 1} of {studyCards.length}</span>
                    <h2 style={{ fontSize: 16, fontWeight: 700, color: "#c8a96e" }}>{studyCards[studyIndex]?.subject}</h2>
                  </div>
                  <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: DIFFICULTIES[studyCards[studyIndex]?.difficulty] || "#888", fontWeight: 600, background: `${DIFFICULTIES[studyCards[studyIndex]?.difficulty] || "#888"}18`, padding: "4px 10px", borderRadius: 6 }}>
                    {studyCards[studyIndex]?.difficulty}
                  </span>
                </div>
                <div className="progress-bar" style={{ marginBottom: 24 }}>
                  <div className="progress-fill" style={{ width: `${((studyIndex) / studyCards.length) * 100}%` }} />
                </div>

                <div className="flip-container" onClick={() => setFlipped(f => !f)}>
                  <div className={`flip-inner ${flipped ? "flipped" : ""}`}>
                    <div className="flip-front" style={{ background: "#1a1a1a", border: "none" }}>
                      <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#c8a96e", marginBottom: 16, textTransform: "uppercase", letterSpacing: 2 }}>Question</p>
                        <p style={{ fontSize: 20, color: "#fafaf8", fontWeight: 600, lineHeight: 1.5 }}>{studyCards[studyIndex]?.question}</p>
                        <p style={{ marginTop: 24, fontSize: 13, color: "#666" }}>tap to reveal answer</p>
                      </div>
                    </div>
                    <div className="flip-back" style={{ background: "#fff8ec", border: "1.5px solid #e8d8b4" }}>
                      <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#c8a96e", marginBottom: 16, textTransform: "uppercase", letterSpacing: 2 }}>Answer</p>
                        <p style={{ fontSize: 16, color: "#1a1a1a", lineHeight: 1.6 }}>{studyCards[studyIndex]?.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {flipped && (
                  <div style={{ marginTop: 24 }}>
                    <p style={{ textAlign: "center", color: "#999", fontSize: 14, marginBottom: 12 }}>How well did you know this?</p>
                    <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                      {[["😓", "Again", "#ef4444"], ["🤔", "Hard", "#f59e0b"], ["👍", "Good", "#3b82f6"], ["⚡", "Easy", "#22c55e"]].map(([icon, label, color]) => (
                        <button key={label} className="btn" onClick={() => nextStudyCard(label.toLowerCase())} style={{ flex: 1, maxWidth: 110, padding: "14px 8px", border: `1.5px solid ${color}20`, borderRadius: 10, background: `${color}10`, color: color, fontWeight: 700, fontSize: 14, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                          <span style={{ fontSize: 20 }}>{icon}</span>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
                  {studyCards[studyIndex]?.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </>
            )}
          </div>
        )}

        {/* LEADERBOARD VIEW */}
        {view === "leaderboard" && (
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>Community Leaderboard</h2>
            <p style={{ color: "#888", marginBottom: 32 }}>Top cards and contributors this week</p>

            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, paddingBottom: 8, borderBottom: "1.5px solid #e8e0d4" }}>🔥 Most Voted Cards</h3>
            {[...cards].sort((a,b) => b.votes - a.votes).slice(0,5).map((card, i) => (
              <div key={card.id} className="card-hover" onClick={() => startStudy([card])} style={{ display: "flex", gap: 16, alignItems: "center", padding: "14px 18px", background: "#fff", border: "1.5px solid #e8e0d4", borderRadius: 10, marginBottom: 10 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 20, color: i === 0 ? "#c8a96e" : i === 1 ? "#aaa" : i === 2 ? "#cd7f32" : "#ddd", width: 28, textAlign: "center" }}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i+1}`}
                </span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: 15 }}>{card.question}</p>
                  <p style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>{card.subject} · by {card.author}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontWeight: 700, color: "#c8a96e", fontSize: 18 }}>{card.votes}</span>
                  <p style={{ fontSize: 11, color: "#aaa", fontFamily: "'JetBrains Mono', monospace" }}>votes</p>
                </div>
              </div>
            ))}

            <h3 style={{ fontSize: 18, fontWeight: 700, marginTop: 40, marginBottom: 16, paddingBottom: 8, borderBottom: "1.5px solid #e8e0d4" }}>👥 Top Contributors</h3>
            {[...new Set(cards.map(c => c.author))].map((author, i) => {
              const authorCards = cards.filter(c => c.author === author);
              const totalVotes = authorCards.reduce((a,c) => a + c.votes, 0);
              return (
                <div key={author} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 18px", background: "#fff", border: "1.5px solid #e8e0d4", borderRadius: 10, marginBottom: 8 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: `hsl(${author.length * 30}, 60%, 70%)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 16 }}>
                    {author[0].toUpperCase()}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700 }}>{author}</p>
                    <p style={{ fontSize: 12, color: "#aaa" }}>{authorCards.length} cards · {totalVotes} total votes</p>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <div style={{ textAlign: "center" }}>
                      <p style={{ fontWeight: 700, color: "#1a1a1a", fontSize: 16 }}>{authorCards.length}</p>
                      <p style={{ fontSize: 10, color: "#aaa", fontFamily: "'JetBrains Mono', monospace" }}>CARDS</p>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <p style={{ fontWeight: 700, color: "#c8a96e", fontSize: 16 }}>{totalVotes}</p>
                      <p style={{ fontSize: 10, color: "#aaa", fontFamily: "'JetBrains Mono', monospace" }}>VOTES</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* CREATE MODAL */}
      {showCreate && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowCreate(false)}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 32, width: "100%", maxWidth: 540, maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>Add a Flashcard</h2>
              <button className="btn" onClick={() => setShowCreate(false)} style={{ fontSize: 22, color: "#aaa", background: "none", padding: 4 }}>✕</button>
            </div>
            {[["Subject", "subject", "select"], ["Question", "question", "textarea"], ["Answer", "answer", "textarea"], ["Difficulty", "difficulty", "difficulty-select"], ["Tags (comma separated)", "tags", "input"]].map(([label, field, type]) => (
              <div key={field} style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontWeight: 600, fontSize: 14, marginBottom: 6, color: "#555" }}>{label}</label>
                {type === "select" ? (
                  <select value={newCard[field]} onChange={e => setNewCard(p => ({...p, [field]: e.target.value}))} style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #e0d8cc", borderRadius: 8, fontSize: 15, color: "#1a1a1a" }}>
                    {SUBJECTS.filter(s => s !== "All").map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                ) : type === "difficulty-select" ? (
                  <select value={newCard[field]} onChange={e => setNewCard(p => ({...p, [field]: e.target.value}))} style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #e0d8cc", borderRadius: 8, fontSize: 15, color: "#1a1a1a" }}>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                ) : type === "textarea" ? (
                  <textarea value={newCard[field]} onChange={e => setNewCard(p => ({...p, [field]: e.target.value}))} rows={field === "answer" ? 4 : 3} placeholder={field === "question" ? "e.g. What are the 4 types of hypersensitivity reactions?" : "Write a clear, concise answer..."} style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #e0d8cc", borderRadius: 8, fontSize: 15, resize: "vertical", color: "#1a1a1a" }} />
                ) : (
                  <input value={newCard[field]} onChange={e => setNewCard(p => ({...p, [field]: e.target.value}))} placeholder="e.g. hypersensitivity, immunology, allergy" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #e0d8cc", borderRadius: 8, fontSize: 15, color: "#1a1a1a" }} />
                )}
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button className="btn" onClick={() => setShowCreate(false)} style={{ flex: 1, padding: "12px", border: "1.5px solid #ddd", borderRadius: 10, fontWeight: 700, fontSize: 15 }}>Cancel</button>
              <button className="btn" onClick={handleCreate} style={{ flex: 2, padding: "12px", background: "#1a1a1a", color: "#fafaf8", borderRadius: 10, fontWeight: 700, fontSize: 15 }}>Share with Community →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
