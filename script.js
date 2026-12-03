'use strict';
// Each vocabulary item: Malay, English, example in Malay, example in English.
const levels = [
 {id:'beginner', name:'Beginner', rank:'LEVEL 01', icon:'🌱', tint:'#e1f2d8', description:'Start with everyday words, greetings and simple phrases.', lessons:[
  {name:'Greetings & Politeness',icon:'👋',tip:'Selamat is commonly used in greetings. Terima kasih means thank you.',words:[['Selamat pagi','Good morning','Selamat pagi, cikgu.','Good morning, teacher.'],['Apa khabar?','How are you?','Hai, apa khabar?','Hi, how are you?'],['Terima kasih','Thank you','Terima kasih atas bantuan anda.','Thank you for your help.'],['Sama-sama','You’re welcome','Sama-sama, kawan.','You’re welcome, friend.'],['Maaf','Sorry','Maaf, saya lewat.','Sorry, I am late.']]},
  {name:'Numbers & Colours',icon:'🔢',tip:'Malay numbers do not change according to gender. Satu, dua and tiga mean one, two and three.',words:[['Satu','One','Saya ada satu buku.','I have one book.'],['Dua','Two','Saya ada dua pensel.','I have two pencils.'],['Tiga','Three','Ada tiga kerusi.','There are three chairs.'],['Merah','Red','Baju itu merah.','That shirt is red.'],['Biru','Blue','Langit berwarna biru.','The sky is blue.']]},
  {name:'Everyday Essentials',icon:'☕',tip:'Saya means I or me. Use it when talking about yourself.',words:[['Air','Water','Saya mahu air.','I want water.'],['Nasi','Cooked rice','Saya makan nasi.','I eat rice.'],['Rumah','House','Ini rumah saya.','This is my house.'],['Kawan','Friend','Dia kawan saya.','He or she is my friend.'],['Buku','Book','Ini buku saya.','This is my book.']]}
 ]},
 {id:'intermediate',name:'Intermediate',rank:'LEVEL 02',icon:'🧭',tint:'#ffedc2',description:'Build sentences and communicate in real-life situations.',lessons:[
  {name:'Food & Ordering',icon:'🍜',tip:'Use boleh (can/may) and tolong (please/help) to make polite requests.',words:[['Berapa harganya?','How much does it cost?','Berapa harganya, encik?','How much does it cost, sir?'],['Saya mahu memesan','I would like to order','Saya mahu memesan nasi goreng.','I would like to order fried rice.'],['Tidak pedas','Not spicy','Saya mahu makanan yang tidak pedas.','I want food that is not spicy.'],['Sedap','Delicious','Makanan ini sedap.','This food is delicious.'],['Boleh saya bayar?','May I pay?','Boleh saya bayar sekarang?','May I pay now?']]},
  {name:'Directions & Travel',icon:'🚌',tip:'Di mana means where. Ke mana asks where someone is going.',words:[['Di mana','Where','Di mana tandas?','Where is the toilet?'],['Belok kiri','Turn left','Belok kiri di simpang itu.','Turn left at that junction.'],['Belok kanan','Turn right','Belok kanan selepas kedai.','Turn right after the shop.'],['Jalan terus','Go straight','Jalan terus hingga ke stesen.','Go straight until you reach the station.'],['Stesen bas','Bus station','Di mana stesen bas?','Where is the bus station?']]},
  {name:'Daily Conversations',icon:'💬',tip:'Malay often uses time words rather than changing the verb: sudah = already, akan = will.',words:[['Saya sedang belajar','I am studying','Saya sedang belajar Bahasa Melayu.','I am studying Malay.'],['Saya sudah makan','I have eaten','Saya sudah makan tengah hari.','I have had lunch.'],['Saya akan datang','I will come','Saya akan datang esok.','I will come tomorrow.'],['Pukul berapa?','What time?','Pukul berapa kelas bermula?','What time does class begin?'],['Saya tidak faham','I do not understand','Maaf, saya tidak faham.','Sorry, I do not understand.']]}
 ]},
 {id:'advanced',name:'Advanced',rank:'LEVEL 03',icon:'🏆',tint:'#e7e4fa',description:'Express opinions, use formal Malay and explore idioms.',lessons:[
  {name:'Opinions & Connectors',icon:'🧠',tip:'Connectors help you explain reasons, contrast ideas and draw conclusions.',words:[['Pada pendapat saya','In my opinion','Pada pendapat saya, pendidikan sangat penting.','In my opinion, education is very important.'],['Walaupun','Although','Walaupun penat, dia tetap belajar.','Although tired, he or she keeps studying.'],['Oleh itu','Therefore','Hujan lebat. Oleh itu, kami tidak keluar.','It is raining heavily. Therefore, we are not going out.'],['Selain itu','In addition','Selain itu, kita perlu menjaga kesihatan.','In addition, we need to take care of our health.'],['Sehubungan dengan itu','In that connection','Sehubungan dengan itu, mesyuarat akan diadakan.','In that connection, a meeting will be held.']]},
  {name:'Formal Malay',icon:'✉️',tip:'Formal expressions are useful for work, university and official correspondence.',words:[['Kerjasama','Cooperation','Kerjasama anda amat dihargai.','Your cooperation is greatly appreciated.'],['Permohonan','Application or request','Permohonan itu telah diterima.','The application has been received.'],['Maklum balas','Feedback','Kami menantikan maklum balas anda.','We look forward to your feedback.'],['Tanggungjawab','Responsibility','Ini tanggungjawab kita bersama.','This is our shared responsibility.'],['Sukacita dimaklumkan','We are pleased to inform you','Sukacita dimaklumkan bahawa program itu diluluskan.','We are pleased to inform you that the programme has been approved.']]},
  {name:'Malay Idioms & Proverbs',icon:'📚',tip:'Idioms are often figurative. Learn their intended meaning rather than translating each word literally.',words:[['Ringan tulang','Helpful and hardworking','Ali ringan tulang ketika membantu keluarganya.','Ali is helpful and hardworking when helping his family.'],['Buah tangan','A gift brought back from a trip or visit','Dia membawa buah tangan dari Melaka.','He or she brought a gift back from Melaka.'],['Ambil berat','To care or show concern','Ibu selalu mengambil berat tentang kami.','Mother always cares about us.'],['Bagai aur dengan tebing','Mutual support and cooperation','Penduduk kampung bagai aur dengan tebing.','The villagers support one another.'],['Sedikit-sedikit, lama-lama menjadi bukit','Small efforts accumulate over time','Simpan wang setiap hari; sedikit-sedikit, lama-lama menjadi bukit.','Save money every day; small efforts accumulate over time.']]}
 ]}
];

