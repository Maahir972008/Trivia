import React, { useEffect, useState } from 'react';

const QUESTION_COUNTS = [5, 10, 15, 20];
const TIMER_LENGTHS = [10, 15, 20, 30];

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

const QUESTION_BANK = [
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'What acid gives lemons their sour taste?',
    hint: 'Lemons are citrus fruits; think of a compound that gives many citrus fruits their sharp taste.',
    correct: 'Citric acid',
    options: ['Citric acid', 'Lactic acid', 'Carbonic acid', 'Acetic acid'],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'What gas makes fizzy drinks bubble?',
    hint: 'Look for a gas dissolved under pressure that escapes when the drink is opened.',
    correct: 'Carbon dioxide',
    options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'Why does soap help wash oily dirt off your hands?',
    hint: 'Imagine a molecule with one side attracted to water and another attracted to grease.',
    correct: 'Its molecules can attach to both oil and water',
    options: [
      'Its molecules can attach to both oil and water',
      'It turns oil into salt',
      'It makes water hotter',
      'It changes oil into air',
    ],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'Why does a sliced apple turn brown after it is left out?',
    hint: 'What new contact does the exposed fruit have compared with an uncut apple?',
    correct: 'Some of its compounds react with oxygen',
    options: [
      'Some of its compounds react with oxygen',
      'It absorbs carbon dioxide',
      'Its sugar freezes',
      'Its water turns into salt',
    ],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'What gas makes baking soda and vinegar fizz?',
    hint: 'One ingredient is acidic and the other is a carbonate. What products can that reaction make?',
    correct: 'Carbon dioxide',
    options: ['Carbon dioxide', 'Oxygen', 'Helium', 'Chlorine'],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'When table salt dissolves in water, what happens?',
    hint: 'If you removed the water afterward, would the salt still be recoverable?',
    correct: 'It separates into tiny particles that spread through the water',
    options: [
      'It separates into tiny particles that spread through the water',
      'It turns into sugar',
      'It disappears completely',
      'It becomes a gas',
    ],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'How does a wet T-shirt dry on a warm day?',
    hint: 'Heat gives water molecules more motion; how could that help them leave the fabric?',
    correct: 'Liquid water evaporates into the air',
    options: [
      'Liquid water evaporates into the air',
      'The fabric absorbs the water permanently',
      'The water turns into oxygen',
      'The water freezes inside the fabric',
    ],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'Why is a metal spoon usually not safe to microwave?',
    hint: 'Microwave-safe dishes are usually made from materials that do not conduct electricity well.',
    correct: 'Metal can reflect microwaves and cause sparks',
    options: [
      'Metal can reflect microwaves and cause sparks',
      'Metal absorbs all the food’s water',
      'Metal releases carbon dioxide',
      'Metal makes the microwave colder',
    ],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'Why can salt help melt ice on a sidewalk?',
    hint: 'Salt affects the balance between liquid water and ice; it does not supply heat.',
    correct: 'It lowers water’s freezing point',
    options: [
      'It lowers water’s freezing point',
      'It heats the ice like a battery',
      'It absorbs all the oxygen',
      'It turns ice into steam instantly',
    ],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'What does a pH below 7 tell you about a liquid?',
    hint: 'On the pH scale, 7 is the midpoint between two different kinds of solution.',
    correct: 'It is acidic',
    options: ['It is acidic', 'It is frozen', 'It is a metal', 'It is always poisonous'],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'What is the chemical formula for water?',
    hint: 'Count the atoms in a water molecule: one oxygen atom and how many hydrogen atoms?',
    correct: 'H₂O',
    options: ['H₂O', 'CO₂', 'O₂', 'NaCl'],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'What two things help iron form rust?',
    hint: 'Rust is more likely after iron has been damp and exposed to air for a while.',
    correct: 'Oxygen and water',
    options: ['Oxygen and water', 'Sugar and salt', 'Helium and sunlight', 'Oil and carbon dioxide'],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'Why does sugar seem to disappear when stirred into tea?',
    hint: 'What would be left behind if you let the tea dry out?',
    correct: 'It dissolves and spreads through the liquid',
    options: [
      'It dissolves and spreads through the liquid',
      'It evaporates immediately',
      'It turns into tea leaves',
      'It reacts into oxygen',
    ],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'Which ingredient helps keep oil and water mixed in mayonnaise?',
    hint: 'Oil and water separate on their own; what part of the recipe helps them stay together?',
    correct: 'Egg yolk',
    options: ['Egg yolk', 'Sugar', 'Lemon peel', 'Black pepper'],
  },
  {
    category: 'Chemistry',
    difficulty: 'everyday',
    question: 'What gas from yeast helps bread dough rise?',
    hint: 'Yeast feeds on sugar, and the rising dough forms tiny pockets as it ferments.',
    correct: 'Carbon dioxide',
    options: ['Carbon dioxide', 'Oxygen', 'Neon', 'Ozone'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What gas do your lungs take from the air into your blood?',
    hint: 'Think about the gas your body uses during cellular respiration.',
    correct: 'Oxygen',
    options: ['Oxygen', 'Carbon dioxide', 'Helium', 'Hydrogen'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'Which organ pumps blood around your body?',
    hint: 'Repeated contractions from one organ keep your circulation moving.',
    correct: 'The heart',
    options: ['The heart', 'The stomach', 'The lungs', 'The kidneys'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'How does sweating help cool you down?',
    hint: 'How might moisture on your skin remove heat as it changes?',
    correct: 'Sweat evaporates from your skin and carries heat away',
    options: [
      'Sweat evaporates from your skin and carries heat away',
      'Sweat makes your blood freeze',
      'Sweat blocks sunlight from your bones',
      'Sweat adds cold air to your lungs',
    ],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What do red blood cells mainly carry around your body?',
    hint: 'The lungs load an essential gas into the blood, and red cells deliver it around the body.',
    correct: 'Oxygen',
    options: ['Oxygen', 'Food scraps', 'Sound', 'Bone cells'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'Why do you blink?',
    hint: 'Blinking renews a thin liquid coating that protects the surface of your eyes.',
    correct: 'To spread tears and keep your eyes moist',
    options: [
      'To spread tears and keep your eyes moist',
      'To help your ears hear',
      'To make your pupils disappear',
      'To cool your teeth',
    ],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'Which substance in saliva starts breaking down starch in food?',
    hint: 'Saliva contains a catalyst that starts breaking long carbohydrate chains into smaller units.',
    correct: 'An enzyme called amylase',
    options: ['An enzyme called amylase', 'Vitamin D', 'Red blood cells', 'Insulin'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What connects muscles to bones?',
    hint: 'A strong connective tissue transfers a muscle’s pull to the skeleton.',
    correct: 'Tendons',
    options: ['Tendons', 'Ligaments', 'Veins', 'Nerves'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'Which vitamin can your skin make when exposed to sunlight?',
    hint: 'This vitamin also helps your body use calcium.',
    correct: 'Vitamin D',
    options: ['Vitamin D', 'Vitamin C', 'Vitamin B12', 'Vitamin K'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What gas do plants take in through their leaves for photosynthesis?',
    hint: 'Plants use sunlight to turn an ingredient from the air into sugar.',
    correct: 'Carbon dioxide',
    options: ['Carbon dioxide', 'Oxygen', 'Helium', 'Hydrogen'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'Which part of most cells contains the DNA?',
    hint: 'Most cells keep their genetic material in a specialized compartment.',
    correct: 'The nucleus',
    options: ['The nucleus', 'The cell wall', 'The cytoplasm only', 'The cell membrane'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What do platelets help your body do when you get a small cut?',
    hint: 'Tiny fragments in your blood gather quickly when a vessel is damaged.',
    correct: 'Form a blood clot',
    options: ['Form a blood clot', 'Digest food', 'Carry oxygen', 'Make bones move'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What is one important job of stomach acid?',
    hint: 'It changes the conditions in your stomach and helps process food.',
    correct: 'Helping break down food',
    options: ['Helping break down food', 'Pumping blood', 'Making oxygen', 'Moving your joints'],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What does dietary fibre mainly help with?',
    hint: 'Think of the plant-based part of food that helps keep digestion regular.',
    correct: 'Moving food through your digestive system',
    options: [
      'Moving food through your digestive system',
      'Carrying oxygen in your blood',
      'Making your bones longer',
      'Helping your eyes detect colour',
    ],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'What does your pulse measure?',
    hint: 'If you time the beats you feel at your wrist, what rate are you measuring?',
    correct: 'Your heartbeats per minute',
    options: [
      'Your heartbeats per minute',
      'Your breaths per hour',
      'Your body temperature in metres',
      'The amount of oxygen in your stomach',
    ],
  },
  {
    category: 'Biology',
    difficulty: 'everyday',
    question: 'Which mineral helps keep your bones and teeth strong?',
    hint: 'Think of a mineral found in dairy and often discussed alongside vitamin D.',
    correct: 'Calcium',
    options: ['Calcium', 'Iron', 'Sodium', 'Iodine'],
  },
];

function App() {
  const [tab, setTab] = useState('play');
  const [questionCount, setQuestionCount] = useState(10);
  const [secondsPerQuestion, setSecondsPerQuestion] = useState(15);
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [gameStatus, setGameStatus] = useState('ready');
  const question = questions[questionIndex];

  function startQuiz() {
    const chemistryQuestions = shuffle(QUESTION_BANK.filter((item) => item.category === 'Chemistry'));
    const biologyQuestions = shuffle(QUESTION_BANK.filter((item) => item.category === 'Biology'));
    const roundQuestions = shuffle([
      ...chemistryQuestions.slice(0, Math.ceil(questionCount / 2)),
      ...biologyQuestions.slice(0, Math.floor(questionCount / 2)),
    ]).map((item) => ({ ...item, options: shuffle(item.options) }));

    setQuestions(roundQuestions);
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setHintVisible(false);
    setTimeLeft(secondsPerQuestion);
    setGameStatus('answering');
    setTab('play');
  }

  function answerQuestion(answer) {
    if (gameStatus !== 'answering') return;
    setSelectedAnswer(answer);
    if (answer === question.correct) setScore((currentScore) => currentScore + 1);
    setGameStatus('feedback');
  }

  useEffect(() => {
    if (gameStatus !== 'answering') return undefined;
    if (timeLeft <= 0) {
      answerQuestion(null);
      return undefined;
    }

    const timer = window.setTimeout(() => setTimeLeft((remaining) => remaining - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [gameStatus, timeLeft]);

  useEffect(() => {
    if (gameStatus !== 'feedback') return undefined;
    const advance = window.setTimeout(() => {
      if (questionIndex + 1 >= questions.length) {
        setGameStatus('complete');
        return;
      }
      setQuestionIndex((currentIndex) => currentIndex + 1);
      setSelectedAnswer(null);
      setHintVisible(false);
      setTimeLeft(secondsPerQuestion);
      setGameStatus('answering');
    }, 1400);
    return () => window.clearTimeout(advance);
  }, [gameStatus, questionIndex, questions.length, secondsPerQuestion]);

  const progress = question ? ((questionIndex + 1) / questions.length) * 100 : 0;
  const timerProgress = Math.max(0, (timeLeft / secondsPerQuestion) * 100);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setTab('play'); }}>
          <span className="brand-mark" aria-hidden="true">M.</span>
          <span>Maahir <span className="brand-light">Trivia</span></span>
        </a>
        <nav className="tabs" aria-label="Main navigation">
          <button className={tab === 'play' ? 'tab active' : 'tab'} onClick={() => setTab('play')}>Play</button>
          <button className={tab === 'settings' ? 'tab active' : 'tab'} onClick={() => setTab('settings')}>Setup <span className="tab-dot" /></button>
        </nav>
        <div className="topbar-note"><span className="online-dot" /> YOUR DAILY BRAIN BREAK</div>
      </header>

      <section className="content">
        {tab === 'settings' ? (
          <div className="settings-layout">
            <div className="section-intro">
              <p className="eyebrow"><span className="eyebrow-line" /> MAKE IT YOURS</p>
              <h1>Your game,<br /><span>your rules.</span></h1>
              <p className="intro-copy">A quick warm-up or a full-on brain workout? Set the pace before you play.</p>
              <div className="settings-sticker" aria-hidden="true"><span>✳</span><small>NO TWO<br />ROUNDS ALIKE</small></div>
            </div>

            <div className="settings-card">
              <div className="settings-card-head">
                <div><p className="eyebrow">ROUND SETTINGS</p><h2>Build your quiz</h2></div>
                <span className="settings-icon" aria-hidden="true">☷</span>
              </div>

              <fieldset className="choice-group">
                <legend><span className="setting-number">01</span> Number of questions <span className="setting-unit">QUESTIONS</span></legend>
                <div className="choice-row">
                  {QUESTION_COUNTS.map((count) => (
                    <button key={count} className={questionCount === count ? 'choice selected' : 'choice'} onClick={() => setQuestionCount(count)} aria-pressed={questionCount === count}>
                      {count}<small>{count === 5 ? 'QUICK' : count === 20 ? 'MARATHON' : 'QUESTIONS'}</small>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="choice-group">
                <legend><span className="setting-number">02</span> Time per question <span className="setting-unit">SECONDS</span></legend>
                <div className="choice-row timer-choices">
                  {TIMER_LENGTHS.map((seconds) => (
                    <button key={seconds} className={secondsPerQuestion === seconds ? 'choice selected' : 'choice'} onClick={() => setSecondsPerQuestion(seconds)} aria-pressed={secondsPerQuestion === seconds}>
                      {seconds}<small>SECONDS</small>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="setup-summary">
                <span className="summary-icon" aria-hidden="true">✦</span>
                <p><strong>{questionCount} questions</strong> · {secondsPerQuestion} seconds each · Chemistry + biology</p>
              </div>
              <button className="primary-button wide" onClick={startQuiz}>
                Start this round <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="play-layout">
            <div className="play-main">
              <p className="eyebrow"><span className="eyebrow-line" /> EVERYDAY CHEMISTRY + BIOLOGY</p>
              {gameStatus === 'ready' ? (
                <div className="welcome-panel">
                  <div className="welcome-copy">
                    <h1>Ready to<br />get <span>curious?</span></h1>
                    <p>Big questions. Tiny time limits. Absolutely no awkward small talk.</p>
                    <button className="primary-button" onClick={startQuiz}>
                      Let’s play <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                  <div className="welcome-art" aria-hidden="true">
                    <span className="art-spark spark-one">✳</span>
                    <span className="art-orbit orbit-one" />
                    <span className="art-orbit orbit-two" />
                    <span className="art-card"><span>Q</span><b>?</b></span>
                    <span className="art-spark spark-two">✦</span>
                    <span className="art-caption">THINK<br />FAST!</span>
                  </div>
                  <div className="round-note"><span className="round-note-icon">↗</span><span>YOUR NEXT ROUND<br /><strong>{questionCount} QUESTIONS · {secondsPerQuestion}s EACH</strong></span></div>
                </div>
              ) : gameStatus === 'complete' ? (
                <div className="complete-card">
                  <span className="complete-icon" aria-hidden="true">{score === questions.length ? '✦' : '✓'}</span>
                  <p className="eyebrow">ROUND COMPLETE</p>
                  <h1>{score === questions.length ? 'Flawless.' : 'Nice work.'}</h1>
                  <p className="result-score"><strong>{score}</strong><span> / {questions.length} correct</span></p>
                  <p className="result-copy">{score === questions.length ? 'You absolutely know your stuff.' : 'Every round makes you a little sharper.'}</p>
                  <div className="result-actions">
                    <button className="primary-button" onClick={startQuiz}>Play again <span aria-hidden="true">↗</span></button>
                    <button className="secondary-button" onClick={() => setTab('settings')}>Change settings</button>
                  </div>
                </div>
              ) : question ? (
                <div className="quiz-card">
                  <div className="quiz-meta">
                    <span className="category-pill">{question.category}</span>
                    <span className="difficulty">{question.difficulty}</span>
                  </div>
                  <div className="quiz-progress">
                    <div className="progress-copy"><span>QUESTION <strong>{String(questionIndex + 1).padStart(2, '0')}</strong> <i>/ {String(questions.length).padStart(2, '0')}</i></span><span>{score} CORRECT</span></div>
                    <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
                  </div>
                  <div className="timer-row">
                    <span className="timer-label"><span className="clock-icon" aria-hidden="true">◷</span> TIME LEFT</span>
                    <strong className={timeLeft <= 5 ? 'timer-count urgent' : 'timer-count'}>{String(timeLeft).padStart(2, '0')}<small>s</small></strong>
                  </div>
                  <div className="timer-track"><span className={timeLeft <= 5 ? 'urgent' : ''} style={{ width: `${timerProgress}%` }} /></div>
                  <h2 className="question-title">{question.question}</h2>
                  <div className="answer-list">
                    {question.options.map((option, index) => {
                      const isCorrect = option === question.correct;
                      const isSelected = option === selectedAnswer;
                      const answerClass = gameStatus === 'feedback'
                        ? isCorrect ? 'answer correct' : isSelected ? 'answer incorrect' : 'answer muted'
                        : 'answer';
                      return (
                        <button key={`${questionIndex}-${option}`} className={answerClass} onClick={() => answerQuestion(option)} disabled={gameStatus !== 'answering'}>
                          <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                          <span>{option}</span>
                          {gameStatus === 'feedback' && isCorrect && <span className="answer-check" aria-label="Correct answer">✓</span>}
                          {gameStatus === 'feedback' && isSelected && !isCorrect && <span className="answer-check" aria-label="Your answer">×</span>}
                        </button>
                      );
                    })}
                  </div>
                  <div className="quiz-footer">
                    <button className={hintVisible ? 'hint-button hint-open' : 'hint-button'} onClick={() => setHintVisible(true)} disabled={hintVisible || gameStatus !== 'answering'}>
                      <span aria-hidden="true">✳</span> {hintVisible ? 'Hint revealed' : 'Need a hint?'}
                    </button>
                    {hintVisible && <p className="hint-text" role="status"><strong>Think it through:</strong> {question.hint}</p>}
                    <span className="keyboard-note">TRUST YOUR GUT <span>✦</span></span>
                  </div>
                  {gameStatus === 'feedback' && (
                    <p className={selectedAnswer === question.correct ? 'answer-feedback good' : 'answer-feedback'}>
                      {selectedAnswer === question.correct ? 'That’s right!' : selectedAnswer === null ? 'Time’s up!' : 'Not quite — the answer is highlighted.'}
                    </p>
                  )}
                </div>
              ) : null}
            </div>

            <aside className="side-panel">
              <div className="side-card streak-card">
                <span className="side-icon streak-icon" aria-hidden="true">✳</span>
                <p className="eyebrow">THE FUN PART</p>
                <h3>Curiosity<br />looks good on you.</h3>
                <p>Play at your pace. Learn a random new thing. Repeat tomorrow.</p>
                <div className="streak-decoration" aria-hidden="true">✦ <span>✳</span> ✦</div>
              </div>
              <div className="side-card tip-card">
                <span className="tip-icon" aria-hidden="true">✎</span>
                <div><p className="eyebrow">PRO TIP</p><p>Use your hint when you’re stuck — it’ll point you in the right direction.</p></div>
              </div>
              <button className="edit-settings" onClick={() => setTab('settings')}><span>⚙</span> Adjust your round <span className="edit-arrow">↗</span></button>
            </aside>
          </div>
        )}
      </section>

      <footer className="footer">
        <span>MADE FOR THE JOY OF KNOWING</span>
        <span className="footer-mark">MAAHIR TRIVIA <i>®</i></span>
        <span>ONE QUESTION AT A TIME <b>✳</b></span>
      </footer>
    </main>
  );
}

export default App;
