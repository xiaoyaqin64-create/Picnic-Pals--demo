const PEOPLE = {
  mia: { name: "Mia", face: "👧🏽", shirt: "#ffd65a" },
  leo: { name: "Leo", face: "👦🏻", shirt: "#64c6ee" },
  nora: { name: "Nora", face: "👩🏾", shirt: "#f28cb4" }
};

const ITEMS = {
  water: { label: "water", emoji: "💧", spoken: "a bottle of water" },
  sandwich: { label: "sandwich", emoji: "🥪", spoken: "a sandwich" },
  apple: { label: "apple", emoji: "🍎", spoken: "an apple" },
  juice: { label: "juice", emoji: "🧃", spoken: "some juice" },
  cookies: { label: "cookies", emoji: "🍪", spoken: "some cookies" },
  banana: { label: "banana", emoji: "🍌", spoken: "a banana" },
  cheese: { label: "cheese", emoji: "🧀", spoken: "some cheese" },
  grapes: { label: "grapes", emoji: "🍇", spoken: "some grapes" },
  cupcake: { label: "cupcake", emoji: "🧁", spoken: "a cupcake" },
  milk: { label: "milk", emoji: "🥛", spoken: "some milk" },
  pizza: { label: "pizza", emoji: "🍕", spoken: "a slice of pizza" },
  carrot: { label: "carrot", emoji: "🥕", spoken: "a carrot" }
};

const TUTORIAL = {
  person: "mia", partner: "leo",
  dialogue: [
    { person: "leo", text: "Hi, Mia! Are you ready for the picnic?" },
    { person: "mia", text: "Yes! I'd like a bottle of water, please." }
  ],
  answer: "water",
  options: ["water", "apple", "sandwich", "cookies"],
  grammar: { sentence: "Mia ____ a bottle of water.", answer: "would like", options: ["would like", "doesn't like", "has", "doesn't have"] }
};

const QUESTION_BANK = [
  { person:"leo", partner:"mia", dialogue:[{person:"mia",text:"Leo, would you like some pizza?"},{person:"leo",text:"No, I don't like pizza. Can I have a sandwich, please?"}], answer:"sandwich", options:["sandwich","apple","pizza","milk"], grammar:{sentence:"Leo ____ pizza.",answer:"doesn't like",options:["doesn't like","likes","would like","has"]} },
  { person:"nora", partner:"leo", dialogue:[{person:"leo",text:"Nora, do you want a banana?"},{person:"nora",text:"No, thanks. I like apples. May I have an apple?"}], answer:"apple", options:["banana","apple","cookies","juice"], grammar:{sentence:"Nora ____ apples.",answer:"likes",options:["likes","doesn't like","doesn't have","wants"]} },
  { person:"mia", partner:"nora", dialogue:[{person:"nora",text:"Mia, are you thirsty?"},{person:"mia",text:"Yes, I am. I'd like some juice, please."}], answer:"juice", options:["water","milk","juice","grapes"], grammar:{sentence:"Mia ____ some juice.",answer:"would like",options:["would like","doesn't like","eats","has"]} },
  { person:"leo", partner:"nora", dialogue:[{person:"nora",text:"What snack do you like, Leo?"},{person:"leo",text:"I love cookies! Could I have some, please?"}], answer:"cookies", options:["cheese","cookies","sandwich","carrot"], grammar:{sentence:"Leo ____ cookies.",answer:"likes",options:["likes","doesn't like","doesn't want","drinks"]} },
  { person:"nora", partner:"mia", dialogue:[{person:"mia",text:"Would you like an apple, Nora?"},{person:"nora",text:"I don't want an apple. Can you bring me a banana?"}], answer:"banana", options:["apple","banana","cupcake","pizza"], grammar:{sentence:"Nora ____ an apple.",answer:"doesn't want",options:["doesn't want","wants","likes","has"]} },
  { person:"mia", partner:"leo", dialogue:[{person:"leo",text:"What should we put in the basket?"},{person:"mia",text:"I like cheese. Please put some cheese in it."}], answer:"cheese", options:["milk","sandwich","cheese","cookies"], grammar:{sentence:"Mia ____ cheese.",answer:"likes",options:["likes","doesn't like","drinks","doesn't have"]} },
  { person:"leo", partner:"mia", dialogue:[{person:"mia",text:"Leo, do you want a carrot?"},{person:"leo",text:"No, I don't like carrots. I'd like some grapes."}], answer:"grapes", options:["grapes","juice","apple","carrot"], grammar:{sentence:"Leo ____ carrots.",answer:"doesn't like",options:["doesn't like","likes","would like","has"]} },
  { person:"nora", partner:"leo", dialogue:[{person:"leo",text:"We have a special picnic dessert!"},{person:"nora",text:"Wonderful! I would like a cupcake, please."}], answer:"cupcake", options:["cookies","cupcake","banana","cheese"], grammar:{sentence:"Nora ____ a cupcake.",answer:"would like",options:["would like","doesn't like","doesn't want","drinks"]} },
  { person:"mia", partner:"nora", dialogue:[{person:"nora",text:"Would you like some juice, Mia?"},{person:"mia",text:"No, I don't want juice. May I have some milk?"}], answer:"milk", options:["juice","milk","water","sandwich"], grammar:{sentence:"Mia ____ juice.",answer:"doesn't want",options:["doesn't want","wants","likes","has"]} },
  { person:"leo", partner:"nora", dialogue:[{person:"nora",text:"Is the picnic basket ready, Leo?"},{person:"leo",text:"Almost! Please bring me a slice of pizza."}], answer:"pizza", options:["pizza","cheese","carrot","cupcake"], grammar:{sentence:"Leo ____ a slice of pizza.",answer:"wants",options:["wants","doesn't want","doesn't like","drinks"]} }
];

