// ===== ADVANCED TAFL COMPILER TOOLKIT =====
// Premium JavaScript with Command Palette, Toast Notifications, and Advanced UX

// ===== GLOBAL STATE =====
const state = {
  currentTab: 'cnf-converter',
  currentGrammar: null,
  currentResult: null,
  currentParseResult: null,
  savedGrammars: JSON.parse(localStorage.getItem('savedGrammars') || '{}'),
  darkMode: localStorage.getItem('darkMode') === 'true' || window.matchMedia('(prefers-color-scheme: dark)').matches,
  commandPaletteOpen: false,
  toasts: [],
  animations: {
    enabled: true,
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
};

// ===== DOM ELEMENTS =====
const elements = {
  // Core inputs
  grammarInput: document.getElementById('grammarInput'),
  startSymbol: document.getElementById('startSymbol'),
  convertBtn: document.getElementById('convertBtn'),

  // Navigation
  breadcrumb: document.getElementById('breadcrumb'),
  themeToggle: document.getElementById('themeToggle'),

  // Status and feedback
  globalStatus: document.getElementById('globalStatus'),

  // Command palette
  commandPalette: null,
  commandOverlay: null,

  // Toast container
  toastContainer: null
};

// ===== ADVANCED FEATURES =====

// Command Palette System
class CommandPalette {
  constructor() {
    this.commands = [
      { id: 'convert-cnf', title: 'Convert to CNF', description: 'Convert grammar to Chomsky Normal Form', shortcut: 'Ctrl+Enter', icon: '🔄', action: () => this.executeConvert() },
      { id: 'load-example', title: 'Load Example', description: 'Load a sample grammar', shortcut: 'Ctrl+E', icon: '📋', action: () => this.loadExample() },
      { id: 'clear-input', title: 'Clear Input', description: 'Clear all input fields', shortcut: 'Ctrl+L', icon: '🗑️', action: () => this.clearAll() },
      { id: 'toggle-theme', title: 'Toggle Theme', description: 'Switch between light and dark mode', shortcut: 'Ctrl+T', icon: '🌙', action: () => this.toggleTheme() },
      { id: 'export-grammar', title: 'Export Grammar', description: 'Export current grammar', shortcut: 'Ctrl+S', icon: '📥', action: () => this.exportGrammar() },
      { id: 'show-help', title: 'Show Help', description: 'Display help information', shortcut: 'F1', icon: '❓', action: () => this.showHelp() }
    ];
    this.filteredCommands = [...this.commands];
    this.selectedIndex = 0;
    this.createPalette();
  }

  createPalette() {
    // Create overlay
    elements.commandOverlay = document.createElement('div');
    elements.commandOverlay.className = 'command-palette-overlay';
    elements.commandOverlay.style.display = 'none';
    document.body.appendChild(elements.commandOverlay);

    // Create palette
    elements.commandPalette = document.createElement('div');
    elements.commandPalette.className = 'command-palette';
    elements.commandPalette.innerHTML = `
      <input type="text" class="command-input" placeholder="Type a command or search...">
      <div class="command-results"></div>
    `;
    elements.commandPalette.style.display = 'none';
    document.body.appendChild(elements.commandPalette);

    this.input = elements.commandPalette.querySelector('.command-input');
    this.results = elements.commandPalette.querySelector('.command-results');

    this.setupEventListeners();
  }

  setupEventListeners() {
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'k':
            e.preventDefault();
            this.toggle();
            break;
          case 'Enter':
            if (state.currentTab === 'cnf-converter') {
              e.preventDefault();
              this.executeConvert();
            }
            break;
          case 'e':
            if (state.currentTab === 'cnf-converter') {
              e.preventDefault();
              this.loadExample();
            }
            break;
          case 'l':
            e.preventDefault();
            this.clearAll();
            break;
          case 't':
            e.preventDefault();
            this.toggleTheme();
            break;
          case 's':
            e.preventDefault();
            this.exportGrammar();
            break;
        }
      }

      if (e.key === 'F1') {
        e.preventDefault();
        this.showHelp();
      }

      // Command palette navigation
      if (state.commandPaletteOpen) {
        switch (e.key) {
          case 'ArrowDown':
            e.preventDefault();
            this.selectNext();
            break;
          case 'ArrowUp':
            e.preventDefault();
            this.selectPrevious();
            break;
          case 'Enter':
            e.preventDefault();
            this.executeSelected();
            break;
          case 'Escape':
            e.preventDefault();
            this.hide();
            break;
        }
      }
    });

    // Input filtering
    this.input.addEventListener('input', (e) => {
      this.filterCommands(e.target.value);
    });

    // Click outside to close
    elements.commandOverlay.addEventListener('click', () => this.hide());
  }

  toggle() {
    if (state.commandPaletteOpen) {
      this.hide();
    } else {
      this.show();
    }
  }

  show() {
    state.commandPaletteOpen = true;
    elements.commandPalette.style.display = 'block';
    elements.commandOverlay.style.display = 'block';
    this.input.focus();
    this.input.value = '';
    this.filterCommands('');
    this.selectedIndex = 0;
    this.updateResults();
  }

  hide() {
    state.commandPaletteOpen = false;
    elements.commandPalette.style.display = 'none';
    elements.commandOverlay.style.display = 'none';
    this.input.blur();
  }

  filterCommands(query) {
    const lowerQuery = query.toLowerCase();
    this.filteredCommands = this.commands.filter(cmd =>
      cmd.title.toLowerCase().includes(lowerQuery) ||
      cmd.description.toLowerCase().includes(lowerQuery)
    );
    this.selectedIndex = 0;
    this.updateResults();
  }

  updateResults() {
    this.results.innerHTML = this.filteredCommands.map((cmd, index) => `
      <div class="command-item ${index === this.selectedIndex ? 'selected' : ''}" data-index="${index}">
        <div class="command-item-icon">${cmd.icon}</div>
        <div class="command-item-content">
          <div class="command-item-title">${this.highlightMatch(cmd.title)}</div>
          <div class="command-item-description">${cmd.description}</div>
        </div>
        <div class="command-item-shortcut">${cmd.shortcut}</div>
      </div>
    `).join('');

    // Add click handlers
    this.results.querySelectorAll('.command-item').forEach((item, index) => {
      item.addEventListener('click', () => {
        this.selectedIndex = index;
        this.executeSelected();
      });
    });
  }

  highlightMatch(text) {
    const query = this.input.value.toLowerCase();
    if (!query) return text;

    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  selectNext() {
    this.selectedIndex = (this.selectedIndex + 1) % this.filteredCommands.length;
    this.updateResults();
  }

  selectPrevious() {
    this.selectedIndex = this.selectedIndex === 0 ? this.filteredCommands.length - 1 : this.selectedIndex - 1;
    this.updateResults();
  }

  executeSelected() {
    if (this.filteredCommands[this.selectedIndex]) {
      this.filteredCommands[this.selectedIndex].action();
      this.hide();
    }
  }

  // Command actions
  executeConvert() {
    if (elements.convertBtn) elements.convertBtn.click();
  }

  loadExample() {
    if (elements.exampleBtn1) elements.exampleBtn1.click();
  }

  clearAll() {
    if (elements.clearBtn) elements.clearBtn.click();
  }

  toggleTheme() {
    if (elements.themeToggle) elements.themeToggle.click();
  }

  exportGrammar() {
    if (elements.exportBtn) elements.exportBtn.click();
  }

  showHelp() {
    showToast('Help', 'Press Ctrl+K to open command palette. Use arrow keys to navigate, Enter to execute.', 'info');
  }
}

