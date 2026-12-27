const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>` : esc(label);
const page = (title, html) => `<section class="wrap"><h2>${esc(title)}</h2>${html}</section>`;
const list = (items, render, empty) => items.length ? `<div class="grid">${items.map(render).join('')}</div>` : `<div class="empty">${empty}</div>`;
const byDate = a => [...a].sort((x, y) => String(y.date).localeCompare(String(x.date)));

const eventCard = e => `<a class="card" href="#/conference/${e.year}"><div class="meta">${esc(e.no)} symposium · ${esc(e.date)}</div><strong>${esc(e.title)}</strong><div class="meta">${esc(e.place)}</div></a>`;
const notices = n => list(byDate(SITE.notices).slice(0, n), x => `<div class="card"><div class="meta">${esc(x.date)}</div><strong>${esc(x.title)}</strong><p>${esc(x.body)}</p></div>`, 'No notices yet.');

const webinarCard = (w, full) => `<div class="card">${photoByName[nameKey(w.speaker)] ? `<img class="wphoto" src="${esc(photoByName[nameKey(w.speaker)])}" alt="${esc(w.speaker)}">` : ''}<div class="meta">${w.dateLabel ? esc(w.dateLabel) : `${esc(w.date)} ${esc(w.time)}`}</div><strong>${esc(w.title)}</strong><div>${esc(w.speaker)} <span class="meta">${esc(w.affiliation)}</span></div>${siteLink(w.speaker)}${full && w.abstract?.trim() ? `<p class="abstract">${esc(w.abstract.trim())}</p>` : ''}${w.link ? link(w.link, 'Join') : ''} ${w.video ? link(w.video, 'Watch recording') : ''}</div>`;
// 오늘(한국 시간) 이후의 웨비나만, 가까운 날짜부터
const upcoming = () => {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });
  return byDate(SITE.webinars).filter(w => w.date >= today).reverse();
};

// "이름 (소속)" 한 줄을 연자 카드로 바꿉니다
const nameKey = n => n.toLowerCase().replace(/[^a-z]/g, '');
const photoByName = Object.fromEntries(Object.entries(SITE.speakerPhotos).map(([n, f]) => [nameKey(n), f]));
// 이름에 맞는 연구실(Lab website) 또는 소개(Profile) 버튼
const linkKey = n => nameKey(n.replace(/^(Prof|Dr)\.\s*/, '').replace(/,.*$/, '').replace(/\(.*?\)/g, ''));
const byLinkKey = o => Object.fromEntries(Object.entries(o || {}).map(([n, u]) => [linkKey(n), u]));
const labByName = byLinkKey(SITE.labLinks), profileByName = byLinkKey(SITE.profileLinks);
const siteLink = name => {
  const lab = labByName[linkKey(name)], url = lab || profileByName[linkKey(name)];
  return url ? `<a class="lab" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(name)} ${lab ? 'lab website' : 'profile'}">${lab ? 'Lab website' : 'Profile'} ↗</a>` : '';
};
const toCard = line => {
  const [, name, affiliation = ''] = line.match(/^(.*?)\s*(?:\((.*)\))?$/);
  return { name, affiliation, img: photoByName[nameKey(name)] };
};