const QUESTIONS = QUESTION_BANK.slice(0, 5);
const QUESTION_SECONDS = 20;
const MAX_SCORE = QUESTIONS.length * 150;

const $ = (selector) => document.querySelector(selector);
const els = {
  app: $("#app"), startScreen: $("#startScreen"), gameScreen: $("#gameScreen"), resultScreen: $("#resultScreen"),
  startButton: $("#startButton"), soundToggle: $("#soundToggle"), pauseButton: $("#pauseButton"), resumeButton: $("#resumeButton"), pauseHomeButton: $("#pauseHomeButton"),
  timeValue: $("#timeValue"), timerBox: $("#timerBox"), scoreValue: $("#scoreValue"), comboValue: $("#comboValue"), comboBox: $("#comboBox"), progressFill: $("#progressFill"),
  characters: $("#characters"), tutorialBadge: $("#tutorialBadge"), roundLabel: $("#roundLabel"), firstTryBadge: $("#firstTryBadge"), speakerAvatar: $("#speakerAvatar"), speakerName: $("#speakerName"), subtitle: $("#subtitle"), soundWave: $("#soundWave"),
  replayButton: $("#replayButton"), subtitleButton: $("#subtitleButton"), choiceTitle: $("#choiceTitle"), options: $("#options"), grammarPanel: $("#grammarPanel"), grammarSentence: $("#grammarSentence"), grammarOptions: $("#grammarOptions"), interactionTip: $("#interactionTip"), feedbackToast: $("#feedbackToast"), pauseOverlay: $("#pauseOverlay"), countdownOverlay: $("#countdownOverlay"), countdownValue: $("#countdownValue"),
  resultCard: $("#resultCard"), resultEyebrow: $("#resultEyebrow"), resultMascot: $("#resultMascot"), resultTitle: $("#resultTitle"), stars: $("#stars"), finalScore: $("#finalScore"), scoreReference: $("#scoreReference"), accuracyStat: $("#accuracyStat"), speedStat: $("#speedStat"), comboStat: $("#comboStat"), celebrationLayer: $("#celebrationLayer"),
  replayGameButton: $("#replayGameButton"), reviewButton: $("#reviewButton"), homeButton: $("#homeButton"), resultActions: $("#resultActions"), reviewPanel: $("#reviewPanel"), reviewList: $("#reviewList"), closeReviewButton: $("#closeReviewButton"), backToResultButton: $("#backToResultButton")
};

let state;
let audioContext;
let ticker;
let transitionTimer = null;
let transitionStartedAt = 0;
let transitionRemaining = 0;
let transitionCallback = null;
let narrationToken = 0;
let drag = null;
let activeUtterance = null;

function freshState() {
  return {
    phase: "home", tutorial: true, questionIndex: -1, question: TUTORIAL,
    score: 0, combo: 0, maxCombo: 0, timeLeft: QUESTION_SECONDS,
    stage: "item", firstTry: true, grammarFirstTry: true, selectedItem: null, accepting: false, paused: false,
    subtitles: false, sound: state?.sound ?? true, questionActiveMs: 0, grammarActiveMs: 0, itemScore: 0, itemFirstTry: true,
    lastTick: performance.now(), results: [], mistakes: [], warnedSecond: null,
    pendingAfterSpeech: false, pendingSpeechAction: null, questionCompleted: false
  };
}

function renderCharacters() {
  els.characters.innerHTML = Object.entries(PEOPLE).map(([id, person]) => `
    <div class="character-card" data-person="${id}" style="--shirt:${person.shirt}" role="button" tabindex="0" aria-label="把物品交给 ${person.name}">
      <span class="character-name">${person.name}</span>
      <span class="character-face">${person.face}</span>
      <div class="character-body"><span class="character-hand"></span></div>
    </div>`).join("");

  els.characters.querySelectorAll(".character-card").forEach(card => {
    card.addEventListener("click", () => {
      if (card.dataset.person === state.question.person && state.selectedItem) submitAnswer(state.selectedItem, card);
    });
    card.addEventListener("keydown", event => {
      if ((event.key === "Enter" || event.key === " ") && card.dataset.person === state.question.person && state.selectedItem) {
        event.preventDefault(); submitAnswer(state.selectedItem, card);
      }
    });
    card.addEventListener("dragover", event => {
      if (state.accepting && card.dataset.person === state.question.person) {
        event.preventDefault();
        card.classList.add("drop-ready");
      }
    });
    card.addEventListener("dragleave", () => card.classList.remove("drop-ready"));
    card.addEventListener("drop", event => {
      event.preventDefault();
      card.classList.remove("drop-ready");
      const itemId = event.dataTransfer?.getData("text/plain");
      if (itemId && card.dataset.person === state.question.person) submitAnswer(itemId, card);
    });
  });
}

