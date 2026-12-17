const conversation = document.querySelector('#conversation');
const input = document.querySelector('#messageInput');
const status = document.querySelector('#status');
const orb = document.querySelector('#micButton');
const privacyDialog = document.querySelector('#privacyDialog');
let pendingTimer = null;

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'fr-FR';
  utterance.rate = 1.08;
  utterance.pitch = 0.75;
  window.speechSynthesis.speak(utterance);
}

function addMessage(text, type = 'assistant') {
  const el = document.createElement('div');
  el.className = `message ${type}`;
  el.textContent = text;
  conversation.appendChild(el);
  conversation.scrollTop = conversation.scrollHeight;
  saveConversation();
}

function saveConversation() {
  const messages = [...conversation.querySelectorAll('.message')].map(el => ({
    text: el.textContent,
    type: el.classList.contains('user') ? 'user' : 'assistant'
  }));
  localStorage.setItem('riddick-conversation', JSON.stringify(messages.slice(-40)));
}

function restoreConversation() {
  conversation.innerHTML = '';
  let saved;
  try { saved = JSON.parse(localStorage.getItem('riddick-conversation') || '[]'); } catch { saved = []; }
  if (!saved.length) {
    addMessage('Je suis Riddick. Dites-moi ce que vous voulez, ou écrivez-moi ici.');
    return;
  }
  saved.forEach(item => addMessage(item.text, item.type));
}

function respond(text) {
  const message = text.trim();
  if (!message) return;
  addMessage(message, 'user');
  input.value = '';
  let reply;
  const lower = message.toLowerCase();

  if (/bonjour|bonsoir|salut/.test(lower)) reply = 'Bonjour. Riddick est prêt.';
  else if (/heure/.test(lower)) reply = `Il est ${new Intl.DateTimeFormat('fr-FR', {hour:'2-digit', minute:'2-digit'}).format(new Date())}.`;
  else if (/date|jour/.test(lower)) reply = `Nous sommes le ${new Intl.DateTimeFormat('fr-FR', {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(new Date())}.`;
  else if (/briefing/.test(lower)) reply = `Briefing du jour : choisissez une priorité, gardez la prochaine tâche visible, puis faites une courte pause à midi.`;
  else if (/^(note|prendre note|enregistre|ajoute une note)/.test(lower)) {
    const note = message.replace(/^(note|prendre note|enregistre|ajoute une note)\s*:?\s*/i, '').trim();
    if (note) {
      const notes = JSON.parse(localStorage.getItem('riddick-notes') || '[]');
      notes.push({ text: note, date: new Date().toISOString() });
      localStorage.setItem('riddick-notes', JSON.stringify(notes));
      reply = 'Note enregistrée sur cet appareil.';
    } else reply = 'Qu’est-ce que je dois noter ?';
  }
  else if (/mes notes|liste.*notes|montre.*notes/.test(lower)) {
    const notes = JSON.parse(localStorage.getItem('riddick-notes') || '[]');
    reply = notes.length
      ? `Vos notes : ${notes.slice(-5).map((item, i) => `${i + 1}. ${item.text}`).join(' ')}`
      : 'Vous n’avez aucune note enregistrée.';
  }
  else if (/timer|minuteur|dans 5 minutes/.test(lower)) {
    startTimer(5);
    reply = 'Timer de cinq minutes lancé.';
  }
  else if (/raccourci/.test(lower)) reply = 'Je peux ouvrir un Raccourci iPhone nommé Riddick. Créez-le dans l’app Raccourcis, puis dites « ouvrir Raccourci ».';
  else if (/aide|quoi faire|capable/.test(lower)) reply = 'Je peux discuter, lire vos messages à voix haute et vous donner l’heure, la date ou un briefing. Cette version privée ne touche ni à vos finances ni à vos photos.';
  else reply = 'Je vous écoute. Pour l’instant, je suis une version locale légère : je peux répondre aux commandes simples et garder la conversation sur cet appareil.';

  window.setTimeout(() => {
    addMessage(reply);
    speak(reply);
  }, 220);
}

function startTimer(minutes) {
  if (pendingTimer) window.clearTimeout(pendingTimer);
  pendingTimer = window.setTimeout(() => {
    addMessage('Timer terminé.');
    speak('Timer terminé.');
  }, minutes * 60 * 1000);
}

function openShortcut() {
  const text = encodeURIComponent(input.value.trim());
  const url = `shortcuts://run-shortcut?name=Riddick&input=text&text=${text}`;
  window.location.href = url;
}

document.querySelector('#sendButton').addEventListener('click', () => respond(input.value));
input.addEventListener('keydown', event => { if (event.key === 'Enter') respond(input.value); });
document.querySelector('#briefingButton').addEventListener('click', () => respond('Fais-moi mon briefing du jour'));
document.querySelector('#noteButton').addEventListener('click', () => {
  input.value = 'Prendre note : ';
  input.focus();
});
document.querySelector('#timerButton').addEventListener('click', () => respond('Lance un timer de cinq minutes'));
document.querySelector('#shortcutButton').addEventListener('click', openShortcut);
document.querySelector('#clearButton').addEventListener('click', () => { conversation.innerHTML = ''; addMessage('Conversation effacée.'); });
document.querySelector('#privacyButton').addEventListener('click', () => privacyDialog.showModal());

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = 'fr-FR';
  recognition.intermediateResults = false;
  recognition.continuous = false;
  recognition.onstart = () => { orb.classList.add('listening'); status.textContent = 'Je vous écoute…'; };
  recognition.onend = () => { orb.classList.remove('listening'); status.textContent = 'Touchez pour parler'; };
  recognition.onerror = () => { status.textContent = 'Micro indisponible'; };
  recognition.onresult = event => respond(event.results[0][0].transcript);
  orb.addEventListener('click', () => recognition.start());
} else {
  status.textContent = 'Micro non disponible — écrivez ici';
  orb.addEventListener('click', () => input.focus());
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
restoreConversation();