// Toast Notification System
class ToastManager {
  constructor() {
    this.createContainer();
  }

  createContainer() {
    elements.toastContainer = document.createElement('div');
    elements.toastContainer.className = 'toast-container';
    document.body.appendChild(elements.toastContainer);
  }

  show(message, type = 'info', duration = 5000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type} fade-in`;

    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };

    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || 'ℹ️'}</div>
      <div class="toast-content">
        <div class="toast-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    elements.toastContainer.appendChild(toast);

    // Auto remove
    if (duration > 0) {
      setTimeout(() => {
        if (toast.parentElement) {
          toast.style.animation = 'slideInRight 0.3s ease-in reverse';
          setTimeout(() => toast.remove(), 300);
        }
      }, duration);
    }

    // Limit toasts
    const toasts = elements.toastContainer.children;
    if (toasts.length > 5) {
      toasts[0].remove();
    }
  }
}

// Animation Manager
class AnimationManager {
  constructor() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1 });
  }

  observe(element) {
    if (element && !state.animations.reduced) {
      this.observer.observe(element);
    }
  }

  animate(element, animation, duration = 300) {
    if (!element || state.animations.reduced) return;

    element.style.animation = `${animation} ${duration}ms ease-out`;
    setTimeout(() => {
      element.style.animation = '';
    }, duration);
  }
}

// Enhanced Status System
function showStatus(message, type = 'info', duration = 3000) {
  const statusEl = elements.globalStatus;
  if (!statusEl) return;

  statusEl.textContent = message;
  statusEl.className = `global-status ${type}`;

  // Clear existing timer
  if (statusTimer) clearTimeout(statusTimer);

  // Auto hide
  if (duration > 0) {
    statusTimer = setTimeout(() => {
      statusEl.className = 'global-status';
    }, duration);
  }

  // Show toast for important messages
  if (type === 'error' || type === 'success') {
    showToast(message, type);
  }
}

// Toast function (global)
function showToast(message, type = 'info', duration = 5000) {
  if (window.toastManager) {
    window.toastManager.show(message, type, duration);
  }
}

// Enhanced Theme Management
function initializeTheme() {
  // Check system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    state.darkMode = true;
  }

  applyTheme();

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      state.darkMode = e.matches;
      applyTheme();
    }
  });
}

function applyTheme() {
  document.body.classList.toggle('dark-mode', state.darkMode);
  elements.themeToggle.textContent = state.darkMode ? '☀️' : '🌙';

  // Update meta theme-color
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', state.darkMode ? '#0f172a' : '#ffffff');
  }
}

function toggleTheme() {
  state.darkMode = !state.darkMode;
  localStorage.setItem('theme', state.darkMode ? 'dark' : 'light');
  applyTheme();

  showToast(`Switched to ${state.darkMode ? 'dark' : 'light'} theme`, 'info', 2000);
}

// Enhanced Tab Navigation with Animations
function setupTabNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.dataset.tab;
      switchTab(tabId);
    });
  });
}

function switchTab(tabId) {
  // Update state
  state.currentTab = tabId;

  // Update navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.tab === tabId);
  });

  // Update content
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.style.display = panel.id === tabId ? 'block' : 'none';
  });

  // Update breadcrumb
  const tabNames = {
    'cnf-converter': 'CNF Converter',
    'cyk-parser': 'CYK Parser',
    'grammar-stats': 'Grammar Stats',
    'grammar-editor': 'Editor & Library',
    'visualizer': 'Visualizer',
    'settings': 'Settings'
  };

  elements.breadcrumb.textContent = tabNames[tabId] || tabId;

  // Animate transition
  const activePanel = document.getElementById(tabId);
  if (activePanel && window.animationManager) {
    window.animationManager.animate(activePanel, 'fade-in');
  }

  // Save current tab
  localStorage.setItem('currentTab', tabId);
}

// Enhanced Form Validation with Real-time Feedback
function setupFormValidation() {
  const inputs = [elements.grammarInput, elements.startSymbol];

  inputs.forEach(input => {
    if (!input) return;

    input.addEventListener('input', debounce(() => {
      validateInput(input);
    }, 300));

    input.addEventListener('blur', () => {
      validateInput(input, true);
    });
  });
}

function validateInput(input, showToast = false) {
  const value = input.value.trim();
  let isValid = true;
  let message = '';

  if (input === elements.grammarInput) {
    // Grammar validation
    if (!value) {
      isValid = false;
      message = 'Grammar cannot be empty';
    } else if (!value.includes('->')) {
      isValid = false;
      message = 'Grammar must contain production rules with ->';
    } else {
      // Check for basic syntax
      const lines = value.split('\n');
      for (const line of lines) {
        if (line.trim() && !line.includes('->')) {
          isValid = false;
          message = 'Each line must be a production rule with ->';
          break;
        }
      }
    }
  } else if (input === elements.startSymbol) {
    if (!value) {
      isValid = false;
      message = 'Start symbol cannot be empty';
    } else if (value.length !== 1 || !/[A-Z]/.test(value)) {
      isValid = false;
      message = 'Start symbol must be a single uppercase letter';
    }
  }

  // Visual feedback
  input.classList.toggle('error', !isValid);
  input.classList.toggle('success', isValid && value.length > 0);

  if (!isValid && showToast && message) {
    showToast(message, 'warning');
  }

  return isValid;
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function animateElement(element, animation = 'bounce') {
  if (window.animationManager) {
    window.animationManager.animate(element, animation);
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize managers
  window.commandPalette = new CommandPalette();
  window.toastManager = new ToastManager();
  window.animationManager = new AnimationManager();

  // Initialize features
  initializeTheme();
  setupTabNavigation();
  setupFormValidation();

  // Load saved state
  const savedTab = localStorage.getItem('currentTab') || 'cnf-converter';
  switchTab(savedTab);

  // Setup keyboard shortcuts hint
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === '/') {
      e.preventDefault();
      showToast('Keyboard Shortcuts', 'Press Ctrl+K for command palette, F1 for help', 'info');
    }
  });

  // Welcome message
  showStatus('🚀 CompileKit Ultra Advanced - Press Ctrl+K for commands', 'info', 5000);

  // Observe elements for animations
  document.querySelectorAll('.card, .stage, .form-group').forEach(el => {
    window.animationManager.observe(el);
  });
});
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const tab = item.dataset.tab;
      switchTab(tab);
    });
  });
}

function switchTab(tab) {
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.tab === tab) {
      item.classList.add('active');
    }
  });

  // Hide all panels
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.style.display = 'none';
  });

  // Show selected panel
  const panel = document.getElementById(tab);
  if (panel) {
    panel.style.display = 'block';
  }

  // Update breadcrumb
  const breadcrumbText = {
    'cnf-converter': 'CNF Converter',
    'cyk-parser': 'CYK Parser',
    'grammar-stats': 'Grammar Statistics',
    'grammar-editor': 'Grammar Editor',
    'visualizer': 'Visualizer',
    'settings': 'Settings',
  }[tab] || 'Dashboard';
  breadcrumb.textContent = breadcrumbText;

  state.currentTab = tab;
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
  convertBtn.addEventListener('click', convertGrammar);
  exampleBtn1.addEventListener('click', () => loadExample('simple'));
  clearBtn.addEventListener('click', () => {
    grammarInput.value = '';
    traceOutput.innerHTML = '<p class="placeholder">Run conversion to see detailed steps...</p>';
  });

  parseBtn.addEventListener('click', parseString);
  exampleBtn2.addEventListener('click', () => loadParseExample());

  saveGrammarBtn.addEventListener('click', saveCurrentGrammar);
  exportBtn.addEventListener('click', exportData);
  saveBtn.addEventListener('click', saveCurrentGrammar);
  vizBtn.addEventListener('click', renderVisualization);
  printTreeBtn.addEventListener('click', showParseTree);

  grammarInput.addEventListener('input', () => {
    if (!autoValidateCheckbox || !autoValidateCheckbox.checked) {
      return;
    }
    clearTimeout(validateTimer);
    validateTimer = setTimeout(() => {
      validateGrammarInput(grammarInput.value);
    }, 500);
  });

  infoBtn.addEventListener('click', () => {
    helpModal.style.display = 'flex';
  });

  document.querySelector('.modal-close').addEventListener('click', () => {
    helpModal.style.display = 'none';
  });

  helpModal.addEventListener('click', (e) => {
    if (e.target === helpModal) {
      helpModal.style.display = 'none';
    }
  });
}

function setupSettingsHandlers() {
  if (showStepsCheckbox) {
    showStepsCheckbox.addEventListener('change', () => {
      const section = document.querySelector('.trace-section');
      if (section) {
        section.style.display = showStepsCheckbox.checked ? 'block' : 'none';
      }
    });
  }

  if (highlightSyntaxCheckbox) {
    highlightSyntaxCheckbox.addEventListener('change', () => {
      const family = highlightSyntaxCheckbox.checked ? "'Fira Code', monospace" : "'Poppins', sans-serif";
      grammarInput.style.fontFamily = family;
      grammarInput2.style.fontFamily = family;
      if (vizGrammar) {
        vizGrammar.style.fontFamily = family;
      }
    });
  }

  if (importDataBtn && importFile) {
    importDataBtn.addEventListener('click', () => importFile.click());
    importFile.addEventListener('change', importData);
  }
}

// ===== GRAMMAR CONVERSION =====
async function convertGrammar() {
  const grammar = grammarInput.value.trim();
  const start = startSymbol.value.trim() || 'S';

  if (!grammar) {
    showStatus('Please enter a grammar', 'error');
    return;
  }

  convertBtn.disabled = true;
  convertBtn.textContent = '⏳ Converting...';

  try {
    const response = await fetch('/convert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grammar, start_symbol: start }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Conversion failed');
    }

    const result = await response.json();
    state.currentResult = result;
    displayConversionResult(result);
    grammarInput2.value = formatGrammar(result.final_cnf);
    startSymbol2.value = start;
    if (vizGrammar) {
      vizGrammar.value = formatGrammar(result.final_cnf);
    }
    showStatus('Grammar converted successfully!', 'success');
  } catch (error) {
    showStatus(`Error: ${error.message}`, 'error');
  } finally {
    convertBtn.disabled = false;
    convertBtn.textContent = '🔄 Convert to CNF';
  }
}

function displayConversionResult(result) {
  // Update stages
  updateStage('stage-epsilon', result.after_epsilon, result.original);
  updateStage('stage-unit', result.after_unit, result.after_epsilon);
  updateStage('stage-left-rec', result.after_left_rec || result.after_unit, result.after_unit);
  updateStage('stage-useless', result.after_useless, result.after_left_rec || result.after_unit);
  updateStage('stage-cnf', result.final_cnf, result.after_useless);

  // Update trace
  displayTrace(result.trace);

  // Update stats
  updateStatistics(result.final_cnf);
}

function updateStage(stageId, current, previous) {
  const stageEl = document.getElementById(stageId);
  const content = stageEl.querySelector('.stage-content');
  const status = stageEl.querySelector('.stage-status');

  content.textContent = formatGrammar(current);
  status.textContent = '✓';
  stageEl.classList.add('expanded');
}

function formatGrammar(grammarDict) {
  if (!grammarDict || Object.keys(grammarDict).length === 0) {
    return 'No productions';
  }

  return Object.keys(grammarDict)
    .sort()
    .map(left => {
      const prods = grammarDict[left].map(prod => {
        if (!Array.isArray(prod) || prod.length === 0) return 'ε';
        return prod.join('');
      }).join(' | ');
      return `${left} -> ${prods}`;
    })
    .join('\n');
}

function displayTrace(trace) {
  if (!trace || trace.length === 0) {
    traceOutput.innerHTML = '<p class="placeholder">No trace available</p>';
    return;
  }

  const html = trace.map((step, i) => `
    <div class="step">
      <span class="step-num">${i + 1}.</span>
      <span>${escapeHtml(step)}</span>
    </div>
  `).join('');

  traceOutput.innerHTML = html;
}

// ===== CYK PARSING =====
async function parseString() {
  const grammar = grammarInput2.value.trim();
  const input = inputString.value.trim();
  const start = startSymbol2.value.trim() || 'S';

  if (!grammar) {
    showStatus('Please enter a grammar', 'error');
    return;
  }

  parseBtn.disabled = true;
  parseBtn.textContent = '⏳ Parsing...';

  try {
    const response = await fetch('/parse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grammar, input, start_symbol: start }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Parsing failed');
    }

    const result = await response.json();
    state.currentParseResult = {
      ...result,
      start_symbol: start,
      raw_input: input,
    };
    displayParseResult(result);
    showStatus('Parsing completed!', 'success');
  } catch (error) {
    showStatus(`Error: ${error.message}`, 'error');
    state.currentParseResult = null;
  } finally {
    parseBtn.disabled = false;
    parseBtn.textContent = '▶️ Run CYK Parse';
  }
}

function displayParseResult(result) {
  // Update result badge
  parseResult.className = 'result-badge';
  if (result.accepted) {
    parseResult.classList.add('accepted');
    parseResult.textContent = '✓ Accepted';
    printTreeBtn.disabled = false;
  } else {
    parseResult.classList.add('rejected');
    parseResult.textContent = '✗ Rejected';
    printTreeBtn.disabled = true;
  }

  // Display CYK table
  displayCykTable(result.table, inputString.value);

  const traceLines = [
    `Input tokens: ${(result.input_tokens || []).join(' ') || '(none)'}`,
    `Table size: ${Array.isArray(result.table) ? result.table.length : 0}`,
    `Start symbol accepted in top cell: ${result.accepted ? 'yes' : 'no'}`,
  ];
  parseTrace.innerHTML = traceLines.map((line, idx) => `
    <div class="step">
      <span class="step-num">${idx + 1}.</span>
      <span>${escapeHtml(line)}</span>
    </div>
  `).join('');
}

function displayCykTable(table, input) {
  if (!table || table.length === 0) {
    cykTable.innerHTML = '<p class="placeholder">Empty table</p>';
    return;
  }

  const n = table.length;
  const tokens = input.includes(' ') ? input.split(' ') : input.split('');

  let html = '<table class="cyk-table"><thead><tr><th>i\\j</th>';
  for (let j = 0; j < n; j++) {
    html += `<th>${j + 1}</th>`;
  }
  html += '</tr><tr><th>Token</th>';
  for (let j = 0; j < n; j++) {
    html += `<td>${escapeHtml(tokens[j])}</td>`;
  }
  html += '</tr></thead><tbody>';

  for (let i = 0; i < n; i++) {
    html += `<tr><th>${n - i}</th>`;
    for (let j = 0; j < n; j++) {
      const cell = Array.isArray(table[i][j]) ? table[i][j].join(', ') : '-';
      html += `<td>${cell}</td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table>';