function setScreen(screen) {
  [els.startScreen, els.gameScreen, els.resultScreen].forEach(el => el.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function initAudio() {
  if (!audioContext) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (Context) audioContext = new Context();
  }
  if (audioContext?.state === "suspended") audioContext.resume();
}

function tone(frequency, duration = .12, type = "sine", delay = 0, volume = .07) {
  if (!state.sound || !audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const start = audioContext.currentTime + delay;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + .015);
  gain.gain.exponentialRampToValueAtTime(.001, start + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(start); oscillator.stop(start + duration + .02);
}

function soundEffect(kind) {
  if (kind === "correct") { tone(523,.13,"triangle"); tone(659,.13,"triangle",.12); tone(784,.22,"triangle",.24); }
  if (kind === "wrong") { tone(210,.18,"sawtooth",0,.045); tone(165,.23,"sawtooth",.16,.035); }
  if (kind === "tick") tone(880,.07,"square",0,.025);
  if (kind === "go") { tone(392,.1,"triangle"); tone(523,.1,"triangle",.1); tone(784,.25,"triangle",.2); }
}

function updateSoundButton() {
  els.soundToggle.innerHTML = `<span aria-hidden="true">${state.sound ? "🔊" : "🔇"}</span> 声音${state.sound ? "开启" : "关闭"}`;
  els.soundToggle.setAttribute("aria-pressed", String(state.sound));
}

function updateSubtitleButton() {
  els.subtitleButton.classList.toggle("active", state.subtitles);
  els.subtitleButton.setAttribute("aria-pressed", String(state.subtitles));
  els.subtitleButton.textContent = `CC 字幕${state.subtitles ? "开" : "关"}`;
  els.subtitle.classList.toggle("subtitle-off", !state.subtitles);
}

function startGame() {
  initAudio();
  window.speechSynthesis?.resume();
  window.speechSynthesis?.getVoices();
  state = freshState();
  state.phase = "starting";
  updateSubtitleButton();
  window.scrollTo(0, 0);
  setScreen(els.gameScreen);
  renderCharacters();
  updateHud();
  clearCelebration();
  clearInterval(ticker);
  ticker = setInterval(gameTick, 100);
  window.setTimeout(() => presentQuestion(TUTORIAL, true), 180);
}

function presentQuestion(question, tutorial = false) {
  state.question = question;
  state.tutorial = tutorial;
  els.tutorialBadge.classList.toggle("hidden", !tutorial);
  state.timeLeft = QUESTION_SECONDS;
  state.questionCompleted = false;
  state.warnedSecond = null;
  state.stage = "item";
  state.firstTry = true;
  state.grammarFirstTry = true;
  state.selectedItem = null;
  state.questionActiveMs = 0;
  state.grammarActiveMs = 0;
  state.itemScore = 0;
  state.itemFirstTry = true;
  state.accepting = false;
  state.pendingAfterSpeech = false;
  state.pendingSpeechAction = null;
  els.firstTryBadge.textContent = tutorial ? "练习题 · 不计分" : "首次答对 + 速度奖励";
  els.firstTryBadge.classList.remove("lost");
  els.roundLabel.textContent = tutorial ? "教学关" : `第 ${state.questionIndex + 1} / ${QUESTIONS.length} 题`;
  els.progressFill.style.width = tutorial ? "0%" : `${state.questionIndex / QUESTIONS.length * 100}%`;
  els.choiceTitle.textContent = "听完对话，选择正确的物品";
  els.options.classList.remove("hidden");
  els.grammarPanel.classList.add("hidden");
  els.interactionTip.classList.remove("hidden");
  els.subtitle.textContent = "Listen carefully…";
  els.subtitle.classList.toggle("subtitle-off", !state.subtitles);
  renderOptions(question.options);
  setActiveCharacter(question.person);
  state.lastTick = performance.now();
  updateTimer();
  playPrompt();
}

function renderOptions(optionIds) {
  els.options.innerHTML = optionIds.map(id => {
    const item = ITEMS[id];
    return `<div class="option-card" data-item="${id}" role="button" tabindex="0" draggable="true" aria-label="${item.label}">
      <span class="option-emoji">${item.emoji}</span><span class="option-label">${item.label}</span>
    </div>`;
  }).join("");

  els.options.querySelectorAll(".option-card").forEach(card => {
    card.addEventListener("pointerdown", beginPointerDrag);
    card.addEventListener("click", () => selectOption(card));
    card.addEventListener("dragstart", event => {
      if (!state.accepting || state.paused) { event.preventDefault(); return; }
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", card.dataset.item);
      card.classList.add("selected");
      els.characters.querySelector(".character-card.active")?.classList.add("drop-ready");
    });
    card.addEventListener("dragend", () => {
      card.classList.remove("selected");
      els.characters.querySelector(".character-card.active")?.classList.remove("drop-ready");
    });
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectOption(card); }
    });
  });
}

