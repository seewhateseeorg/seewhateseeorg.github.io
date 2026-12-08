'use strict';

const byId = id => document.getElementById(id);
const topicControl = byId('vocab-topic');
const search = byId('vocab-search');
const wordList = byId('vocab-words');
const feedback = byId('vocab-feedback');
const params = new URLSearchParams(window.location.search);
let selectedWord = '';

byId('vocab-total').textContent = vocabularyCount + ' / 1200 个词';
topicControl.add(new Option('全部场景', 'all'));
for (const topic of vocabularyTopics) {
  topicControl.add(new Option(topic.icon + ' ' + topic.title + ' · ' + topic.words.length, topic.id));
}
const requestedTopic = params.get('topic');
topicControl.value = vocabularyTopics.some(topic => topic.id === requestedTopic) ? requestedTopic : vocabularyTopics[0].id;
const from = params.get('from');
if (from === 'word-placement' || from === 'dialogue') {
  const practiceLink = byId('return-to-practice');
  const index = params.get('question');
  practiceLink.href = './chinese-growth-5.0.1.html?practice=' + from + '&question=' + encodeURIComponent(index || '0');
  practiceLink.textContent = '← 返回刚才的练习';
}

function speakVocabulary(text) {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== 'function') {
    feedback.textContent = '这个浏览器暂时无法朗读。';
    return;
  }
  feedback.textContent = '';
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = .78;
  const voice = speechSynthesis.getVoices().find(v => /^(zh[-_]cn|cmn)/i.test(v.lang));
  if (voice) utterance.voice = voice;
  utterance.onerror = event => {
    if (!['interrupted', 'canceled'].includes(event.error)) feedback.textContent = '请检查设备的普通话语音设置。';
  };
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function selectWord(word) {
  selectedWord = word;
  byId('vocab-current').textContent = word;
  byId('vocab-selected').hidden = false;
  for (const control of wordList.children) control.setAttribute('aria-pressed', String(control.textContent === word));
  speakVocabulary(word);
}

function renderWords() {
  const query = search.value.trim();
  const groups = topicControl.value === 'all' ? vocabularyTopics : vocabularyTopics.filter(topic => topic.id === topicControl.value);
  const words = groups.flatMap(topic => topic.words).filter(word => word.includes(query));
  wordList.replaceChildren(...words.map(word => {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'choice';
    control.textContent = word;
    control.setAttribute('aria-pressed', String(word === selectedWord));
    control.addEventListener('click', () => selectWord(word));
    return control;
  }));
  if (!words.includes(selectedWord)) {
    selectedWord = '';
    byId('vocab-selected').hidden = true;
  }
  byId('vocab-matches').textContent = words.length ? words.length + ' 个词' : '没有找到这个词。';
}

topicControl.addEventListener('change', () => {
  search.value = '';
  feedback.textContent = '';
  renderWords();
});
search.addEventListener('input', renderWords);
byId('vocab-repeat').addEventListener('click', () => speakVocabulary(selectedWord));
for (const control of document.querySelectorAll('[data-read]')) {
  control.addEventListener('click', () => speakVocabulary(control.dataset.read));
}
renderWords();