  cykTable.innerHTML = html;
}

// ===== STATISTICS =====
function updateStatistics(grammarDict) {
  if (!grammarDict) return;

  const nonterminals = Object.keys(grammarDict);
  let totalRules = 0;
  let terminals = new Set();

  nonterminals.forEach(nt => {
    const prods = grammarDict[nt];
    totalRules += prods.length;
    prods.forEach(prod => {
      prod.forEach(symbol => {
        if (!nonterminals.includes(symbol)) {
          terminals.add(symbol);
        }
      });
    });
  });

  document.getElementById('stat-rules').textContent = totalRules;
  document.getElementById('stat-nonterminals').textContent = nonterminals.length;
  document.getElementById('stat-terminals').textContent = terminals.size;
  document.getElementById('stat-ambiguous').textContent = 'TBD';

  // Detailed info
  let details = '<ul>';
  nonterminals.forEach(nt => {
    details += `<li><strong>${nt}:</strong> ${grammarDict[nt].length} productions</li>`;
  });
  details += '</ul>';
  document.getElementById('grammarDetails').innerHTML = details;

  // Production summary
  let summary = '<ul>';
  const terminalProds = {};
  const binaryProds = {};
  nonterminals.forEach(nt => {
    grammarDict[nt].forEach(prod => {
      if (prod.length === 1) {
        const term = prod[0];
        terminalProds[term] = (terminalProds[term] || 0) + 1;
      } else if (prod.length === 2) {
        const key = prod.join('');
        binaryProds[key] = (binaryProds[key] || 0) + 1;
      }
    });
  });

  Object.entries(terminalProds).forEach(([term, count]) => {
    summary += `<li>Terminal <strong>${term}</strong>: ${count} rules</li>`;
  });
  Object.entries(binaryProds).forEach(([pair, count]) => {
    summary += `<li>Binary <strong>${pair}</strong>: ${count} rules</li>`;
  });
  summary += '</ul>';
  document.getElementById('productionSummary').innerHTML = summary;
}

