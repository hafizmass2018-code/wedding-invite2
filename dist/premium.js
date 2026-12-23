/* Optional editorial chapters. The existing invitation remains usable without this file. */
(() => {
  'use strict';
  const info = typeof eventInfo === 'object' ? eventInfo : null;
  if (!info) return;
  const $ = selector => document.querySelector(selector);
  const words = {
    festivities: ['Wedding festivities', 'திருமண நிகழ்ச்சிகள்'],
    schedule: ['The celebrations', 'கொண்டாட்டங்கள்'],
    sample: ['Sample schedule. Additional event times, dress codes and venues are to be confirmed.', 'மாதிரி அட்டவணை. கூடுதல் நிகழ்ச்சிகளின் நேரம், உடை மற்றும் இடம் உறுதி செய்யப்பட வேண்டும்.'],
    story: ['Our story', 'எங்கள் கதை'],
    storyTitle: ['A collection of moments', 'அழகிய தருணங்கள்'],
    storyNote: ['Illustrative portraits from the invitation collection.', 'அழைப்பிதழுக்கான மாதிரி படங்கள்.'],
    reception: ['Grand reception', 'வரவேற்பு விழா'],
    receptionNote: ['An evening with our families and friends', 'குடும்பத்தினரும் நண்பர்களும் இணையும் மாலை'],
    venue: ['Exact venue to be confirmed', 'இடம் உறுதி செய்யப்பட வேண்டும்'],
    dress: ['Dress code', 'உடை'],
    previous: ['Previous', 'முந்தையது'], next: ['Next', 'அடுத்தது'],
    choose: ['Choose slide', 'படத்தைத் தேர்ந்தெடுக்கவும்'],
    pullTitle: ['Unroll the date', 'தேதியைத் திறக்கவும்'],
    pull: ['Pull or tap the tassel', 'குஞ்சத்தை இழுக்கவும் அல்லது தட்டவும்'],
    scratch: ['Use scratch card instead', 'சுரண்டல் அட்டையைப் பயன்படுத்தவும்'],
    copy: ['Copy location', 'இடத்தை நகலெடுக்கவும்'],
    copied: ['Location copied', 'இடம் நகலெடுக்கப்பட்டது'],
    copyFailed: ['Please select and copy the location above.', 'மேலுள்ள இடத்தைத் தேர்ந்தெடுத்து நகலெடுக்கவும்.'],
    musicOn: ['Play background music', 'பின்னணி இசையை இயக்கவும்'],
    musicOff: ['Pause background music', 'பின்னணி இசையை நிறுத்தவும்']
  };
  const tr = pair => pair[document.documentElement.lang === 'ta' ? 1 : 0];
  const label = key => tr(words[key]);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dayAt = offset => {
    const d = new Date(Date.parse(info.date + 'T12:00:00+05:30') + offset * 86400000);
    return d.toLocaleDateString(document.documentElement.lang === 'ta' ? 'ta-IN' : 'en-IN',
      {weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'Asia/Kolkata'});
  };
  const timeOf = value => new Date(value).toLocaleTimeString(
    document.documentElement.lang === 'ta' ? 'ta-IN' : 'en-IN',
    {hour:'numeric', minute:'2-digit', timeZone:'Asia/Kolkata'}) + ' IST';
  // These additional celebrations are illustrative. Replace them with confirmed details.
  const events = [
    {type:'haldi', name:['Haldi','ஹல்தி'], offset:-2, time:['4:00 PM IST','மாலை 4:00'], dress:['Yellow','மஞ்சள்'], color:'#e6b52b'},
    {type:'mehendi', name:['Mehendi','மெஹந்தி'], offset:-1, time:['5:00 PM IST','மாலை 5:00'], dress:['Green','பச்சை'], color:'#41805c'},
    {type:'family', name:['Family gathering','குடும்பச் சந்திப்பு'], offset:-1, time:['7:00 PM IST','இரவு 7:00'], dress:['Pastels','மென்மையான நிறங்கள்'], color:'#c39bb8'},
    {type:'music', name:['Sangeet','சங்கீத்'], offset:-1, time:['8:30 PM IST','இரவு 8:30'], dress:['Jewel tones','பளிச்சென்ற நிறங்கள்'], color:'#815693'},
    {type:'nikah', name:['Nikah','நிக்காஹ்'], offset:0, time:null, dress:['Ivory & gold','ஐவரி மற்றும் தங்கம்'], color:'#d3b67c'},
    {type:'reception', name:['Reception','வரவேற்பு'], offset:0, time:['8:30 PM IST','இரவு 8:30'], dress:['Sapphire blue & gold','நீலம் மற்றும் தங்க நிறம்'], color:'#27497b'}
  ];
  const story = [
    ['story-1.webp',['In the courtyard','முற்றத்தில்']],
    ['couple-portrait.webp',['The couple','மணமக்கள்']],
    ['story-2.webp',['A quiet moment','அமைதியான தருணம்']],
    ['story-3.webp',['Together, in the evening','மாலை நேரத்தில் ஒன்றாக']]
  ];
  function art(type, index) {
    const id = 'eventArt' + index;
    const palette = {haldi:['#936020','#e7ae39'],mehendi:['#244b3b','#7b9b63'],
      family:['#60405d','#89a0c2'],music:['#432657','#9c71b4'],nikah:['#1f3555','#6c8ab8'],reception:['#172944','#46699d']}[type];
    const line = '#f2d391';
    const rosette = (x,y,r) => `<g transform="translate(${x} ${y})" fill="none" stroke="${line}" stroke-width="1.15">${Array.from({length:12},(_,i)=>`<ellipse cy="${-r*.5}" rx="${r*.16}" ry="${r*.5}" transform="rotate(${i*30})"/>`).join('')}<circle r="${r*.2}"/></g>`;
    const arch = (x,y,w,h) => `<path d="M${x} ${y+h}V${y+h*.38}Q${x} ${y+h*.15} ${x+w/2} ${y}Q${x+w} ${y+h*.15} ${x+w} ${y+h*.38}V${y+h}Z" fill="none" stroke="${line}" stroke-width="2"/>`;
    let motif = '';
    if (type === 'haldi') motif = Array.from({length:13},(_,i)=>rosette(45+i*19,61+24*Math.sin(i*Math.PI/12),13)).join('') + rosette(160,139,28);
    if (type === 'mehendi') motif = rosette(160,87,37) + `<g fill="none" stroke="${line}" stroke-width="2"><path d="M109 152q-22-31-11-43 6-6 18 11l-4-56q0-11 8-11t9 12l5 35-1-58q2-10 10-9t8 12l3 49 4-50q3-11 11-8t7 13l-1 51 8-39q5-10 12-6t4 15l-5 47q-2 20-16 35"/><path d="M119 151q38-15 68 0"/></g>`;
    if (type === 'family') motif = [65,160,255].map((x,i)=>`<g transform="translate(${x} ${i===1?0:17})" stroke="${line}" fill="none"><path d="M0 0v26m-14 14 14-14 14 14-4 42h-20Z" stroke-width="2"/><path d="M-13 44h26m-23 30h20M0 30v51" opacity=".7"/></g>`).join('');
    if (type === 'music') motif = rosette(160,89,42) + `<g fill="none" stroke="${line}" stroke-width="2"><path d="M91 112V52l26-8v48m-26-31 26-8M208 100V42l24-7v46m-24-31 24-7"/><ellipse cx="85" cy="116" rx="7" ry="4"/><ellipse cx="111" cy="96" rx="7" ry="4"/><ellipse cx="202" cy="104" rx="7" ry="4"/><ellipse cx="226" cy="85" rx="7" ry="4"/></g>`;
    if (type === 'nikah') motif = arch(96,20,128,135)+arch(108,31,104,124)+rosette(160,88,26);
    if (type === 'reception') motif = `<g fill="none" stroke="${line}" stroke-width="2"><path d="M160 0v34m-40 18q40 36 80 0m-58-15q18 20 36 0m-62 15h88M124 55v20m18-12v23m18-19v25m18-29v23m18-31v20"/></g>` + rosette(160,122,22);
    return `<svg class="event-art" viewBox="0 0 320 178" preserveAspectRatio="none" role="img" aria-label="" aria-hidden="true"><defs>
      <linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${palette[0]}"/><stop offset=".55" stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[0]}"/></linearGradient>
      <pattern id="${id}p" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M9 0 18 9 9 18 0 9Z" fill="none" stroke="${line}" stroke-width=".5"/></pattern>
      </defs><rect width="320" height="178" fill="url(#${id})"/><rect width="320" height="178" fill="url(#${id}p)" opacity=".26"/>
      <path d="M10 168V26Q10 10 26 10H294q16 0 16 16v142Z" fill="none" stroke="${line}" opacity=".75"/>
      ${motif}</svg>`;
  }
  // Vertical page movement drives the carousel while its content fits on screen.
  // Native horizontal scrolling and controls remain available.
  function scrollCarousel(host, stage, track, slides) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const clamp = n => Math.max(0, Math.min(1, n));
    let enabled = false, visible = false, frame = 0, settleTimer = 0;
    let manual = false, pressed = false, anchor = null, lastPaint = -Infinity;
    const light = matchMedia('(pointer: coarse), (max-width: 600px)');
    const progress = () => {
      const top = parseFloat(host.style.getPropertyValue('--carousel-top')) || 0;
      const rect = host.getBoundingClientRect();
      return clamp((top - rect.top - host.clientTop) /
        Math.max(1, host.clientHeight - stage.offsetHeight));
    };
    function position() {
      const first = slides[0].offsetLeft;
      const last = slides[slides.length - 1].offsetLeft;
      return Math.max(0, Math.min(1, (track.scrollLeft - first +
        (track.clientWidth - slides[0].offsetWidth) / 2) / Math.max(1, last - first)));
    }
    function draw(time) {
      frame = 0;
      if (!enabled || !visible || manual) return;
      if (light.matches && time - lastPaint < 32) {
        frame = requestAnimationFrame(draw); return;
      }
      lastPaint = time;
      const p = progress();
      let fraction = p;
      if (anchor) {
        fraction = p < anchor.p
          ? (anchor.p ? anchor.f * p / anchor.p : anchor.f)
          : anchor.f + (1 - anchor.f) * (p - anchor.p) / Math.max(.0001, 1 - anchor.p);
      }
      const first = slides[0].offsetLeft;
      const distance = slides[slides.length - 1].offsetLeft - first;
      track.scrollLeft = first - (track.clientWidth - slides[0].offsetWidth) / 2 + clamp(fraction) * distance;
    }
    function schedule() {
      if (enabled && visible && !manual && !frame) frame = requestAnimationFrame(draw);
    }
    function settle() {
      clearTimeout(settleTimer);
      if (pressed) return;
      settleTimer = setTimeout(() => {
        if (!enabled) return;
        anchor = {p: progress(), f: position()};
        manual = false;
      }, 180);
    }
    function startManual() {
      if (!enabled) return;
      manual = true;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(settleTimer);
    }
    track.addEventListener('pointerdown', () => { pressed = true; startManual(); }, {passive:true});
    function release() {
      if (!pressed) return;
      pressed = false; settle();
    }
    window.addEventListener('pointerup', release, {passive:true});
    window.addEventListener('pointercancel', release, {passive:true});
    track.addEventListener('scroll', () => { if (manual) settle(); }, {passive:true});
    track.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        startManual(); settle();
      }
    }, {passive:true});
    function configure() {
      const height = stage.getBoundingClientRect().height;
      const viewport = window.innerHeight;
      const fits = height > 0 && height + 64 <= viewport && track.clientWidth > 0;
      const next = !reduced.matches && fits && slides.length > 1;
      if (!next) {
        enabled = false; manual = false; pressed = false; anchor = null;
        clearTimeout(settleTimer);
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        host.classList.remove('is-scroll-linked');
        return;
      }
      const top = Math.max(48, (viewport - height) / 2);
      const distance = (slides.length - 1) * Math.max(170, Math.min(340, viewport * .38));
      host.style.setProperty('--carousel-top', Math.round(top) + 'px');
      host.style.setProperty('--carousel-stage-height', Math.ceil(height) + 'px');
      host.style.setProperty('--carousel-distance', Math.round(distance) + 'px');
      host.classList.add('is-scroll-linked');
      enabled = true;
      schedule();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else {
        anchor = null; manual = false; pressed = false;
        clearTimeout(settleTimer);
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      }
    }, {rootMargin:'80px 0px'});
    observer.observe(host);
    if ('ResizeObserver' in window) {
      const resize = new ResizeObserver(configure);
      resize.observe(stage); resize.observe(track);
    }
    window.addEventListener('resize', configure, {passive:true});
    window.addEventListener('scroll', schedule, {passive:true});
    reduced.addEventListener('change', configure);
    configure();
    return {manualTo(i) {
      if (!enabled) return;
      startManual();
      anchor = {p:progress(), f:i / (slides.length - 1)};
      settle();
    }};
  }
  function carousel(host, cards, renderCard) {
    const track = document.createElement('div');
    track.className = 'premium-track'; track.tabIndex = 0;
    track.setAttribute('aria-label', 'Carousel');
    const controls = document.createElement('div'); controls.className = 'premium-controls';
    const prev = document.createElement('button'), next = document.createElement('button');
    prev.type = next.type = 'button'; prev.textContent = '‹'; next.textContent = '›';
    const dots = document.createElement('div'); dots.className = 'premium-dots';
    const slides = cards.map((card,i) => {
      const el = document.createElement('article'); el.className = 'premium-card';
      el.innerHTML = renderCard(card,i); track.append(el); return el;
    });
    let current = 0, frame = 0, scrollLink;
    const dotButtons = cards.map((_,i) => {
      const button = document.createElement('button'); button.type = 'button';
      button.onclick = () => go(i); dots.append(button); return button;
    });
    function update(i) {
      current = i;
      slides.forEach((s,n) => s.setAttribute('aria-current', String(n === i)));
      dotButtons.forEach((d,n) => {
        d.setAttribute('aria-current', String(n === i));
        d.setAttribute('aria-label', label('choose') + ' ' + (n+1));
      });
      prev.setAttribute('aria-label', label('previous'));
      next.setAttribute('aria-label', label('next'));
    }
    function go(i) {
      i = (i + slides.length) % slides.length;
      scrollLink?.manualTo(i);
      const el = slides[i], left = el.offsetLeft - (track.clientWidth - el.offsetWidth)/2;
      track.scrollTo({left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      update(i);
    }
    track.addEventListener('scroll', () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const center = track.scrollLeft + track.clientWidth/2;
        let closest = 0, distance = Infinity;
        slides.forEach((s,i) => {
          const d = Math.abs(s.offsetLeft + s.offsetWidth/2 - center);
          if (d < distance) { closest = i; distance = d; }
        });
        update(closest);
      });
    }, {passive:true});
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault(); go(current + (e.key === 'ArrowRight' ? 1 : -1));
      }
    });
    prev.onclick = () => go(current-1); next.onclick = () => go(current+1);
    controls.append(prev,dots,next); host.append(track,controls); update(0);
    const stage = document.createElement('div');
    stage.className = 'scroll-carousel-stage';
    while (host.firstChild) stage.append(host.firstChild);
    host.append(stage); host.classList.add('scroll-carousel');
    if ('IntersectionObserver' in window && 'matchMedia' in window) {
      scrollLink = scrollCarousel(host, stage, track, slides);
    }
    return {refresh() {
      slides.forEach((el,i) => {el.innerHTML = renderCard(cards[i],i);});
      update(current);
    }};
  }
  let eventCarousel, storyCarousel;
  function header(host, html) {
    const target = host.querySelector(':scope > .scroll-carousel-stage') || host;
    target.querySelectorAll(':scope > .section-eyebrow, :scope > h2, :scope > .section-note').forEach(el => el.remove());
    target.insertAdjacentHTML('afterbegin', html);
  }
  function headings() {
    header($('#festivities'), `<small class="section-eyebrow">${label('festivities')}</small><h2 id="festivitiesTitle">${label('schedule')}</h2><p class="section-note">${label('sample')}</p>`);
    header($('#ourStory'), `<small class="section-eyebrow">${label('story')}</small><h2 id="storyTitle">${label('storyTitle')}</h2><p class="section-note">${label('storyNote')}</p>`);
    $('#reception').classList.add('reception-card');
    const reception = events.find(e => e.type === 'reception');
    $('#reception').innerHTML = `<small class="section-eyebrow">${label('reception')}</small><h2 id="receptionTitle">${escape(tr(reception.name))}</h2><p>${label('receptionNote')}</p><p>${escape(dayAt(reception.offset))} · ${escape(tr(reception.time))}</p><p>${escape(reception.location || info.location)} · ${label('venue')}</p><p>${label('sample')}</p>`;
  }
  function eventCard(e,i) {
    return art(e.type,i) + `<div class="event-copy"><h3>${escape(tr(e.name))}</h3>
      <p>${escape(dayAt(e.offset))}</p><p>${escape(e.time ? tr(e.time) : timeOf(info.start))}</p>
      <p>${escape(e.location || info.location)} · ${label('venue')}</p><span class="event-dress" style="--swatch:${e.color}">${label('dress')}: ${escape(tr(e.dress))}</span></div>`;
  }
  function storyCard(item,i) {
    return `<div class="story-card"><figure><img src="${item[0]}" alt="" loading="lazy" decoding="async">
      <figcaption>${escape(tr(item[1]))} · ${i+1} / ${story.length}</figcaption></figure></div>`;
  }
  headings();
  eventCarousel = carousel($('#festivities'), events, eventCard);
  storyCarousel = carousel($('#ourStory'), story, storyCard);

  const date = $('.date'), scratch = date.querySelector('.scratch');
  const scroll = document.createElement('div');
  scroll.className = 'date-scroll-ui';
  scroll.innerHTML = '<div class="scroll-parchment"><div class="scroll-date" aria-live="polite"></div></div><button type="button" class="scroll-pull"></button><br><button type="button" class="scroll-switch"></button>';
  date.insertBefore(scroll,scratch); date.classList.add('has-scroll');
  const pull = scroll.querySelector('.scroll-pull'), switcher = scroll.querySelector('.scroll-switch');
  function updateLabels() {
    const heading = date.querySelector('h2');
    heading.textContent = date.classList.contains('scratch-mode') ?
      (document.documentElement.lang === 'ta' ? 'சுரண்டி அறியவும்' : 'Scratch to reveal') : label('pullTitle');
    pull.textContent = label('pull'); switcher.textContent = label('scratch');
    scroll.querySelector('.scroll-date').textContent = $('#dateText').textContent;
  }
  function unroll() {
    if (scroll.classList.contains('unrolled')) return;
    scroll.classList.add('unrolled');
    $('#skipDate').click();
    scroll.querySelector('.scroll-date').textContent = $('#dateText').textContent;
  }
  let startY = null, moved = false;
  pull.addEventListener('pointerdown', e => {
    startY = e.clientY; moved = false; pull.setPointerCapture(e.pointerId);
  });
  pull.addEventListener('pointermove', e => {
    if (startY === null) return;
    const distance = Math.max(0,e.clientY-startY);
    if (distance > 8) moved = true;
    scroll.style.setProperty('--pull',Math.min(40,distance*.45)+'px');
    if (distance >= 60) unroll();
  });
  function release() {startY = null; scroll.style.removeProperty('--pull');}
  pull.addEventListener('pointerup',release); pull.addEventListener('pointercancel',release);
  pull.addEventListener('click', e => {if (!moved || e.detail === 0) unroll(); moved = false;});
  switcher.onclick = () => {date.classList.add('scratch-mode'); updateLabels(); $('#skipDate').focus();};
  new MutationObserver(() => {scroll.querySelector('.scroll-date').textContent = $('#dateText').textContent;})
    .observe($('#dateText'),{childList:true,subtree:true,characterData:true});
  window.addEventListener('invitationreset', () => {
    scroll.classList.remove('unrolled'); date.classList.remove('scratch-mode'); moved = false; release(); updateLabels();
  });
  updateLabels();

  const copy = document.createElement('button'), status = document.createElement('div');
  copy.id = 'copyLocation'; copy.type = 'button'; status.id = 'locationStatus'; status.setAttribute('role','status');
  $('#directions').append(copy,status);
  copy.onclick = async () => {
    try {await navigator.clipboard.writeText(info.location); status.textContent = label('copied');}
    catch {status.textContent = label('copyFailed');}
  };
  // Original, softly voiced instrumental. Audio starts only after a visitor gesture.
  const music = document.createElement('button'); music.id = 'musicToggle'; music.type = 'button';
  music.textContent = '♪'; $('.topControls').prepend(music);
  let context, master, timer, playing = false, beat = 0;
  const melody = [261.63,329.63,392,523.25,440,392,329.63,293.66];
  function musicLabel() {
    const text = label(playing ? 'musicOff' : 'musicOn');
    music.setAttribute('aria-label',text); music.title = text;
    music.setAttribute('aria-pressed',String(playing));
  }
  function phrase() {
    if (!context || !playing || document.hidden) return;
    const t = context.currentTime + .04, f = melody[beat++ % melody.length];
    [f, f*1.5, f*2].forEach((hz,i) => {
      const oscillator = context.createOscillator(), gain = context.createGain();
      oscillator.type = 'sine'; oscillator.frequency.value = hz;
      const at = t + i*.16;
      gain.gain.setValueAtTime(.0001,at);
      gain.gain.exponentialRampToValueAtTime(.09/(i+1),at+.06);
      gain.gain.exponentialRampToValueAtTime(.0001,at+2.3);
      oscillator.connect(gain); gain.connect(master);
      oscillator.start(at); oscillator.stop(at+2.35);
      oscillator.onended = () => {oscillator.disconnect(); gain.disconnect();};
    });
  }
  function play() {
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!context) {
        context = new Audio(); master = context.createGain();
        master.gain.value = .0001; master.connect(context.destination);
      }
      context.resume().catch(() => {});
      playing = true; master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(.20,context.currentTime,.55);
      clearInterval(timer); phrase(); timer = setInterval(phrase,1450); musicLabel();
    } catch {playing = false; musicLabel();}
  }
  function pause() {
    playing = false; clearInterval(timer);
    if (context) master.gain.setTargetAtTime(.0001,context.currentTime,.10);
    musicLabel();
  }
  music.onclick = () => playing ? pause() : play();
  $('#openHeart').addEventListener('click', () => {if (!playing) play();});
  document.addEventListener('visibilitychange', () => {
    if (!context || !playing) return;
    if (document.hidden) context.suspend().catch(() => {});
    else context.resume().catch(() => {});
  });
  function localize() {
    headings(); eventCarousel.refresh(); storyCarousel.refresh(); updateLabels();
    copy.textContent = label('copy'); musicLabel();
    const family = $('.first-family') || document.createElement('p');
    family.className = 'first-family';
    family.textContent = $('#groom').textContent + ' · ' + $('#bride').textContent;
    if (!family.isConnected) $('#extra').append(family);
  }
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  localize();
})();
