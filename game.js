(() => {
  const $ = (id) => document.getElementById(id);
  const milestones = [
    { title: 'The Nativity', place: 'BETHLEHEM · A NEW LIGHT', kicker: 'CHAPTER ONE · THE BEGINNING', heading: 'A promise', line: 'in the quiet.', copy: 'Every great journey begins softly. In a humble place, beneath an open sky, hope entered the world.', lesson: '“The light shines in the darkness, and the darkness has not overcome it.”', source: 'JOHN 1:5', note: 'A promise begins in the humblest of places.', cost: 10 },
    { title: 'Childhood in Nazareth', place: 'NAZARETH · GROWING IN WISDOM', kicker: 'CHAPTER TWO · ROOTED IN LOVE', heading: 'Wisdom grows', line: 'in wonder.', copy: 'In the everyday rhythms of home, curiosity and devotion took root. Even the smallest moments can hold a quiet kind of wonder.', lesson: '“And Jesus increased in wisdom and in stature, and in favor with God and man.”', source: 'LUKE 2:52', note: 'A childhood shaped by wisdom, curiosity, and devotion.', cost: 45 },
    { title: 'Baptism in the Jordan', place: 'THE JORDAN · BELOVED', kicker: 'CHAPTER THREE · A NEW BEGINNING', heading: 'Beloved,', line: 'before all else.', copy: 'At the water’s edge, a life of service began. The heavens opened with a reminder: love is a gift, not something to earn.', lesson: '“You are my Son, the Beloved; with you I am well pleased.”', source: 'MARK 1:11', note: 'Surrender opens the way to receive love.', cost: 120 },
    { title: 'Gathering the Disciples', place: 'GALILEE · THE FIRST YES', kicker: 'CHAPTER FOUR · FINDING OUR PEOPLE', heading: 'We are called', line: 'together.', copy: 'Along the shoreline, ordinary people were invited into something extraordinary. The path is lighter when we walk it together.', lesson: '“Follow me, and I will make you fish for people.”', source: 'MATTHEW 4:19', note: 'Fellowship begins with an invitation to walk together.', cost: 280 },
    { title: 'The Sermon on the Mount', place: 'THE HILLSIDE · A WAY OF PEACE', kicker: 'CHAPTER FIVE · THE BEATITUDES', heading: 'A gentler', line: 'kind of strength.', copy: 'On a hillside, a new way of seeing took shape: mercy over judgment, peace over power, and a blessing for the meek of heart.', lesson: '“Blessed are the peacemakers, for they will be called children of God.”', source: 'MATTHEW 5:9', note: 'Meekness and mercy are not weakness; they are a brave way to make peace.', cost: 650 },
    { title: 'The Parables', place: 'THE COUNTRYSIDE · STORIES THAT OPEN', kicker: 'CHAPTER SIX · SEEING WITH THE HEART', heading: 'Love makes', line: 'room for all.', copy: 'Through stories of seeds, neighbors, and homecomings, compassion crossed every boundary. Forgiveness made room for a new beginning.', lesson: '“Go and do likewise.”', source: 'LUKE 10:37', note: 'Forgiveness and generosity turn strangers into neighbors.', cost: 1400 },
    { title: 'Prayer & the Lord’s Prayer', place: 'A QUIET PLACE · WORDS FOR THE WAY', kicker: 'CHAPTER SEVEN · SPEAKING WITH GOD', heading: 'Come as', line: 'you are.', copy: 'Prayer was never meant to be complicated. A quiet word, a listening heart, a daily trust: that is enough to begin.', lesson: '“Give us each day our daily bread.”', source: 'LUKE 11:3', note: 'Prayer is an honest conversation and a daily practice of trust.', cost: 2900 },
    { title: 'Acts of Healing', place: 'AMONG THE PEOPLE · COMPASSION', kicker: 'CHAPTER EIGHT · LOVE IN ACTION', heading: 'No one is', line: 'overlooked.', copy: 'Where others turned away, Jesus drew near. To serve the overlooked is to make love visible in the world.', lesson: '“Truly I tell you, just as you did it to one of the least of these … you did it to me.”', source: 'MATTHEW 25:40', note: 'Compassion makes a neighbor of everyone we meet.', cost: 6000 },
    { title: 'The Last Supper', place: 'THE UPPER ROOM · THE TABLE IS SET', kicker: 'CHAPTER NINE · THE GIFT OF SERVICE', heading: 'The greatest', line: 'is the one who serves.', copy: 'At one shared table, humility became an act of love. There is room at the table, and there is grace in serving one another.', lesson: '“I have set you an example, that you also should do as I have done to you.”', source: 'JOHN 13:15', note: 'Humility turns care into a daily act of service.', cost: 12000 },
    { title: 'The Cross & the Empty Tomb', place: 'CALVARY · LOVE THAT REMAINS', kicker: 'CHAPTER TEN · LOVE WITHOUT MEASURE', heading: 'Love remains', line: 'through the night.', copy: 'Even in sorrow, love was not abandoned. The story holds space for grief and for the promise that darkness is never the whole story.', lesson: '“Father, forgive them; for they do not know what they are doing.”', source: 'LUKE 23:34', note: 'A love without condition gives itself for the life of the world.', cost: 24000 },
    { title: 'The Resurrection & Ascension', place: 'THE GARDEN · A LIVING HOPE', kicker: 'CHAPTER ELEVEN · THE STORY CONTINUES', heading: 'Hope rises', line: 'with the morning.', copy: 'The stone was rolled away. The story did not end at the cross: hope rose, and the Spirit would be near in every step to come.', lesson: '“Remember, I am with you always, to the end of the age.”', source: 'MATTHEW 28:20', note: 'Hope, eternal life, and the promise of the Spirit carry the story onward.', cost: 50000 }
  ];
  const upgrades = [
    { id: 'beads', name: 'Prayer beads', desc: 'A little more grace each pause', icon: '❋', base: 15, growth: 1.62, click: 1 },
    { id: 'grove', name: 'Olive grove', desc: 'Grace gathered while you rest', icon: '♧', base: 35, growth: 1.72, gps: 0.5 },
    { id: 'fellowship', name: 'Circle of fellowship', desc: 'Goodness shared grows stronger', icon: '♧', base: 100, growth: 1.82, gps: 1.8 }
  ];
  const virtues = ['Love', 'Joy', 'Peace', 'Patience', 'Kindness', 'Goodness', 'Faithfulness', 'Gentleness', 'Self-Control', 'Humility', 'Forgiveness', 'Compassion'];
  const affirmations = [
    'I am one with God’s Spirit, walking in peace.', 'Through kindness and patience, I reflect His image today.', 'Grace flows through my thoughts and actions.', 'I am rooted in love, guided by prayer.', 'I can meet this moment with a gentle heart.', 'I am held by a love that asks nothing in return.', 'Each breath is an invitation to begin again.', 'I carry peace into the places I enter.', 'I am learning to see the sacred in the ordinary.', 'There is room for me at the table of grace.', 'I choose mercy for myself and for my neighbor.', 'The quiet within me is a place to meet God.', 'I am growing in wisdom, one small kindness at a time.', 'Love is the ground beneath my feet.', 'I can release what I cannot carry alone.', 'May my words make room for hope.', 'I am not walking this path by myself.', 'Today, I will notice the ones who are overlooked.', 'My heart can be both tender and brave.', 'I welcome the light, even when it arrives softly.', 'I am forgiven, and I am free to begin again.', 'There is grace enough for this day.', 'In stillness, I remember what matters.', 'I will meet the world with a spirit of compassion.'
  ];
  const themes = [
    { id: 'dawn', name: 'Dawn over Galilee', desc: 'The first light, soft and golden', faith: 0, style: 'dawn' },
    { id: 'stained', name: 'Stained Glass', desc: 'Color held in the light', faith: 1, style: 'stained' },
    { id: 'starlight', name: 'Starlight Gethsemane', desc: 'A stillness beneath the stars', faith: 2, style: 'starlight' },
    { id: 'radiant', name: 'Radiant Gold', desc: 'A warmth that never fades', faith: 3, style: 'radiant' },
    { id: 'olive', name: 'Olive Garden', desc: 'A quiet green refuge', faith: 4, style: 'olive' }
  ];
  const fonts = [
    { id: 'serif', name: 'Classic serif', desc: 'Timeless & thoughtful', sample: 'Aa', faith: 0 },
    { id: 'calligraphy', name: 'Gentle calligraphy', desc: 'Soft, handwritten grace', sample: 'Aa', faith: 1 },
    { id: 'modern', name: 'Clean modern', desc: 'Clear & unhurried', sample: 'Aa', faith: 2 }
  ];
  const defaults = { grace: 0, story: 0, virtues: 0, faith: 0, upgrades: { beads: 0, grove: 0, fellowship: 0 }, reflection: 0, journal: [], lastAffirmation: -1, sound: true, theme: 'dawn', font: 'serif', seenIntro: false, lastSave: Date.now() };
  let state;
  try { state = { ...defaults, ...JSON.parse(localStorage.getItem('stillBecomingSave') || '{}') }; }
  catch { state = { ...defaults }; }
  state.upgrades = { ...defaults.upgrades, ...(state.upgrades || {}) };
  state.journal = Array.isArray(state.journal) ? state.journal : [];
  state.grace = Math.max(0, Number(state.grace) || 0);
  state.story = Math.min(11, Math.max(0, Number(state.story) || 0));
  state.virtues = Math.min(12, Math.max(0, Number(state.virtues) || 0));
  state.faith = Math.max(0, Number(state.faith) || 0);
  let currentFilter = 'all';
  let audioContext;
  let lastTick = Date.now();

  function save() { state.lastSave = Date.now(); try { localStorage.setItem('stillBecomingSave', JSON.stringify(state)); } catch {} }
  function addJournal(type, title, text, source = '') {
    if (state.journal.some((entry) => entry.type === type && entry.title === title)) return;
    state.journal.unshift({ type, title, text, source, date: new Date().toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) });
  }
  function multiplier() { return Math.pow(1.5, state.virtues) * Math.pow(5, state.faith); }
  function clickPower() { return (1 + state.upgrades.beads) * multiplier(); }
  function gracePerSecond() { return (state.upgrades.grove * 0.5 + state.upgrades.fellowship * 1.8) * multiplier(); }
  function format(value) {
    if (value < 1000) return (Number.isInteger(value) ? value : value.toFixed(value < 10 ? 1 : 0)).toLocaleString();
    const units = [['T', 1e12], ['B', 1e9], ['M', 1e6], ['K', 1e3]];
    const [suffix, amount] = units.find(([, n]) => value >= n) || ['', 1];
    return `${(value / amount).toFixed(value / amount >= 100 ? 0 : value / amount >= 10 ? 1 : 2)}${suffix}`;
  }
  function playChime(loud = false) {
    if (!state.sound) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime;
      [loud ? 523.25 : 659.25, loud ? 659.25 : 783.99].forEach((freq, i) => {
        const oscillator = audioContext.createOscillator(); const gain = audioContext.createGain();
        oscillator.type = 'sine'; oscillator.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + i * 0.09); gain.gain.exponentialRampToValueAtTime(loud ? 0.045 : 0.022, now + i * 0.09 + 0.025); gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.72);
        oscillator.connect(gain); gain.connect(audioContext.destination); oscillator.start(now + i * 0.09); oscillator.stop(now + i * 0.09 + 0.75);
      });
    } catch {}
  }
  function chooseAffirmation() {
    let choice = Math.floor(Math.random() * affirmations.length);
    if (choice === state.lastAffirmation) choice = (choice + 1 + Math.floor(Math.random() * (affirmations.length - 1))) % affirmations.length;
    state.lastAffirmation = choice;
    return affirmations[choice];
  }
  function showModal({ kicker = 'A NEW BEGINNING', title = 'Grace makes<br><em>all things new.</em>', quote, caption = 'CARRY THIS WITH YOU' }) {
    $('modal-kicker').textContent = kicker; $('modal-title').innerHTML = title; $('modal-quote').textContent = quote || chooseAffirmation(); $('modal-caption').textContent = caption; $('modal-backdrop').classList.add('open'); playChime(true); save();
  }
  function currentMilestoneCost() { return milestones[state.story]?.cost || 0; }
  function upgradeCost(upgrade) { return Math.ceil(upgrade.base * Math.pow(upgrade.growth, state.upgrades[upgrade.id])); }
  function renderUpgrades() {
    $('upgrade-list').innerHTML = upgrades.map((u) => {
      const cost = upgradeCost(u); const owned = state.upgrades[u.id];
      return `<article class="upgrade-card"><span class="upgrade-icon">${u.icon}</span><div><div class="upgrade-name">${u.name}</div><div class="upgrade-desc">${u.desc}</div></div><button class="upgrade-action" data-upgrade="${u.id}" ${state.grace < cost ? 'disabled' : ''}><strong>${format(cost)} ✧</strong><small>${owned ? `Owned · ${owned}` : 'Add practice'}</small></button></article>`;
    }).join('');
    document.querySelectorAll('[data-upgrade]').forEach((button) => button.addEventListener('click', () => buyUpgrade(button.dataset.upgrade)));
  }
  function updateScene() {
    const active = Math.max(0, Math.min(state.story - 1, 10));
    const scene = $('scene'); scene.dataset.story = state.story;
    const tree = scene.querySelector('.scene-tree'); const cross = scene.querySelector('.scene-cross');
    tree.style.transform = `scale(${0.72 + Math.min(state.story, 8) * 0.045})`;
    tree.style.filter = state.story >= 8 ? 'drop-shadow(0 0 8px rgba(255,235,181,.34))' : '';
    cross.style.opacity = state.story >= 9 ? '.78' : state.story >= 4 ? '.38' : '.2';
    if (state.story >= 10) { $('scene-caption').textContent = 'THE GARDEN · HOPE RISES'; }
    else if (state.story > 0) $('scene-caption').textContent = milestones[active].place;
    else $('scene-caption').textContent = milestones[0].place;
    $('scene').classList.toggle('luminous', state.faith > 0);
  }
  function render() {
    $('grace-value').textContent = format(state.grace); $('gps-value').textContent = format(gracePerSecond());
    $('virtue-value').innerHTML = `${state.virtues} <em>/ 12</em>`; $('faith-value').textContent = format(state.faith);
    $('virtue-current').textContent = state.virtues ? `${virtues[Math.min(state.virtues - 1, 11)]} · growing within` : 'A heart made open';
    $('faith-bonus').textContent = state.faith ? `${format(multiplier())}× grace across every beginning` : 'A quiet beginning';
    const completed = state.story;
    $('progress-label').textContent = `${completed} of 11 moments`;
    $('story-progress').style.width = `${completed / 11 * 100}%`;
    const postJesus = completed >= 11;
    $('phase-label').textContent = postJesus ? 'THE AGE OF THE SPIRIT' : 'THE LIFE OF JESUS';
    $('chapter-kicker').textContent = postJesus ? 'THE STORY CONTINUES · IN YOU' : (milestones[completed]?.kicker || milestones[0].kicker);
    if (!postJesus) {
      const item = milestones[completed] || milestones[0];
      $('chapter-title').innerHTML = `${item.heading}<br><em>${item.line}</em>`; $('chapter-copy').textContent = item.copy;
      $('teaching-text').textContent = item.lesson; $('teaching-source').textContent = item.source;
      $('next-title').textContent = item.title; $('next-description').textContent = item.note; $('next-cost').textContent = format(item.cost);
      $('milestone-card').classList.remove('hidden'); $('spirit-card').classList.add('hidden');
    } else {
      $('chapter-title').innerHTML = 'The story lives<br><em>on in you.</em>';
      $('chapter-copy').textContent = 'The story has become a way of living. Let love, joy, peace, and compassion take root in the ordinary moments of your day.';
      $('teaching-text').textContent = '“The fruit of the Spirit is love, joy, peace, patience, kindness, generosity, faithfulness, gentleness, and self-control.”'; $('teaching-source').textContent = 'GALATIANS 5:22–23';
      $('milestone-card').classList.add('hidden'); $('spirit-card').classList.remove('hidden');
      $('reflection-label').textContent = `${Math.floor(state.reflection)} / 100`; $('reflection-fill').style.width = `${Math.min(100, state.reflection)}%`;
    }
    $('continue-button').disabled = postJesus || state.grace < currentMilestoneCost();
    renderUpgrades();
    const canVirtue = postJesus && state.virtues < 12;
    const canFaith = postJesus && state.virtues >= 12;
    $('prestige-card').classList.toggle('hidden', !postJesus);
    $('prestige-title').textContent = canFaith ? 'Surrender to Jesus in Faith' : 'Surrender to Jesus';
    $('prestige-description').textContent = canFaith ? 'Release this chapter and begin again with Faith. Your journal, appearance, and everything you have learned will remain.' : 'Begin again with a heart made new. Your Journal and all you have learned will remain.';
    $('prestige-reward-title').textContent = canFaith ? 'A lasting gift of Faith' : `The virtue of ${virtues[state.virtues] || 'Love'}`;
    $('prestige-card').querySelector('.prestige-reward small').textContent = canFaith ? `Permanent grace multiplier · ×5` : 'Permanent grace multiplier · +50%';
    $('prestige-card').querySelector('.reward-gem').textContent = canFaith ? '☼' : '❋'; $('prestige-card').querySelector('.reward-plus').textContent = '+1';
    $('prestige-button').textContent = canFaith ? 'Surrender to Jesus in Faith →' : 'Surrender to Jesus →';
    $('prestige-button').disabled = !postJesus || (!canFaith && state.virtues >= 12);
    $('prestige-note').textContent = canFaith ? 'All twelve virtues are gathered. A new beginning awaits.' : `${12 - state.virtues} ${12 - state.virtues === 1 ? 'virtue' : 'virtues'} remain before the next surrender in Faith.`;
    updateScene(); renderJournal(); renderAppearance(); $('journal-count').textContent = state.journal.length; updateSoundUI();
  }
  function buyUpgrade(id) {
    const upgrade = upgrades.find((u) => u.id === id); if (!upgrade) return;
    const cost = upgradeCost(upgrade); if (state.grace < cost) return;
    state.grace -= cost; state.upgrades[id]++;
    if (id === 'beads') $('prayer-button').classList.add('pulse');
    playChime(); save(); render();
  }
  function gainGrace(amount, x, y) {
    state.grace += amount;
    if (state.story >= 11) {
      state.reflection += Math.max(1, amount / 10);
      if (state.reflection >= 100) {
        state.reflection -= 100;
        const affirmation = chooseAffirmation(); addJournal('affirmation', affirmation, affirmation, 'A moment of reflection');
        $('banner-affirmation').textContent = affirmation; $('affirmation-banner').classList.remove('hidden'); playChime(true);
      }
    }
    if (x !== undefined) {
      const bounds = $('scene').getBoundingClientRect(); const node = document.createElement('span'); node.className = 'float-text'; node.textContent = `+${format(amount)} grace`;
      node.style.left = `${Math.max(12, Math.min(bounds.width - 105, x - bounds.left))}px`; node.style.top = `${Math.max(28, Math.min(bounds.height - 35, y - bounds.top))}px`; $('float-layer').appendChild(node); setTimeout(() => node.remove(), 1300);
    }
    render(); save();
  }
  function completeMilestone() {
    if (state.story >= 11) return; const item = milestones[state.story];
    if (state.grace < item.cost) return;
    state.grace -= item.cost; state.story++;
    addJournal('teaching', item.title, item.note, item.source);
    $('affirmation-banner').classList.remove('hidden'); $('banner-affirmation').textContent = `A new teaching is held in your Journal: ${item.title}.`;
    playChime(true); save(); render();
    $('scene').classList.add('milestone-glow'); setTimeout(() => $('scene').classList.remove('milestone-glow'), 1300);
  }
  function doReflection() {
    if (state.story < 11) return;
    state.reflection += 20;
    playChime();
    if (state.reflection >= 100) {
      state.reflection -= 100; const affirmation = chooseAffirmation(); addJournal('affirmation', affirmation, affirmation, 'A moment of reflection');
      $('banner-affirmation').classList.remove('hidden'); $('banner-affirmation').classList.remove('hidden'); $('banner-affirmation').textContent = affirmation;
      showModal({ kicker: 'A MOMENT OF REFLECTION', title: 'Be still,', quote: affirmation, caption: 'A WORD TO CARRY INTO YOUR DAY' });
    } else {
      $('banner-affirmation').classList.remove('hidden'); $('banner-affirmation').querySelector('small').textContent = 'A MOMENT OF STILLNESS'; $('banner-affirmation').textContent = `Your reflection is growing. ${Math.floor(state.reflection)} of 100 moments gathered.`;
    }
    save(); render();
  }
  function surrender() {
    if (state.story < 11) return;
    if (state.virtues < 12) {
      const virtue = virtues[state.virtues];
      if (!confirm(`Surrender this chapter and receive the virtue of ${virtue}? Grace and story progress will begin again; your Journal and appearance will remain.`)) return;
      state.virtues++; addJournal('virtue', virtue, `The virtue of ${virtue} now grows within you. Each virtue makes grace flow more freely.`, `A gift for the journey · +50% grace`);
      const quote = chooseAffirmation(); addJournal('affirmation', quote, quote, 'A new beginning');
      state.grace = 0; state.story = 0; state.reflection = 0; state.upgrades = { beads: 0, grove: 0, fellowship: 0 };
      save(); render(); showModal({ kicker: 'A NEW BEGINNING · VIRTUE GATHERED', title: 'You are held<br><em>in grace.</em>', quote, caption: `${virtue.toUpperCase()} · +50% GRACE, ALWAYS` });
    } else {
      if (!confirm('Surrender to Jesus in Faith? Your twelve Virtues, Grace, and story progress will return to the beginning. Faith, Journal entries, and appearance unlocks remain.')) return;
      state.faith++; state.virtues = 0; state.grace = 0; state.story = 0; state.reflection = 0; state.upgrades = { beads: 0, grove: 0, fellowship: 0 };
      const quote = chooseAffirmation(); addJournal('affirmation', quote, quote, 'A surrender in Faith');
      addJournal('virtue', `Faith · ${state.faith}`, `A lasting gift of Faith. Every new beginning carries a fivefold grace multiplier.`, `A new horizon · ×5 grace`);
      save(); render(); showModal({ kicker: 'A LUMINOUS NEW BEGINNING', title: 'Light upon<br><em>light.</em>', quote, caption: `FAITH ${state.faith} · A LASTING GIFT` });
      $('scene').classList.add('faith-shimmer'); setTimeout(() => $('scene').classList.remove('faith-shimmer'), 1800);
    }
  }
  function renderJournal() {
    const entries = state.journal.filter((entry) => currentFilter === 'all' || entry.type === currentFilter);
    $('all-count').textContent = state.journal.length;
    $('journal-empty').classList.toggle('hidden', state.journal.length > 0);
    $('journal-content').innerHTML = entries.map((entry) => `<article class="journal-entry"><div class="entry-type">${entry.type === 'teaching' ? 'A TEACHING' : entry.type === 'virtue' ? 'A VIRTUE' : 'AN AFFIRMATION'}</div><h3>${escapeHTML(entry.title)}</h3><p>${escapeHTML(entry.text)}</p>${entry.source ? `<small>${escapeHTML(entry.source)}</small>` : ''}</article>`).join('');
  }
  function escapeHTML(text) { const div = document.createElement('div'); div.textContent = text; return div.innerHTML; }
  function renderAppearance() {
    $('theme-grid').innerHTML = themes.map((theme) => {
      const locked = state.faith < theme.faith;
      return `<button class="theme-card ${state.theme === theme.id ? 'selected' : ''}" data-theme="${theme.id}" ${locked ? 'disabled' : ''}><div class="theme-preview ${theme.style}"><i></i></div><div class="theme-details"><b>${theme.name}</b><small>${theme.desc}</small></div>${locked ? `<div class="theme-lock"><span>☼ ${theme.faith} ${theme.faith === 1 ? 'Faith' : 'Faith'}</span></div>` : ''}</button>`;
    }).join('');
    $('font-grid').innerHTML = fonts.map((font) => {
      const locked = state.faith < font.faith;
      return `<button class="font-option font-${font.id} ${state.font === font.id ? 'selected' : ''}" data-font="${font.id}" ${locked ? 'disabled' : ''}><span class="font-sample">${font.sample}</span><span><b>${font.name}</b><small>${locked ? `Unlock with ${font.faith} Faith` : font.desc}</small></span></button>`;
    }).join('');
    document.querySelectorAll('[data-theme]').forEach((button) => button.addEventListener('click', () => { if (state.faith < themes.find((x) => x.id === button.dataset.theme).faith) return; state.theme = button.dataset.theme; applyLook(); save(); renderAppearance(); }));
    document.querySelectorAll('[data-font]').forEach((button) => button.addEventListener('click', () => { if (state.faith < fonts.find((x) => x.id === button.dataset.font).faith) return; state.font = button.dataset.font; applyLook(); save(); renderAppearance(); }));
  }
  function applyLook() {
    document.body.classList.remove(...themes.map((t) => `theme-${t.id}`), ...fonts.map((f) => `font-${f.id}`));
    document.body.classList.add(`theme-${state.theme}`, `font-${state.font}`);
  }
  function updateSoundUI() { $('sound-toggle').textContent = state.sound ? '♫' : '♩'; $('sound-toggle').classList.toggle('muted', !state.sound); $('sound-switch').classList.toggle('on', state.sound); $('sound-toggle').setAttribute('aria-label', state.sound ? 'Mute gentle sounds' : 'Enable gentle sounds'); }
  function toggleSound() { state.sound = !state.sound; updateSoundUI(); save(); if (state.sound) playChime(); }
  function changeTab(tab) {
    document.querySelectorAll('.nav-tab').forEach((button) => button.classList.toggle('active', button.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach((panel) => panel.classList.remove('active'));
    $(`${tab}-panel`).classList.add('active');
  }
  document.querySelectorAll('.nav-tab').forEach((button) => button.addEventListener('click', () => changeTab(button.dataset.tab)));
  document.querySelectorAll('.journal-filter').forEach((button) => button.addEventListener('click', () => {
    currentFilter = button.dataset.filter; document.querySelectorAll('.journal-filter').forEach((filter) => filter.classList.toggle('active', filter === button)); renderJournal();
  }));
  $('prayer-button').addEventListener('click', (event) => { gainGrace(clickPower(), event.clientX, event.clientY); playChime(); });
  $('continue-button').addEventListener('click', completeMilestone);
  $('reflection-button').addEventListener('click', doReflection);
  $('prestige-button').addEventListener('click', surrender);
  $('reflect-button').addEventListener('click', () => { if (state.story >= 11) { changeTab('journey'); doReflection(); } else { $('affirmation-banner').classList.remove('hidden'); $('banner-affirmation').textContent = milestones[state.story]?.note || 'Take one quiet moment to notice what is good.'; } });
  $('dismiss-banner').addEventListener('click', () => $('affirmation-banner').classList.add('hidden'));
  $('sound-toggle').addEventListener('click', toggleSound); $('sound-switch').addEventListener('click', toggleSound);
  $('modal-close').addEventListener('click', () => $('modal-backdrop').classList.remove('open'));
  $('modal-continue').addEventListener('click', () => $('modal-backdrop').classList.remove('open'));
  $('modal-backdrop').addEventListener('click', (event) => { if (event.target === $('modal-backdrop')) $('modal-backdrop').classList.remove('open'); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') $('modal-backdrop').classList.remove('open'); });
  applyLook();
  const offlineSeconds = Math.min(8 * 60 * 60, Math.max(0, (Date.now() - (Number(state.lastSave) || Date.now())) / 1000));
  if (offlineSeconds > 10 && gracePerSecond() > 0) state.grace += offlineSeconds * gracePerSecond();
  render();
  setInterval(() => {
    const now = Date.now(); const elapsed = Math.min(2, (now - lastTick) / 1000); lastTick = now;
    const passive = gracePerSecond() * elapsed;
    if (passive > 0) { state.grace += passive; if (state.story >= 11) state.reflection = Math.min(99, state.reflection + passive / 200); }
    render();
  }, 1000);
  setInterval(save, 10000);
  window.addEventListener('beforeunload', save);
})();
