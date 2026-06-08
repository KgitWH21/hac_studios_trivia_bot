// bot.js — Trivia Bot logic

const START_HERE_URL = "https://keithhayden.net/start-here/";
const QUESTIONS_PER_GAME = 3;

const questionBank = [
  {
    question: "Keith Hayden describes himself as a 'Digital ___'. What's the missing word?",
    answer: "novelist",
    hint: "He writes books — but digitally.",
    fact: "Keith is a Digital Novelist and Technologist who creates character-driven stories across novels, essays, games, and multiple languages."
  },
  {
    question: "Keith's flagship novel is set in which Japanese island?",
    answer: "okinawa",
    hint: "It's in the Pacific — think southern Japan.",
    fact: "'Cereus & Limnic: Escape From Okinawa' is a military sci-fi horror novel set among the island's war-ravaged ruins."
  },
  {
    question: "How old was Keith when he started journaling — a habit he still keeps today?",
    answer: "19",
    hint: "Think late teens.",
    fact: "Keith used journaling to sharpen his writing craft, and it remains a core part of his creative practice."
  },
  {
    question: "What are the two main genres of Keith's flagship novel 'Cereus & Limnic'?",
    answer: "military sci-fi horror",
    hint: "Think armed conflict meets speculative terror.",
    fact: "'Cereus & Limnic' follows three brothers fighting war experiments, a cult, and an ancient monster."
  },
  {
    question: "What animal guides visitors through Keith's website navigation?",
    answer: "capybara",
    hint: "It's a large South American rodent — very chill.",
    fact: "Booker the Capybara is Keith's interactive site guide on keithhayden.net."
  },
  {
    question: "Keith's duology 'Prompted Hearts & Grief Algorithm' explores what emotional theme?",
    answer: "grief",
    hint: "It involves divorced partners and AI companionship.",
    fact: "The duology follows divorced partners processing grief through AI — exploring what it means to stay human in the 21st century."
  },
  {
    question: "What is the approximate word count of 'Cereus & Limnic: Escape From Okinawa'?",
    answer: "219000",
    hint: "It's well over 200,000 words.",
    fact: "At 219,000 words, 'Cereus & Limnic' is a massive novel currently in the editing phase."
  },
  {
    question: "What is the name of Keith's newsletter?",
    answer: "digital novelist newsletter",
    hint: "It combines his professional title and the word 'newsletter'.",
    fact: "The Digital Novelist Newsletter is where Keith shares writing updates, essays, and insights."
  },
  {
    question: "What coding bootcamp does Keith blog about on his site?",
    answer: "code platoon",
    hint: "It's military-focused and trains veterans in tech.",
    fact: "Keith documents his coding journey in 'Digital Novelist Notes — Code Platoon', his developer field notes blog."
  },
  {
    question: "Keith's non-fiction piece 'Story on the Salar' is set in what type of landscape?",
    answer: "salt flat",
    hint: "A 'salar' is a Spanish word for a specific geographic feature.",
    fact: "'Story on the Salar' is a ~20 minute non-fiction read available on keithhayden.net."
  },
  {
    question: "How many brothers are the main characters in 'Cereus & Limnic'?",
    answer: "three",
    hint: "More than two, fewer than four.",
    fact: "Three brothers are at the heart of 'Cereus & Limnic', fighting against war experiments, a cult, and an ancient monster."
  },
  {
    question: "Keith's writing explores the struggle to stay ___ in the 21st century. Fill in the blank.",
    answer: "human",
    hint: "It's the opposite of robotic or artificial.",
    fact: "Keith's core theme is 'the struggle to stay human' — a thread running through all his novels and essays."
  },
  {
    question: "Which non-fiction essay by Keith asks readers to prove they aren't producing AI content?",
    answer: "accused of making ai slop",
    hint: "The title is a question about proving your creative work is genuine.",
    fact: "'Accused of Making AI Slop? Do This to Prove You're Human' is an ~8 minute essay exploring lived experience as non-replicable creative input."
  },
  {
    question: "What platform powers keithhayden.net?",
    answer: "ghost",
    hint: "It's a popular open-source publishing platform.",
    fact: "Keith's site runs on Ghost with the Moshi theme — a clean, minimal stack that keeps the focus on writing."
  },
  {
    question: "Keith's essay 'The Soft Horror of Enhanced Historical Archive Footage' is approximately how long to read?",
    answer: "10 minutes",
    hint: "It's a double-digit read time.",
    fact: "This ~10 minute essay showcases Keith's 'quiet, technological' sensibility — a blend of tech critique and literary horror."
  },
  {
    question: "What is the subtitle of Keith's flagship novel — is it Type A, Type B, or Type C?",
    answer: "type b",
    hint: "It's the second letter of the alphabet.",
    fact: "'Cereus & Limnic: Escape From Okinawa — Type B' — the subtitle hints at a classified dossier structure, as the novel is presented as a case file."
  },
  {
    question: "Keith's work is described as character-driven narratives about technology, relationships, and what?",
    answer: "the struggle to stay human",
    hint: "Think about what technology threatens in his stories.",
    fact: "Keith's full mission statement: 'character-driven narratives about technology, relationships, and the struggle to stay human in the 21st century.'"
  },
  {
    question: "Keith has a YouTube channel. True or false?",
    answer: "true",
    hint: "Check his site's list of content formats.",
    fact: "Keith produces content across multiple formats — novels, essays, games, and yes, a YouTube channel."
  },
  {
    question: "The novel 'Gates of Okinawa' by Keith is currently available to read. True or false?",
    answer: "true",
    hint: "It's listed under 'Available Now' on his site.",
    fact: "'Gates of Okinawa' is a full novel available directly on keithhayden.net — head to the Start Here page to find it."
  },
  {
    question: "Keith's upcoming short story is titled what?",
    answer: "standing",
    hint: "It's a single present-participle word.",
    fact: "'Standing' is Keith's upcoming short story — keep an eye on keithhayden.net for its release."
  },
  {
    question: "What three content types does Keith produce beyond novels?",
    answer: "essays journals poetry",
    hint: "Think personal writing, reflective writing, and verse.",
    fact: "Beyond novels, Keith writes essays, journals, and poetry — plus language learning content and a developer blog."
  }
];