// ===== GRAMMAR LIBRARY =====
function setupLibraryItems() {
  document.querySelectorAll('.lib-item').forEach(item => {
    item.addEventListener('click', () => {
      const grammar = item.dataset.grammar;
      grammarInput.value = grammar;
      switchTab('cnf-converter');
      convertGrammar();
    });
  });
}

// ===== SAVED GRAMMARS =====
function loadSavedGrammars() {
  const saved = localStorage.getItem('savedGrammars');
  if (saved) {
    state.savedGrammars = JSON.parse(saved);
    displaySavedGrammars();
  }
}

function displaySavedGrammars() {
  if (Object.keys(state.savedGrammars).length === 0) {
    savedGrammars.innerHTML = '<p class="placeholder">No saved grammars yet</p>';
    return;
  }

  let html = '';
  Object.entries(state.savedGrammars).forEach(([name, content]) => {
    html += `
      <div class="saved-item">
        <div>
          <strong>${escapeHtml(name)}</strong>
          <small>${content.substring(0, 40)}...</small>
        </div>
        <div>
          <button onclick="loadSavedGrammar('${name}')">Load</button>
          <button onclick="deleteSavedGrammar('${name}')">Delete</button>
        </div>
      </div>
    `;
  });

  savedGrammars.innerHTML = html;
}