function setActiveCharacter(personId) {
  els.characters.querySelectorAll(".character-card").forEach(card => {
    const active = card.dataset.person === personId;
    card.classList.toggle("active", active);
    card.classList.remove("speaking", "correct", "sad", "drop-ready", "selected-target");
  });
}

function playPrompt() {
  if (state.paused || ["home","result"].includes(state.phase)) return;
  const returnStage = state.stage;
  state.phase = "speaking";
  state.accepting = false;
  state.pendingAfterSpeech = false;
  state.pendingSpeechAction = null;
  const token = ++narrationToken;
  els.soundWave.classList.add("active");
  els.replayButton.disabled = true;
  if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending) window.speechSynthesis.cancel();
  const lines = state.question.dialogue;

  const speakLine = index => {
    if (token !== narrationToken) return;
    if (index >= lines.length) {
      els.characters.querySelectorAll(".character-card").forEach(card => card.classList.remove("speaking"));
      els.soundWave.classList.remove("active");
      els.replayButton.disabled = false;
      setActiveCharacter(state.question.person);
      const completeDialogue = () => {
        if (returnStage === "grammar") {
          state.phase = "grammarAnswering";
          state.lastTick = performance.now();
        } else beginAnswering();
      };
      if (state.paused) state.pendingSpeechAction = completeDialogue;
      else completeDialogue();
      return;
    }

    const line = lines[index];
    const person = PEOPLE[line.person];
    setActiveCharacter(line.person);
    const active = els.characters.querySelector(`.character-card[data-person="${line.person}"]`);
    active?.classList.add("speaking");
    els.speakerAvatar.textContent = person.face;
    els.speakerName.textContent = person.name;
    els.subtitle.textContent = line.text;
    els.subtitle.classList.toggle("subtitle-off", !state.subtitles);

    const finishLine = () => {
      if (token !== narrationToken) return;
      active?.classList.remove("speaking");
      if (state.paused) state.pendingSpeechAction = () => speakLine(index + 1);
      else speakLine(index + 1);
    };

    if (state.sound && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
      let speechAttempt = 0;
      const launchSpeech = retry => {
        if (token !== narrationToken) return;
        const attempt = ++speechAttempt;
        const voices = window.speechSynthesis.getVoices();
        if (!voices.length && !retry) {
          window.setTimeout(() => launchSpeech(true), 220);
          return;
        }
        const utterance = new SpeechSynthesisUtterance(line.text);
        activeUtterance = utterance;
        utterance.lang = "en-US";
        utterance.rate = .88;
        utterance.pitch = line.person === "leo" ? .78 : 1.08;
        const preferred = selectVoice(line.person, voices);
        if (preferred) utterance.voice = preferred;
        utterance.onend = () => {
          if (activeUtterance === utterance) activeUtterance = null;
          if (attempt === speechAttempt) finishLine();
        };
        utterance.onerror = () => {
          if (activeUtterance === utterance) activeUtterance = null;
          if (attempt !== speechAttempt) return;
          if (!retry) window.setTimeout(() => launchSpeech(true), 140);
          else finishLine();
        };
        window.speechSynthesis.resume();
        window.speechSynthesis.speak(utterance);
      };
      launchSpeech(false);
    } else {
      window.setTimeout(finishLine, Math.max(1050, line.text.length * 42));
    }
  };

  window.setTimeout(() => speakLine(0), 100);
}

function selectVoice(personId, voices) {
  const english = voices.filter(voice => voice.lang?.startsWith("en"));
  if (!english.length) return null;
  const maleHints = /David|Mark|Guy|Daniel|George|James|Ryan|Male/i;
  const femaleHints = /Zira|Samantha|Karen|Jenny|Aria|Sonia|Female/i;
  const hints = personId === "leo" ? maleHints : femaleHints;
  return english.find(voice => hints.test(voice.name)) || english[personId === "leo" ? Math.min(1, english.length - 1) : 0];
}

function beginAnswering() {
  state.phase = "answering";
  state.accepting = true;
  state.lastTick = performance.now();
}

function beginPointerDrag(event) {
  if (!state.accepting || state.paused) return;
  if (event.pointerType === "mouse") return;
  const card = event.currentTarget;
  drag = { card, id: card.dataset.item, startX: event.clientX, startY: event.clientY, moved: false, ghost: null };
  card.setPointerCapture?.(event.pointerId);
  card.addEventListener("pointermove", movePointerDrag);
  card.addEventListener("pointerup", endPointerDrag, { once: true });
  card.addEventListener("pointercancel", cancelPointerDrag, { once: true });
}

function movePointerDrag(event) {
  if (!drag) return;
  const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
  if (distance > 8 && !drag.moved) {
    drag.moved = true;
    drag.ghost = document.createElement("div");
    drag.ghost.className = "drag-ghost";
    drag.ghost.textContent = ITEMS[drag.id].emoji;
    document.body.appendChild(drag.ghost);
    els.characters.querySelector(".character-card.active")?.classList.add("drop-ready");
  }
  if (drag.ghost) { drag.ghost.style.left = `${event.clientX}px`; drag.ghost.style.top = `${event.clientY}px`; }
}

