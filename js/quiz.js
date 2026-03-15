/* ===========================
   BSQ — Quiz Logic
   Celestial Leadership Assessment
   =========================== */

const quizQuestions = [
  { q: "When facing a major decision at work, you tend to:", opts: ["Trust your instinct and act boldly","Research extensively before committing","Seek advice from mentors and peers","Wait for the right moment to present itself"], scores: [3,2,1,0] },
  { q: "In team settings, you naturally gravitate toward:", opts: ["Leading the conversation and setting direction","Organizing the plan and ensuring follow-through","Building consensus among team members","Contributing creative ideas from the background"], scores: [3,2,1,0] },
  { q: "Your approach to long-term career planning is:", opts: ["Ambitious 10-year vision with clear milestones","Opportunistic — seize the right moments","Steady progression with careful risk management","Flexible — adapt as circumstances change"], scores: [2,3,2,0] },
  { q: "When a project faces unexpected obstacles:", opts: ["Energized — obstacles reveal opportunities","Analytical — break the problem down systematically","Concerned but composed — rally the team","Frustrated — you need time to process"], scores: [3,2,1,0] },
  { q: "How do you prefer to be recognized for your work?", opts: ["Public acknowledgment and visible leadership credit","Quiet respect from peers who understand the difficulty","Team-oriented praise that shares the spotlight","Personal satisfaction — external recognition is secondary"], scores: [3,1,0,0] },
  { q: "Your communication style in high-stakes meetings is:", opts: ["Commanding — you set the tone and agenda","Data-driven — you let numbers tell the story","Collaborative — you draw out everyone's perspective","Reserved — you speak only when you have something crucial"], scores: [3,2,1,0] },
  { q: "When presented with a risky but high-reward opportunity:", opts: ["You dive in — fortune favors the bold","You calculate the odds meticulously first","You consult your network before deciding","You tend to let it pass"], scores: [3,2,1,0] },
  { q: "What motivates you most in your career?", opts: ["Making a visible, large-scale impact","Building something enduring and well-structured","Helping others succeed and grow","Personal mastery and creative fulfillment"], scores: [3,2,1,0] }
];

let currentQ = 0, quizScore = 0, selectedIdx = -1;

function renderQuiz() {
  const el = document.getElementById('quizContent');
  if (!el) return;
  if (currentQ >= quizQuestions.length) { showResult(); return; }
  const q = quizQuestions[currentQ];
  const progress = (currentQ / quizQuestions.length) * 100;
  document.getElementById('quizProgress').style.width = progress + '%';
  let html = `<div class="fade-in">`;
  html += `<div class="quiz-q-num">Question ${currentQ+1} of ${quizQuestions.length}</div>`;
  html += `<div class="quiz-question">${q.q}</div>`;
  html += `<div class="quiz-options">`;
  q.opts.forEach((opt,i) => { html += `<div class="quiz-option" onclick="selectOpt(this,${i})">${opt}</div>`; });
  html += `</div>`;
  html += `<button class="btn-navy" id="nextBtn" disabled onclick="nextQ()">Next →</button>`;
  html += `</div>`;
  el.innerHTML = html;
}

function selectOpt(el, idx) {
  document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  selectedIdx = idx;
  document.getElementById('nextBtn').disabled = false;
}

function nextQ() {
  if (selectedIdx < 0) return;
  quizScore += quizQuestions[currentQ].scores[selectedIdx];
  selectedIdx = -1;
  currentQ++;
  renderQuiz();
}

function showResult() {
  document.getElementById('quizProgress').style.width = '100%';
  let sign, icon, desc;
  if (quizScore >= 18) { sign="Leo (Elite)"; icon="♌"; desc="Your profile places you in the top percentile of the Leo leadership archetype. You exhibit extraordinary confidence, vision, and natural authority — the exact cognitive signature shared by 14.2% of Fortune 500 CEOs in the Stanford study."; }
  else if (quizScore >= 14) { sign="Leo"; icon="♌"; desc="Your leadership profile aligns strongly with the Leo archetype: bold, visionary, and naturally commanding. Your combination of charisma, risk tolerance, and public presence positions you for transformational leadership roles."; }
  else if (quizScore >= 9) { sign="Capricorn"; icon="♑"; desc="Your leadership profile aligns with the Capricorn archetype: strategic, disciplined, and built for the long game. Your combination of analytical depth, patience, and systematic execution positions you for operational excellence."; }
  else if (quizScore >= 5) { sign="Aries/Scorpio"; icon="♈"; desc="Your profile shows emerging executive potential with determination and emotional intelligence. Your trait combination appears in 18.5% of Fortune 500 CEOs — suggesting strong senior leadership trajectory."; }
  else { sign="Creative Thinker"; icon="✨"; desc="Your profile suggests strengths in creative contribution, teamwork, and adaptive thinking — traits increasingly valued in modern organizations. Many innovative companies were built by people with exactly this combination."; }

  document.getElementById('quizContent').innerHTML = `
    <div class="quiz-result fade-in">
      <div class="sign-icon">${icon}</div>
      <h2>Your Leadership Profile: ${sign}</h2>
      <div class="score">Executive Potential Score: ${quizScore} / 24</div>
      <p>${desc}</p>
      <button class="btn-gold" onclick="currentQ=0;quizScore=0;selectedIdx=-1;renderQuiz();">Retake Assessment</button>
      <div style="margin-top:16px;"><a href="/pages/research.html" class="btn-navy">Read the Research →</a></div>
    </div>`;
}

// Init on load
document.addEventListener('DOMContentLoaded', renderQuiz);
