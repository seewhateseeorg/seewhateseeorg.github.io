'use strict';

const characterBank = [
  ['林','lín','木','木','左右','小鸟飞进了树林。'],
  ['明','míng','日','月','左右','打开灯，屋里变得明亮了。'],
  ['晴','qíng','日','青','左右','雨停了，天气转晴了。'],
  ['清','qīng','氵','青','左右','小河的水很清。'],
  ['情','qíng','忄','青','左右','今天我心情很好。'],
  ['请','qǐng','讠','青','左右','请把彩笔递给我。'],
  ['睛','jīng','目','青','左右','我用眼睛看见了彩虹。'],
  ['青','qīng','','','','雨后的青草绿油油的。'],
  ['轻','qīng','','','','小心点，轻轻把门关上。'],
  ['河','hé','氵','可','左右','小河从村子旁边流过。'],
  ['海','hǎi','氵','每','左右','我们一起去看海。'],
  ['湖','hú','氵','胡','左右','湖面上漂着一艘小船。'],
  ['洋','yáng','氵','羊','左右','这本书讲海洋里的小动物。'],
  ['洗','xǐ','氵','先','左右','吃饭前，我们先洗手。'],
  ['沙','shā','氵','少','左右','我用湿沙堆了一座城堡。'],
  ['休','xiū','亻','木','左右','跑累了，我们在树下休息。'],
  ['体','tǐ','亻','本','左右','体育课上，我们一起跳绳。'],
  ['好','hǎo','女','子','左右','老师，早上好！'],
  ['妈','mā','女','马','左右','妈妈给我讲了一个故事。'],
  ['吗','ma','口','马','左右','你想和我一起玩吗？'],
  ['问','wèn','门','口','包围','我想问老师一个问题。'],
  ['闪','shǎn','门','人','包围','夜空里的星星一闪一闪。'],
  ['回','huí','囗','口','包围','放学了，我们一起回家。'],
  ['苗','miáo','艹','田','上下','田里的小苗长高了。'],
  ['花','huā','艹','化','上下','春天到了，小花开了。'],
  ['草','cǎo','艹','早','上下','小羊在草地上吃草。'],
  ['尖','jiān','小','大','上下','我的铅笔尖尖的。'],
  ['从','cóng','人','人','左右','我们从教室走到操场。'],
  ['朋','péng','月','月','左右','我和朋友一起搭积木。'],
  ['中','zhōng','','','','我把小旗放在中间。'],
  ['中','zhòng','','','','我猜中了！'],
  ['鹅','é','我','鸟','左右','白鹅在池塘里游来游去。'],
  ['马','mǎ','','','','小马跟着妈妈跑。'],
  ['麻','má','','','','芝麻小小的，闻起来很香。'],
  ['木','mù','','','','我们一起搭积木吧！'],
  ['目','mù','','','','我的目光跟着小鸟移动。'],
  ['绿','lǜ','纟','录','左右','春天来了，小草变绿了。']
];

const byId = id => document.getElementById(id);
const partOne = byId('part-one');
const partTwo = byId('part-two');
const status = byId('maker-status');
const results = byId('maker-results');
const pinyinInput = byId('maker-pinyin');
const toneMarks = {'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4};

function pinyinKey(input) {
  const raw = input.trim().toLowerCase().replace(/u:|v/g,'ü').normalize('NFD');
  const suffix = raw.match(/[1-5]$/)?.[0];
  let tone = suffix ? Number(suffix) : 0;
  let syllable = '';
  for (const character of raw.replace(/[1-5]$/, '')) {
    if (toneMarks[character]) {
      if (!suffix) tone = toneMarks[character];
    } else {
      syllable += character;
    }
  }
  return {syllable:syllable.normalize('NFC'), tone};
}

function findByPinyin(query) {
  const wanted = pinyinKey(query);
  return characterBank.filter(entry => {
    const candidate = pinyinKey(entry[1]);
    return candidate.syllable === wanted.syllable && (!wanted.tone || (candidate.tone || 5) === wanted.tone);
  });
}

function findByParts(first, second) {
  return characterBank.filter(entry => entry[2] === first && entry[3] === second);
}

for (const [select, index] of [[partOne, 2], [partTwo, 3]]) {
  for (const glyph of new Set(characterBank.map(entry => entry[index]).filter(Boolean))) {
    const option = document.createElement('option');
    option.value = glyph;
    option.textContent = glyph;
    select.append(option);
  }
}
partOne.value = '木';
partTwo.value = '木';

function readSentence(sentence) {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== 'function') {
    status.textContent = '这个浏览器暂时无法朗读。';
    return;
  }
  const speech = new SpeechSynthesisUtterance(sentence);
  speech.lang = 'zh-CN';
  speech.rate = .8;
  const voice = window.speechSynthesis.getVoices().find(item => /^(zh[-_]cn|cmn)/i.test(item.lang));
  if (voice) speech.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

function renderCharacters(matches, emptyMessage) {
  status.textContent = matches.length ? '找到 ' + matches.length + ' 种结果' : emptyMessage;
  results.replaceChildren(...matches.map(([word,pinyin,first,second,layout,sentence]) => {
    const card = document.createElement('article');
    card.className = 'maker-card';
    const top = document.createElement('header');
    const ruby = document.createElement('ruby');
    ruby.textContent = word;
    const accent = document.createElement('rt');
    accent.textContent = pinyin;
    ruby.append(accent);
    const read = document.createElement('button');
    read.className = 'pill';
    read.type = 'button';
    read.textContent = '🔊';
    read.setAttribute('aria-label', '听例句：' + sentence);
    read.addEventListener('click', () => readSentence(sentence));
    top.append(ruby,read);
    if (layout) {
      const components = document.createElement('p');
      components.className = 'context';
      components.textContent = first + ' ＋ ' + second + ' · ' + layout + '结构';
      card.append(top,components);
    } else {
      card.append(top);
    }
    const example = document.createElement('p');
    example.textContent = sentence;
    card.append(example);
    return card;
  }));
}

function changeMethod(method) {
  const useParts = method === 'parts';
  byId('parts-form').hidden = !useParts;
  byId('pinyin-form').hidden = useParts;
  byId('use-parts').setAttribute('aria-pressed', String(useParts));
  byId('use-pinyin').setAttribute('aria-pressed', String(!useParts));
  results.replaceChildren();
  status.textContent = useParts ? '先试试木和木。' : '不写声调可以找多种读音，写声调就能缩小范围。';
  if (!useParts) pinyinInput.focus();
}

byId('use-parts').addEventListener('click', () => changeMethod('parts'));
byId('use-pinyin').addEventListener('click', () => changeMethod('pinyin'));
byId('parts-form').addEventListener('submit', event => {
  event.preventDefault();
  renderCharacters(findByParts(partOne.value, partTwo.value), '当前字库没有这个组合，换一个部件试试。');
});
byId('pinyin-form').addEventListener('submit', event => {
  event.preventDefault();
  renderCharacters(findByPinyin(pinyinInput.value), '当前字库没找到这个拼音，换一个试试。');
});
changeMethod('parts');