function endPointerDrag(event) {
  if (!drag) return;
  drag.card.removeEventListener("pointermove", movePointerDrag);
  const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(".character-card.active");
  const { card, id, moved } = drag;
  cleanDrag();
  if (moved && target) submitAnswer(id, target);
  else if (!moved) selectOption(card);
}

function cancelPointerDrag() { if (drag) { drag.card.removeEventListener("pointermove", movePointerDrag); cleanDrag(); } }
function cleanDrag() {
  drag?.ghost?.remove();
  els.characters.querySelector(".character-card.active")?.classList.remove("drop-ready");
  drag = null;
}

function selectOption(card) {
  if (!state.accepting || state.paused) return;
  els.options.querySelectorAll(".option-card").forEach(item => item.classList.remove("selected"));
  card.classList.add("selected");
  state.selectedItem = card.dataset.item;
  els.characters.querySelector(".character-card.active")?.classList.add("selected-target");
  tone(420,.08,"sine",0,.035);
}

function submitAnswer(itemId, character) {
  if (!state.accepting || state.paused) return;
  state.accepting = false;
  state.phase = "feedback";
  const option = els.options.querySelector(`[data-item="${itemId}"]`);
  const correct = itemId === state.question.answer;
  if (correct) handleCorrect(option, character);
  else handleWrong(option, character, itemId);
}

function handleCorrect(option, character) {
  option?.classList.add("correct");
  character?.classList.add("correct");
  character?.classList.remove("selected-target");
  soundEffect("correct");
  flyItem(option, character);
  burstStars(character);

  state.itemFirstTry = state.firstTry;
  const speedBonus = state.firstTry ? Math.max(0, Math.round(25 * (1 - state.questionActiveMs / 8000))) : 0;
  state.itemScore = state.tutorial ? 0 : 100 + speedBonus;
  showToast(state.tutorial ? "物品正确！接着完成填空" : `物品正确 +${state.itemScore}`);
  scheduleTransition(startGrammarQuestion, 950);
}

function handleWrong(option, character, itemId) {
  resetQuestionTimer();
  option?.classList.add("wrong");
  character?.classList.add("sad");
  soundEffect("wrong");
  if (!state.tutorial && state.firstTry) {
    state.mistakes.push({ ...state.question, questionIndex: state.questionIndex, mistakeType: "item", chosen: itemId });
    state.combo = 0;
    updateHud();
  }
  state.firstTry = false;
  els.firstTryBadge.textContent = state.tutorial ? "再试一次，你可以的！" : "再试一次 · 本题速度奖励已取消";
  els.firstTryBadge.classList.add("lost");
  showToast("再听一遍，试试别的物品", true);
  scheduleTransition(() => {
    option?.classList.remove("wrong", "selected");
    character?.classList.remove("sad");
    state.selectedItem = null;
    playPrompt();
  }, 850);
}

function startGrammarQuestion() {
  state.stage = "grammar";
  state.phase = "grammarAnswering";
  state.accepting = false;
  state.grammarActiveMs = 0;
  state.lastTick = performance.now();
  state.selectedItem = null;
  els.options.classList.add("hidden");
  els.grammarPanel.classList.remove("hidden");
  els.interactionTip.classList.add("hidden");
  els.choiceTitle.textContent = "根据刚才的对话完成句子";
  els.roundLabel.textContent = state.tutorial ? "教学关 · 句型填空" : `第 ${state.questionIndex + 1} / ${QUESTIONS.length} 题 · 句型填空`;
  els.replayButton.disabled = false;
  els.grammarSentence.innerHTML = state.question.grammar.sentence.replace("____", '<span class="blank">____</span>');
  els.grammarOptions.innerHTML = state.question.grammar.options.map(option => `<button class="grammar-option" type="button" data-grammar="${option}">${option}</button>`).join("");
  els.grammarOptions.querySelectorAll(".grammar-option").forEach(button => button.addEventListener("click", () => submitGrammarAnswer(button)));
}

function submitGrammarAnswer(button) {
  if (state.phase !== "grammarAnswering" || state.paused) return;
  state.phase = "grammarFeedback";
  const value = button.dataset.grammar;
  if (value !== state.question.grammar.answer) {
    resetQuestionTimer();
    button.classList.add("wrong");
    soundEffect("wrong");
    if (!state.tutorial && state.grammarFirstTry) {
      state.mistakes.push({ ...state.question, questionIndex: state.questionIndex, mistakeType: "grammar", chosenGrammar: value });
      state.combo = 0;
      updateHud();
    }
    state.grammarFirstTry = false;
    els.firstTryBadge.textContent = state.tutorial ? "再想想刚才的对话" : "再试一次 · 填空奖励已取消";
    els.firstTryBadge.classList.add("lost");
    showToast("再想一想对话里的意思", true);
    scheduleTransition(() => { button.classList.remove("wrong"); state.phase = "grammarAnswering"; state.lastTick = performance.now(); }, 700);
    return;
  }

  button.classList.add("correct");
  state.questionCompleted = true;
  soundEffect("correct");
  const answer = state.question.grammar.answer;
  els.grammarSentence.innerHTML = state.question.grammar.sentence.replace("____", `<span class="blank">${answer}</span>`);

  if (state.tutorial) {
    showToast("教学完成，正式挑战开始！⭐");
    scheduleTransition(startOfficialCountdown, 1050);
    return;
  }

  const grammarScore = state.grammarFirstTry ? 25 : 0;
  const gained = state.itemScore + grammarScore;
  const perfect = state.itemFirstTry && state.grammarFirstTry;
  state.score += gained;
  if (perfect) state.combo += 1; else state.combo = 0;
  state.maxCombo = Math.max(state.maxCombo, state.combo);
  state.results.push({ ...state.question, firstTry: perfect, responseMs: state.questionActiveMs + state.grammarActiveMs, score: gained });
  showToast(state.combo >= 3 ? `🔥 ${state.combo} COMBO! +${gained}` : `Sentence complete! +${gained}`);
  updateHud(true);
  scheduleTransition(nextQuestion, 950);
}