function saveCurrentGrammar() {
  const name = grammarName.value.trim();
  const content = grammarInput.value.trim();

  if (!name) {
    showStatus('Please enter a name for the grammar', 'error');
    return;
  }

  if (!content) {
    showStatus('Please enter a grammar first', 'error');
    return;
  }

  state.savedGrammars[name] = content;
  localStorage.setItem('savedGrammars', JSON.stringify(state.savedGrammars));
  displaySavedGrammars();
  grammarName.value = '';
  showStatus(`Grammar "${name}" saved!`, 'success');
}

function loadSavedGrammar(name) {
  grammarInput.value = state.savedGrammars[name];
  switchTab('cnf-converter');
  convertGrammar();
}

function deleteSavedGrammar(name) {
  if (confirm(`Delete grammar "${name}"?`)) {
    delete state.savedGrammars[name];
    localStorage.setItem('savedGrammars', JSON.stringify(state.savedGrammars));
    displaySavedGrammars();
    showStatus(`Grammar "${name}" deleted`, 'success');
  }
}

// ===== EXAMPLE LOADING =====
function loadExample(key) {
  grammarInput.value = EXAMPLE_GRAMMARS[key] || '';
  convertGrammar();
}

function loadParseExample() {
  grammarInput2.value = `S -> AB | a
A -> a
B -> b`;
  inputString.value = 'aab';
}

