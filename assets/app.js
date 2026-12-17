(()=> {
  const inPages = location.pathname.includes('/pages/');
  const p = inPages ? '' : 'pages/';
  const home = inPages ? '../index.html' : 'index.html';
  const header = document.querySelector('.site-header');
  const currentPath=location.pathname;
  if(/service-appeal-(dui|business|school)\.html$/.test(currentPath)){
    document.body.classList.add('dg-urgent');
  }
  if(/service-(cosmetics|pharma)/.test(currentPath)) document.body.classList.add('dg-visual-cosmetics');
  if(/service-organization/.test(currentPath)) document.body.classList.add('dg-visual-organization');
  if(/service-license/.test(currentPath)) document.body.classList.add('dg-visual-license');
  if(/service-women-business/.test(currentPath)) document.body.classList.add('dg-visual-women');
  if(/service-appeal/.test(currentPath)) document.body.classList.add('dg-visual-appeal');

  if(header){
    header.innerHTML = `
      <div class="container head">
        <a class="brand" href="${home}">
          <span class="mark">同</span>
          <span><b>동감행정사사무소</b><small>DONGGAM ADMINISTRATIVE OFFICE</small></span>
        </a>
        <button class="menu" type="button" aria-label="메뉴"><span></span><span></span><span></span></button>
        <nav class="nav"></nav>
        <a class="call-top" href="tel:0200000000">전화 상담</a>
      </div>`;
  }

  const nav = header?.querySelector('.nav');
  const menuBtn = header?.querySelector('.menu');

  const groups = [
    {
      label:'서비스', href:p+'services.html',
      intro:'업무 분야', desc:'필요한 서비스를 분야별로 확인해 보세요.',
      links:[
        ['화장품 · 의약품 · 의약외품','제조업 · 책임판매업 · 제조·수입업',p+'service-cosmetics.html'],
        ['법인 · 단체 설립','사단법인 · 재단법인 · 민간단체 · 사회적기업',p+'service-organization.html'],
        ['민간자격 등록','등록 절차 · 준비사항 · 등록사례',p+'service-license.html'],
        ['행정심판','음주운전 · 영업정지 · 학교폭력',p+'service-appeal.html'],
        ['여성기업 확인','신청 대상 · 절차 · 준비서류',p+'service-women-business.html']
      ]
    },
    {
      label:'업무사례', href:p+'cases.html', caseMenu:true,
      intro:'업무사례', desc:'동감이 진행한 분야별 업무사례를 확인해 보세요.',
      links:[
        ['전체 업무사례','전체 분야 보기',p+'cases.html'],
        ['민간자격 등록사례','민간자격 등록 사례',p+'cases.html?filter=license'],
        ['법인 · 단체 사례','설립 · 허가 사례',p+'cases.html?filter=organization'],
        ['화장품 · 의약외품 사례','등록 · 신고 사례',p+'cases.html?filter=cosmetics'],
        ['행정심판 사례','음주운전 · 영업정지 · 학교폭력',p+'cases.html?filter=appeal']
      ]
    },
    {
      label:'상담', href:p+'consult.html', direct:true
    },
    {
      label:'동감 소개', href:p+'about.html',
      intro:'동감 안내', desc:'사무소와 행정사 정보를 확인해 보세요.',
      links:[
        ['행정사 소개','동감행정사사무소 소개',p+'about.html'],
        ['오시는 길','주소 및 연락처 안내',p+'about.html#location']
      ]
    }
  ];

  if(nav){
    nav.innerHTML = groups.map(g=>{
      if(g.direct){
        return `<div class="nav-item"><a class="nav-link" href="${g.href}">${g.label}</a></div>`;
      }
      return `
      <div class="nav-item has-menu">
        <a class="nav-link" href="${g.href}">${g.label}</a>
        <button class="submenu-toggle" type="button" aria-label="${g.label} 하위메뉴 열기">+</button>
        <div class="mega-menu">
          <div class="mega-inner container">
            <div class="mega-intro"><small>${g.intro}</small><strong>${g.label}</strong><p>${g.desc}</p></div>
            <div class="mega-grid${g.caseMenu?' case-menu-grid':''}">
              ${g.links.map(l=>`<a class="mega-link" href="${l[2]}"><span><b>${l[0]}</b><small>${l[1]}</small></span></a>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  /* 업체 정보는 이 한 곳에서만 관리합니다. 다른 업체용으로 쓸 때 이 값만 바꾸면 됩니다.
     현재 값은 포트폴리오 공개용 예시입니다. */
  const CONTACT = window.SITE_CONTACT = {
    tel:'0200000000',
    telText:'02-0000-0000',
    fax:'02-0000-0001',
    email:'contact@example.com',
    address:'서울특별시 ○○구 ○○로 00, 0층',
    demoNotice:'포트폴리오용 리디자인 시안입니다. 실제 동감행정사사무소와 무관하며, 연락처와 주소는 예시입니다.'
  };

  document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.setAttribute('href','tel:'+CONTACT.tel));
  document.querySelectorAll('.call-top').forEach(a=>{a.textContent='전화 상담';a.setAttribute('href','tel:'+CONTACT.tel)});
  document.querySelectorAll('.mobile-quick a:first-child').forEach(a=>a.setAttribute('href','tel:'+CONTACT.tel));
  document.querySelectorAll('[data-contact]').forEach(el=>{const k=el.dataset.contact;if(CONTACT[k]!=null)el.textContent=(el.dataset.prefix||'')+CONTACT[k]});
  document.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.setAttribute('href','mailto:'+CONTACT.email));

  const footer=document.querySelector('.site-footer');
  if(footer){
    footer.innerHTML = `
      <div class="container footer-main">
        <div class="footer-brand">
          <a class="footer-logo" href="${home}" aria-label="동감행정사사무소 홈">
            <span class="mark">同</span>
            <span><b>동감행정사사무소</b><small>DONGGAM ADMINISTRATIVE OFFICE</small></span>
          </a>
          <nav class="footer-quick" aria-label="푸터 메뉴">
            <span class="footer-title">QUICK LINK</span>
            <div class="footer-quick-links">
              <a href="${p}services.html">서비스</a>
              <a href="${p}cases.html">업무사례</a>
              <a href="${p}consult.html">상담</a>
              <a href="${p}about.html">동감 소개</a>
              <a href="${p}about.html#location">오시는 길</a>
            </div>
          </nav>
        </div>
        <div class="footer-contact-block">
          <div class="footer-title">CONTACT</div>
          <div class="footer-contact">
            <a href="tel:${CONTACT.tel}">Tel. ${CONTACT.telText}</a>
            <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>
            <span>${CONTACT.address}</span>
            <span>Fax. ${CONTACT.fax}</span>
          </div>
        </div>
      </div>
      <div class="footer-lower">
        <div class="container footer-lower-inner">
          <span class="footer-copy">© DONGGAM ADMINISTRATIVE OFFICE. All rights reserved.</span>
          <span class="footer-demo">${CONTACT.demoNotice}</span>
        </div>
      </div>`;
  }

  if(!document.querySelector('.go-top')){
    const goTop=document.createElement('button');
    goTop.className='go-top';
    goTop.type='button';
    goTop.setAttribute('aria-label','페이지 맨 위로 이동');
    goTop.textContent='↑';
    document.body.appendChild(goTop);

    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const updateGoTop=()=>goTop.classList.toggle('is-visible',window.scrollY>520);
    goTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}));
    window.addEventListener('scroll',updateGoTop,{passive:true});
    updateGoTop();
  }

  menuBtn?.addEventListener('click',()=>header?.classList.toggle('open'));
  document.querySelectorAll('.submenu-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const item=btn.closest('.nav-item');
      const open=item.classList.toggle('submenu-open');
      btn.textContent=open?'−':'+';
    });
  });

  const serviceContextMap={
    'service-cosmetics-manufacturing.html':{
      group:'화장품 · 의약품 · 의약외품',title:'화장품 제조업',parent:'service-cosmetics.html',
      siblings:[['화장품 책임판매업','service-cosmetics-responsible.html'],['의약품 · 의약외품','service-pharma.html']]
    },
    'service-cosmetics-responsible.html':{
      group:'화장품 · 의약품 · 의약외품',title:'화장품 책임판매업',parent:'service-cosmetics.html',
      siblings:[['화장품 제조업','service-cosmetics-manufacturing.html'],['의약품 · 의약외품','service-pharma.html']]
    },
    'service-pharma.html':{
      group:'화장품 · 의약품 · 의약외품',title:'의약품 · 의약외품',parent:'service-cosmetics.html',
      siblings:[['화장품 제조업','service-cosmetics-manufacturing.html'],['화장품 책임판매업','service-cosmetics-responsible.html']]
    },
    'service-organization-association.html':{
      group:'법인 · 단체 설립',title:'비영리사단법인',parent:'service-organization.html',
      siblings:[['비영리재단법인','service-organization-foundation.html'],['비영리민간단체','service-organization-nonprofit.html'],['사회적기업','service-organization-social-enterprise.html']]
    },
    'service-organization-foundation.html':{
      group:'법인 · 단체 설립',title:'비영리재단법인',parent:'service-organization.html',
      siblings:[['비영리사단법인','service-organization-association.html'],['비영리민간단체','service-organization-nonprofit.html'],['사회적기업','service-organization-social-enterprise.html']]
    },
    'service-organization-nonprofit.html':{
      group:'법인 · 단체 설립',title:'비영리민간단체',parent:'service-organization.html',
      siblings:[['비영리사단법인','service-organization-association.html'],['비영리재단법인','service-organization-foundation.html'],['사회적기업','service-organization-social-enterprise.html']]
    },
    'service-organization-social-enterprise.html':{
      group:'법인 · 단체 설립',title:'사회적기업',parent:'service-organization.html',
      siblings:[['비영리사단법인','service-organization-association.html'],['비영리재단법인','service-organization-foundation.html'],['비영리민간단체','service-organization-nonprofit.html']]
    },
    'service-license.html':{
      group:'서비스',title:'민간자격 등록',parent:'services.html',siblings:[]
    },
    'service-women-business.html':{
      group:'서비스',title:'여성기업 확인',parent:'services.html',siblings:[]
    },
    'service-appeal-dui.html':{
      group:'행정심판',title:'음주운전 면허구제',parent:'service-appeal.html',
      siblings:[['영업정지 대응','service-appeal-business.html'],['학교폭력 행정심판','service-appeal-school.html']]
    },
    'service-appeal-business.html':{
      group:'행정심판',title:'영업정지 대응',parent:'service-appeal.html',
      siblings:[['음주운전 면허구제','service-appeal-dui.html'],['학교폭력 행정심판','service-appeal-school.html']]
    },
    'service-appeal-school.html':{
      group:'행정심판',title:'학교폭력 행정심판',parent:'service-appeal.html',
      siblings:[['음주운전 면허구제','service-appeal-dui.html'],['영업정지 대응','service-appeal-business.html']]
    }
  };
  const currentFile=location.pathname.split('/').pop()||'';
  const serviceContext=serviceContextMap[currentFile]||null;
  const consultPresetByFile={
    'service-cosmetics.html':'화장품·의약외품',
    'service-organization.html':'법인·단체 설립',
    'service-license.html':'민간자격 등록',
    'service-appeal.html':'행정심판',
    'service-women-business.html':'여성기업 확인'
  };
  const consultPreset=
    consultPresetByFile[currentFile]||
    (serviceContext?.group==='화장품 · 의약품 · 의약외품'?'화장품·의약외품':
    serviceContext?.group==='법인 · 단체 설립'?'법인·단체 설립':
    serviceContext?.group==='행정심판'?'행정심판':
    serviceContext?.title==='민간자격 등록'?'민간자격 등록':'');
  if(consultPreset){
    document.querySelectorAll('main a[href="consult.html"]').forEach(link=>{
      link.setAttribute('href','consult.html?service='+encodeURIComponent(consultPreset));
    });
  }

  const side=document.querySelector('.side');
  const quickNav=document.querySelector('.subhero .quick-nav');
  let mobileLocalNav=null;
  if(side&&quickNav){
    mobileLocalNav=quickNav.cloneNode(true);
    mobileLocalNav.classList.add('local-nav-mobile');
    mobileLocalNav.setAttribute('aria-label','현재 페이지 메뉴');
    document.querySelector('.subhero')?.insertAdjacentElement('afterend',mobileLocalNav);
    document.body.classList.add('has-local-nav');
  }

  if(side){
    if(serviceContext){
      const context=document.createElement('div');
      context.className='side-context';
      context.innerHTML='<small>'+serviceContext.group+'</small><strong>'+serviceContext.title+'</strong>';
      side.prepend(context);
    }
    const sideIndicator=document.createElement('span');
    sideIndicator.className='side-indicator';
    side.appendChild(sideIndicator);

    const sideLinks=[...side.querySelectorAll('a[href^="#"]')];
    const mobileLinks=[...(mobileLocalNav?.querySelectorAll('a[href^="#"]')||[])];
    const allLocalLinks=[...sideLinks,...mobileLinks];
    const items=sideLinks.map(link=>({
      link,
      section:document.getElementById(link.getAttribute('href').slice(1))
    })).filter(item=>item.section);

    const moveIndicator=link=>{
      side.style.setProperty('--side-indicator-y',link.offsetTop+'px');
      side.style.setProperty('--side-indicator-h',link.offsetHeight+'px');
    };

    const activate=id=>{
      allLocalLinks.forEach(link=>{
        const on=link.getAttribute('href')==='#'+id;
        link.classList.toggle('active',on);
        if(on)link.setAttribute('aria-current','true');
        else link.removeAttribute('aria-current');
      });
      const current=sideLinks.find(link=>link.getAttribute('href')==='#'+id);
      if(current)moveIndicator(current);
      const mobileCurrent=mobileLinks.find(link=>link.getAttribute('href')==='#'+id);
      mobileCurrent?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
    };

    if(items.length){
      const hash=location.hash.slice(1);
      activate(items.some(item=>item.section.id===hash)?hash:items[0].section.id);
      const observer=new IntersectionObserver(entries=>{
        const visible=entries.filter(entry=>entry.isIntersecting).sort((x,y)=>x.boundingClientRect.top-y.boundingClientRect.top);
        if(visible.length)activate(visible[0].target.id);
      },{rootMargin:'-112px 0px -68% 0px',threshold:0});
      items.forEach(item=>observer.observe(item.section));
      allLocalLinks.forEach(link=>link.addEventListener('click',()=>activate(link.getAttribute('href').slice(1))));
      window.addEventListener('resize',()=>{
        const current=sideLinks.find(link=>link.classList.contains('active'));
        if(current)moveIndicator(current);
      });
      window.addEventListener('scroll',()=>{
        if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4){
          activate(items[items.length-1].section.id);
        }
      },{passive:true});
    }
  }

  if(serviceContext){
    const main=document.querySelector('main');
    const nav=document.createElement('section');
    nav.className='service-context-nav';
    const siblingLinks=serviceContext.siblings.map(item=>'<a href="'+item[1]+'">'+item[0]+'</a>').join('');
    nav.innerHTML=
      '<div class="container service-context-nav-inner">'+
        '<div class="service-context-current">'+
          '<small>현재 서비스</small>'+
          '<strong>'+serviceContext.title+'</strong>'+
        '</div>'+
        (serviceContext.siblings.length?
          '<div class="service-context-related"><small>다른 서비스도 확인해 보세요</small><div>'+siblingLinks+'</div></div>':'')+
        '<a class="service-context-back" href="'+serviceContext.parent+'">← '+serviceContext.group+' 전체</a>'+
      '</div>';
    main?.insertAdjacentElement('beforeend',nav);
  }

  if(document.body.classList.contains('dg-sub')){
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroParts=[...document.querySelectorAll('.subhero .breadcrumb,.subhero .eyebrow,.subhero h1,.subhero .lead')];
    heroParts.forEach((el,index)=>{
      el.classList.add('hero-motion');
      el.style.setProperty('--motion-order',index);
    });

    const revealTargets=[...document.querySelectorAll('main .content-block,main .heading,main .split-intro,main .service-hub-grid,main .appeal-hub,main .container.grid2,main .context-cta')];
    revealTargets.forEach(el=>el.classList.add('section-reveal'));
    document.body.classList.add('motion-ready');

    requestAnimationFrame(()=>heroParts.forEach(el=>el.classList.add('is-visible')));

    if(reduceMotion){
      revealTargets.forEach(el=>el.classList.add('is-visible'));
    }else{
      const revealObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },{rootMargin:'0px 0px -12% 0px',threshold:.08});
      revealTargets.forEach(el=>revealObserver.observe(el));
    }

    const flowLists=[...document.querySelectorAll('.flow-list')];
    if(flowLists.length){
      let ticking=false;
      const updateFlow=()=>{
        const vh=window.innerHeight;
        flowLists.forEach(flow=>{
          const rect=flow.getBoundingClientRect();
          const progress=Math.max(0,Math.min(1,(vh*.72-rect.top)/(rect.height||1)));
          flow.style.setProperty('--flow-progress',(progress*100)+'%');
        });
        ticking=false;
      };
      const requestFlow=()=>{
        if(!ticking){requestAnimationFrame(updateFlow);ticking=true;}
      };
      updateFlow();
      window.addEventListener('scroll',requestFlow,{passive:true});
      window.addEventListener('resize',requestFlow);
    }

    const hero=document.querySelector('.subhero');
    if(hero&&!reduceMotion){
      let heroTicking=false;
      const updateHeroDepth=()=>{
        const rect=hero.getBoundingClientRect();
        const offset=Math.max(-18,Math.min(18,-rect.top*.06));
        hero.style.setProperty('--hero-depth',offset+'px');
        heroTicking=false;
      };
      window.addEventListener('scroll',()=>{
        if(!heroTicking){requestAnimationFrame(updateHeroDepth);heroTicking=true;}
      },{passive:true});
      updateHeroDepth();
    }
  }

  const filters=[...document.querySelectorAll('[data-filter]')];
  const cards=[...document.querySelectorAll('[data-category]')];
  const applyCaseFilter=key=>{
    const selected=filters.find(b=>b.dataset.filter===key)||filters.find(b=>b.dataset.filter==='all');
    if(!selected) return;
    filters.forEach(x=>x.classList.toggle('active',x===selected));
    cards.forEach(card=>card.classList.toggle('hidden',selected.dataset.filter!=='all'&&card.dataset.category!==selected.dataset.filter));
  };
  filters.forEach(b=>b.addEventListener('click',()=>applyCaseFilter(b.dataset.filter)));
  if(filters.length&&cards.length){
    const params=new URLSearchParams(location.search);
    const hashKey=location.hash.replace('#','');
    const requested=params.get('filter')||(filters.some(b=>b.dataset.filter===hashKey)?hashKey:'all');
    applyCaseFilter(requested);
    window.addEventListener('hashchange',()=>{
      const key=location.hash.replace('#','');
      if(filters.some(b=>b.dataset.filter===key)) applyCaseFilter(key);
    });
  }

  const form=document.getElementById('consultForm');
  if(form){
    const presetService=new URLSearchParams(location.search).get('service');
    if(presetService){
      const preset=[...form.querySelectorAll('input[name="service"]')].find(input=>input.value===presetService);
      if(preset) preset.checked=true;
    }
    let step=1;
    const shell=form.closest('.form-shell');
    const steps=[...form.querySelectorAll('.form-step')],dots=[...shell.querySelectorAll('.progress span')];
    const show=s=>{step=s;steps.forEach(x=>x.classList.toggle('on',x.dataset.step==s));dots.forEach((d,i)=>d.classList.toggle('on',s==='result'||(typeof s==='number'&&i<s)));window.scrollTo({top:shell.offsetTop-120,behavior:'smooth'})};
    const val=n=>form.querySelector('input[name="'+n+'"]:checked')?.value||'';
    const req={1:'service',2:'stage',3:'applicant'};

    form.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>{
      const n=req[step];
      if(n&&!val(n)){alert('항목을 선택해 주세요.');return}
      show(step+1);
    }));
    form.querySelectorAll('.prev').forEach(b=>b.addEventListener('click',()=>show(Math.max(1,step-1))));

    const contactError=document.getElementById('contactError');
    form.querySelector('.review')?.addEventListener('click',()=>{
      const name=form.elements.customerName.value.trim();
      const phone=form.elements.customerPhone.value.trim();
      const email=form.elements.customerEmail.value.trim();
      const privacy=form.elements.privacy.checked;

      if(!name){contactError.textContent='이름을 입력해 주세요.';form.elements.customerName.focus();return}
      if(!phone){contactError.textContent='연락처를 입력해 주세요.';form.elements.customerPhone.focus();return}
      if(!privacy){contactError.textContent='개인정보 수집·이용 동의가 필요합니다.';form.elements.privacy.focus();return}
      contactError.textContent='';

      const data={
        service:val('service'),
        stage:val('stage'),
        applicant:val('applicant'),
        message:form.elements.message.value.trim()||'별도 입력 없음',
        name,
        phone,
        email:email||'입력하지 않음'
      };

      document.getElementById('summary').innerHTML=
        '<dl>'+
        '<dt>문의 분야</dt><dd>'+esc(data.service)+'</dd>'+
        '<dt>현재 단계</dt><dd>'+esc(data.stage)+'</dd>'+
        '<dt>신청 유형</dt><dd>'+esc(data.applicant)+'</dd>'+
        '<dt>문의 내용</dt><dd>'+esc(data.message)+'</dd>'+
        '<dt>이름</dt><dd>'+esc(data.name)+'</dd>'+
        '<dt>연락처</dt><dd>'+esc(data.phone)+'</dd>'+
        '<dt>이메일</dt><dd>'+esc(data.email)+'</dd>'+
        '</dl>';
      show('result');
    });

    document.getElementById('editConsult')?.addEventListener('click',()=>show(5));
    document.getElementById('restart')?.addEventListener('click',()=>{form.reset();if(contactError)contactError.textContent='';show(1)});

    const resultCall=form.querySelector('.consult-result-call');
    if(resultCall){
      resultCall.addEventListener('click',async e=>{
        if(window.matchMedia('(max-width: 860px)').matches) return;
        e.preventDefault();
        try{
          if(navigator.clipboard&&window.isSecureContext){
            await navigator.clipboard.writeText(CONTACT.telText);
          }else{
            const temp=document.createElement('textarea');
            temp.value=CONTACT.telText;
            temp.setAttribute('readonly','');
            temp.style.position='fixed';
            temp.style.opacity='0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            temp.remove();
          }
          resultCall.textContent='복사되었습니다 ✓';
          window.setTimeout(()=>{resultCall.textContent='전화 상담'},1600);
        }catch(err){
          resultCall.textContent=CONTACT.telText;
          window.setTimeout(()=>{resultCall.textContent='전화 상담'},2200);
        }
      });
    }

    function esc(v){return v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}
  }
})();