function flyItem(option, character) {
  if (!option || !character) return;
  const from = option.getBoundingClientRect();
  const to = character.getBoundingClientRect();
  const flyer = document.createElement("div");
  flyer.className = "flying-item";
  flyer.textContent = ITEMS[state.question.answer].emoji;
  Object.assign(flyer.style, { left:`${from.left}px`, top:`${from.top}px`, width:`${from.width}px`, height:`${from.height}px`, fontSize:"54px" });
  document.body.appendChild(flyer);
  const animation = flyer.animate([
    { transform:"translate(0,0) scale(1) rotate(0deg)" },
    { transform:`translate(${to.left + to.width/2 - from.left - from.width/2}px, ${to.top + to.height/2 - from.top - from.height/2}px) scale(.7) rotate(18deg)` }
  ], { duration:700, easing:"cubic-bezier(.22,.8,.2,1)", fill:"forwards" });
  animation.onfinish = () => flyer.remove();
}

function burstStars(character) {
  const rect = character.getBoundingClientRect();
  for (let i=0; i<9; i++) {
    const star = document.createElement("span");
    star.className = "star-burst";
    star.textContent = i % 3 ? "⭐" : "✨";
    star.style.left = `${rect.left + rect.width/2}px`;
    star.style.top = `${rect.top + rect.height/2}px`;
    star.style.setProperty("--x", `${(Math.random()-.5)*260}px`);
    star.style.setProperty("--y", `${(Math.random()-.65)*230}px`);
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1000);
  }
}

function showToast(message, error = false) {
  els.feedbackToast.textContent = message;
  els.feedbackToast.classList.toggle("error", error);
  els.feedbackToast.classList.add("show");
  setTimeout(() => els.feedbackToast.classList.remove("show"), 1000);
}

function scheduleTransition(callback, delay) {
  clearTimeout(transitionTimer);
  transitionCallback = callback;
  transitionRemaining = delay;
  transitionStartedAt = performance.now();
  transitionTimer = setTimeout(runTransition, delay);
}
function runTransition() {
  const callback = transitionCallback;
  transitionTimer = null;
  transitionCallback = null;
  callback?.();
}
function pauseTransition() {
  if (!transitionTimer) return;
  clearTimeout(transitionTimer);
  transitionTimer = null;
  transitionRemaining = Math.max(0, transitionRemaining - (performance.now() - transitionStartedAt));
}
function resumeTransition() {
  if (!transitionCallback || transitionTimer) return;
  transitionStartedAt = performance.now();
  transitionTimer = setTimeout(runTransition, transitionRemaining);
}

function startOfficialCountdown() {
  state.tutorial = false;
  els.tutorialBadge.classList.add("hidden");
  state.phase = "countdown";
  els.countdownOverlay.classList.remove("hidden");
  let count = 3;
  els.countdownValue.textContent = count;
  const step = () => {
    count--;
    if (count > 0) {
      els.countdownValue.textContent = count;
      els.countdownValue.style.animation = "none";
      void els.countdownValue.offsetWidth;
      els.countdownValue.style.animation = "";
      tone(500,.08,"square",0,.035);
      scheduleTransition(step, 650);
    } else {
      els.countdownValue.textContent = "GO!";
      soundEffect("go");
      scheduleTransition(() => {
        els.countdownOverlay.classList.add("hidden");
        state.questionIndex = 0;
        presentQuestion(QUESTIONS[0]);
      }, 650);
    }
  };
  scheduleTransition(step, 650);
}

function nextQuestion() {
  state.questionIndex++;
  if (state.questionIndex >= QUESTIONS.length) endGame(false);
  else presentQuestion(QUESTIONS[state.questionIndex]);
}

function gameTick() {
  const now = performance.now();
  const counting = !state.tutorial && !state.questionCompleted && !state.paused && !["home", "starting", "countdown", "result"].includes(state.phase);
  if (counting) {
    const delta = now - state.lastTick;
    state.timeLeft = Math.max(0, state.timeLeft - delta / 1000);
    if (state.phase === "answering") state.questionActiveMs += delta;
    if (state.phase === "grammarAnswering") state.grammarActiveMs += delta;
    if (state.timeLeft <= 5) {
      const second = Math.ceil(state.timeLeft);
      if (second !== state.warnedSecond && second > 0) { state.warnedSecond = second; soundEffect("tick"); }
    }
    if (state.timeLeft <= 0) { handleQuestionTimeout(); return; }
  }
  state.lastTick = now;
  updateTimer();
}

