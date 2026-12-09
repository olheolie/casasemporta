document.addEventListener('DOMContentLoaded', () => {
  // Fallback de imagens sem manipuladores inline (compatível com CSP)
  function bindImageFallbacks(root = document) {
    root.querySelectorAll('img[data-fallback-src]').forEach((img) => {
      img.addEventListener('error', () => {
        const fallback = img.dataset.fallbackSrc;
        if (fallback && img.src !== fallback) {
          img.src = fallback;
        }
      }, { once: true });
    });
  }

  bindImageFallbacks();

  // Ano atual no rodapé
  document.getElementById('current-year').textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     1. CANVAS INTERATIVO 3D: CASA SEM PORTA (WIREFRAME + ECOS)
     --------------------------------------------------------- */
  // const canvas = document.getElementById('houseCanvas');
  // const container = document.getElementById('hero-canvas-container');
  // const ctx = canvas.getContext('2d');
  // const coordXEl = document.getElementById('coord-x');
  // const coordYEl = document.getElementById('coord-y');

  // let width = 0;
  // let height = 0;
  // let targetX = 0;
  // let targetY = 0;
  // let currentX = 0;
  // let currentY = 0;
  // let time = 0;

  // function resizeCanvas() {
  //   const rect = container.getBoundingClientRect();
  //   const dpr = Math.min(window.devicePixelRatio || 1, 2);
  //   width = rect.width;
  //   height = rect.height;
  //   canvas.width = width * dpr;
  //   canvas.height = height * dpr;
  //   ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // }

  // resizeCanvas();
  // window.addEventListener('resize', resizeCanvas);

  // // Interação Mouse & Touch
  // function updatePointer(clientX, clientY) {
  //   const rect = canvas.getBoundingClientRect();
  //   const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
  //   const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
  //   targetX = Math.max(-1, Math.min(1, nx));
  //   targetY = Math.max(-1, Math.min(1, ny));
  //   coordXEl.textContent = targetX.toFixed(2);
  //   coordYEl.textContent = targetY.toFixed(2);
  // }

  // canvas.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));
  // canvas.addEventListener('mouseleave', () => { targetX = 0; targetY = 0; });
  // canvas.addEventListener('touchmove', (e) => {
  //   if (e.touches.length > 0) {
  //     updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  //   }
  // }, { passive: true });

  // // Desenha uma camada da Casa Sem Porta (vão central aberto)
  // function drawHouseFrame(cx, cy, scale, strokeStyle, lineWidth) {
  //   const w = 130 * scale;
  //   const h = 110 * scale;
  //   const roofH = 58 * scale;
  //   const doorW = 42 * scale;
  //   const doorH = 54 * scale;

  //   const left = cx - w / 2;
  //   const right = cx + w / 2;
  //   const top = cy - h / 2 + 12 * scale;
  //   const bottom = cy + h / 2 + 12 * scale;
  //   const peakY = top - roofH;

  //   ctx.beginPath();
  //   ctx.moveTo(left, bottom);
  //   ctx.lineTo(left, top);
  //   ctx.lineTo(cx, peakY);
  //   ctx.lineTo(right, top);
  //   ctx.lineTo(right, bottom);
  //   // Vão aberto (sem porta)
  //   ctx.lineTo(cx + doorW / 2, bottom);
  //   ctx.lineTo(cx + doorW / 2, bottom - doorH);
  //   ctx.lineTo(cx - doorW / 2, bottom - doorH);
  //   ctx.lineTo(cx - doorW / 2, bottom);
  //   ctx.closePath();

  //   ctx.strokeStyle = strokeStyle;
  //   ctx.lineWidth = lineWidth;
  //   ctx.stroke();

  //   // Grade interna sutil na fachada frontal
  //   return { left, right, top, bottom, cx, peakY };
  // }

  // function animateHouse() {
  //   time += 0.018;
  //   currentX += (targetX - currentX) * 0.07;
  //   currentY += (targetY - currentY) * 0.07;

  //   ctx.clearRect(0, 0, width, height);

  //   const baseScale = Math.min(width, height) / 290;
  //   const layers = 16;
  //   const centerX = width * 0.44;
  //   const centerY = height * 0.54;

  //   // Oscilação orgânica contínua + parallax
  //   const swayX = Math.sin(time) * 8 + currentX * 36;
  //   const swayY = Math.cos(time * 0.8) * 5 + currentY * 22;

  //   let prevPts = null;
  //   let firstPts = null;

  //   for (let i = layers; i >= 0; i--) {
  //     const t = i / layers; // 0 = frente, 1 = fundo
  //     const depthScale = baseScale * (1 - t * 0.36);
  //     const offsetX = t * (85 * baseScale + swayX * 1.4);
  //     const offsetY = -t * (38 * baseScale - swayY * 0.9);

  //     const alpha = i === 0 ? 0.95 : Math.max(0.08, (1 - t) * 0.55);
  //     const color = i === 0
  //       ? `rgba(255, 255, 255, ${alpha})`
  //       : i % 5 === 0
  //         ? `rgba(255, 0, 204, ${alpha * 0.85})`
  //         : `rgba(228, 228, 231, ${alpha})`;

  //     const pts = drawHouseFrame(
  //       centerX + offsetX,
  //       centerY + offsetY,
  //       depthScale,
  //       color,
  //       i === 0 ? 1.8 : 1
  //     );

  //     if (i === layers) prevPts = pts;
  //     if (i === 0) firstPts = pts;
  //   }

  //   // Linhas de perspectiva ligando frente e fundo
  //   if (firstPts && prevPts) {
  //     ctx.beginPath();
  //     ctx.moveTo(firstPts.cx, firstPts.peakY);
  //     ctx.lineTo(prevPts.cx, prevPts.peakY);
  //     ctx.moveTo(firstPts.right, firstPts.top);
  //     ctx.lineTo(prevPts.right, prevPts.top);
  //     ctx.moveTo(firstPts.right, firstPts.bottom);
  //     ctx.lineTo(prevPts.right, prevPts.bottom);
  //     ctx.moveTo(firstPts.left, firstPts.top);
  //     ctx.lineTo(prevPts.left, prevPts.top);
  //     ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  //     ctx.lineWidth = 1;
  //     ctx.stroke();
  //   }

  //   requestAnimationFrame(animateHouse);
  // }

  // animateHouse();

  const canvas = document.getElementById('houseCanvas');
      const container = document.getElementById('hero-canvas-container');
      const ctx = canvas.getContext('2d');
      const coordXEl = document.getElementById('coord-x');
      const coordYEl = document.getElementById('coord-y');

      let width = 0;
      let height = 0;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let pointerPxX = -999;
      let pointerPxY = -999;
      let pointerActive = false;
      let time = 0;

      // Matriz voxelizada da Casa Sem Porta (22 colunas x 22 fileiras)
      const COLS = 22;
      const ROOF_ROWS = 11;
      const WALL_ROWS = 11;
      const TOTAL_ROWS = ROOF_ROWS + WALL_ROWS;

      const houseCells = [];
      const extrusionEdges = [];

      // Constrói a geometria da fachada em grade de pequenos quadrados vazados
      for (let r = 0; r < TOTAL_ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          let active = false;
          let isRightEdge = false;
          let isDoorInnerLeft = false;

          if (r < ROOF_ROWS) {
            // Telhado em degraus (stepped pixel roof) com beiral nas pontas
            const minC = Math.max(0, 10 - r);
            const maxC = Math.min(COLS - 1, 11 + r);
            if (c >= minC && c <= maxC) {
              active = true;
              if (c === maxC) isRightEdge = true;
            }
          } else {
            // Paredes abaixo do telhado (colunas 2..19) com vão central aberto (colunas 8..13, fileiras 14..21)
            const inWalls = c >= 2 && c <= 19;
            const inDoorVoid = r >= ROOF_ROWS + 3 && c >= 8 && c <= 13;
            if (inWalls && !inDoorVoid) {
              active = true;
              if (c === 19) isRightEdge = true;
              if (r >= ROOF_ROWS + 3 && c === 7) isDoorInnerLeft = true;
            }
          }

          if (active) {
            houseCells.push({ c, r, isRightEdge, isDoorInnerLeft });
          }
        }
      }

      // Seleciona vértices/fileiras-chave para traçar as linhas de extrusão em perspectiva
      for (let r = 0; r < ROOF_ROWS; r++) {
        const maxC = Math.min(COLS - 1, 11 + r);
        extrusionEdges.push({ c: maxC + 1, r, kind: 'roof' });
      }
      for (let r = ROOF_ROWS; r <= TOTAL_ROWS; r++) {
        extrusionEdges.push({ c: 20, r, kind: 'wall' });
      }
      // Linhas internas do vão da porta (profundidade arquitetônica)
      for (let r = ROOF_ROWS + 3; r <= TOTAL_ROWS; r++) {
        extrusionEdges.push({ c: 8, r, kind: 'door' });
      }

      // Pulsos luminosos percorrendo os trilhos de extrusão
      const lightPulses = Array.from({ length: 12 }, (_, i) => ({
        edgeIndex: (i * 3) % extrusionEdges.length,
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.006,
        isMagenta: i % 3 === 0
      }));

      function resizeCanvas() {
        const rect = container.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      function updatePointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        pointerPxX = clientX - rect.left;
        pointerPxY = clientY - rect.top;
        pointerActive = true;
        const nx = (pointerPxX / rect.width) * 2 - 1;
        const ny = (pointerPxY / rect.height) * 2 - 1;
        targetX = Math.max(-1, Math.min(1, nx));
        targetY = Math.max(-1, Math.min(1, ny));
        coordXEl.textContent = targetX.toFixed(2);
        coordYEl.textContent = targetY.toFixed(2);
      }

      canvas.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));
      canvas.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
        pointerActive = false;
      });
      canvas.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
      canvas.addEventListener('touchend', () => {
        targetX = 0;
        targetY = 0;
        pointerActive = false;
      });

      function animateHouse() {
        time += 0.02;
        // Interpolação suave (lerp) para resposta orgânica ao mouse/toque
        currentX += (targetX - currentX) * 0.065;
        currentY += (targetY - currentY) * 0.065;

        ctx.clearRect(0, 0, width, height);

        // Escala responsiva mantendo a casa nítida em mobile, notebook e desktop
        const cellSize = Math.max(6, Math.min(width * 0.022, height * 0.036));
        const houseW = COLS * cellSize;
        const houseH = TOTAL_ROWS * cellSize;

        // Posicionamento da fachada à esquerda para dar espaço à extrusão + bend plane à direita
        const originX = width * 0.07 + currentX * 12;
        const originY = (height - houseH) * 0.52 + currentY * 10;

        // Plano de dobra vertical (Bend Plane) próximo à borda direita
        const bendX = width * 0.81 + currentX * 22 + Math.sin(time * 0.9) * 5;
        // Horizonte de convergência suave da extrusão
        const horizonY = height * 0.53 + currentY * 26;
        // Fator de compressão vertical na perspectiva (reproduz a inclinação da imagem)
        const perspectiveCompress = 0.62;

        // Calcula o ponto dobrado no Bend Plane para uma coordenada Y frontal
        function getBendY(yFront, rowIndex) {
          const wave = Math.sin(time * 1.4 + rowIndex * 0.28) * 1.8;
          return horizonY + (yFront - horizonY) * perspectiveCompress + wave;
        }

        // 1) LINHAS DE EXTRUSÃO EM PERSPECTIVA + DOBRA EM HORIZONTAIS PARALELAS
        extrusionEdges.forEach((edge, idx) => {
          const x0 = originX + edge.c * cellSize;
          const y0 = originY + edge.r * cellSize;
          const yBend = getBendY(y0, edge.r);

          // Gradiente com fade-out suave na borda direita após o Bend Plane
          const grad = ctx.createLinearGradient(x0, y0, width, yBend);
          const baseAlpha = edge.kind === 'door' ? 0.16 : 0.34;
          grad.addColorStop(0, `rgba(244, 244, 245, ${baseAlpha})`);
          grad.addColorStop(0.72, `rgba(212, 212, 216, ${baseAlpha * 0.85})`);
          grad.addColorStop(0.92, `rgba(212, 212, 216, ${baseAlpha * 0.35})`);
          grad.addColorStop(1, 'rgba(212, 212, 216, 0)');

          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(bendX, yBend);
          ctx.lineTo(width, yBend);
          ctx.strokeStyle = grad;
          ctx.lineWidth = edge.kind === 'door' ? 0.75 : 0.95;
          ctx.stroke();

          // Marca sutil no ponto de dobra (Bend Plane)
          if (idx % 2 === 0 && edge.kind !== 'door') {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.fillRect(bendX - 0.5, yBend - 0.5, 1.2, 1.2);
          }
        });

        // 2) FATIAS FANTASMA (ECHO SLICES) DESLIZANDO AO LONGO DOS TRILHOS (GROOVE)
        const echoCount = 4;
        for (let e = 1; e <= echoCount; e++) {
          const pulsePhase = (time * 0.22 + e / echoCount) % 1;
          const t = pulsePhase * 0.72; // desliza da fachada até perto do Bend Plane
          const echoAlpha = (1 - pulsePhase) * 0.22;

          ctx.strokeStyle = e % 2 === 0
            ? `rgba(255, 0, 204, ${echoAlpha})`
            : `rgba(244, 244, 245, ${echoAlpha})`;
          ctx.lineWidth = 0.7;

          houseCells.forEach((cell) => {
            // Desenha apenas o contorno externo e bordas do vão nas fatias fantasma para manter leveza e 60fps
            if (!cell.isRightEdge && !cell.isDoorInnerLeft && cell.r !== 0 && cell.c !== 2) return;
            const xFront = originX + cell.c * cellSize;
            const yFront = originY + cell.r * cellSize;
            const yBend = getBendY(yFront, cell.r);

            const ex = xFront + (bendX - xFront) * t;
            const ey = yFront + (yBend - yFront) * t;
            const es = cellSize * (1 - t * (1 - perspectiveCompress));

            ctx.strokeRect(ex, ey, es, es);
          });
        }

        // 3) PULSOS LUMINOSOS PERCORRENDO AS LINHAS DE EXTRUSÃO
        lightPulses.forEach((p) => {
          p.progress += p.speed;
          if (p.progress > 1) {
            p.progress = 0;
            p.edgeIndex = Math.floor(Math.random() * extrusionEdges.length);
          }

          const edge = extrusionEdges[p.edgeIndex];
          const x0 = originX + edge.c * cellSize;
          const y0 = originY + edge.r * cellSize;
          const yBend = getBendY(y0, edge.r);

          let px, py;
          if (p.progress < 0.78) {
            const segT = p.progress / 0.78;
            px = x0 + (bendX - x0) * segT;
            py = y0 + (yBend - y0) * segT;
          } else {
            const segT = (p.progress - 0.78) / 0.22;
            px = bendX + (width - bendX) * segT;
            py = yBend;
          }

          ctx.beginPath();
          ctx.arc(px, py, p.isMagenta ? 2.1 : 1.6, 0, Math.PI * 2);
          ctx.fillStyle = p.isMagenta
            ? 'rgba(255, 0, 204, 0.85)'
            : 'rgba(255, 255, 255, 0.85)';
          ctx.fill();
        });

        // 4) FACHADA FRONTAL VOXELIZADA (GRADE DE PEQUENOS QUADRADOS VAZADOS)
        houseCells.forEach((cell) => {
          const x = originX + cell.c * cellSize;
          const y = originY + cell.r * cellSize;

          // Iluminação interativa dos blocos próximos ao cursor/toque
          let highlight = 0;
          if (pointerActive) {
            const dx = x + cellSize * 0.5 - pointerPxX;
            const dy = y + cellSize * 0.5 - pointerPxY;
            const dist = Math.hypot(dx, dy);
            if (dist < cellSize * 5.5) {
              highlight = 1 - dist / (cellSize * 5.5);
            }
          }

          // Respiração sutil da grade
          const breath = 0.08 * Math.sin(time * 2 + cell.c * 0.35 + cell.r * 0.25);
          const alpha = Math.min(0.95, 0.52 + breath + highlight * 0.45);

          ctx.strokeStyle = highlight > 0.25
            ? `rgba(255, 0, 204, ${alpha})`
            : `rgba(244, 244, 245, ${alpha})`;
          ctx.lineWidth = highlight > 0.25 ? 1.25 : 0.9;

          // Pequeno respiro interno entre os quadrados para nitidez de wireframe
          ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
        });

        requestAnimationFrame(animateHouse);
      }

      animateHouse();


  /* ---------------------------------------------------------
     2. MENU MOBILE OVERLAY
     --------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMobileBtn = document.getElementById('close-mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    mobileOverlay.classList.remove('opacity-0', 'pointer-events-none');
    mobileOverlay.setAttribute('aria-hidden', 'false');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileOverlay.classList.add('opacity-0', 'pointer-events-none');
    mobileOverlay.setAttribute('aria-hidden', 'true');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  mobileMenuBtn.addEventListener('click', openMobileMenu);
  closeMobileBtn.addEventListener('click', closeMobileMenu);
  mobileNavLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));


  /* ---------------------------------------------------------
    3. FAIXA MARQUEE INFINITA
    --------------------------------------------------------- */
  
  document.querySelectorAll('[data-marquee]').forEach((wrapper) => {
    const track = wrapper.querySelector('.marquee-track');
    const clone = track.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true'); 
    wrapper.appendChild(clone);
  });

  /* ---------------------------------------------------------
     3. ACORDEÃO DE PROCEDIMENTOS
     --------------------------------------------------------- */
  const procToggles = document.querySelectorAll('.proc-toggle');
  procToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.proc-icon');

      btn.setAttribute('aria-expanded', String(!expanded));
      content.classList.toggle('hidden');
      icon.classList.toggle('rotate-45');
    });
  });

  /* ---------------------------------------------------------
     4. CRIAÇÕES (FILTROS + MODAL DE FICHA TÉCNICA)
     --------------------------------------------------------- */
  const creationsData = [
    {
      id: 1,
      year: '2025',
      category: 'espetaculos',
      categoryLabel: 'Espetáculo',
      title: 'Vão Livre',
      synopsis: 'Cinco corpos constroem uma arquitetura sonora em tempo real a partir do footwork e da exaustão do pulso clubber.',
      credits: {
        'Direção': 'Bibi Vieira',
        'Elenco': 'Lucas Almeida, Beatriz Nogueira, Rafael Santos, Júlia Duarte',
        'Trilha ao Vivo': 'DJ Tainá Moura',
        'Luz': 'Clara Mendes',
        'Duração': '55 minutos',
        'Estreia': 'Centro Cultural São Paulo'
      }
    },
    {
      id: 2,
      year: '2024',
      category: 'videodancas',
      categoryLabel: 'Videodança',
      title: 'Still in Motion (Estudo #02)',
      synopsis: 'Obra audiovisual gravada em galpão industrial que investiga o rastro do movimento em câmera lenta e estrobo.',
      credits: {
        'Direção de Movimento': 'Casa Sem Porta',
        'Fotografia': 'Clara Mendes',
        'Edição': 'Caio Ferraz',
        'Som': 'DJ Tainá Moura',
        'Formato': '4K / 12 min',
        'Seleção': 'Festival Internacional de Videodança'
      }
    },
    {
      id: 3,
      year: '2025',
      category: 'laboratorios',
      categoryLabel: 'Laboratório',
      title: 'Casa Aberta: Jacking & Somática',
      synopsis: 'Ciclo mensal de práticas abertas investigando a escuta do chão, respiração e improvisação em roda.',
      credits: {
        'Mediação': 'Corpo de Baile Casa Sem Porta',
        'Público': 'Aberto a todos os níveis',
        'Periodicidade': 'Último sábado do mês',
        'Local': 'Residência Vila Madalena'
      }
    },
    {
      id: 4,
      year: '2023',
      category: 'espetaculos',
      categoryLabel: 'Espetáculo',
      title: 'Sem Fechadura',
      synopsis: 'Intervenção urbana para praças e galerias onde o público decide as entradas e saídas da roda coreográfica.',
      credits: {
        'Concepção': 'Casa Sem Porta',
        'Intérpretes': 'Elenco Completo',
        'Duração': '40 minutos',
        'Classificação': 'Livre'
      }
    },
    {
      id: 5,
      year: '2024',
      category: 'videodancas',
      categoryLabel: 'Videodança',
      title: '124 BPM em Concreto',
      synopsis: 'Solo de footwork filmado em plano-sequência nas escadarias do centro histórico ao amanhecer.',
      credits: {
        'Performance': 'Lucas "Kiko" Almeida',
        'Direção': 'Bibi Vieira',
        'Câmera': 'Clara Mendes',
        'Duração': '7 minutos'
      }
    },
    {
      id: 6,
      year: '2026',
      category: 'laboratorios',
      categoryLabel: 'Laboratório',
      title: 'Arquitetura do Groove',
      synopsis: 'Residência intensiva de verão focada em composição instantânea, floorwork e dramaturgia do club.',
      credits: {
        'Coordenação': 'Bibi Vieira',
        'Carga Horária': '24 horas',
        'Vagas': '25 participantes',
        'Status': 'Inscrições em breve'
      }
    }
  ];

  const creationsGrid = document.getElementById('creations-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modal = document.getElementById('creation-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');

  function renderCreations(filter = 'todos') {
    const filtered = filter === 'todos'
      ? creationsData
      : creationsData.filter((item) => item.category === filter);

    creationsGrid.innerHTML = filtered.map((item) => `
      <article class="group flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-surface/80 hover:border-magenta/60 transition-all duration-300">
        <div>
          <div class="flex items-center justify-between font-mono text-xs mb-4">
            <span class="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-magenta uppercase">${item.categoryLabel}</span>
            <span class="text-zinc-500">${item.year}</span>
          </div>
          <h3 class="font-display font-extrabold text-2xl text-white group-hover:text-fuchsia-200 transition-colors">${item.title}</h3>
          <p class="text-sm text-zinc-400 mt-3 leading-relaxed">${item.synopsis}</p>
        </div>
        <div class="mt-6 pt-4 border-t border-white/10">
          <button
            type="button"
            data-id="${item.id}"
            class="open-modal-btn inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white hover:text-magenta transition-colors"
          >
            Ver ficha técnica
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </article>
    `).join('');

    // Bind botões de abrir modal
    document.querySelectorAll('.open-modal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = creationsData.find((c) => c.id === Number(btn.dataset.id));
        if (item) openCreationModal(item);
      });
    });
  }

  function openCreationModal(item) {
    document.getElementById('modal-meta').textContent = `${item.categoryLabel} // ${item.year}`;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-synopsis').textContent = item.synopsis;
    document.getElementById('modal-credits').innerHTML = Object.entries(item.credits)
      .map(([k, v]) => `
        <div class="p-3 rounded-xl bg-black/50 border border-white/10">
          <dt class="text-zinc-500 uppercase text-[10px]">${k}</dt>
          <dd class="text-zinc-100 mt-0.5">${v}</dd>
        </div>
      `).join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    closeModalBtn.focus();
  }

  function closeCreationModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('bg-white', 'text-obsidian', 'font-bold');
        b.classList.add('border', 'border-white/15', 'text-zinc-300');
      });
      btn.classList.add('bg-white', 'text-obsidian', 'font-bold');
      btn.classList.remove('border', 'border-white/15', 'text-zinc-300');
      renderCreations(btn.dataset.filter);
    });
  });

  closeModalBtn.addEventListener('click', closeCreationModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCreationModal();
  });

  renderCreations('todos');

  /* ---------------------------------------------------------
     5. GALERIA DE FOTOS + LIGHTBOX
     --------------------------------------------------------- */
  const galleryData = [
    {
      src: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80',
      caption: 'Ensaio aberto — Procedimento 1 (Vão Livre)',
      credit: 'Foto: Clara Mendes // 2025',
      span: 'sm:col-span-2 lg:col-span-2 lg:row-span-2'
    },
    {
      src: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=900&q=80',
      caption: 'Estudo de Floorwork em luz baixa',
      credit: 'Foto: Clara Mendes // 2024',
      span: ''
    },
    {
      src: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=900&q=80',
      caption: 'Cypher de encerramento — Lab Casa Aberta',
      credit: 'Foto: Acervo Casa Sem Porta // 2025',
      span: ''
    },
    {
      src: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=900&q=80',
      caption: 'Footwork em alta velocidade — 126 BPM',
      credit: 'Foto: Clara Mendes // 2024',
      span: 'sm:col-span-2 lg:col-span-2'
    }
  ];

  const galleryGrid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCredit = document.getElementById('lightbox-credit');
  let currentPhotoIndex = 0;

  galleryGrid.innerHTML = galleryData.map((photo, idx) => `
    <button
      type="button"
      data-index="${idx}"
      class="gallery-item group relative overflow-hidden rounded-2xl border border-white/10 bg-black text-left ${photo.span}"
      aria-label="Abrir foto: ${photo.caption}"
    >
      <img
        src="${photo.src}"
        alt="${photo.caption}"
        data-fallback-src="https://placehold.co/800x600/121212/F4F4F5?text=CASA+SEM+PORTA"
        class="editorial-photo w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-magenta/20 opacity-75 group-hover:opacity-90 transition-opacity"></div>
      <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
        <span class="font-mono text-[11px] text-zinc-100 line-clamp-1">${photo.caption}</span>
        <span class="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded bg-magenta/80 text-white">0${idx + 1}</span>
      </div>
    </button>
  `).join('');

  bindImageFallbacks(galleryGrid);

  function showLightbox(index) {
    currentPhotoIndex = (index + galleryData.length) % galleryData.length;
    const photo = galleryData[currentPhotoIndex];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxCaption.textContent = photo.caption;
    lightboxCredit.textContent = photo.credit;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => showLightbox(Number(item.dataset.index)));
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => showLightbox(currentPhotoIndex - 1));
  document.getElementById('lightbox-next').addEventListener('click', () => showLightbox(currentPhotoIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Suporte a teclado (ESC e Setas)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
      closeCreationModal();
      closeLightbox();
    }
    if (!lightbox.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') showLightbox(currentPhotoIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(currentPhotoIndex + 1);
    }
  });

  /* ---------------------------------------------------------
     6. FORMULÁRIO DE CONTATO (VALIDAÇÃO & FEEDBACK VISUAL)
     --------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = contactForm.nome.value.trim();
    const email = contactForm.email.value.trim();
    const assunto = contactForm.assunto.value;
    const mensagem = contactForm.mensagem.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nome || !emailRegex.test(email) || !assunto || !mensagem) {
      formFeedback.className = 'rounded-xl p-4 font-mono text-xs bg-red-500/15 border border-red-500/40 text-red-200';
      formFeedback.textContent = '[ ERRO ] Por favor, preencha todos os campos obrigatórios com um e-mail válido.';
      formFeedback.classList.remove('hidden');
      return;
    }

    formFeedback.className = 'rounded-xl p-4 font-mono text-xs bg-emerald-500/15 border border-emerald-500/40 text-emerald-200';
    formFeedback.textContent = `[ ENVIADO ] Obrigado, ${nome}! Sua mensagem sobre "${assunto}" foi recebida. A Casa responde em breve.`;
    formFeedback.classList.remove('hidden');
    contactForm.reset();
  });

  /* ---------------------------------------------------------
     7. INTERSECTION OBSERVER (REVEAL + NAV ATIVA NO SCROLL)
     --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Indicador ativo na navbar desktop
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('text-magenta', isMatch);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach((sec) => navObserver.observe(sec));
});
