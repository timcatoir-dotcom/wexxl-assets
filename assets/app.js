const nav = document.getElementById('nav');
  const fcta = document.getElementById('fcta');
  const onScroll = () => {
    nav.classList.toggle('nav-scrolled', window.scrollY > 24);
    const show = window.scrollY > 700;
    fcta.classList.toggle('opacity-0', !show);
    fcta.classList.toggle('translate-y-6', !show);
    fcta.classList.toggle('pointer-events-none', !show);
  };
  onScroll(); window.addEventListener('scroll', onScroll, { passive:true });

  // Mobile-Menü
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    const setMenu = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    };
    menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  }

  // Kundenstimmen: weitere Bewertungen ein-/ausklappen
  const moreBtn = document.getElementById('more-reviews-btn');
  const moreBox = document.getElementById('more-reviews');
  if (moreBtn && moreBox) {
    moreBtn.addEventListener('click', () => {
      const open = moreBox.classList.toggle('hidden') === false;
      moreBtn.setAttribute('aria-expanded', String(open));
      const lbl = moreBtn.querySelector('span');
      lbl.textContent = open ? lbl.dataset.less : lbl.dataset.more;
      moreBtn.querySelector('svg').style.transform = open ? 'rotate(180deg)' : '';
    });
  }

  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach((el)=>gsap.to(el,{opacity:1,y:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
    gsap.utils.toArray('.orb').forEach((orb,i)=>gsap.to(orb,{yPercent:i%2?16:-16,ease:'none',scrollTrigger:{trigger:orb.closest('section'),start:'top bottom',end:'bottom top',scrub:true}}));
    // Zähler
    gsap.utils.toArray('[data-count]').forEach((el)=>{
      const end=+el.dataset.count, suffix=el.dataset.suffix||'', obj={v:0};
      ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:()=>{
        gsap.to(obj,{v:end,duration:2,ease:'power2.out',onUpdate:()=>{el.textContent=Math.round(obj.v).toLocaleString('de-DE')+suffix;}});
      }});
    });

    // Ersparnis-Zahlen: driften organisch in den Lichtbändern nach oben & faden aus
    (function(){
      const layer=document.getElementById('savings-layer'); if(!layer) return;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const COUNT = window.innerWidth < 768 ? 5 : 9;
      const vals=[127,146,167,184,213,238,276,295,309,358,392,419,437,471,512,548,603,640,688,721];
      const rnd=(a,b)=>a+Math.random()*(b-a), pick=()=>vals[(Math.random()*vals.length)|0];
      function spawn(el){
        el.innerHTML='<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 5l5 8H5z"/></svg>';
        el.append('+'+pick()+' €');
        el.style.fontSize=rnd(0.78,1.18).toFixed(2)+'rem';
        el.style.left=rnd(2,93)+'%';
        el.style.bottom='-12px';
        const h=layer.clientHeight||300, dur=rnd(4.5,8), drift=rnd(-55,55), rise=rnd(h*0.55,h*0.95);
        gsap.set(el,{x:0,y:0,opacity:0});
        gsap.timeline({onComplete:()=>spawn(el)})
          .to(el,{opacity:rnd(0.7,1),duration:0.9,ease:'power1.out'},0)
          .to(el,{y:-rise,x:drift,duration:dur,ease:'sine.out'},0)
          .to(el,{opacity:0,duration:1.6,ease:'power1.in'},dur-1.6);
      }
      for(let i=0;i<COUNT;i++){const el=document.createElement('span');el.className='sav-float';layer.appendChild(el);gsap.delayedCall(rnd(0,7),()=>spawn(el));}
    })();

    // Zielgruppen-Karten: gestaffelter Einflug + dezentes Dauer-Schweben
    gsap.utils.toArray('#info .zcard').forEach((c,i)=>{
      gsap.set(c,{opacity:0,y:34});
      ScrollTrigger.create({trigger:c,start:'top 88%',once:true,onEnter:()=>{
        gsap.timeline()
          .to(c,{opacity:1,y:0,duration:.7,ease:'back.out(1.4)',delay:i*0.09})
          .to(c,{y:'-=7',duration:2.6+(i%3)*0.4,ease:'sine.inOut',yoyo:true,repeat:-1});
      }});
    });

    // Roadmap-Stack: vorherige Karten schrumpfen & verblassen, wenn die nächste sie überdeckt
    const vcards = gsap.utils.toArray('#vorteile .vcard');
    vcards.forEach((c,i)=>{
      if(i===vcards.length-1) return;
      gsap.to(c,{scale:.9,opacity:.45,ease:'none',scrollTrigger:{trigger:vcards[i+1],start:'top 88%',end:'top 132px',scrub:true}});
    });
  }