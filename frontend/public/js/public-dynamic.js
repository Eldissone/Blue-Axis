document.addEventListener('DOMContentLoaded', async () => {

  const fetchBanners = async () => {
    try {
      const res = await fetch('http://localhost:3333/banners');
      if (res.ok) {
        const banners = await res.json();
        const activeBanners = banners.filter(b => b.ativo).sort((a, b) => a.ordem - b.ordem);

        if (activeBanners.length > 0) {
          const bgContainer = document.getElementById('dynamic-banners-bg');
          const textContainer = document.getElementById('dynamic-banners-text');
          const dotsContainer = document.getElementById('dynamic-banners-dots');

          if (bgContainer && textContainer && dotsContainer) {
            bgContainer.innerHTML = '';
            textContainer.innerHTML = '';
            dotsContainer.innerHTML = '';

            activeBanners.forEach((banner, index) => {
              const isActive = index === 0 ? 'is-active' : '';
              const isAriaCurrent = index === 0 ? 'true' : 'false';

              // Render Background Image
              const bannerBgUrl = banner.imagemUrl.startsWith('http') ? banner.imagemUrl : `http://localhost:3333${banner.imagemUrl}`;
              bgContainer.innerHTML += `
                <div class="hero-slide ${isActive}" role="img" aria-label="${banner.titulo}"
                  style="background-image: url('${bannerBgUrl}')"></div>
              `;

              // Render Copy Texts
              textContainer.innerHTML += `
                <div class="hero-copy-slide ${isActive}">
                  <h1 class="text-display-lg">
                    ${banner.titulo}
                    ${banner.tituloDestaque ? `<span class="text-tertiary-fixed">${banner.tituloDestaque}</span>` : ''}
                  </h1>
                  ${banner.descricao ? `<p>${banner.descricao}</p>` : ''}
                </div>
              `;
              // Render Dots
              dotsContainer.innerHTML += `
                <button class="hero-carousel-dot ${isActive}" type="button" aria-label="Mostrar imagem ${index + 1}"
                  aria-current="${isAriaCurrent}"></button>
              `;
            });
            
            if (window.initCarousel) {
              window.initCarousel();
            }
          }
        }
      }
    } catch (e) {
      console.error('Erro ao carregar banners:', e);
    }
  };

  const initServiceCarousels = (scope) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    scope.querySelectorAll('[data-service-carousel]').forEach((carousel) => {
      const viewport = carousel.querySelector('.service-carousel-viewport');
      const track = carousel.querySelector('.service-carousel-track');
      const previous = carousel.querySelector('[data-carousel-prev]');
      const next = carousel.querySelector('[data-carousel-next]');
      const firstCard = track && track.querySelector('.service-card');
      if (!viewport || !track || !firstCard) return;

      const getStep = () => {
        const gap = Number.parseFloat(window.getComputedStyle(track).gap) || 0;
        return firstCard.getBoundingClientRect().width + gap;
      };

      const move = (direction) => {
        const atEnd = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 4;
        if (direction > 0 && atEnd) {
          viewport.scrollTo({ left: 0, behavior: 'smooth' });
          return;
        }
        viewport.scrollBy({ left: direction * getStep(), behavior: 'smooth' });
      };

      previous.addEventListener('click', () => move(-1));
      next.addEventListener('click', () => move(1));

      if (reducedMotion) return;
      let autoplay = window.setInterval(() => move(1), 4800);
      const stopAutoplay = () => { window.clearInterval(autoplay); autoplay = undefined; };
      const startAutoplay = () => { if (!autoplay) autoplay = window.setInterval(() => move(1), 4800); };
      carousel.addEventListener('mouseenter', stopAutoplay);
      carousel.addEventListener('mouseleave', startAutoplay);
      carousel.addEventListener('focusin', stopAutoplay);
      carousel.addEventListener('focusout', () => {
        if (!carousel.contains(document.activeElement)) startAutoplay();
      });
    });
  };

  const fetchServicos = async () => {
    try {
      const res = await fetch('http://localhost:3333/servicos');
      if (res.ok) {
        const servicos = await res.json();
        const activeServicos = servicos.filter(s => s.ativo);

        if (activeServicos.length > 0) {
          const srvContainer = document.getElementById('dynamic-services');
          if (srvContainer) {
            srvContainer.innerHTML = '';
            srvContainer.className = 'flex flex-col gap-12 w-full';

            const grouped = {};
            activeServicos.forEach(s => {
              const area = s.area || 'Outras Áreas';
              if(!grouped[area]) grouped[area] = [];
              grouped[area].push(s);
            });

            // Extrai o número da área (romano ou árabe) para ordenação crescente
            const parseAreaNumber = (name) => {
              if (!name) return 9999;
              const romanMatch = name.match(/(?:Área|Area)\s+([IVXLCDM]+)(?:\b|\s|[–\-])/i);
              if (romanMatch) {
                const roman = romanMatch[1].toUpperCase();
                const romanMap = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
                let val = 0;
                for (let i = 0; i < roman.length; i++) {
                  const curr = romanMap[roman[i]] || 0;
                  const next = romanMap[roman[i + 1]] || 0;
                  val += (curr < next) ? -curr : curr;
                }
                if (val > 0) return val;
              }
              const numMatch = name.match(/(?:Área|Area)\s*(\d+)/i);
              if (numMatch) return parseInt(numMatch[1], 10);
              const anyNum = name.match(/\d+/);
              if (anyNum) return parseInt(anyNum[0], 10);
              return 9000;
            };

            const sortedAreaEntries = Object.entries(grouped).sort(([areaA], [areaB]) => {
              const numA = parseAreaNumber(areaA);
              const numB = parseAreaNumber(areaB);
              if (numA !== numB) return numA - numB;
              return areaA.localeCompare(areaB, 'pt');
            });

            const icons = ['support_agent', 'trending_up', 'school', 'handshake'];

            for (const [area, srvs] of sortedAreaEntries) {
              srvs.sort((a, b) => (a.ordem || a.id || 0) - (b.ordem || b.id || 0));

              const shouldUseCarousel = srvs.length > 4;
              const cardsContainerOpen = shouldUseCarousel
                ? `
                  <div class="service-carousel" data-service-carousel>
                    <button class="service-carousel-control service-carousel-prev" type="button" data-carousel-prev aria-label="Serviços anteriores">
                      <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
                    </button>
                    <div class="service-carousel-viewport">
                      <div class="service-carousel-track reveal-stagger-parent">
                `
                : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter reveal-stagger-parent w-full">`;
              let areaHtml = `
                <div class="service-area-group w-full">
                  <h3 class="font-headline-sm text-headline-sm text-primary mb-6 border-b border-outline-variant pb-2">${area}</h3>
                  ${cardsContainerOpen}
              `;
              
              srvs.forEach((servico, index) => {
                const icon = icons[index % icons.length];
                const hasImage = !!servico.iconeUrl;
                const cardClass = hasImage ? 'service-card-image' : 'service-card-solid';
                const imageHtml = hasImage ? `<img src="http://localhost:3333${servico.iconeUrl}" alt="${servico.titulo}" />` : '';
                const tituloEscapado = (servico.titulo || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
                
                areaHtml += `
                  <article class="service-card ${cardClass} reveal-stagger-child">
                    ${imageHtml}
                    <div class="service-card-content">
                      <h3>${servico.titulo}</h3>
                      <p>${servico.descricao || 'Serviço oferecido pela Blue Horizon.'}</p>
                      <a href="/curso?id=${servico.id}">Ver detalhes do curso <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></a>
                    </div>
                  </article>
                `;
              });

              areaHtml += shouldUseCarousel
                ? `
                      </div>
                    </div>
                    <button class="service-carousel-control service-carousel-next" type="button" data-carousel-next aria-label="Próximos serviços">
                      <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                    </button>
                  </div>
                </div>`
                : `</div></div>`;
              srvContainer.innerHTML += areaHtml;
            }
            initServiceCarousels(srvContainer);
            if (window.observeScrollElements) window.observeScrollElements();
          }
        }
      }
    } catch (e) {
      console.error('Erro ao carregar serviços:', e);
    }
  };

  const fetchCursos = async () => {
    const alvo = document.getElementById('cursosContainer');
    const estado = (icone, texto, retry) => {
      if (!alvo) return;
      alvo.innerHTML = `<div class="data-state" role="status"><span class="material-symbols-outlined" aria-hidden="true">${icone}</span><p>${texto}</p>${retry ? '<button type="button" data-retry>Tentar novamente</button>' : ''}</div>`;
      const b = alvo.querySelector('[data-retry]'); if (b) b.addEventListener('click', fetchCursos);
    };
    // Enquanto os cursos carregam: esqueleto a brilhar (feedback de processamento)
    if (alvo) { alvo.setAttribute('aria-busy', 'true'); alvo.innerHTML = '<div class="skeleton-card"></div>'.repeat(3); }
    try {
      const res = await fetch('http://localhost:3333/cursos');
      if (res.ok) {
        const cursos = await res.json();
        const activeCursos = cursos.filter(c => c.ativo);
        const container = document.getElementById('cursosContainer');
        const filterContainer = document.getElementById('filterContainer');
        
        if (container && activeCursos.length > 0) {
          
          const esc = (v = '') => String(v).replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' })[c]);
          const horas = (v) => (/^\d+$/.test(String(v).trim()) ? `${String(v).trim()} horas` : esc(v));
          const modalidadeIcon = (m = '') => /online|vivo|dist/i.test(m) ? 'videocam' : /presencial/i.test(m) ? 'location_on' : 'devices';

          const renderCursos = (cursosToRender) => {
            container.className = 'course-grid';
            container.innerHTML = cursosToRender.map((curso) => {
              const titulo = esc(curso.titulo);
              const img = curso.imagemUrl ? `<img src="http://localhost:3333${esc(curso.imagemUrl)}" alt="" loading="lazy" />` : '';
              return `
                <article class="course-card" data-categoria="${esc(curso.categoria)}" data-href="/curso?c=${curso.id}">
                  <div class="course-card__media">
                    ${img}
                    <span class="course-chip course-chip--category">${esc(curso.categoria)}</span>
                    <span class="course-chip course-chip--mode"><span class="material-symbols-outlined" aria-hidden="true">${modalidadeIcon(curso.modalidade)}</span>${esc(curso.modalidade)}</span>
                  </div>
                  <div class="course-card__body">
                    <h3 class="course-card__title"><a href="/curso?c=${curso.id}" class="course-card__link">${titulo}</a></h3>
                    <p class="course-card__desc">${esc(curso.descricao)}</p>
                    <ul class="course-card__facts">
                      <li class="course-fact"><span class="material-symbols-outlined" aria-hidden="true">schedule</span><span><small>Duração</small><strong>${horas(curso.cargaHoraria)}</strong></span></li>
                      <li class="course-fact"><span class="material-symbols-outlined" aria-hidden="true">verified</span><span><small>Certificado</small><strong title="${esc(curso.certificadora)}">${esc(curso.certificadora)}</strong></span></li>
                    </ul>
                    <button type="button" class="course-card__cta" data-curso="${titulo}" aria-label="Inscrever-me em ${titulo}">Inscrever-me <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></button>
                  </div>
                </article>`;
            }).join('');
            container.querySelectorAll('.course-card__cta').forEach((btn) => {
              btn.addEventListener('click', (ev) => { ev.stopPropagation(); abrirModalInscricao(btn.dataset.curso); });
            });
            container.querySelectorAll('.course-card[data-href]').forEach((card) => {
              card.addEventListener('click', (ev) => { if (!ev.target.closest('a,button')) location.href = card.dataset.href; });
            });
          };

          renderCursos(activeCursos);
          if (window.observeScrollElements) window.observeScrollElements();

          if (filterContainer) {
            const categorias = [...new Set(activeCursos.map(c => c.categoria))];
            
            let filterHtml = `
              <button data-filter="all" class="filter-btn shrink-0 px-4 py-2 rounded-[25px] bg-primary text-on-primary font-button text-button border border-primary transition-colors">
                Todos os Cursos
              </button>
            `;
            
            categorias.forEach(cat => {
              filterHtml += `
                <button data-filter="${cat}" class="filter-btn shrink-0 px-4 py-2 rounded-[25px] bg-surface text-on-surface-variant font-button text-button border border-outline-variant hover:border-secondary hover:text-secondary transition-colors">
                  ${cat}
                </button>
              `;
            });
            
            filterContainer.innerHTML = filterHtml;

            const filterBtns = filterContainer.querySelectorAll('.filter-btn');
            filterBtns.forEach(btn => {
              btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => {
                  b.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
                  b.classList.add('bg-surface', 'text-on-surface-variant', 'border-outline-variant', 'hover:border-secondary', 'hover:text-secondary');
                });
                
                const targetBtn = e.target;
                targetBtn.classList.remove('bg-surface', 'text-on-surface-variant', 'border-outline-variant', 'hover:border-secondary', 'hover:text-secondary');
                targetBtn.classList.add('bg-primary', 'text-on-primary', 'border-primary');
                
                const filterValue = targetBtn.getAttribute('data-filter');
                if (filterValue === 'all') {
                  renderCursos(activeCursos);
                } else {
                  renderCursos(activeCursos.filter(c => c.categoria === filterValue));
                }
                if (window.observeScrollElements) window.observeScrollElements();
              });
            });
          }
          
          const selectElement = document.getElementById('acadCurso');
          if (selectElement) {
            selectElement.innerHTML = '<option value="">Selecione um Curso...</option>';
            activeCursos.forEach(c => {
               selectElement.innerHTML += `<option value="${c.titulo}">${c.titulo}</option>`;
            });
          }
        } else if (container) {
          estado('school', 'Ainda não há cursos publicados. Volte em breve.');
        }
      } else {
        estado('cloud_off', 'Não foi possível carregar os cursos.', true);
      }
    } catch (e) {
      console.error('Erro ao carregar cursos:', e);
      estado('cloud_off', 'Sem ligação ao servidor. Verifique a internet e tente novamente.', true);
    } finally {
      if (alvo) alvo.removeAttribute('aria-busy');
    }
  };

  const fetchAllPartners = async () => {
    // Enquanto a lista atualizada chega, os cartões atuais pulsam (feedback de carregamento, sem trocar o conteúdo)
    const blocos = document.querySelectorAll('#dynamic-academic-partners, #dynamic-industry-partners, #dynamic-governo-partners, #dynamic-sustainability-partners');
    blocos.forEach((b) => { b.classList.add('is-loading'); b.setAttribute('aria-busy', 'true'); });
    try {
      const containerAcademic = document.getElementById('dynamic-academic-partners');
      const containerIndustry = document.getElementById('dynamic-industry-partners');
      const tabsContainer = document.getElementById('partnerCategoryTabs');
      if (!containerAcademic && !containerIndustry && !tabsContainer) return;

      const res = await fetch('http://localhost:3333/parceiros-institucionais');
      if (!res.ok) return;

      const parceiros = await res.json();
      const activePartners = parceiros.filter(p => p.ativo);

      // Agrupamento por Categoria
      const grouped = {};
      activePartners.forEach(p => {
        const cat = (p.categoria || 'Universidades & Academia').trim();
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(p);
      });

      const escP = (v = '') => String(v).replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' })[c]);
      const partnerSrc = (u) => (u.startsWith('http') || u.startsWith('/assets') ? u : `http://localhost:3333${u}`);
      const partnerTags = (partner) => (partner.tags || '').split(',').map(t => t.trim()).filter(Boolean);

      // Cartão estilo Universidade (horizontal)
      const renderAcademicCard = (partner) => {
        const logo = partner.imagemUrl
          ? `<img src="${escP(partnerSrc(partner.imagemUrl))}" alt="" loading="lazy">`
          : '<span class="material-symbols-outlined" aria-hidden="true">school</span>';
        const tagsHtml = partnerTags(partner).map(tag => `<span class="partner-tag">${escP(tag)}</span>`).join('');
        return `
          <article class="partner-card partner-card--row reveal-stagger-child partner-card--live">
            <div class="partner-card__logo partner-card__logo--lg">${logo}</div>
            <div class="partner-card__body">
              ${tagsHtml ? `<div class="partner-card__tags">${tagsHtml}</div>` : ''}
              <h3 class="partner-card__title">${escP(partner.nome)}</h3>
              <p class="partner-card__desc">${escP(partner.descricao)}</p>
            </div>
          </article>`;
      };

      // Cartão estilo Indústria / Geral
      const renderIndustryCard = (partner, defaultIcon = 'handshake') => {
        const logo = partner.imagemUrl
          ? `<img src="${escP(partnerSrc(partner.imagemUrl))}" alt="" loading="lazy">`
          : `<span class="material-symbols-outlined" aria-hidden="true">${defaultIcon}</span>`;
        const tagText = partnerTags(partner)[0] || partner.categoria || 'Parceria';
        return `
          <article class="partner-card reveal-stagger-child partner-card--live">
            <div class="partner-card__top">
              <div class="partner-card__logo">${logo}</div>
              <span class="partner-tag">${escP(tagText)}</span>
            </div>
            <h3 class="partner-card__title">${escP(partner.nome)}</h3>
            <p class="partner-card__desc">${escP(partner.descricao)}</p>
            <a href="#seja-parceiro" onclick="abrirModalParceiro()" class="partner-card__link">Saber mais <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></a>
          </article>`;
      };

      // 1. Universidades & Academia
      if (containerAcademic && grouped['Universidades & Academia'] && grouped['Universidades & Academia'].length > 0) {
        containerAcademic.innerHTML = grouped['Universidades & Academia'].map(renderAcademicCard).join('');
      }

      // 2. Indústria & Certificação
      if (containerIndustry && grouped['Indústria & Certificação'] && grouped['Indústria & Certificação'].length > 0) {
        containerIndustry.innerHTML = grouped['Indústria & Certificação'].map(p => renderIndustryCard(p, 'precision_manufacturing')).join('');
      }

      // 3. Governo & Instituições Públicas
      const blockGov = document.getElementById('block-governo');
      const containerGov = document.getElementById('dynamic-governo-partners');
      if (grouped['Governo & Instituições Públicas'] && grouped['Governo & Instituições Públicas'].length > 0) {
        if (blockGov) blockGov.classList.remove('hidden');
        if (containerGov) {
          containerGov.innerHTML = grouped['Governo & Instituições Públicas'].map(p => renderIndustryCard(p, 'account_balance')).join('');
        }
      }

      // 4. Sustentabilidade & Ambiente
      const blockSust = document.getElementById('block-sustentabilidade');
      const containerSust = document.getElementById('dynamic-sustainability-partners');
      if (grouped['Sustentabilidade & Ambiente'] && grouped['Sustentabilidade & Ambiente'].length > 0) {
        if (blockSust) blockSust.classList.remove('hidden');
        if (containerSust) {
          containerSust.innerHTML = grouped['Sustentabilidade & Ambiente'].map(p => renderIndustryCard(p, 'eco')).join('');
        }
      }

      // 5. Outras Categorias Customizadas criadas no Backoffice
      const customContainer = document.getElementById('dynamic-custom-categories');
      if (customContainer) {
        const knownCategories = ['Universidades & Academia', 'Indústria & Certificação', 'Governo & Instituições Públicas', 'Sustentabilidade & Ambiente'];
        Object.keys(grouped).forEach(catName => {
          if (!knownCategories.includes(catName) && grouped[catName].length > 0) {
            const sectionHtml = `
              <div class="partner-category-block" data-category-section="${catName}">
                <div class="flex items-center gap-3 mb-8 border-b border-outline-variant pb-4">
                  <span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">domain</span>
                  <h2 class="font-headline-md text-headline-md text-primary">${catName}</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter reveal-stagger-parent">
                  ${grouped[catName].map(p => renderIndustryCard(p, 'domain')).join('')}
                </div>
              </div>
            `;
            customContainer.innerHTML += sectionHtml;
          }
        });
      }

      // 6. Configurar Filtros Interativos por Categoria (Tabs)
      if (tabsContainer) {
        const filterBtns = tabsContainer.querySelectorAll('.partner-filter-btn');
        filterBtns.forEach(btn => {
          btn.addEventListener('click', (e) => {
            const selectedCat = btn.getAttribute('data-category');

            // Atualiza botões
            filterBtns.forEach(b => {
              b.classList.remove('bg-primary', 'text-on-primary', 'border-primary', 'shadow-sm');
              b.classList.add('bg-surface', 'text-on-surface-variant', 'border-outline-variant');
            });
            btn.classList.remove('bg-surface', 'text-on-surface-variant', 'border-outline-variant');
            btn.classList.add('bg-primary', 'text-on-primary', 'border-primary', 'shadow-sm');

            // Filtra os blocos de categoria na página
            const categoryBlocks = document.querySelectorAll('.partner-category-block');
            categoryBlocks.forEach(block => {
              const blockCat = block.getAttribute('data-category-section');
              if (selectedCat === 'all' || blockCat === selectedCat) {
                // Não exibir blocos que estejam vazios por padrão (ex: governo se não tiver parceiros)
                if ((block.id === 'block-governo' && (!grouped['Governo & Instituições Públicas'] || grouped['Governo & Instituições Públicas'].length === 0)) ||
                    (block.id === 'block-sustentabilidade' && (!grouped['Sustentabilidade & Ambiente'] || grouped['Sustentabilidade & Ambiente'].length === 0))) {
                  block.classList.add('hidden');
                } else {
                  block.classList.remove('hidden');
                }
              } else {
                block.classList.add('hidden');
              }
            });

            if (window.observeScrollElements) window.observeScrollElements();
          });
        });
      }

      if (window.observeScrollElements) window.observeScrollElements();
    } catch (e) {
      console.error('Erro ao carregar parceiros institucionais:', e);
    } finally {
      blocos.forEach((b) => { b.classList.remove('is-loading'); b.removeAttribute('aria-busy'); });
    }
  };

  await fetchBanners();
  await fetchServicos();
  await fetchCursos();
  await fetchAllPartners();
});

