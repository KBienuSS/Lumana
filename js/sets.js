// Header
  const hdr = document.getElementById('header');
  window.addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 40));

  // Reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);} });
  }, {threshold:0.06});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Carousel setup
  const track = document.getElementById('pkg-track');
  const progressBar = document.getElementById('progress-bar');
  const dotsEl = document.getElementById('carousel-dots');

  function getVisibleCards() {
    return Array.from(track.querySelectorAll('.pkg-card')).filter(c => c.style.display !== 'none');
  }

  function buildDots(cards) {
    dotsEl.innerHTML = '';
    cards.forEach((card, i) => {
      const d = document.createElement('div');
      d.className = 'carousel-dot' + (i===0?' active':'');
      d.addEventListener('click', () => {
        track.scrollTo({left: card.offsetLeft - 40, behavior:'smooth'});
      });
      dotsEl.appendChild(d);
    });
  }

  function updateProgress() {
    const max = track.scrollWidth - track.clientWidth;
    progressBar.style.width = (max > 0 ? (track.scrollLeft/max)*100 : 0) + '%';
    const cards = getVisibleCards();
    const dots = dotsEl.querySelectorAll('.carousel-dot');
    let closest=0, minDist=Infinity;
    cards.forEach((c,i) => {
      const dist = Math.abs(c.getBoundingClientRect().left - track.getBoundingClientRect().left);
      if(dist < minDist){ minDist=dist; closest=i; }
    });
    dots.forEach((d,i) => d.classList.toggle('active', i===closest));
  }

  track.addEventListener('scroll', updateProgress, {passive:true});

  // Arrows
  document.getElementById('btn-prev').addEventListener('click', () => track.scrollBy({left:-(320+16),behavior:'smooth'}));
  document.getElementById('btn-next').addEventListener('click', () => track.scrollBy({left:320+16,behavior:'smooth'}));

  // Drag
  let isDown=false, startX, sl;
  track.addEventListener('mousedown', e => { isDown=true; track.style.cursor='grabbing'; startX=e.pageX-track.offsetLeft; sl=track.scrollLeft; });
  track.addEventListener('mouseleave',()=>{ isDown=false; track.style.cursor='grab'; });
  track.addEventListener('mouseup',  ()=>{ isDown=false; track.style.cursor='grab'; });
  track.addEventListener('mousemove',e=>{ if(!isDown)return; e.preventDefault(); track.scrollLeft=sl-(e.pageX-track.offsetLeft-startX)*1.2; });

  // Filter tabs
  document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      track.querySelectorAll('.pkg-card, .pkg-divider').forEach(el => {
        const col = el.dataset.collection;
        if(filter==='all' || col===filter) {
          el.style.display='';
        } else if(col==='divider') {
          el.style.display = filter==='all' ? '' : 'none';
        } else {
          el.style.display='none';
        }
      });

      const visible = getVisibleCards();
      document.getElementById('carousel-count').textContent = visible.length + ' pakiet' + (visible.length===1?'':'ów');
      track.scrollTo({left:0,behavior:'smooth'});
      buildDots(visible);
    });
  });
  buildDots(getVisibleCards());
  document.querySelector('.tab-btn[data-filter="wedding"]').click();