// Additional sentence material, grouped by the nine lessons.
const sentenceBank = [
 [
  [
   "Saya berasal dari Jepun.",
   "I am from Japan.",
   "berasal",
   [
    "Saya dari Jepun."
   ]
  ],
  [
   "Selamat malam, ibu.",
   "Good night, mother.",
   "malam",
   [
    "Selamat malam, emak."
   ]
  ],
  [
   "Nama saya Amir.",
   "My name is Amir.",
   "Nama",
   [
    "Nama saya ialah Amir."
   ]
  ],
  [
   "Maaf, saya tidak tahu.",
   "Sorry, I do not know.",
   "Maaf",
   [
    "Maaf, saya tak tahu."
   ]
  ],
  [
   "Terima kasih kerana datang.",
   "Thank you for coming.",
   "kerana",
   [
    "Terima kasih sebab datang."
   ]
  ]
 ],
 [
  [
   "Saya ada empat buku.",
   "I have four books.",
   "empat",
   [
    "Saya mempunyai empat buku."
   ]
  ],
  [
   "Kasut saya berwarna hitam.",
   "My shoes are black.",
   "hitam",
   [
    "Kasut saya hitam."
   ]
  ],
  [
   "Ada lima orang murid.",
   "There are five students.",
   "lima",
   [
    "Terdapat lima orang murid."
   ]
  ],
  [
   "Beg itu berwarna hijau.",
   "That bag is green.",
   "hijau",
   [
    "Beg itu hijau."
   ]
  ],
  [
   "Saya mahu dua biji epal.",
   "I want two apples.",
   "dua",
   [
    "Saya hendak dua biji epal.",
    "Saya nak dua biji epal."
   ]
  ]
 ],
 [
  [
   "Saya minum air setiap hari.",
   "I drink water every day.",
   "minum",
   []
  ],
  [
   "Ibu saya memasak nasi.",
   "My mother cooks rice.",
   "memasak",
   [
    "Ibu saya masak nasi.",
    "Emak saya memasak nasi."
   ]
  ],
  [
   "Dia membaca buku di rumah.",
   "He reads a book at home.",
   "membaca",
   [
    "Dia membaca sebuah buku di rumah.",
    "Dia baca buku di rumah."
   ]
  ],
  [
   "Kami pergi ke sekolah.",
   "We go to school.",
   "sekolah",
   [
    "Kami ke sekolah."
   ]
  ],
  [
   "Saya suka kucing.",
   "I like cats.",
   "suka",
   []
  ]
 ],
 [
  [
   "Boleh saya lihat menu?",
   "May I see the menu?",
   "menu",
   [
    "Bolehkah saya melihat menu?",
    "Boleh saya melihat menu?"
   ]
  ],
  [
   "Saya mahu segelas air suam.",
   "I would like a glass of warm water.",
   "segelas",
   [
    "Saya hendak segelas air suam.",
    "Saya ingin segelas air suam.",
    "Saya nak segelas air suam."
   ]
  ],
  [
   "Tolong jangan letak cili.",
   "Please do not add chili.",
   "jangan",
   [
    "Tolong jangan masukkan cili."
   ]
  ],
  [
   "Adakah makanan ini halal?",
   "Is this food halal?",
   "halal",
   [
    "Makanan ini halal ke?",
    "Makanan ini halal?"
   ]
  ],
  [
   "Kami mahu membayar secara tunai.",
   "We would like to pay in cash.",
   "tunai",
   [
    "Kami mahu bayar secara tunai.",
    "Kami hendak membayar secara tunai."
   ]
  ]
 ],
 [
  [
   "Berapa jauh stesen kereta api?",
   "How far is the train station?",
   "jauh",
   [
    "Sejauh manakah stesen kereta api?"
   ]
  ],
  [
   "Saya hendak pergi ke lapangan terbang.",
   "I want to go to the airport.",
   "lapangan terbang",
   [
    "Saya mahu pergi ke lapangan terbang.",
    "Saya nak pergi ke lapangan terbang."
   ]
  ],
  [
   "Kedai itu di sebelah bank.",
   "The shop is next to the bank.",
   "sebelah",
   [
    "Kedai itu terletak di sebelah bank."
   ]
  ],
  [
   "Tolong berhenti di sini.",
   "Please stop here.",
   "berhenti",
   [
    "Sila berhenti di sini."
   ]
  ],
  [
   "Bas akan tiba dalam sepuluh minit.",
   "The bus will arrive in ten minutes.",
   "tiba",
   [
    "Bas akan sampai dalam sepuluh minit.",
    "Bas akan tiba dalam 10 minit."
   ]
  ]
 ],
 [
  [
   "Saya belum menyiapkan kerja rumah.",
   "I have not finished my homework.",
   "belum",
   [
    "Saya belum siapkan kerja rumah."
   ]
  ],
  [
   "Kami sedang menunggu bas.",
   "We are waiting for the bus.",
   "sedang",
   [
    "Kami tengah menunggu bas."
   ]
  ],
  [
   "Semalam saya pergi ke pasar.",
   "Yesterday I went to the market.",
   "Semalam",
   [
    "Saya pergi ke pasar semalam."
   ]
  ],
  [
   "Boleh anda ulang sekali lagi?",
   "Could you repeat that once more?",
   "ulang",
   [
    "Bolehkah anda mengulanginya sekali lagi?",
    "Boleh awak ulang sekali lagi?"
   ]
  ],
  [
   "Saya akan menghubungi anda petang ini.",
   "I will contact you this afternoon.",
   "petang",
   [
    "Saya akan menghubungi awak petang ini.",
    "Saya akan hubungi anda petang ini."
   ]
  ]
 ],
 [
  [
   "Walaupun hujan lebat, kami tetap pergi ke kelas.",
   "Although it was raining heavily, we still went to class.",
   "Walaupun",
   [
    "Meskipun hujan lebat, kami tetap pergi ke kelas."
   ]
  ],
  [
   "Pada pendapat saya, membaca dapat menambah ilmu.",
   "In my opinion, reading can increase knowledge.",
   "pendapat",
   [
    "Pada pandangan saya, membaca dapat menambah ilmu."
   ]
  ],
  [
   "Dia tidak sihat. Oleh itu, dia berehat di rumah.",
   "He is unwell. Therefore, he rests at home.",
   "Oleh itu",
   [
    "Dia tidak sihat. Oleh sebab itu, dia berehat di rumah."
   ]
  ],
  [
   "Selain itu, kita perlu menghormati orang lain.",
   "In addition, we need to respect other people.",
   "menghormati",
   [
    "Di samping itu, kita perlu menghormati orang lain."
   ]
  ],
  [
   "Jika kita berusaha, kita boleh mencapai kejayaan.",
   "If we make an effort, we can achieve success.",
   "Jika",
   [
    "Sekiranya kita berusaha, kita boleh mencapai kejayaan."
   ]
  ]
 ],
 [
  [
   "Kami memohon maaf atas kelewatan tersebut.",
   "We apologize for the delay.",
   "kelewatan",
   [
    "Kami meminta maaf atas kelewatan tersebut.",
    "Kami memohon maaf atas kelewatan itu."
   ]
  ],
  [
   "Sila hantar dokumen sebelum hari Jumaat.",
   "Please submit the document before Friday.",
   "sebelum",
   [
    "Sila serahkan dokumen sebelum hari Jumaat."
   ]
  ],
  [
   "Pihak kami telah menerima permohonan anda.",
   "We have received your application.",
   "permohonan",
   [
    "Kami telah menerima permohonan anda.",
    "Kami sudah menerima permohonan anda."
   ]
  ],
  [
   "Mesyuarat itu akan diadakan pada hari Isnin.",
   "The meeting will be held on Monday.",
   "diadakan",
   [
    "Mesyuarat tersebut akan diadakan pada hari Isnin."
   ]
  ],
  [
   "Terima kasih atas kerjasama yang diberikan.",
   "Thank you for the cooperation provided.",
   "kerjasama",
   [
    "Terima kasih atas kerjasama anda."
   ]
  ]
 ],
 [
  [
   "Aina ringan tulang dan suka membantu jirannya.",
   "Aina is hardworking and likes helping her neighbours. (Use ringan tulang.)",
   "ringan tulang",
   [
    "Aina ringan tulang dan suka menolong jirannya."
   ]
  ],
  [
   "Ayah membawa buah tangan dari Sabah.",
   "Father brought a gift back from Sabah. (Use buah tangan.)",
   "buah tangan",
   [
    "Bapa membawa buah tangan dari Sabah."
   ]
  ],
  [
   "Guru itu mengambil berat tentang murid-muridnya.",
   "That teacher cares about the students. (Use mengambil berat.)",
   "mengambil berat",
   [
    "Cikgu itu mengambil berat tentang murid-muridnya."
   ]
  ],
  [
   "Mereka bekerjasama bagai aur dengan tebing.",
   "They work together in mutual support. (Use bagai aur dengan tebing.)",
   "bagai aur dengan tebing",
   [
    "Mereka bekerjasama seperti aur dengan tebing."
   ]
  ],
  [
   "Kita perlu bersabar kerana usaha kecil membawa hasil yang besar.",
   "We need to be patient because small efforts bring big results.",
   "bersabar",
   [
    "Kita harus bersabar kerana usaha kecil membawa hasil yang besar."
   ]
  ]
 ]
];
const QUIZ_SIZE = 25;
const PASS_SCORE = 20;
const app = document.querySelector('#app');
const storageKey = 'malayquest-v3';
const readStore = (key, fallback) => { try {return JSON.parse(localStorage.getItem(key)) ?? fallback;} catch {return fallback;} };
const writeStore = (key, value) => {try {localStorage.setItem(key, JSON.stringify(value));return true;} catch {return false;}};
const guestKey='malayquest-v4-guest';
let activeUser=null, saved={}, drafts={}, learningDays={};
function loadGuest(){const data=readStore(guestKey,null);saved=data?.scores||readStore(storageKey,{});drafts=data?.drafts||{};learningDays=data?.activityDays||{};}
loadGuest();
let currentLevel=0, currentLesson=0, cardIndex=0, quiz=null, toastTimer;
const lessonKey=(l,i)=>`${levels[l].id}-${i}`;
const best=(l,i)=>Math.min(QUIZ_SIZE,Math.max(0,Number(saved[lessonKey(l,i)])||0));
const completed=(l)=>levels[l].lessons.filter((_,i)=>best(l,i)>=PASS_SCORE).length;
const allCompleted=()=>levels.reduce((n,_,l)=>n+completed(l),0);
const xp=()=>levels.reduce((n,lv,l)=>n+lv.lessons.reduce((s,_,i)=>s+best(l,i)*10,0),0);
const bar=(p)=>`<div class="meter" role="progressbar" aria-label="Progress" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p}%"></span></div>`;
const btn=(label,action,cls='primary',extra='')=>`<button type="button" class="${cls}" data-action="${action}" ${extra}>${label}</button>`;
function toast(message){const t=document.querySelector('#toast');t.textContent=message;t.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('visible'),3500);}
function save(debounce=false,reset=false){
 if(activeUser){queueCloudSave(reset,debounce);}else if(!writeStore(guestKey,{scores:saved,drafts,activityDays:learningDays}))toast('Guest progress could not be stored in this browser.');
 document.querySelector('#xp').textContent=xp();updateStreakHeader();
}
function saveDraft(debounce=false){if(!quiz)return;drafts[lessonKey(currentLevel,currentLesson)]=quiz;save(debounce);}
function show(html,page='learn',focus=true){if(['learn','practice'].includes(page)&&learningBlocked()){maintenancePage();return;}if(page!=='admin')clearAdminView();app.innerHTML=html;document.querySelector('#xp').textContent=xp();updateStreakHeader();updateNotifications();document.querySelectorAll('.nav').forEach(b=>{b.classList.toggle('active',b.dataset.page===page);if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});if(focus){window.scrollTo(0,0);app.focus({preventScroll:true});}}
function levelCards(){return `<div class="cards">${levels.map((lv,l)=>`<article class="card level-card" style="--tint:${lv.tint}"><div class="level-top"><span class="level-icon" aria-hidden="true">${lv.icon}</span><span class="tag">${lv.rank}</span></div><h3>${lv.name}</h3><p>${lv.description}</p><div class="meta">3 lessons · 75 quiz questions</div>${bar(Math.round(completed(l)/3*100))}<div class="meta">${completed(l)} of 3 lessons mastered</div>${btn(completed(l)===3?'Review level →':completed(l)?'Continue learning →':'Explore level →',`level:${l}`)}</article>`).join('')}</div>`;}
function home(){show(`<section class="hero"><div><span class="eyebrow">✦ YOUR LANGUAGE ADVENTURE</span><h1>Speak Malay.<br><em>Connect more.</em></h1><p>Discover Bahasa Melayu through bite-sized lessons, everyday conversations and interactive quizzes. Start from zero, learn at your own pace.</p>${btn('Start learning →','continue')} ${btn('Start a quiz →','practice','secondary hero-quiz')}</div><div class="hero-art" aria-hidden="true"><div class="orbit"><div class="word-card"><small>WORD OF WELCOME</small><b>Selamat datang!</b><small>Welcome!</small></div></div><div class="float one">🇲🇾 Bahasa Melayu</div><div class="float two">✦ Learn · Practice · Grow</div></div></section><section><div class="section-head"><div><span class="eyebrow">THE LEARNING PATH</span><h2>Choose your level</h2><p>Three levels, nine lessons, 225 interactive questions.</p></div></div>${levelCards()}</section><div class="feature-strip"><div><b>01 / Learn by example</b><p>Malay words with English meanings and sample sentences.</p></div><div><b>02 / Practice actively</b><p>Flashcards, pronunciation and instant quiz feedback.</p></div><div><b>03 / Track your progress</b><p>Earn XP and master lessons at your own pace.</p></div></div>`,'home');}
function learn(){show(`<div class="page-head"><span class="eyebrow">LEARNING PATH</span><h1>Choose your level</h1><p>All levels are open. Start with the one that suits your ability.</p></div>${levelCards()}`);}
function level(l){currentLevel=l;const lv=levels[l];show(`${btn('← All levels','learn','back')}<div class="page-head"><span class="eyebrow">${lv.rank}</span><h1>${lv.icon} ${lv.name}</h1><p>${lv.description}</p></div>${lv.lessons.map((ls,i)=>`<article class="card lesson-row"><span class="level-icon" style="--tint:${lv.tint}" aria-hidden="true">${ls.icon}</span><div><h3>${i+1}. ${ls.name}</h3><p>5 words & phrases · 25 quiz questions · ${best(l,i)>=PASS_SCORE?'Mastered ✓':`Best score: ${best(l,i)}/${QUIZ_SIZE}`}</p></div><div class="lesson-buttons">${btn(best(l,i)>=PASS_SCORE?'Review →':'Start lesson →',`lesson:${i}`)}${btn(drafts[lessonKey(l,i)]?'Resume quiz →':'Start quiz →',`quickQuiz:${l}:${i}`,'secondary')}</div></article>`).join('')}`);}
function study(){const lv=levels[currentLevel],ls=lv.lessons[currentLesson],w=ls.words[cardIndex];show(`${btn('← '+lv.name,`level:${currentLevel}`,'back')}<div class="page-head"><span class="eyebrow">${lv.rank} / LESSON ${currentLesson+1}</span><h1>${ls.name}</h1><p>Read the Malay phrase, its meaning and the example sentence.</p></div><div class="lesson-layout"><div><article class="card study-card"><span class="eyebrow">FLASHCARD ${cardIndex+1} OF ${ls.words.length}</span><h2 lang="ms">${w[0]}</h2><div class="meaning">${w[1]}</div>${btn('🎙 Practice speaking','mic','secondary mic-button')}<p id="micStatus" class="meta" aria-live="polite"></p><div class="example"><b lang="ms">${w[2]}</b><p>${w[3]}</p></div></article>${bar(Math.round((cardIndex+1)/ls.words.length*100))}<div class="actions">${btn('← Previous','prev','secondary',cardIndex===0?'disabled':'')}${cardIndex<ls.words.length-1?btn('Next word →','next'):btn('Start quiz →','quiz')}</div></div><aside class="card side"><h3>Learning tip</h3><p>${ls.tip}</p><h3>Vocabulary</h3><ul class="word-list">${ls.words.map(v=>`<li><b lang="ms">${v[0]}</b><span>${v[1]}</span></li>`).join('')}</ul>${btn('Go to quiz →','quiz','secondary')}</aside></div><article class="card sentence-study"><h3>Extra sentence practice</h3><p>Read these sentences before trying the expanded quiz.</p>${sentenceBank[currentLevel*3+currentLesson].map(([ms,en])=>`<div class="review-row"><b lang="ms">${escapeHTML(ms)}</b><p>${escapeHTML(en)}</p></div>`).join('')}</article>`);}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function practice(){show(`<div class="page-head"><span class="eyebrow">INTERACTIVE PRACTICE</span><h1>Test your Malay</h1><p>Choose any topic. Choose answers, translate sentences, fill in blanks or arrange words into sentences. No lesson required.</p></div>${levels.map((lv,l)=>`<section class="practice-level"><div class="section-head"><div><span class="eyebrow">${lv.rank}</span><h2>${lv.icon} ${lv.name}</h2></div></div><div class="cards">${lv.lessons.map((ls,i)=>`<article class="card level-card" style="--tint:${lv.tint}"><span class="level-icon">${ls.icon}</span><h3>${ls.name}</h3><p>25 questions · vocabulary, sentences & word order</p><div class="meta">Best score: ${best(l,i)}/${QUIZ_SIZE}</div>${btn(drafts[lessonKey(l,i)]?'Resume quiz →':'Start quiz →',`quickQuiz:${l}:${i}`)}</article>`).join('')}</div></section>`).join('')}`,'practice');}
const normalizeAnswer = value => String(value).normalize('NFKC').toLocaleLowerCase('ms').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function buildQuestions(l,i){
  const words=levels[l].lessons[i].words, extra=sentenceBank[l*3+i];
  const choices=(correct,other)=>shuffle([correct,...shuffle([...new Set(other.filter(x=>normalizeAnswer(x)!==normalizeAnswer(correct)))]).slice(0,3)]);
  const hintFor=value=>value.split(/\s+/).map(part=>part[0]+'…').join(' ');
  const vocabulary=words.map((w,j)=>({type:'choice',label:'VOCABULARY',prompt:j%2===0?`What does “${w[0]}” mean?`:`Which Malay phrase means “${w[1]}”?`,audioText:w[0],preAudio:j%2===0,correct:w[j%2===0?1:0],options:choices(w[j%2===0?1:0],words.map(v=>v[j%2===0?1:0])),explanation:`${w[0]} = ${w[1]}`}));
  const meaning=words.map(w=>({type:'choice',label:'SENTENCE MEANING',prompt:`Choose the English meaning: “${w[2]}”`,audioText:w[2],preAudio:true,correct:w[3],options:choices(w[3],words.map(v=>v[3])),explanation:`${w[2]} = ${w[3]}`}));
  const translation=extra.map(([ms,en,blank,alternatives])=>({type:'typing',label:'TRANSLATE THE SENTENCE',prompt:`Translate into Malay: “${en}”`,audioText:ms,correct:ms,alternatives,explanation:`${ms} = ${en}`,hint:hintFor(ms)}));
  const order=words.map(w=>{const tokens=w[2].replace(/[.,!?;:]/g,'').split(/\s+/);let scrambled=shuffle(tokens);if(scrambled.join(' ')===tokens.join(' '))scrambled=[...tokens.slice(1),tokens[0]];return {type:'order',label:'ARRANGE THE WORDS',prompt:`Build the Malay sentence: “${w[3]}”`,audioText:w[2],correct:w[2],tokens:scrambled,explanation:`${w[2]} = ${w[3]}`};});
  const fill=extra.map(([ms,en,blank])=>({type:'typing',label:'FILL IN THE BLANK',prompt:`Complete the Malay sentence: ${ms.replace(blank,'_____')} (${en})`,audioText:ms,correct:blank,explanation:`${ms} = ${en}`,hint:hintFor(blank)}));
  // Each section progresses from recognition to production; shuffle within sections.
  return [vocabulary,meaning,fill,order,translation].flatMap(shuffle);
}
function startQuiz(fresh=false){if(learningBlocked()){maintenancePage();return;}const old=drafts[lessonKey(currentLevel,currentLesson)];if(!fresh&&old?.questions?.length===QUIZ_SIZE){quiz=old;renderQuiz(true);return;}quiz={index:0,score:0,selected:null,typed:'',ordered:[],checked:false,isCorrect:false,history:[],questions:buildQuestions(currentLevel,currentLesson)};saveDraft();renderQuiz(true);}
function renderQuiz(focus=false){
  const q=quiz.questions[quiz.index],answered=quiz.checked;
  const ready=q.type==='typing'?quiz.typed.trim().length>0:q.type==='order'?quiz.ordered.length===q.tokens.length:quiz.selected!==null;
  let options;
  if(q.type==='choice')options=`<div role="group" aria-label="Answer choices">${q.options.map((o,i)=>`<button type="button" class="option ${answered&&o===q.correct?'correct':answered&&i===quiz.selected?'wrong':!answered&&i===quiz.selected?'selected':''}" data-action="answer:${i}" aria-pressed="${i===quiz.selected}" ${answered?'disabled':''}><span class="letter">${'ABCD'[i]}</span><span>${escapeHTML(o)}</span>${answered&&o===q.correct?' ✓':answered&&i===quiz.selected?' ✕':''}</button>`).join('')}</div>`;
  else if(q.type==='order')options=`<p class="answer-label">Tap each word in the correct order.</p><div class="word-build ${answered?(quiz.isCorrect?'correct':'wrong'):''}" aria-label="Your sentence" aria-live="polite">${quiz.ordered.length?quiz.ordered.map((j,k)=>btn(escapeHTML(q.tokens[j]),`removeWord:${k}`,'word-chip',answered?'disabled':`aria-label="Remove word ${escapeHTML(q.tokens[j])}"`)).join(''):'<span class="meta">Your sentence will appear here…</span>'}</div><div class="word-bank" aria-label="Available words">${q.tokens.map((word,j)=>btn(escapeHTML(word),`addWord:${j}`,'word-chip',answered||quiz.ordered.includes(j)?'disabled':'')).join('')}</div>${answered?'':btn('Clear sentence','clearWords','secondary clear-words')}<p class="meta typing-note">Tap a word in your sentence to remove it.</p>`;
  else options=`<label class="answer-label" for="typedAnswer">${q.label==='FILL IN THE BLANK'?'Missing word or phrase':'Your answer in Malay'}</label><input class="answer-input ${answered?(quiz.isCorrect?'correct':'wrong'):''}" id="typedAnswer" type="text" maxlength="500" autocomplete="off" spellcheck="false" placeholder="Type your answer here…" value="${escapeHTML(quiz.typed)}" ${answered?'readonly':''}><p class="meta typing-note">Capital letters and punctuation do not matter. Use the vocabulary and wording taught in the lesson.</p>${answered?'':`<details class="hint"><summary>Need a hint?</summary><p>${escapeHTML(q.hint)}</p></details>`}`;
  show(`<div class="quiz">${btn('← All practice topics','practice','back')}<div class="page-head"><span class="eyebrow">KNOWLEDGE CHECK · ${levels[currentLevel].name}</span><h1>${levels[currentLevel].lessons[currentLesson].name}</h1><p>Question ${quiz.index+1} of ${quiz.questions.length} · Score ${quiz.score}/${quiz.questions.length}</p></div>${bar(Math.round((quiz.index+(answered?1:0))/quiz.questions.length*100))}<article class="card quiz-card"><span class="tag">${q.label}</span><h2>${escapeHTML(q.prompt)}</h2><div class="report-action">${btn('Report this question','reportQuestion','secondary')}</div><form id="quizForm">${options}${answered?`<div class="feedback ${quiz.isCorrect?'':'bad'}" role="status"><b>${quiz.isCorrect?'Correct! Well done.':'Not quite — keep practicing!'}</b><p>Model answer: ${escapeHTML(q.correct)}</p><p>${escapeHTML(q.explanation)}</p>${q.alternatives?.length?`<p>Also accepted: ${escapeHTML(q.alternatives.join(' / '))}</p>`:''}</div><div class="actions">${btn(quiz.index===quiz.questions.length-1?'See results →':'Next question →','nextQuestion')}</div>`:`<div class="actions"><button type="submit" class="primary" id="checkAnswer" ${ready?'':'disabled'}>Check answer →</button></div>`}</form></article></div>`,'practice',focus);
}
function answer(i){if(!quiz||quiz.checked||quiz.questions[quiz.index].type!=='choice'||!Number.isInteger(i)||i<0||i>=quiz.questions[quiz.index].options.length)return;quiz.selected=i;saveDraft();renderQuiz();app.querySelector(`[data-action="answer:${i}"]`)?.focus();}
function orderWord(action,i){if(!quiz||quiz.checked||quiz.questions[quiz.index].type!=='order')return;const q=quiz.questions[quiz.index];if(action==='addWord'&&Number.isInteger(i)&&i>=0&&i<q.tokens.length&&!quiz.ordered.includes(i))quiz.ordered.push(i);else if(action==='removeWord'&&Number.isInteger(i)&&i>=0&&i<quiz.ordered.length)quiz.ordered.splice(i,1);else if(action==='clearWords')quiz.ordered=[];saveDraft();renderQuiz();const next=app.querySelector('.word-bank button:not(:disabled)')||app.querySelector('#checkAnswer');next?.focus();}
function checkAnswer(){if(learningBlocked()){maintenancePage();return;}if(!quiz||quiz.checked)return;const q=quiz.questions[quiz.index];const input=app.querySelector('#typedAnswer');if(input)quiz.typed=input.value.slice(0,500);if(q.type==='order'&&quiz.ordered.length!==q.tokens.length)return;const value=q.type==='typing'?quiz.typed:q.type==='order'?quiz.ordered.map(i=>q.tokens[i]).join(' '):q.options[quiz.selected];if(typeof value!=='string'||!value.trim())return;quiz.isCorrect=[q.correct,...(q.alternatives||[])].some(a=>normalizeAnswer(value)===normalizeAnswer(a));quiz.checked=true;if(quiz.isCorrect)quiz.score++;quiz.history.push({prompt:q.prompt,value,correct:q.correct,ok:quiz.isCorrect});const day=mytDay(new Date());learningDays[day]=true;if(activeUser&&cloudReady)pendingDays[day]=true;recordQuestion(q,quiz.isCorrect);saveDraft();renderQuiz();app.querySelector('[data-action="nextQuestion"]')?.focus();}
function advanceQuiz(){if(learningBlocked()){maintenancePage();return;}if(!quiz||!quiz.checked)return;if(quiz.index===quiz.questions.length-1){result();return;}quiz.index++;quiz.selected=null;quiz.typed='';quiz.ordered=[];quiz.checked=false;quiz.isCorrect=false;saveDraft();renderQuiz(true);}
function result(){const previous=best(currentLevel,currentLesson),score=quiz.score;const passed=score>=PASS_SCORE;saved[lessonKey(currentLevel,currentLesson)]=Math.max(previous,score);delete drafts[lessonKey(currentLevel,currentLesson)];save();show(`<div class="quiz"><article class="card result"><span class="eyebrow">${passed?'LESSON MASTERED':'PRACTICE COMPLETE'}</span><h1>${passed?'Tahniah!':'Keep it up!'}</h1><div class="big">${score}/${QUIZ_SIZE}</div><h3>${Math.round(score/QUIZ_SIZE*100)}% correct · +${Math.max(0,score-previous)*10} XP</h3><p>${passed?'Congratulations! You mastered this lesson.':'Review the vocabulary and try again. You need 20 out of 25 to master the lesson.'}</p><div class="answer-review"><h3>Answer review</h3>${quiz.history.map((h,i)=>`<div class="review-row"><b>${h.ok?'✓':'✕'} ${i+1}. ${escapeHTML(h.prompt)}</b><p>Your answer: ${escapeHTML(h.value)}</p>${h.ok?'':`<p>Correct answer: ${escapeHTML(h.correct)}</p>`}</div>`).join('')}</div><div class="actions">${btn('Try again','freshQuiz','secondary')}${btn('Back to lessons',`level:${currentLevel}`,'secondary')}${currentLesson<2?btn('Next lesson →',`lesson:${currentLesson+1}`):currentLevel<2?btn('Next level →',`level:${currentLevel+1}`):btn('View progress →','progress')}</div></article></div>`);}
function progress(){show(`<div class="page-head"><span class="eyebrow">YOUR ACHIEVEMENTS</span><h1>Learning progress</h1><p>Master a lesson by scoring at least 20 out of 25 (80%). XP is based on your best scores.</p></div><div class="stats"><article class="card stat"><p>Total XP</p><strong>${xp()}</strong></article><article class="card stat"><p>Mastered lessons</p><strong>${allCompleted()}/9</strong></article><article class="card stat"><p>Completion</p><strong>${Math.round(allCompleted()/9*100)}%</strong></article></div>${achievementPanel()}<article class="card"><h2>Level overview</h2>${levels.map((lv,l)=>`<div class="progress-row"><div><b>${lv.icon} ${lv.name}</b><br><small>${completed(l)} of 3 lessons mastered</small></div>${bar(Math.round(completed(l)/3*100))}${btn('View →',`level:${l}`,'secondary')}</div>`).join('')}</article><div class="actions"><p class="meta">${activeUser?'Your progress is linked to your online account. Check the cloud status above.':'Guest progress is saved on this browser. Create an account to keep separate progress.'} ${Object.keys(drafts).length?Object.keys(drafts).length+' quiz(es) in progress. Open Practice to resume.':''}</p>${btn('Reset progress','reset','secondary')}</div>`,'progress');}
let recognition=null;
function practiceMic(){const status=document.querySelector('#micStatus');if(!status)return;const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){status.textContent='Speech recognition is unavailable in this browser.';return;}if(recognition){recognition.abort();recognition=null;status.textContent='Microphone stopped.';return;}const target=levels[currentLevel].lessons[currentLesson].words[cardIndex][0];const r=new R();recognition=r;r.lang='ms-MY';r.interimResults=false;r.maxAlternatives=3;r.onstart=()=>{status.textContent='Listening… say the Malay phrase.';};r.onresult=e=>{const results=Array.from(e.results[0]).map(a=>a.transcript);const match=results.some(t=>normalizeAnswer(t)===normalizeAnswer(target));status.textContent='Heard: '+results[0]+(match?' · Text matches!':' · Try again and compare with the displayed phrase.');};r.onerror=e=>{status.textContent='Microphone unavailable: '+e.error+'.';};r.onend=()=>{if(recognition===r)recognition=null;};try{r.start();}catch{recognition=null;status.textContent='Could not start microphone.';}}
function nextLesson(){for(let l=0;l<levels.length;l++){for(let i=0;i<3;i++){if(best(l,i)<PASS_SCORE){currentLevel=l;currentLesson=i;cardIndex=0;study();return;}}}progress();}
function dispatch(action){if(authBusy||loadingAccount){return;}if(activeUser&&!cloudReady&&!['account','logout','retryLoad'].includes(action)){accountPage();return;}const [a,n,m]=action.split(':');if(['learn','practice','quickQuiz','continue','level','lesson','prev','next','study','quiz','freshQuiz','answer','addWord','removeWord','clearWords','nextQuestion','mic','reset'].includes(a)&&learningBlocked()){maintenancePage();return;}if(a!=='mic'){if(recognition){recognition.abort();recognition=null;}}switch(a){case'notifications':notificationsPage();break;case'feedback':openFeedback(false);break;case'reportQuestion':openFeedback(true);break;case'linkGoogle':googleAuth(true);break;case'leaderboard':openLeaderboard();break;case'admin':openAdmin();break;case'adminRefresh':openAdmin();break;case'adminNext':loadAdminPage('next');break;case'adminPrev':loadAdminPage('prev');break;case'account':accountPage();break;case'retryLoad':retryLoad();break;case'retrySave':flushCloud().catch(()=>{});break;case'logout':logout();break;case'mic':practiceMic();break;case'freshQuiz':startQuiz(true);break;case'home':home();break;case'learn':learn();break;case'progress':progress();break;case'practice':practice();break;case'quickQuiz':currentLevel=Number(n);currentLesson=Number(m);cardIndex=0;startQuiz();break;case'continue':nextLesson();break;case'level':level(Number(n));break;case'lesson':currentLesson=Number(n);cardIndex=0;study();break;case'prev':cardIndex=Math.max(0,cardIndex-1);study();break;case'next':cardIndex=Math.min(4,cardIndex+1);study();break;case'study':study();break;case'quiz':startQuiz();break;case'answer':answer(Number(n));break;case'addWord':case'removeWord':case'clearWords':orderWord(a,Number(n));break;case'nextQuestion':advanceQuiz();break;case'reset':document.querySelector('#resetDialog').showModal();break;}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action],[data-page]');if(b&&!b.disabled){e.preventDefault();dispatch(b.dataset.action||b.dataset.page);}});
app.addEventListener('input',e=>{if(e.target.id==='typedAnswer'&&quiz&&!quiz.checked&&!learningBlocked()){quiz.typed=e.target.value.slice(0,500);saveDraft(true);const check=app.querySelector('#checkAnswer');if(check)check.disabled=!quiz.typed.trim();}});
app.addEventListener('submit',e=>{if(e.target.id==='quizForm'){e.preventDefault();checkAnswer();}});
document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();dispatch('home');});
document.querySelector('#cancelReset').addEventListener('click',()=>document.querySelector('#resetDialog').close());
document.querySelector('#confirmReset').addEventListener('click',()=>{if(authBusy||loadingAccount||activeUser&&!cloudReady||learningBlocked())return;saved={};drafts={};quiz=null;save(false,true);document.querySelector('#resetDialog').close();progress();toast(activeUser?'Reset requested. Check cloud status.':'Progress reset.');});
// Firebase online accounts. The public web config is not a service-account secret.
const firebaseConfig = {
 apiKey: "AIzaSyC-wkMiLeuBtfVRBN8F0IbGmvQcGobQswo",
 authDomain: "malayquest-f88e8.firebaseapp.com",
 projectId: "malayquest-f88e8",
 storageBucket: "malayquest-f88e8.firebasestorage.app",
 messagingSenderId: "994251781231",
 appId: "1:994251781231:web:44e4928bc28d495963499a",
 measurementId: "G-JCDSJHJE7T"
};
let sdk, auth, db, authBusy=false, loadingAccount=false, cloudReady=false, cloudError='', initError='';
let cloudStatus='Connecting to Firebase…', lastQueued={}, pending={}, pendingDays={}, pendingAnalytics={}, saveTimer, inFlight=null;
const keys=levels.flatMap((lv,l)=>lv.lessons.map((_,i)=>lessonKey(l,i)));
const userDoc=uid=>sdk.doc(db,'users',uid);
const clone=x=>JSON.parse(JSON.stringify(x));
function status(text){cloudStatus=text;const el=document.querySelector('#cloudStatus');if(el)el.textContent=text;}
function updateAccount(){const el=document.querySelector('#accountButton');if(!el)return;el.innerHTML=activeUser?`${avatarContent(activeUser.avatar,activeUser.customAvatar)} <span>${escapeHTML(activeUser.name)}</span>`:'👤 Log in';}
function timeout(p,ms=12000){let t;return Promise.race([p,new Promise((_,reject)=>{t=setTimeout(()=>reject(new Error('Connection timed out. Check your internet and try again.')),ms);})]).finally(()=>clearTimeout(t));}
function message(err){const code=err?.code||'';return ({'auth/invalid-credential':'Incorrect email or password.','auth/wrong-password':'Incorrect email or password.','auth/user-not-found':'Incorrect email or password.','auth/email-already-in-use':'This email already has an account. Log in instead.','auth/weak-password':'Choose a stronger password.','auth/operation-not-allowed':'Enable Email/Password in Firebase Authentication.','auth/network-request-failed':'Network unavailable. Check your internet connection.','auth/invalid-api-key':'Check the Firebase web configuration.','auth/too-many-requests':'Too many attempts. Try again later.','permission-denied':'Firestore access denied. Check your database and security rules.','unavailable':'Cloud database unavailable. Check your connection.'})[code]||err?.message||'Something went wrong. Please try again.';}
function lessonData(k){return {score:Math.min(QUIZ_SIZE,Math.max(0,Number(saved[k])||0)),draft:drafts[k]?JSON.stringify(drafts[k]):null};}
function queueCloudSave(reset=false,debounce=false){
 if(!cloudReady)return;
 for(const k of keys){const value=lessonData(k),encoded=JSON.stringify(value);if(reset||lastQueued[k]!==encoded){pending[k]=value;lastQueued[k]=encoded;}}
 if(!Object.keys(pending).length&&!Object.keys(pendingDays).length&&!Object.keys(pendingAnalytics).length)return;
 status('☁ Saving progress…');clearTimeout(saveTimer);
 if(debounce){saveTimer=setTimeout(()=>flushCloud().catch(()=>{}),500);}else{flushCloud().catch(()=>{});}
}
async function flushCloud(){
 clearTimeout(saveTimer);
 if(!cloudReady||!activeUser)return;
 if(inFlight){await inFlight;return flushCloud();}
 if(!Object.keys(pending).length&&!Object.keys(pendingDays).length&&!Object.keys(pendingAnalytics).length)return;
 const uid=activeUser.id, patch=pending, days=pendingDays, analytics=pendingAnalytics;pending={};pendingDays={};pendingAnalytics={};
 status('☁ Saving progress…');
 // Merge only changed lessons so different lessons do not overwrite each other.
 const task=sdk.setDoc(userDoc(uid),{...(Object.keys(patch).length?{lessons:patch}:{}),...(Object.keys(days).length?{activityDays:days}:{}),...(Object.keys(analytics).length?{questionAnalytics:Object.fromEntries(Object.entries(analytics).map(([id,a])=>[id,{attempts:sdk.increment(a.attempts),wrong:sdk.increment(a.wrong)}]))}:{}),updatedAt:sdk.serverTimestamp()},{merge:true});
 inFlight=task;
 try{await task;if(activeUser?.id===uid&&!Object.keys(pending).length&&!Object.keys(pendingDays).length&&!Object.keys(pendingAnalytics).length)status('✓ Saved to cloud');}
 catch(err){if(activeUser?.id===uid){pending={...patch,...pending};pendingDays={...days,...pendingDays};for(const [id,a] of Object.entries(analytics)){const n=pendingAnalytics[id]||{attempts:0,wrong:0};pendingAnalytics[id]={attempts:n.attempts+a.attempts,wrong:n.wrong+a.wrong};}status('⚠ Not saved — retry in Account');toast(message(err));}throw err;}
 finally{if(inFlight===task)inFlight=null;}
 if(activeUser?.id===uid&&activeUser.leaderboardOptIn&&Object.values(patch).some(v=>v.draft===null)){try{await syncLeaderboard(uid);}catch{toast('Progress saved. Leaderboard not refreshed; open Leaderboard to retry.');}}
 if(activeUser?.id===uid&&(Object.keys(pending).length||Object.keys(pendingDays).length||Object.keys(pendingAnalytics).length))return flushCloud();
}
function profileName(value){return typeof value==='string'?value.trim().slice(0,30):'';}
function setIdentity(user){resetAdmin();activeUser=user?{id:user.uid,name:profileName(user.displayName)||'Learner',profileName:'',email:user.email||'',country:'',avatar:'sprout',customAvatar:'',leaderboardOptIn:false}:null;updateAccount();}
async function loadUser(user,initial=null){
 loadingAccount=true;cloudReady=false;cloudError='';clearTimeout(saveTimer);pending={};pendingDays={};pendingAnalytics={};lastQueued={};inFlight=null;quiz=null;saved={};drafts={};learningDays={};setIdentity(user);
 status('☁ Loading progress…');
 try{
  const snap=await timeout(sdk.getDocFromServer(userDoc(user.uid)));
  const data=snap.exists()?snap.data():{};
  learningDays=Object.fromEntries(validActivityDays(data.activityDays).map(d=>[d,true]));
  for(const k of keys){const v=data.lessons?.[k];if(v){saved[k]=Math.min(QUIZ_SIZE,Math.max(0,Number(v.score)||0));if(typeof v.draft==='string'){try{const d=JSON.parse(v.draft);if(d?.questions?.length===QUIZ_SIZE&&Number.isInteger(d.index)&&d.index>=0&&d.index<QUIZ_SIZE&&Array.isArray(d.history)&&Array.isArray(d.ordered)&&typeof d.typed==='string')drafts[k]=d;}catch{}}}lastQueued[k]=JSON.stringify(lessonData(k));}
  cloudReady=true;status('✓ Saved to cloud');
  if(!snap.exists()||initial){if(initial){for(const d of validActivityDays(initial.activityDays)){learningDays[d]=true;pendingDays[d]=true;}for(const k of keys){saved[k]=Math.max(Number(saved[k])||0,Number(initial.scores?.[k])||0);if(!drafts[k]&&initial.drafts?.[k]?.questions?.length===QUIZ_SIZE)drafts[k]=initial.drafts[k];}}queueCloudSave(!snap.exists());}
  // Firestore is the source of truth for dashboard display names. Backfill
  // from Authentication only when the saved display name is missing.
  let displayName=profileName(data.displayName);
  const authName=profileName(user.displayName);
  if(!displayName&&authName){
   try{await timeout(sdk.setDoc(userDoc(user.uid),{displayName:authName},{merge:true}));displayName=authName;}
   catch(err){toast('Display name could not sync. Save it in Account to retry.');}
  }
  // Mirror only the current user's Auth metadata. No passwords or tokens.
  try{await syncAccountMetadata(user,data);}catch(err){toast('Account details could not sync. Log in again to retry.');}
  activeUser.profileName=displayName;activeUser.name=displayName||authName||'Learner';activeUser.country=validCountry(data.country);activeUser.customAvatar=validPhoto(data.customAvatar);activeUser.avatar=validAvatar(data.avatar,activeUser.customAvatar);activeUser.leaderboardOptIn=data.leaderboardOptIn===true;updateAccount();
  if(activeUser.leaderboardOptIn)syncLeaderboard(user.uid).catch(()=>toast('Leaderboard not refreshed. Open Leaderboard to retry.'));
  if(!displayName)accountPage();else home();
 }catch(err){cloudError=message(err);status('⚠ Cloud progress unavailable');accountPage();}
 finally{loadingAccount=false;if(activeUser?.id===user.uid)checkAdminRole(user.uid);}
}
function guestSession(){clearTimeout(saveTimer);pending={};pendingDays={};pendingAnalytics={};lastQueued={};inFlight=null;cloudReady=false;cloudError='';quiz=null;setIdentity(null);loadGuest();status('Guest · saved on this browser only');home();}
async function bootFirebase(){
 try{
  const base='https://www.gstatic.com/firebasejs/13.4.0/';
  const [core,authSDK,firestoreSDK]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
  sdk={...authSDK,...firestoreSDK};const firebaseApp=core.initializeApp(firebaseConfig);auth=sdk.getAuth(firebaseApp);db=sdk.getFirestore(firebaseApp);
  await sdk.setPersistence(auth,sdk.browserLocalPersistence);
  watchAnnouncement();watchMaintenance();
  sdk.onAuthStateChanged(auth,user=>{if(authBusy)return;if(user){if(activeUser?.id!==user.uid)loadUser(user);}else if(activeUser||cloudStatus==='Connecting to Firebase…'){guestSession();}},err=>{initError=message(err);status('⚠ Firebase connection failed');});
 }catch(err){initError=message(err);status('⚠ Firebase unavailable · guest mode');if(!activeUser)accountPage();}
}
function accountPage(mode='login'){
 if(activeUser){show(`<div class="account-wrap"><article class="card account-card"><span class="eyebrow">MY CLOUD ACCOUNT</span><div class="profile-header"><span class="profile-avatar large" aria-hidden="true">${avatarContent(activeUser.avatar,activeUser.customAvatar)}</span><div><h1>Hello, ${escapeHTML(activeUser.name)}!</h1><p class="meta">${escapeHTML(countryLabel(activeUser.country))} · ${xp()} XP</p></div></div><p>${escapeHTML(activeUser.email)}</p><div class="account-note">${cloudReady?'Your XP, lesson results and unfinished quizzes are saved to Firebase when the cloud status confirms a save. Log in with the same account on another device to continue.':escapeHTML(cloudError||'Loading your cloud progress…')}</div>${cloudReady?`${profileForm()}${googleLinkPanel()}`:''}<div class="actions">${cloudReady?btn('View my progress →','progress')+btn('Retry cloud save','retrySave','secondary'):btn('Retry loading progress','retryLoad')}${btn('Log out','logout','secondary')}${btn('Send feedback','feedback','secondary')}</div><p class="meta">Internet connection required for cloud saving. Finish syncing before switching devices. Your email, account dates and learning activity are visible to authorized administrators.</p></article></div>`,'account');return;}
 const register=mode==='register';show(`<div class="account-wrap"><article class="card account-card"><span class="eyebrow">YOUR MALAY JOURNEY</span><h1>${register?'Create account':'Welcome back'}</h1><p>${register?'Create an online account to save your learning progress.':'Log in to continue your Malay learning journey on any device.'}</p><div class="account-tabs"><button type="button" id="loginTab" class="${register?'secondary':'primary'}">Log in</button><button type="button" id="registerTab" class="${register?'primary':'secondary'}">Sign up</button></div><form id="accountForm" data-mode="${mode}">${register?'<label for="accountName">Display name</label><input id="accountName" maxlength="30" autocomplete="nickname" required>':''}<label for="accountEmail">Email</label><input id="accountEmail" type="email" autocomplete="email" maxlength="120" required><label for="accountPassword">Password</label><div class="password-field"><input id="accountPassword" type="password" autocomplete="${register?'new-password':'current-password'}" ${register?'minlength="8"':''} maxlength="128" required><button type="button" id="togglePassword" class="password-toggle" aria-label="Show password" aria-controls="accountPassword" title="Show password"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="eye-slash" d="M3 3l18 18"/></svg></button></div>${register?'<label class="check-label"><input type="checkbox" id="importGuest"> Import current guest progress into my account</label>':''}<p id="accountError" class="account-error" role="alert">${escapeHTML(initError)}</p><button class="primary" type="submit">${register?'Create account':'Log in'} →</button>${register?'':'<button class="secondary" id="forgotPassword" type="button">Forgot password?</button>'}</form><div class="google-section"><span class="google-divider">OR</span><button type="button" class="secondary google-button" id="googleSignIn"><span aria-hidden="true" class="google-g">G</span> Continue with Google</button><p class="meta">Already have an account? Log in with your password first, then link Google in Account to keep your existing XP and UID.</p></div><div class="account-note"><b>Online account · Firebase</b><br>Your cloud-saved progress stays with your account even when you change devices or clear browser data. Guest progress is local only. Your email, account dates and learning activity are visible to authorized administrators.</div>${btn('Continue as guest','home','secondary')}</article></div>`,'account');
 document.querySelector('#loginTab').onclick=()=>accountPage('login');document.querySelector('#registerTab').onclick=()=>accountPage('register');
 const password=document.querySelector('#accountPassword'),toggle=document.querySelector('#togglePassword');
 toggle.addEventListener('click',()=>{
  const visible=password.type==='password';password.type=visible?'text':'password';
  const label=visible?'Hide password':'Show password';toggle.setAttribute('aria-label',label);toggle.title=label;
  toggle.classList.toggle('is-visible',visible);
 });
 const forgot=document.querySelector('#forgotPassword');if(forgot)forgot.onclick=resetPassword;
 document.querySelector('#googleSignIn').onclick=()=>googleAuth(false);
}
async function resetPassword(){const email=document.querySelector('#accountEmail'),err=document.querySelector('#accountError');if(!auth){err.textContent='Firebase is not connected. Reload the page and try again.';return;}if(!email.value||!email.checkValidity()){err.textContent='Enter your email address first.';return;}try{await sdk.sendPasswordResetEmail(auth,email.value.trim());err.textContent='If an account exists, a password reset email will be sent.';}catch(e){err.textContent=message(e);}}
async function handleAccount(e){e.preventDefault();if(authBusy)return;const form=e.target,error=form.querySelector('#accountError'),submit=form.querySelector('[type=submit]');if(!auth){error.textContent=initError||'Firebase is still connecting. Try again.';return;}authBusy=true;submit.disabled=true;error.textContent='';try{
 const email=form.querySelector('#accountEmail').value.trim(),password=form.querySelector('#accountPassword').value;let credential,initial=null;
 if(form.dataset.mode==='register'){const name=form.querySelector('#accountName').value.trim();if(!name||password.length<8)throw new Error('Enter a name and at least 8 password characters.');if(form.querySelector('#importGuest').checked)initial=clone({scores:saved,drafts,activityDays:learningDays});credential=await sdk.createUserWithEmailAndPassword(auth,email,password);try{await sdk.updateProfile(credential.user,{displayName:name});}catch(err){toast('Account created, but display name could not be saved.');}}
 else{credential=await sdk.signInWithEmailAndPassword(auth,email,password);}
 await loadUser(credential.user,initial);
 }catch(err){error.textContent=message(err);}finally{authBusy=false;submit.disabled=false;}}