function updateTimer() {
  if (state.tutorial) {
    els.timeValue.textContent = "练习";
    els.timerBox.classList.remove("warning");
    return;
  }
  const seconds = Math.ceil(state.timeLeft);
  els.timeValue.textContent = `${String(Math.floor(seconds / 60)).padStart(2,"0")}:${String(seconds % 60).padStart(2,"0")}`;
  els.timerBox.classList.toggle("warning", seconds <= 5);
}

function resetQuestionTimer() {
  if (state.tutorial || state.questionCompleted) return;
  state.timeLeft = QUESTION_SECONDS;
  state.warnedSecond = null;
  state.lastTick = performance.now();
  updateTimer();
  els.timerBox.classList.remove("resetting");
  void els.timerBox.offsetWidth;
  els.timerBox.classList.add("resetting");
  window.setTimeout(() => els.timerBox.classList.remove("resetting"), 500);
}

function handleQuestionTimeout() {
  if (state.questionCompleted) return;
  state.questionCompleted = true;
  state.accepting = false;
  state.phase = "feedback";
  state.combo = 0;
  state.timeLeft = 0;
  narrationToken++;
  window.speechSynthesis?.cancel();
  clearTimeout(transitionTimer);
  transitionTimer = null;
  transitionCallback = null;
  const hasItemMistake = state.mistakes.some(m => m.questionIndex === state.questionIndex && m.mistakeType === "item");
  const hasGrammarMistake = state.mistakes.some(m => m.questionIndex === state.questionIndex && m.mistakeType === "grammar");
  if (!hasItemMistake) state.mistakes.push({ ...state.question, questionIndex: state.questionIndex, mistakeType: "item", chosen: null });
  if (!hasGrammarMistake) state.mistakes.push({ ...state.question, questionIndex: state.questionIndex, mistakeType: "grammar", chosenGrammar: null });
  showToast("时间到！马上进入下一题 ⏱", true);
  updateHud();
  scheduleTransition(nextQuestion, 900);
}

function updateHud(pop = false) {
  els.scoreValue.textContent = state.score;
  els.comboValue.textContent = state.combo;
  els.comboBox.classList.toggle("hot", state.combo >= 2);
  if (pop) { els.comboBox.style.animation = "none"; void els.comboBox.offsetWidth; els.comboBox.style.animation = ""; }
  updateTimer();
}

function togglePause() {
  if (state.paused) resumeGame(); else pauseGame();
}
function pauseGame() {
  if (["home","result"].includes(state.phase)) return;
  state.paused = true;
  state.accepting = false;
  state.lastTick = performance.now();
  pauseTransition();
  window.speechSynthesis?.pause();
  els.app.classList.add("is-paused");
  els.pauseOverlay.classList.remove("hidden");
}
function resumeGame() {
  state.paused = false;
  state.lastTick = performance.now();
  els.app.classList.remove("is-paused");
  els.pauseOverlay.classList.add("hidden");
  window.speechSynthesis?.resume();
  resumeTransition();
  if (state.pendingSpeechAction) {
    const action = state.pendingSpeechAction;
    state.pendingSpeechAction = null;
    action();
  }
  else if (state.pendingAfterSpeech) { state.pendingAfterSpeech = false; beginAnswering(); }
  else if (state.phase === "answering") state.accepting = true;
}

function endGame(timedOut) {
  clearTimeout(transitionTimer); transitionTimer = null; transitionCallback = null;
  window.speechSynthesis?.cancel();
  narrationToken++;
  state.phase = "result";
  state.accepting = false;
  if (timedOut) {
    const seen = new Set(state.results.map(r => r.answer));
    QUESTIONS.slice(Math.max(0,state.questionIndex)).forEach(q => {
      if (!seen.has(q.answer) && !state.mistakes.some(m => m.answer === q.answer)) state.mistakes.push({ ...q, mistakeType: "item", chosen: null });
    });
  }
  showResults(timedOut);
}