// ── State ──────────────────────────────────────────────
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let total = 0;
let gameActive = false;
let awaitingAnswer = false;

// ── DOM refs ───────────────────────────────────────────
const chatWindow   = document.getElementById("chatWindow");
const inputForm    = document.getElementById("inputForm");
const userInput    = document.getElementById("userInput");
const scoreDisplay = document.getElementById("scoreDisplay");
const scoreFill    = document.getElementById("scoreFill");
const learnPopup   = document.getElementById("learnPopup");
const learnClose   = document.getElementById("learnClose");

// ── Learn More popup ───────────────────────────────────
function showLearnMore() {
  learnPopup.classList.add("visible");
  setTimeout(function() {
    learnPopup.classList.remove("visible");
  }, 6000);
}

learnClose.addEventListener("click", function() {
  learnPopup.classList.remove("visible");
});

// ── Helpers ────────────────────────────────────────────
function addMessage(prefix, text, cssClass) {
  const msg = document.createElement("div");
  msg.className = "message " + (cssClass || "bot-message");

  const pre = document.createElement("span");
  pre.className = "message-prefix";
  pre.textContent = prefix;

  const body = document.createElement("span");
  body.className = "message-text";
  body.innerHTML = text;

  msg.appendChild(pre);
  msg.appendChild(body);
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function botSay(text, cssClass) {
  addMessage("BOT >", text, cssClass || "bot-message");
}

function userSay(text) {
  addMessage("YOU >", text, "user-message");
}

function updateScore() {
  scoreDisplay.textContent = score + " / " + total;
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  scoreFill.style.width = pct + "%";
}

function normalize(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9 ]/g, "");
}

function pickQuestions() {
  const shuffled = questionBank.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled.slice(0, QUESTIONS_PER_GAME);
}

