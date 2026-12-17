const conversation = document.querySelector('#conversation');
const input = document.querySelector('#messageInput');
const status = document.querySelector('#status');
const orb = document.querySelector('#micButton');
const privacyDialog = document.querySelector('#privacyDialog');

function addMessage(text, type = 'assistant') {
  const el = document.createElement('div');
  el.className = `message ${type}`;
  el.textContent = text;
  conversation.appendChild(el);
  conversation.scrollTop = conversation.scrollHeight;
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
  else if (/briefing/.test(lower)) reply = `Briefing du jour : prenez une minute pour définir une priorité, vérifiez votre prochaine tâche, puis faites une courte pause à midi. Aucun lien externe n’a été consulté.`;
  else if (/aide|quoi faire|capable/.test(lower)) reply = 'Je peux discuter, lire vos messages à voix haute et vous donner l’heure, la date ou un briefing. Cette version privée ne touche ni à vos finances ni à vos photos.';
  else reply = 'Je vous écoute. Pour l’instant, je suis une version locale légère : je peux répondre aux commandes simples et garder la conversation sur cet appareil.';

  window.setTimeout(() => addMessage(reply), 220);
}

document.querySelector('#sendButton').addEventListener('click', () => respond(input.value));
input.addEventListener('keydown', event => { if (event.key === 'Enter') respond(input.value); });
document.querySelector('#briefingButton').addEventListener('click', () => respond('Fais-moi mon briefing du jour'));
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
