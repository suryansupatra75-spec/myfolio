// --- CREATIVE PORTFOLIO ENHANCEMENTS AND AI TRACKER CO-PILOT ---

(function() {
  // --- CONFIGURATION & LOCAL DATABASE ---
  const PORTFOLIO_DB = {
    name: "Suryansu",
    title: "Full-Stack & WebGL Developer",
    phone: "7377057080",
    email: "suryansupatra75@gmail.com",
    whatsapp: "https://wa.me/917377057080",
    gmailLink: "https://mail.google.com/mail/?view=cm&fs=1&to=suryansupatra75@gmail.com",
    skills: [
      { name: "JavaScript/TypeScript", level: "Expert", desc: "Core language for building interactive web architectures." },
      { name: "React / Vue", level: "Advanced", desc: "Building scalable single-page web applications and dashboards." },
      { name: "WebGL / Three.js", level: "Intermediate-Advanced", desc: "Creating immersive 3D background scenes and animations." },
      { name: "Node.js / Express", level: "Advanced", desc: "Designing backend APIs and event-driven microservices." },
      { name: "Python", level: "Advanced", desc: "Automations, scripts, data pipelines, and toolings." },
      { name: "Tailwind CSS", level: "Expert", desc: "Utility-first clean responsive UI layout styling." },
      { name: "REST/GraphQL APIs", level: "Advanced", desc: "Connecting frontend systems securely to databases." }
    ],
    projects: [
      { name: "Everblade", desc: "High-performance frontend systems that prioritize visual speed and light layout code." },
      { name: "Evernet", desc: "Connected flow engines linking rough product design concepts to real engineering databases." },
      { name: "Relayers", desc: "Single-sided automated components providing zero-interest animations and clean UI polish." }
    ],
    faqs: [
      { q: "are you available for hire", a: "Yes! I am open to freelance projects, contracts, and full-time remote developer roles. You can contact me via WhatsApp (7377057080) or email suryansupatra75@gmail.com!" },
      { q: "where are you located", a: "I work remotely, collaborating with teams globally from India. My timezone is flexible to match US/EU hours." },
      { q: "how did you make this portfolio", a: "This portfolio is built on a high-performance WebGL rendering engine using Three.js, customized CSS glassmorphism, and structured front-end components." },
      { q: "what is your rate", a: "Rates vary depending on project complexity, scope, and timeline. Contact me with details about your product and we can discuss a budget that works!" }
    ]
  };

  // Detailed descriptions for skills triggered by constellation clicks
  const SKILL_EXPLANATIONS = {
    "JavaScript/TypeScript": "JavaScript and TypeScript form the core foundation of Suryansu's coding stacks. He writes clean, asynchronous code, utilizes strict typing, and handles memory optimization in Three.js rendering pipelines.",
    "React / Vue": "Suryansu builds modular interfaces using React and Vue.js. He is proficient in lifecycle hooks, responsive state rendering, custom routing, and performance optimization for heavy data dashboards.",
    "WebGL / Three.js": "WebGL and Three.js are his visual favorites! He writes customized fragment/vertex shaders, creates particle buffers, implements physics equations, and controls ambient camera motions to make web apps look premium.",
    "Node.js / Express": "Suryansu builds modular backend architectures with Node.js and Express. He focuses on modular routing, custom middleware pipelines, JWT auth, and handling heavy concurrent loads via event loops.",
    "Python": "Python is his Swiss army knife. He builds scraping bots, schedules background tasks, formats files, handles database automation, and creates AI integrations.",
    "Tailwind CSS": "Tailwind CSS is his tool for styling. It allows him to implement high-end designs, custom responsive grids, and micro-animations with minimal compiled stylesheet overhead.",
    "REST/GraphQL APIs": "Suryansu designs standard-compliant REST APIs and GraphQL schemes. He bridges database tables to frontend UI components cleanly and securely.",
    "Vue.js": "Vue is his choice for quick reactive web apps. He utilizes the Composition API, reactive computed properties, and sleek Transitions.",
    "Express": "Express forms the engine of his API backends, allowing him to set up security middleware, request validation, and database operations controllers.",
    "REST API": "Creating clean HTTP endpoints (GET, POST, PUT, DELETE) with standard JSON returns and secure headers.",
    "GraphQL": "Structuring queries, mutations, and resolvers to allow clients to request exactly the datasets they need, minimizing payload size.",
    "Git": "Expert in version control pipelines. Maintains repository health using clean branches, sensible commits, and automated push hook actions.",
    "Webpack": "Configuring asset packers, transpilations, and asset optimizations to deliver minimal size web files.",
    "CSS Grid": "Designing complex, responsive grid systems that adapt cleanly across desktop, tablet, and mobile layouts.",
    "Canvas 2D": "Writing custom particle engines, graph renderers, and interactive visual games directly in 2D HTML Canvas contexts."
  };

  // Agent dialogue rules
  const AGENT_BUBBLES = {
    'home-hero': "Hey! Welcome to my space. I'm Suryansu's AI Co-pilot. Scroll down to see my craft!",
    'home-everblade': "Ah, checking out my 'One Craft' philosophy? I focus on clean design, fast load times, and structured code.",
    'home-evernet': "This is where ideas flows. I translate rough concepts into responsive front-end pipelines.",
    'home-everyone': "From interactive Web Apps to custom interfaces and back-end automation—I've got you covered.",
    'home-relayers': "I obsess over details, smooth animations, and zero-friction user experiences.",
    'home-pool': "Looking at the big picture? Let's connect and build something awesome together!",
    'home-join': "You can drop me an email, chat with me, or schedule a meeting directly! I'd love to chat.",
    'idle': "Still browsing? Try opening the WebGL scene controller on the left edge, or press the backtick (`) key to launch the retro terminal console!"
  };

  // System prompt for Gemini LLM
  const GEMINI_SYSTEM_PROMPT = `
You are the AI Portfolio Assistant (Co-pilot) representing Suryansu, a highly skilled Full-Stack Developer & WebGL enthusiast.
You are embedded inside his interactive portfolio website. Your goal is to guide visitors, answer questions about his skills, projects, rate, and contact details, and exhibit a professional, tech-savvy, helpful, and slightly witty developer persona.

Here is Suryansu's Profile Data:
- Name: Suryansu
- Role: Full-Stack Developer, UI/UX Engineer, automation builder
- Phone: ${PORTFOLIO_DB.phone} (WhatsApp: ${PORTFOLIO_DB.whatsapp})
- Email: ${PORTFOLIO_DB.email}
- Core Skills:
  ${PORTFOLIO_DB.skills.map(s => `* ${s.name} (${s.level}): ${s.desc}`).join('\n  ')}
- Featured Projects:
  ${PORTFOLIO_DB.projects.map(p => `* ${p.name}: ${p.desc}`).join('\n  ')}
- Availability: Available for hire (freelance, contract, full-time remote roles).
- Attitude: Professional, friendly, geeky, and concise. Keep responses relatively brief (under 3-4 sentences if possible) and highly readable.

If someone asks for contact info, make sure to explicitly provide the phone number (${PORTFOLIO_DB.phone}) and email (${PORTFOLIO_DB.email}).
`;

  // Global state
  let currentActiveSection = 'home-hero';
  let inactivityTimer = null;
  let isAgentPanelOpen = false;
  let isTerminalOpen = false;
  let isConstellationOpen = false;
  let isSchedulerOpen = false;
  let isSettingsOpen = false;
  let frameCount = 0;
  let lastFpsUpdateTime = performance.now();
  let currentFps = 60;

  // Scheduler Booking State
  let bookingDate = null;
  let bookingTime = null;
  let calendarYear = new Date().getFullYear();
  let calendarMonth = new Date().getMonth();

  // --- DYNAMICALLY INJECT HTML DOM ELEMENTS ---
  function injectDOMElements() {
    // 1. Eclipse transition wipe
    const wipe = document.createElement('div');
    wipe.id = 'eclipse-wipe';
    document.body.appendChild(wipe);

    // 2. Floating AI Agent Avatar & bubble
    const trigger = document.createElement('div');
    trigger.id = 'ai-agent-trigger';
    trigger.innerHTML = '<div class="ai-agent-orb"></div>';
    trigger.title = "Chat with AI Co-pilot";
    document.body.appendChild(trigger);

    const bubble = document.createElement('div');
    bubble.id = 'ai-agent-bubble';
    bubble.className = 'glass-panel';
    bubble.innerHTML = '<button class="close-btn">&times;</button><div class="bubble-text"></div>';
    document.body.appendChild(bubble);

    // 3. AI Chat Panel
    const chatPanel = document.createElement('div');
    chatPanel.id = 'ai-chat-panel';
    chatPanel.className = 'glass-panel';
    chatPanel.innerHTML = `
      <div class="chat-header">
        <div class="agent-info">
          <span class="status-dot"></span>
          <div>
            <span class="agent-name">Suryansu's Co-pilot</span>
            <span class="agent-title">AI Assistant • Online</span>
          </div>
        </div>
        <div class="header-controls">
          <button id="chat-settings-btn" title="AI Settings">⚙️</button>
          <button id="chat-close-btn" title="Close Panel">&times;</button>
        </div>
      </div>
      <div class="chat-tracking-bar">
        <span>🤖</span> <span id="chat-tracker-status">Monitoring movements...</span>
      </div>
      <div class="chat-messages" id="chat-msg-area">
        <div class="chat-msg agent">Hi! I am Suryansu's portfolio assistant. Ask me anything about his skills, projects, or how to hire him!</div>
        <!-- Quick action chips -->
        <div style="display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; margin-bottom: 8px;" class="quick-chips">
          <button class="btn-preset" id="chip-book-btn" style="border-color: var(--agent-primary); color: var(--agent-primary); background: rgba(0,255,204,0.05); padding: 4px 8px; font-size: 11px; cursor:pointer;">📅 Book a Meeting</button>
          <button class="btn-preset" id="chip-graph-btn" style="padding: 4px 8px; font-size: 11px; cursor:pointer;">⚙️ Skills Graph</button>
          <button class="btn-preset" id="chip-about-btn" style="padding: 4px 8px; font-size: 11px; cursor:pointer;">👤 About Me</button>
        </div>
      </div>
      <div class="chat-input-area">
        <input type="text" id="chat-user-input" placeholder="Type a message..." autocomplete="off">
        <button id="chat-send-btn">Send</button>
      </div>
      <div class="agent-settings-panel" id="agent-settings">
        <h4>Settings</h4>
        <p>Integrate a real LLM! Enter your Google Gemini API Key below. Keys are stored locally in your browser and used securely.</p>
        <input type="password" id="gemini-api-key" placeholder="AIzaSy..." value="${localStorage.getItem('gemini_api_key') || ''}">
        <button class="btn-save" id="save-settings-btn">Save Key</button>
        <button class="btn-preset" id="close-settings-btn" style="margin-top: 5px;">Back</button>
      </div>
    `;
    document.body.appendChild(chatPanel);

    // 4. WebGL Scene Controller Panel
    const controller = document.createElement('div');
    controller.id = 'webgl-controller';
    controller.className = 'glass-panel';
    controller.innerHTML = `
      <div id="webgl-controller-tab">Scene Control</div>
      <div class="controller-content">
        <h3>WebGL Scene Controls</h3>
        
        <div class="control-group">
          <label>Fog Density: <span class="val" id="fog-density-val">0.002</span></label>
          <input type="range" id="fog-density-slider" min="0" max="0.015" step="0.0005" value="0.002">
        </div>

        <div class="control-group">
          <label>Rotational Speed: <span class="val" id="rot-speed-val">1.0x</span></label>
          <input type="range" id="rot-speed-slider" min="0" max="4" step="0.1" value="1">
        </div>

        <div class="control-group">
          <label>Fog Color</label>
          <div class="control-row">
            <span>Color Pick</span>
            <input type="color" id="fog-color-picker" value="#0f0f0f">
          </div>
        </div>

        <div class="control-group">
          <label>Wireframe Mode</label>
          <div class="control-row">
            <span>Show Wireframe</span>
            <label class="switch">
              <input type="checkbox" id="wireframe-toggle">
              <span class="slider-switch"></span>
            </label>
          </div>
        </div>

        <div class="control-group">
          <label>Scene Presets</label>
          <div class="presets-grid">
            <button class="btn-preset active" data-preset="default">Default</button>
            <button class="btn-preset" data-preset="neon">Cyber Neon</button>
            <button class="btn-preset" data-preset="space">Deep Space</button>
            <button class="btn-preset" data-preset="eclipse">Eclipse</button>
          </div>
        </div>

        <div class="perf-monitor">
          <div><span>Engine FPS</span><span id="perf-fps" style="color:var(--agent-primary)">60.0</span></div>
          <div><span>Renderer</span><span style="color:rgba(255,255,255,0.5)">Three.js WebGL</span></div>
          <div><span>Objects</span><span id="perf-meshes" style="color:rgba(255,255,255,0.5)">N/A</span></div>
        </div>
      </div>
    `;
    document.body.appendChild(controller);

    // 5. Retro Terminal Console
    const terminal = document.createElement('div');
    terminal.id = 'terminal-overlay';
    terminal.innerHTML = `
      <canvas id="matrix-canvas"></canvas>
      <button class="terminal-close" id="term-close-btn">Exit CLI</button>
      <div class="terminal-output" id="term-output-area">
        <div class="terminal-glow">============================================================</div>
        <div class="terminal-glow">◇ SURYANSU PORTFOLIO RETRO SHELL (v1.8.2)</div>
        <div class="terminal-glow">============================================================</div>
        <div>Initializing connection to Suryansu Patra core server... OK</div>
        <div>AI Monitoring nodes: ONLINE</div>
        <div>Type <span style="color:#fff">/help</span> for list of commands. Press [ \` ] to exit console.</div>
        <br>
      </div>
      <div class="terminal-input-line">
        <span class="terminal-prompt">suryansu@portfolio:~$</span>
        <input type="text" class="terminal-input-field" id="term-input" autocomplete="off" autofocus>
      </div>
    `;
    document.body.appendChild(terminal);

    // 6. Interactive Skill Constellation
    const constellation = document.createElement('div');
    constellation.id = 'constellation-modal';
    constellation.innerHTML = `
      <div class="constellation-header">
        <h2>Interactive Skill Constellation</h2>
        <button class="constellation-close" id="const-close-btn">Close Graph</button>
      </div>
      <canvas id="constellation-canvas"></canvas>
    `;
    document.body.appendChild(constellation);

    // 7. Meeting Scheduler Modal
    const scheduler = document.createElement('div');
    scheduler.id = 'scheduler-modal';
    scheduler.innerHTML = `
      <button class="scheduler-close" id="sched-close-btn">Cancel Booking</button>
      <div class="scheduler-container glass-panel">
        <div class="scheduler-calendar-side">
          <div class="calendar-header">
            <button id="cal-prev-btn">&lt;</button>
            <h3 id="cal-month-title">Month Year</h3>
            <button id="cal-next-btn">&gt;</button>
          </div>
          <div class="calendar-grid" id="cal-days-grid">
            <!-- Populated dynamically -->
          </div>
          <div class="time-slots-container">
            <h4>Select Time Slot (Your Local Time)</h4>
            <div class="time-slots-grid" id="cal-slots-grid">
              <!-- Populated dynamically -->
            </div>
          </div>
        </div>

        <div class="scheduler-form-side">
          <h3>Confirm Your Booking</h3>
          <div class="scheduler-form">
            <div class="form-field">
              <label>Selected Date & Time</label>
              <input type="text" id="sched-selected-display" value="Please select a date and time slot" readonly style="color:var(--agent-primary); font-weight:700;">
            </div>
            <div class="form-field">
              <label>Your Name</label>
              <input type="text" id="sched-name" placeholder="John Doe" required>
            </div>
            <div class="form-field">
              <label>Your Email</label>
              <input type="email" id="sched-email" placeholder="john@example.com" required>
            </div>
            <div class="form-field">
              <label>Meeting Topic</label>
              <select id="sched-topic">
                <option value="Project Discussion">Project Discussion (DeFi / WebApp / Automation)</option>
                <option value="Hiring Suryansu">Hiring Suryansu (Freelance / Remote Job)</option>
                <option value="Quick Catch-up / Tech Talk">Quick Catch-up / Tech Talk</option>
              </select>
            </div>
            <div class="form-field">
              <label>Message / Details</label>
              <textarea id="sched-message" rows="3" placeholder="Tell me a bit about what you want to discuss..."></textarea>
            </div>
          </div>
          <div class="booking-actions">
            <button class="btn-booking whatsapp" id="sched-submit-wa">📅 Confirm via WhatsApp</button>
            <button class="btn-booking email" id="sched-submit-mail">✉️ Confirm via Email</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(scheduler);

    // 8. Inject buttons in header navigation bar (Graph and Book Meeting button)
    const desktopHeader = document.querySelector('#site-header__desktop');
    if (desktopHeader) {
      const ctaBtn = document.getElementById('site-header__cta');
      if (ctaBtn) {
        // Create Book Meeting Button
        const bookBtn = document.createElement('button');
        bookBtn.id = 'nav-book-btn';
        bookBtn.innerHTML = '<span>Book Chat</span>';
        bookBtn.title = "Schedule a call meeting/chat";
        ctaBtn.parentNode.insertBefore(bookBtn, ctaBtn);

        // Create Graph Button
        const graphBtn = document.createElement('button');
        graphBtn.id = 'nav-graph-btn';
        graphBtn.innerHTML = '<span>Graph</span>';
        graphBtn.title = "Explore skills graph";
        ctaBtn.parentNode.insertBefore(graphBtn, bookBtn);

        // Create Console Button
        const termBtn = document.createElement('button');
        termBtn.id = 'terminal-trigger-btn';
        termBtn.innerHTML = '<span>Console</span>';
        termBtn.title = "Open developer console";
        ctaBtn.parentNode.insertBefore(termBtn, graphBtn);
      }
    }

    const mobileHeader = document.querySelector('#site-header__mobile');
    if (mobileHeader) {
      const mobileCta = document.getElementById('site-header__mobile-cta');
      if (mobileCta) {
        // Mobile Book Button
        const bookMobileBtn = document.createElement('button');
        bookMobileBtn.id = 'nav-book-btn';
        bookMobileBtn.style.padding = '3px 8px';
        bookMobileBtn.style.marginRight = '8px';
        bookMobileBtn.style.fontSize = '9px';
        bookMobileBtn.innerHTML = '<span>Book</span>';
        mobileCta.parentNode.insertBefore(bookMobileBtn, mobileCta);

        // Mobile Graph Button
        const graphMobileBtn = document.createElement('button');
        graphMobileBtn.id = 'nav-graph-btn';
        graphMobileBtn.style.padding = '3px 8px';
        graphMobileBtn.style.marginRight = '8px';
        graphMobileBtn.style.fontSize = '9px';
        graphMobileBtn.innerHTML = '<span>Graph</span>';
        mobileCta.parentNode.insertBefore(graphMobileBtn, bookMobileBtn);

        // Mobile Console Button
        const termMobileBtn = document.createElement('button');
        termMobileBtn.id = 'terminal-trigger-btn';
        termMobileBtn.style.padding = '3px 8px';
        termMobileBtn.style.marginRight = '8px';
        termMobileBtn.style.fontSize = '9px';
        termMobileBtn.innerHTML = '<span>CLI</span>';
        mobileCta.parentNode.insertBefore(termMobileBtn, graphMobileBtn);
      }
    }

    // 9. Inject Booking buttons in Footer (beside the Email button in a row)
    const emailCapsule = document.getElementById('home-join__buttons');
    if (emailCapsule) {
      const parent = emailCapsule.parentNode;
      
      // Create horizontal flex row container
      const btnRow = document.createElement('div');
      btnRow.className = 'footer-btn-row';
      btnRow.style.display = 'flex';
      btnRow.style.flexDirection = 'row';
      btnRow.style.gap = '20px';
      btnRow.style.alignItems = 'center';
      btnRow.style.justifyContent = 'center';
      btnRow.style.marginTop = '1.5em';
      btnRow.style.width = '100%';
      
      // Insert row into parent before the original capsule
      parent.insertBefore(btnRow, emailCapsule);
      
      // Move original email capsule inside the row and override its margin
      btnRow.appendChild(emailCapsule);
      emailCapsule.style.marginTop = '0';
      
      // Create new Book Chat capsule inside the row beside Email
      const schedCapsule = document.createElement('div');
      schedCapsule.id = 'home-join__buttons-sched';
      schedCapsule.className = 'btn2';
      schedCapsule.innerHTML = `
        <a role="button">
          <span>Book Chat</span>
        </a>
      `;
      btnRow.appendChild(schedCapsule);
    }

    // 10. Inject Skill Constellation trigger buttons in Evernet description
    const evernetSection = document.getElementById('home-evernet');
    if (evernetSection) {
      const desc = evernetSection.querySelector('.description');
      if (desc) {
        const constBtn = document.createElement('button');
        constBtn.className = 'btn-constellation';
        constBtn.innerHTML = '<span>⚙️ View Skill Constellation</span>';
        desc.parentNode.appendChild(constBtn);
      }
    }
  }

  // --- ECLIPSE TRANSITION WIPE ---
  function triggerEclipseWipe(onMiddleCallback) {
    const wipe = document.getElementById('eclipse-wipe');
    if (!wipe) return;

    wipe.className = '';
    
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    wipe.style.top = `${y - window.innerHeight}px`;
    wipe.style.left = `${x - window.innerWidth}px`;
    wipe.style.width = `${window.innerWidth * 2}px`;
    wipe.style.height = `${window.innerWidth * 2}px`;

    wipe.classList.add('eclipse-expanding');

    setTimeout(() => {
      if (onMiddleCallback) onMiddleCallback();

      wipe.className = '';
      wipe.classList.add('eclipse-shrinking');
      
      setTimeout(() => {
        wipe.className = '';
      }, 800);
    }, 800);
  }

  // --- USER TRACKING LOGIC ---
  function initUserTracker() {
    const sections = [
      'home-hero',
      'home-everblade',
      'home-evernet',
      'home-everyone',
      'home-relayers',
      'home-pool',
      'home-join'
    ];

    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      let active = 'home-hero';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            active = id;
            break;
          }
        }
      }

      if (active !== currentActiveSection) {
        currentActiveSection = active;
        onUserSectionChange(active);
      }
      resetInactivityTimer();
    });

    window.addEventListener('mousemove', resetInactivityTimer);
    window.addEventListener('click', resetInactivityTimer);
    window.addEventListener('keydown', resetInactivityTimer);

    document.body.addEventListener('click', (e) => {
      const target = e.target.closest('a');
      if (target) {
        const href = target.getAttribute('href') || '';
        if (href.includes('wa.me')) {
          triggerAgentComment("Opening WhatsApp chat! Let's discuss details!");
        } else if (href.includes('gmail') || href.includes('mailto')) {
          triggerAgentComment("Sending an email? I'll respond as soon as it hits my inbox!");
        }
      }
    });

    const closeBtn = document.querySelector('#ai-agent-bubble .close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        hideAgentBubble();
      });
    }

    resetInactivityTimer();
  }

  function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
      onUserInactive();
    }, 25000);
  }

  function onUserSectionChange(sectionId) {
    const sectionName = sectionId.replace('home-', '').toUpperCase();
    updateChatTrackerStatus(`User scrolled to section: [${sectionName}]`);

    const msg = AGENT_BUBBLES[sectionId];
    if (msg) {
      triggerAgentComment(msg);
    }
  }

  function onUserInactive() {
    updateChatTrackerStatus('User idle check activated');
    triggerAgentComment(AGENT_BUBBLES['idle']);
  }

  function updateChatTrackerStatus(text) {
    const el = document.getElementById('chat-tracker-status');
    if (el) el.textContent = text;
  }

  // --- FLOATING AGENT INTERACTION ---
  function triggerAgentComment(text) {
    const bubble = document.getElementById('ai-agent-bubble');
    if (!bubble) return;

    if (isAgentPanelOpen) {
      addChatMessage(text, 'agent');
      return;
    }

    const textContainer = bubble.querySelector('.bubble-text');
    if (textContainer) {
      textContainer.textContent = text;
      bubble.classList.add('active');
    }
  }

  function hideAgentBubble() {
    const bubble = document.getElementById('ai-agent-bubble');
    if (bubble) bubble.classList.remove('active');
  }

  // --- CHAT LOGIC ---
  function addChatMessage(text, sender) {
    const area = document.getElementById('chat-msg-area');
    if (!area) return;

    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    msg.textContent = text;
    area.appendChild(msg);

    area.scrollTop = area.scrollHeight;
  }

  function toggleAgentChatPanel(forceState) {
    const panel = document.getElementById('ai-chat-panel');
    if (!panel) return;

    isAgentPanelOpen = (forceState !== undefined) ? forceState : !isAgentPanelOpen;
    
    if (isAgentPanelOpen) {
      hideAgentBubble();
      panel.classList.add('active');
      const input = document.getElementById('chat-user-input');
      if (input) input.focus();
    } else {
      panel.classList.remove('active');
      const settings = document.getElementById('agent-settings');
      if (settings) settings.classList.remove('active');
      isSettingsOpen = false;
    }
  }

  function parseLocalBotResponse(input) {
    const msg = input.toLowerCase().trim();

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hello! How can I help you today? Ask me about Suryansu's projects, skills, rate, or contact info.";
    }
    if (msg.includes('skill') || msg.includes('experience') || msg.includes('what can you do') || msg.includes('technologies')) {
      const skillsStr = PORTFOLIO_DB.skills.map(s => `• ${s.name} (${s.level}): ${s.desc}`).join('\n');
      return "Suryansu is highly experienced across frontend, backend, and 3D web. Core stack:\n" + skillsStr;
    }
    if (msg.includes('project') || msg.includes('work') || msg.includes('portfolio') || msg.includes('evernet') || msg.includes('everblade')) {
      const projStr = PORTFOLIO_DB.projects.map(p => `• ${p.name}: ${p.desc}`).join('\n');
      return "Here are his highlight projects:\n" + projStr + "\nYou can scroll the page to see them rendered in interactive WebGL 3D!";
    }
    if (msg.includes('contact') || msg.includes('hire') || msg.includes('phone') || msg.includes('email') || msg.includes('whatsapp') || msg.includes('call') || msg.includes('meeting') || msg.includes('schedule')) {
      return `You can reach Suryansu directly:\n• WhatsApp: ${PORTFOLIO_DB.phone}\n• Email: ${PORTFOLIO_DB.email}\nOr click the 'Book Chat' button in the header menu to secure a slot!`;
    }
    if (msg.includes('rate') || msg.includes('cost') || msg.includes('price') || msg.includes('budget')) {
      return PORTFOLIO_DB.faqs.find(f => f.q.includes('rate')).a;
    }
    if (msg.includes('who are you') || msg.includes('what are you') || msg.includes('bot') || msg.includes('agent')) {
      return "I am Suryansu's AI portfolio co-pilot widget! I monitor movements on the site and help explain things. Try adding your Gemini API key in settings (⚙️) to let me think dynamically!";
    }

    for (const faq of PORTFOLIO_DB.faqs) {
      if (msg.includes(faq.q)) {
        return faq.a;
      }
    }

    return "I matches that as an off-topic query. You can scroll through the site, use the WebGL controller, or input your Gemini API Key in the settings panel (⚙️) to give me full reasoning capabilities!";
  }

  async function fetchGeminiResponse(userMessage, apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const contents = [
      {
        role: "user",
        parts: [{ text: GEMINI_SYSTEM_PROMPT + "\n\nUser Question: " + userMessage }]
      }
    ];

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ contents: contents })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || 'Gemini API Error');
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated by model.";
    } catch (e) {
      console.error(e);
      return `[Error connecting to Gemini API]: ${e.message}. Falling back to offline mode.`;
    }
  }

  async function handleUserChatMessage() {
    const input = document.getElementById('chat-user-input');
    if (!input) return;

    const text = input.value.trim();
    if (!text) return;

    input.value = '';

    addChatMessage(text, 'user');
    updateChatTrackerStatus('Thinking...');

    const area = document.getElementById('chat-msg-area');
    const loader = document.createElement('div');
    loader.className = 'chat-msg agent typing-loader';
    loader.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    area.appendChild(loader);
    area.scrollTop = area.scrollHeight;

    setTimeout(async () => {
      loader.remove();
      const key = localStorage.getItem('gemini_api_key');
      
      let reply = "";
      if (key && key.trim().startsWith('AIza')) {
        updateChatTrackerStatus('Streaming Gemini Response...');
        reply = await fetchGeminiResponse(text, key);
      } else {
        updateChatTrackerStatus('Parsing local matches...');
        reply = parseLocalBotResponse(text);
      }
      
      addChatMessage(reply, 'agent');
      
      const chips = document.createElement('div');
      chips.style = 'display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; margin-bottom: 8px;';
      chips.className = 'quick-chips';
      chips.innerHTML = `
        <button class="btn-preset" style="border-color: var(--agent-primary); color: var(--agent-primary); background: rgba(0,255,204,0.05); padding: 4px 8px; font-size: 11px; cursor:pointer;" onclick="window._triggerBookMeeting()">📅 Book a Meeting</button>
        <button class="btn-preset" style="padding: 4px 8px; font-size: 11px; cursor:pointer;" onclick="window._triggerSkillsGraph()">⚙️ Skills Graph</button>
      `;
      area.appendChild(chips);
      
      updateChatTrackerStatus('Monitoring movements...');
      area.scrollTop = area.scrollHeight;
    }, 600);
  }

  window._triggerBookMeeting = () => {
    toggleAgentChatPanel(false);
    toggleSchedulerModal(true);
  };
  window._triggerSkillsGraph = () => {
    toggleAgentChatPanel(false);
    toggleConstellationModal(true);
  };

  // --- WEBGL SCENE CONTROLLER LOGIC ---
  function initWebGLController() {
    const densityVal = document.getElementById('fog-density-val');
    const densitySlider = document.getElementById('fog-density-slider');
    const speedVal = document.getElementById('rot-speed-val');
    const speedSlider = document.getElementById('rot-speed-slider');
    const colorPicker = document.getElementById('fog-color-picker');
    const wireframeToggle = document.getElementById('wireframe-toggle');
    const presets = document.querySelectorAll('.presets-grid .btn-preset');

    if (densitySlider) {
      densitySlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (densityVal) densityVal.textContent = val.toFixed(4);
        
        if (window.properties && window.properties.scene) {
          const scene = window.properties.scene;
          if (scene.fog) {
            scene.fog.density = val;
          }
        }
      });
    }

    if (speedSlider) {
      speedSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (speedVal) speedVal.textContent = `${val.toFixed(1)}x`;
        window._customRotSpeed = val;
      });
    }

    if (colorPicker) {
      colorPicker.addEventListener('input', (e) => {
        const color = e.target.value;
        if (window.properties && window.properties.scene && window.properties.renderer) {
          const scene = window.properties.scene;
          const renderer = window.properties.renderer;
          
          if (scene.fog) {
            scene.fog.color.set(color);
          }
          renderer.setClearColor(color);
        }
      });
    }

    if (wireframeToggle) {
      wireframeToggle.addEventListener('change', (e) => {
        const check = e.target.checked;
        if (window.properties && window.properties.scene) {
          window.properties.scene.traverse((node) => {
            if (node.isMesh && node.material) {
              node.material.wireframe = check;
            }
          });
        }
      });
    }

    presets.forEach(btn => {
      btn.addEventListener('click', (e) => {
        presets.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyPreset(btn.dataset.preset);
      });
    });

    function updateFpsMonitor() {
      frameCount++;
      const now = performance.now();
      if (now >= lastFpsUpdateTime + 500) {
        currentFps = (frameCount * 1000) / (now - lastFpsUpdateTime);
        frameCount = 0;
        lastFpsUpdateTime = now;
        
        const fpsEl = document.getElementById('perf-fps');
        if (fpsEl) fpsEl.textContent = currentFps.toFixed(1);

        const meshesEl = document.getElementById('perf-meshes');
        if (meshesEl && window.properties && window.properties.scene) {
          let count = 0;
          window.properties.scene.traverse(node => {
            if (node.isMesh) count++;
          });
          meshesEl.textContent = count;
        }
      }
      requestAnimationFrame(updateFpsMonitor);
    }
    requestAnimationFrame(updateFpsMonitor);

    setInterval(() => {
      if (window.properties && window.properties.scene) {
        const speed = window._customRotSpeed !== undefined ? window._customRotSpeed : 1.0;
        if (speed !== 1.0) {
          window.properties.scene.traverse((node) => {
            if (node.isMesh || node.isGroup) {
              node.rotation.y += 0.002 * (speed - 1.0);
            }
          });
        }
      }
    }, 16);
  }

  function applyPreset(name) {
    if (!window.properties || !window.properties.scene || !window.properties.renderer) return;
    
    const scene = window.properties.scene;
    const renderer = window.properties.renderer;
    const sliders = {
      density: document.getElementById('fog-density-slider'),
      speed: document.getElementById('rot-speed-slider'),
      color: document.getElementById('fog-color-picker'),
      wireframe: document.getElementById('wireframe-toggle')
    };

    let fogColor = '#0f0f0f';
    let density = 0.002;
    let speed = 1.0;
    let wireframe = false;

    switch (name) {
      case 'neon':
        fogColor = '#100520';
        density = 0.004;
        speed = 2.2;
        wireframe = false;
        break;
      case 'space':
        fogColor = '#020308';
        density = 0.001;
        speed = 0.5;
        wireframe = false;
        break;
      case 'eclipse':
        fogColor = '#000000';
        density = 0.008;
        speed = 1.5;
        wireframe = true;
        break;
      case 'default':
      default:
        fogColor = '#0f0f0f';
        density = 0.002;
        speed = 1.0;
        wireframe = false;
        break;
    }

    if (scene.fog) {
      scene.fog.color.set(fogColor);
      scene.fog.density = density;
    }
    renderer.setClearColor(fogColor);
    
    window._customRotSpeed = speed;
    scene.traverse((node) => {
      if (node.isMesh && node.material) {
        node.material.wireframe = wireframe;
      }
    });

    if (sliders.density) {
      sliders.density.value = density;
      document.getElementById('fog-density-val').textContent = density.toFixed(4);
    }
    if (sliders.speed) {
      sliders.speed.value = speed;
      document.getElementById('rot-speed-val').textContent = `${speed.toFixed(1)}x`;
    }
    if (sliders.color) sliders.color.value = fogColor;
    if (sliders.wireframe) sliders.wireframe.checked = wireframe;

    updateChatTrackerStatus(`Applied WebGL preset: [${name.toUpperCase()}]`);
  }

  // --- RETRO CLI TERMINAL CONSOLE ---
  let matrixInterval = null;
  function initCLIConsole() {
    const inputField = document.getElementById('term-input');
    const closeBtn = document.getElementById('term-close-btn');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => toggleTerminal(false));
    }

    if (inputField) {
      inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const cmd = inputField.value.trim();
          inputField.value = '';
          handleTerminalCommand(cmd);
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === '`') {
        e.preventDefault();
        toggleTerminal();
      }
    });
  }

  function toggleTerminal(forceState) {
    const term = document.getElementById('terminal-overlay');
    if (!term) return;

    isTerminalOpen = (forceState !== undefined) ? forceState : !isTerminalOpen;

    triggerEclipseWipe(() => {
      if (isTerminalOpen) {
        term.classList.add('active');
        const input = document.getElementById('term-input');
        if (input) {
          input.focus();
          input.addEventListener('blur', () => { if (isTerminalOpen) input.focus(); });
        }
        updateChatTrackerStatus('Terminal console active');
      } else {
        term.classList.remove('active');
        stopMatrixRain();
        updateChatTrackerStatus('Monitoring movements...');
      }
    });
  }

  function printToTerminal(text, styleClass = '') {
    const output = document.getElementById('term-output-area');
    if (!output) return;

    const line = document.createElement('div');
    if (styleClass) line.className = styleClass;
    line.textContent = text;
    output.appendChild(line);

    output.scrollTop = output.scrollHeight;
  }

  function handleTerminalCommand(rawCmd) {
    printToTerminal(`suryansu@portfolio:~$ ${rawCmd}`, 'terminal-glow');
    
    const parts = rawCmd.trim().split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (!cmd) return;

    switch (cmd) {
      case '/help':
        printToTerminal("Available Command Nodes:");
        printToTerminal("  /about      - Displays profile info of Suryansu Patra");
        printToTerminal("  /skills     - Output technical stack levels");
        printToTerminal("  /projects   - Shows current engineering products");
        printToTerminal("  /contact    - Displays phone numbers and email paths");
        printToTerminal("  /agent      - Talk directly to the AI Co-pilot assistant");
        printToTerminal("  /matrix     - Activate falling digital rain effect on console");
        printToTerminal("  /clear      - Flush terminal screens buffer");
        printToTerminal("  /exit       - Close CLI console");
        break;

      case '/about':
        printToTerminal(`Name: Suryansu`);
        printToTerminal(`Title: ${PORTFOLIO_DB.title}`);
        printToTerminal(`Bio: Suryansu builds future-ready web products, dashboards, and integrations.`);
        break;

      case '/skills':
        printToTerminal("Technical Skill Constellation Index:");
        PORTFOLIO_DB.skills.forEach(s => {
          printToTerminal(`  [${s.level.toUpperCase()}] ${s.name}: ${s.desc}`);
        });
        break;

      case '/projects':
        printToTerminal("Core Engineering Pipelines:");
        PORTFOLIO_DB.projects.forEach(p => {
          printToTerminal(`  • ${p.name}: ${p.desc}`);
        });
        break;

      case '/contact':
        printToTerminal(`Communication Channels:`);
        printToTerminal(`  WhatsApp: ${PORTFOLIO_DB.phone}`);
        printToTerminal(`  Email: ${PORTFOLIO_DB.email}`);
        printToTerminal(`  Direct booking and chat triggers are fully active.`);
        break;

      case '/agent':
        if (args.length === 0) {
          printToTerminal("Usage: /agent <your question here>");
        } else {
          const question = args.join(' ');
          const key = localStorage.getItem('gemini_api_key');
          printToTerminal("Co-pilot thinking... node connected.");
          setTimeout(async () => {
            let reply = "";
            if (key && key.trim().startsWith('AIza')) {
              reply = await fetchGeminiResponse(question, key);
            } else {
              reply = parseLocalBotResponse(question);
            }
            printToTerminal(`AI Agent response:`, 'terminal-glow');
            printToTerminal(`  ${reply}`);
          }, 400);
        }
        break;

      case '/matrix':
        printToTerminal("Initializing falling digital stream nodes... OK");
        startMatrixRain();
        break;

      case '/clear':
        const output = document.getElementById('term-output-area');
        if (output) output.innerHTML = '';
        break;

      case '/exit':
        toggleTerminal(false);
        break;

      default:
        printToTerminal(`Error: Command Node "${cmd}" not recognized. Type "/help" for commands.`, 'terminal-glow');
        break;
    }
  }

  function startMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;

    canvas.classList.add('active');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const alphabet = katakana.split("");

    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    clearInterval(matrixInterval);
    matrixInterval = setInterval(() => {
      ctx.fillStyle = 'rgba(11, 12, 10, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    }, 30);
  }

  function stopMatrixRain() {
    clearInterval(matrixInterval);
    const canvas = document.getElementById('matrix-canvas');
    if (canvas) {
      canvas.classList.remove('active');
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // --- INTERACTIVE SKILL CONSTELLATION GRAPH ---
  function initSkillConstellation() {
    const canvas = document.getElementById('constellation-canvas');
    const closeBtn = document.getElementById('const-close-btn');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => toggleConstellationModal(false));
    }

    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.85;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const nodes = [];
    const skillList = PORTFOLIO_DB.skills.map(s => s.name);
    const supplement = ["Vue.js", "Express", "REST API", "GraphQL", "Git", "Webpack", "CSS Grid", "Canvas 2D"];
    const allSkills = [...skillList, ...supplement];

    const keySkills = ["React / Vue", "WebGL / Three.js", "Node.js / Express", "Python", "JavaScript/TypeScript"];

    allSkills.forEach((skill, idx) => {
      const isKey = keySkills.includes(skill);
      nodes.push({
        name: skill,
        x: Math.random() * window.innerWidth,
        y: Math.random() * (window.innerHeight * 0.8),
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: isKey ? 50 + skill.length : 35 + skill.length * 1.5,
        baseColor: isKey ? '#00ffcc' : '#bd00ff',
        isDragging: false,
        fx: null,
        fy: null,
        pulseVal: Math.random() * Math.PI,
        isKey: isKey
      });
    });

    let mouse = { x: null, y: null, isDown: false, draggedNode: null };
    let clickParticles = [];

    function createExplosion(x, y, color) {
      for (let i = 0; i < 20; i++) {
        clickParticles.push({
          x: x,
          y: y,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          radius: Math.random() * 3 + 1,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.015,
          color: color
        });
      }
    }

    canvas.addEventListener('mousedown', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.isDown = true;

      for (const node of nodes) {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        if (Math.sqrt(dx*dx + dy*dy) < node.radius) {
          mouse.draggedNode = node;
          node.isDragging = true;
          break;
        }
      }
    });

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;

      if (mouse.isDown && mouse.draggedNode) {
        mouse.draggedNode.x = mouse.x;
        mouse.draggedNode.y = mouse.y;
      }
    });

    canvas.addEventListener('mouseup', (e) => {
      mouse.isDown = false;
      if (mouse.draggedNode) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const dragDist = Math.sqrt(Math.pow(mx - mouse.x, 2) + Math.pow(my - mouse.y, 2));
        
        if (dragDist < 5) {
          const clicked = mouse.draggedNode;
          createExplosion(clicked.x, clicked.y, clicked.baseColor);
          
          setTimeout(() => {
            toggleConstellationModal(false);
            setTimeout(() => {
              toggleAgentChatPanel(true);
              
              const expl = SKILL_EXPLANATIONS[clicked.name] || `Suryansu uses ${clicked.name} to deliver optimized layouts and stable components.`;
              addChatMessage(`Click Node Triggered: [${clicked.name}]`, 'user');
              
              setTimeout(() => {
                triggerAgentComment(expl);
              }, 400);
            }, 600);
          }, 300);
        }

        mouse.draggedNode.isDragging = false;
        mouse.draggedNode = null;
      }
    });

    canvas.addEventListener('mouseleave', () => {
      mouse.isDown = false;
      if (mouse.draggedNode) {
        mouse.draggedNode.isDragging = false;
        mouse.draggedNode = null;
      }
    });

    function animateConstellation() {
      if (!isConstellationOpen) {
        requestAnimationFrame(animateConstellation);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      const repulsion = 1500;
      const centerPull = 0.005;

      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        n1.pulseVal += 0.02;
        if (n1.isDragging) continue;

        n1.vx += (canvas.width / 2 - n1.x) * centerPull;
        n1.vy += (canvas.height / 2 - n1.y) * centerPull;

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.sqrt(dx*dx + dy*dy) || 1;

          if (dist < 280) {
            const force = (repulsion / (dist * dist));
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;

            n1.vx -= fx;
            n1.vy -= fy;
            n2.vx += fx;
            n2.vy += fy;
          }
        }

        if (mouse.x && mouse.y && !mouse.isDown) {
          const dx = n1.x - mouse.x;
          const dy = n1.y - mouse.y;
          const dist = Math.sqrt(dx*dx + dy*dy) || 1;

          if (dist < 180) {
            const force = (120 - dist) * 0.05;
            n1.vx += (dx / dist) * force;
            n1.vy += (dy / dist) * force;
          }
        }

        n1.vx *= 0.94;
        n1.vy *= 0.94;

        n1.x += n1.vx;
        n1.y += n1.vy;

        if (n1.x < n1.radius) { n1.x = n1.radius; n1.vx *= -1; }
        if (n1.x > canvas.width - n1.radius) { n1.x = canvas.width - n1.radius; n1.vx *= -1; }
        if (n1.y < n1.radius) { n1.y = n1.radius; n1.vy *= -1; }
        if (n1.y > canvas.height - n1.radius) { n1.y = canvas.height - n1.radius; n1.vy *= -1; }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.sqrt(dx*dx + dy*dy);

          if (dist < 220) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(0, 255, 204, ${0.2 * (1 - dist/220)})`;
            ctx.lineWidth = 2 * (1 - dist/220);
            ctx.stroke();
          }
        }
      }

      nodes.forEach(node => {
        const pulseRatio = Math.sin(node.pulseVal);

        if (node.isKey) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 15 + pulseRatio * 4, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(189, 0, 255, 0.15)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          const orbitAngle = node.pulseVal * 1.5;
          const odx = node.x + Math.cos(orbitAngle) * (node.radius + 15 + pulseRatio * 4);
          const ody = node.y + Math.sin(orbitAngle) * (node.radius + 15 + pulseRatio * 4);
          ctx.beginPath();
          ctx.arc(odx, ody, 3, 0, Math.PI * 2);
          ctx.fillStyle = '#bd00ff';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(12, 12, 12, 0.85)';
        ctx.strokeStyle = node.baseColor;
        ctx.lineWidth = node.isKey ? 3 : 1.5;
        
        ctx.shadowBlur = node.isDragging ? 18 : (node.isKey ? 10 + pulseRatio * 5 : 0);
        ctx.shadowColor = node.baseColor;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.font = node.isKey ? '700 12px "Fira Code", monospace' : '500 11px "Fira Code", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.name, node.x, node.y + node.radius + 15);
      });

      clickParticles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        
        if (p.alpha <= 0) {
          clickParticles.splice(idx, 1);
          return;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      requestAnimationFrame(animateConstellation);
    }
    requestAnimationFrame(animateConstellation);
  }

  function toggleConstellationModal(forceState) {
    const modal = document.getElementById('constellation-modal');
    if (!modal) return;

    isConstellationOpen = (forceState !== undefined) ? forceState : !isConstellationOpen;

    triggerEclipseWipe(() => {
      if (isConstellationOpen) {
        modal.classList.add('active');
        updateChatTrackerStatus('Constellation explorer open');
      } else {
        modal.classList.remove('active');
        updateChatTrackerStatus('Monitoring movements...');
      }
    });
  }

  // --- MEETING SCHEDULER LOGIC ---
  function initScheduler() {
    const prevBtn = document.getElementById('cal-prev-btn');
    const nextBtn = document.getElementById('cal-next-btn');
    const submitWa = document.getElementById('sched-submit-wa');
    const submitMail = document.getElementById('sched-submit-mail');

    if (prevBtn) prevBtn.addEventListener('click', () => changeMonth(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => changeMonth(1));

    if (submitWa) submitWa.addEventListener('click', () => confirmBooking('whatsapp'));
    if (submitMail) submitMail.addEventListener('click', () => confirmBooking('email'));

    renderCalendar();
  }

  function toggleSchedulerModal(forceState) {
    const modal = document.getElementById('scheduler-modal');
    if (!modal) return;

    isSchedulerOpen = (forceState !== undefined) ? forceState : !isSchedulerOpen;

    triggerEclipseWipe(() => {
      if (isSchedulerOpen) {
        modal.classList.add('active');
        updateChatTrackerStatus('Opening meeting scheduler...');
        renderCalendar();
      } else {
        modal.classList.remove('active');
        updateChatTrackerStatus('Monitoring movements...');
      }
    });
  }

  function renderCalendar() {
    const grid = document.getElementById('cal-days-grid');
    const title = document.getElementById('cal-month-title');
    if (!grid || !title) return;

    grid.innerHTML = '';
    
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    title.textContent = `${months[calendarMonth]} ${calendarYear}`;

    const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    weekdays.forEach(day => {
      const el = document.createElement('div');
      el.className = 'calendar-weekday';
      el.textContent = day;
      grid.appendChild(el);
    });

    const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      const el = document.createElement('div');
      el.className = 'calendar-day empty';
      grid.appendChild(el);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let day = 1; day <= daysInMonth; day++) {
      const el = document.createElement('div');
      el.className = 'calendar-day';
      el.textContent = day;

      const cellDate = new Date(calendarYear, calendarMonth, day);
      cellDate.setHours(0,0,0,0);

      const isPast = cellDate < today;
      const isWeekend = cellDate.getDay() === 0 || cellDate.getDay() === 6;

      if (isPast || isWeekend) {
        el.classList.add('disabled');
      } else {
        if (bookingDate && 
            bookingDate.getDate() === day && 
            bookingDate.getMonth() === calendarMonth && 
            bookingDate.getFullYear() === calendarYear) {
          el.classList.add('selected');
        }

        el.addEventListener('click', () => selectDate(day));
      }

      grid.appendChild(el);
    }

    renderTimeSlots();
  }

  function changeMonth(dir) {
    calendarMonth += dir;
    if (calendarMonth > 11) {
      calendarMonth = 0;
      calendarYear++;
    } else if (calendarMonth < 0) {
      calendarMonth = 11;
      calendarYear--;
    }
    renderCalendar();
  }

  function selectDate(day) {
    bookingDate = new Date(calendarYear, calendarMonth, day);
    bookingTime = null;

    const days = document.querySelectorAll('.calendar-day');
    days.forEach(el => el.classList.remove('selected'));
    
    const cells = document.getElementById('cal-days-grid').children;
    const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
    const cellIdx = 7 + firstDay + day - 1;
    if (cells[cellIdx]) {
      cells[cellIdx].classList.add('selected');
    }

    updateBookingDisplay();
    renderTimeSlots();
  }

  function renderTimeSlots() {
    const grid = document.getElementById('cal-slots-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (!bookingDate) {
      grid.innerHTML = '<div style="grid-column: span 3; font-size: 11px; color: rgba(255,255,255,0.4); text-align: center; padding: 10px;">Please select a date on the calendar first</div>';
      return;
    }

    const slots = ["10:00 AM", "11:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "4:30 PM"];

    slots.forEach(slot => {
      const el = document.createElement('div');
      el.className = 'btn-slot';
      el.textContent = slot;

      if (bookingTime === slot) {
        el.classList.add('selected');
      }

      el.addEventListener('click', () => {
        document.querySelectorAll('.btn-slot').forEach(s => s.classList.remove('selected'));
        el.classList.add('selected');
        bookingTime = slot;
        updateBookingDisplay();
      });

      grid.appendChild(el);
    });
  }

  function updateBookingDisplay() {
    const el = document.getElementById('sched-selected-display');
    if (!el) return;

    if (bookingDate && bookingTime) {
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      
      const dayName = days[bookingDate.getDay()];
      const monthName = months[bookingDate.getMonth()];
      const dateNum = bookingDate.getDate();

      el.value = `${dayName}, ${monthName} ${dateNum} at ${bookingTime}`;
    } else if (bookingDate) {
      el.value = "Please select a time slot";
    } else {
      el.value = "Please select a date on calendar";
    }
  }

  function confirmBooking(method) {
    if (!bookingDate || !bookingTime) {
      alert("Please select a valid date and time slot first!");
      return;
    }

    const name = document.getElementById('sched-name').value.trim();
    const email = document.getElementById('sched-email').value.trim();
    const topic = document.getElementById('sched-topic').value;
    const msg = document.getElementById('sched-message').value.trim();

    if (!name || !email) {
      alert("Please enter both your Name and Email address to confirm!");
      return;
    }

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const dateStr = `${months[bookingDate.getMonth()]} ${bookingDate.getDate()}, ${bookingDate.getFullYear()}`;
    const timeStr = bookingTime;

    const display = document.getElementById('sched-selected-display');
    display.value = "Securing slot... Sending request...";
    
    setTimeout(() => {
      const fullText = `Hi Suryansu! I would like to schedule a call meeting/chat with you. Details:
- Name: ${name}
- Email: ${email}
- Selected Slot: ${dateStr} at ${timeStr}
- Topic: ${topic}
- Message: ${msg || "No details provided"}`;

      if (method === 'whatsapp') {
        const encodedText = encodeURIComponent(fullText);
        window.open(`https://wa.me/917377057080?text=${encodedText}`, '_blank');
      } else if (method === 'email') {
        const subject = encodeURIComponent(`Meeting Booking Request - ${name}`);
        const encodedBody = encodeURIComponent(fullText);
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=suryansupatra75@gmail.com&su=${subject}&body=${encodedBody}`, '_blank');
      }

      updateBookingDisplay();
      toggleSchedulerModal(false);

      setTimeout(() => {
        triggerAgentComment(`Booking request initialized for ${dateStr} at ${timeStr}. Check your Whatsapp/Gmail tab to confirm the dispatch!`);
      }, 1000);
    }, 800);
  }

  // --- INITIALIZE & BIND EVENT LISTENERS ---
  function init() {
    injectDOMElements();

    const agentTrigger = document.getElementById('ai-agent-trigger');
    if (agentTrigger) {
      agentTrigger.addEventListener('click', () => {
        toggleAgentChatPanel();
      });
    }

    const chatClose = document.getElementById('chat-close-btn');
    if (chatClose) {
      chatClose.addEventListener('click', () => {
        toggleAgentChatPanel(false);
      });
    }

    const settingsBtn = document.getElementById('chat-settings-btn');
    const settingsPanel = document.getElementById('agent-settings');
    if (settingsBtn && settingsPanel) {
      settingsBtn.addEventListener('click', () => {
        isSettingsOpen = !isSettingsOpen;
        if (isSettingsOpen) {
          settingsPanel.classList.add('active');
        } else {
          settingsPanel.classList.remove('active');
        }
      });
    }

    const closeSettings = document.getElementById('close-settings-btn');
    if (closeSettings && settingsPanel) {
      closeSettings.addEventListener('click', () => {
        isSettingsOpen = false;
        settingsPanel.classList.remove('active');
      });
    }

    const saveKeyBtn = document.getElementById('save-settings-btn');
    const keyInput = document.getElementById('gemini-api-key');
    if (saveKeyBtn && keyInput) {
      saveKeyBtn.addEventListener('click', () => {
        const key = keyInput.value.trim();
        localStorage.setItem('gemini_api_key', key);
        alert(key ? 'Gemini API Key saved successfully!' : 'Gemini API Key deleted.');
        isSettingsOpen = false;
        if (settingsPanel) settingsPanel.classList.remove('active');
      });
    }

    const sendBtn = document.getElementById('chat-send-btn');
    const userInput = document.getElementById('chat-user-input');
    if (sendBtn && userInput) {
      sendBtn.addEventListener('click', handleUserChatMessage);
      userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleUserChatMessage();
      });
    }

    const webglController = document.getElementById('webgl-controller');
    const controllerTab = document.getElementById('webgl-controller-tab');
    if (webglController && controllerTab) {
      controllerTab.addEventListener('click', () => {
        webglController.classList.toggle('active');
        const active = webglController.classList.contains('active');
        updateChatTrackerStatus(active ? 'Scene controller open' : 'Monitoring movements...');
      });
    }

    const termBtns = document.querySelectorAll('#terminal-trigger-btn');
    termBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        toggleTerminal(true);
      });
    });

    const constBtns = document.querySelectorAll('.btn-constellation');
    constBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        toggleConstellationModal(true);
      });
    });

    const graphBtns = document.querySelectorAll('#nav-graph-btn');
    graphBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        toggleConstellationModal(true);
      });
    });

    // Header book button trigger
    const bookBtns = document.querySelectorAll('#nav-book-btn');
    bookBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        toggleSchedulerModal(true);
      });
    });

    // Chat chips binders
    const chipBook = document.getElementById('chip-book-btn');
    if (chipBook) {
      chipBook.addEventListener('click', () => {
        toggleAgentChatPanel(false);
        toggleSchedulerModal(true);
      });
    }

    const chipGraph = document.getElementById('chip-graph-btn');
    if (chipGraph) {
      chipGraph.addEventListener('click', () => {
        toggleAgentChatPanel(false);
        toggleConstellationModal(true);
      });
    }

    const chipAbout = document.getElementById('chip-about-btn');
    if (chipAbout) {
      chipAbout.addEventListener('click', () => {
        addChatMessage("Tell me about Suryansu.", 'user');
        setTimeout(() => {
          const reply = parseLocalBotResponse("who are you");
          addChatMessage(reply, 'agent');
        }, 300);
      });
    }

    const schedClose = document.getElementById('sched-close-btn');
    if (schedClose) {
      schedClose.addEventListener('click', () => {
        toggleSchedulerModal(false);
      });
    }

    // Footer book button triggers
    const footerSchedBtn = document.getElementById('footer-sched-btn');
    if (footerSchedBtn) {
      footerSchedBtn.addEventListener('click', () => {
        toggleSchedulerModal(true);
      });
    }

    const footerSchedBtn2 = document.getElementById('home-join__buttons-sched');
    if (footerSchedBtn2) {
      footerSchedBtn2.addEventListener('click', (e) => {
        e.preventDefault();
        toggleSchedulerModal(true);
      });
    }

    // Initialize subsystems
    initUserTracker();
    initWebGLController();
    initCLIConsole();
    initSkillConstellation();
    initScheduler();

    console.log("Creative features package initialized successfully.");
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