async function retryLoad(){if(!auth?.currentUser||loadingAccount)return;await loadUser(auth.currentUser);}
async function logout(){if(authBusy)return;authBusy=true;try{if(cloudReady){await timeout(flushCloud());}await sdk.signOut(auth);guestSession();toast('Logged out.');}catch(err){toast('Could not log out safely. '+message(err));}finally{authBusy=false;}}
async function saveDisplayName(e){
 e.preventDefault();if(authBusy||loadingAccount||!cloudReady||!activeUser)return;
 const form=e.target,notice=form.querySelector('#displayNameStatus'),button=form.querySelector('[type=submit]'),user=auth?.currentUser;
 const name=profileName(form.querySelector('#displayNameInput').value),country=validCountry(form.querySelector('#profileCountry').value),selected=form.querySelector('input[name="avatar"]:checked')?.value,customAvatar=selected==='custom'?validPhoto(form.dataset.customAvatar??activeUser.customAvatar):'',avatar=validAvatar(selected,customAvatar),optIn=form.querySelector('#leaderboardOptIn').checked;
 if(form.dataset.avatarBusy==='true')return;
 if(selected==='custom'&&!customAvatar){notice.textContent='Choose a valid photo first.';return;}
 if(!name){notice.textContent='Enter a username first.';return;}
 if(!user||user.uid!==activeUser.id){notice.textContent='Please log in again.';return;}
 authBusy=true;button.disabled=true;notice.textContent='Saving profile…';
 try{
  await syncLeaderboard(user.uid,{displayName:name,country,avatar,customAvatar,leaderboardOptIn:optIn});
  if(activeUser?.id!==user.uid||auth?.currentUser?.uid!==user.uid)return;
  Object.assign(activeUser,{profileName:name,name,country,avatar,customAvatar,leaderboardOptIn:optIn});updateAccount();
  try{if(typeof sdk.updateProfile==='function')await timeout(sdk.updateProfile(user,{displayName:name}));}catch{}
  accountPage();const msg=document.querySelector('#displayNameStatus');if(msg)msg.textContent='Profile saved to cloud.';toast('Profile saved to cloud.');
 }catch(err){notice.textContent='Profile not confirmed saved. '+message(err)+' Check the V6.3 Firestore rules and retry.';}
 finally{authBusy=false;button.disabled=false;}
}
app.addEventListener('submit',e=>{if(e.target.id==='accountForm')handleAccount(e);else if(e.target.id==='displayNameForm')saveDisplayName(e);});
window.addEventListener('online',()=>{if(cloudReady)flushCloud().catch(()=>{});});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&cloudReady)flushCloud().catch(()=>{});});
window.addEventListener('beforeunload',e=>{if(inFlight||Object.keys(pending).length||Object.keys(pendingDays).length||Object.keys(pendingAnalytics).length){e.preventDefault();e.returnValue='';}});