function showResults(timedOut) {
  setScreen(els.resultScreen);
  const firstTryCorrect = state.results.filter(r => r.firstTry).length;
  const accuracy = Math.round(firstTryCorrect / QUESTIONS.length * 100);
  const answered = state.results.length;
  const average = answered ? state.results.reduce((sum,r) => sum + r.responseMs, 0) / answered / 1000 : 0;
  const stars = accuracy >= 85 ? 3 : accuracy >= 65 ? 2 : 1;
  const success = stars >= 2 && !timedOut;
  els.resultScreen.classList.toggle("low-score", !success);
  els.resultEyebrow.textContent = timedOut ? "TIME'S UP" : "PICNIC COMPLETE!";
  els.resultMascot.textContent = success ? "🥳" : timedOut ? "⏰" : "🌱";
  els.resultTitle.textContent = success ? "太棒了，野餐准备完成！" : timedOut ? "时间到，再挑战一次吧！" : "已经进步很多啦！";
  els.stars.textContent = "★".repeat(stars) + "☆".repeat(3-stars);
  els.stars.setAttribute("aria-label", `${stars}星评价`);
  els.finalScore.textContent = state.score;
  els.scoreReference.textContent = stars === 3 ? "达到三星标准：首次正确率 85% 以上" : "三星目标：首次正确率达到 85%";
  els.accuracyStat.textContent = `${accuracy}%`;
  els.speedStat.textContent = `${average.toFixed(1)}s`;
  els.comboStat.textContent = state.maxCombo;
  els.reviewButton.classList.toggle("hidden", state.mistakes.length === 0);
  els.reviewPanel.classList.add("hidden");
  els.resultActions.classList.remove("hidden");
  if (success) makeConfetti(); else clearCelebration();
  soundEffect(success ? "correct" : "wrong");
}

function makeConfetti() {
  clearCelebration();
  const colors = ["#7357ff","#ffd65a","#ff5964","#43c980","#64c6ee"];
  for (let i=0;i<38;i++) {
    const bit = document.createElement("i");
    bit.className = "confetti";
    bit.style.left = `${Math.random()*100}%`;
    bit.style.background = colors[i % colors.length];
    bit.style.animationDelay = `${-Math.random()*3}s`;
    bit.style.animationDuration = `${2.5+Math.random()*2}s`;
    els.celebrationLayer.appendChild(bit);
  }
}
function clearCelebration() { els.celebrationLayer.innerHTML = ""; }

function openReview() {
  els.resultActions.classList.add("hidden");
  els.reviewPanel.classList.remove("hidden");
  const unique = [...new Map(state.mistakes.map(m => [`${m.mistakeType}:${m.mistakeType === "grammar" ? m.grammar.answer : m.answer}`,m])).values()];
  els.reviewList.innerHTML = unique.map((mistake,index) => `
    <div class="review-item">
      <span class="emoji">${mistake.mistakeType === "grammar" ? "📝" : ITEMS[mistake.answer].emoji}</span>
      <div><b>${mistake.mistakeType === "grammar" ? mistake.grammar.sentence.replace("____", mistake.grammar.answer) : ITEMS[mistake.answer].spoken}</b><small>${mistake.mistakeType === "grammar" ? `正确答案：${mistake.grammar.answer}` : mistake.dialogue.map(line => line.text).join(" ")}</small></div>
      <button class="review-speak" data-review="${index}" type="button" aria-label="朗读复习内容">🔊</button>
    </div>`).join("");
  els.reviewList.querySelectorAll(".review-speak").forEach((button,index) => button.addEventListener("click", () => {
    const mistake = unique[index];
    const text = mistake.mistakeType === "grammar" ? mistake.grammar.sentence.replace("____", mistake.grammar.answer) : mistake.dialogue.map(line => line.text).join(" ");
    speakReview(text, mistake.person);
  }));
}
function closeReview() { window.speechSynthesis?.cancel(); els.reviewPanel.classList.add("hidden"); els.resultActions.classList.remove("hidden"); }
function speakReview(text, personId = "mia") {
  if (!state.sound || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text); utterance.lang = "en-US"; utterance.rate = .82; utterance.pitch = personId === "leo" ? .78 : 1.08;
  const voice = selectVoice(personId, window.speechSynthesis.getVoices()); if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function goHome() {
  clearTimeout(transitionTimer); clearInterval(ticker); window.speechSynthesis?.cancel(); narrationToken++;
  const sound = state?.sound ?? true;
  state = freshState(); state.sound = sound;
  els.app.classList.remove("is-paused");
  els.pauseOverlay.classList.add("hidden");
  els.countdownOverlay.classList.add("hidden");
  updateSoundButton();
  updateSubtitleButton();
  setScreen(els.startScreen);
}

els.startButton.addEventListener("click", startGame);
els.soundToggle.addEventListener("click", () => { state.sound = !state.sound; initAudio(); updateSoundButton(); if (!state.sound) window.speechSynthesis?.cancel(); });
els.pauseButton.addEventListener("click", togglePause);
els.resumeButton.addEventListener("click", resumeGame);
els.pauseHomeButton.addEventListener("click", goHome);
els.replayButton.addEventListener("click", () => {
  if (!state.paused && ["answering", "grammarAnswering"].includes(state.phase)) {
    resetQuestionTimer();
    playPrompt();
  }
});
els.subtitleButton.addEventListener("click", () => {
  state.subtitles = !state.subtitles;
  updateSubtitleButton();
});
els.replayGameButton.addEventListener("click", startGame);
els.reviewButton.addEventListener("click", openReview);
els.closeReviewButton.addEventListener("click", closeReview);
els.backToResultButton.addEventListener("click", closeReview);
els.homeButton.addEventListener("click", goHome);
document.addEventListener("visibilitychange", () => { if (document.hidden && state.phase !== "home" && state.phase !== "result" && !state.paused) pauseGame(); });

state = freshState();
updateSoundButton();
updateSubtitleButton();
renderCharacters();