function eventDetail(e, tab) {
  if (!e) return page('Conferences', '<div class="empty">Meeting not found.</div>');
  const lines = a => a.map(x => `<p>${esc(x).replace(/https?:\/\/[^\s)]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)}</p>`).join('');
  const names = a => `<ul class="cols">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const people = a => `<div class="people">${a.map(c => `<div>${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy">` : `<i>${esc(c.name.split(/[ -]/).map(w => w[0]).join('').slice(0, 3))}</i>`}<strong>${esc(c.name)}</strong><span>${esc(c.affiliation)}</span>${siteLink(c.name)}</div>`).join('')}</div>`;
  // 2023 구글 사이트 형식: 세션별 색, 시간 열, 날짜별 큰 제목
  const program = lines => {
    let session = 0, color = 0;
    return lines.map(l => {
      if (/^Day \d/.test(l)) { color = 0; return `<h3 class="day">${esc(l)}</h3>`; }
      const head = l.match(/^((?:Session|Educational Workshop|Editor session)[^(]*(?:\([^)]*\)[^(]*?)??)\s*(\(.*\))?$/);
      if (head) {
        color = session++ % 4 + 1;
        const chair = head[2] || '';
        return `<div class="row c${color} session"><b>${esc(head[1])}</b> ${esc(chair)}</div>`;
      }
      const t = l.match(/^(\d{1,2}:\d\d(?:\s*[ap]m)?\s*[-–]\s*(?:\d{1,2}:\d\d(?:\s*[ap]m)?)?)\s*(.*)$/i);
      const time = t ? t[1] : '', text = t ? t[2] : l;
      // 2022년 형식: "시간 Session: 제목"
      if (/^Session:/.test(text)) {
        color = session++ % 4 + 1;
        return `<div class="row c${color} session"><b>${esc(text)}</b> ${esc(time)}</div>`;
      }
      if (/lunch|dinner|breakfast|poster session|posters session|award|closing|activity|council|social hour|wrap-up/i.test(text)) color = 0;
      return `<div class="row c${color}"><span>${esc(time)}</span><div>${esc(text)}</div></div>`;
    }).join('');
  };
  const column = (title, a) => a.length ? `<div><h2>${title}</h2><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  const notice = (e.registration || []).filter(x => /capacity|closed earlier|closed after/i.test(x));
  const deadline = (e.registration || []).find(x => /^Registration (deadline|due)/i.test(x));

  // 내용이 있는 메뉴만 만듭니다
  const tabs = [
    ['about', 'About', [
      notice.length && `<div class="notice">${notice.map(x => `<p>${esc(x)}</p>`).join('')}</div>`,
      e.about && `<div class="intro"><img src="images/illustration.jpg" alt=""><div><h2>About the Symposium</h2><p>${esc(e.about)}</p></div></div>`,
      SITE.groupPhotos[e.year] && `<img class="group" src="${esc(SITE.groupPhotos[e.year])}" alt="${esc(e.title)} group photo">`,
      e.welcome && `<h2>Welcome Message</h2>${lines(e.welcome)}`,
      e.poster && `<p class="center"><a href="${esc(e.poster)}" target="_blank"><img class="poster" src="${esc(e.poster)}" alt="${esc(e.title)} poster"></a></p>`,
      `<div class="two">${column('Invited Speakers', e.speakers)}${column('Organizers', e.organizers)}</div>`,
      e.support.length && `<h2 class="center">Host &amp; Support</h2><div class="center">${lines(e.support)}</div>`,
      e.source && `<p class="center">${link(e.source, 'View original event page')}</p>`
    ].filter(Boolean).join('')],
    ['speakers', 'Speakers', e.speakerCards ? people(e.speakerCards) : e.speakers.length ? people(e.speakers.map(toCard)) : ''],
    ['program', 'Program', e.program.length ? `<div class="schedule">${program(e.program)}</div>` : ''],
    ['registration', 'Registration', e.registration?.length ? lines(e.registration) : ''],
    ['location', 'Location', e.location?.length ? lines(e.location) : ''],
    ['contact', 'Contact', e.contact?.length ? lines(e.contact) : '']
  ].filter(t => t[2]);
  const cur = tabs.find(t => t[0] === tab) || tabs[0];
  const first = cur === tabs[0];
  return `<div class="event"><div class="banner"><div class="tabs">${tabs.map(t => `<a class="${t === cur ? 'on' : ''}" href="#/conference/${e.year}/${t[0]}">${t[1]}</a>`).join('')}</div>`
    + `<h1>${esc(first ? e.title + (e.year === '2019' ? '' : ' Symposium') : cur[1])}</h1><hr>`
    + (first ? `<p>${esc(e.date)} | ${esc(e.place)}</p>${deadline ? `<p>${esc(deadline)}</p>` : ''}` : '')
    + `</div><section class="wrap">${cur[2]}</section></div>`;
}

// 연혁: 심포지엄(archive.js)과 웨비나 연자(content.js)를 연도별로 묶습니다
function history() {
  const talks = Object.fromEntries(SITE.webinarHistory.map(h => [h.year, h.speakers]));
  const years = [...new Set([...ARCHIVE.map(e => e.year), ...Object.keys(talks)])].sort().reverse();
  return `<ol class="timeline">${years.map(y => {
    const e = ARCHIVE.find(x => x.year === y);
    const name = e && (e.year === '2019' ? 'Technology in K4DN' : `${e.title} Symposium`);
    return `<li><b>${esc(y)}</b><div>`
      + (e ? `<a href="#/conference/${e.year}">${esc(name)}</a><span>the ${esc(e.no)} symposium · ${esc(e.place.split(', ').pop())} · ${esc(e.date)}</span>${SITE.chairs[y] ? `<span class="chair">${SITE.chairs[y].includes(',') ? 'Chairs' : 'Chair'}: ${esc(SITE.chairs[y])}</span>` : ''}` : '')
      + (SITE.historyNotes[y] ? `<span>${esc(SITE.historyNotes[y])}</span>` : '')
      + (talks[y] ? `<p><em>Scientific Webinar</em>${esc(talks[y])}</p>` : '')
      + `</div></li>`;
  }).join('')}</ol>`;
}

// 첫 화면
function home() {
  const [latest, ...past] = ARCHIVE;
  const speakers = latest.speakerCards || latest.speakers.map(toCard);
  const faces = speakers.filter(s => s.img);
  const shown = faces.slice(0, 8);
  const more = speakers.length - shown.length;
  const first = ARCHIVE[ARCHIVE.length - 1].year;
  return `<div class="home"><div class="hero"><div class="wrap">
      <div>
        <p class="kicker">Nuclear organization in space and time</p>
        <h1>Korea 4D Nucleome</h1>
        <p>K4DN (Korea 4D Nucleome, 4DN) is a group of Korean scientists interested in the nuclear organization in space and time.</p>
        <p class="actions"><a class="btn solid" href="#/conference/${latest.year}">${esc(latest.title)} Symposium</a><a class="btn" href="#/webinar">Webinars</a></p>
        <dl><div><dt>${ARCHIVE.length}</dt><dd>Symposia</dd></div><div><dt>${esc(first)}</dt><dd>Since</dd></div></dl>
      </div>
      <img src="images/illustration.jpg" alt="">
    </div></div>`
    + `<section class="wrap about">${SITE.intro.map(x => `<div><h2>${esc(x.title)}</h2><p>${esc(x.text)}</p></div>`).join('')}</section>`
    + (SITE.notices.length ? page('Notices', notices(3)) : '')
    + page('Conferences', `<a class="latest" href="#/conference/${latest.year}">
        <span class="tag">Latest symposium</span>
        <strong>${esc(latest.title)}</strong>
        <span>${esc(latest.date)} | ${esc(latest.place)}</span>
        <span class="faces">${shown.map(s => `<img src="${esc(s.img)}" alt="${esc(s.name)}" title="${esc(s.name)}">`).join('')}${more > 0 ? `<em>+${more}</em>` : ''}</span>
      </a>
      <div class="past">${past.map(e => `<a href="#/conference/${e.year}"><b>${esc(e.year)}</b><strong>${esc(e.title)}</strong><span>${esc(e.no)} symposium · ${esc(e.date)}</span><span>${esc(e.place)}</span></a>`).join('')}</div>`)
    + page('History', history())
    + `<section class="wrap coordination"><h3>Coordination</h3>${SITE.coordination.map(x => `<p>${esc(x)}</p>`).join('')}</section>`
    + (upcoming().length ? page('Upcoming Webinar', `<div class="grid">${webinarCard(upcoming()[0])}</div><p><a href="#/webinar">All webinars</a></p>`) : '')
    + `</div>`;
}

// 웨비나 화면
function webinarPage() {
  const next = upcoming();
  const coming = new Set(next.map(w => nameKey(w.speaker)));
  const past = names => names.split(', ').filter(n => !coming.has(nameKey(n)));
  const total = new Set(SITE.webinarHistory.flatMap(h => past(h.speakers).map(nameKey))).size;
  const person = (n, year) => {
    const img = photoByName[nameKey(n)];
    const talk = SITE.webinarTalks[year]?.[n] || {};
    return `<li>${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : `<i>${esc(n.split(/[ -]/).map(w => w[0]).join('').slice(0, 3))}</i>`}<div><strong>${esc(n)}</strong>${talk.date ? `<small>${esc(talk.date)}</small>` : ''}${talk.title ? `<span>${esc(talk.title)}</span>` : ''}${siteLink(n)}</div></li>`;
  };
  return `<div class="event webinar"><div class="banner"><h1>Scientific Webinar</h1><hr><p>Online · Open to all researchers and students</p></div>
    <section class="wrap">
      <p class="lead">${esc(SITE.webinarIntro)}</p>
      <h2>Upcoming</h2>
      ${next.length ? `<div class="grid">${next.map(w => webinarCard(w, true)).join('')}</div>` : '<div class="empty">The next webinar will be announced here.</div>'}
      <h2>How to Join</h2>
      <ol class="steps">${SITE.webinarSteps.map(s => `<li><strong>${esc(s.title)}</strong><span>${esc(s.text)}</span></li>`).join('')}</ol>
      <h2>Past Speakers</h2>
      <p class="count">${total} speakers since 2020 · Each season runs until February of the following year</p>
      ${SITE.webinarHistory.map(h => `<div class="season"><h3>${esc(h.year)}</h3><ul>${past(h.speakers).sort((a, b) => (SITE.webinarTalks[h.year]?.[a]?.date || '9').localeCompare(SITE.webinarTalks[h.year]?.[b]?.date || '9')).map(n => person(n, h.year)).join('')}</ul></div>`).join('')}
    </section></div>`;
}

const routes = {
  '': () => home(),
  conference: (year, tab) => year ? eventDetail(ARCHIVE.find(e => e.year === year), tab)
    : page('Conferences', `<div class="grid">${ARCHIVE.map(eventCard).join('')}</div>`),
  webinar: () => webinarPage(),
  meetings: () => page('Pan-Asia 4DN', `<p class="lead">${esc(SITE.meetingsIntro)}</p><ol class="rotation">${SITE.rotation.map(r => `<li class="${r.year ? 'done' : ''}"><strong>${esc(r.place)}</strong><span>${esc(r.year || 'Upcoming')}</span></li>`).join('')}</ol>` + list(byDate(SITE.meetings), m => `<div class="card"><strong>${m.url.startsWith('#') ? `<a href="${esc(m.url)}">${esc(m.name)}</a>` : link(m.url, m.name)}</strong><div class="meta">${esc(m.date)} · ${esc(m.place)}</div>${m.desc ? `<p>${esc(m.desc)}</p>` : ''}</div>`, 'No meetings listed yet.')),
  sponsors: () => page('Sponsors', list(SITE.sponsors, s => `<div class="card">${s.logo ? `<img src="${esc(s.logo)}" alt="" style="max-width:100%;height:48px;object-fit:contain">` : ''}<div><strong>${link(s.url, s.name)}</strong></div><div class="meta">Supported ${esc(s.years)}</div></div>`, 'No sponsors listed yet.')),
  // 예정된 웨비나는 webinars에 한 번만 적으면 여기에도 나옵니다
  notice: () => page('Notices', (upcoming().length ? `<h3>Upcoming Webinar</h3><div class="grid">${upcoming().map(w => webinarCard(w, true)).join('')}</div><h3>Announcements</h3>` : '') + notices()),
  report: () => {
    const years = Object.keys(SITE.groupPhotos).sort().reverse();
    return page('Gallery', years.map(y => `<h3>${esc(y)} K4DN</h3><img class="group" src="${esc(SITE.groupPhotos[y])}" alt="${esc(y)} group photo" loading="lazy">`).join('')
      + SITE.reports.map(r => `<h3>${esc(r.year)} ${esc(r.title)}</h3><p>${esc(r.summary)}</p><div class="photos">${r.photos.map(x => `<img src="${esc(x)}" alt="${esc(r.title)}" loading="lazy">`).join('')}</div>`).join(''));
  }
};

function render() {
  const [, name = '', arg, tab] = location.hash.split('/');
  app.innerHTML = (routes[name] || routes[''])(arg, tab);
  document.body.classList.toggle('main', !routes[name] || name === '');
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (name === 'conference' ? '' : name)));
  scrollTo(0, 0);
}
addEventListener('hashchange', render);
render();