// V6.1.2 — read-only administrator dashboard, backed by server-enforced roles.
const ADMIN_PAGE_SIZE=50;
let adminAllowed=false,adminEpoch=0,adminRoleEpoch=0,adminView=null;
function clearAdminView(){adminEpoch++;adminView=null;}
// Older cached HTML may not contain the admin navigation button.
// Never let optional navigation interrupt sign-in or cloud progress loading.
function setAdminNav(allowed){
 let navButton=document.querySelector('#adminNav');
 if(!navButton&&allowed){
  const nav=document.querySelector('.topbar nav');
  if(!nav)return;
  navButton=document.createElement('button');
  navButton.type='button';navButton.id='adminNav';navButton.className='nav admin-nav';
  navButton.dataset.page='admin';navButton.textContent='Admin';
  navButton.hidden=true;nav.appendChild(navButton);
 }
 if(navButton){navButton.hidden=!allowed;navButton.style.display=allowed?'':'none';}
}
function resetAdmin(){clearAdminView();adminRoleEpoch++;adminAllowed=false;setAdminNav(false);}
function adminRoleDoc(uid){return sdk.doc(db,'admins',uid);}
async function checkAdminRole(uid){
 const roleEpoch=++adminRoleEpoch;
 let allowed=false;
 try{const snap=await timeout(sdk.getDocFromServer(adminRoleDoc(uid)));allowed=snap.exists()&&snap.data().enabled===true;}catch{}
 if(roleEpoch!==adminRoleEpoch||activeUser?.id!==uid||auth?.currentUser?.uid!==uid)return false;
 adminAllowed=allowed;setAdminNav(allowed);return allowed;
}
// V6.1.5 — Admin analytics. All timestamps displayed in Malaysia time.
const ADMIN_MAX_PROFILES=500;
const mytDateParts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'2-digit',day:'2-digit'});
function mytDay(d){const p=Object.fromEntries(mytDateParts.formatToParts(d).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`;}
function validDate(value){try{const d=value?.toDate?.()??(typeof value==='string'||typeof value==='number'?new Date(value):null);return d instanceof Date&&Number.isFinite(d.getTime())?d:null;}catch{return null;}}
function iso(value){return validDate(value)?.toISOString()||'';}
async function syncAccountMetadata(user,data){
 const patch={};const email=typeof user.email==='string'?user.email.slice(0,320):'';
 if(email&&email!==data.email)patch.email=email;
 const created=iso(user.metadata?.creationTime),last=iso(user.metadata?.lastSignInTime);
 if(created&&created!==data.registeredAt)patch.registeredAt=created;
 if(last&&(!validDate(data.lastLoginAt)||new Date(last)>validDate(data.lastLoginAt)))patch.lastLoginAt=last;
 if(Object.keys(patch).length)await timeout(sdk.setDoc(userDoc(user.uid),patch,{merge:true}));
}
const adminHead=()=>`<div class="page-head admin-heading"><div><span class="eyebrow">MALAYQUEST · OWNER ACCESS</span><h1>Admin Dashboard</h1><p>Monitor accounts, learning activity and cloud progress.</p></div><span class="admin-pill">Admin · V6.3</span></div>`;
function adminError(err){clearAdminView();show(`${adminHead()}<article class="card"><h2>Dashboard unavailable</h2><p role="alert">${escapeHTML(message(err))}</p><div class="actions">${btn('Retry','adminRefresh')}${btn('Back to home','home','secondary')}</div></article>`,'admin');}
function adminLive(v){return adminView===v&&adminEpoch===v.epoch&&activeUser?.id===v.uid&&auth?.currentUser?.uid===v.uid;}
async function requireAdmin(v){const role=await timeout(sdk.getDocFromServer(adminRoleDoc(v.uid)));if(!adminLive(v))return false;if(!role.exists()||role.data().enabled!==true){adminAllowed=false;setAdminNav(false);throw new Error('Your administrator access has been removed.');}return true;}
async function openAdmin(){
 if(!activeUser||auth?.currentUser?.uid!==activeUser.id){home();return;}
 const uid=activeUser.id;clearAdminView();const epoch=adminEpoch;
 show(`${adminHead()}<article class="card"><p role="status">Checking administrator access…</p></article>`,'admin');
 const allowed=await checkAdminRole(uid);
 if(epoch!==adminEpoch||activeUser?.id!==uid||auth?.currentUser?.uid!==uid)return;
 if(!allowed){adminError(new Error('Admin access is not granted, or could not be verified. Check the admins collection and published rules.'));return;}
 const v=adminView={uid,epoch,page:0,rows:[],total:0,truncated:false,search:'',busy:true};
 show(`${adminHead()}<article class="card"><p role="status">Loading cloud analytics…</p></article>`,'admin');
 try{
  if(!await requireAdmin(v))return;
  const coll=sdk.collection(db,'users');
  const [count,snapshot]=await timeout(Promise.all([sdk.getCountFromServer(coll),sdk.getDocsFromServer(sdk.query(coll,sdk.orderBy(sdk.documentId()),sdk.limit(ADMIN_MAX_PROFILES+1)))]),25000);
  if(!adminLive(v))return;
  v.total=count.data().count;v.rows=snapshot.docs.slice(0,ADMIN_MAX_PROFILES).map(adminProfile);v.truncated=snapshot.docs.length>ADMIN_MAX_PROFILES||v.total>v.rows.length;v.busy=false;renderAdmin();
 }catch(err){if(adminLive(v)){if(err?.code==='permission-denied'){adminAllowed=false;setAdminNav(false);}adminError(err);}}
}
function adminProfile(doc){
 const d=doc.data()||{};
 const scores=keys.map(k=>{const v=Number(d.lessons?.[k]?.score);return Number.isFinite(v)?Math.max(0,Math.min(QUIZ_SIZE,Math.floor(v))):0;});
 return {country:validCountry(d.country),questionAnalytics:d.questionAnalytics||{},uid:doc.id,name:profileName(d.displayName),email:typeof d.email==='string'?d.email.slice(0,320):'',registered:validDate(d.registeredAt),lastLogin:validDate(d.lastLoginAt),activity:d.activityDays&&typeof d.activityDays==='object'&&!Array.isArray(d.activityDays)?Object.keys(d.activityDays).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&d.activityDays[k]===true):[],xp:scores.reduce((a,b)=>a+b,0)*10,mastered:scores.filter(s=>s>=PASS_SCORE).length,levels:levels.map((lv,l)=>scores.slice(l*3,l*3+3).filter(s=>s>=PASS_SCORE).length),drafts:keys.filter(k=>typeof d.lessons?.[k]?.draft==='string'&&d.lessons[k].draft.length>0).length,updated:validDate(d.updatedAt)};
}
const adminDateFormat=new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kuala_Lumpur'});
const adminDate=d=>d?adminDateFormat.format(d):'Not synced';
function matchingRows(v){const q=v.search.trim().toLowerCase();return v.rows.filter(r=>[r.name,r.email,r.uid].some(x=>x.toLowerCase().includes(q)));}
function loadAdminPage(direction){const v=adminView;if(!v||v.busy||!adminAllowed)return;const max=Math.max(0,Math.ceil(matchingRows(v).length/ADMIN_PAGE_SIZE)-1);v.page=Math.min(max,Math.max(0,v.page+(direction==='next'?1:-1)));renderAdminTable(v);}
function analyticsDays(){const today=mytDay(new Date());const base=Date.parse(today+'T00:00:00Z');return Array.from({length:7},(_,i)=>new Date(base-(6-i)*86400000).toISOString().slice(0,10));}
function adminBars(title,subtitle,items){const max=Math.max(1,...items.map(x=>x[1]));return `<article class="card admin-chart"><h2>${title}</h2><p class="meta">${subtitle}</p><div class="admin-chart-bars" role="group" aria-label="${title}">${items.map(([label,value])=>`<div class="admin-chart-col"><strong>${value}</strong><div class="admin-chart-track"><div class="admin-chart-fill" style="height:${value/max*100}%"></div></div><small>${escapeHTML(label)}</small></div>`).join('')}</div></article>`;}
function renderAdmin(){
 const v=adminView;if(!v||!adminAllowed)return;
 const rows=v.rows,n=rows.length,days=analyticsDays(),today=days.at(-1);
 const registered=days.map(day=>rows.filter(r=>r.registered&&mytDay(r.registered)===day).length);
 const daily=days.map(day=>rows.filter(r=>r.activity.includes(day)).length);
 const avg=n?Math.round(rows.reduce((a,r)=>a+r.xp,0)/n):0,complete=rows.filter(r=>r.mastered===keys.length).length;
 const synced=rows.filter(r=>r.email&&r.registered&&r.lastLogin).length;
 const stats=[['Cloud profiles',v.total,'All Firestore learning profiles'],['New registrations (7 days)',registered.reduce((a,b)=>a+b,0),'Synced registration dates'],['Active learners today',daily.at(-1),'Answered a question · MYT'],['Average XP',avg,'Loaded profiles · max 2,250'],['Course completed',complete,'9 lessons mastered'],['Metadata synced',synced,`of ${n} loaded profiles`]];
 show(`${adminHead()}${announcementEditor()}${adminUpgradePanels(v)}<div class="admin-toolbar"><span class="meta">225 questions · 3 levels · 9 lessons</span>${btn('↻ Refresh dashboard','adminRefresh','secondary')}</div><p class="admin-scope meta">Analytics and CSV cover ${n} loaded Firestore profiles${v.truncated?' (limited to the first 500 by UID; not all profiles)':''}. Dates and activity use Malaysia time (MYT). Missing account details are excluded from date counts. Activity history starts with V6.1.5.</p><div class="admin-stats analytics-stats">${stats.map(([label,value,sub])=>`<article class="card admin-stat"><p>${label}</p><strong>${Number(value).toLocaleString('en-US')}</strong><small>${sub}</small></article>`).join('')}</div><div class="admin-charts">${adminBars('New registrations','Last 7 calendar days · synced registration dates',days.map((d,i)=>[d.slice(5),registered[i]]))}${adminBars('Daily active learners','Last 7 calendar days · recorded question answers',days.map((d,i)=>[d.slice(5),daily[i]]))}</div><article class="card admin-levels"><h2>Learning level completion</h2><p class="meta">Learners mastering all 3 lessons in each level · loaded profiles</p>${levels.map((lv,l)=>{const count=rows.filter(r=>r.levels[l]===lv.lessons.length).length;return `<div class="admin-level"><b>${lv.icon} ${lv.name}</b>${bar(n?Math.round(count/n*100):0)}<span>${count}/${n}</span></div>`;}).join('')}</article><article class="card admin-users"><div class="admin-toolbar"><div><h2>Learning profiles</h2><p id="adminPageInfo" class="meta"></p></div><label class="admin-search">Search loaded profiles<input id="adminSearch" placeholder="Search username, email or UID" type="search" autocomplete="off"></label></div><div class="admin-table-wrap" tabindex="0" role="region" aria-label="Learner progress table"><table class="admin-table"><thead><tr>${['Username','Email','Registered (MYT)','Last login (MYT)','User UID','XP','Mastered','Beginner','Intermediate','Advanced','Open quizzes','Last saved (MYT)'].map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody></tbody></table><p id="adminEmpty" class="meta" hidden>No matching profiles.</p></div><div class="actions">${btn('← Previous','adminPrev','secondary')}${btn('Next page →','adminNext','secondary')}</div></article><article class="card admin-export"><h2>Export learning profiles</h2><p class="meta">Download all matching loaded profiles, not only this page. Email addresses are personal information; keep exports private.</p><div class="admin-export-options"><label><input type="checkbox" id="csvIdentity" checked> Username &amp; email</label><label><input type="checkbox" id="csvDates" checked> Account dates &amp; last saved</label><label><input type="checkbox" id="csvProgress" checked> XP &amp; learning progress</label><label><input type="checkbox" id="csvUid" checked> User UID</label></div><button type="button" class="primary" id="adminExport">↓ Export CSV</button><p class="meta" id="adminExportStatus" role="status"></p></article><article class="card admin-note"><h3>Account management &amp; privacy</h3><p>Profiles reflect Firestore, not the complete Authentication user list. Account dates and email are mirrored from the signed-in learner’s Firebase Auth account; older accounts sync when they log in again. They are client-written, not audit-grade records. Last login is distinct from last saved progress. Activity uses the device’s MYT calendar date when an answer is checked and saved; historical activity before V6.1.5 is unavailable. XP is self-reported. No passwords are stored or displayed. Use Firebase Console for authoritative account management.</p><a class="secondary" href="https://console.firebase.google.com/project/malayquest-f88e8/authentication/users" target="_blank" rel="noopener noreferrer">Open Firebase Authentication ↗</a><p class="meta">Refresh reads up to 501 profiles and an aggregate count. Firestore quotas apply. Admin access is enforced by the existing rules.</p></article>`,'admin');
 const search=document.querySelector('#adminSearch');search.value=v.search;search.addEventListener('input',()=>{v.search=search.value;v.page=0;renderAdminTable(v);});document.querySelector('#adminExport').addEventListener('click',()=>exportAdmin(v));renderAdminTable(v);loadAdminExtras(v);
}
function renderAdminTable(v){
 if(!adminLive(v))return;const matched=matchingRows(v),n=matched.length,start=v.page*ADMIN_PAGE_SIZE,rows=matched.slice(start,start+ADMIN_PAGE_SIZE);
 const missing='<span class="meta">Not synced</span>';
 app.querySelector('.admin-table tbody').innerHTML=rows.map(r=>`<tr><td class="admin-username">${r.name?escapeHTML(r.name):missing}</td><td class="admin-email">${r.email?escapeHTML(r.email):missing}</td><td>${escapeHTML(adminDate(r.registered))}</td><td>${escapeHTML(adminDate(r.lastLogin))}</td><td><code>${escapeHTML(r.uid)}</code></td><td>${r.xp}</td><td>${r.mastered}/9</td>${r.levels.map(x=>`<td>${x}/3</td>`).join('')}<td>${r.drafts}</td><td>${escapeHTML(r.updated?adminDate(r.updated):'—')}</td></tr>`).join('');
 document.querySelector('#adminPageInfo').textContent=n?`Showing ${start+1}–${start+rows.length} of ${n} matching · page ${v.page+1}`:'No matching profiles';document.querySelector('#adminEmpty').hidden=n>0;app.querySelector('[data-action=adminPrev]').disabled=v.page===0;app.querySelector('[data-action=adminNext]').disabled=start+rows.length>=n;document.querySelector('#adminExport').disabled=n===0;
}
// Prevent spreadsheet formula injection from user-controlled profile values.
function csvCell(value){let t=String(value??'');if(/^[\s\uFEFF]*[=+\-@]/.test(t)||/^[\t\r\n]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"';}
async function exportAdmin(v){
 if(!adminLive(v)||!adminAllowed||v.exporting)return;
 const out=document.querySelector('#adminExportStatus'),button=document.querySelector('#adminExport');
 const selected=['csvIdentity','csvDates','csvProgress','csvUid'].map(id=>document.querySelector('#'+id).checked);
 if(!selected.some(Boolean)){out.textContent='Select at least one field group.';return;}
 const rows=matchingRows(v);if(!rows.length){out.textContent='No matching profiles to export.';return;}
 v.exporting=true;button.disabled=true;out.textContent='Checking admin access…';
 try{if(!await requireAdmin(v))return;const columns=[];
  if(selected[0])columns.push(['Username',r=>r.name],['Email',r=>r.email]);
  if(selected[1])columns.push(['Registered (MYT)',r=>r.registered?adminDate(r.registered):''],['Last login (MYT)',r=>r.lastLogin?adminDate(r.lastLogin):''],['Last saved (MYT)',r=>r.updated?adminDate(r.updated):'']);
  if(selected[2])columns.push(['XP',r=>r.xp],['Mastered lessons (out of 9)',r=>r.mastered],['Beginner (out of 3)',r=>r.levels[0]],['Intermediate (out of 3)',r=>r.levels[1]],['Advanced (out of 3)',r=>r.levels[2]],['Open quizzes',r=>r.drafts]);
  if(selected[3])columns.push(['User UID',r=>r.uid]);
  const csv=[columns.map(c=>csvCell(c[0])).join(','),...rows.map(r=>columns.map(c=>csvCell(c[1](r))).join(','))].join('\r\n');
  const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`MalayQuest_User_Report_${mytDay(new Date())}.csv`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);out.textContent=`Exported ${rows.length} matching profile(s). Keep the file private.`;
 }catch(err){if(adminLive(v)){if(err?.code==='permission-denied'||!adminAllowed){adminAllowed=false;setAdminNav(false);adminError(err);}else out.textContent=message(err);}}
 finally{v.exporting=false;if(adminLive(v))button.disabled=matchingRows(v).length===0;}
}


// V6.1.6.1 — opt-in leaderboard and learner profiles. No email or private quiz data is published.
const COUNTRY_CODES=["AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW"];
const COUNTRY_NAMES=new Intl.DisplayNames(['en'],{type:'region'});
const AVATARS={sprout:'🌱',tiger:'🐯',panda:'🐼',fox:'🦊',owl:'🦉',cat:'🐱',rocket:'🚀',star:'⭐',turtle:'🐢',butterfly:'🦋',sun:'☀️',flower:'🌺'};
function validCountry(code){return COUNTRY_CODES.includes(code)?code:'';}
function countryLabel(code){return validCountry(code)?COUNTRY_NAMES.of(code):'Country not selected';}
// Custom avatars are tiny, re-encoded JPEGs, never external URLs or raw uploads.
const PHOTO_LIMIT=20000;
function validPhoto(value){return typeof value==='string'&&value.length<=PHOTO_LIMIT&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)?value:'';}
function validAvatar(key,photo){return key==='custom'&&validPhoto(photo)?'custom':Object.hasOwn(AVATARS,key)?key:'sprout';}
function avatarContent(key,photo){const a=validAvatar(key,photo);return a==='custom'?`<img class="custom-avatar-img" src="${validPhoto(photo)}" alt="" draggable="false">`:AVATARS[a];}
async function compressAvatar(file){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Choose a JPG, PNG or WebP photo. Convert HEIC photos to JPEG first.');
 if(file.size>10*1024*1024)throw new Error('Choose a photo smaller than 10 MB.');
 const url=URL.createObjectURL(file),img=new Image();
 try{
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('This photo could not be opened.'));img.src=url;});
  if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>60000000)throw new Error('Photo dimensions are too large. Choose a smaller image.');
  const side=Math.min(img.naturalWidth,img.naturalHeight),canvas=document.createElement('canvas');
  for(const size of [128,112,96,80,64]){
   canvas.width=canvas.height=size;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);
   ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,size,size);
   for(const quality of [.85,.7,.55,.4]){const photo=canvas.toDataURL('image/jpeg',quality);if(validPhoto(photo))return photo;}
  }
  throw new Error('Could not compress this image. Try another photo.');
 }finally{URL.revokeObjectURL(url);}
}
app.addEventListener('change',async e=>{
 if(e.target.id!=='avatarUpload')return;
 const input=e.target,form=input.closest('form'),file=input.files?.[0];if(!file||!form||authBusy||loadingAccount||!cloudReady)return;
 const submit=form.querySelector('[type=submit]'),notice=form.querySelector('#avatarUploadStatus'),uid=activeUser?.id;
 const token=(Number(form.dataset.avatarRequest)||0)+1;form.dataset.avatarRequest=token;form.dataset.avatarBusy='true';submit.disabled=true;
 const live=()=>form.isConnected&&activeUser?.id===uid&&Number(form.dataset.avatarRequest)===token;
 notice.textContent='Preparing your photo…';
 try{const photo=await compressAvatar(file);if(!live())return;form.dataset.customAvatar=photo;form.querySelector('#customAvatarPreview').innerHTML=avatarContent('custom',photo);const radio=form.querySelector('#customAvatarRadio');radio.disabled=false;radio.checked=true;notice.textContent='Photo ready. Select Save profile to upload it to your account.';}
 catch(err){if(live())notice.textContent=err.message||'Could not open this photo.';}
 finally{if(live()){form.dataset.avatarBusy='false';submit.disabled=false;input.value='';}}
});
function profileForm(){return `<form id="displayNameForm"><h2>My profile</h2><label for="displayNameInput">Username (display name)</label><input id="displayNameInput" maxlength="30" autocomplete="nickname" required value="${escapeHTML(activeUser.profileName||profileName(auth?.currentUser?.displayName))}" placeholder="Enter your name"><label for="profileCountry">Country / region (optional)</label><select id="profileCountry" autocomplete="country"><option value="">Prefer not to say</option>${COUNTRY_CODES.map(code=>[code,countryLabel(code)]).sort((a,b)=>a[1].localeCompare(b[1])).map(([code,label])=>`<option value="${code}" ${activeUser.country===code?'selected':''}>${escapeHTML(label)}</option>`).join('')}</select><fieldset class="avatar-field"><legend>Choose your avatar</legend><div class="avatar-grid">${Object.entries(AVATARS).map(([key,glyph])=>`<label class="avatar-choice"><input type="radio" name="avatar" value="${key}" ${validAvatar(activeUser.avatar,activeUser.customAvatar)===key?'checked':''}><span class="profile-avatar" aria-hidden="true">${glyph}</span><small>${key}</small></label>`).join('')}</div><div class="custom-avatar-upload"><label class="custom-avatar-choice"><input type="radio" name="avatar" id="customAvatarRadio" value="custom" ${activeUser.avatar==='custom'?'checked':''} ${validPhoto(activeUser.customAvatar)?'':'disabled'}><span id="customAvatarPreview" class="profile-avatar">${validPhoto(activeUser.customAvatar)?avatarContent('custom',activeUser.customAvatar):'📷'}</span><span>Custom photo</span></label><label class="upload-label" for="avatarUpload">Upload photo from device</label><input id="avatarUpload" type="file" accept="image/jpeg,image/png,image/webp"><p class="meta">JPG, PNG or WebP · up to 10 MB · automatically cropped and compressed. Choose a preset avatar and save to remove your custom photo.</p><p id="avatarUploadStatus" class="meta" role="status"></p></div></fieldset><label class="check-label leaderboard-consent"><input type="checkbox" id="leaderboardOptIn" ${activeUser.leaderboardOptIn?'checked':''}> Join the leaderboard</label><p class="meta">If enabled, signed-in learners can see your display name, avatar, selected country and XP. Your email and detailed progress stay private. Turn this off and save to remove your entry.</p><p id="displayNameStatus" class="meta" role="status">${activeUser.profileName?'Edit your profile and save your changes.':'Enter your name to sync your cloud profile.'}</p><button type="submit" class="primary">Save profile</button></form>`;}
const leaderboardDoc=uid=>sdk.doc(db,'leaderboard',uid);
function cloudXP(data){return keys.reduce((total,k)=>{const n=data.lessons?.[k]?.score;return total+(Number.isInteger(n)&&n>=0&&n<=QUIZ_SIZE?n*10:0);},0);}
async function syncLeaderboard(uid,profilePatch=null){
 if(auth?.currentUser?.uid!==uid)throw new Error('Please log in again.');
 // Read current server progress inside the transaction; profile edits cannot replace lessons.
 return sdk.runTransaction(db,async tx=>{
  const ref=userDoc(uid),snap=await tx.get(ref),data=snap.exists()?snap.data():{};
  const next={...data,...(profilePatch||{})};
  if(profilePatch)tx.set(ref,profilePatch,{merge:true});
  if(next.leaderboardOptIn===true&&profileName(next.displayName)){
   tx.set(leaderboardDoc(uid),{displayName:profileName(next.displayName),country:validCountry(next.country),avatar:validAvatar(next.avatar,next.customAvatar),...(validAvatar(next.avatar,next.customAvatar)==='custom'?{customAvatar:validPhoto(next.customAvatar)}:{}),xp:cloudXP(next)});
  }else if(profilePatch)tx.delete(leaderboardDoc(uid));
 });
}
let boardRequest=0;
async function openLeaderboard(){
 const head=`<div class="page-head"><span class="eyebrow">MALAYQUEST COMMUNITY</span><h1>Leaderboard</h1><p>Celebrate learning progress together. Rankings are based on your best lesson scores.</p></div>`;
 const request=++boardRequest,uid=activeUser?.id;
 if(!uid){show(`${head}<article class="card"><h2>Join the community</h2><p>Log in to view the leaderboard. Guest learning progress stays on this device.</p>${btn('Log in / Sign up','account')}</article>`,'leaderboard');return;}
 show(`${head}<article class="card leaderboard-card" id="boardContent"><p>Loading leaderboard…</p></article>`,'leaderboard');
 const el=document.querySelector('#boardContent');const live=()=>request===boardRequest&&activeUser?.id===uid&&el.isConnected;
 try{
  let syncWarning='';if(activeUser.leaderboardOptIn){try{await timeout(syncLeaderboard(uid));}catch{syncWarning='Your leaderboard entry could not be refreshed. Please try again.';}}
  if(!live())return;
  const result=await timeout(sdk.getDocsFromServer(sdk.query(sdk.collection(db,'leaderboard'),sdk.orderBy('xp','desc'),sdk.limit(100))));
  if(!live())return;
  const rows=result.docs.map(d=>({id:d.id,...d.data()})).filter(r=>Number.isInteger(r.xp)&&r.xp>=0&&r.xp<=2250&&profileName(r.displayName));
  let rank=0,prev=null;
  const body=rows.map((r,i)=>{if(r.xp!==prev)rank=i+1;prev=r.xp;return `<tr class="${r.id===uid?'my-rank':''}"><td><b>${rank<=3?['🥇','🥈','🥉'][rank-1]:rank}</b></td><td><span class="rank-name"><span class="profile-avatar" aria-hidden="true">${avatarContent(r.avatar,r.customAvatar)}</span><strong>${escapeHTML(profileName(r.displayName))}${r.id===uid?' (You)':''}</strong></span></td><td>${r.country&&validCountry(r.country)?escapeHTML(countryLabel(r.country)):'—'}</td><td><strong>${r.xp.toLocaleString('en-US')} XP</strong></td></tr>`;}).join('');
  const mine=rows.find(r=>r.id===uid);
  el.innerHTML=`<div class="admin-toolbar"><div><h2>Top learners</h2><p class="meta">Top 100 opted-in learners · All-time best lesson XP · ${rows.length} shown</p></div>${btn('↻ Refresh','leaderboard','secondary')}</div><div class="account-note">${activeUser.leaderboardOptIn?(mine?`You have ${mine.xp} XP on the leaderboard.`:'Your entry is not in the displayed top 100 or has not synced yet.'):'You are not sharing your profile. Join from Account if you want to participate.'} ${btn('Edit profile','account','secondary')}</div>${syncWarning?`<p role="alert">${syncWarning}</p>`:''}${rows.length?`<div class="admin-table-wrap"><table class="admin-table leaderboard-table"><thead><tr><th>Rank</th><th>Learner</th><th>Country / region</th><th>XP</th></tr></thead><tbody>${body}</tbody></table></div>`:'<p>No learners have joined yet. Be the first!</p>'}<p class="meta board-note">Equal XP shares a rank within the displayed results. This is a friendly practice leaderboard, not a verified exam result.</p>`;
 }catch(err){if(live())el.innerHTML=`<h2>Leaderboard unavailable</h2><p>${escapeHTML(message(err))}</p><p class="meta">Make sure the V6.1.6.1 Firestore rules are published.</p>${btn('Try again','leaderboard')}`;}
}


// V6.2 — streak & achievement badges, derived from existing activity and scores.
function validActivityDays(data){
 if(!data||typeof data!=='object'||Array.isArray(data))return [];
 return Object.keys(data).filter(k=>data[k]===true&&/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(Date.parse(k+'T00:00:00Z'))&&new Date(k+'T00:00:00Z').toISOString().slice(0,10)===k&&k<=mytDay(new Date())).sort();
}
function streakStats(days=learningDays,today=mytDay(new Date())){
 const all=validActivityDays(days).filter(d=>d<=today), set=new Set(all), stamp=Date.parse(today+'T00:00:00Z'), dayAt=n=>new Date(stamp-n*86400000).toISOString().slice(0,10);
 let current=0,offset=set.has(today)?0:1;while(set.has(dayAt(offset+current)))current++;
 let longest=0,run=0,prev=null;for(const day of all){const ms=Date.parse(day+'T00:00:00Z');run=prev!==null&&ms-prev===86400000?run+1:1;longest=Math.max(longest,run);prev=ms;}
 return {current,longest,todayDone:set.has(today),week:Array.from({length:7},(_,i)=>{const day=dayAt(6-i);return {day,done:set.has(day)};})};
}
function updateStreakHeader(){const el=document.querySelector('#streakCount');if(el){const n=streakStats().current;el.textContent=n;el.parentElement.setAttribute('aria-label',`${n} day learning streak. View progress`);}}
function achievementData(){const st=streakStats();return [['🌱','First step','Answer a question or earn XP',st.longest>0||xp()>0],['🎯','First mastery','Master any lesson',allCompleted()>0],['⚡','XP explorer','Earn 500 XP',xp()>=500],['🔥','On a roll','Reach a 3-day streak',st.longest>=3],['🌟','One week strong','Reach a 7-day streak',st.longest>=7],['🌿','Beginner graduate','Master all Beginner lessons',completed(0)===3],['🧭','Intermediate graduate','Master all Intermediate lessons',completed(1)===3],['🏅','Advanced graduate','Master all Advanced lessons',completed(2)===3],['🏆','MalayQuest master','Master all 9 lessons',allCompleted()===9]];}
function achievementPanel(){const st=streakStats(),badges=achievementData();
 return `<section class="card streak-panel"><div class="admin-toolbar"><div><span class="eyebrow">DAILY STREAK</span><h2>🔥 ${st.current} ${st.current===1?'day':'days'} in a row</h2><p>${st.todayDone?'You practiced today. Keep it going!':'Answer at least one question today to keep your streak going.'}</p></div><div class="streak-best"><b>${st.longest}</b><small>Best streak</small></div></div><div class="streak-week">${st.week.map(({day,done})=>`<div><small>${new Date(day+'T00:00:00Z').toLocaleDateString('en',{weekday:'short',timeZone:'UTC'})}</small><span class="${done?'done':''}" aria-label="${day}: ${done?'practiced':'not practiced'}">${done?'✓':'·'}</span><small>${day.slice(8)}</small></div>`).join('')}</div><p class="meta">Days use Malaysia time (MYT). ${activeUser?'Based on recorded cloud learning activity.':'Guest streak is saved on this browser only.'}</p></section><section class="card badge-panel"><div class="admin-toolbar"><div><h2>Achievement badges</h2><p class="meta">Complete learning milestones to unlock badges.</p></div><strong>${badges.filter(b=>b[3]).length}/${badges.length} unlocked</strong></div><div class="badge-grid">${badges.map(([icon,title,desc,earned])=>`<article class="achievement ${earned?'earned':'locked'}"><span class="achievement-icon" aria-hidden="true">${icon}</span><b>${title}</b><small>${desc}</small><span class="achievement-state">${earned?'✓ Unlocked':'🔒 Locked'}</span></article>`).join('')}</div></section>`;
}
// Google provider linking preserves the existing UID; no cross-account data copying.
function googleLinkPanel(){const linked=auth?.currentUser?.providerData?.some(p=>p.providerId==='google.com');return `<section class="google-section"><h2>Google account</h2><p class="meta">${linked?'Google is linked to this account. You can use Google to sign in.':'Link Google while logged in to keep your existing account and cloud progress.'}</p>${linked?'':btn('<span class="google-g" aria-hidden="true">G</span> Link Google account','linkGoogle','secondary google-button')}<p id="googleLinkStatus" role="status" class="meta"></p></section>`;}
async function googleAuth(link){
 if(authBusy||loadingAccount)return;
 const notice=document.querySelector(link?'#googleLinkStatus':'#accountError');if(!auth){if(notice)notice.textContent='Firebase is still connecting. Try again.';return;}
 const button=document.querySelector(link?'[data-action="linkGoogle"]':'#googleSignIn'),uid=activeUser?.id;
 if(link&&(!cloudReady||!uid||auth.currentUser?.uid!==uid))return;
 authBusy=true;if(button)button.disabled=true;if(notice)notice.textContent='Opening Google sign-in…';
 try{const provider=new sdk.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
  if(link){const result=await sdk.linkWithPopup(auth.currentUser,provider);if(result.user.uid!==uid)throw new Error('Account changed unexpectedly. Please sign in again.');await syncAccountMetadata(result.user,{}).catch(()=>{});accountPage();toast('Google linked to your existing account.');}
  else{const result=await sdk.signInWithPopup(auth,provider);await loadUser(result.user);}
 }catch(err){const detail=({'auth/account-exists-with-different-credential':'This email already has an account. Log in with your original method, then link Google in Account.','auth/credential-already-in-use':'This Google account is already linked to another account. No progress was moved.','auth/email-already-in-use':'This email is already used by another account. No progress was moved.','auth/provider-already-linked':'Google is already linked to this account.','auth/popup-closed-by-user':'Google sign-in was cancelled.','auth/popup-blocked':'Allow pop-ups for this site, then try again in Chrome or Safari.','auth/unauthorized-domain':'Add this website domain to Firebase Authentication authorized domains.','auth/operation-not-allowed':'Google sign-in must be enabled in Firebase Authentication.'})[err?.code]||message(err);if(notice?.isConnected)notice.textContent=detail;else toast(detail);}
 finally{authBusy=false;if(button)button.disabled=false;}
}
// Theme is device-specific, to avoid changing the cloud profile or layout.
function applyTheme(theme){const dark=theme==='dark';document.documentElement.dataset.theme=dark?'dark':'light';const b=document.querySelector('#themeToggle');if(b){b.textContent=dark?'☀':'☾';b.title=dark?'Switch to light mode':'Switch to dark mode';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(dark));}document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#17251f':'#123b35');}
applyTheme(readStore('malayquest-theme-v62','light'));
document.querySelector('#themeToggle')?.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(theme);writeStore('malayquest-theme-v62',theme);});
// One public announcement, no personal user fields. Only Firestore admins can publish.
let currentAnnouncement=null,announcementReady=false;
const announcementDoc=()=>sdk.doc(db,'announcements','current');
function renderAnnouncement(){const el=document.querySelector('#siteAnnouncement');if(!el)return;el.replaceChildren();const data=currentAnnouncement;el.hidden=!data?.active;if(el.hidden)return;const label=document.createElement('strong'),title=document.createElement('h2'),body=document.createElement('p');label.className='eyebrow';label.textContent='📣 MALAYQUEST ANNOUNCEMENT';title.textContent=data.title;body.textContent=data.message;el.append(label,title,body);}
function watchAnnouncement(){sdk.onSnapshot(announcementDoc(),snap=>{currentAnnouncement=snap.exists()?snap.data():null;announcementReady=true;renderAnnouncement();updateNotifications();},()=>{announcementReady=false;});}
function announcementEditor(){const a=currentAnnouncement||{};return `<section class="card announcement-editor"><h2>📣 Admin announcement</h2><p class="meta">Publish one public message to all visitors. Do not include private information. Publishing replaces the previous announcement.</p><form id="announcementForm"><label for="announcementTitle">Title</label><input id="announcementTitle" required maxlength="100" value="${escapeHTML(a.title||'')}"><label for="announcementMessage">Message</label><textarea id="announcementMessage" required maxlength="1000" rows="4">${escapeHTML(a.message||'')}</textarea><p class="meta" id="announcementStatus" role="status">${announcementReady?(a.active?'Currently published.':'No active announcement.'):'Connecting to announcements…'}</p><div class="actions"><button class="primary" type="submit">Publish announcement</button><button class="secondary" type="button" id="unpublishAnnouncement">Unpublish</button></div></form></section>`;}
async function editAnnouncement(form,remove=false){const v=adminView;if(!v||!adminAllowed||!adminLive(v)||form.dataset.busy==='true')return;const status=form.querySelector('#announcementStatus'),controls=form.querySelectorAll('button');const title=form.querySelector('#announcementTitle').value.trim(),messageText=form.querySelector('#announcementMessage').value.trim();if(!remove&&(!title||!messageText)){status.textContent='Enter a title and message.';return;}form.dataset.busy='true';controls.forEach(b=>b.disabled=true);status.textContent=remove?'Removing announcement…':'Publishing…';try{if(!await requireAdmin(v))return;await writeAnnouncementHistory(title,messageText,remove);if(adminLive(v)){status.textContent=remove?'Announcement removed.':'Announcement published.';toast(status.textContent);}}catch(err){if(form.isConnected)status.textContent=message(err);}finally{form.dataset.busy='false';controls.forEach(b=>b.disabled=false);}}
app.addEventListener('submit',e=>{if(e.target.id==='announcementForm'){e.preventDefault();editAnnouncement(e.target);}});
app.addEventListener('click',e=>{const button=e.target.closest('#unpublishAnnouncement');if(button){editAnnouncement(button.closest('form'),true);}});

// V6.3 — admin insights, reports, maintenance and in-app notifications.
// Stable question keys use lesson + type + exact prompt, independently of shuffle order.
function questionId(l,i,q){const text=q.label+'|'+q.prompt;let hash=2166136261;for(let j=0;j<text.length;j++)hash=Math.imul(hash^text.charCodeAt(j),16777619);return `${lessonKey(l,i)}_${(hash>>>0).toString(16)}`;}
const questionCatalog=new Map();
for(let l=0;l<levels.length;l++)for(let i=0;i<levels[l].lessons.length;i++)for(const q of buildQuestions(l,i))questionCatalog.set(questionId(l,i,q),{lesson:lessonKey(l,i),name:levels[l].lessons[i].name,prompt:q.prompt});
function recordQuestion(q,ok){if(!activeUser||!cloudReady)return;const id=questionId(currentLevel,currentLesson,q);if(!questionCatalog.has(id))return;const a=pendingAnalytics[id]||{attempts:0,wrong:0};a.attempts++;if(!ok)a.wrong++;pendingAnalytics[id]=a;}
function collectInsights(rows){const countries=new Map(),topics=new Map(keys.map((k,j)=>[k,{name:levels[Math.floor(j/3)].lessons[j%3].name,attempts:0,learners:0}])),questions=new Map();for(const r of rows){const country=validCountry(r.country)||'';countries.set(country,(countries.get(country)||0)+1);const touched=new Set();for(const [id,stat] of Object.entries(r.questionAnalytics||{})){const q=questionCatalog.get(id);if(!q||!Number.isSafeInteger(stat?.attempts)||stat.attempts<1||!Number.isSafeInteger(stat.wrong)||stat.wrong<0||stat.wrong>stat.attempts)continue;const t=topics.get(q.lesson);t.attempts+=stat.attempts;touched.add(q.lesson);const total=questions.get(id)||{...q,attempts:0,wrong:0};total.attempts+=stat.attempts;total.wrong+=stat.wrong;questions.set(id,total);}for(const id of touched)topics.get(id).learners++;}return {countries:[...countries].sort((a,b)=>b[1]-a[1]),topics:[...topics.values()].sort((a,b)=>b.attempts-a.attempts),questions:[...questions.values()].sort((a,b)=>b.wrong/b.attempts-a.wrong/a.attempts||b.attempts-a.attempts)};}
function adminUpgradePanels(v){const stats=collectInsights(v.rows),n=v.rows.length;return `<section class="card upgrade-panel"><h2>Country analytics</h2><p class="meta">Self-selected country or region · ${n} loaded profiles</p>${stats.countries.length?stats.countries.map(([c,count])=>`<div class="insight-row"><b>${escapeHTML(c?countryLabel(c):'Not selected')}</b>${bar(n?Math.round(count/n*100):0)}<span>${count}</span></div>`).join(''):'<p>No profiles yet.</p>'}</section><section class="card upgrade-panel"><h2>Popular lessons</h2><p class="meta">Checked answers and unique learners since V6.3 · includes repeat attempts · signed-in users only</p><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Lesson</th><th>Answers</th><th>Learners</th></tr></thead><tbody>${stats.topics.map(t=>`<tr><td>${escapeHTML(t.name)}</td><td>${t.attempts}</td><td>${t.learners}</td></tr>`).join('')}</tbody></table></div></section><section class="card upgrade-panel"><h2>Question analytics</h2><p class="meta">Hardest questions by wrong-answer rate. Showing up to 25 questions with at least 3 recorded attempts; counts include repeats, not unique learners.</p>${stats.questions.some(q=>q.attempts>=3)?`<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Question / lesson</th><th>Attempts</th><th>Wrong</th><th>Error rate</th></tr></thead><tbody>${stats.questions.filter(q=>q.attempts>=3).slice(0,25).map(q=>`<tr><td>${escapeHTML(q.prompt)}<br><small>${escapeHTML(q.name)}</small></td><td>${q.attempts}</td><td>${q.wrong}</td><td>${Math.round(q.wrong/q.attempts*100)}%</td></tr>`).join('')}</tbody></table></div>`:'<p>No questions have at least 3 attempts yet.</p>'}</section><section class="card upgrade-panel"><h2>Maintenance mode</h2><p class="meta">Pause learning and quiz progress writes. Accounts, existing progress and administrator access stay available. Users with pending saves can retry after maintenance.</p><form id="maintenanceForm"><label class="check-label"><input type="checkbox" id="maintenanceEnabled" ${maintenance.active?'checked':''}> Enable maintenance mode</label><label for="maintenanceMessage">Public message</label><textarea id="maintenanceMessage" maxlength="500" rows="3">${escapeHTML(maintenance.message||'MalayQuest is temporarily under maintenance. Please try again later.')}</textarea><button class="primary" type="submit">Save maintenance settings</button><p id="maintenanceStatus" role="status" class="meta"></p></form></section><section class="card upgrade-panel"><div class="admin-toolbar"><div><h2>Feedback & question reports</h2><p class="meta">Latest 100 private reports. Mark resolved or reopen.</p></div><button type="button" class="secondary" id="refreshReports">Refresh</button></div><div id="adminReports" role="region">Loading reports…</div></section><section class="card upgrade-panel"><div class="admin-toolbar"><div><h2>Announcement history</h2><p class="meta">Latest 50 publish/unpublish events from V6.3 onward.</p></div><button type="button" class="secondary" id="refreshHistory">Refresh</button></div><div id="adminHistory" role="region">Loading history…</div></section>`;}
// Maintenance: public setting, enforced for protected cloud writes by rules.
let maintenance={active:false,message:''},maintenanceReady=false;
const maintenanceDoc=()=>sdk.doc(db,'settings','maintenance');
function learningBlocked(){return maintenance.active===true;}
function maintenancePage(){show(`<article class="card upgrade-panel"><span class="eyebrow">TEMPORARILY UNAVAILABLE</span><h1>Under maintenance</h1><p>${escapeHTML(maintenance.message||'Learning is temporarily paused. Please try again later.')}</p><p class="meta">Your saved progress is unchanged. Return to your lesson when maintenance is complete.</p>${btn('Back to home','home','secondary')}</article>`,'maintenance');}
function watchMaintenance(){sdk.onSnapshot(maintenanceDoc(),snap=>{maintenance=snap.exists()?snap.data():{active:false,message:''};maintenanceReady=true;const el=document.querySelector('#maintenanceNotice');if(el){el.hidden=!learningBlocked();el.textContent=learningBlocked()?'🛠 '+(maintenance.message||'Learning is temporarily paused.'):'';}if(learningBlocked()&&(document.querySelector('.nav.active')?.dataset.page==='learn'||document.querySelector('.nav.active')?.dataset.page==='practice')){if(recognition){recognition.abort();recognition=null;}maintenancePage();}updateNotifications();},()=>{maintenanceReady=false;});}
async function saveMaintenance(form){const v=adminView;if(!v||!adminAllowed||!adminLive(v))return;const b=form.querySelector('button'),notice=form.querySelector('#maintenanceStatus');b.disabled=true;try{if(!await requireAdmin(v))return;await timeout(sdk.setDoc(maintenanceDoc(),{active:form.querySelector('#maintenanceEnabled').checked,message:form.querySelector('#maintenanceMessage').value.trim().slice(0,500),updatedAt:sdk.serverTimestamp()}));notice.textContent='Maintenance settings saved.';toast(notice.textContent);}catch(e){notice.textContent=message(e);}finally{b.disabled=false;}}
// The current announcement and history event commit together.
async function writeAnnouncementHistory(title,body,remove){const batch=sdk.writeBatch(db);if(remove)batch.delete(announcementDoc());else batch.set(announcementDoc(),{title,message:body,active:true,updatedAt:sdk.serverTimestamp()});const previous=currentAnnouncement||{};const event=sdk.doc(sdk.collection(db,'announcementHistory'));batch.set(event,{action:remove?'unpublish':'publish',title:remove?String(previous.title||'').slice(0,100):title,message:remove?String(previous.message||'').slice(0,1000):body,createdAt:sdk.serverTimestamp()});await timeout(batch.commit());if(adminView)loadAdminHistory(adminView);}
let feedbackDraft=null;
function openFeedback(report){if(!activeUser||!cloudReady){toast('Log in to send feedback or report a question.');accountPage();return;}const q=report?quiz?.questions?.[quiz.index]:null;if(report&&!q)return;feedbackDraft={uid:activeUser.id,kind:report?'question':'feedback',questionId:q?questionId(currentLevel,currentLesson,q):'',question:q?String(q.prompt).slice(0,500):'',lesson:q?levels[currentLevel].lessons[currentLesson].name:''};const d=document.querySelector('#feedbackDialog');d.querySelector('#feedbackTitle').textContent=report?'Report this question':'Send feedback';d.querySelector('#feedbackContext').textContent=q?`${feedbackDraft.lesson} · ${feedbackDraft.question}`:'Tell us how we can improve MalayQuest.';d.querySelector('#feedbackText').value='';d.querySelector('#feedbackStatus').textContent='';d.showModal();}
async function sendFeedback(e){e.preventDefault();const form=e.target,notice=form.querySelector('#feedbackStatus'),b=form.querySelector('[type=submit]'),text=form.querySelector('#feedbackText').value.trim(),draft=feedbackDraft;if(!draft||draft.uid!==activeUser?.id||draft.uid!==auth?.currentUser?.uid||!text||b.disabled)return;b.disabled=true;try{await timeout(sdk.addDoc(sdk.collection(db,'reports'),{...draft,message:text,status:'open',createdAt:sdk.serverTimestamp()}));notice.textContent='Report sent. Thank you!';form.querySelector('#feedbackText').value='';feedbackDraft=null;toast(notice.textContent);}catch(err){notice.textContent=message(err);}finally{b.disabled=false;}}
async function loadAdminReports(v){const el=document.querySelector('#adminReports');if(!el||!adminLive(v))return;el.textContent='Loading reports…';try{if(!await requireAdmin(v))return;const snap=await timeout(sdk.getDocsFromServer(sdk.query(sdk.collection(db,'reports'),sdk.orderBy('createdAt','desc'),sdk.limit(100))));if(!adminLive(v)||!el.isConnected)return;el.innerHTML=snap.docs.length?snap.docs.map(doc=>{const d=doc.data();return `<article class="admin-entry"><div class="admin-toolbar"><b>${d.kind==='question'?'Question report':'Feedback'} · ${d.status==='resolved'?'Resolved':'Open'}</b><small>${escapeHTML(adminDate(validDate(d.createdAt)))}</small></div><p class="meta">UID: ${escapeHTML(d.uid||'')}</p>${d.kind==='question'?`<p><b>${escapeHTML(d.lesson||'')}</b> · ${escapeHTML(d.question||'')}</p>`:''}<p class="entry-message">${escapeHTML(d.message||'')}</p><button type="button" class="secondary report-status" data-id="${escapeHTML(doc.id)}" data-status="${d.status==='resolved'?'open':'resolved'}">${d.status==='resolved'?'Reopen':'Mark resolved'}</button></article>`;}).join(''):'<p>No reports yet.</p>';}catch(err){if(el.isConnected)el.textContent=message(err);}}
async function loadAdminHistory(v){const el=document.querySelector('#adminHistory');if(!el||!adminLive(v))return;el.textContent='Loading history…';try{if(!await requireAdmin(v))return;const snap=await timeout(sdk.getDocsFromServer(sdk.query(sdk.collection(db,'announcementHistory'),sdk.orderBy('createdAt','desc'),sdk.limit(50))));if(!adminLive(v)||!el.isConnected)return;el.innerHTML=snap.docs.length?snap.docs.map(doc=>{const d=doc.data();return `<article class="admin-entry"><div class="admin-toolbar"><b>${d.action==='unpublish'?'Unpublished':'Published'} · ${escapeHTML(d.title||'')}</b><small>${escapeHTML(adminDate(validDate(d.createdAt)))}</small></div><p class="entry-message">${escapeHTML(d.message||'')}</p></article>`;}).join(''):'<p>No history recorded yet.</p>';}catch(err){if(el.isConnected)el.textContent=message(err);}}
function loadAdminExtras(v){loadAdminReports(v);loadAdminHistory(v);}
app.addEventListener('submit',e=>{if(e.target.id==='maintenanceForm'){e.preventDefault();saveMaintenance(e.target);}});
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const v=adminView;if(b.id==='refreshReports'&&v)loadAdminReports(v);if(b.id==='refreshHistory'&&v)loadAdminHistory(v);if(b.classList.contains('report-status')&&v&&adminAllowed&&adminLive(v)){b.disabled=true;try{if(!await requireAdmin(v))return;await timeout(sdk.updateDoc(sdk.doc(db,'reports',b.dataset.id),{status:b.dataset.status}));await loadAdminReports(v);}catch(err){toast(message(err));}finally{b.disabled=false;}}});
document.querySelector('#feedbackForm').addEventListener('submit',sendFeedback);document.querySelector('#closeFeedback').onclick=()=>document.querySelector('#feedbackDialog').close();
// Notifications are in-app, not push/email. Read state is per account on this browser.
function notificationItems(){const items=[];if(currentAnnouncement?.active){const a=currentAnnouncement;items.push({id:'announcement:'+String(iso(a.updatedAt)||a.title+'|'+a.message),icon:'📣',title:a.title,body:a.message});}if(learningBlocked())items.push({id:'maintenance:'+String(iso(maintenance.updatedAt)||maintenance.message),icon:'🛠',title:'Maintenance mode',body:maintenance.message||'Learning is temporarily paused.'});if(!activeUser||cloudReady){for(const [icon,title,desc,earned] of achievementData())if(earned)items.push({id:'badge:'+title,icon,title:'Achievement unlocked: '+title,body:desc});const st=streakStats();if(!st.todayDone&&st.current>0)items.push({id:'streak:'+mytDay(new Date()),icon:'🔥',title:'Keep your streak alive',body:'Answer a question today to continue your streak.'});}return items;}
function notificationKey(){return 'malayquest-v63-notifications:'+(activeUser?.id||'guest');}
function notificationSeen(){const v=readStore(notificationKey(),[]);return Array.isArray(v)?v:[];}
function updateNotifications(){const count=document.querySelector('#notificationCount');if(!count)return;const seen=new Set(notificationSeen()),n=notificationItems().filter(x=>!seen.has(x.id)).length;count.hidden=!n;count.textContent=n;count.parentElement.setAttribute('aria-label',`Notifications: ${n} unread`);if(document.querySelector('#notificationItems'))renderNotificationList();}
function renderNotificationList(){const el=document.querySelector('#notificationItems');if(!el)return;const seen=new Set(notificationSeen()),items=notificationItems();el.innerHTML=items.length?items.map(x=>`<article class="admin-entry notification-item ${seen.has(x.id)?'read':'unread'}"><span aria-hidden="true">${x.icon}</span><div><b>${escapeHTML(x.title)}</b><p class="entry-message">${escapeHTML(x.body)}</p><small>${seen.has(x.id)?'Read':'New'}</small></div></article>`).join(''):'<p>No notifications yet.</p>';}
function notificationsPage(){show(`<div class="page-head"><span class="eyebrow">YOUR UPDATES</span><h1>Notifications</h1><p>Announcements, achievements and learning reminders.</p></div><section class="card upgrade-panel"><button type="button" class="secondary" id="markNotifications">Mark all as read</button><div id="notificationItems"></div><p class="meta">In-app only. Read status is saved in this browser for the current account.</p></section>`,'notifications');renderNotificationList();document.querySelector('#markNotifications').onclick=()=>{if(writeStore(notificationKey(),[...new Set([...notificationSeen(),...notificationItems().map(x=>x.id)])].slice(-200)))updateNotifications();else toast('Could not save read status.');};}
updateAccount();home();bootFirebase();