// ── Game flow ──────────────────────────────────────────
function startGame() {
  score = 0;
  total = 0;
  currentIndex = 0;
  gameActive = true;
  activeQuestions = pickQuestions();
  updateScore();
  botSay(QUESTIONS_PER_GAME + " questions, drawn from a bank of " + questionBank.length + ". Let's go.");
  botSay("<code>hint</code> for a nudge &nbsp;·&nbsp; <code>skip</code> to pass &nbsp;·&nbsp; <code>quit</code> to stop");
  askQuestion();
}

function askQuestion() {
  if (currentIndex >= activeQuestions.length) {
    endGame();
    return;
  }
  awaitingAnswer = true;
  const q = activeQuestions[currentIndex];
  botSay("Q" + (currentIndex + 1) + " of " + QUESTIONS_PER_GAME + ": " + q.question, "bot-message question");
}

function checkAnswer(input) {
  const q = activeQuestions[currentIndex];
  const userAnswer = normalize(input);
  const correctAnswer = normalize(q.answer);
  const correct = userAnswer === correctAnswer || (correctAnswer.includes(userAnswer) && userAnswer.length > 3);

  total++;
  if (correct) {
    score++;
    botSay("Correct! " + q.fact, "bot-message correct");
  } else {
    botSay("Not quite. The answer was <strong>" + q.answer + "</strong>. " + q.fact, "bot-message incorrect");
  }

  updateScore();
  awaitingAnswer = false;
  showLearnMore();
  currentIndex++;

  setTimeout(function() {
    if (currentIndex < activeQuestions.length) {
      askQuestion();
    } else {
      endGame();
    }
  }, 700);
}

function endGame() {
  gameActive = false;
  awaitingAnswer = false;
  const pct = Math.round((score / total) * 100);

  botSay("— — — Done — — —");
  botSay("You scored <strong>" + score + " / " + total + "</strong> (" + pct + "%).");

  if (pct === 100) {
    botSay("Perfect. You know Keith's world well. Explore more → <a href='" + START_HERE_URL + "' target='_blank' rel='noopener'>Start Here</a>");
  } else if (pct >= 67) {
    botSay("Solid. There's more to uncover → <a href='" + START_HERE_URL + "' target='_blank' rel='noopener'>Start Here</a>");
  } else {
    botSay("Keith's world runs deep. Best place to start → <a href='" + START_HERE_URL + "' target='_blank' rel='noopener'>Start Here</a>");
  }

  botSay("Type <code>start</code> to play again.");
}

// ── Command handler ────────────────────────────────────
function handleInput(raw) {
  const input = raw.trim();
  if (!input) return;

  userSay(input);
  const cmd = input.toLowerCase();

  if (cmd === "start" || cmd === "play" || cmd === "begin") {
    startGame();
    return;
  }

  if (cmd === "help") {
    botSay("Commands: <code>start</code> · <code>hint</code> · <code>skip</code> · <code>quit</code>");
    return;
  }

  if (cmd === "quit" || cmd === "stop" || cmd === "exit") {
    if (gameActive) {
      gameActive = false;
      awaitingAnswer = false;
      botSay("Stopped. Score: " + score + " / " + total + ". Type <code>start</code> to play again.");
    } else {
      botSay("No game in progress. Type <code>start</code> to begin.");
    }
    return;
  }

  if (cmd === "hint") {
    if (awaitingAnswer) {
      botSay("Hint: " + activeQuestions[currentIndex].hint);
    } else {
      botSay("No question active. Type <code>start</code> to begin.");
    }
    return;
  }

  if (cmd === "skip") {
    if (awaitingAnswer) {
      total++;
      botSay("Skipped. The answer was <strong>" + activeQuestions[currentIndex].answer + "</strong>.", "bot-message incorrect");
      updateScore();
      awaitingAnswer = false;
      showLearnMore();
      currentIndex++;
      setTimeout(function() {
        if (currentIndex < activeQuestions.length) {
          askQuestion();
        } else {
          endGame();
        }
      }, 400);
    } else {
      botSay("No question active. Type <code>start</code> to begin.");
    }
    return;
  }

  if (awaitingAnswer) {
    checkAnswer(input);
    return;
  }

  botSay("Type <code>start</code> to begin or <code>help</code> for commands.");
}

// ── Event listener ─────────────────────────────────────
inputForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const raw = userInput.value;
  userInput.value = "";
  handleInput(raw);
});