// ===== EXPORT / IMPORT =====
function exportData() {
  const data = {
    grammars: state.savedGrammars,
    currentGrammar: grammarInput.value,
    timestamp: new Date().toISOString(),
  };

  const dataStr = JSON.stringify(data, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `grammars_${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showStatus('Data exported successfully!', 'success');
}

function importData(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data && typeof data.grammars === 'object') {
        state.savedGrammars = data.grammars;
        localStorage.setItem('savedGrammars', JSON.stringify(state.savedGrammars));
        displaySavedGrammars();
      }
      if (data && typeof data.currentGrammar === 'string') {
        grammarInput.value = data.currentGrammar;
      }
      showStatus('Data imported successfully!', 'success');
    } catch (error) {
      showStatus('Invalid JSON file for import.', 'error');
    } finally {
      importFile.value = '';
    }
  };
  reader.readAsText(file);
}

async function validateGrammarInput(grammar) {
  const trimmed = (grammar || '').trim();
  if (!trimmed) {
    return;
  }

  try {
    const response = await fetch('/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grammar: trimmed }),
    });
    const result = await response.json();
    if (!response.ok || result.valid === false) {
      showStatus(`Validation: ${result.error || 'Invalid grammar'}`, 'error');
      return;
    }
    showStatus('Grammar validation passed.', 'info');
  } catch {
    showStatus('Unable to validate grammar (server unavailable).', 'error');
  }
}

function renderVisualization() {
  const source = (vizGrammar && vizGrammar.value.trim()) || grammarInput.value.trim();
  const container = document.getElementById('vizContainer');
  if (!source) {
    container.innerHTML = '<p class="placeholder">Enter a grammar first.</p>';
    showStatus('Add grammar before generating visualization.', 'error');
    return;
  }

  const lines = source
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && line.includes('->'));

  if (lines.length === 0) {
    container.innerHTML = '<p class="placeholder">No valid production rules to visualize.</p>';
    showStatus('No valid production rules found.', 'error');
    return;
  }

  const cards = lines.map((line) => {
    const [left, right] = line.split('->');
    const alternatives = right.split('|').map((p) => p.trim()).join('  |  ');
    return `<div class="viz-node"><strong>${escapeHtml(left.trim())}</strong> → ${escapeHtml(alternatives)}</div>`;
  }).join('');

  container.innerHTML = `<div class="viz-grid">${cards}</div>`;
  printTreeBtn.disabled = false;
  showStatus('Visualization generated.', 'success');
}

function showParseTree() {
  const container = document.getElementById('vizContainer');
  if (!state.currentParseResult) {
    showStatus('Run CYK parse first to generate parse tree.', 'error');
    return;
  }

  if (!state.currentParseResult.accepted) {
    showStatus('Parse tree is only available for accepted strings.', 'error');
    return;
  }

  const grammar = state.currentParseResult.cnf_grammar || {};
  const tokens = Array.isArray(state.currentParseResult.input_tokens)
    ? state.currentParseResult.input_tokens
    : ((state.currentParseResult.raw_input || '').includes(' ')
      ? state.currentParseResult.raw_input.split(' ').filter(Boolean)
      : (state.currentParseResult.raw_input || '').split(''));

  const preferredRoot = state.currentParseResult.actual_start || state.currentParseResult.start_symbol || 'S';
  const tree = buildParseTree(grammar, tokens, preferredRoot);

  if (!tree) {
    container.innerHTML = '<p class="placeholder">Unable to reconstruct parse tree from current parse result.</p>';
    showStatus('Could not reconstruct parse tree from CYK table.', 'error');
    return;
  }

  const treeHtml = `<div class="parse-tree"><h3>Parse Tree</h3>${renderTreeHtml(tree)}</div>`;
  container.innerHTML = treeHtml;
  switchTab('visualizer');
  showStatus('Parse tree generated.', 'success');
}

function buildParseTree(cnfGrammar, tokens, preferredRoot) {
  const n = tokens.length;
  if (n === 0) {
    return null;
  }

  const terminalToVars = new Map();
  const binaryToVars = new Map();

  Object.keys(cnfGrammar).forEach((left) => {
    const prods = cnfGrammar[left] || [];
    prods.forEach((prod) => {
      if (!Array.isArray(prod)) {
        return;
      }
      if (prod.length === 1) {
        const term = prod[0];
        if (!terminalToVars.has(term)) {
          terminalToVars.set(term, []);
        }
        terminalToVars.get(term).push(left);
      } else if (prod.length === 2) {
        const key = `${prod[0]}||${prod[1]}`;
        if (!binaryToVars.has(key)) {
          binaryToVars.set(key, []);
        }
        binaryToVars.get(key).push(left);
      }
    });
  });

  const table = Array.from({ length: n }, () => Array.from({ length: n }, () => new Map()));

  for (let i = 0; i < n; i += 1) {
    const token = tokens[i];
    const vars = terminalToVars.get(token) || [];
    vars.forEach((v) => {
      if (!table[i][i].has(v)) {
        table[i][i].set(v, { type: 'terminal', token });
      }
    });
  }

  for (let span = 2; span <= n; span += 1) {
    for (let i = 0; i <= n - span; i += 1) {
      const j = i + span - 1;
      for (let split = i; split < j; split += 1) {
        const leftCell = table[i][split];
        const rightCell = table[split + 1][j];
        leftCell.forEach((_, b) => {
          rightCell.forEach((__, c) => {
            const key = `${b}||${c}`;
            const parents = binaryToVars.get(key) || [];
            parents.forEach((a) => {
              if (!table[i][j].has(a)) {
                table[i][j].set(a, { type: 'binary', split, left: b, right: c });
              }
            });
          });
        });
      }
    }
  }

  const topCell = table[0][n - 1];
  if (!topCell || topCell.size === 0) {
    return null;
  }

  let root = preferredRoot;
  if (!topCell.has(root)) {
    const candidates = Array.from(topCell.keys());
    root = candidates[0];
  }

  function buildNode(symbol, i, j) {
    const info = table[i][j].get(symbol);
    if (!info) {
      return { symbol, children: [] };
    }

    if (info.type === 'terminal') {
      return {
        symbol,
        children: [{ terminal: info.token }],
      };
    }

    if (info.type === 'binary') {
      return {
        symbol,
        children: [
          buildNode(info.left, i, info.split),
          buildNode(info.right, info.split + 1, j),
        ],
      };
    }

    return { symbol, children: [] };
  }

  return buildNode(root, 0, n - 1);
}

function renderTreeHtml(node) {
  if (!node) {
    return '<p class="placeholder">No parse tree available.</p>';
  }

  function renderNode(n) {
    if (n.terminal !== undefined) {
      return `<li><span class="tree-terminal">${escapeHtml(String(n.terminal))}</span></li>`;
    }

    const children = Array.isArray(n.children) ? n.children : [];
    const childrenHtml = children.length
      ? `<ul>${children.map(renderNode).join('')}</ul>`
      : '';

    return `<li><span class="tree-node">${escapeHtml(String(n.symbol))}</span>${childrenHtml}</li>`;
  }

  return `<ul class="tree-root">${renderNode(node)}</ul>`;
}

// ===== UTILITIES =====
function showStatus(message, type = 'info') {
  if (!globalStatus) {
    console.log(`[${type.toUpperCase()}] ${message}`);
    return;
  }

  globalStatus.textContent = message;
  globalStatus.className = `global-status ${type}`;
  clearTimeout(statusTimer);
  if (type !== 'error') {
    statusTimer = setTimeout(() => {
      globalStatus.textContent = '';
      globalStatus.className = 'global-status';
    }, 3500);
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

function setupModalHandlers() {
  // Modal handlers already in main setup
}

// ===== API ENDPOINTS (Mock for now, replace with actual backend) =====
// These will need to be implemented in app.py
async function mockConvertGrammar(grammar, start) {
  // This would call the actual API in production
  return {
    original: { S: [['a']] },
    after_epsilon: { S: [['a']] },
    after_unit: { S: [['a']] },
    after_useless: { S: [['a']] },
    final_cnf: { S: [['a']] },
    trace: ['Step 1', 'Step 2'],
  };
}
