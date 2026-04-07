
    // ── Cursor ──────────────────────────────────────────────
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function animateCursor() {
      cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
    document.querySelectorAll('a, button, .project-card').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2)'; ring.style.width = '56px'; ring.style.height = '56px'; });
      el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; ring.style.width = '36px'; ring.style.height = '36px'; });
    });

    // ── Navbar scroll ───────────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 300);
    });

    // ── Hamburger ──────────────────────────────────────────
    const ham = document.getElementById('hamburger');
    const mob = document.getElementById('mobileMenu');
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mob.classList.toggle('open');
    });
    document.querySelectorAll('.mobile-link').forEach(a => a.addEventListener('click', () => {
      ham.classList.remove('open'); mob.classList.remove('open');
    }));

    // ── Scroll reveal ──────────────────────────────────────
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), e.target.dataset.delay || 0);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 80 + 'ms';
      io.observe(el);
    });

    // ── Case Study Data ─────────────────────────────────────
    const projects = {
      1: {
        cat: 'Brand Identity',
        title: 'Logistic Brand',
        bg: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
         image: 'images/cogent.jpg',
        problem: 'Cogent Logistic ltd. was entering a saturated premium market with no visual identity. They needed a brand that communicated luxury, science, and natural ingredients simultaneously.',
        approach: 'I developed a restrained luxury system built on deep navy, soft gold, and clean white space. The logo is a typographic mark with a custom ligature — ownable but timeless. The packaging design uses blind embossing to add tactile premium feel.',
        system: 'Deep navy (#0f3460) paired with soft champagne gold. Typography set in a custom-weighted serif for headlines with a geometric sans for body. Grid-based layouts with strict white space rules.',
        result: 'Luminary launched to sold-out pre-orders. The brand was featured in Vogue Africa and shortlisted for the Brand New Awards. Wholesale inquiries tripled within 60 days.',
        tags: ['Brand Strategy', 'Logo Design', 'Packaging', 'Typography', 'Brand Guidelines']
      },
      2: {
        cat: 'Logo Design',
        title: 'Fashion Store',
        image: 'images/olori.jpg',
        bg: 'linear-gradient(135deg, #2d1b00, #4a2c00)',
        problem: 'A new artisan coffee brand needed a logo that felt handcrafted, warm, and distinct from the sea of generic coffee shop marks.',
        approach: 'I focused on hand-lettered typography with a custom oak leaf illustration embedded into the wordmark. The color palette draws from roasted coffee and warm wood tones.',
        system: 'Warm amber (#c47a35), deep espresso (#1a0a00), and cream. The wordmark uses a custom serif with irregular baseline for an artisan feel. Secondary mark is a standalone emblem for merchandise.',
        result: 'The logo became a recognizable marker in the Lagos coffee scene. The brand grew its Instagram following by 400% in its first year, driven largely by the visual identity.',
        tags: ['Logo Design', 'Illustration', 'Brand Identity', 'Merchandise Design']
      },
      3: {
        cat: 'Social Media Design',
        title: 'JM Crochets',
        image: 'images/cloth.jpg',
        bg: 'linear-gradient(135deg, #0d2818, #1a4a2e)',
        problem: 'Verde Health had a great product but an inconsistent, unprofessional social media presence that made it hard to build audience trust.',
        approach: 'I created a 12-month content design system with 8 template categories — educational posts, product features, testimonials, thought leadership, promotions, event announcements, reels covers, and stories. Each template is Canva-native for easy in-house use.',
        system: 'Forest green (#1a4a2e) with white and warm beige. Clean, medical-grade grid layouts with humanizing photography treatment. Bold numbers and stats as anchor visual elements.',
        result: 'Instagram engagement rate went from 1.2% to 4.8% in 3 months. Follower count doubled. The design system allowed the internal team to produce consistent content without external support.',
        tags: ['Social Media', 'Canva Templates', 'Design System', 'Content Design']
      },
      4: {
        cat: 'Marketing Design',
        title: 'Apex Ventures',
        image: 'images/bag.jpg',
        bg: 'linear-gradient(135deg, #1a0a2e, #2d1a4a)',
        problem: 'Apex needed a pitch deck for a Series A round. Their previous deck looked unprofessional and didn\'t communicate the scale of their vision.',
        approach: 'I designed a 32-slide deck with cinematic data visualization, custom iconography, and a bold dark palette. The goal was to make investors feel the brand before they read a word.',
        system: 'Deep violet (#2d1a4a) with electric cyan accents. Data charts redesigned as infographics. Large, confident typography for key stats. Full-bleed cover slides.',
        result: 'The deck helped Apex close a ₦200M Series A round. Multiple investors called out the professionalism of the deck during due diligence. The design set a new standard for the founding team\'s external communications.',
        tags: ['Pitch Deck', 'Data Visualization', 'Presentation Design', 'Infographics']
      },
      5: {
        cat: 'Brand Identity',
        title: 'Solstice Fashion',
        bg: 'linear-gradient(135deg, #2a1a00, #4a3000)',
        problem: 'Solstice was a growing Nigerian fashion label that wanted to expand internationally but had a brand that felt too local and inconsistent.',
        approach: 'A complete brand overhaul — new logo, tone of voice, lookbook design system, and e-commerce visual guidelines. The new identity is bold and culturally proud while being globally fluent.',
        system: 'Rich burnt sienna (#c0622a), bone white, and charcoal. The new logotype uses a geometric serif with deliberate negative space. Pattern system draws from Adire textile art.',
        result: 'Solstice launched their new brand at Lagos Fashion Week to critical acclaim. They secured stockist deals in 3 European cities. The brand has since been featured in i-D Magazine.',
        tags: ['Brand Identity', 'Logo Design', 'Lookbook Design', 'Pattern Design', 'Guidelines']
      },
      6: {
        cat: 'Print & Packaging',
        title: 'Kora Organic',
        image: 'images/bag.jpg',
        bg: 'linear-gradient(90deg, #0f1f0a, #1a3a10)',
        problem: 'Kora Organic needed packaging for a line of 8 products that would stand out on supermarket shelves and communicate their organic, eco-conscious values.',
        approach: 'I used a natural illustration approach — hand-drawn botanicals paired with a clean sans-serif system. Each product has a unique color but shares the structural design language. Eco-kraft paper finish for tactile premium feel.',
        system: 'Nature-inspired palette per product (sage, terracotta, sky, plum) with white and kraft base. Botanical illustrations are custom line art. Label hierarchy: product name, key ingredient, benefit.',
        result: 'Kora secured shelf placement in Shoprite and 12 independent organic stores in its launch month. Customer research showed 78% of buyers cited packaging as their reason for first purchase.',
        tags: ['Packaging Design', 'Illustration', 'Print Design', 'Brand Identity', 'Retail']
      }
    };

    function openModal(id) {
      const p = projects[id];
      document.getElementById('modalCat').textContent = p.cat;
      document.getElementById('modalTitle').textContent = p.title;
      const vis = document.getElementById('modalVisual');
      vis.style.background = p.bg;
      vis.style.backgroundImage = `url(${p.image})`;
      document.getElementById('modalGrid').innerHTML = `
        <div>
          <div class="modal-block-label">The Problem</div>
          <div class="modal-block-text">${p.problem}</div>
        </div>
        <div>
          <div class="modal-block-label">The Approach</div>
          <div class="modal-block-text">${p.approach}</div>
        </div>
        <div>
          <div class="modal-block-label">Design System</div>
          <div class="modal-block-text">${p.system}</div>
        </div>
        <div>
          <div class="modal-block-label">The Result</div>
          <div class="modal-block-text">${p.result}</div>
        </div>
      `;
      document.getElementById('modalTags').innerHTML = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
      document.getElementById('modalOverlay').classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(e, force) {
      if (force || (e && e.target === document.getElementById('modalOverlay'))) {
        document.getElementById('modalOverlay').classList.remove('open');
        document.body.style.overflow = '';
      }
    }

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(null, true); });

    // ── Contact form ────────────────────────────────────────
    document.getElementById('contactForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = this.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        document.getElementById('formSuccess').classList.add('show');
        btn.textContent = 'Sent ✓';
        // In production, replace this with a real form submission (e.g., Formspree, EmailJS)
      }, 1200);
    });
