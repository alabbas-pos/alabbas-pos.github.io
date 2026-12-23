// =========================================================================
    // POS SMART ERP — CLOUDFLARE BRIDGE & SUPABASE CONFIG
    // =========================================================================
    const DEFAULT_SB_URL = 'https://pos-smart-bridge.ayhamshaban434.workers.dev';
    const DEFAULT_SB_KEY = 'sb_publishable_1Zs-ZvOtcV1zoeHMRvKx1g_OSuSI7S1';
    const DEFAULT_COMPANY_NAME = 'العباس لتجارة الأعلاف';
    const APP_VERSION_NUM = 129;
    const APP_VERSION_LABEL = 'v129';
    const FX_MAX_DEV_PCT = 15;
    const FX_MAX_DEV_RATIO = FX_MAX_DEV_PCT / 100;
    const UI_OUTLINE_PATHS = {
      refresh:  '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>',
      pdf:      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
      save:     '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
      edit:     '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
      trash:    '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
      x:        '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
      plus:     '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
      check:    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
      eye:      '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
      'eye-off':'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>',
      list:     '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
      book:     '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
      sliders:  '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
      lock:     '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      alert:    '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      send:     '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
      key:      '<circle cx="7.5" cy="15.5" r="5.5"/><path d="M21 2l-9.6 9.6"/><path d="M15.5 7.5l3 3"/>',
      restore:  '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
      crown:    '<path d="M2 18l2-11 5 4 3-7 3 7 5-4 2 11H2z"/><line x1="3" y1="21" x2="21" y2="21"/>',
      pause:    '<circle cx="12" cy="12" r="10"/><line x1="10" y1="15" x2="10" y2="9"/><line x1="14" y1="15" x2="14" y2="9"/>',
      landmark: '<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
      'chev-up':'<polyline points="18 15 12 9 6 15"/>',
      'chev-dn':'<polyline points="6 9 12 15 18 9"/>',
      undo:     '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
      play:     '<polygon points="6 3 20 12 6 21 6 3"/>'
    };
    function uiIcon(name, size = 17) {
      const p = UI_OUTLINE_PATHS[name] || '';
      return `<svg class="act-ico" style="width:${size}px;height:${size}px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
    }


    // قوائم الأعمدة الآمنة (بلا أعمدة التكلفة) لضمان التوافق مع سحب SELECT عن أعمدة التكلفة
    const ITEMS_SAFE_COLS = 'id, sku, name, item_type, category_id, unit_id, major_unit_id, major_unit_factor, pieces_per_unit, price_currency, sale_price_usd, sale_price_syp, allow_decimals, is_active, created_at, wholesale_price_usd, wholesale_price_syp';
    const BRANCH_STOCK_SAFE_COLS = 'branch_id, item_id, qty, updated_at, min_qty';
    const INVOICE_ITEMS_SAFE_COLS = 'id, invoice_id, item_id, qty, unit_price, line_total, catalog_unit_price, sale_unit, sale_qty, sale_unit_price, price_tier';
    const MFG_ORDERS_SAFE_COLS = 'id, doc_no, doc_date, branch_id, output_item_id, output_qty, notes, status, journal_entry_id, reversal_journal_entry_id, void_reason, created_by, created_at, manufacturing_inputs(id, order_id, item_id, qty)';
    const TRANSFERS_SAFE_COLS = 'id, doc_no, transfer_date, transfer_type, from_branch_id, to_branch_id, currency, amount, exchange_rate, status, notes, reject_reason, send_journal_entry_id, resolve_journal_entry_id, sent_by, resolved_by, sent_at, resolved_at, created_at, sender_ack_at, transfer_items(id, transfer_id, item_id, qty, item_note)';
    const INVOICES_LIST_COLS = 'id, doc_no, invoice_date, branch_id, cash_branch_id, invoice_type, price_tier, party_id, currency, exchange_rate, subtotal, discount_amount, discount_pct, net_total, net_total_usd, paid_syp, paid_usd, paid_usd_rate, change_syp, change_usd, purchase_expense_syp, purchase_expense_usd, purchase_expense_usd_total, expense_alloc_method, customer_freight_syp, customer_freight_usd, customer_freight_charged, customer_freight_note, return_reason, notes, status, void_reason, created_at';

    // خرائط بحث فوري O(1) + كاش ذكي للشاشات المتكررة + تتبّع التحميل الكسول
    const stateMaps = { branches: new Map(), items: new Map(), parties: new Map(), stock: new Map() };
    const lazyLoaded = { mfg: false, transfers: false, adjustments: false };
    const screenCache = { invoices: new Map(), cashbox: new Map(), expenses: new Map(), partyStmt: new Map() };
    const SCREEN_CACHE_TTL_MS = 60000;

    function rebuildStateMaps() {
      stateMaps.branches = new Map((state.branches || []).map(b => [Number(b.id), b]));
      stateMaps.items = new Map((state.items || []).map(i => [Number(i.id), i]));
      stateMaps.parties = new Map((state.parties || []).map(p => [Number(p.id), p]));
      stateMaps.stock = new Map((state.branchStock || []).map(s => [`${Number(s.branch_id)}_${Number(s.item_id)}`, s]));
    }

    function invalidateScreenCaches(target = 'all') {
      if (target === 'all' || target === 'invoices') screenCache.invoices.clear();
      if (target === 'all' || target === 'cashbox') { screenCache.cashbox.clear(); screenCache.expenses.clear(); }
      if (target === 'all' || target === 'partyStmt') {
        screenCache.partyStmt.clear();
        partyBalancesFetchedAt = 0;
      }
    }

    async function ensureLazyLoaded(key, force = false) {
      if (!sb || !userProfile) return;
      if (!force && lazyLoaded[key]) return;
      const role = userProfile.role;
      const isAdmin = role === 'admin';
      const isOwner = role === 'owner';
      const isPurch = role === 'purchasing';
      try {
        if (key === 'mfg' && !isOwner && !isPurch) {
          const [resM, resCov] = await Promise.all([
            sb.from('manufacturing_orders').select(MFG_ORDERS_SAFE_COLS).order('id', { ascending: false }).limit(40),
            isAdmin ? sb.rpc('rpc_get_cost_overlay') : Promise.resolve({ data: null })
          ]);
          if (!resM.error) state.mfgOrders = resM.data || [];
          if (!resCov?.error && resCov?.data) applyCostOverlay(resCov.data);
          lazyLoaded.mfg = true;
          renderMfgOrdersTable();
        } else if (key === 'transfers' && !isOwner) {
          const { data, error } = await sb.from('transfers').select(TRANSFERS_SAFE_COLS).order('id', { ascending: false }).limit(40);
          if (!error) state.transfers = data || [];
          lazyLoaded.transfers = true;
          renderTransfersTables();
        } else if (key === 'adjustments' && isAdmin) {
          const { data, error } = await sb.from('stock_adjustments').select('*').order('id', { ascending: false }).limit(60);
          if (!error) state.stockAdjustments = data || [];
          lazyLoaded.adjustments = true;
          renderStockAdjustmentsTable();
        }
      } catch (e) { console.warn('Lazy load skipped:', key, e); }
    }

    // مفاتيح منع التكرار (Idempotency) وأقفال الضغط المزدوج
    let pendingInvReqId = null;
    let pendingVchReqId = null;
    let pendingCashTrfReqId = null;
    let pendingStockTrfReqId = null;
    let pendingMfgReqId = null;
    let pendingAdjReqId = null;
    const submitLocks = { inv: false, vch: false, cashTrf: false, stockTrf: false, mfg: false, badDebt: false, adj: false, opening: false };
    let cachedCancelledAudit = null;

    function genClientReqId() {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return window.crypto.randomUUID();
      }
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
      });
    }

    function applyCostOverlay(overlay) {
      if (!overlay || !overlay.allowed) return;
      if (Array.isArray(overlay.items) && state.items.length) {
        const iMap = new Map(overlay.items.map(x => [Number(x.id), x]));
        state.items.forEach(it => {
          const ov = iMap.get(Number(it.id));
          if (ov) {
            it.avg_cost_usd = Number(ov.avg_cost_usd || 0);
            if (Object.prototype.hasOwnProperty.call(ov, 'target_retail_margin_pct')) {
              it.target_retail_margin_pct = ov.target_retail_margin_pct;
            }
            if (Object.prototype.hasOwnProperty.call(ov, 'target_wholesale_margin_pct')) {
              it.target_wholesale_margin_pct = ov.target_wholesale_margin_pct;
            }
          }
        });
      }
      if (Array.isArray(overlay.branch_stock) && state.branchStock.length) {
        const bMap = new Map(overlay.branch_stock.map(x => [`${x.branch_id}_${x.item_id}`, Number(x.avg_cost_usd || 0)]));
        state.branchStock.forEach(bs => {
          const k = `${bs.branch_id}_${bs.item_id}`;
          if (bMap.has(k)) bs.avg_cost_usd = bMap.get(k);
        });
      }
      if (Array.isArray(overlay.mfg_orders) && state.mfgOrders.length) {
        const mMap = new Map(overlay.mfg_orders.map(x => [Number(x.id), x]));
        state.mfgOrders.forEach(m => {
          const c = mMap.get(Number(m.id));
          if (c) {
            m.unit_cost_usd = Number(c.unit_cost_usd || 0);
            m.total_cost_usd = Number(c.total_cost_usd || 0);
          }
        });
      }
    }
    let sysStatusPollTimer = null;
    let sysStatusWatcherAttached = false;

    let sb = null;
    let currentUser = null;
    let userProfile = null;
    let pendingCompanyLogo = '';

    let state = {
      settings: { exchange_rate: 15000, rounding_step: 100, wholesale_rounding_step: 100, rounding_mode: 'nearest', lock_date: null, allow_negative_cash: false, auto_revalue_fx: false },
      branches: [],
      profiles: [],
      cashboxes: [],
      categories: [],
      units: [],
      items: [],
      branchStock: [],
      parties: [],
      partyBalances: new Map(),
      accounts: [],
      invoices: [],
      mfgOrders: [],
      transfers: [],
      stockAdjustments: [],
      priceListSnapshots: {}
    };

    // Active drafts & lines
    let invLines = [];
    let invEditLineIdx = null;
    let invLineInputMode = 'qty';
    let invTotalCalcTarget = 'qty'; // 'qty' | 'price'
    let invNotebookMode = false;
    let mfgInputs = [];
    let trfLines = [];
    let adjLines = [];
    let adjEditLineIdx = null;

    // Cached server report responses
    // Shared cross-module state (hoisted to Core Module 1 — v92)
    const lastPurchaseCostMap = new Map();   // itemId -> { costUsd, date }
    let lastPurchaseCostFetchedAt = 0;
    let pricingInvoiceFilterIds = null;      // Set<number> | null
    let pricingInvoiceFilterLabel = '';
    const DEFAULT_OWNER_PERMS = {
      exec_summary: true,
      show_profit: true,
      show_purchases: true,
      wholesale_list: true,
      branch_prices: true,
      price_audit: true,
      liquidity: true,
      low_stock: true
    };

    let cachedDashboardSummary = null;
    let cachedTrialBalance = null;
    let cachedIncomeStmt = null;
    let cachedBalanceSheet = null;
    let cachedFinancialAnalytics = null;
    let cachedPartnersData = null;
    let cachedJournalEntries = [];
    let cachedCashboxStmt = null;
    let cachedCashboxExpenses = null;
    let cachedPartyStmt = null;
    let cachedAccountStmt = null;
    let cachedStockAsOf = null;
    let cachedLowStockReport = null;
    let cachedOwnerCockpit = null;
    let cachedOwnerExecSummary = null;
    let cachedSalesPriceAudit = null;
    let cachedOwnerLiquidity = null;
    let lastFilteredPriceAuditRows = [];
    let lastFilteredLowStockRows = [];
    let cachedItemMovement = null;
    let invoiceHistoryRows = [];
    let lastFilteredInvoiceHistoryRows = [];
    let lastFilteredStockRows = [];
    let lastFinancialReportSnapshot = null;

    const fmt = (n, dec = 3) => Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: dec });
    const roundSypByTier = (amount, tier = 'retail') => {
      const val = Number(amount || 0);
      const isWh = tier === 'wholesale';
      const step = Math.max(1, Number(isWh
        ? (state.settings?.wholesale_rounding_step || state.settings?.rounding_step || 1)
        : (state.settings?.rounding_step || 1)));
      if (step <= 1) return Math.round(val);
      const mode = String(state.settings?.rounding_mode || 'nearest').toLowerCase();
      if (mode === 'up') {
        return Math.ceil(Math.max(0, val - 1.0) / step) * step;
      }
      if (mode === 'down') {
        return Math.floor((val + 1.0) / step) * step;
      }
      return Math.round(val / step) * step;
    };
    const roundSyp = (amount) => roundSypByTier(amount, 'retail');
    const fmtSypText = (val, dec = 0) => {
      const n = Number(val || 0);
      return `\u2067\u2066${n < 0 ? '-' : ''}${fmt(Math.abs(n), dec)}\u2069 ل.س\u2069`;
    };
    const fmtSypHtml = (val, dec = 0) => {
      const n = Number(val || 0);
      return `<span class="amt-nowrap"><span class="num">${n < 0 ? '-' : ''}${fmt(Math.abs(n), dec)}</span><span class="curr-u">ل.س</span></span>`;
    };
    const fmtUsdHtml = (val, dec = 3) => {
      const n = Number(val || 0);
      return `<span class="amt-nowrap num">${n < 0 ? '-' : ''}<span class="curr-u-usd">$</span>${fmt(Math.abs(n), dec)}</span>`;
    };
    const fmtAmtHtml = (val, curr = 'SYP', dec = null) => {
      const n = Number(val || 0);
      const d = dec !== null ? dec : (curr === 'SYP' ? 0 : 3);
      if (curr === 'SYP') return fmtSypHtml(n, d);
      return fmtUsdHtml(n, d);
    };
    const fmtMoney = (usdVal, curr = 'USD', rate = null) => {
      const r = Math.max(1, Number(rate || state.settings?.exchange_rate || 15000));
      const v = Number(usdVal || 0);
      if (curr === 'SYP') {
        const syp = roundSyp(v * r);
        return fmtSypText(syp, 0);
      }
      return `${v < 0 ? '-' : ''}$${fmt(Math.abs(v), 3)}`;
    };

    function getCompanyProfile() {
      let local = {};
      try { local = JSON.parse(localStorage.getItem('pos_smart_company_profile') || '{}') || {}; } catch {}
      const s = state.settings || {};
      const pick = (dbVal, locVal, fallback = '') => {
        if (dbVal !== undefined && dbVal !== null && String(dbVal).trim() !== '') return String(dbVal).trim();
        if (locVal !== undefined && locVal !== null && String(locVal).trim() !== '') return String(locVal).trim();
        return fallback;
      };
      return {
        name: pick(s.company_name, local.company_name, DEFAULT_COMPANY_NAME),
        address: pick(s.company_address, local.company_address, ''),
        phone: pick(s.company_phone, local.company_phone, ''),
        cr_no: pick(s.company_cr_no, local.company_cr_no, ''),
        tax_no: pick(s.company_tax_no, local.company_tax_no, ''),
        logo: pick(s.company_logo, local.company_logo, ''),
        footer: pick(s.company_footer, local.company_footer, '')
      };
    }
    function getCompanyName() { return getCompanyProfile().name; }

    function openAppDialog({ title = 'تأكيد', message = '', requireInput = false, optionalInput = false, showDate = false, defaultDate = '', minDate = '', dateLabel = 'تاريخ القيد العكسي (افتراضياً اليوم)', placeholder = 'اكتب السبب...', okText = 'تأكيد', okClass = 'btn-danger' }) {
      return new Promise((resolve) => {
        const backdrop = document.getElementById('custom-modal-backdrop');
        const titleEl = document.getElementById('cmodal-title');
        const msgEl = document.getElementById('cmodal-msg');
        const inputWrap = document.getElementById('cmodal-input-wrap');
        const inputEl = document.getElementById('cmodal-input');
        const dateWrap = document.getElementById('cmodal-date-wrap');
        const dateEl = document.getElementById('cmodal-date');
        const okBtn = document.getElementById('cmodal-ok-btn');
        const cancelBtn = document.getElementById('cmodal-cancel-btn');

        titleEl.textContent = title;
        msgEl.textContent = message;
        okBtn.textContent = okText;
        okBtn.className = `${okClass} btn-sm`;
        const showInput = requireInput || optionalInput;
        inputWrap.classList.toggle('hidden', !showInput);
        inputEl.value = '';
        inputEl.placeholder = placeholder;
        dateWrap.classList.toggle('hidden', !showDate);
        const dateLblEl = document.getElementById('cmodal-date-lbl');
        if (dateLblEl) dateLblEl.textContent = dateLabel;
        if (showDate) {
          dateEl.value = defaultDate || getLocalIsoDate(new Date().toISOString());
          if (minDate) dateEl.min = minDate; else dateEl.removeAttribute('min');
        }
        backdrop.classList.remove('hidden');
        if (showInput) setTimeout(() => inputEl.focus(), 40);

        const cleanup = (res) => {
          backdrop.classList.add('hidden');
          okBtn.removeEventListener('click', onOk);
          cancelBtn.removeEventListener('click', onCancel);
          resolve(res);
        };
        const onOk = () => {
          if (showInput) {
            const val = inputEl.value.trim();
            if (requireInput && !val) { toast('يرجى إدخال السبب أولاً', 'error'); inputEl.focus(); return; }
            cleanup(showDate ? { reason: val, date: dateEl.value || null } : val);
          } else cleanup(true);
        };
        const onCancel = () => cleanup(showInput ? null : false);
        okBtn.addEventListener('click', onOk);
        cancelBtn.addEventListener('click', onCancel);
      });
    }
    async function uiConfirm(msg, title = 'تأكيد', okText = 'تأكيد') {
      return openAppDialog({ title, message: msg, requireInput: false, okText, okClass: 'btn-danger' });
    }
    async function uiPrompt(msg, title = 'إدخال بيانات', okText = 'تأكيد', placeholder = 'اكتب هنا...', okClass = 'btn-danger') {
      if (msg && typeof msg === 'object') {
        const req = msg.requireInput === true;
        return openAppDialog({
          title: msg.title || 'إدخال بيانات',
          message: msg.message || msg.text || '',
          requireInput: req,
          optionalInput: !req,
          placeholder: msg.placeholder || 'اكتب هنا...',
          okText: msg.okText || 'تأكيد',
          okClass: msg.okClass || 'btn-danger'
        });
      }
      return openAppDialog({ title, message: msg, requireInput: false, optionalInput: true, placeholder, okText, okClass });
    }
    async function uiPromptReason(msg, title = 'إدخال السبب', placeholder = 'اكتب السبب...', okText = 'تأكيد') {
      return openAppDialog({ title, message: msg, requireInput: true, placeholder, okText, okClass: 'btn-primary' });
    }
    async function uiPromptReversal(msg, title = 'تأكيد القيد العكسي', minDate = '') {
      const isAdmin = userProfile?.role === 'admin';
      const today = getLocalIsoDate(new Date().toISOString());
      return openAppDialog({
        title: isAdmin ? title : 'تأكيد الإلغاء',
        message: msg,
        requireInput: true,
        showDate: isAdmin,
        defaultDate: today,
        minDate: minDate || '',
        placeholder: isAdmin ? 'اكتب سبب الإلغاء العكسي...' : 'اكتب سبب الإلغاء...',
        okText: isAdmin ? 'تنفيذ القيد العكسي' : 'تأكيد الإلغاء',
        okClass: 'btn-danger'
      });
    }

    const TOAST_ICONS_SVG = {
      success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
      warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };

    // v89: Central Arabic Error Humanizer — translates all raw English Supabase/PostgreSQL/Auth/Network errors
    function translateSystemErrorToArabic(rawInput) {
      const orig = String(rawInput === null || rawInput === undefined ? '' : (rawInput?.message || rawInput)).trim();
      if (!orig) return '';

      // Split optional Arabic prefix like "خطأ: ..." or "فشل تسجيل الدخول: ..."
      const prefMatch = orig.match(/^([\u0600-\u06FF\s\(\)«»\-]{2,45}):\s*(.+)$/s);
      const arPrefix = prefMatch ? prefMatch[1].trim() : '';
      const core = prefMatch ? prefMatch[2].trim() : orig;
      const low = core.toLowerCase();

      const rules = [
        // 1) Auth / Login / Session
        [/invalid login credentials|invalid_credentials/, 'اسم المستخدم أو كلمة المرور غير صحيحة'],
        [/user is banned|banned_until|user_banned/, 'هذا الحساب موقوف حالياً؛ تواصل مع المحاسب الرئيسي'],
        [/email not confirmed/, 'الحساب غير مفعّل بعد؛ تواصل مع المحاسب الرئيسي'],
        [/jwt expired|invalid jwt|token is expired|session_not_found|auth session missing|invalid refresh token|refresh token not found|not authenticated/, 'انتهت صلاحية الجلسة — يرجى تحديث الصفحة أو تسجيل الدخول مجدداً'],
        [/new password should be different|same_password/, 'كلمة المرور الجديدة يجب أن تختلف عن كلمة المرور الحالية'],
        [/password should be at least|weak_password|password is too short/, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'],
        [/too many requests|rate limit|over_request_rate_limit|for security purposes, you can only request this/, 'عدد المحاولات كثير خلال وقت قصير — انتظر بضع ثوانٍ ثم أعد المحاولة'],
        [/user already registered|already been registered|email_exists/, 'اسم المستخدم أو البريد مسجّل مسبقاً لحساب آخر'],

        // 2) Network / Connectivity / Timeouts / Server 5xx
        [/failed to fetch|networkerror|network request failed|load failed|err_internet_disconnected|err_name_not_resolved|unable to reach the server/, 'تعذّر الاتصال بالخادم — تحقق من اتصال الإنترنت ثم أعد المحاولة'],
        [/statement timeout|canceling statement|timed out|timeout|deadline exceeded/, 'استغرق الاتصال وقتاً أطول من المعتاد — أعد المحاولة بعد قليل'],
        [/aborterror|the operation was aborted|signal is aborted/, 'تم إلغاء الطلب مؤقتاً — أعد المحاولة'],
        [/bad gateway|service unavailable|gateway timeout|\b502\b|\b503\b|\b504\b/, 'الخادم مشغول مؤقتاً — أعد المحاولة بعد لحظات'],
        [/deadlock detected|could not serialize access/, 'تزامنت عمليتان في اللحظة نفسها — أعد المحاولة الآن'],

        // 3) Database Unique Constraints (23505)
        [/items_name_key/, 'اسم المادة مسجّل مسبقاً — افتح «دليل المواد» واضغط «تعديل» عليها'],
        [/items_sku_key/, 'رمز المادة مسجّل مسبقاً لمادة أخرى'],
        [/categories_name_key/, 'يوجد صنف مسجّل مسبقاً بهذا الاسم'],
        [/units_name_key/, 'توجد وحدة قياس مسجّلة مسبقاً بهذا الاسم'],
        [/uq_parties_type_branch_name|parties_party_type_name_key/, 'هذا الاسم مسجّل مسبقاً في نفس الفرع — ابحث عن البطاقة الموجودة بدلاً من التكرار'],
        [/accounts_code_key/, 'رمز الحساب مستخدم مسبقاً في شجرة الحسابات'],
        [/branches_name_key|branches_code_key/, 'اسم الفرع أو رمزه مسجّل مسبقاً'],
        [/user_profiles_username_key/, 'اسم المستخدم مسجّل مسبقاً لحساب آخر'],
        [/uq_stock_req_items_req_item/, 'المادة مكررة داخل نفس الطلبية'],
        [/client_request_id|uq_invoices_client_req|uq_vouchers_client_req|uq_transfers_client_req|uq_mfg_orders_client_req/, 'تم ترحيل هذه العملية مسبقاً (حماية منع التكرار)'],
        [/duplicate key value|violates unique constraint/, 'هذه البيانات مسجّلة مسبقاً ولا يمكن تكرارها'],

        // 4) Database Foreign Key Constraints (23503)
        [/violates foreign key constraint|is still referenced/, 'لا يمكن إتمام العملية لارتباط هذا السجل بحركات أو بيانات مسجّلة أخرى'],

        // 5) Database Check & Not-Null Constraints (23514 / 23502)
        [/chk_branch_stock_qty_nonneg/, 'الكمية المطلوبة تتجاوز الرصيد المتوفر في المستودع'],
        [/chk_branch_stock_min_qty_nonneg/, 'الحد الأدنى يجب أن يكون صفراً أو أكبر'],
        [/chk_items_major_unit_factor/, 'معامل التحويل للوحدة الكبرى يجب أن يكون أكبر من الصفر'],
        [/price_currency_check|currency_check/, 'العملة المختارة غير صالحة (المسموح: ليرة سورية أو دولار فقط)'],
        [/exchange_rate_check/, 'سعر الصرف يجب أن يكون أكبر من الصفر'],
        [/qty_check|output_qty_check|requested_qty_check/, 'الكمية يجب أن تكون أكبر من الصفر'],
        [/amount_check|amount_usd_check|total_amount_usd_check/, 'المبلغ يجب أن يكون أكبر من الصفر'],
        [/unit_price_check|sale_price|wholesale_price|discount_nonneg|branch_max_disc_pct/, 'القيمة المدخلة للسعر أو الحسم غير صالحة'],
        [/diff_branches/, 'لا يمكن اختيار نفس الفرع كمُرسل ومُستلم معاً'],
        [/share_pct_check/, 'نسبة الشريك يجب أن تكون بين 0 و 100%'],
        [/violates check constraint/, 'القيم المدخلة غير صالحة أو خارج النطاق المسموح'],
        [/null value in column|violates not-null constraint/, 'يرجى تعبئة جميع الحقول الإلزامية قبل الحفظ'],
        [/invalid input syntax|numeric field overflow|value too long/, 'صيغة الرقم أو النص المدخل غير صالحة — يرجى مراجعة الحقول'],

        // 6) RLS / Permissions / Schema
        [/row-level security|permission denied|insufficient privilege/, 'عذراً، لا تملك صلاحية تنفيذ هذه العملية على هذا الحساب'],
        [/could not find the function|pgrst202|schema cache/, 'يتطلب التطبيق تحديث النسخة أو مزامنة قاعدة البيانات — حدّث الصفحة وأعد المحاولة'],
        [/unexpected token|json\.parse|syntaxerror/, 'تعذّر قراءة رد الخادم — أعد المحاولة بعد لحظات']
      ];

      for (const [rx, arText] of rules) {
        if (rx.test(low)) {
          // Preserve meaningful context prefixes (e.g. "فشل تسجيل الدخول" or "فشل التصنيع"), drop generic "خطأ"
          if (arPrefix && !/^خطأ(\s+في\s+\S+)?$/.test(arPrefix) && !arText.includes(arPrefix)) {
            return `${arPrefix}: ${arText}`;
          }
          return arText;
        }
      }

      // Catch-all fallback: if the core error contains NO Arabic letters and has a technical English sentence
      const hasArabicCore = /[\u0600-\u06FF]/.test(core);
      const hasEnglishSentence = /[A-Za-z]{3,}\s+[A-Za-z]{2,}/.test(core);
      if (!hasArabicCore && hasEnglishSentence) {
        try { console.warn('[POS SMART Technical Error]', orig); } catch {}
        return arPrefix && !/^خطأ$/.test(arPrefix)
          ? `${arPrefix}: تعذّر إتمام العملية حالياً — تحقق من البيانات والاتصال ثم أعد المحاولة`
          : 'تعذّر إتمام العملية حالياً — تحقق من البيانات والاتصال ثم أعد المحاولة';
      }

      return orig;
    }

    function toast(msg, type = 'info') {
      const box = document.getElementById('toast-container');
      if (!box) return;
      const safeType = ['success', 'error', 'warning', 'info'].includes(type) ? type : 'info';
      const finalMsg = safeType === 'error' ? translateSystemErrorToArabic(msg) : String(msg || '');
      // Keep max 3 active toasts to avoid cluttering small mobile screens
      while (box.children.length >= 3) {
        box.firstElementChild?.remove();
      }
      const el = document.createElement('div');
      el.className = `toast ${safeType}`;
      el.setAttribute('role', safeType === 'error' ? 'alert' : 'status');
      const icoSpan = document.createElement('span');
      icoSpan.className = 'toast-ico';
      icoSpan.innerHTML = TOAST_ICONS_SVG[safeType] || TOAST_ICONS_SVG.info;
      const txtSpan = document.createElement('span');
      txtSpan.className = 'toast-text';
      txtSpan.textContent = finalMsg;
      el.appendChild(icoSpan);
      el.appendChild(txtSpan);
      const dismiss = () => {
        if (el.dataset.dismissed) return;
        el.dataset.dismissed = '1';
        el.classList.add('is-hiding');
        setTimeout(() => el.remove(), 200);
      };
      el.addEventListener('click', dismiss);
      box.appendChild(el);
      const duration = safeType === 'error' ? 5200 : 3900;
      setTimeout(dismiss, duration);
      if (safeType === 'error' && userProfile && userProfile.role !== 'admin') {
        const s = String(finalMsg || '');
        if (s.includes('وضع الصيانة') || s.includes('حسابك موقوف')) {
          setTimeout(() => checkSystemLockStatus(false), 250);
        }
      }
    }

    // Theme controller defined early in pure ES5 above Login Screen (v95) — sync icons now that DOM is parsed
    if (typeof applyDarkModeUI === 'function') applyDarkModeUI(document.body.classList.contains('dark-mode'));

    function updateConnBadge(isOnline) {
      const dot = document.getElementById('conn-dot');
      const badge = document.getElementById('conn-status-badge');
      if (!dot) return;
      dot.className = isOnline ? 'dot-online' : 'dot-offline';
      const lbl = isOnline ? `متصل — ${APP_VERSION_LABEL}` : `غير متصل — ${APP_VERSION_LABEL}`;
      if (badge) {
        badge.title = lbl;
        badge.setAttribute('aria-label', lbl);
      }
    }
    window.addEventListener('online', async () => {
      updateConnBadge(true);
      toast('عاد الاتصال بالإنترنت', 'success');
      try {
        if (sb?.auth && typeof sb.auth.startAutoRefresh === 'function') sb.auth.startAutoRefresh();
        if (userProfile && !sessionExpiredLocked) {
          await ensureFreshSession(false);
          runSilentBackgroundSync(0);
        }
      } catch {}
    });
    window.addEventListener('offline', () => { updateConnBadge(false); toast('انقطع الاتصال — المسودات محفوظة محلياً', 'info'); });

    // =========================================================================
    // UNIFIED MINT SELECT BOTTOM SHEET CONTROLLER (v41)
    // =========================================================================
    let activeSelectSheetEl = null;
    let lastSelectSheetOpenAt = 0;
    let ssTouchStartX = 0;
    let ssTouchStartY = 0;
    let ssTouchTarget = null;
    const SS_CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';


    function arAlphaCompare(a, b) {
      const norm = (s) => String(s || '')
        .trim()
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/[\u064B-\u065F\u0670]/g, '');
      return norm(a).localeCompare(norm(b), 'ar', { numeric: true, sensitivity: 'base' });
    }

    function normalizeSelectSearchText(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/[ً-ٰٟ]/g, '')
        .trim();
    }

    function getSelectSheetTitle(sel) {
      if (!sel) return 'اختر من القائمة';
      const custom = sel.getAttribute('data-sheet-title') || sel.getAttribute('aria-label');
      if (custom && custom.trim()) return custom.trim();
      if (sel.id) {
        const linked = document.querySelector(`label[for="${CSS.escape(sel.id)}"]`);
        if (linked && linked.textContent.trim()) return linked.textContent.trim();
      }
      const parent = sel.parentElement;
      if (parent) {
        const lbl = parent.querySelector(':scope > label');
        if (lbl) {
          const clone = lbl.cloneNode(true);
          clone.querySelectorAll('.text-muted, .text-xs').forEach(n => n.remove());
          const cleaned = (clone.textContent || lbl.textContent || '').replace(/\s+/g, ' ').trim();
          if (cleaned) return cleaned;
        }
      }
      return 'اختر من القائمة';
    }

    function openSelectSheet(sel) {
      if (!sel || sel.disabled || sel.multiple || sel.hasAttribute('data-native-select')) return;
      const now = Date.now();
      if (activeSelectSheetEl === sel && (now - lastSelectSheetOpenAt) < 350) return;
      if (!sel.options || sel.options.length === 0) return;

      activeSelectSheetEl = sel;
      lastSelectSheetOpenAt = now;
      try { sel.blur(); } catch {}

      const backdrop = document.getElementById('select-sheet-backdrop');
      const titleEl = document.getElementById('select-sheet-title');
      const searchWrap = document.getElementById('select-sheet-search-wrap');
      const searchInp = document.getElementById('select-sheet-search');
      if (!backdrop || !titleEl) return;

      titleEl.textContent = getSelectSheetTitle(sel);
      const showSearch = sel.options.length >= 8;
      if (searchWrap) searchWrap.classList.toggle('hidden', !showSearch);
      if (searchInp) searchInp.value = '';

      renderSelectSheetOptions();
      backdrop.classList.remove('hidden');
      if (sel.id === 'vch-party' || sel.id === 'rep-party-select' || sel.id === 'inv-party') {
        ensurePartyBalancesFresh(false);
      }

      requestAnimationFrame(() => {
        const selectedBtn = document.querySelector('#select-sheet-list .select-sheet-opt.is-selected');
        if (selectedBtn) {
          try { selectedBtn.scrollIntoView({ block: 'nearest' }); } catch {}
        }
      });
    }

    function closeSelectSheet() {
      const backdrop = document.getElementById('select-sheet-backdrop');
      if (backdrop) backdrop.classList.add('hidden');
      activeSelectSheetEl = null;
    }

    function selectSheetPick(optIndex) {
      const sel = activeSelectSheetEl;
      if (!sel || !sel.options || optIndex < 0 || optIndex >= sel.options.length) {
        closeSelectSheet();
        return;
      }
      const opt = sel.options[optIndex];
      if (opt.disabled) return;
      const changed = sel.selectedIndex !== optIndex;
      sel.selectedIndex = optIndex;
      closeSelectSheet();
      if (changed) {
        sel.dispatchEvent(new Event('input', { bubbles: true }));
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    function renderSelectSheetOptions() {
      const sel = activeSelectSheetEl;
      const listEl = document.getElementById('select-sheet-list');
      if (!sel || !listEl) return;

      const rawQ = document.getElementById('select-sheet-search')?.value || '';
      const q = normalizeSelectSearchText(rawQ);
      const curIdx = sel.selectedIndex;
      const frag = document.createDocumentFragment();
      let renderedCount = 0;

      const makeOptBtn = (opt) => {
        if (opt.hidden) return null;
        const txt = (opt.textContent || opt.label || '').trim();
        if (q && !normalizeSelectSearchText(txt).includes(q)) return null;
        const idx = opt.index;
        const isSel = idx === curIdx;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'select-sheet-opt' + (isSel ? ' is-selected' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
        if (opt.disabled) btn.disabled = true;
        btn.innerHTML = `<span class="select-sheet-opt-text">${escapeHtmlText(txt)}</span><span class="select-sheet-check" aria-hidden="true">${SS_CHECK_SVG}</span>`;
        btn.addEventListener('click', () => selectSheetPick(idx));
        renderedCount++;
        return btn;
      };

      const children = Array.from(sel.children);
      if (children.some(c => c.tagName === 'OPTGROUP')) {
        children.forEach(node => {
          if (node.tagName === 'OPTGROUP') {
            if (node.hidden) return;
            const grpBtns = [];
            Array.from(node.children).forEach(o => {
              if (o.tagName === 'OPTION') {
                const b = makeOptBtn(o);
                if (b) grpBtns.push(b);
              }
            });
            if (grpBtns.length) {
              const hdr = document.createElement('div');
              hdr.className = 'select-sheet-group';
              hdr.textContent = node.label || '';
              frag.appendChild(hdr);
              grpBtns.forEach(b => frag.appendChild(b));
            }
          } else if (node.tagName === 'OPTION') {
            const b = makeOptBtn(node);
            if (b) frag.appendChild(b);
          }
        });
      } else {
        Array.from(sel.options).forEach(opt => {
          const b = makeOptBtn(opt);
          if (b) frag.appendChild(b);
        });
      }

      listEl.innerHTML = '';
      if (!renderedCount) {
        const empty = document.createElement('div');
        empty.className = 'select-sheet-empty';
        empty.textContent = 'لا توجد خيارات مطابقة للبحث';
        listEl.appendChild(empty);
      } else {
        listEl.appendChild(frag);
      }
    }

    function initUnifiedSelectSheet() {
      const getEligibleSelect = (t) => {
        if (!t || !t.closest) return null;
        const sel = t.closest('select');
        if (!sel || sel.disabled || sel.multiple || sel.hasAttribute('data-native-select')) return null;
        return sel;
      };

      // Passive touch tracking so vertical page scrolling is NEVER blocked
      document.addEventListener('touchstart', (e) => {
        const sel = getEligibleSelect(e.target);
        if (!sel || !e.touches || e.touches.length !== 1) { ssTouchTarget = null; return; }
        ssTouchTarget = sel;
        ssTouchStartX = e.touches[0].clientX;
        ssTouchStartY = e.touches[0].clientY;
      }, { capture: true, passive: true });

      document.addEventListener('touchend', (e) => {
        if (!ssTouchTarget) return;
        const sel = ssTouchTarget;
        ssTouchTarget = null;
        const t = e.changedTouches && e.changedTouches[0];
        if (!t) return;
        if (Math.abs(t.clientX - ssTouchStartX) < 10 && Math.abs(t.clientY - ssTouchStartY) < 10) {
          e.preventDefault();
          openSelectSheet(sel);
        }
      }, { capture: true });

      // Desktop & non-touch tap fallback
      document.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        const sel = getEligibleSelect(e.target);
        if (!sel) return;
        e.preventDefault();
        openSelectSheet(sel);
      }, true);

      document.addEventListener('click', (e) => {
        const sel = getEligibleSelect(e.target);
        if (!sel) return;
        e.preventDefault();
        openSelectSheet(sel);
      }, true);

      document.addEventListener('keydown', (e) => {
        const sel = getEligibleSelect(e.target);
        if (!sel) return;
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          openSelectSheet(sel);
        }
      }, true);
    }
    initUnifiedSelectSheet();


    function getLocalIsoDate(isoStr) {
      if (!isoStr) return '';
      const s = String(isoStr).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
      const d = new Date(s);
      if (isNaN(d.getTime())) return s.slice(0, 10);
      try {
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Damascus',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).formatToParts(d);
        const y = parts.find(p => p.type === 'year')?.value;
        const m = parts.find(p => p.type === 'month')?.value;
        const day = parts.find(p => p.type === 'day')?.value;
        if (y && m && day) return `${y}-${m}-${day}`;
      } catch {}
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }

    // Paginated PostgREST fetcher to prevent silent truncation at Supabase's 1,000-row cap
    async function fetchAllRows(buildQuery, pageSize = 1000) {
      const all = [];
      let from = 0;
      for (let page = 0; page < 50; page++) {
        const { data, error } = await buildQuery().range(from, from + pageSize - 1);
        if (error) return { data: all.length ? all : null, error };
        const rows = Array.isArray(data) ? data : [];
        all.push(...rows);
        if (rows.length < pageSize) break;
        from += pageSize;
      }
      return { data: all, error: null };
    }

    function getSyriaDateTimeParts(isoStr) {
      if (!isoStr) return null;
      const s = String(isoStr).trim();
      if (!s || /^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
      const d = new Date(s);
      if (isNaN(d.getTime())) return null;
      try {
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Damascus',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23'
        }).formatToParts(d);
        const y = parts.find(p => p.type === 'year')?.value;
        const mo = parts.find(p => p.type === 'month')?.value;
        const da = parts.find(p => p.type === 'day')?.value;
        let hr = parts.find(p => p.type === 'hour')?.value;
        const mn = parts.find(p => p.type === 'minute')?.value;
        if (hr === '24') hr = '00';
        if (y && mo && da && hr != null && mn != null) {
          return { date: `${y}-${mo}-${da}`, shortDate: `${mo}-${da}`, time: `${hr}:${mn}` };
        }
      } catch {}
      const pad = (n) => String(n).padStart(2, '0');
      const mo = pad(d.getMonth() + 1);
      const da = pad(d.getDate());
      return {
        date: `${d.getFullYear()}-${mo}-${da}`,
        shortDate: `${mo}-${da}`,
        time: `${pad(d.getHours())}:${pad(d.getMinutes())}`
      };
    }

    function formatStmtDateTime(isoStr) {
      if (!isoStr) return '-';
      const s = String(isoStr).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
      const p = getSyriaDateTimeParts(s);
      if (p) return `${p.date} ${p.time}`;
      return s.slice(0, 16).replace('T', ' ');
    }

    function formatDocDateTime(docDate, createdAt, opts = {}) {
      const asHtml = opts.html !== false;
      const rawDoc = String(docDate || '').trim().slice(0, 10);
      const p = getSyriaDateTimeParts(createdAt);
      if (!p) {
        const txt = rawDoc || '-';
        return asHtml ? escapeHtmlText(txt) : txt;
      }
      const dStr = rawDoc || p.date;
      if (dStr === p.date) {
        if (!asHtml) return `${dStr} ${p.time}`;
        return `<span class="dt-inline"><span class="dt-date">${escapeHtmlText(dStr)}</span><span class="dt-time">${p.time}</span></span>`;
      }
      if (!asHtml) return `${dStr} (${p.shortDate} ${p.time})`;
      return `<span class="dt-inline"><span class="dt-date">${escapeHtmlText(dStr)}</span><span class="dt-sub" title="وقت التسجيل بتوقيت سوريا (${p.date} ${p.time})">(${p.shortDate} ${p.time})</span></span>`;
    }

    function normalizeAsciiDigits(val) {
      return String(val ?? '')
        .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
        .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/٫/g, '.')
        .replace(/٬/g, '');
    }

    function parseFormattedNum(val) {
      if (val === null || val === undefined) return 0;
      const num = Number(normalizeAsciiDigits(val).replace(/,/g, '').trim());
      return Number.isFinite(num) ? num : 0;
    }

    function formatLiveCommaInput(el) {
      if (!el) return;
      const raw = normalizeAsciiDigits(el.value).replace(/[^\d.]/g, '');
      if (!raw) { el.value = ''; return; }
      const parts = raw.split('.');
      const intPart = parts[0].replace(/^0+(?=\d)/, '');
      const formattedInt = Number(intPart || 0).toLocaleString('en-US');
      el.value = parts.length > 1 ? `${formattedInt}.${parts.slice(1).join('')}` : formattedInt;
    }

    // =========================================================================
    // FRIENDLY NON-ACCOUNTANT TERMINOLOGY ENGINE (Branch / Purchasing / Owner)
    // Admin retains full professional accounting terminology & raw doc codes.
    // =========================================================================
    function isNonAdminFriendlyUI() {
      return Boolean(userProfile && userProfile.role !== 'admin');
    }

    function fmtFriendlyCurr(curr) {
      if (!isNonAdminFriendlyUI()) return curr || '';
      if (curr === 'SYP') return 'ل.س';
      if (curr === 'USD') return 'دولار';
      return curr || '';
    }

    function extractRealDocCode(docNo, memo) {
      const d = String(docNo || '').trim();
      const m = String(memo || '').trim();
      const codeRe = /\b(SL|SR|PU|PUR|PRR|PRT|PT|RP|PR|RC|PC|PY|VCH|TRF|MFG|CADJ|ADJ|JV|OPN|REV|FXR|DST|BD|EMP)-(\d+)\b/i;
      if (d && !/^JE-\d+$/i.test(d)) {
        const md = d.match(codeRe);
        if (md) return { prefix: md[1].toUpperCase(), num: md[2], raw: d };
      }
      const mm = m.match(codeRe);
      if (mm) return { prefix: mm[1].toUpperCase(), num: mm[2], raw: `${mm[1].toUpperCase()}-${mm[2]}` };
      const je = d.match(/^JE-(\d+)$/i) || m.match(/\bJE-(\d+)\b/i);
      if (je) return { prefix: 'JE', num: je[1], raw: `JE-${je[1]}` };
      return null;
    }

    function isPurchaseReturnHint(rawDoc = '', memo = '', hint = {}) {
      if (hint && hint.invoiceType === 'purchase_return') return true;
      if (hint && hint.invoiceType === 'purchase') return false;
      if (hint && hint.isPurchaseReturn === true) return true;
      if (hint && hint.isPurchaseReturn === false) return false;
      const joined = `${rawDoc || ''} ${memo || ''}`;
      if (/\b(?:PRR|PRT|PT|RP)-\d+\b/i.test(joined)) return true;
      if (/مرتجع\s*(?:شراء|مشتريات)|قبض\s+مرتجع|استرداد\s+نقدي/i.test(joined)) return true;
      return false;
    }

    function formatFriendlyDocNo(docNo, sourceType = '', memo = '', hint = {}) {
      const raw = String(docNo || '').trim() || '-';
      if (!isNonAdminFriendlyUI()) return raw;
      const code = extractRealDocCode(raw, memo);
      if (!code) return raw;
      const p = code.prefix;
      const n = code.num;
      const tag = `\u2066#${n}\u2069`;
      const m = String(memo || '');
      if (hint && hint.invoiceType) {
        if (hint.invoiceType === 'sale') return `مبيعات ${tag}`;
        if (hint.invoiceType === 'sale_return') return `مرتجع بيع ${tag}`;
        if (hint.invoiceType === 'purchase') return `شراء ${tag}`;
        if (hint.invoiceType === 'purchase_return') return `مرتجع شراء ${tag}`;
      }
      if (p === 'SL') return `مبيعات ${tag}`;
      if (p === 'SR') return `مرتجع بيع ${tag}`;
      if (p === 'PU' || p === 'PUR') return `شراء ${tag}`;
      if (p === 'PRR' || p === 'PRT' || p === 'PT' || p === 'RP') return `مرتجع شراء ${tag}`;
      if (p === 'PR') return isPurchaseReturnHint(raw, m, hint) ? `مرتجع شراء ${tag}` : `شراء ${tag}`;
      if (p === 'RC') return `قبض ${tag}`;
      if (p === 'PC') return `دفع عن زبون ${tag}`;
      if (p === 'PY') return `دفع ${tag}`;
      if (p === 'TRF') return `تحويل ${tag}`;
      if (p === 'MFG') return `تصنيع ${tag}`;
      if (p === 'JV') return `سند قيد ${tag}`;
      if (p === 'CADJ') return `تسوية صندوق ${tag}`;
      if (p === 'ADJ') return `تسوية ${tag}`;
      if (p === 'OPN') return `افتتاحي ${tag}`;
      if (p === 'REV') return `إلغاء ${tag}`;
      if (p === 'BD') return `دين معدوم ${tag}`;
      if (p === 'EMP') return `عامل ${tag}`;
      if (p === 'VCH') {
        if (/تصريف/.test(m)) return `تصريف ${tag}`;
        if (/قبض/.test(m)) return `قبض ${tag}`;
        return `صرف ${tag}`;
      }
      if (p === 'JE') {
        if (sourceType === 'opening') return `رصيد بداية ${tag}`;
        if (sourceType === 'reversal') return `إلغاء ${tag}`;
        if (sourceType === 'bad_debt') return `دين معدوم ${tag}`;
        return `حركة ${tag}`;
      }
      return raw;
    }

    function formatFriendlyMemo(memo, sourceType = '', docNo = '', context = 'cash', hint = {}) {
      const raw = String(memo || '').trim();
      if (!isNonAdminFriendlyUI()) return raw || '-';
      let s = raw;
      const prIsRet = isPurchaseReturnHint(docNo, raw, hint);

      // 1) Cashbox / Invoice / Return specific friendly rewrites
      s = s.replace(/قبض نقدي\s+SL-(\d+)/gi, 'فاتورة مبيعات نقدية (\u2066#$1\u2069)');
      s = s.replace(/رد نقدي\s+SR-(\d+)/gi, 'مرتجع مبيعات — رد نقدي (\u2066#$1\u2069)');
      s = s.replace(/دفع نقدي\s+(?:PU(?:R)?|PR)-(\d+)/gi, 'فاتورة مشتريات نقدية (\u2066#$1\u2069)');
      s = s.replace(/(?:رد نقدي|قبض مرتجع|قبض نقدي|استرداد نقدي)\s+(?:PRR|PRT|PT|RP|PR)-(\d+)/gi, 'مرتجع مشتريات — استرداد نقدي (\u2066#$1\u2069)');

      // 2) Party & Stock Invoice patterns
      s = s.replace(/(?:فاتورة بيع|مبيع آجل|مبيعات)\s+SL-(\d+)/gi, 'فاتورة مبيعات (\u2066#$1\u2069)');
      s = s.replace(/(?:فاتورة شراء|شراء آجل|مشتريات)\s+(?:PU(?:R)?|PR)-(\d+)/gi, 'فاتورة مشتريات (\u2066#$1\u2069)');
      s = s.replace(/مرتجع بيع\s+SR-(\d+)/gi, 'مرتجع مبيعات (\u2066#$1\u2069)');
      s = s.replace(/مرتجع شراء\s+(?:PRR|PRT|PT|RP|PR)-(\d+)/gi, 'مرتجع مشتريات (\u2066#$1\u2069)');

      // 3) Currency Exchange vouchers
      s = s.replace(/تصريف خارج\s+VCH-(\d+)/gi, 'تصريف عملة — صادر من الصندوق (\u2066#$1\u2069)');
      s = s.replace(/تصريف (?:داخل|وارد)\s+VCH-(\d+)/gi, 'تصريف عملة — وارد للصندوق (\u2066#$1\u2069)');
      s = s.replace(/تصريف خارج\b/g, 'تصريف عملة — صادر من الصندوق');
      s = s.replace(/تصريف (?:داخل|وارد)\b/g, 'تصريف عملة — وارد للصندوق');

      // 4) Transfers (cash vs stock)
      const trfWord = context === 'stock' ? 'تحويل بضاعة' : 'تحويل نقدي';
      s = s.replace(/تحويل صادر\s+TRF-(\d+)/gi, `${trfWord} صادر (\u2066#$1\u2069)`);
      s = s.replace(/تحويل وارد\s+TRF-(\d+)/gi, `${trfWord} وارد (\u2066#$1\u2069)`);
      s = s.replace(/رفض تحويل\s+TRF-(\d+)/gi, `إرجاع ${trfWord} مرفوض (\u2066#$1\u2069)`);
      s = s.replace(/إرسال تحويل\s+TRF-(\d+)/gi, `${trfWord} صادر (\u2066#$1\u2069)`);
      s = s.replace(/استلام تحويل\s+TRF-(\d+)/gi, `${trfWord} وارد (\u2066#$1\u2069)`);

      // 5) Manufacturing & Stock adjustments
      s = s.replace(/(?:إنتاج|سند تصنيع|تصنيع)\s+MFG-(\d+)/gi, 'إنتاج وتصنيع (\u2066#$1\u2069)');
      s = s.replace(/سحب (?:مواد )?للتصنيع\s+MFG-(\d+)/gi, 'سحب مواد للتصنيع (\u2066#$1\u2069)');
      s = s.replace(/تسوية مخزنية\s+ADJ-(\d+)/gi, 'تسوية جرد (\u2066#$1\u2069)');

      // 6) Dual-currency receipts/payments: "قبض من أبو أحمد (ليرة) — RC-6"
      s = s.replace(/^قبض من\s+/g, 'سند قبض من ');
      s = s.replace(/^دفع عن\/إلى\s+/g, 'سند دفع عن/إلى ');
      s = s.replace(/^دفع (?:إلى|لـ)\s*/g, 'سند دفع إلى ');

      // 6.5) Strip accounting chart codes like [52100] for branch & purchasing users
      s = s.replace(/\[\d{4,6}\]\s*/g, '');

      // 7) Accounting jargon cleanup
      s = s.replace(/قيد عكسي\s*(?:لـ|ل)?/g, 'إلغاء حركة ');
      s = s.replace(/عكس قيد\s*(?:لـ|ل)?/g, 'إلغاء حركة ');
      s = s.replace(/رصيد افتتاحي أول المدة/g, 'رصيد بداية المدة');
      s = s.replace(/رصيد افتتاحي/g, 'رصيد بداية المدة');

      // 8) Replace leading raw doc codes cleanly without awkward outer parentheses
      s = s.replace(/^SL-(\d+)\b/i, 'فاتورة مبيعات (\u2066#$1\u2069)');
      s = s.replace(/^SR-(\d+)\b/i, 'مرتجع مبيعات (\u2066#$1\u2069)');
      s = s.replace(/^PU(?:R)?-(\d+)\b/i, 'فاتورة مشتريات (\u2066#$1\u2069)');
      s = s.replace(/^(?:PRR|PRT|PT|RP)-(\d+)\b/i, 'مرتجع مشتريات (\u2066#$1\u2069)');
      s = s.replace(/^PR-(\d+)\b/i, prIsRet ? 'مرتجع مشتريات (\u2066#$1\u2069)' : 'فاتورة مشتريات (\u2066#$1\u2069)');

      // 8.5) Replace any remaining raw English prefixes in middle of text
      s = s.replace(/(?:\s*[—–-]\s*)?\bSL-(\d+)\b/gi, ' (فاتورة مبيعات \u2066#$1\u2069)');
      s = s.replace(/(?:\s*[—–-]\s*)?\bSR-(\d+)\b/gi, ' (مرتجع مبيعات \u2066#$1\u2069)');
      s = s.replace(/(?:\s*[—–-]\s*)?\bPU(?:R)?-(\d+)\b/gi, ' (فاتورة مشتريات \u2066#$1\u2069)');
      s = s.replace(/(?:\s*[—–-]\s*)?\b(?:PRR|PRT|PT|RP)-(\d+)\b/gi, ' (مرتجع مشتريات \u2066#$1\u2069)');
      s = s.replace(/(?:\s*[—–-]\s*)?\bPR-(\d+)\b/gi, prIsRet ? ' (مرتجع مشتريات \u2066#$1\u2069)' : ' (فاتورة مشتريات \u2066#$1\u2069)');
      s = s.replace(/(?:\s*[—–-]\s*)?\b(?:VCH|RC|PC|PY|TRF|MFG|ADJ|OPN|REV|JE|BD|EMP)-(\d+)\b/gi, ' (\u2066#$1\u2069)');

      // 9) Friendly currency units inside text
      s = s.replace(/\bSYP\b/g, 'ل.س').replace(/\bUSD\b/g, 'دولار');

      // Normalize whitespace
      s = s.replace(/\s{2,}/g, ' ').trim();
      if (!s) {
        const fb = {
          invoice: 'فاتورة',
          voucher: 'سند صندوق',
          transfer_send: `${trfWord} صادر`,
          transfer_receive: `${trfWord} وارد`,
          transfer_reject: `إرجاع ${trfWord}`,
          manufacturing: 'تصنيع وإنتاج',
          stock_adjustment: 'تسوية جرد',
          opening: 'رصيد بداية المدة',
          reversal: 'إلغاء حركة سابقة'
        };
        return fb[sourceType] || '-';
      }
      return s;
    }

    function getCashboxSourceBadge(r) {
      const st = r.source_type || '';
      if (!isNonAdminFriendlyUI()) {
        const adminLabels = {
          invoice: '<span class="badge badge-success">فاتورة</span>',
          voucher: '<span class="badge badge-info">سند</span>',
          transfer_send: '<span class="badge badge-danger">تحويل صادر</span>',
          transfer_receive: '<span class="badge badge-success">تحويل وارد</span>',
          transfer_reject: '<span class="badge badge-warning">تحويل مرفوض</span>',
          opening: '<span class="badge badge-warning">افتتاحي</span>',
          adjusting_entry: '<span class="badge badge-warning">تسوية صندوق</span>',
          partner_tx: '<span class="badge badge-warning">حركة شريك</span>',
          payroll: '<span class="badge badge-info">رواتب وعمال</span>',
          reversal: '<span class="badge badge-gray">قيد عكسي</span>'
        };
        return adminLabels[st] || st;
      }
      const txt = `${r.doc_no || ''} ${r.memo || ''}`;
      if (st === 'invoice') {
        const isPurchRet = /\b(?:PRR|PRT|PT|RP)-\d+|مرتجع شراء|مرتجع مشتريات/i.test(txt)
          || (/\bPR-\d+/i.test(txt) && Number(r.amt_in || 0) > 0 && Number(r.amt_out || 0) === 0);
        if (/\bSR-\d+|مرتجع بيع|رد نقدي/i.test(txt) && !isPurchRet) return '<span class="badge badge-warning">مرتجع مبيعات</span>';
        if (isPurchRet) return '<span class="badge badge-warning">مرتجع مشتريات</span>';
        if (/\b(?:PU(?:R)?|PR)-\d+|شراء|دفع نقدي/i.test(txt)) return '<span class="badge badge-info">فاتورة مشتريات</span>';
        return '<span class="badge badge-success">فاتورة مبيعات</span>';
      }
      if (st === 'voucher') {
        if (/تصريف/.test(txt)) return '<span class="badge badge-info">تصريف عملة</span>';
        if (Number(r.amt_in || 0) > 0 || /\bRC-\d+|قبض/i.test(txt)) return '<span class="badge badge-success">سند قبض</span>';
        return '<span class="badge badge-danger">صرف / مصروف</span>';
      }
      if (st === 'transfer_send') return '<span class="badge badge-danger">تحويل صادر</span>';
      if (st === 'transfer_receive') return '<span class="badge badge-success">تحويل وارد</span>';
      if (st === 'transfer_reject') return '<span class="badge badge-warning">تحويل مرفوض</span>';
      if (st === 'opening') return '<span class="badge badge-warning">رصيد بداية</span>';
      if (st === 'reversal') return '<span class="badge badge-gray">إلغاء حركة</span>';
      if (st === 'adjusting_entry') return '<span class="badge badge-warning">تسوية جرد</span>';
      if (st === 'partner_tx') return '<span class="badge badge-warning">حركة شريك</span>';
      if (st === 'payroll') return '<span class="badge badge-info">رواتب وعمال</span>';
      return st;
    }

    function getItemMoveSourceBadgeText(r) {
      const st = r.source_type || '';
      if (!isNonAdminFriendlyUI()) {
        const adminLbl = { invoice: 'فاتورة', transfer_send: 'تحويل صادر', transfer_receive: 'تحويل وارد', transfer_reject: 'رفض تحويل', manufacturing: 'تصنيع', stock_adjustment: 'تسوية مخزنية', reversal: 'قيد عكسي' };
        return adminLbl[st] || st;
      }
      const txt = `${r.doc_no || ''} ${r.notes || ''}`;
      if (st === 'invoice') {
        const isPurchRet = /\b(?:PRR|PRT|PT|RP)-\d+|مرتجع شراء|مرتجع مشتريات/i.test(txt)
          || (/\bPR-\d+/i.test(txt) && Number(r.qty_out || 0) > 0 && Number(r.qty_in || 0) === 0);
        if (/\bSR-\d+|مرتجع بيع/i.test(txt)) return 'مرتجع مبيعات';
        if (isPurchRet) return 'مرتجع مشتريات';
        if (/\b(?:PU(?:R)?|PR)-\d+|شراء/i.test(txt)) return 'فاتورة مشتريات';
        if (/\bSL-\d+|بيع/i.test(txt)) return 'فاتورة مبيعات';
        return Number(r.qty_in || 0) > 0 ? 'إدخال فاتورة' : 'فاتورة مبيعات';
      }
      if (st === 'manufacturing') return Number(r.qty_in || 0) > 0 ? 'إنتاج تصنيع' : 'سحب للتصنيع';
      if (st === 'transfer_send') return 'تحويل صادر';
      if (st === 'transfer_receive') return 'تحويل وارد';
      if (st === 'transfer_reject') return 'تحويل مرفوض';
      if (st === 'stock_adjustment') return 'جرد / تسوية';
      if (st === 'reversal') return 'إلغاء حركة';
      return st;
    }

    function formatPartyDirLabel(v, partyType, currency) {
      const dec = currency === 'SYP' ? 0 : 3;
      const curTxt = fmtFriendlyCurr(currency);
      const val = Number(v || 0);
      if (partyType !== 'supplier') {
        if (Math.abs(val) < 0.01) return '0 (خالص)';
        return `${fmt(Math.abs(val), dec)} ${curTxt} (${val > 0 ? 'عليه' : 'له'})`;
      }
      if (!isNonAdminFriendlyUI()) {
        return Math.abs(val) < 0.01 ? '0 (متوازن)' : `${fmt(Math.abs(val), dec)} ${currency} (${val > 0 ? 'مدين / لنا' : 'دائن / علينا'})`;
      }
      if (Math.abs(val) < 0.01) return '0 (خالص)';
      return `${fmt(Math.abs(val), dec)} ${curTxt} (${val > 0 ? 'لنا عنده' : 'له علينا'})`;
    }

        function formatNumForInput(n, dec = 3) {
      if (!n && n !== 0) return '';
      return Number(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: dec });
    }

    // =========================================================================
    // DRAFTS MANAGEMENT (INVOICES / TRANSFERS / ADJUSTMENTS)
    // =========================================================================
    const INV_TYPES = ['sale', 'purchase', 'sale_return', 'purchase_return'];
    let currentInvTypeKey = 'sale';
    let invDraftsByType = {
      sale: { currency: 'SYP', priceTier: 'retail', partyId: '', discount: 0, paidSyp: 0, paidUsd: 0, returnReason: '', notes: '', lines: [] },
      purchase: { currency: 'SYP', priceTier: 'retail', partyId: '', discount: 0, paidSyp: 0, paidUsd: 0, returnReason: '', notes: '', lines: [] },
      sale_return: { currency: 'SYP', priceTier: 'retail', partyId: '', discount: 0, paidSyp: 0, paidUsd: 0, returnReason: '', notes: '', lines: [] },
      purchase_return: { currency: 'SYP', priceTier: 'retail', partyId: '', discount: 0, paidSyp: 0, paidUsd: 0, returnReason: '', notes: '', lines: [] }
    };

    function getDraftStorageKey() { return `pos_smart_inv_drafts_${currentUser?.id || 'guest'}`; }
    function captureCurrentTypeDraft(typeKey = currentInvTypeKey) {
      if (!INV_TYPES.includes(typeKey)) return;
      invDraftsByType[typeKey] = {
        currency: document.getElementById('inv-currency')?.value || 'SYP',
        priceTier: document.getElementById('inv-price-tier')?.value || 'retail',
        partyId: document.getElementById('inv-party')?.value || '',
        discountMode: document.getElementById('inv-discount-mode')?.value || 'amount',
        discount: document.getElementById('inv-discount')?.value || '',
        paidSyp: document.getElementById('inv-paid-syp')?.value || '',
        paidUsd: document.getElementById('inv-paid-usd')?.value || '',
        paidUsdRate: document.getElementById('inv-paid-usd-rate')?.value || '',
        changeMode: invChangeManualMode || 'auto',
        changeSypInput: document.getElementById('inv-change-syp-input')?.value || '',
        changeUsdInput: document.getElementById('inv-change-usd-input')?.value || '',
        expSyp: document.getElementById('inv-exp-syp')?.value || '',
        expUsd: document.getElementById('inv-exp-usd')?.value || '',
        expAlloc: document.getElementById('inv-exp-alloc')?.value || 'value',
        cfSyp: document.getElementById('inv-cf-syp')?.value || '',
        cfUsd: document.getElementById('inv-cf-usd')?.value || '',
        cfNote: document.getElementById('inv-cf-note')?.value || '',
        returnReason: document.getElementById('inv-return-reason')?.value || '',
        notes: document.getElementById('inv-notes')?.value || '',
        notebookMode: Boolean(invNotebookMode),
        lines: invLines.map(x => ({ ...x }))
      };
    }
    function resetInvoiceFormToDefaults(typeKey = currentInvTypeKey) {
      invEditLineIdx = null;
      invLineInputMode = 'qty';
      invTotalCalcTarget = 'qty';
      invNotebookMode = false;
      invChangeManualMode = 'auto';
      if (typeof syncInvEditButtonUI === 'function') syncInvEditButtonUI();
      if (typeof syncInvNotebookModeUI === 'function') syncInvNotebookModeUI();
      pendingInvReqId = null;
      invLines = [];
      clearInvoiceDraft(typeKey);
      ['inv-party-search', 'inv-item-qty', 'inv-item-line-total', 'inv-discount', 'inv-paid-syp', 'inv-paid-usd', 'inv-change-syp-input', 'inv-change-usd-input', 'inv-exp-syp', 'inv-exp-usd', 'inv-cf-syp', 'inv-cf-usd', 'inv-cf-note', 'inv-return-reason', 'inv-notes'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
      });
      const payRateResetEl = document.getElementById('inv-paid-usd-rate');
      if (payRateResetEl) payRateResetEl.value = state.settings?.exchange_rate || 15000;
      const chgEl = document.getElementById('inv-change-syp');
      if (chgEl) chgEl.value = 0;
      const chgUsdEl = document.getElementById('inv-change-usd');
      if (chgUsdEl) chgUsdEl.value = 0;
      const selItemEl = document.getElementById('inv-item-select');
      if (selItemEl) selItemEl.value = '';
      if (typeof closeInvPickerResults === 'function') closeInvPickerResults();
      if (typeof invActiveCatId !== 'undefined') invActiveCatId = 'all';
      const expAllocEl = document.getElementById('inv-exp-alloc');
      if (expAllocEl) expAllocEl.value = 'value';
      if (typeof setInvDiscountMode === 'function') setInvDiscountMode('amount', { silent: true });
      if (typeof togglePurchaseExpensesBox === 'function') togglePurchaseExpensesBox(false);
      if (typeof toggleCustomerFreightBox === 'function') toggleCustomerFreightBox(false);
      if (String(typeKey || '').startsWith('sale')) {
        const currEl = document.getElementById('inv-currency');
        if (currEl) currEl.value = 'SYP';
      }
      filterInvParties();
      filterInvItems();
      const partyEl = document.getElementById('inv-party');
      if (partyEl) partyEl.value = '';
      setInvoicePriceTier('retail', { silent: true, skipReprice: true, skipSave: true });
      onInvoiceCurrencyChange();
      renderInvoiceLines();
      updateInvoiceHeaderSummary();
    }
    function applyTypeDraftToForm(typeKey) {
      const d = invDraftsByType[typeKey] || { currency: 'SYP', priceTier: 'retail', partyId: '', discountMode: 'amount', discount: '', paidSyp: '', paidUsd: '', changeMode: 'auto', changeSypInput: '', changeUsdInput: '', expSyp: '', expUsd: '', expAlloc: 'value', returnReason: '', notes: '', lines: [] };
      const hasLines = Array.isArray(d.lines) && d.lines.length > 0;
      const partySearchEl = document.getElementById('inv-party-search');
      if (partySearchEl) partySearchEl.value = '';
      filterInvParties();
      filterInvItems();

      // في فاتورة البيع: إن لم تكن هناك مواد محفوظة في المسودة يُعاد الضبط دائماً على «مفرق» و«نقدي مباشر»
      if (typeKey === 'sale' && !hasLines) {
        resetInvoiceFormToDefaults(typeKey);
        return;
      }

      const activeTier = typeKey.startsWith('sale') ? (d.priceTier === 'wholesale' ? 'wholesale' : 'retail') : 'retail';
      const activeCurr = d.currency || 'SYP';
      invEditLineIdx = null;
      invNotebookMode = Boolean(d.notebookMode);
      invChangeManualMode = (typeKey === 'sale' && ['usd', 'syp'].includes(d.changeMode)) ? d.changeMode : 'auto';
      if (typeof syncInvEditButtonUI === 'function') syncInvEditButtonUI();
      if (typeof syncInvNotebookModeUI === 'function') syncInvNotebookModeUI();
      invLines = hasLines ? d.lines.map(x => ({ ...x })) : [];
      document.getElementById('inv-currency').value = activeCurr;
      setInvoicePriceTier(activeTier, { silent: true, skipReprice: true, skipSave: true });
      const canPct = typeKey === 'purchase' || typeKey === 'purchase_return';
      if (typeof setInvDiscountMode === 'function') setInvDiscountMode(canPct && d.discountMode === 'percent' ? 'percent' : 'amount', { silent: true });
      onInvoiceCurrencyChange();
      const partyEl = document.getElementById('inv-party');
      if (d.partyId && [...partyEl.options].some(o => o.value === String(d.partyId))) partyEl.value = String(d.partyId);
      else if (partyEl) partyEl.value = '';
      document.getElementById('inv-discount').value = d.discount || '';
      document.getElementById('inv-paid-syp').value = d.paidSyp || '';
      document.getElementById('inv-paid-usd').value = d.paidUsd || '';
      const payRateElDraft = document.getElementById('inv-paid-usd-rate');
      if (payRateElDraft) payRateElDraft.value = (Number(d.paidUsdRate || 0) > 0) ? d.paidUsdRate : (state.settings?.exchange_rate || 15000);
      const chgSypInp = document.getElementById('inv-change-syp-input');
      const chgUsdInp = document.getElementById('inv-change-usd-input');
      if (chgSypInp) chgSypInp.value = d.changeSypInput || '';
      if (chgUsdInp) chgUsdInp.value = d.changeUsdInput || '';
      const expSypEl = document.getElementById('inv-exp-syp');
      const expUsdEl = document.getElementById('inv-exp-usd');
      const expAllocEl = document.getElementById('inv-exp-alloc');
      if (expSypEl) expSypEl.value = typeKey === 'purchase' ? (d.expSyp || '') : '';
      if (expUsdEl) expUsdEl.value = typeKey === 'purchase' ? (d.expUsd || '') : '';
      if (expAllocEl) expAllocEl.value = d.expAlloc === 'qty' ? 'qty' : 'value';
      const hasExp = typeKey === 'purchase' && (parseFormattedNum(d.expSyp) > 0 || parseFormattedNum(d.expUsd) > 0);
      if (typeof togglePurchaseExpensesBox === 'function') togglePurchaseExpensesBox(hasExp);
      const cfSypEl = document.getElementById('inv-cf-syp');
      const cfUsdEl = document.getElementById('inv-cf-usd');
      const cfNoteEl = document.getElementById('inv-cf-note');
      if (cfSypEl) cfSypEl.value = typeKey === 'sale' ? (d.cfSyp || '') : '';
      if (cfUsdEl) cfUsdEl.value = typeKey === 'sale' ? (d.cfUsd || '') : '';
      if (cfNoteEl) cfNoteEl.value = typeKey === 'sale' ? (d.cfNote || '') : '';
      const hasCf = typeKey === 'sale' && (parseFormattedNum(d.cfSyp) > 0 || parseFormattedNum(d.cfUsd) > 0 || Boolean(String(d.cfNote || '').trim()));
      if (typeof toggleCustomerFreightBox === 'function') toggleCustomerFreightBox(hasCf);
      document.getElementById('inv-return-reason').value = d.returnReason || '';
      document.getElementById('inv-notes').value = d.notes || '';
      renderInvoiceLines();
    }
    function saveInvoiceDraft() {
      captureCurrentTypeDraft(currentInvTypeKey);
      localStorage.setItem(getDraftStorageKey(), JSON.stringify(invDraftsByType));
    }
    function clearInvoiceDraft(typeKey = currentInvTypeKey) {
      invDraftsByType[typeKey] = { currency: 'SYP', priceTier: 'retail', partyId: '', discount: '', paidSyp: '', paidUsd: '', returnReason: '', notes: '', notebookMode: false, lines: [] };
      localStorage.setItem(getDraftStorageKey(), JSON.stringify(invDraftsByType));
    }
    function restoreInvoiceDraft() {
      try {
        const raw = localStorage.getItem(getDraftStorageKey());
        if (!raw) return;
        const parsed = JSON.parse(raw);
        for (const t of INV_TYPES) {
          if (parsed?.[t]) invDraftsByType[t] = { ...invDraftsByType[t], ...parsed[t], lines: Array.isArray(parsed[t].lines) ? parsed[t].lines : [] };
        }
      } catch {}
    }
    async function discardCurrentInvoiceDraft() {
      const hasAny = invLines.length > 0
        || document.getElementById('inv-notes')?.value?.trim()
        || document.getElementById('inv-party')?.value
        || (document.getElementById('inv-price-tier')?.value === 'wholesale');
      if (!hasAny) { toast('الفاتورة فارغة بالفعل', 'info'); return; }
      if (!(await uiConfirm('هل أنت متأكد من حذف كامل الفاتورة وإعادة الضبط؟', 'حذف الفاتورة', 'حذف'))) return;
      resetInvoiceFormToDefaults(currentInvTypeKey);
      toast('تم حذف الفاتورة وإعادة الضبط بنجاح', 'success');
    }

    // =========================================================================
    // NAVIGATION & BACK HANDLER
    // =========================================================================
    let subScreenParentAction = null;
    let activeAdminReportCategory = 'acct';
    const ACCT_REPORT_PANELS = new Set(['rep-panel-accounts', 'rep-panel-journal', 'rep-panel-manual-je', 'rep-panel-adjusting', 'rep-panel-account-stmt']);

    // =========================================================================
    // MOBILE BROWSER BACK-BUTTON GUARD (Chrome Android User-Activation Safe)
    // =========================================================================
    let navGuardPrimed = false;
    let navGuardNeedsReprime = false;
    let navSeqCounter = 0;

    function pushNavHistory(tag = 'view') {
      try {
        navSeqCounter += 1;
        history.pushState({ posSmartApp: true, tag, seq: navSeqCounter }, '', '#' + tag);
        navGuardPrimed = true;
        navGuardNeedsReprime = false;
      } catch {}
    }

    function ensureNavGuardOnGesture() {
      if (document.getElementById('app-screen')?.classList.contains('hidden')) return;
      if (!navGuardPrimed || navGuardNeedsReprime) {
        pushNavHistory('app-guard');
      }
    }
    document.addEventListener('pointerdown', ensureNavGuardOnGesture, { capture: true, passive: true });
    document.addEventListener('keydown', ensureNavGuardOnGesture, { capture: true, passive: true });

    let currentSectionTitle = '';

    function setSubScreenTitle(text) {
      const el = document.getElementById('sub-screen-title');
      if (el && text) el.textContent = text;
    }

    function setSubScreenParent(label, fn) {
      subScreenParentAction = fn || null;
    }

    function goSubScreenParent() {
      if (typeof subScreenParentAction === 'function') subScreenParentAction();
    }

    function setActiveBottomNav(key) {
      document.querySelectorAll('.bnav-btn').forEach(btn => btn.classList.remove('active'));
      const role = userProfile?.role;
      if (role === 'admin') {
        const admMap = {
          home: 'bnav-adm-home',
          warehouses: 'bnav-adm-warehouses',
          cashbox: 'bnav-adm-cashbox',
          acct: 'bnav-adm-acct',
          reports: 'bnav-adm-reports'
        };
        const target = document.getElementById(admMap[key] || 'bnav-adm-home');
        if (target) target.classList.add('active');
      } else if (role === 'owner') {
        const ownMap = {
          home: 'bnav-own-home',
          exec: 'bnav-own-exec',
          liquidity: 'bnav-own-liquidity',
          audit: 'bnav-own-audit',
          low: 'bnav-own-low'
        };
        const target = document.getElementById(ownMap[key] || 'bnav-own-home');
        if (target) target.classList.add('active');
      } else if (role === 'purchasing') {
        const purchMap = {
          home: 'bnav-purch-home',
          invoices: 'bnav-purch-invoices',
          cashbox: 'bnav-purch-cashbox',
          low: 'bnav-purch-low',
          pricing: 'bnav-purch-pricing'
        };
        const target = document.getElementById(purchMap[key] || 'bnav-purch-home');
        if (target) target.classList.add('active');
      } else {
        const target = document.getElementById('bnav-' + key);
        if (target) target.classList.add('active');
      }
    }

    function renderHomeUI(skipPush = false) {
      document.querySelectorAll('.sec-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('sub-screen-bar').classList.add('hidden');
      setSubScreenParent(null, null);
      document.getElementById('home-dashboard').classList.remove('hidden');
      setActiveBottomNav('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('home');
    }

    function openSection(secId, titleText, skipPush = false) {
      const isAdmin = userProfile?.role === 'admin';
      document.getElementById('home-dashboard').classList.add('hidden');
      document.querySelectorAll('.sec-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('sub-screen-bar').classList.remove('hidden');
      currentSectionTitle = titleText;
      setSubScreenTitle(titleText);

      // Contextual parent back action for Admin sub-sections
      if (isAdmin && ['sec-cards', 'sec-pricing-hub', 'sec-invoices', 'sec-warehouse'].includes(secId)) {
        setSubScreenParent('↩️ المستودعات', () => openSection('sec-warehouses-hub', 'المستودعات'));
      } else if (isAdmin && secId === 'sec-cashbox') {
        setSubScreenParent('↩️ المحاسبة', () => openAdminReportsCategoryDirect('acct'));
      } else {
        setSubScreenParent(null, null);
      }

      if (isAdmin) {
        const admNavMap = {
          'sec-warehouses-hub': 'warehouses',
          'sec-cards': 'warehouses',
          'sec-pricing-hub': 'warehouses',
          'sec-invoices': 'warehouses',
          'sec-warehouse': 'warehouses',
          'sec-cashbox': 'cashbox',
          'sec-reports': 'reports'
        };
        setActiveBottomNav(admNavMap[secId] || 'home');
      } else if (userProfile?.role === 'purchasing') {
        const purchNavMap = {
          'sec-invoices': 'invoices',
          'sec-cashbox': 'cashbox',
          'sec-warehouse': 'low',
          'sec-pricing-hub': 'pricing'
        };
        setActiveBottomNav(purchNavMap[secId] || 'home');
      } else {
        const navMap = { 'sec-invoices': 'invoices', 'sec-cashbox': 'cashbox', 'sec-warehouse': 'warehouse', 'sec-reports': 'reports' };
        setActiveBottomNav(navMap[secId] || 'home');
      }

      if (secId === 'sec-invoices') {
        document.getElementById('inv-type').value = '';
        document.getElementById('inv-type-menu').classList.remove('hidden');
        document.getElementById('inv-editor-wrap').classList.add('hidden');
        document.getElementById('inv-history-wrap').classList.add('hidden');
      } else if (secId === 'sec-cashbox') {
        document.getElementById('cb-menu').classList.remove('hidden');
        document.getElementById('cb-detail-wrap').classList.add('hidden');
      } else if (secId === 'sec-cards') {
        document.getElementById('cards-hub-menu').classList.remove('hidden');
        document.getElementById('cards-detail-wrap').classList.add('hidden');
      } else if (secId === 'sec-pricing-hub') {
        document.getElementById('pricing-hub-menu').classList.remove('hidden');
        document.getElementById('pricing-detail-wrap').classList.add('hidden');
      } else if (secId === 'sec-settings') {
        settingsDirectRateFromHeader = false;
        document.getElementById('settings-detail-wrap')?.classList.add('hidden');
        document.querySelectorAll('#sec-settings .set-sub-panel').forEach(p => p.classList.add('hidden'));
        if (isAdmin) {
          document.getElementById('settings-hub-menu')?.classList.remove('hidden');
          document.getElementById('user-settings-hub')?.classList.add('hidden');
        } else {
          document.getElementById('settings-hub-menu')?.classList.add('hidden');
          document.getElementById('user-settings-hub')?.classList.remove('hidden');
        }
      } else if (secId === 'sec-warehouse') {
        whMenuMode = 'inventory';
        document.getElementById('wh-menu')?.classList.remove('hidden');
        document.getElementById('wh-ops-menu')?.classList.add('hidden');
        document.getElementById('wh-detail-wrap')?.classList.add('hidden');
      } else if (secId === 'sec-branches') {
        document.getElementById('branches-hub-menu').classList.remove('hidden');
        document.getElementById('branches-detail-wrap').classList.add('hidden');
        closeEditBranch();
        closeEditOwner();
      } else if (secId === 'sec-parties') {
        document.getElementById('parties-menu').classList.remove('hidden');
        document.getElementById('parties-detail-wrap').classList.add('hidden');
      } else if (secId === 'sec-partners') {
        if (!isAdmin) { renderHomeUI(true); return; }
        fetchPartnersDashboard();
      } else if (secId === 'sec-employees') {
        if (!['admin', 'branch', 'owner'].includes(userProfile?.role)) { renderHomeUI(true); return; }
        openEmployeesSection();
      } else if (secId === 'sec-reports') {
        if (isAdmin) {
          document.getElementById('rep-admin-hub').classList.remove('hidden');
          document.getElementById('rep-admin-acct-wrap').classList.add('hidden');
          document.getElementById('rep-admin-reports-wrap').classList.add('hidden');
          document.getElementById('rep-detail-wrap').classList.add('hidden');
        } else {
          document.getElementById('rep-admin-hub').classList.add('hidden');
          document.getElementById('rep-admin-acct-wrap').classList.add('hidden');
          document.getElementById('rep-admin-reports-wrap').classList.add('hidden');
          document.getElementById('rep-detail-wrap').classList.remove('hidden');
          document.getElementById('rep-shared-filter-card').classList.remove('hidden');
          document.querySelectorAll('#sec-reports .rep-sub-panel').forEach(p => p.classList.add('hidden'));
          document.getElementById('rep-panel-summary').classList.remove('hidden');
          fetchDashboardSummary();
        }
      }
      document.getElementById(secId).classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(secId);
    }

    function openVoucherKindForm(vType, titleText) {
      document.getElementById('vch-type').value = vType;
      const headings = { receipt: '📥 سند قبض جديد', payment: '📤 سند دفع / صرف جديد', exchange: '💱 سند تصريف عملة جديد' };
      document.getElementById('vch-form-heading').textContent = headings[vType] || 'سند مالي جديد';
      if (vType !== 'exchange') {
        syncVoucherModeOptions(vType);
        const modeEl = document.getElementById('vch-mode');
        if (modeEl) {
          if (userProfile?.role === 'branch' && vType === 'payment') modeEl.value = 'account';
          else if (userProfile?.role === 'purchasing' && vType === 'receipt') modeEl.value = 'account';
          else modeEl.value = 'party';
        }
      }
      resetPartyDualVoucherFields();
      ['vch-amount', 'vch-target-amount', 'vch-notes', 'v106-acc-fx-target'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
      });
      vchNotesAutoFilled = false;
      vchAccFxAnchor = 'rate';
      const accRateInp = document.getElementById('v106-acc-fx-rate');
      if (accRateInp) accRateInp.value = String(Math.max(1, Number(state.settings?.exchange_rate || 15000)));
      document.getElementById('vch-notes')?.classList.remove('v108-note-err');
      onVoucherTypeChange();
      renderVoucherQuickNotes();
      syncVoucherAccFxUI({ source: 'open' });
      openCashboxSubPanel('cb-vouchers', titleText);
      if (vType !== 'exchange') ensurePartyBalancesFresh(false);
    }
    function openCashboxSubPanel(panelId, titleText, skipPush = false) {
      document.getElementById('cb-menu').classList.add('hidden');
      document.getElementById('cb-detail-wrap').classList.remove('hidden');
      setSubScreenTitle(titleText);
      document.querySelectorAll('#sec-cashbox .sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(panelId).classList.remove('hidden');
      if (panelId === 'cb-statement') fetchCashboxStatement();
      else if (panelId === 'cb-expenses') { populateCashboxExpensesAccountFilter(); fetchCashboxExpensesStatement(); }
      else if (panelId === 'cb-transfers') { renderTransfersTables(); ensureLazyLoaded('transfers'); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }
    function backToCashboxMenu() {
      document.getElementById('cb-detail-wrap').classList.add('hidden');
      document.getElementById('cb-menu').classList.remove('hidden');
      setSubScreenTitle(currentSectionTitle || 'الصندوق والسندات');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    let itemEditReturnToCatalog = false;

    function openAddNewItemPanel(returnToCatalog = false) {
      itemEditReturnToCatalog = Boolean(returnToCatalog);
      resetItemForm();
      if (document.getElementById('sec-cards')?.classList.contains('hidden')) {
        openSection('sec-cards', 'بطاقات التأسيس', true);
      }
      openCardSubPanel('card-sub-items', 'إضافة مادة جديدة');
    }

    function openCardSubPanel(panelId, titleText, skipPush = false) {
      if (panelId === 'card-sub-pricing') { openPricingQuickPanel(skipPush); return; }
      document.getElementById('cards-hub-menu').classList.add('hidden');
      document.getElementById('cards-detail-wrap').classList.remove('hidden');
      setSubScreenTitle(titleText);
      document.querySelectorAll('#sec-cards .card-sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(panelId)?.classList.remove('hidden');
      if (panelId === 'card-sub-items-list') renderCardsItemsCatalog();
      else if (panelId === 'card-sub-categories' || panelId === 'card-sub-units') renderCategoriesAndUnitsTables();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }
    function backToCardsHubMenu() {
      itemEditReturnToCatalog = false;
      resetItemForm();
      resetCategoryForm();
      resetUnitForm();
      document.getElementById('cards-detail-wrap').classList.add('hidden');
      document.getElementById('cards-hub-menu').classList.remove('hidden');
      setSubScreenTitle(currentSectionTitle || 'بطاقات التأسيس');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openPricingQuickPanel(skipPush = false, keepInvoiceFilter = false) {
      if (!keepInvoiceFilter) {
        pricingInvoiceFilterIds = null;
        pricingInvoiceFilterLabel = '';
      }
      if (document.getElementById('sec-pricing-hub')?.classList.contains('hidden')) {
        openSection('sec-pricing-hub', 'التسعير والنشرات', true);
      }
      document.getElementById('pricing-hub-menu')?.classList.add('hidden');
      document.getElementById('pricing-detail-wrap')?.classList.remove('hidden');
      document.querySelectorAll('#sec-pricing-hub .pricing-sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('card-sub-pricing')?.classList.remove('hidden');
      setSubScreenTitle('تعديل الأسعار السريع');
      openPricingReviewWorkbench();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('card-sub-pricing');
    }
    function backToPricingHubMenu() {
      pricingInvoiceFilterIds = null;
      pricingInvoiceFilterLabel = '';
      document.getElementById('pricing-detail-wrap')?.classList.add('hidden');
      document.getElementById('pricing-hub-menu')?.classList.remove('hidden');
      setSubScreenTitle('التسعير والنشرات');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    let settingsDirectRateFromHeader = false;

    function openSettingsFromHeader() {
      if (!userProfile) return;
      const inSettings = !document.getElementById('sec-settings')?.classList.contains('hidden');
      const inDetail = !document.getElementById('settings-detail-wrap')?.classList.contains('hidden');
      if (inSettings && !inDetail) return;
      openSection('sec-settings', 'الإعدادات');
    }
    function openSettingsSubPanel(panelId, titleText, skipPush = false) {
      document.getElementById('settings-hub-menu')?.classList.add('hidden');
      document.getElementById('user-settings-hub')?.classList.add('hidden');
      document.getElementById('settings-detail-wrap')?.classList.remove('hidden');
      setSubScreenTitle(titleText);
      document.querySelectorAll('#sec-settings .set-sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(panelId)?.classList.remove('hidden');
      if (panelId === 'set-sub-maint') renderMaintenanceSettingsUI();
      if (panelId === 'set-sub-display-name') populateUserDisplayNamePanel();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }
    function backToSettingsHubMenu() {
      settingsDirectRateFromHeader = false;
      document.getElementById('settings-detail-wrap')?.classList.add('hidden');
      document.querySelectorAll('#sec-settings .set-sub-panel').forEach(p => p.classList.add('hidden'));
      if (userProfile?.role === 'admin') {
        document.getElementById('settings-hub-menu')?.classList.remove('hidden');
        document.getElementById('user-settings-hub')?.classList.add('hidden');
      } else {
        document.getElementById('settings-hub-menu')?.classList.add('hidden');
        document.getElementById('user-settings-hub')?.classList.remove('hidden');
      }
      setSubScreenTitle('الإعدادات');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function openRateFromHeader() {
      const role = userProfile?.role;
      if (role !== 'admin' && role !== 'purchasing') return;
      openSection('sec-settings', 'الإعدادات', true);
      settingsDirectRateFromHeader = (role !== 'admin');
      openSettingsSubPanel('set-sub-rate', role === 'admin' ? 'سعر الصرف والنظام' : 'تعديل سعر الصرف');
    }

    function getCustomDisplayNameStorageKey() {
      return `pos_smart_hdr_display_name_${userProfile?.id || 'default'}`;
    }
    function getOfficialHeaderDisplayName() {
      if (!userProfile) return 'SMART POS';
      if (userProfile.role === 'admin') return 'SMART POS';
      if (userProfile.role === 'owner') return userProfile.full_name || getCompanyName();
      return getBranchName(userProfile.branch_id);
    }
    function getEffectiveHeaderDisplayName() {
      try {
        const custom = (localStorage.getItem(getCustomDisplayNameStorageKey()) || '').trim();
        if (custom) return custom;
      } catch {}
      return getOfficialHeaderDisplayName();
    }
    function applyHeaderDisplayName() {
      const el = document.getElementById('hdr-user');
      if (el) el.textContent = getEffectiveHeaderDisplayName();
    }
    function populateUserDisplayNamePanel() {
      const inp = document.getElementById('usr-display-name-input');
      const offEl = document.getElementById('usr-acct-official-name');
      const metaEl = document.getElementById('usr-acct-meta');
      const official = getOfficialHeaderDisplayName();
      let custom = '';
      try { custom = (localStorage.getItem(getCustomDisplayNameStorageKey()) || '').trim(); } catch {}
      if (inp) {
        inp.value = custom;
        inp.placeholder = official || 'الاسم الرسمي...';
      }
      if (offEl) offEl.textContent = official;
      const roleLabels = { admin: 'المحاسب الرئيسي', branch: 'نقطة بيع (فرع)', purchasing: 'قسم المشتريات', owner: 'مالك (قراءة فقط)' };
      if (metaEl) metaEl.textContent = `${userProfile?.username || '—'} • ${roleLabels[userProfile?.role] || ''} • v${APP_VERSION_NUM}`;
    }
    function saveCustomDisplayName() {
      const val = (document.getElementById('usr-display-name-input')?.value || '').trim();
      try {
        if (val) localStorage.setItem(getCustomDisplayNameStorageKey(), val);
        else localStorage.removeItem(getCustomDisplayNameStorageKey());
      } catch {}
      applyHeaderDisplayName();
      toast(val ? `تم تحديث الاسم الظاهر في الشريط العلوي إلى «${val}» ✓` : 'تمت العودة إلى الاسم الرسمي للنظام ✓', 'success');
    }
    function resetCustomDisplayName() {
      try { localStorage.removeItem(getCustomDisplayNameStorageKey()); } catch {}
      const inp = document.getElementById('usr-display-name-input');
      if (inp) inp.value = '';
      applyHeaderDisplayName();
      toast('تمت العودة للاسم الرسمي في الشريط العلوي ✓', 'info');
    }
    async function hardRefreshUserApp() {
      invalidateScreenCaches('all');
      lastPurchaseCostFetchedAt = 0;
      await refreshAllData(false);
      populateUserDisplayNamePanel();
      toast('تم تحديث كافة البيانات وتنظيف الذاكرة المؤقتة بنجاح ✓', 'success');
    }
    async function confirmLogoutUser() {
      const ok = await uiConfirm(
        'هل تريد تسجيل الخروج من هذا الحساب الآن؟',
        'تأكيد تسجيل الخروج',
        'تسجيل الخروج'
      );
      if (ok) logoutUser();
    }
    function openPurchasingLowStock() {
      openSection('sec-warehouse', 'المخازن والنواقص', true);
      openWarehouseSubPanel('wh-low-stock', 'تقرير المواد المنخفضة');
      if (userProfile?.role === 'purchasing') setActiveBottomNav('low');
    }

    function openBranchesSubPanel(panelId, titleText, skipPush = false) {
      document.getElementById('branches-hub-menu').classList.add('hidden');
      document.getElementById('branches-detail-wrap').classList.remove('hidden');
      setSubScreenTitle(titleText);
      closeEditBranch();
      closeEditOwner();
      document.querySelectorAll('#sec-branches .br-sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(panelId)?.classList.remove('hidden');
      renderBranchesAndUsersTables();
      if (panelId === 'br-sub-owners') populateOwnerPermissionCheckboxes();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }
    function backToBranchesHubMenu() {
      closeEditBranch();
      closeEditOwner();
      document.getElementById('branches-detail-wrap').classList.add('hidden');
      document.getElementById('branches-hub-menu').classList.remove('hidden');
      setSubScreenTitle(currentSectionTitle || 'إدارة الفروع والمستخدمين');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    let whMenuMode = 'inventory'; // 'inventory' | 'ops'
    let activeTransferView = 'menu'; // 'menu' | 'new' | 'log'
    let activeStockReqView = 'menu'; // 'menu' | 'new' | 'log'
    let activeMfgView = 'menu';      // 'menu' | 'new' | 'log'

    function openWarehouseOpsHub(skipPush = false) {
      const isAdmin = userProfile?.role === 'admin';
      if (document.getElementById('sec-warehouse')?.classList.contains('hidden')) {
        openSection('sec-warehouse', isAdmin ? 'المخازن والجرد' : 'التحويل والتصنيع', true);
      }
      whMenuMode = 'ops';
      document.getElementById('wh-menu')?.classList.add('hidden');
      document.getElementById('wh-detail-wrap')?.classList.add('hidden');
      document.getElementById('wh-ops-menu')?.classList.remove('hidden');
      setSubScreenTitle('التحويل والتصنيع');
      if (!isAdmin && userProfile?.role === 'branch') setActiveBottomNav('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('wh-ops-menu');
    }

    function openTransferView(mode = 'menu', skipPush = false) {
      activeTransferView = mode;
      document.getElementById('trf-sub-menu')?.classList.toggle('hidden', mode !== 'menu');
      document.getElementById('wh-trf-form-card')?.classList.toggle('hidden', mode !== 'new');
      document.getElementById('wh-trf-log-card')?.classList.toggle('hidden', mode !== 'log');
      if (mode === 'menu') {
        setSubScreenTitle('تحويل لمستودع آخر');
      } else if (mode === 'new') {
        setSubScreenTitle('أمر تحويل بضاعة جديد');
        filterTrfItems(true);
      } else {
        setSubScreenTitle('سجل تحويلات البضاعة');
        renderTransfersTables();
        ensureLazyLoaded('transfers');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush && mode !== 'menu') pushNavHistory('wh-transfer-' + mode);
    }

    function openStockRequestView(mode = 'menu', skipPush = false) {
      activeStockReqView = mode;
      document.getElementById('req-sub-menu')?.classList.toggle('hidden', mode !== 'menu');
      document.getElementById('req-form-card')?.classList.toggle('hidden', mode !== 'new');
      document.getElementById('req-log-card')?.classList.toggle('hidden', mode !== 'log');
      if (mode === 'menu') {
        setSubScreenTitle('طلبيات المواد');
      } else if (mode === 'new') {
        setSubScreenTitle('طلبية مواد جديدة');
        initStockRequestsPanel();
      } else {
        setSubScreenTitle('سجل طلبيات المواد');
        fetchStockRequests(false);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush && mode !== 'menu') pushNavHistory('wh-requests-' + mode);
    }

    function openMfgView(mode = 'menu', skipPush = false) {
      activeMfgView = mode;
      document.getElementById('mfg-sub-menu')?.classList.toggle('hidden', mode !== 'menu');
      document.getElementById('mfg-form-card')?.classList.toggle('hidden', mode !== 'new');
      document.getElementById('mfg-log-card')?.classList.toggle('hidden', mode !== 'log');
      if (mode === 'menu') {
        setSubScreenTitle('التصنيع والإنتاج');
      } else if (mode === 'new') {
        setSubScreenTitle('سند تصنيع جديد');
      } else {
        setSubScreenTitle('سجل سندات التصنيع');
        renderMfgOrdersTable();
        ensureLazyLoaded('mfg');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush && mode !== 'menu') pushNavHistory('wh-mfg-' + mode);
    }

    function openWarehouseSubPanel(panelId, titleText, skipPush = false) {
      const isOpsPanel = ['wh-transfer', 'wh-requests', 'wh-mfg'].includes(panelId);
      whMenuMode = isOpsPanel ? 'ops' : 'inventory';
      document.getElementById('wh-menu')?.classList.add('hidden');
      document.getElementById('wh-ops-menu')?.classList.add('hidden');
      document.getElementById('wh-detail-wrap')?.classList.remove('hidden');
      setSubScreenTitle(titleText);
      document.querySelectorAll('#sec-warehouse .sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(panelId)?.classList.remove('hidden');
      if (panelId === 'wh-inventory') fetchStockReport();
      else if (panelId === 'wh-branch-items') renderBranchMinItemsTable();
      else if (panelId === 'wh-low-stock') fetchLowStockReport();
      else if (panelId === 'wh-mfg') {
        ensureLazyLoaded('mfg');
        if (userProfile?.role === 'admin') openMfgView('log', true);
        else openMfgView('menu', true);
      }
      else if (panelId === 'wh-transfer') {
        ensureLazyLoaded('transfers');
        openTransferView('menu', true);
      }
      else if (panelId === 'wh-requests') {
        initStockRequestsPanel();
        openStockRequestView('menu', true);
      }
      else if (panelId === 'wh-adjust') { renderStockAdjustmentsTable(); ensureLazyLoaded('adjustments'); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }

    function backToWarehouseMenu() {
      if (userProfile?.role === 'owner') { renderHomeUI(true); return; }
      if (!document.getElementById('wh-transfer')?.classList.contains('hidden') && activeTransferView !== 'menu') {
        openTransferView('menu', true);
        return;
      }
      if (!document.getElementById('wh-requests')?.classList.contains('hidden') && activeStockReqView !== 'menu') {
        openStockRequestView('menu', true);
        return;
      }
      if (!document.getElementById('wh-mfg')?.classList.contains('hidden') && activeMfgView !== 'menu' && userProfile?.role !== 'admin') {
        openMfgView('menu', true);
        return;
      }
      document.getElementById('wh-detail-wrap')?.classList.add('hidden');
      if (whMenuMode === 'ops') {
        document.getElementById('wh-menu')?.classList.add('hidden');
        document.getElementById('wh-ops-menu')?.classList.remove('hidden');
        setSubScreenTitle('التحويل والتصنيع');
      } else {
        document.getElementById('wh-ops-menu')?.classList.add('hidden');
        document.getElementById('wh-menu')?.classList.remove('hidden');
        setSubScreenTitle(currentSectionTitle || 'المخزن والجرد');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    let partyEditReturnToList = false;

    function openAddNewPartyPanel(fromList = false) {
      partyEditReturnToList = fromList === true;
      resetPartyForm();
      openPartiesSubPanel('parties-add-panel', false, true);
    }

    function openPartiesSubPanel(panelId, skipPush = false, skipAutoFetch = false) {
      const isPurch = userProfile?.role === 'purchasing';
      const isBranch = userProfile?.role === 'branch';
      if (panelId === 'parties-cards-panel') panelId = 'parties-list-panel';
      document.getElementById('parties-menu').classList.add('hidden');
      document.getElementById('parties-detail-wrap').classList.remove('hidden');
      document.querySelectorAll('#sec-parties .sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(panelId)?.classList.remove('hidden');
      setSubScreenTitle(
        panelId === 'parties-bad-debts-panel'
          ? (isBranch ? 'الديون المعدومة (رفع طلب للاعتماد)' : 'إدارة واعتماد الديون المعدومة')
          : (panelId === 'parties-statement-panel'
            ? (isBranch ? 'كشف حساب زبائن' : (isPurch ? 'كشف حساب مورد' : 'كشف حساب زبون أو مورد'))
            : (panelId === 'parties-add-panel'
              ? (isBranch ? 'إضافة زبون جديد' : (isPurch ? 'إضافة مورد جديد' : 'إضافة زبون أو مورد'))
              : (isBranch ? 'دليل الزبائن' : (isPurch ? 'دليل الموردين' : 'دليل الزبائن والموردين'))))
      );
      if (panelId === 'parties-add-panel') {
        hidePartyDupWarning();
        onPartyTypeChange();
      }
      if (panelId === 'parties-list-panel' && !skipAutoFetch) { fetchPartyBalances(); }
      if (panelId === 'parties-statement-panel' && !skipAutoFetch) { filterRepParties(false); ensurePartyBalancesFresh(false); fetchPartyStatement(); }
      if (panelId === 'parties-bad-debts-panel' && !skipAutoFetch) { initBadDebtPanel(); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }
    function backToPartiesMenu() {
      partyEditReturnToList = false;
      resetPartyForm();
      document.getElementById('parties-detail-wrap').classList.add('hidden');
      document.getElementById('parties-menu').classList.remove('hidden');
      setSubScreenTitle(currentSectionTitle || (userProfile?.role === 'branch' ? 'الزبائن' : (userProfile?.role === 'purchasing' ? 'الموردون' : 'الزبائن والموردون')));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    let activeAdminReportPanel = 'rep-panel-summary';

    function openReportsCategory(cat, skipPush = false) {
      activeAdminReportCategory = cat === 'acct' ? 'acct' : 'reports';
      document.getElementById('rep-admin-hub').classList.add('hidden');
      document.getElementById('rep-detail-wrap').classList.add('hidden');
      document.getElementById('rep-admin-acct-wrap').classList.toggle('hidden', activeAdminReportCategory !== 'acct');
      document.getElementById('rep-admin-reports-wrap').classList.toggle('hidden', activeAdminReportCategory !== 'reports');
      setSubScreenTitle(activeAdminReportCategory === 'acct' ? 'المحاسبة والقيود' : 'التقارير والقوائم المالية');
      setActiveBottomNav(activeAdminReportCategory);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('rep-' + activeAdminReportCategory);
    }

    function openAdminReportsCategoryDirect(cat, skipPush = false) {
      openSection('sec-reports', cat === 'acct' ? 'المحاسبة' : 'التقارير المالية', true);
      openReportsCategory(cat, skipPush);
    }

    function backToReportsHub() {
      document.getElementById('rep-admin-acct-wrap').classList.add('hidden');
      document.getElementById('rep-admin-reports-wrap').classList.add('hidden');
      document.getElementById('rep-detail-wrap').classList.add('hidden');
      document.getElementById('rep-admin-hub').classList.remove('hidden');
      setSubScreenTitle('المحاسبة والتقارير');
      setActiveBottomNav('reports');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openReportSubPanel(panelId, titleText, skipPush = false) {
      activeAdminReportPanel = panelId;
      activeAdminReportCategory = ACCT_REPORT_PANELS.has(panelId) ? 'acct' : 'reports';
      document.getElementById('rep-admin-hub').classList.add('hidden');
      document.getElementById('rep-admin-acct-wrap').classList.add('hidden');
      document.getElementById('rep-admin-reports-wrap').classList.add('hidden');
      document.getElementById('rep-detail-wrap').classList.remove('hidden');
      setSubScreenTitle(titleText);
      setActiveBottomNav(activeAdminReportCategory);

      document.querySelectorAll('#sec-reports .rep-sub-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(panelId)?.classList.remove('hidden');

      const hideFilter = (panelId === 'rep-panel-accounts' || panelId === 'rep-panel-adjusting' || panelId === 'rep-panel-manual-je');
      document.getElementById('rep-shared-filter-card').classList.toggle('hidden', hideFilter);

      if (panelId === 'rep-panel-accounts') {
        if (typeof openAccountsSubView === 'function') openAccountsSubView('menu', true);
        renderAccountsTreeTable();
      }
      else if (panelId === 'rep-panel-manual-je') {
        if (typeof initManualJournalEntryPanel === 'function') initManualJournalEntryPanel();
      }
      else if (panelId === 'rep-panel-summary') { fetchDashboardSummary(); }
      else if (panelId === 'rep-panel-trial') { fetchTrialBalance(); }
      else if (panelId === 'rep-panel-income') { fetchIncomeStatement(); }
      else if (panelId === 'rep-panel-balance') { fetchBalanceSheet(); }
      else if (panelId === 'rep-panel-analytics') { fetchFinancialAnalytics(); }
      else if (panelId === 'rep-panel-account-stmt') { filterRepAccounts(false); fetchAccountStatement(); }
      else if (panelId === 'rep-panel-adjusting') { openAdjSubView('menu', true); }
      else if (panelId === 'rep-panel-journal') { fetchJournalEntries(); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }

    function openAccountStatementPanel(accountId) {
      if (document.getElementById('sec-reports').classList.contains('hidden')) {
        openSection('sec-reports', 'المحاسبة', true);
      }
      openReportSubPanel('rep-panel-account-stmt', 'كشف حركة حساب (الأستاذ)');
      const s = document.getElementById('rep-acc-search'); if (s) s.value = '';
      filterRepAccounts(false);
      const sel = document.getElementById('rep-acc-select');
      if (sel && accountId) { sel.value = String(accountId); fetchAccountStatement(); }
    }

    function backToReportsMenu() {
      openReportsCategory(activeAdminReportCategory, true);
    }

    function onReportsFilterChange() {
      if (userProfile?.role !== 'admin') { fetchDashboardSummary(); return; }
      if (activeAdminReportPanel === 'rep-panel-summary') fetchDashboardSummary();
      else if (activeAdminReportPanel === 'rep-panel-trial') fetchTrialBalance();
      else if (activeAdminReportPanel === 'rep-panel-income') fetchIncomeStatement();
      else if (activeAdminReportPanel === 'rep-panel-balance') fetchBalanceSheet();
      else if (activeAdminReportPanel === 'rep-panel-analytics') fetchFinancialAnalytics();
      else if (activeAdminReportPanel === 'rep-panel-account-stmt') fetchAccountStatement();
      else if (activeAdminReportPanel === 'rep-panel-journal') fetchJournalEntries();
    }

    function setReportsDateRange(mode) {
      const fromEl = document.getElementById('rep-date-from');
      const toEl = document.getElementById('rep-date-to');
      const today = getLocalIsoDate(new Date().toISOString());
      if (mode === 'today') { fromEl.value = today; toEl.value = today; }
      else if (mode === 'month') { fromEl.value = today.slice(0, 8) + '01'; toEl.value = today; }
      else if (mode === 'year') { fromEl.value = today.slice(0, 5) + '01-01'; toEl.value = today; }
      else { fromEl.value = ''; toEl.value = ''; }
      onReportsFilterChange();
    }

    const ADJ_SUB_TITLES = {
      'adj-tab-entries': 'قيود التسوية غير النقدية',
      'adj-tab-cashbox': 'تسوية صندوق (جرد نقدي)',
      'adj-tab-opening': 'أرصدة افتتاحية',
      'adj-tab-fx-reval': 'إعادة تقييم الصرف (FXR)',
      'adj-tab-closing': 'إقفال السنة المالية'
    };

    function openAdjSubView(tabId = 'menu', skipPush = false) {
      const hub = document.getElementById('adj-hub-menu');
      document.querySelectorAll('#rep-panel-adjusting .adj-sub-tab').forEach(t => t.classList.add('hidden'));
      if (!tabId || tabId === 'menu' || !document.getElementById(tabId)) {
        if (hub) hub.classList.remove('hidden');
        setSubScreenTitle('التسويات والافتتاحي والإقفال');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (hub) hub.classList.add('hidden');
      document.getElementById(tabId)?.classList.remove('hidden');
      setSubScreenTitle(ADJ_SUB_TITLES[tabId] || 'التسويات والافتتاحي والإقفال');
      if (tabId === 'adj-tab-entries') {
        if (typeof onAdjustingTypeChange === 'function') onAdjustingTypeChange();
      } else if (tabId === 'adj-tab-cashbox') {
        if (typeof initCashboxAdjustmentTab === 'function') initCashboxAdjustmentTab();
      } else if (tabId === 'adj-tab-opening') {
        if (typeof onOpeningKindChange === 'function') onOpeningKindChange();
      } else if (tabId === 'adj-tab-fx-reval') {
        const rEl = document.getElementById('fxr-rate');
        if (rEl) rEl.value = state.settings.exchange_rate || 15000;
        if (typeof previewFxRevaluation === 'function') previewFxRevaluation();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(tabId);
    }

    function switchAdjTab(tabId) {
      openAdjSubView(tabId, false);
    }

    function openQuickNewInvoice(type = 'sale') {
      const secEl = document.getElementById('sec-invoices');
      const editorEl = document.getElementById('inv-editor-wrap');
      const alreadyInEditor = secEl && !secEl.classList.contains('hidden') && editorEl && !editorEl.classList.contains('hidden');
      if (alreadyInEditor && currentInvTypeKey === type) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (alreadyInEditor && currentInvTypeKey && currentInvTypeKey !== type) {
        captureCurrentTypeDraft(currentInvTypeKey);
      }
      const secTitle = type === 'purchase' ? 'فواتير الشراء والمرتجع' : 'الفواتير ونقطة البيع';
      openSection('sec-invoices', secTitle, true);
      openInvoiceTypeForm(type);
    }

    function openInvoiceTypeForm(type, skipPush = false) {
      const titles = { sale: 'فاتورة بيع', purchase: 'فاتورة شراء', sale_return: 'مرتجع بيع', purchase_return: 'مرتجع شراء' };
      if (currentInvTypeKey && currentInvTypeKey !== type) captureCurrentTypeDraft(currentInvTypeKey);
      currentInvTypeKey = type;
      document.getElementById('inv-type').value = type;
      document.getElementById('inv-active-form-title').textContent = titles[type] || 'فاتورة';
      setSubScreenTitle(titles[type] || 'فاتورة');
      document.getElementById('inv-type-menu').classList.add('hidden');
      document.getElementById('inv-history-wrap').classList.add('hidden');
      document.getElementById('inv-editor-wrap').classList.remove('hidden');
      const showCashBr = userProfile?.role === 'admin' && (type === 'purchase' || type === 'purchase_return');
      document.getElementById('inv-cash-branch-wrap')?.classList.toggle('hidden', !showCashBr);
      onInvoiceTypeChange();
      applyTypeDraftToForm(type);
      toggleInvoiceHeaderCollapse(true);
      updateInvoiceHeaderSummary();
      saveInvoiceDraft();
      ensurePartyBalancesFresh(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('inv-' + type);
    }

    function openInvoiceHistoryPanel(skipPush = false) {
      document.getElementById('inv-type').value = '';
      document.getElementById('inv-type-menu').classList.add('hidden');
      document.getElementById('inv-editor-wrap').classList.add('hidden');
      document.getElementById('inv-history-wrap').classList.remove('hidden');
      setSubScreenTitle('سجل الفواتير السابقة');
      const today = getLocalIsoDate(new Date().toISOString());
      if (!document.getElementById('inv-hist-date-from').value) document.getElementById('inv-hist-date-from').value = today;
      if (!document.getElementById('inv-hist-date-to').value) document.getElementById('inv-hist-date-to').value = today;
      fetchInvoicesHistory();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('inv-history');
    }

    function backToInvoiceTypeMenu() {
      document.getElementById('inv-type').value = '';
      document.getElementById('inv-editor-wrap').classList.add('hidden');
      document.getElementById('inv-history-wrap').classList.add('hidden');
      document.getElementById('inv-type-menu').classList.remove('hidden');
      setSubScreenTitle(currentSectionTitle || 'الفواتير');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function navigateOneStepBack(fromPopstate = false) {
      if (document.getElementById('app-screen').classList.contains('hidden')) return;
      const isAdmin = userProfile?.role === 'admin';
      if (fromPopstate) navGuardNeedsReprime = true;

      // 0) Close unified Mint Item Picker Sheet or Select Bottom Sheet first if open
      const ipsOverlay = document.getElementById('item-picker-sheet-backdrop');
      if (ipsOverlay && !ipsOverlay.classList.contains('hidden')) {
        closeItemPickerSheet();
        return;
      }
      const ssOverlay = document.getElementById('select-sheet-backdrop');
      if (ssOverlay && !ssOverlay.classList.contains('hidden')) {
        closeSelectSheet();
        return;
      }
      // 1) Close confirmation modal first, then PDF Preview or any detail modal
      const cModal = document.getElementById('custom-modal-backdrop');
      if (cModal && !cModal.classList.contains('hidden')) {
        document.getElementById('cmodal-cancel-btn')?.click();
        return;
      }
      const pdfOverlay = document.getElementById('pdf-preview-overlay');
      if (pdfOverlay && !pdfOverlay.classList.contains('hidden')) {
        closePdfPreview();
        return;
      }
      const invModal = document.getElementById('inv-detail-modal');
      if (invModal && !invModal.classList.contains('hidden')) {
        closeInvoiceDetailModal();
        return;
      }
      const trfModal = document.getElementById('trf-detail-modal');
      if (trfModal && !trfModal.classList.contains('hidden')) {
        closeTransferDetailModal();
        return;
      }
      const plOrderModal = document.getElementById('pl-order-modal');
      if (plOrderModal && !plOrderModal.classList.contains('hidden')) {
        closePriceListOrderModal();
        return;
      }
      const reqRedirModal = document.getElementById('req-redirect-modal');
      if (reqRedirModal && !reqRedirModal.classList.contains('hidden')) {
        closeRedirectStockRequestModal();
        return;
      }
      const accPermModal = document.getElementById('acc-perm-modal');
      if (accPermModal && !accPermModal.classList.contains('hidden')) {
        closeAccountPermModal();
        return;
      }
      const atpModal = document.getElementById('admin-temp-pass-modal');
      if (atpModal && !atpModal.classList.contains('hidden')) {
        closeAdminTempPassModal();
        return;
      }
      const usrPwdModal = document.getElementById('user-password-modal');
      if (usrPwdModal && !usrPwdModal.classList.contains('hidden')) {
        if (!userPasswordModalMandatory) closeUserChangePasswordModal();
        return;
      }

      // 2) Walk back step-by-step from sub-screens to parent menus
      if (!document.getElementById('sec-invoices').classList.contains('hidden')) {
        if (!document.getElementById('inv-editor-wrap').classList.contains('hidden') || !document.getElementById('inv-history-wrap').classList.contains('hidden')) {
          backToInvoiceTypeMenu(); return;
        }
        if (isAdmin) { openSection('sec-warehouses-hub', 'المستودعات', true); return; }
      }
      if (!document.getElementById('sec-settings').classList.contains('hidden')) {
        if (!document.getElementById('settings-detail-wrap')?.classList.contains('hidden')) {
          if (settingsDirectRateFromHeader && !isAdmin) {
            settingsDirectRateFromHeader = false;
            renderHomeUI(true);
            return;
          }
          backToSettingsHubMenu(); return;
        }
      }
      if (!document.getElementById('sec-cashbox').classList.contains('hidden')) {
        if (!document.getElementById('cb-detail-wrap').classList.contains('hidden')) {
          backToCashboxMenu(); return;
        }
        if (isAdmin) { openAdminReportsCategoryDirect('acct', true); return; }
      }
      if (!document.getElementById('sec-cards').classList.contains('hidden')) {
        if (!document.getElementById('cards-detail-wrap').classList.contains('hidden')) {
          if (!document.getElementById('card-sub-items')?.classList.contains('hidden') && itemEditReturnToCatalog) {
            cancelItemForm(); return;
          }
          backToCardsHubMenu(); return;
        }
        if (isAdmin) { openSection('sec-warehouses-hub', 'المستودعات', true); return; }
      }
      if (!document.getElementById('sec-pricing-hub').classList.contains('hidden')) {
        if (!document.getElementById('pricing-detail-wrap').classList.contains('hidden')) {
          backToPricingHubMenu(); return;
        }
        if (isAdmin) { openSection('sec-warehouses-hub', 'المستودعات', true); return; }
      }
      if (!document.getElementById('sec-warehouse').classList.contains('hidden')) {
        if (!document.getElementById('wh-detail-wrap').classList.contains('hidden')) {
          backToWarehouseMenu(); return;
        }
        if (!document.getElementById('wh-ops-menu')?.classList.contains('hidden')) {
          if (isAdmin) {
            whMenuMode = 'inventory';
            document.getElementById('wh-ops-menu').classList.add('hidden');
            document.getElementById('wh-menu').classList.remove('hidden');
            setSubScreenTitle(currentSectionTitle || 'المخازن والجرد');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          renderHomeUI(true); return;
        }
        if (isAdmin) { openSection('sec-warehouses-hub', 'المستودعات', true); return; }
      }
      if (!document.getElementById('sec-branches').classList.contains('hidden') && !document.getElementById('branches-detail-wrap').classList.contains('hidden')) {
        backToBranchesHubMenu(); return;
      }
      if (!document.getElementById('sec-employees')?.classList.contains('hidden')) {
        const txCard = document.getElementById('emp-tx-form-card');
        if (txCard && !txCard.classList.contains('hidden')) {
          closeEmployeeTxForm(); return;
        }
        if (!document.getElementById('emp-form-view')?.classList.contains('hidden')) {
          closeEmployeeForm(); return;
        }
        if (!document.getElementById('emp-stmt-view')?.classList.contains('hidden')) {
          backFromEmployeeStatement(); return;
        }
        if (!document.getElementById('emp-detail-view')?.classList.contains('hidden')) {
          backToEmployeesList(); return;
        }
        if (!document.getElementById('emp-list-view')?.classList.contains('hidden')) {
          backToEmployeesHub(); return;
        }
        if (isAdmin) { openSection('sec-branches', 'إدارة الفروع والمستخدمين', true); return; }
      }
      if (!document.getElementById('sec-parties').classList.contains('hidden') && !document.getElementById('parties-detail-wrap').classList.contains('hidden')) {
        if (!document.getElementById('parties-add-panel')?.classList.contains('hidden') && partyEditReturnToList) {
          cancelPartyForm(); return;
        }
        backToPartiesMenu(); return;
      }
      if (!document.getElementById('sec-reports').classList.contains('hidden') && isAdmin) {
        if (!document.getElementById('rep-detail-wrap').classList.contains('hidden')) {
          const accPanel = document.getElementById('rep-panel-accounts');
          const accHub = document.getElementById('acc-hub-menu');
          if (accPanel && !accPanel.classList.contains('hidden') && accHub && accHub.classList.contains('hidden')) {
            if (typeof openAccountsSubView === 'function') openAccountsSubView('menu', true);
            return;
          }
          const adjPanel = document.getElementById('rep-panel-adjusting');
          const adjHub = document.getElementById('adj-hub-menu');
          if (adjPanel && !adjPanel.classList.contains('hidden') && adjHub && adjHub.classList.contains('hidden')) {
            if (typeof openAdjSubView === 'function') openAdjSubView('menu', true);
            return;
          }
          backToReportsMenu(); return;
        }
        if (!document.getElementById('rep-admin-acct-wrap').classList.contains('hidden') || !document.getElementById('rep-admin-reports-wrap').classList.contains('hidden')) {
          backToReportsHub(); return;
        }
      }

      if (!document.getElementById('sec-owner')?.classList.contains('hidden')) {
        if (!document.getElementById('own-panel-price-audit')?.classList.contains('hidden')
            && !document.getElementById('aud-detail-wrap')?.classList.contains('hidden')) {
          backToAuditHubMenu(); return;
        }
        if ((isAdmin || userProfile?.role === 'purchasing') && typeof subScreenParentAction === 'function') {
          subScreenParentAction(); return;
        }
      }

      // 3) Top-level section -> Home screen
      if (!document.getElementById('sub-screen-bar').classList.contains('hidden')) {
        renderHomeUI(true);
        return;
      }

      // 4) Already on Home screen -> hold inside app & notify user (only on hardware back)
      if (fromPopstate) {
        try { history.pushState({ posSmartApp: true, tag: 'home-hold' }, '', '#home'); } catch {}
        toast('أنت في الشاشة الرئيسية — استخدم زر «خروج» بالأعلى لتسجيل الخروج', 'info');
      }
    }

    window.addEventListener('popstate', () => navigateOneStepBack(true));

    // حماية إضافية للبيانات غير المرحّلة قبل إغلاق الصفحة أو الخروج من المتصفح
    window.addEventListener('beforeunload', (e) => {
      if (document.getElementById('app-screen')?.classList.contains('hidden')) return;
      if (invLines.length > 0 || trfLines.length > 0 || adjLines.length > 0 || mfgInputs.length > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    // =========================================================================
    // AUTHENTICATION, SESSION KEEP-ALIVE & RPC AUTO-RECOVERY (v51)
    // =========================================================================
    let sessionRefreshPromise = null;
    let sessionExpiredLocked = false;
    let intentionalLogout = false;
    let sessionKeepAliveAttached = false;
    const SESSION_EXPIRY_BUFFER_SEC = 180;

    function isTransientNetworkError(err) {
      if (!navigator.onLine) return true;
      const msg = String(err?.message || err || '').toLowerCase();
      const status = Number(err?.status || 0);
      if (status >= 500) return true;
      return (
        msg.includes('failed to fetch') ||
        msg.includes('networkerror') ||
        msg.includes('network request failed') ||
        msg.includes('load failed') ||
        msg.includes('timeout') ||
        msg.includes('aborted') ||
        msg.includes('fetch')
      );
    }

    function isAuthSessionError(err) {
      if (!err) return false;
      const msg = String(err.message || err.error_description || '').toLowerCase();
      const code = String(err.code || '').toUpperCase();
      const status = Number(err.status || 0);
      return (
        status === 401 ||
        code === 'PGRST301' ||
        code === 'PGRST302' ||
        code === 'PGRST303' ||
        msg.includes('jwt expired') ||
        msg.includes('invalid jwt') ||
        msg.includes('jws') ||
        msg.includes('permission denied for function') ||
        msg.includes('حساب غير مصرح له') ||
        msg.includes('not authenticated') ||
        msg.includes('unauthorized')
      );
    }

    function isHardRefreshFailure(err) {
      if (!err || isTransientNetworkError(err)) return false;
      const msg = String(err.message || err.error_description || '').toLowerCase();
      const status = Number(err.status || 0);
      return (
        status === 400 ||
        status === 401 ||
        status === 403 ||
        msg.includes('invalid refresh token') ||
        msg.includes('refresh token') ||
        msg.includes('already used') ||
        msg.includes('session_not_found') ||
        msg.includes('session not found') ||
        msg.includes('invalid_grant') ||
        msg.includes('auth session missing') ||
        msg.includes('user_banned')
      );
    }

    function saveAllActiveDraftsSafe() {
      try { if (typeof saveInvoiceDraft === 'function' && invLines?.length) saveInvoiceDraft(); } catch {}
      try { if (typeof saveTransferDraft === 'function' && trfLines?.length) saveTransferDraft(); } catch {}
      try { if (typeof saveAdjustmentDraft === 'function' && adjLines?.length) saveAdjustmentDraft(); } catch {}
    }

    function showSessionExpiredOverlay() {
      if (sessionExpiredLocked) return;
      sessionExpiredLocked = true;
      saveAllActiveDraftsSafe();
      const overlay = document.getElementById('system-lock-overlay');
      const icoEl = document.getElementById('sys-lock-ico');
      const titleEl = document.getElementById('sys-lock-title');
      const msgEl = document.getElementById('sys-lock-msg');
      const noteEl = document.getElementById('sys-lock-note');
      const actEl = document.getElementById('sys-lock-actions');
      if (!overlay) {
        toast('انتهت جلسة الدخول — مسوداتك محفوظة، يرجى إعادة تسجيل الدخول', 'error');
        return;
      }
      icoEl.textContent = '🔐';
      titleEl.textContent = 'انتهت جلسة الدخول';
      msgEl.textContent = 'انتهت صلاحية الجلسة الحالية (أو تم فتح الحساب من جهاز/متصفح آخر). اضغط الزر أدناه لإعادة تسجيل الدخول والمتابعة فوراً.';
      noteEl.textContent = '💾 مسوداتك وفواتيرك غير المرحّلة محفوظة بأمان على هذا الجهاز ولن تضيع.';
      actEl.innerHTML = `<button type="button" class="btn-primary" style="min-width:190px;" onclick="reloginAfterSessionExpired()">إعادة تسجيل الدخول الآن</button>`;
      overlay.classList.remove('hidden');
    }

    async function reloginAfterSessionExpired() {
      saveAllActiveDraftsSafe();
      intentionalLogout = true;
      try { if (sb?.auth) await sb.auth.signOut({ scope: 'local' }); } catch {}
      sessionExpiredLocked = false;
      currentUser = null;
      userProfile = null;
      document.getElementById('system-lock-overlay')?.classList.add('hidden');
      document.getElementById('app-screen')?.classList.add('hidden');
      document.getElementById('login-screen')?.classList.remove('hidden');
      const savedEmail = localStorage.getItem('pos_smart_login_email') || '';
      const emailEl = document.getElementById('login-email');
      if (emailEl && savedEmail) emailEl.value = savedEmail;
      const passEl = document.getElementById('login-password');
      if (passEl) { passEl.value = ''; setTimeout(() => passEl.focus(), 80); }
      intentionalLogout = false;
    }

    async function ensureFreshSession(forceRefresh = false) {
      if (!sb?.auth) return { ok: false, noClient: true };
      if (!navigator.onLine) return { ok: true, offline: true };

      if (sessionRefreshPromise) return sessionRefreshPromise;

      sessionRefreshPromise = (async () => {
        try {
          const { data: sessData, error: sessErr } = await sb.auth.getSession();
          const curSess = sessData?.session || null;

          if (!forceRefresh && curSess && curSess.access_token) {
            const nowSec = Math.floor(Date.now() / 1000);
            const expSec = Number(curSess.expires_at || 0);
            const secsLeft = expSec - nowSec;
            if (expSec > 0 && secsLeft > SESSION_EXPIRY_BUFFER_SEC) {
              return { ok: true, session: curSess, fresh: true };
            }
          }

          if (!curSess && !userProfile && !currentUser && !forceRefresh) {
            return { ok: false, noSession: true };
          }

          const { data: refData, error: refErr } = await sb.auth.refreshSession();
          if (!refErr && refData?.session?.access_token) {
            currentUser = refData.session.user || currentUser;
            sessionExpiredLocked = false;
            return { ok: true, refreshed: true, session: refData.session };
          }

          const errObj = refErr || sessErr || { message: 'session refresh failed' };
          if (isTransientNetworkError(errObj)) {
            return { ok: false, transient: true, error: errObj, session: curSess };
          }
          if (isHardRefreshFailure(errObj) || !curSess) {
            if (userProfile) showSessionExpiredOverlay();
            return { ok: false, expired: true, error: errObj };
          }
          return { ok: false, transient: true, error: errObj, session: curSess };
        } catch (err) {
          if (isTransientNetworkError(err)) {
            return { ok: false, transient: true, error: err };
          }
          return { ok: false, error: err };
        } finally {
          sessionRefreshPromise = null;
        }
      })();

      return sessionRefreshPromise;
    }

    function installSessionHardening(client) {
      if (!client || client.__sessionHardened) return client;
      client.__sessionHardened = true;

      if (typeof client.auth?.startAutoRefresh === 'function') {
        try { client.auth.startAutoRefresh(); } catch {}
      }

      const rawRpc = client.rpc.bind(client);
      client.rpc = async function guardedRpc(fnName, params, options) {
        if (navigator.onLine && (userProfile || currentUser)) {
          const pre = await ensureFreshSession(false);
          if (pre && pre.expired) {
            return { data: null, error: { message: 'انتهت جلسة الدخول — مسوداتك محفوظة، يرجى إعادة تسجيل الدخول' } };
          }
        }
        let res = await rawRpc(fnName, params, options);
        if (res && res.error && isAuthSessionError(res.error) && navigator.onLine) {
          const ref = await ensureFreshSession(true);
          if (ref && ref.ok && ref.session) {
            res = await rawRpc(fnName, params, options);
          } else if (ref && ref.expired) {
            return { data: null, error: { message: 'انتهت جلسة الدخول — مسوداتك محفوظة، يرجى إعادة تسجيل الدخول' } };
          }
        }
        return res;
      };

      if (typeof client.auth?.onAuthStateChange === 'function') {
        client.auth.onAuthStateChange((event, session) => {
          if (event === 'TOKEN_REFRESHED' || event === 'SIGNED_IN') {
            if (session?.user) currentUser = session.user;
            if (sessionExpiredLocked && session?.access_token) {
              sessionExpiredLocked = false;
              document.getElementById('system-lock-overlay')?.classList.add('hidden');
            }
          } else if (event === 'SIGNED_OUT') {
            if (!intentionalLogout && userProfile) {
              showSessionExpiredOverlay();
            }
          }
        });
      }

      if (!sessionKeepAliveAttached) {
        sessionKeepAliveAttached = true;
        setInterval(() => {
          if (document.visibilityState === 'visible' && navigator.onLine && userProfile && !sessionExpiredLocked) {
            ensureFreshSession(false);
          }
        }, 240000);
        window.addEventListener('pageshow', (ev) => {
          if (ev.persisted && sb?.auth) {
            try { if (typeof sb.auth.startAutoRefresh === 'function') sb.auth.startAutoRefresh(); } catch {}
            if (navigator.onLine && userProfile && !sessionExpiredLocked) ensureFreshSession(false);
          }
        });
        window.addEventListener('focus', () => {
          if (sb?.auth && typeof sb.auth.startAutoRefresh === 'function') {
            try { sb.auth.startAutoRefresh(); } catch {}
          }
          if (navigator.onLine && userProfile && !sessionExpiredLocked) {
            ensureFreshSession(false);
          }
        });
      }

      return client;
    }

    function ensureSupabaseClient() {
      if (!sb && window.supabase) {
        sb = window.supabase.createClient(DEFAULT_SB_URL, DEFAULT_SB_KEY, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: false
          }
        });
      }
      if (sb) installSessionHardening(sb);
      return !!sb;
    }

    function initSupabaseClient() {
      try { localStorage.removeItem('pos_smart_login_pass'); } catch {}
      const savedEmail = localStorage.getItem('pos_smart_login_email') || '';
      document.getElementById('login-email').value = savedEmail;
      updateConnBadge(navigator.onLine);
      return ensureSupabaseClient();
    }

    document.getElementById('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('login-btn');
      try {
        ensureSupabaseClient();
        const rawEmail = document.getElementById('login-email').value.trim();
        const email = rawEmail.includes('@') ? rawEmail : `${rawEmail.toLowerCase()}@company.local`;
        const password = document.getElementById('login-password').value;
        btn.disabled = true; btn.textContent = 'جاري الدخول...';
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) { toast('فشل تسجيل الدخول: ' + error.message, 'error'); return; }
        lastLoginPasswordMem = password;
        sessionExpiredLocked = false;
        intentionalLogout = false;
        try { localStorage.removeItem('pos_smart_login_pass'); } catch {}
        if (document.getElementById('remember-creds').checked) {
          localStorage.setItem('pos_smart_login_email', rawEmail);
        } else {
          localStorage.removeItem('pos_smart_login_email');
        }
        await bootApp(data.user);
      } catch (err) {
        toast('حدث خطأ أثناء تسجيل الدخول: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false; btn.textContent = 'تسجيل الدخول';
      }
    });

    async function logoutUser() {
      intentionalLogout = true;
      if (sb) {
        try { await sb.auth.signOut(); } catch {}
      }
      location.reload();
    }

    async function bootApp(user) {
      currentUser = user;
      const { data: prof, error } = await sb.from('user_profiles').select('*').eq('id', user.id).single();
      if (error || !prof || !prof.is_active) {
        toast('هذا الحساب موقوف حالياً من قِبل الإدارة أو غير مفعّل', 'error');
        try { await sb.auth.signOut(); } catch {}
        return;
      }
      userProfile = prof;

      document.getElementById('login-screen').classList.add('hidden');
      document.getElementById('app-screen').classList.remove('hidden');

      const role = userProfile.role;
      const isAdmin = role === 'admin';
      const isPurch = role === 'purchasing';
      const isBranch = role === 'branch';
      const isOwner = role === 'owner';

      document.body.classList.toggle('role-purchasing', isPurch);
      document.getElementById('admin-home-grid').classList.toggle('hidden', !isAdmin);
      document.getElementById('branch-home-grid').classList.toggle('hidden', !isBranch);
      document.getElementById('purchasing-home-grid').classList.toggle('hidden', !isPurch);
      document.getElementById('owner-home-grid').classList.toggle('hidden', !isOwner);

      document.querySelectorAll('.admin-only').forEach(el => { if (!el.classList.contains('sec-panel')) el.classList.toggle('hidden', !isAdmin); });
      document.querySelectorAll('.admin-or-purch').forEach(el => el.classList.toggle('hidden', !(isAdmin || isPurch)));
      document.querySelectorAll('.stock-monitor-only').forEach(el => el.classList.toggle('hidden', !canViewAllStock()));
      document.querySelectorAll('.branch-only').forEach(el => el.classList.toggle('hidden', !isBranch));
      document.querySelectorAll('.sale-tile').forEach(el => el.classList.toggle('hidden', isPurch || isOwner));
      document.querySelectorAll('.purchase-tile').forEach(el => el.classList.toggle('hidden', isBranch || isOwner));
      document.querySelectorAll('.cb-receipt-tile').forEach(el => el.classList.toggle('hidden', isPurch || isOwner));
      document.querySelectorAll('.rep-sales-box').forEach(el => el.classList.toggle('hidden', isPurch || isOwner));
      document.querySelectorAll('.non-purch-tile').forEach(el => el.classList.toggle('hidden', isPurch || isOwner));

      const invBrLbl = document.getElementById('inv-branch-label');
      if (invBrLbl) invBrLbl.textContent = isPurch ? 'المستودع المستلم للبضاعة' : 'الفرع / المستودع';

      const psCard = document.getElementById('party-statement-card');
      const psSlot = document.getElementById('parties-statement-slot');
      if (psCard && psSlot) psSlot.appendChild(psCard);

      // Role-specific Bottom Nav Bars (Admin / Owner / Purchasing / Branch — v45)
      document.getElementById('bnav-admin-inner')?.classList.toggle('hidden', !isAdmin);
      document.getElementById('bnav-owner-inner')?.classList.toggle('hidden', !isOwner);
      document.getElementById('bnav-purch-inner')?.classList.toggle('hidden', !isPurch);
      document.getElementById('bnav-staff-inner')?.classList.toggle('hidden', isAdmin || isOwner || isPurch);
      applyDarkModeUI(document.body.classList.contains('dark-mode'));
      const hdrRateCard = document.getElementById('hdr-card-rate');
      if (hdrRateCard) {
        hdrRateCard.classList.toggle('is-clickable', isAdmin || isPurch);
        hdrRateCard.title = (isAdmin || isPurch) ? 'اضغط لتعديل سعر الصرف' : '';
      }
      enforceMandatoryPasswordChange();

      if (isBranch) {
        document.getElementById('parties-tile-add-title').textContent = 'إضافة زبون جديد';
        document.getElementById('parties-tile-add-sub').textContent = 'فتح بطاقة زبون • العملة • مفرق / جملة';
        document.getElementById('parties-tile-list-title').textContent = 'دليل الزبائن';
        document.getElementById('parties-tile-list-sub').textContent = 'زبائن الفرع • الأرصدة الفعلية';
        document.getElementById('parties-tile-stmt-title').textContent = 'كشف حساب زبائن';
        document.getElementById('parties-tile-stmt-sub').textContent = 'كشف حساب تفصيلي للزبون والرصيد المتبقي';
        document.getElementById('party-form-title').textContent = '➕ إضافة زبون جديد للفرع';
        document.getElementById('party-name-label').textContent = 'اسم الزبون';
        document.getElementById('party-name').placeholder = 'الاسم الكامل للزبون...';
        document.getElementById('party-phone-label').textContent = 'رقم الهاتف (إلزامي لمنع التكرار)';
        document.getElementById('btn-save-party').innerHTML = `${uiIcon('save')} إضافة الزبون`;
        document.getElementById('party-type-wrap').classList.add('hidden');
        document.getElementById('party-branch-row').classList.add('hidden');
        const ptEl = document.getElementById('party-type'); if (ptEl) { ptEl.value = 'customer'; ptEl.disabled = true; onPartyTypeChange(); }
        document.getElementById('parties-list-heading').textContent = 'دليل زبائن الفرع (بالأرصدة الفعلية)';
        document.getElementById('parties-table-search').placeholder = '🔍 ابحث عن زبون بالاسم أو رقم الهاتف...';
        const pfEl = document.getElementById('parties-table-filter'); if (pfEl) { pfEl.value = 'customer'; pfEl.classList.add('hidden'); }
        document.getElementById('party-stmt-card-title').textContent = '👤 كشف حساب زبون';
        document.getElementById('rep-party-label').textContent = 'اختر الزبون لعرض حركاته';
        document.getElementById('rep-party-search').placeholder = '🔍 ابحث عن زبون بالاسم أو رقم الهاتف...';
        const bdSub = document.getElementById('parties-tile-bd-sub'); if (bdSub) bdSub.textContent = 'رفع طلب إعدام دين للاعتماد من المحاسب';
      } else if (isPurch) {
        document.getElementById('parties-tile-add-title').textContent = 'إضافة مورد جديد';
        document.getElementById('parties-tile-add-sub').textContent = 'فتح بطاقة مورد جديد وتحديد العملة';
        document.getElementById('parties-tile-list-title').textContent = 'دليل الموردين';
        document.getElementById('parties-tile-list-sub').textContent = 'البحث • الأرصدة الفعلية للموردين';
        document.getElementById('parties-tile-stmt-title').textContent = 'كشف حساب مورد';
        document.getElementById('parties-tile-stmt-sub').textContent = 'كشف حساب المورد والرصيد المتبقي';
        document.getElementById('party-form-title').textContent = '➕ إضافة مورد جديد';
        document.getElementById('parties-list-heading').textContent = 'دليل الموردين (بالأرصدة الفعلية)';
        document.getElementById('party-stmt-card-title').textContent = '👤 كشف حساب مورد';
        document.getElementById('rep-party-label').textContent = 'اختر المورد لعرض حركاته';
        document.getElementById('rep-party-search').placeholder = '🔍 ابحث عن مورد بالاسم أو رقم الهاتف...';
        const ptEl = document.getElementById('party-type'); if (ptEl) { ptEl.value = 'supplier'; ptEl.disabled = true; onPartyTypeChange(); }
        const pfEl = document.getElementById('parties-table-filter'); if (pfEl) { pfEl.value = 'supplier'; pfEl.disabled = true; }
      }
      if (!isAdmin) {
        const vchAccOpt = document.querySelector('#vch-mode option[value="account"]');
        if (vchAccOpt) vchAccOpt.textContent = 'مصاريف أو إيرادات أخرى';
        const cbOpLbl = document.getElementById('cb-st-opening-lbl');
        if (cbOpLbl) cbOpLbl.textContent = 'الرصيد السابق';
        const imOpLbl = document.getElementById('im-opening-lbl');
        if (imOpLbl) imOpLbl.textContent = 'الرصيد السابق';
      }
      document.getElementById('mfg-admin-notice').classList.toggle('hidden', !isAdmin);
      document.getElementById('mfg-form-area').classList.toggle('hidden', isAdmin);

      history.replaceState({ posSmartApp: true, tag: 'home-base' }, '', '#home');
      history.pushState({ posSmartApp: true, tag: 'home' }, '', '#home');
      navGuardPrimed = false;
      navGuardNeedsReprime = true;
      const todayIso = getLocalIsoDate(new Date().toISOString());
      const monthStartIso = todayIso.slice(0, 8) + '01';
      ['mfg-date', 'adj-date', 'rep-date-from', 'rep-date-to', 'inv-report-date', 'adj-ent-date', 'cbadj-date', 'mje-date', 'opn-date', 'fxr-date', 'cls-date', 'prt-tx-date', 'prt-dist-date', 'cb-st-date-from', 'cb-st-date-to', 'cb-exp-date-from', 'cb-exp-date-to', 'rep-ps-date-to', 'im-date-to', 'own-exec-from', 'own-exec-to', 'own-br-from', 'own-br-to', 'own-aud-from', 'own-aud-to'].forEach(id => {
        const el = document.getElementById(id); if (el && !el.value) el.value = todayIso;
      });
      ['rep-ps-date-from', 'im-date-from'].forEach(id => {
        const el = document.getElementById(id); if (el && !el.value) el.value = monthStartIso;
      });

      document.documentElement.classList.remove('boot-checking');
      await refreshAllData();
      startSystemStatusWatcher();
      restoreInvoiceDraft();
      restoreTransferDraft();
      restoreAdjustmentDraft();
    }

    // =========================================================================
    // DATA LOADER
    // =========================================================================
    const TABLE_RENDER_CAP = 250;
    const cappedTableRegistry = new Map();

    // Smart row cap for detailed ledger/audit tables (keeps all rows in memory for exact totals & PDF/Excel)
    const stmtSortOrder = { invoices: 'desc', cashbox: 'desc', expenses: 'desc', party: 'asc', item: 'desc', account: 'desc' };

    function getSortedStatementRows(rows, key) {
      const arr = Array.isArray(rows) ? rows : [];
      if (stmtSortOrder[key] !== 'desc') return arr;
      if (key === 'party') {
        // عند الترتيب «الأحدث أولاً»: نعكس الحركات/القيود مع إبقاء سطور الفاتورة الواحدة بترتيبها الطبيعي (الفاتورة ← المدفوع ← الأجور)
        const groups = [];
        for (const r of arr) {
          const eid = r && r.entry_id != null ? String(r.entry_id) : null;
          const last = groups.length ? groups[groups.length - 1] : null;
          if (eid && last && last.eid === eid) last.items.push(r);
          else groups.push({ eid, items: [r] });
        }
        groups.reverse();
        const out = [];
        for (const g of groups) out.push(...g.items);
        return out;
      }
      return [...arr].reverse();
    }

    function getStmtSortLabel(key) {
      return stmtSortOrder[key] === 'asc' ? 'الأقدم أولاً' : 'الأحدث أولاً';
    }

    function syncStmtSortButton(key) {
      const btnMap = {
        invoices: 'btn-inv-hist-sort-toggle',
        cashbox: 'btn-cb-sort-toggle',
        expenses: 'btn-cb-exp-sort-toggle',
        party: 'btn-ps-sort-toggle',
        item: 'btn-im-sort-toggle',
        account: 'btn-acc-sort-toggle'
      };
      const btn = document.getElementById(btnMap[key]);
      if (!btn) return;
      const isAsc = stmtSortOrder[key] === 'asc';
      btn.textContent = isAsc ? '⬆️ الأقدم أولاً' : '⬇️ الأحدث أولاً';
      btn.classList.toggle('is-asc', isAsc);
    }

    function toggleStmtSortOrder(key) {
      if (!Object.prototype.hasOwnProperty.call(stmtSortOrder, key)) return;
      stmtSortOrder[key] = stmtSortOrder[key] === 'desc' ? 'asc' : 'desc';
      syncStmtSortButton(key);
      if (key === 'invoices') renderInvoicesHistoryTable();
      else if (key === 'cashbox') renderCashboxStatementTable();
      else if (key === 'expenses') renderCashboxExpensesTable();
      else if (key === 'party') renderPartyStatementTable();
      else if (key === 'item') renderItemMovementTable();
      else if (key === 'account') renderAccountStatementTable();
    }

    function sortInvoicesAscending(rows) {
      return [...(rows || [])].sort((a, b) => {
        const da = String(a?.invoice_date || '');
        const db = String(b?.invoice_date || '');
        if (da !== db) return da.localeCompare(db);
        const ca = String(a?.created_at || '');
        const cb = String(b?.created_at || '');
        if (ca !== cb) return ca.localeCompare(cb);
        return Number(a?.id || 0) - Number(b?.id || 0);
      });
    }

    function markStmtPresetActive(segId, preset) {
      const wrap = document.getElementById(segId);
      if (!wrap) return;
      wrap.querySelectorAll('.stmt-seg-btn').forEach(btn => {
        btn.classList.toggle('is-active', Boolean(preset) && btn.dataset.preset === preset);
      });
    }

    function renderCappedTableRows({ tbodyId, mobileFeedId = null, rows, colspan, emptyText, renderRow, renderCard = null, expandKey, maxRows = TABLE_RENDER_CAP, showAll = false, newestFirst = false }) {
      const tbody = document.getElementById(tbodyId);
      const feedEl = mobileFeedId ? document.getElementById(mobileFeedId) : null;
      if (!tbody && !feedEl) return;
      const list = Array.isArray(rows) ? rows : [];
      if (!list.length) {
        if (tbody) tbody.innerHTML = `<tr><td colspan="${colspan}" class="text-muted" style="text-align:center;">${emptyText}</td></tr>`;
        if (feedEl) feedEl.innerHTML = `<div class="stmt-feed-empty">${emptyText}</div>`;
        return;
      }
      const isCapped = !showAll && list.length > maxRows;
      const visible = isCapped ? (newestFirst ? list.slice(0, maxRows) : list.slice(-maxRows)) : list;
      if (expandKey) {
        cappedTableRegistry.set(expandKey, { tbodyId, mobileFeedId, rows: list, colspan, emptyText, renderRow, renderCard, expandKey, maxRows, newestFirst });
      }
      if (tbody) {
        let htmlRows = visible.map(renderRow).join('');
        if (isCapped) {
          const noticeRow = `
            <tr style="background:#fef3c7;">
              <td colspan="${colspan}" style="text-align:center;padding:10px;color:#92400e;font-weight:700;font-size:12.5px;">
                ⚡ تم عرض أحدث <span class="num">${fmt(maxRows, 0)}</span> سطر من أصل <span class="num">${fmt(list.length, 0)}</span> لتسريع الجوال (الإجماليات والتصدير PDF/Excel شاملة للكل)
                ${expandKey ? `<button type="button" class="btn-outline btn-sm" style="margin-right:8px;" onclick="expandCappedTable('${expandKey}')">عرض جميع السطور (${fmt(list.length, 0)})</button>` : ''}
              </td>
            </tr>`;
          htmlRows = newestFirst ? (htmlRows + noticeRow) : (noticeRow + htmlRows);
        }
        tbody.innerHTML = htmlRows;
        const tbl = tbody.closest('table');
        if (tbl) applyMobileTableLabels(tbl);
      }
      if (feedEl && typeof renderCard === 'function') {
        let cardsHtml = visible.map(renderCard).join('');
        if (isCapped) {
          const capBox = `
            <div class="stmt-feed-cap">
              <span>⚡ تم عرض أحدث <strong class="num">${fmt(maxRows, 0)}</strong> حركة من أصل <strong class="num">${fmt(list.length, 0)}</strong></span>
              ${expandKey ? `<button type="button" class="btn-outline btn-sm" style="min-height:32px;padding:3px 12px;" onclick="expandCappedTable('${expandKey}')">عرض الكل (${fmt(list.length, 0)})</button>` : ''}
            </div>`;
          cardsHtml = newestFirst ? (cardsHtml + capBox) : (capBox + cardsHtml);
        }
        feedEl.innerHTML = cardsHtml;
      }
    }

    function expandCappedTable(expandKey) {
      const cfg = cappedTableRegistry.get(expandKey);
      if (!cfg) return;
      renderCappedTableRows({ ...cfg, showAll: true });
    }

    // Ultra-fast header cashboxes & rate update (zero dropdown rebuilding)
    function updateHeaderCashBalances() {
      if (!userProfile) return;
      const isAdmin = userProfile.role === 'admin';
      const isOwner = userProfile.role === 'owner';
      if (!isOwner) {
        const targetBr = isAdmin ? null : userProfile.branch_id;
        const cbs = targetBr ? state.cashboxes.filter(c => c.branch_id === targetBr) : state.cashboxes;
        const sumSyp = cbs.filter(c => c.currency === 'SYP').reduce((a, b) => a + Number(b.balance || 0), 0);
        const sumUsd = cbs.filter(c => c.currency === 'USD').reduce((a, b) => a + Number(b.balance || 0), 0);
        document.getElementById('hdr-cash-syp').innerHTML = fmtSypHtml(sumSyp, 0);
        document.getElementById('hdr-cash-usd').innerHTML = fmtUsdHtml(sumUsd, 3);
      }
      document.getElementById('hdr-rate').textContent = `${fmt(state.settings.exchange_rate, 0)}`;
    }

    // Smart Partial Refresh for slow internet: fetches ONLY what changed (1-3 tiny queries instead of 14!)
    async function refreshPartialData(scopes = {}) {
      if (!sb || !userProfile) return;
      try {
        const isAdmin = userProfile.role === 'admin';
        const isOwner = userProfile.role === 'owner';
        const isPurch = userProfile.role === 'purchasing';
        const tasks = [];
        const keys = [];
        const addQ = (key, q) => { keys.push(key); tasks.push(q); };

        if (scopes.settings) addQ('settings', sb.from('settings').select('*').eq('id', 1).single());
        if (scopes.branches) addQ('branches', sb.from('branches').select('*').order('id'));
        if (scopes.cash && !isOwner) addQ('cashboxes', sb.from('cashboxes').select('*').order('id'));
        if (scopes.categories) addQ('categories', sb.from('categories').select('*').order('id'));
        if (scopes.units) addQ('units', sb.from('units').select('*').order('id'));
        if (scopes.items) addQ('items', fetchAllRows(() => sb.from('items').select(ITEMS_SAFE_COLS).order('name').order('id')));
        if (scopes.stock) addQ('branchStock', fetchAllRows(() => sb.from('branch_stock').select(BRANCH_STOCK_SAFE_COLS).order('branch_id').order('item_id')));
        if (scopes.parties && !isOwner) addQ('parties', fetchAllRows(() => sb.from('parties').select('*').order('name').order('id')));
        if (scopes.accounts && !isOwner) addQ('accounts', fetchAllRows(() => sb.from('accounts').select('*').order('code').order('id')));
        if (scopes.mfg && !isOwner && !isPurch) addQ('mfgOrders', sb.from('manufacturing_orders').select(MFG_ORDERS_SAFE_COLS).order('id', { ascending: false }).limit(40));
        if (scopes.transfers && !isOwner) addQ('transfers', sb.from('transfers').select(TRANSFERS_SAFE_COLS).order('id', { ascending: false }).limit(40));
        if (scopes.adjustments && isAdmin) addQ('stockAdjustments', sb.from('stock_adjustments').select('*').order('id', { ascending: false }).limit(60));
        if (scopes.profiles && isAdmin) addQ('profiles', sb.from('user_profiles').select('*'));
        if ((isAdmin || isPurch) && (scopes.items || scopes.stock || scopes.mfg)) {
          addQ('costOverlay', sb.rpc('rpc_get_cost_overlay'));
        }

        if (!tasks.length) return;
        const results = await Promise.all(tasks);
        let costOverlayData = null;
        results.forEach((res, idx) => {
          const k = keys[idx];
          if (k === 'settings') { if (res.data) state.settings = res.data; }
          else if (k === 'costOverlay') { if (!res.error && res.data) costOverlayData = res.data; }
          else if (!res.error) state[k] = res.data || [];
          else console.warn('Partial refresh failed for', k, res.error?.message || res.error);
        });
        if (costOverlayData) applyCostOverlay(costOverlayData);
        rebuildStateMaps();
        invalidateScreenCaches('all'); lastPurchaseCostFetchedAt = 0;

        updateConnBadge(true);
        if (scopes.cash || scopes.settings) updateHeaderCashBalances();
        if (scopes.branches || scopes.categories || scopes.units || scopes.items || scopes.parties || scopes.accounts || scopes.settings) {
          renderHeaderAndSelectors();
        }
        if (scopes.stock) {
          updateLowStockAlertBadges();
          if (document.getElementById('inv-type')?.value) filterInvItems(true);
          filterTrfItems(true);
          if (!document.getElementById('wh-inventory')?.classList.contains('hidden')) renderItemsTable();
          if (!document.getElementById('wh-branch-items')?.classList.contains('hidden')) renderBranchMinItemsTable();
          if (!document.getElementById('wh-low-stock')?.classList.contains('hidden')) fetchLowStockReport();
          recalcMfgCost();
        }
        if (scopes.mfg || scopes.transfers || scopes.adjustments || scopes.items || scopes.categories || scopes.units || scopes.parties || scopes.branches || scopes.profiles || scopes.cash) {
          renderAllTables();
        }
        if (scopes.parties && !document.getElementById('cb-vouchers')?.classList.contains('hidden')) {
          filterVchParties();
        }
        if (scopes.accounts && !document.getElementById('rep-panel-accounts')?.classList.contains('hidden')) {
          renderAccountsTreeTable();
        }
      } catch (err) {
        updateConnBadge(false);
        toast('تعذر تحديث الأرصدة من السيرفر — تحقق من الإنترنت', 'error');
        console.error(err);
      }
    }

    let itemsPiecesHydrating = false;
    async function ensureItemsPiecesFields() {
      if (!sb || !Array.isArray(state.items) || state.items.length === 0) return;
      const sample = state.items[0];
      if ('pieces_per_unit' in sample) return;
      if (itemsPiecesHydrating) return;
      itemsPiecesHydrating = true;
      try {
        const { data, error } = await fetchAllRows(() =>
          sb.from('items').select('id, pieces_per_unit').not('pieces_per_unit', 'is', null).order('id')
        );
        if (!error && Array.isArray(data)) {
          const byId = new Map(data.map(r => [Number(r.id), Number(r.pieces_per_unit || 0) || null]));
          state.items.forEach(it => {
            it.pieces_per_unit = byId.has(Number(it.id)) ? byId.get(Number(it.id)) : null;
          });
        }
      } catch (_) {
      } finally {
        itemsPiecesHydrating = false;
      }
    }

    let accountsMetaHydrating = false;
    async function ensureAccountsMetaFields() {
      if (!sb || !Array.isArray(state.accounts) || state.accounts.length === 0) return;
      const sample = state.accounts[0];
      if (('allowed_branch_ids' in sample) && ('currency' in sample)) return;
      if (accountsMetaHydrating) return;
      accountsMetaHydrating = true;
      try {
        const { data, error } = await sb.from('accounts').select('id, currency, allowed_branch_ids');
        if (!error && Array.isArray(data)) {
          const byId = new Map(data.map(r => [Number(r.id), r]));
          state.accounts.forEach(a => {
            const meta = byId.get(Number(a.id));
            if (meta) {
              a.currency = meta.currency || null;
              a.allowed_branch_ids = Array.isArray(meta.allowed_branch_ids) ? meta.allowed_branch_ids : null;
            } else {
              if (!('currency' in a)) a.currency = null;
              if (!('allowed_branch_ids' in a)) a.allowed_branch_ids = null;
            }
          });
        }
      } catch (_) {
      } finally {
        accountsMetaHydrating = false;
      }
    }

    function isBranchAllowedForAccount(acc, branchId) {
      if (!acc) return false;
      const ids = acc.allowed_branch_ids;
      if (!Array.isArray(ids) || ids.length === 0) return true;
      const bid = Number(branchId || 0);
      if (!bid) return false;
      return ids.map(Number).includes(bid);
    }

    let lastDataSyncAt = 0;
    let silentSyncInProgress = false;

    async function refreshAllData(silent = false) {
      try {
        const isAdmin = userProfile.role === 'admin';
        const isOwner = userProfile.role === 'owner';
        const isPurch = userProfile.role === 'purchasing';
        const needLogo = !state.settings?.company_logo;
        const canSeePlSnaps = isAdmin || isPurch || isOwner;
        const [bootRes, polRes, myPwdRes, allPwdRes, brPhoneRes, plSnapRes] = await Promise.all([
          sb.rpc('rpc_get_boot_payload', { p_include_logo: needLogo }),
          sb.from('settings').select('allow_branch_price_edit, branch_max_discount_pct, wholesale_rounding_step, rounding_mode').eq('id', 1).single(),
          currentUser?.id ? sb.from('user_profiles').select('must_change_password').eq('id', currentUser.id).single() : Promise.resolve({ data: null }),
          isAdmin ? sb.from('user_profiles').select('id, must_change_password') : Promise.resolve({ data: null }),
          sb.from('branches').select('id, phone'),
          canSeePlSnaps ? sb.from('price_list_snapshots').select('list_type, snapshot, exchange_rate, saved_at') : Promise.resolve({ data: [] })
        ]);
        const { data: bootData, error: bootErr } = bootRes;

        let bootPendingBadDebts = null;
        if (!bootErr && bootData && bootData.settings) {
          const prevLogo = state.settings?.company_logo || '';
          state.settings = bootData.settings;
          if (!polRes?.error && polRes?.data) {
            state.settings.allow_branch_price_edit = polRes.data.allow_branch_price_edit === true;
            state.settings.branch_max_discount_pct = Number(polRes.data.branch_max_discount_pct || 0);
            if (polRes.data.wholesale_rounding_step) state.settings.wholesale_rounding_step = polRes.data.wholesale_rounding_step;
            if (polRes.data.rounding_mode) state.settings.rounding_mode = polRes.data.rounding_mode;
          }
          if (!needLogo && !state.settings.company_logo && prevLogo) state.settings.company_logo = prevLogo;
          if (bootData.profile) userProfile = bootData.profile;
          if (!myPwdRes?.error && myPwdRes?.data) {
            userProfile.must_change_password = myPwdRes.data.must_change_password === true;
          }
          state.branches = bootData.branches || [];
          if (!brPhoneRes?.error && Array.isArray(brPhoneRes?.data)) {
            const phMap = new Map(brPhoneRes.data.map(r => [Number(r.id), r.phone || '']));
            state.branches.forEach(b => { if (phMap.has(Number(b.id))) b.phone = phMap.get(Number(b.id)); });
          }
          state.cashboxes = bootData.cashboxes || [];
          state.categories = bootData.categories || [];
          state.units = bootData.units || [];
          state.items = bootData.items || [];
          state.branchStock = bootData.branch_stock || [];
          state.parties = bootData.parties || [];
          state.accounts = bootData.accounts || [];
          state.profiles = bootData.profiles || [];
          if (isAdmin && !allPwdRes?.error && Array.isArray(allPwdRes?.data)) {
            const pwdMap = new Map(allPwdRes.data.map(r => [r.id, r.must_change_password === true]));
            state.profiles.forEach(p => { if (pwdMap.has(p.id)) p.must_change_password = pwdMap.get(p.id); });
          }
          bootPendingBadDebts = Number(bootData.pending_bad_debts || 0);
          if (bootData.alerts && typeof applyActionAlerts === 'function') {
            applyActionAlerts(bootData.alerts, { announce: false });
          } else if (typeof updateStockRequestAlertBadges === 'function') {
            updateStockRequestAlertBadges(Number(bootData.pending_stock_requests || 0));
          }
          applyLoadedPriceListSnapshots(plSnapRes);
          if (!document.getElementById('wh-mfg')?.classList.contains('hidden')) await ensureLazyLoaded('mfg', true);
          if (!document.getElementById('cb-transfers')?.classList.contains('hidden') || !document.getElementById('wh-transfer')?.classList.contains('hidden')) await ensureLazyLoaded('transfers', true);
          if (isAdmin && !document.getElementById('wh-adjust')?.classList.contains('hidden')) await ensureLazyLoaded('adjustments', true);
        } else {
          const queries = [
            sb.from('settings').select('*').eq('id', 1).single(),
            sb.from('branches').select('*').order('id'),
            isOwner ? Promise.resolve({ data: [] }) : sb.from('cashboxes').select('*').order('id'),
            sb.from('categories').select('*').order('id'),
            sb.from('units').select('*').order('id'),
            fetchAllRows(() => sb.from('items').select(ITEMS_SAFE_COLS).order('name').order('id')),
            fetchAllRows(() => sb.from('branch_stock').select(BRANCH_STOCK_SAFE_COLS).order('branch_id').order('item_id')),
            isOwner ? Promise.resolve({ data: [] }) : fetchAllRows(() => sb.from('parties').select('*').order('name').order('id')),
            isOwner ? Promise.resolve({ data: [] }) : fetchAllRows(() => sb.from('accounts').select('*').order('code').order('id')),
            (isOwner || isPurch) ? Promise.resolve({ data: [] }) : sb.from('manufacturing_orders').select(MFG_ORDERS_SAFE_COLS).order('id', { ascending: false }).limit(40),
            isOwner ? Promise.resolve({ data: [] }) : sb.from('transfers').select(TRANSFERS_SAFE_COLS).order('id', { ascending: false }).limit(40),
            isAdmin ? sb.from('user_profiles').select('*') : Promise.resolve({ data: [] }),
            isAdmin ? sb.from('stock_adjustments').select('*').order('id', { ascending: false }).limit(60) : Promise.resolve({ data: [] }),
            canSeePlSnaps ? sb.from('price_list_snapshots').select('list_type, snapshot, exchange_rate, saved_at') : Promise.resolve({ data: [] }),
            (isAdmin || isPurch) ? sb.rpc('rpc_get_cost_overlay') : Promise.resolve({ data: null })
          ];
          const [
            resSet, resBr, resCb, resCat, resUnit, resItems, resStock,
            resParties, resAcc, resMfg, resTrf, resProf, resStockAdj, resPlSnap, resCostOv
          ] = await Promise.all(queries);

          if (resSet.data) state.settings = resSet.data;
          state.branches = resBr.data || [];
          state.cashboxes = resCb.data || [];
          state.categories = resCat.data || [];
          state.units = resUnit.data || [];
          state.items = resItems.data || [];
          state.branchStock = resStock.data || [];
          state.parties = resParties.data || [];
          state.accounts = resAcc.data || [];
          state.mfgOrders = resMfg.data || [];
          state.transfers = resTrf.data || [];
          state.profiles = resProf.data || [];
          state.stockAdjustments = resStockAdj.data || [];
          if (!resCostOv?.error && resCostOv?.data) applyCostOverlay(resCostOv.data);
          applyLoadedPriceListSnapshots(resPlSnap);
        }

        await Promise.all([ensureAccountsMetaFields(), ensureItemsPiecesFields()]);
        rebuildStateMaps();
        invalidateScreenCaches('all');
        lastDataSyncAt = Date.now();
        updateConnBadge(true);
        applySystemLockState({
          role: userProfile.role,
          is_active: userProfile.is_active !== false,
          maintenance_mode: state.settings.maintenance_mode === true,
          maintenance_message: state.settings.maintenance_message,
          min_app_version: Number(state.settings.min_app_version || 1)
        });
        enforceMandatoryPasswordChange();
        renderHeaderAndSelectors();
        renderAllTables();
        updateLowStockAlertBadges();
        if (bootPendingBadDebts !== null) {
          if (isAdmin || userProfile.role === 'branch') updateBadDebtAlertBadges(bootPendingBadDebts);
        } else if (isAdmin || userProfile.role === 'branch') {
          refreshBadDebtBadge();
        }
        if (!document.getElementById('wh-branch-items')?.classList.contains('hidden')) renderBranchMinItemsTable();
        if (!document.getElementById('wh-low-stock')?.classList.contains('hidden')) fetchLowStockReport();
        if (document.getElementById('inv-type').value) onInvoiceTypeChange();
        recalcMfgCost();
        onVoucherTypeChange();

        // Refresh whichever report panel is currently open
        if (!document.getElementById('sec-reports').classList.contains('hidden')) {
          onReportsFilterChange();
        }
        if (isAdmin && !document.getElementById('sec-partners').classList.contains('hidden')) {
          fetchPartnersDashboard();
        }
        if (!document.getElementById('sec-employees')?.classList.contains('hidden')) {
          if ((!document.getElementById('emp-detail-view')?.classList.contains('hidden') || !document.getElementById('emp-stmt-view')?.classList.contains('hidden')) && activeEmployeeId) {
            fetchEmployeeStatement();
          } else {
            fetchEmployeesSummary();
          }
        }
        const ownSecOpen = !document.getElementById('sec-owner')?.classList.contains('hidden');
        const ownLiqOpen = ownSecOpen && !document.getElementById('own-panel-liquidity')?.classList.contains('hidden');
        if (isOwner) {
          applyOwnerPermissionsUI();
          // Avoid duplicate rpc_get_owner_liquidity call if the liquidity panel itself is about to fetch it
          if (!ownLiqOpen) await refreshOwnerHeaderCash();
        }
        if (ownSecOpen) {
          if (!document.getElementById('own-panel-exec')?.classList.contains('hidden')) fetchOwnerFinancialCockpit();
          else if (!document.getElementById('own-panel-wholesale')?.classList.contains('hidden')) renderWholesalePriceList();
          else if (!document.getElementById('own-panel-branch-prices')?.classList.contains('hidden')) renderBranchPriceList();
          else if (!document.getElementById('own-panel-price-audit')?.classList.contains('hidden') && !document.getElementById('aud-detail-wrap')?.classList.contains('hidden')) refreshActiveAuditPanel();
          else if (ownLiqOpen) fetchOwnerDistAndBranches();
        }
      } catch (err) {
        updateConnBadge(false);
        if (!silent) toast('تعذر تحديث البيانات من السيرفر — تحقق من الإنترنت', 'error');
        console.error(err);
      }
    }

    function getActiveBranchId(selectId) {
      if (userProfile.role === 'branch') return userProfile.branch_id;
      if (userProfile.role === 'purchasing' && selectId !== 'inv-branch') return userProfile.branch_id;
      const el = document.getElementById(selectId);
      return el && el.value ? Number(el.value) : null;
    }
    function getBranchName(id) { return stateMaps.branches.get(Number(id))?.name || state.branches.find(b => b.id === id)?.name || `#${id}`; }
    function getBranchColorClass(branchId, fallbackName = '') {
      let br = null;
      if (branchId !== null && branchId !== undefined && branchId !== '') {
        br = stateMaps.branches.get(Number(branchId)) || (state.branches || []).find(b => Number(b.id) === Number(branchId)) || null;
      }
      if (!br && fallbackName) {
        const nm = String(fallbackName).trim();
        br = (state.branches || []).find(b => String(b.name || '').trim() === nm) || null;
      }
      if (br) {
        if (br.branch_type === 'hq') return 'br-c-hq';
        if (br.branch_type === 'purchasing') return 'br-c-purch';
        const posBranches = (state.branches || [])
          .filter(b => b.branch_type === 'branch')
          .sort((a, b) => Number(a.id) - Number(b.id));
        const posIdx = posBranches.findIndex(b => Number(b.id) === Number(br.id));
        const idx = posIdx >= 0 ? (posIdx % 10) : (Math.abs(Number(br.id || 0)) % 10);
        return `br-c-${idx}`;
      }
      const key = String(fallbackName || branchId || '');
      let hash = 0;
      for (let i = 0; i < key.length; i++) hash = ((hash * 31) + key.charCodeAt(i)) >>> 0;
      return `br-c-${hash % 10}`;
    }
    function renderBranchBadge(branchId, fallbackName = '') {
      const name = fallbackName || (branchId != null ? getBranchName(branchId) : '');
      if (!name) return '';
      const cls = getBranchColorClass(branchId, name);
      return `<span class="br-badge ${cls}"><span class="br-dot"></span>${escapeHtmlText(name)}</span>`;
    }
    function getItemName(id) { return stateMaps.items.get(Number(id))?.name || state.items.find(i => i.id === id)?.name || `#${id}`; }
    function getPartyName(id) { return stateMaps.parties.get(Number(id))?.name || state.parties.find(p => p.id === id)?.name || `#${id}`; }
    function getUnitName(unitId) { return state.units.find(u => Number(u.id) === Number(unitId))?.name || ''; }
    function getStockQty(branchId, itemId) {
      const rec = stateMaps.stock.get(`${Number(branchId)}_${Number(itemId)}`);
      if (rec) return Number(rec.qty || 0);
      return Number(state.branchStock.find(s => Number(s.branch_id) === Number(branchId) && Number(s.item_id) === Number(itemId))?.qty || 0);
    }
    function getBranchMinQty(branchId, itemId) {
      const rec = stateMaps.stock.get(`${Number(branchId)}_${Number(itemId)}`);
      if (rec) return Number(rec.min_qty || 0);
      return Number(state.branchStock.find(s => Number(s.branch_id) === Number(branchId) && Number(s.item_id) === Number(itemId))?.min_qty || 0);
    }
    function canViewAllStock() {
      if (!userProfile) return false;
      if (['admin', 'purchasing', 'owner'].includes(userProfile.role)) return true;
      if (userProfile.role === 'branch') {
        const myBr = (state.branches || []).find(b => Number(b.id) === Number(userProfile.branch_id));
        return myBr?.can_view_all_stock === true;
      }
      return false;
    }

    function computeLowStockRowsFromState(filterBranchId = null) {
      const role = userProfile?.role;
      if (role === 'owner' && getOwnerPermissions().low_stock === false) return [];
      const canSeeAll = canViewAllStock();
      const effBr = canSeeAll ? filterBranchId : userProfile?.branch_id;
      const activeItemsMap = new Map(state.items.filter(i => i.is_active).map(i => [Number(i.id), i]));
      const activeWhMap = new Map(state.branches.filter(b => b.is_active && b.is_warehouse).map(b => [Number(b.id), b]));
      const catMap = new Map(state.categories.map(c => [Number(c.id), c.name]));
      const unitMap = new Map(state.units.map(u => [Number(u.id), u.name]));
      const fmtShort = (n) => fmt(Number(n || 0), 3);

      // Group all active warehouse stock by item_id
      const byItem = new Map();
      for (const bs of (state.branchStock || [])) {
        const brId = Number(bs.branch_id);
        const itemId = Number(bs.item_id);
        const br = activeWhMap.get(brId);
        const it = activeItemsMap.get(itemId);
        if (!br || !it) continue;
        if (!byItem.has(itemId)) byItem.set(itemId, { item: it, list: [] });
        byItem.get(itemId).list.push({
          branch_id: brId,
          branch_name: br.name,
          qty: Number(bs.qty || 0),
          min_qty: Number(bs.min_qty || 0)
        });
      }

      const rows = [];
      if (!effBr) {
        // Company-wide consolidated mode
        for (const { item: it, list } of byItem.values()) {
          const companyQty = Number(list.reduce((s, x) => s + x.qty, 0).toFixed(4));
          const companyMin = Number(list.reduce((s, x) => s + (x.min_qty > 0 ? x.min_qty : 0), 0).toFixed(4));
          if (companyMin <= 0) continue;
          const lowBrs = list.filter(x => x.min_qty > 0 && x.qty <= x.min_qty).sort((a, b) => a.qty - b.qty || a.branch_name.localeCompare(b.branch_name, 'ar'));
          const surplusBrs = list.filter(x => x.qty > x.min_qty).sort((a, b) => (b.qty - b.min_qty) - (a.qty - a.min_qty) || a.branch_name.localeCompare(b.branch_name, 'ar'));
          if (companyQty > companyMin && lowBrs.length === 0) continue;

          const isPurchase = companyQty <= companyMin;
          const severity = companyQty <= 0 ? 'out' : (isPurchase ? 'low' : 'transfer');
          const actionType = isPurchase ? 'purchase' : 'transfer';
          const lowShortage = Number(lowBrs.reduce((s, x) => s + Math.max(0, x.min_qty - x.qty), 0).toFixed(4));
          const surplusQty = Number(surplusBrs.reduce((s, x) => s + Math.max(0, x.qty - x.min_qty), 0).toFixed(4));

          rows.push({
            branch_id: null,
            branch_name: 'إجمالي الشركة',
            item_id: it.id,
            item_name: it.name,
            item_type: it.item_type,
            category_id: it.category_id,
            category_name: catMap.get(Number(it.category_id)) || '-',
            unit_name: unitMap.get(Number(it.unit_id)) || '-',
            qty: companyQty,
            min_qty: companyMin,
            shortage_qty: isPurchase ? Number(Math.max(0, companyMin - companyQty).toFixed(4)) : lowShortage,
            other_stock_qty: surplusQty,
            other_surplus_qty: surplusQty,
            low_branches_count: lowBrs.length,
            low_branches_detail: lowBrs.map(x => `${x.branch_name} (${fmtShort(x.qty)}/${fmtShort(x.min_qty)})`).join(' • '),
            surplus_branches_detail: surplusBrs.map(x => `${x.branch_name} (${fmtShort(x.qty)})`).join(' • '),
            severity,
            action_type: actionType
          });
        }
        const rank = (s) => (s === 'out' ? 0 : (s === 'low' ? 1 : 2));
        rows.sort((a, b) => rank(a.severity) - rank(b.severity) || b.shortage_qty - a.shortage_qty || a.item_name.localeCompare(b.item_name, 'ar'));
      } else {
        // Single-branch mode
        for (const { item: it, list } of byItem.values()) {
          const cur = list.find(x => x.branch_id === Number(effBr));
          if (!cur || cur.min_qty <= 0 || cur.qty > cur.min_qty) continue;
          const shortage = Number(Math.max(0, cur.min_qty - cur.qty).toFixed(4));
          const others = list.filter(x => x.branch_id !== Number(effBr));
          const otherStock = Number(others.reduce((s, x) => s + Math.max(0, x.qty), 0).toFixed(4));
          const otherSurplus = Number(others.reduce((s, x) => s + Math.max(0, x.qty - x.min_qty), 0).toFixed(4));
          const companyQty = list.reduce((s, x) => s + x.qty, 0);
          const companyMin = list.reduce((s, x) => s + (x.min_qty > 0 ? x.min_qty : 0), 0);
          const otherDetail = others.filter(x => x.qty > 0)
            .sort((a, b) => (b.qty - b.min_qty) - (a.qty - a.min_qty) || b.qty - a.qty)
            .map(x => `${x.branch_name}: ${fmtShort(x.qty)}`).join(' • ');

          let actionType = 'branch_low';
          if (canSeeAll) {
            if ((otherSurplus >= shortage && otherSurplus > 0) || (otherStock > 0 && companyQty > companyMin)) actionType = 'transfer';
            else actionType = 'purchase';
          }
          rows.push({
            branch_id: cur.branch_id,
            branch_name: cur.branch_name,
            item_id: it.id,
            item_name: it.name,
            item_type: it.item_type,
            category_id: it.category_id,
            category_name: catMap.get(Number(it.category_id)) || '-',
            unit_name: unitMap.get(Number(it.unit_id)) || '-',
            qty: cur.qty,
            min_qty: cur.min_qty,
            shortage_qty: shortage,
            other_stock_qty: canSeeAll ? otherStock : null,
            other_surplus_qty: canSeeAll ? otherSurplus : null,
            other_warehouses_detail: canSeeAll ? otherDetail : '',
            severity: cur.qty <= 0 ? 'out' : 'low',
            action_type: actionType
          });
        }
        rows.sort((a, b) => (a.severity === 'out' ? 0 : 1) - (b.severity === 'out' ? 0 : 1) || (a.action_type === 'purchase' ? 0 : 1) - (b.action_type === 'purchase' ? 0 : 1) || b.shortage_qty - a.shortage_qty || a.item_name.localeCompare(b.item_name, 'ar'));
      }
      return rows;
    }
    function updateLowStockAlertBadges(overrideCount = null) {
      const count = overrideCount !== null ? Number(overrideCount || 0) : computeLowStockRowsFromState(null).length;
      const text = count > 99 ? '99+' : String(count);
      document.querySelectorAll('.low-stock-badge').forEach(el => {
        el.textContent = text;
        el.classList.toggle('hidden', count <= 0);
      });
    }

    let stockMonitorDefaultedForUid = null;

    function renderHeaderAndSelectors() {
      const role = userProfile.role;
      const isAdmin = role === 'admin';
      const isPurch = role === 'purchasing';
      const isOwner = role === 'owner';
      applyHeaderDisplayName();

      const targetBr = isAdmin ? null : userProfile.branch_id;
      const cbs = targetBr ? state.cashboxes.filter(c => c.branch_id === targetBr) : state.cashboxes;
      const sumSyp = cbs.filter(c => c.currency === 'SYP').reduce((a, b) => a + Number(b.balance || 0), 0);
      const sumUsd = cbs.filter(c => c.currency === 'USD').reduce((a, b) => a + Number(b.balance || 0), 0);
      document.getElementById('hdr-cash-syp').innerHTML = fmtSypHtml(sumSyp, 0);
      document.getElementById('hdr-cash-usd').innerHTML = fmtUsdHtml(sumUsd, 3);
      document.getElementById('hdr-rate').textContent = `${fmt(state.settings.exchange_rate, 0)}`;

      const fmtBranchOpt = (b) => b.branch_type === 'hq' ? `🏛️ ${b.name} (الخزينة المركزية)` : b.name;
      const warehousesAll = state.branches.filter(b => b.is_warehouse && b.is_active);
      const warehousesNoHq = warehousesAll.filter(b => b.branch_type !== 'hq');
      const visibleWarehouses = isAdmin ? warehousesAll : warehousesNoHq;
      const allActiveBr = state.branches.filter(b => b.is_active);

      const activeBrNoHq = allActiveBr.filter(b => b.branch_type !== 'hq');
      const visibleActiveBr = isAdmin ? allActiveBr : activeBrNoHq;
      const brOpts = visibleActiveBr.map(b => `<option value="${b.id}">${fmtBranchOpt(b)}</option>`).join('');
      const whOpts = visibleWarehouses.map(b => `<option value="${b.id}">${fmtBranchOpt(b)}</option>`).join('');
      const whNoHqOpts = warehousesNoHq.map(b => `<option value="${b.id}">${escapeHtmlText(b.name)}</option>`).join('');

      // Exclude user's own branch AND HQ cashbox completely from non-admin (branch & purchasing) lists
      const trfCashToList = isAdmin ? allActiveBr : activeBrNoHq.filter(b => b.id !== userProfile.branch_id);
      const trfCashToOpts = trfCashToList.map(b => `<option value="${b.id}">${fmtBranchOpt(b)}</option>`).join('');
      const trfStockToList = isAdmin ? warehousesAll : warehousesNoHq.filter(b => b.id !== userProfile.branch_id);
      const trfStockToOpts = trfStockToList.map(b => `<option value="${b.id}">${fmtBranchOpt(b)}</option>`).join('');

      const setMandatory = (id, lbl, opts) => {
        const el = document.getElementById(id);
        if (!el) return;
        const prev = el.value;
        el.innerHTML = `<option value="">${lbl}</option>` + opts;
        if (prev && [...el.options].some(o => o.value === prev)) el.value = prev;
      };

      // Operational forms: MANDATORY explicit branch selection (no default branch[0]!)
      setMandatory('vch-branch', '-- اختر الفرع / الصندوق (إلزامي) --', brOpts);
      setMandatory('trf-cash-to', '-- اختر الصندوق المستلم (إلزامي) --', trfCashToOpts);
      setMandatory('inv-branch', '-- اختر المستودع / الفرع (إلزامي) --', whOpts);
      setMandatory('adj-branch', '-- اختر المستودع / الفرع (إلزامي) --', whOpts);
      setMandatory('trf-stock-to', '-- اختر المستودع المستلم (إلزامي) --', trfStockToOpts);
      setMandatory('adj-ent-branch', '-- اختر الفرع (إلزامي) --', brOpts);
      setMandatory('cbadj-branch', '-- اختر الصندوق / الفرع (إلزامي) --', brOpts);
      setMandatory('mje-branch', '-- اختر الفرع (إلزامي) --', brOpts);
      setMandatory('opn-branch', '-- اختر الفرع (إلزامي) --', brOpts);
      setMandatory('prt-tx-branch', '-- اختر الصندوق (الإدارة أو فرع) --', brOpts);

      const invCashBr = document.getElementById('inv-cash-branch');
      if (invCashBr) {
        const prev = invCashBr.value;
        invCashBr.innerHTML = `<option value="">نفس صندوق المستودع</option>` + brOpts;
        if (prev && [...invCashBr.options].some(o => o.value === prev)) invCashBr.value = prev;
      }

      const trfCashFrom = document.getElementById('trf-cash-from');
      if (trfCashFrom) {
        if (isAdmin) { setMandatory('trf-cash-from', '-- اختر الصندوق المرسل (إلزامي) --', brOpts); trfCashFrom.disabled = false; }
        else { trfCashFrom.innerHTML = `<option value="${userProfile.branch_id}">${escapeHtmlText(getBranchName(userProfile.branch_id))}</option>`; trfCashFrom.disabled = true; }
      }
      const trfStockFrom = document.getElementById('trf-stock-from');
      if (trfStockFrom) {
        if (isAdmin) { setMandatory('trf-stock-from', '-- اختر المستودع المرسل (إلزامي) --', whOpts); trfStockFrom.disabled = false; }
        else { trfStockFrom.innerHTML = `<option value="${userProfile.branch_id}">${escapeHtmlText(getBranchName(userProfile.branch_id))}</option>`; trfStockFrom.disabled = true; }
      }

      // Report filters: allow "all" (with optional first-load default for Main Warehouse)
      const setFilter = (id, allLbl, opts, forceDefault = null) => {
        const el = document.getElementById(id);
        if (!el) return;
        const target = forceDefault !== null ? String(forceDefault) : (el.value || 'all');
        el.innerHTML = `<option value="all">${allLbl}</option>` + opts;
        if ([...el.options].some(o => o.value === target)) el.value = target;
      };
      setFilter('cb-st-branch', 'كافة الصناديق', brOpts);
      setFilter('cb-exp-branch', 'كافة الصناديق', brOpts);
      setFilter('rep-branch-filter', 'كافة الفروع (تقرير إجمالي)', brOpts);
      setFilter('inv-hist-branch', 'كافة الفروع', whOpts);
      const canMonStock = canViewAllStock();
      document.querySelectorAll('.stock-monitor-only').forEach(el => el.classList.toggle('hidden', !canMonStock));
      const stockMonWhOpts = canMonStock ? whOpts : '';
      const stockMonLowOpts = canMonStock ? whNoHqOpts : '';
      const myBranchIdStr = userProfile?.branch_id ? String(userProfile.branch_id) : null;
      const hasMyWhInList = Boolean(myBranchIdStr) && warehousesNoHq.some(b => String(b.id) === myBranchIdStr);
      const isMainWhFirstInit = role === 'branch' && canMonStock && hasMyWhInList && stockMonitorDefaultedForUid !== userProfile.id;
      const mainWhDefaultBr = isMainWhFirstInit ? myBranchIdStr : null;
      setFilter('inv-report-warehouse', 'كافة المستودعات', stockMonWhOpts, mainWhDefaultBr);
      setFilter('im-warehouse', 'كافة المستودعات', stockMonWhOpts, mainWhDefaultBr);
      setFilter('low-stock-warehouse', 'كافة الفروع (إجمالي الشركة)', stockMonLowOpts, mainWhDefaultBr);
      if (isMainWhFirstInit) stockMonitorDefaultedForUid = userProfile.id;
      setMandatory('req-from-branch', '-- اختر الفرع الطالب --', whNoHqOpts);
      const reqToList = isAdmin ? warehousesNoHq : warehousesNoHq.filter(b => Number(b.id) !== Number(userProfile?.branch_id));
      const reqToOpts = reqToList.map(b => `<option value="${b.id}">${b.can_view_all_stock ? '🏭 ' : ''}${escapeHtmlText(b.name)}${b.can_view_all_stock ? ' (المستودع الرئيسي)' : ''}</option>`).join('');
      setMandatory('req-to-branch', '-- اختر المستودع المستهدف --', reqToOpts);
      const reqToEl = document.getElementById('req-to-branch');
      if (reqToEl && !reqToEl.value) {
        const mainWh = reqToList.find(b => b.can_view_all_stock === true);
        if (mainWh) reqToEl.value = String(mainWh.id);
      }
      const ownBrOpts = activeBrNoHq.map(b => `<option value="${b.id}">${b.branch_type === 'purchasing' ? '🛒 ' : ''}${escapeHtmlText(b.name)}</option>`).join('');
      setFilter('own-exec-branch', 'كافة الفروع (إجمالي الشركة)', ownBrOpts);
      setMandatory('bd-branch-select', '-- اختر الفرع --', whNoHqOpts);
      setFilter('bd-branch-filter', 'كافة الفروع', whNoHqOpts);
      setFilter('own-aud-branch', 'كافة الفروع', whNoHqOpts);
      setFilter('emp-branch-filter', 'كافة الفروع', brOpts);
      setMandatory('emp-f-branch', '-- اختر الفرع (إلزامي) --', brOpts);
      setMandatory('emp-tx-cash-branch', '-- اختر الصندوق (إلزامي) --', brOpts);

      const partyBr = document.getElementById('party-branch');
      if (partyBr) {
        const prevPBr = partyBr.value;
        partyBr.innerHTML = `<option value="">-- اختر الفرع التابع له الزبون --</option>` + whNoHqOpts;
        if (prevPBr && [...partyBr.options].some(o => o.value === prevPBr)) partyBr.value = prevPBr;
      }

      const invHistType = document.getElementById('inv-hist-type');
      if (invHistType) {
        const prev = invHistType.value || 'all';
        let opts = `<option value="all">كافة الأنواع</option>`;
        if (isAdmin) opts += `<option value="sale">فاتورة بيع</option><option value="sale_return">مرتجع بيع</option><option value="purchase">فاتورة شراء</option><option value="purchase_return">مرتجع شراء</option>`;
        else if (isPurch) opts += `<option value="purchase">فاتورة شراء</option><option value="purchase_return">مرتجع شراء</option>`;
        else opts += `<option value="sale">فاتورة بيع</option><option value="sale_return">مرتجع بيع</option>`;
        invHistType.innerHTML = opts;
        if ([...invHistType.options].some(o => o.value === prev)) invHistType.value = prev;
      }

      document.getElementById('item-category').innerHTML = state.categories.map(c => `<option value="${c.id}">${escapeHtmlText(c.name)}</option>`).join('');
      const unitOptsHtml = state.units.map(u => `<option value="${u.id}">${escapeHtmlText(u.name)}</option>`).join('');
      document.getElementById('item-unit').innerHTML = unitOptsHtml;
      const majorUnitEl = document.getElementById('item-major-unit');
      if (majorUnitEl) {
        const prevMu = majorUnitEl.value;
        majorUnitEl.innerHTML = `<option value="">-- بدون وحدة كبرى --</option>` + unitOptsHtml;
        if (prevMu && [...majorUnitEl.options].some(o => o.value === prevMu)) majorUnitEl.value = prevMu;
      }
      const sortedCats = [...state.categories].sort((a, b) => arAlphaCompare(a.name, b.name));
      const catOptsHtml = sortedCats.map(c => `<option value="${c.id}">${escapeHtmlText(c.name)}</option>`).join('');
      setFilter('cards-items-category', 'كافة الأصناف', catOptsHtml);
      setFilter('pr-category', 'كافة الأصناف', catOptsHtml);
      setFilter('inv-report-category', 'الكل', catOptsHtml);
      setFilter('br-min-category', 'الكل', catOptsHtml);
      setFilter('low-stock-category', 'الكل', catOptsHtml);
      setFilter('own-wh-cat', 'كافة الأصناف', catOptsHtml);
      setFilter('own-bp-cat', 'كافة الأصناف', catOptsHtml);
      setFilter('own-mu-cat', 'كافة الأصناف', catOptsHtml);
      if (isAdmin) populateOwnerPermissionCheckboxes();

      // Parent account selector for adding new accounts in Chart of Accounts
      const accParentEl = document.getElementById('acc-parent');
      if (accParentEl) {
        const validParents = state.accounts.filter(a => a.is_group && ['12000', '11600', '21000', '21200', '30000', '42000', '52000'].includes(a.code));
        accParentEl.innerHTML = validParents.map(a => `<option value="${a.id}" data-group="${a.group_no}">[${escapeHtmlText(a.code)}] ${escapeHtmlText(a.name)}</option>`).join('');
        onAccountParentChange();
      }
      if (typeof renderAccountBranchCheckboxes === 'function' && typeof getCheckedAccountBranchIds === 'function') {
        renderAccountBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', getCheckedAccountBranchIds('v106-add-br-chk'));
      }

      filterVchAccounts();
      filterRepAccounts(false);

      filterAdjItems(true);
      filterTrfItems(true);
      filterMfgOutputItems(true);
      filterMfgInputItems(true);
      filterItemMovementItems(false);
      filterRepParties(false);

      // Opening balance selectors
      const opnParty = document.getElementById('opn-party');
      if (opnParty) opnParty.innerHTML = state.parties.map(p => {
        const brTag = (p.party_type === 'customer' && p.branch_id) ? ` — ${getBranchName(p.branch_id)}` : '';
        return `<option value="${p.id}">${escapeHtmlText(p.name)}${escapeHtmlText(brTag)} (${p.party_type === 'customer' ? 'زبون' : 'مورد'} - ${p.currency})</option>`;
      }).join('');
      const opnAcc = document.getElementById('opn-account');
      if (opnAcc) {
        const eligible = state.accounts.filter(a => !a.is_group && a.is_active && [1, 2, 3].includes(Number(a.group_no)) && !['cash_usd', 'cash_syp', 'cash_in_transit', 'inventory', 'stock_in_transit', 'ar_control', 'ap_control', 'interbranch', 'capital'].includes(a.account_role));
        opnAcc.innerHTML = eligible.map(a => `<option value="${a.id}">[${escapeHtmlText(a.code)}] ${escapeHtmlText(a.name)}</option>`).join('');
      }

      const comp = getCompanyProfile();
      document.getElementById('set-company-name').value = comp.name;
      document.getElementById('set-company-phone').value = comp.phone;
      document.getElementById('set-company-address').value = comp.address;
      document.getElementById('set-company-cr').value = comp.cr_no;
      document.getElementById('set-company-tax').value = comp.tax_no;
      document.getElementById('set-company-footer').value = comp.footer;
      pendingCompanyLogo = comp.logo || '';
      updateCompanyLogoPreview();
      document.getElementById('set-rate').value = state.settings.exchange_rate || 15000;
      document.getElementById('set-rounding').value = state.settings.rounding_step || 100;
      const whRndEl = document.getElementById('set-wh-rounding');
      if (whRndEl) whRndEl.value = state.settings.wholesale_rounding_step || state.settings.rounding_step || 100;
      const rndModeEl = document.getElementById('set-rounding-mode');
      if (rndModeEl) rndModeEl.value = ['nearest', 'up', 'down'].includes(state.settings.rounding_mode) ? state.settings.rounding_mode : 'nearest';
      document.getElementById('set-lock-date').value = state.settings.lock_date || '';
      const autoFxEl = document.getElementById('set-auto-revalue-fx');
      if (autoFxEl) autoFxEl.checked = state.settings.auto_revalue_fx !== false;
      const negCashEl = document.getElementById('set-allow-neg-cash');
      if (negCashEl) negCashEl.checked = state.settings.allow_negative_cash === true;
      const brPriceEl = document.getElementById('set-allow-br-price-edit');
      if (brPriceEl) brPriceEl.checked = state.settings.allow_branch_price_edit === true;
      const hideUsdEl = document.getElementById('set-hide-usd-stmt-branding');
      if (hideUsdEl) hideUsdEl.checked = isHideUsdStmtBrandingEnabled();
      const brDiscEl = document.getElementById('set-br-max-disc-pct');
      if (brDiscEl) brDiscEl.value = Number(state.settings.branch_max_discount_pct || 0);
      if (typeof syncBranchPriceLockUI === 'function') syncBranchPriceLockUI();
      renderMaintenanceSettingsUI();
      const fxrRateEl = document.getElementById('fxr-rate');
      if (fxrRateEl && !fxrRateEl.value) fxrRateEl.value = state.settings.exchange_rate || 15000;
      document.getElementById('inv-paid-usd-rate').value = state.settings.exchange_rate || 15000;
    }

    // =========================================================================
    // 1. INVOICES & POS
    // =========================================================================
    function toggleInvoiceHeaderCollapse(forceState) {
      const card = document.getElementById('inv-card-header');
      const body = document.getElementById('inv-header-body');
      const sum = document.getElementById('inv-header-summary');
      const btn = document.getElementById('btn-toggle-inv-header');
      if (!card || !body || !sum || !btn) return;
      const shouldCollapse = typeof forceState === 'boolean' ? forceState : !card.classList.contains('is-collapsed');
      card.classList.toggle('is-collapsed', shouldCollapse);
      body.classList.toggle('hidden', shouldCollapse);
      sum.classList.toggle('hidden', !shouldCollapse);
      btn.innerHTML = shouldCollapse ? `${uiIcon('chev-dn')} فتح الترويسة` : `${uiIcon('chev-up')} طي الترويسة`;
      if (shouldCollapse) updateInvoiceHeaderSummary();
    }

    function updateInvoiceHeaderSummary() {
      const sum = document.getElementById('inv-header-summary');
      if (!sum) return;
      const type = document.getElementById('inv-type')?.value || 'sale';
      const isSale = type.startsWith('sale');
      const curr = document.getElementById('inv-currency')?.value || 'SYP';
      const tier = document.getElementById('inv-price-tier')?.value || 'retail';
      const partySel = document.getElementById('inv-party');
      const partyTxt = (partySel && partySel.value && partySel.selectedOptions[0])
        ? partySel.selectedOptions[0].textContent.trim()
        : 'نقدي مباشر';

      const chips = [];
      if (isSale) {
        chips.push(`<span class="inv-hdr-chip ${tier === 'wholesale' ? 'chip-wh' : ''}">${tier === 'wholesale' ? '📦 جملة' : '🛒 مفرق'}</span>`);
      }
      const brWrap = document.getElementById('inv-branch-wrap');
      const brSel = document.getElementById('inv-branch');
      if (brWrap && !brWrap.classList.contains('hidden') && brSel && brSel.selectedOptions[0]) {
        chips.push(`<span class="inv-hdr-chip">🏪 ${brSel.selectedOptions[0].textContent.trim()}</span>`);
      }
      const cashBrWrap = document.getElementById('inv-cash-branch-wrap');
      const cashBrSel = document.getElementById('inv-cash-branch');
      if (cashBrWrap && !cashBrWrap.classList.contains('hidden') && cashBrSel && cashBrSel.selectedOptions[0]) {
        chips.push(`<span class="inv-hdr-chip">💵 ${cashBrSel.selectedOptions[0].textContent.trim()}</span>`);
      }
      chips.push(`<span class="inv-hdr-chip num">💱 ${curr}</span>`);
      chips.push(`<span class="inv-hdr-chip chip-party">${isSale ? '👤' : '🤝'} ${partyTxt}</span>`);
      sum.innerHTML = chips.join('');
      if (typeof updateInvoiceGrossPartyHint === 'function') updateInvoiceGrossPartyHint();
    }

    function getInvHeaderPriceTier() {
      const type = document.getElementById('inv-type')?.value || '';
      if (!type.startsWith('sale')) return 'retail';
      return document.getElementById('inv-price-tier')?.value === 'wholesale' ? 'wholesale' : 'retail';
    }

    function getActiveInvLinePriceTier() {
      const type = document.getElementById('inv-type')?.value || '';
      if (!type.startsWith('sale')) return 'retail';
      const el = document.getElementById('inv-line-price-tier');
      if (el && (el.value === 'wholesale' || el.value === 'retail')) return el.value;
      return getInvHeaderPriceTier();
    }

    function setInvLinePriceTier(tier, opts = {}) {
      const type = document.getElementById('inv-type')?.value || '';
      const isSale = type.startsWith('sale');
      const headerTier = getInvHeaderPriceTier();
      const normTier = isSale ? (tier === 'wholesale' ? 'wholesale' : 'retail') : 'retail';

      const inp = document.getElementById('inv-line-price-tier');
      if (inp) inp.value = normTier;

      const wrap = document.getElementById('inv-line-tier-wrap');
      if (wrap) {
        wrap.classList.toggle('hidden', !isSale);
        wrap.classList.toggle('is-override', isSale && normTier !== headerTier);
      }
      const btnRet = document.getElementById('btn-inv-lt-retail');
      const btnWh = document.getElementById('btn-inv-lt-wholesale');
      if (btnRet) btnRet.classList.toggle('active', normTier === 'retail');
      if (btnWh) btnWh.classList.toggle('active', normTier === 'wholesale');

      if (!opts.skipPrice && isSale) {
        const itemId = Number(document.getElementById('inv-item-select')?.value || 0);
        const item = state.items.find(i => i.id === itemId);
        if (item) {
          const curr = document.getElementById('inv-currency')?.value || 'SYP';
          const isDual = isDualPieceItem(item);
          const targetSaleUnit = isDual
            ? (opts.keepSaleUnit
                ? (document.getElementById('inv-sale-unit')?.value === 'piece' ? 'piece' : 'base')
                : (normTier === 'wholesale' ? 'base' : 'piece'))
            : 'base';
          setInvSaleUnit(targetSaleUnit, { skipPrice: true });
          const priceVal = getItemSalePriceForUnit(item, normTier, targetSaleUnit, curr);
          document.getElementById('inv-item-price').value = formatNumForInput(priceVal, curr === 'SYP' ? 0 : 4);
          const qtyEl = document.getElementById('inv-item-qty');
          const qty = Number(qtyEl?.value || 0);
          const totEl = document.getElementById('inv-item-line-total');
          if (qty > 0 && priceVal > 0) {
            invLineInputMode = 'qty';
            if (totEl) totEl.value = formatNumForInput(qty * priceVal, curr === 'SYP' ? 0 : 3);
          } else if (invLineInputMode === 'total_qty' && totEl && parseFormattedNum(totEl.value) > 0 && priceVal > 0 && !isItemIntegerOnly(item, targetSaleUnit)) {
            if (qtyEl) qtyEl.value = Number((parseFormattedNum(totEl.value) / priceVal).toFixed(4));
          } else {
            if (totEl) totEl.value = '';
          }
          syncInvLineTotalUI(qty > 0 ? 'price' : 'qty');
        }
      }
      if (activeItemPickerKey === 'inv') renderItemPickerSheet();
    }

    function setInvoicePriceTier(tier, opts = {}) {
      const normTier = tier === 'wholesale' ? 'wholesale' : 'retail';
      const tierInput = document.getElementById('inv-price-tier');
      const prevTier = tierInput?.value || 'retail';
      if (tierInput) tierInput.value = normTier;

      const btnRet = document.getElementById('btn-inv-tier-retail');
      const btnWh = document.getElementById('btn-inv-tier-wholesale');
      if (btnRet) btnRet.className = normTier === 'retail' ? 'btn-primary btn-sm' : 'btn-outline btn-sm';
      if (btnWh) btnWh.className = normTier === 'wholesale' ? 'btn-warning btn-sm' : 'btn-outline btn-sm';

      const type = document.getElementById('inv-type')?.value || '';
      const curr = document.getElementById('inv-currency')?.value || 'SYP';
      setInvLinePriceTier(normTier, { skipPrice: true });
      if (!opts.skipReprice && type.startsWith('sale') && prevTier !== normTier && invLines.length > 0) {
        invLines.forEach(l => {
          const it = state.items.find(x => x.id === l.item_id);
          l.price_tier = normTier;
          if (it) {
            const sUnit = l.sale_unit === 'piece' ? 'piece' : 'base';
            const newP = getItemSalePriceForUnit(it, normTier, sUnit, curr);
            if (sUnit === 'piece') {
              const sQty = Number(l.sale_qty || 0);
              const exactTot = curr === 'SYP' ? Math.round(sQty * newP) : Number((sQty * newP).toFixed(4));
              l.sale_unit_price = newP;
              l.fixed_line_total = exactTot;
              l.unit_price = l.qty > 0 ? Number((exactTot / l.qty).toFixed(4)) : newP;
            } else {
              l.unit_price = newP;
              l.sale_unit_price = newP;
              delete l.fixed_line_total;
            }
          }
        });
        renderInvoiceLines();
        if (!opts.silent) {
          toast(`تم تحديث أسعار المواد في الفاتورة إلى: ${normTier === 'wholesale' ? 'سعر الجملة 📦' : 'سعر المفرق 🛒'}`, 'info');
        }
      }
      onInvItemSelect();
      if (activeItemPickerKey === 'inv') renderItemPickerSheet();
      updateInvoiceHeaderSummary();
      updateInvoiceGrossPartyHint();
      if (!opts.skipSave) saveInvoiceDraft();
    }

    function updateInvoiceGrossPartyHint() {
      const box = document.getElementById('inv-gross-party-hint');
      if (!box) return;
      const type = document.getElementById('inv-type')?.value || '';
      const tier = document.getElementById('inv-price-tier')?.value || 'retail';
      const partyId = Number(document.getElementById('inv-party')?.value || 0);
      const p = partyId ? state.parties.find(x => Number(x.id) === partyId) : null;

      // أُزيلت العبارات التوضيحية الزائدة لإبقاء شاشة الفاتورة نظيفة

      box.classList.add('hidden');
      box.innerHTML = '';
    }

    function onInvPartyChange() {
      const type = document.getElementById('inv-type')?.value || '';
      const partyId = Number(document.getElementById('inv-party')?.value || 0);
      const p = partyId ? state.parties.find(x => Number(x.id) === partyId) : null;
      const currSel = document.getElementById('inv-currency');
      const prevCurr = currSel?.value || 'SYP';
      let currSwitched = false;

      if (p && currSel && p.currency && p.currency !== prevCurr) {
        if (type.startsWith('sale') || invLines.length === 0) {
          currSel.value = p.currency;
          currSwitched = true;
          if (type.startsWith('sale') && invLines.length > 0) {
            const targetTier = p.price_tier === 'wholesale' ? 'wholesale' : 'retail';
            invLines.forEach(l => {
              const it = state.items.find(x => x.id === l.item_id);
              const effLineTier = (l.price_tier === 'wholesale' || l.price_tier === 'retail') ? l.price_tier : targetTier;
              l.price_tier = effLineTier;
              if (it) {
                const sUnit = l.sale_unit === 'piece' ? 'piece' : 'base';
                const newP = getItemSalePriceForUnit(it, effLineTier, sUnit, p.currency);
                if (sUnit === 'piece') {
                  const sQty = Number(l.sale_qty || 0);
                  const exactTot = p.currency === 'SYP' ? Math.round(sQty * newP) : Number((sQty * newP).toFixed(4));
                  l.sale_unit_price = newP;
                  l.fixed_line_total = exactTot;
                  l.unit_price = l.qty > 0 ? Number((exactTot / l.qty).toFixed(4)) : newP;
                } else {
                  l.unit_price = newP;
                  l.sale_unit_price = newP;
                  delete l.fixed_line_total;
                }
              }
            });
            renderInvoiceLines();
          }
          onInvoiceCurrencyChange();
          toast(`تم ضبط عملة الفاتورة تلقائياً على (${p.currency}) لتطابق بطاقة ${p.name}`, 'info');
        } else {
          toast(`تنبيه: عملة بطاقة ${p.name} هي (${p.currency}) بينما عملة الفاتورة الحالية (${prevCurr})`, 'info');
        }
      }

      if (type.startsWith('sale')) {
        if (p) {
          const targetTier = p.price_tier === 'wholesale' ? 'wholesale' : 'retail';
          setInvoicePriceTier(targetTier, { silent: currSwitched });
        } else {
          setInvoicePriceTier('retail', { silent: true });
        }
      } else {
        updateInvoiceGrossPartyHint();
        saveInvoiceDraft();
      }
      updateInvoiceHeaderSummary();
      recalcInvoiceTotals();
    }

    function filterInvParties() {
      const type = document.getElementById('inv-type').value;
      const targetPartyType = type.startsWith('sale') ? 'customer' : 'supplier';
      const q = (document.getElementById('inv-party-search')?.value || '').trim();
      const valid = state.parties.filter(p => p.is_active && p.party_type === targetPartyType && partyMatchesSearch(p, q));
      const sel = document.getElementById('inv-party');
      const prev = sel.value;
      sel.innerHTML = `<option value="">-- نقدي مباشر --</option>` +
        valid.map(p => {
          const tierTag = p.party_type === 'customer' && p.price_tier === 'wholesale' ? ' [جملة]' : '';
          const brTag = (userProfile?.role === 'admin' && p.party_type === 'customer' && p.branch_id) ? ` (${getBranchName(p.branch_id)})` : '';
          const bi = formatVoucherPartyBalanceInfo(p);
          return `<option value="${p.id}">${escapeHtmlText(p.name)}${escapeHtmlText(brTag)}${tierTag} • ${escapeHtmlText(bi.text)}</option>`;
        }).join('');
      if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
    }

    function getInvAvailableStock(branchId, itemId) {
      const raw = getStockQty(branchId, itemId);
      const type = document.getElementById('inv-type')?.value || '';
      if (type !== 'sale' && type !== 'purchase_return') return raw;
      let used = 0;
      (invLines || []).forEach((l, idx) => {
        if (idx === invEditLineIdx) return;
        if (Number(l.item_id) === Number(itemId)) used += Number(l.qty || 0);
      });
      return Number((raw - used).toFixed(4));
    }

    function updateInvItemStockHintOnly() {
      const hintEl = document.getElementById('inv-item-stock-hint');
      if (!hintEl) return;
      const itemId = Number(document.getElementById('inv-item-select')?.value || 0);
      const item = state.items.find(i => i.id === itemId);
      const brId = getActiveBranchId('inv-branch');
      const type = document.getElementById('inv-type')?.value || '';
      if (!item || type === 'purchase' || !brId) {
        hintEl.textContent = '';
        hintEl.style.color = '';
        return;
      }
      const avail = getInvAvailableStock(brId, itemId);
      const unit = getUnitName(item.unit_id);
      const unitSuffix = unit ? ` ${unit}` : '';
      const ppu = getItemPiecesPerUnit(item);
      const pcsSuffix = (ppu > 0 && avail > 0) ? ` ≈ ${fmt(Math.floor(avail * ppu), 0)} قطعة` : '';
      if (avail <= 0) {
        hintEl.textContent = `(نفد: ${fmt(avail, 3)}${unitSuffix})`;
        hintEl.style.color = '#b91c1c';
      } else {
        hintEl.textContent = `(المتوفر: ${fmt(avail, 3)}${unitSuffix}${pcsSuffix})`;
        hintEl.style.color = '#0f766e';
      }
    }

    let invActiveCatId = 'all';
    let invPickerOpen = false;
    let invSmartFilteredItems = [];

    function normalizeSmartSearch(str) {
      let s = String(str || '').toLowerCase().trim();
      if (!s) return '';
      s = s.replace(/[ً-ٰٟـ]/g, '');
      s = s.replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
      const arDigits = '٠١٢٣٤٥٦٧٨٩';
      const faDigits = '۰۱۲۳۴۵۶۷۸۹';
      for (let i = 0; i < 10; i++) {
        s = s.replace(new RegExp(arDigits[i], 'g'), String(i));
        s = s.replace(new RegExp(faDigits[i], 'g'), String(i));
      }
      return s.replace(/[-_/.،,()]+/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function getCategoryNameById(catId) {
      if (!catId) return '';
      return state.categories.find(c => Number(c.id) === Number(catId))?.name || '';
    }

    function getEligibleInvoiceItems() {
      const type = document.getElementById('inv-type')?.value || '';
      const isSale = type.startsWith('sale');
      return (state.items || []).filter(i => i.is_active && (isSale ? i.item_type !== 'raw' : i.item_type !== 'manufactured'));
    }

    // =========================================================================
    // UNIFIED FULL-HEIGHT MINT ITEM PICKER SHEET (v46 — All 6 Templates)
    // Keys: 'inv' | 'trf' | 'adj' | 'mfgIn' | 'mfgOut' | 'im'
    // =========================================================================
    const SMART_PICKER_STATE = {
      inv:    { catId: 'all', open: false, filtered: [] },
      trf:    { catId: 'all', open: false, filtered: [] },
      req:    { catId: 'all', open: false, filtered: [] },
      adj:    { catId: 'all', open: false, filtered: [] },
      mfgIn:  { catId: 'all', open: false, filtered: [] },
      mfgOut: { catId: 'all', open: false, filtered: [] },
      im:     { catId: 'all', open: false, filtered: [] }
    };
    let activeItemPickerKey = null;

    function getMfgAvailableStock(branchId, itemId) {
      const raw = getStockQty(branchId, itemId);
      let used = 0;
      (mfgInputs || []).forEach(l => {
        if (Number(l.item_id) === Number(itemId)) used += Number(l.qty || 0);
      });
      return Number((raw - used).toFixed(4));
    }

    function getSmartPickerConfig(key) {
      if (key === 'inv') {
        const type = document.getElementById('inv-type')?.value || 'sale';
        const isSale = type.startsWith('sale');
        const curr = document.getElementById('inv-currency')?.value || 'SYP';
        const tier = getActiveInvLinePriceTier();
        const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
        const brId = getActiveBranchId('inv-branch');
        const titleMap = {
          sale: 'اختيار مادة لفاتورة البيع',
          sale_return: 'اختيار مادة لمرتجع البيع',
          purchase: 'اختيار مادة لفاتورة الشراء',
          purchase_return: 'اختيار مادة لمرتجع الشراء'
        };
        return {
          title: titleMap[type] || 'اختيار مادة للفاتورة',
          hiddenId: 'inv-item-select',
          triggerId: 'inv-picker-trigger',
          chipId: 'inv-selected-item-chip',
          chipNameId: 'inv-sel-chip-name',
          chipMetaId: 'inv-sel-chip-meta',
          focusAfterId: 'inv-item-qty',
          getItems: () => getEligibleInvoiceItems(),
          getRightHtml: (item) => {
            let priceHtml = '';
            if (isSale) {
              const prices = getItemEffectivePrices(item, tier);
              const pv = curr === 'SYP' ? prices.syp : prices.usd;
              priceHtml = curr === 'SYP' ? fmtSypHtml(pv, 0) : `<span class="num">$${fmt(pv, 3)}</span>`;
            } else {
              const costUsd = Number(item.avg_cost_usd || 0);
              if (costUsd > 0) {
                const pv = curr === 'USD' ? costUsd : roundSyp(costUsd * rate);
                priceHtml = curr === 'SYP' ? fmtSypHtml(pv, 0) : `<span class="num">$${fmt(pv, 3)}</span>`;
              } else {
                priceHtml = `<span class="text-xs text-muted">سعر الشراء</span>`;
              }
            }
            let stockHtml = '';
            if (brId) {
              const avail = getInvAvailableStock(brId, item.id);
              const u = getUnitName(item.unit_id);
              const uSuf = u ? ` ${escapeHtmlText(u)}` : '';
              if (type === 'purchase') {
                stockHtml = `<span class="inv-pick-stock st-neutral">بالمخزن: <span class="num">${fmt(avail, 3)}</span>${uSuf}</span>`;
              } else if (avail > 0) {
                stockHtml = `<span class="inv-pick-stock st-ok">متوفر: <span class="num">${fmt(avail, 3)}</span>${uSuf}</span>`;
              } else {
                stockHtml = `<span class="inv-pick-stock st-out">نفد: <span class="num">${fmt(avail, 3)}</span>${uSuf}</span>`;
              }
            }
            return `<div class="inv-pick-price">${priceHtml}</div>${stockHtml}`;
          },
          getChipMeta: (item) => {
            const parts = [getCategoryNameById(item.category_id), getUnitName(item.unit_id) ? `الوحدة: ${getUnitName(item.unit_id)}` : ''].filter(Boolean);
            if (brId) {
              const avail = getInvAvailableStock(brId, item.id);
              parts.push(type === 'purchase' ? `الموجود بالمستودع: ${fmt(avail, 3)}` : `المتوفر: ${fmt(avail, 3)}`);
            }
            return parts.join(' • ');
          },
          onSelect: () => { if (typeof onInvItemSelect === 'function') onInvItemSelect(); }
        };
      }
      if (key === 'trf') {
        const fromBr = typeof getTrfFromBranchId === 'function' ? getTrfFromBranchId() : null;
        return {
          title: 'اختيار مادة للتحويل بين المستودعات',
          hiddenId: 'trf-item-select',
          triggerId: 'sp-trf-trigger',
          chipId: 'sp-trf-chip',
          chipNameId: 'sp-trf-chip-name',
          chipMetaId: 'sp-trf-chip-meta',
          focusAfterId: 'trf-item-qty',
          getItems: () => (state.items || []).filter(i => i.is_active),
          getRightHtml: (item) => {
            if (!fromBr) return '';
            const avail = getTrfAvailableStock(fromBr, item.id);
            const u = getUnitName(item.unit_id);
            const uSuf = u ? ` ${escapeHtmlText(u)}` : '';
            return avail > 0
              ? `<span class="inv-pick-stock st-ok">متوفر: <span class="num">${fmt(avail, 3)}</span>${uSuf}</span>`
              : `<span class="inv-pick-stock st-out">نفد: <span class="num">${fmt(avail, 3)}</span>${uSuf}</span>`;
          },
          getChipMeta: (item) => {
            const parts = [getCategoryNameById(item.category_id), getUnitName(item.unit_id) ? `الوحدة: ${getUnitName(item.unit_id)}` : ''].filter(Boolean);
            if (fromBr) parts.push(`المتوفر للتحويل: ${fmt(getTrfAvailableStock(fromBr, item.id), 3)}`);
            return parts.join(' • ');
          },
          onSelect: () => { if (typeof onTrfItemSelect === 'function') onTrfItemSelect(); }
        };
      }
      if (key === 'adj') {
        const brId = Number(document.getElementById('adj-branch')?.value || 0);
        return {
          title: 'اختيار مادة للتسوية / الافتتاحي',
          hiddenId: 'adj-item',
          triggerId: 'sp-adj-trigger',
          chipId: 'sp-adj-chip',
          chipNameId: 'sp-adj-chip-name',
          chipMetaId: 'sp-adj-chip-meta',
          focusAfterId: 'adj-qty',
          getItems: () => (state.items || []).filter(i => i.is_active),
          getRightHtml: (item) => {
            const costUsd = Number(item.avg_cost_usd || 0);
            const priceHtml = costUsd > 0
              ? `<div class="inv-pick-price"><span class="num">$${fmt(costUsd, 4)}</span></div>`
              : `<div class="inv-pick-price"><span class="text-xs text-muted">بدون كلفة</span></div>`;
            let stHtml = '';
            if (brId) {
              const qty = getStockQty(brId, item.id);
              const u = getUnitName(item.unit_id);
              stHtml = `<span class="inv-pick-stock ${qty > 0 ? 'st-ok' : 'st-neutral'}">الرصيد: <span class="num">${fmt(qty, 3)}</span>${u ? ' ' + escapeHtmlText(u) : ''}</span>`;
            }
            return priceHtml + stHtml;
          },
          getChipMeta: (item) => {
            const parts = [getCategoryNameById(item.category_id), getUnitName(item.unit_id) ? `الوحدة: ${getUnitName(item.unit_id)}` : ''].filter(Boolean);
            if (Number(item.avg_cost_usd || 0) > 0) parts.push(`المتوسط: $${fmt(item.avg_cost_usd, 4)}`);
            if (brId) parts.push(`الرصيد الحالي: ${fmt(getStockQty(brId, item.id), 3)}`);
            return parts.join(' • ');
          },
          onSelect: () => { if (typeof onAdjItemSelect === 'function') onAdjItemSelect(); }
        };
      }
      if (key === 'mfgIn') {
        const outId = Number(document.getElementById('mfg-output-item')?.value || 0);
        const brId = userProfile?.branch_id || null;
        const isAdmin = userProfile?.role === 'admin';
        return {
          title: 'اختيار مادة مسحوبة للتصنيع',
          hiddenId: 'mfg-in-item',
          triggerId: 'sp-mfgIn-trigger',
          chipId: 'sp-mfgIn-chip',
          chipNameId: 'sp-mfgIn-chip-name',
          chipMetaId: 'sp-mfgIn-chip-meta',
          focusAfterId: 'mfg-in-qty',
          getItems: () => (state.items || []).filter(i => i.is_active && i.id !== outId),
          getRightHtml: (item) => {
            const costHtml = (isAdmin && Number(item.avg_cost_usd || 0) > 0)
              ? `<div class="inv-pick-price"><span class="num">$${fmt(item.avg_cost_usd, 4)}</span></div>` : '';
            if (!brId) return costHtml;
            const avail = getMfgAvailableStock(brId, item.id);
            const u = getUnitName(item.unit_id);
            const uSuf = u ? ` ${escapeHtmlText(u)}` : '';
            const stHtml = avail > 0
              ? `<span class="inv-pick-stock st-ok">متوفر: <span class="num">${fmt(avail, 3)}</span>${uSuf}</span>`
              : `<span class="inv-pick-stock st-out">نفد: <span class="num">${fmt(avail, 3)}</span>${uSuf}</span>`;
            return costHtml + stHtml;
          },
          getChipMeta: (item) => {
            const parts = [getCategoryNameById(item.category_id), getUnitName(item.unit_id) ? `الوحدة: ${getUnitName(item.unit_id)}` : ''].filter(Boolean);
            if (brId) parts.push(`المتوفر: ${fmt(getMfgAvailableStock(brId, item.id), 3)}`);
            return parts.join(' • ');
          },
          onSelect: () => { if (typeof onMfgInSelect === 'function') onMfgInSelect(); }
        };
      }
      if (key === 'mfgOut') {
        const brId = userProfile?.branch_id || null;
        return {
          title: 'اختيار المنتج المُصنّع',
          hiddenId: 'mfg-output-item',
          triggerId: 'sp-mfgOut-trigger',
          chipId: 'sp-mfgOut-chip',
          chipNameId: 'sp-mfgOut-chip-name',
          chipMetaId: 'sp-mfgOut-chip-meta',
          focusAfterId: 'mfg-output-qty',
          getItems: () => (state.items || []).filter(i => i.is_active && i.item_type === 'manufactured'),
          getRightHtml: (item) => {
            if (!brId) return '';
            const qty = getStockQty(brId, item.id);
            const u = getUnitName(item.unit_id);
            return `<span class="inv-pick-stock ${qty > 0 ? 'st-ok' : 'st-neutral'}">الرصيد: <span class="num">${fmt(qty, 3)}</span>${u ? ' ' + escapeHtmlText(u) : ''}</span>`;
          },
          getChipMeta: (item) => {
            const parts = ['منتج مُصنّع', getCategoryNameById(item.category_id), getUnitName(item.unit_id) ? `الوحدة: ${getUnitName(item.unit_id)}` : ''].filter(Boolean);
            if (brId) parts.push(`الموجود حالياً: ${fmt(getStockQty(brId, item.id), 3)}`);
            return parts.join(' • ');
          },
          onSelect: () => { if (typeof onMfgOutputChange === 'function') onMfgOutputChange(); }
        };
      }
      if (key === 'req') {
        const fromBrId = userProfile?.role === 'admin'
          ? (Number(document.getElementById('req-from-branch')?.value || 0) || null)
          : (userProfile?.branch_id || null);
        return {
          title: 'اختيار مادة للطلبية',
          hiddenId: 'req-item-select',
          triggerId: 'sp-req-trigger',
          chipId: 'sp-req-chip',
          chipNameId: 'sp-req-chip-name',
          chipMetaId: 'sp-req-chip-meta',
          focusAfterId: 'req-item-qty',
          getItems: () => (state.items || []).filter(i => i.is_active),
          getRightHtml: (item) => {
            if (!fromBrId) return '';
            const qty = getStockQty(fromBrId, item.id);
            const u = getUnitName(item.unit_id);
            const uSuf = u ? ` ${escapeHtmlText(u)}` : '';
            return `<span class="inv-pick-stock ${qty > 0 ? 'st-ok' : 'st-out'}">بفرعي: <span class="num">${fmt(qty, 3)}</span>${uSuf}</span>`;
          },
          getChipMeta: (item) => {
            const parts = [getCategoryNameById(item.category_id), getUnitName(item.unit_id) ? `الوحدة: ${getUnitName(item.unit_id)}` : ''].filter(Boolean);
            if (fromBrId) parts.push(`الرصيد الحالي بالفرع: ${fmt(getStockQty(fromBrId, item.id), 3)}`);
            return parts.join(' • ');
          },
          onSelect: (selId) => {
            const itObj = (state.items || []).find(i => Number(i.id) === Number(selId));
            applyQtyInputMode(document.getElementById('req-item-qty'), Boolean(itObj && isItemIntegerOnly(itObj, 'base')));
          }
        };
      }
      // key === 'im' (Item Movement Card)
      const whVal = canViewAllStock()
        ? (document.getElementById('im-warehouse')?.value || 'all')
        : String(userProfile?.branch_id || '');
      const getImStock = (itemId) => {
        if (!whVal || whVal === 'all') {
          return (state.branchStock || []).filter(s => Number(s.item_id) === Number(itemId)).reduce((sum, s) => sum + Number(s.qty || 0), 0);
        }
        return getStockQty(Number(whVal), itemId);
      };
      return {
        title: 'اختيار مادة لكشف الحركة',
        hiddenId: 'im-item-select',
        triggerId: 'sp-im-trigger',
        chipId: 'sp-im-chip',
        chipNameId: 'sp-im-chip-name',
        chipMetaId: 'sp-im-chip-meta',
        focusAfterId: null,
        getItems: () => (state.items || []),
        getRightHtml: (item) => {
          const qty = getImStock(item.id);
          const u = getUnitName(item.unit_id);
          const uSuf = u ? ` ${escapeHtmlText(u)}` : '';
          const inactiveBadge = !item.is_active ? `<span class="inv-pick-stock st-out">موقوفة</span>` : '';
          const stHtml = `<span class="inv-pick-stock ${qty > 0 ? 'st-ok' : 'st-neutral'}">الرصيد: <span class="num">${fmt(qty, 3)}</span>${uSuf}</span>`;
          return inactiveBadge + stHtml;
        },
        getChipMeta: (item) => {
          const parts = [getCategoryNameById(item.category_id), getUnitName(item.unit_id) ? `الوحدة: ${getUnitName(item.unit_id)}` : ''].filter(Boolean);
          parts.push(`الرصيد الحالي: ${fmt(getImStock(item.id), 3)}`);
          if (!item.is_active) parts.push('موقوفة');
          return parts.join(' • ');
        },
        onSelect: () => { if (typeof fetchItemMovement === 'function') fetchItemMovement(); }
      };
    }

    let ipsFocusTimer = null;
    let ipsTouchStartY = 0;

    function openItemPickerSheet(key) {
      if (!SMART_PICKER_STATE[key]) return;
      if (ipsFocusTimer) { clearTimeout(ipsFocusTimer); ipsFocusTimer = null; }
      try { if (document.activeElement && typeof document.activeElement.blur === 'function') document.activeElement.blur(); } catch {}
      activeItemPickerKey = key;
      SMART_PICKER_STATE[key].open = true;
      if (key === 'inv') {
        invPickerOpen = true;
        SMART_PICKER_STATE.inv.catId = String(invActiveCatId || 'all');
      }

      const backdrop = document.getElementById('item-picker-sheet-backdrop');
      const titleEl = document.getElementById('ips-title');
      const searchEl = document.getElementById('ips-search');
      const clearBtn = document.getElementById('ips-search-clear');
      if (!backdrop) return;

      const cfg = getSmartPickerConfig(key);
      if (titleEl) titleEl.textContent = cfg.title || 'اختيار مادة';
      if (searchEl) searchEl.value = '';
      if (clearBtn) clearBtn.classList.add('hidden');

      renderItemPickerSheet();
      backdrop.classList.remove('hidden');

      // تمرير داخلي على القائمة فقط بدون scrollIntoView لمنع ارتداد الكيبورد والشاشة على أندرويد (v124)
      requestAnimationFrame(() => {
        const listEl = document.getElementById('ips-list');
        if (!listEl) return;
        const selRow = listEl.querySelector('.inv-pick-row.is-selected');
        if (selRow) {
          const rowRect = selRow.getBoundingClientRect();
          const listRect = listEl.getBoundingClientRect();
          const targetTop = listEl.scrollTop + (rowRect.top - listRect.top) - (listEl.clientHeight / 2) + (rowRect.height / 2);
          listEl.scrollTop = Math.max(0, targetTop);
        } else {
          listEl.scrollTop = 0;
        }
      });
    }

    function closeItemPickerSheet() {
      if (ipsFocusTimer) { clearTimeout(ipsFocusTimer); ipsFocusTimer = null; }
      const backdrop = document.getElementById('item-picker-sheet-backdrop');
      if (backdrop) backdrop.classList.add('hidden');
      const searchEl = document.getElementById('ips-search');
      if (searchEl) {
        try { searchEl.blur(); } catch {}
        searchEl.value = '';
      }
      document.getElementById('ips-search-clear')?.classList.add('hidden');
      if (activeItemPickerKey && SMART_PICKER_STATE[activeItemPickerKey]) {
        SMART_PICKER_STATE[activeItemPickerKey].open = false;
      }
      if (activeItemPickerKey === 'inv') invPickerOpen = false;
      activeItemPickerKey = null;
    }

    function blurItemPickerSearchOnScroll() {
      const searchEl = document.getElementById('ips-search');
      if (searchEl && document.activeElement === searchEl) {
        try { searchEl.blur(); } catch {}
      }
    }

    function onItemPickerListTouchStart(ev) {
      if (ev && ev.touches && ev.touches.length === 1) {
        ipsTouchStartY = ev.touches[0].clientY;
      }
    }

    function onItemPickerListTouchMove(ev) {
      if (!ev || !ev.touches || ev.touches.length !== 1) return;
      if (Math.abs(ev.touches[0].clientY - ipsTouchStartY) > 12) {
        blurItemPickerSearchOnScroll();
      }
    }

    function selectItemPickerSheetCategory(catId) {
      if (!activeItemPickerKey) return;
      const val = String(catId || 'all');
      SMART_PICKER_STATE[activeItemPickerKey].catId = val;
      if (activeItemPickerKey === 'inv') invActiveCatId = val;
      blurItemPickerSearchOnScroll();
      renderItemPickerSheet();
      const listEl = document.getElementById('ips-list');
      if (listEl) listEl.scrollTop = 0;
    }

    function onItemPickerSheetSearch() {
      const val = document.getElementById('ips-search')?.value || '';
      document.getElementById('ips-search-clear')?.classList.toggle('hidden', !val.trim());
      renderItemPickerSheet();
      const listEl = document.getElementById('ips-list');
      if (listEl) listEl.scrollTop = 0;
    }

    function clearItemPickerSheetSearch() {
      const el = document.getElementById('ips-search');
      if (el) el.value = '';
      document.getElementById('ips-search-clear')?.classList.add('hidden');
      renderItemPickerSheet();
      el?.focus();
    }

    function onItemPickerSheetKeydown(ev) {
      if (ev.key === 'Escape') {
        closeItemPickerSheet();
      } else if (ev.key === 'Enter' && activeItemPickerKey) {
        ev.preventDefault();
        const st = SMART_PICKER_STATE[activeItemPickerKey];
        if (st && st.filtered.length > 0) {
          selectItemPickerSheetRow(st.filtered[0].id);
        }
      }
    }

    function renderItemPickerSheet() {
      if (!activeItemPickerKey) return;
      const key = activeItemPickerKey;
      const cfg = getSmartPickerConfig(key);
      const st = SMART_PICKER_STATE[key];
      const catsWrap = document.getElementById('ips-cats');
      const listEl = document.getElementById('ips-list');
      const cntBadge = document.getElementById('ips-count-badge');
      if (!listEl) return;

      const allEligible = cfg.getItems();
      const catIdsPresent = new Set(allEligible.map(i => Number(i.category_id || 0)).filter(Boolean));
      const cats = (state.categories || [])
        .filter(c => catIdsPresent.has(Number(c.id)))
        .sort((a, b) => arAlphaCompare(a.name, b.name));

      if (st.catId !== 'all' && !catIdsPresent.has(Number(st.catId))) {
        st.catId = 'all';
        if (key === 'inv') invActiveCatId = 'all';
      }

      if (catsWrap) {
        if (cats.length <= 1) {
          catsWrap.innerHTML = '';
          catsWrap.classList.add('hidden');
        } else {
          catsWrap.classList.remove('hidden');
          catsWrap.innerHTML = [
            `<button type="button" class="inv-cat-pill ${st.catId === 'all' ? 'active' : ''}" onclick="selectItemPickerSheetCategory('all')">الكل (${allEligible.length})</button>`,
            ...cats.map(c => `<button type="button" class="inv-cat-pill ${String(st.catId) === String(c.id) ? 'active' : ''}" onclick="selectItemPickerSheetCategory('${c.id}')">${escapeHtmlText(c.name)}</button>`)
          ].join('');
        }
      }

      const curSelId = Number(document.getElementById(cfg.hiddenId)?.value || 0);
      const rawQ = (document.getElementById('ips-search')?.value || '').trim();
      const normQ = normalizeSmartSearch(rawQ);
      const tokens = normQ ? normQ.split(' ').filter(Boolean) : [];

      let eligible = allEligible;
      if (st.catId !== 'all') {
        eligible = eligible.filter(i => String(i.category_id || '') === String(st.catId));
      }

      const scored = [];
      for (const item of eligible) {
        const catName = getCategoryNameById(item.category_id);
        const unitName = getUnitName(item.unit_id);
        const normName = normalizeSmartSearch(item.name);
        const haystack = `${normName} ${normalizeSmartSearch(catName)} ${normalizeSmartSearch(unitName)}`;
        if (tokens.length > 0 && !tokens.every(t => haystack.includes(t))) continue;

        let rank = 3;
        if (!normQ) rank = 3;
        else if (normName === normQ) rank = 0;
        else if (normName.startsWith(normQ)) rank = 1;
        else if (normName.includes(normQ)) rank = 2;

        scored.push({ item, catName, unitName, rank });
      }

      scored.sort((a, b) => a.rank - b.rank || arAlphaCompare(a.item.name, b.item.name));
      st.filtered = scored.map(x => x.item);
      if (key === 'inv') invSmartFilteredItems = st.filtered;
      if (cntBadge) cntBadge.textContent = `${fmt(scored.length, 0)} مادة`;

      if (!scored.length) {
        listEl.innerHTML = `<div class="select-sheet-empty">لا توجد مواد مطابقة${st.catId !== 'all' ? ' داخل هذا الصنف — جرّب «الكل»' : ''}</div>`;
        return;
      }

      const renderCap = 120;
      const rowsHtml = scored.slice(0, renderCap).map(({ item, catName, unitName }) => {
        const isSel = curSelId === Number(item.id);
        const subTxt = [catName, unitName].filter(Boolean).map(escapeHtmlText).join(' • ');
        return `
          <div class="inv-pick-row ${isSel ? 'is-selected' : ''}" role="option" aria-selected="${isSel ? 'true' : 'false'}" onclick="selectItemPickerSheetRow(${item.id})">
            <div class="inv-pick-info">
              <div class="inv-pick-name">${escapeHtmlText(item.name)}</div>
              ${subTxt ? `<div class="inv-pick-sub">${subTxt}</div>` : ''}
            </div>
            <div class="inv-pick-right">
              ${cfg.getRightHtml(item)}
            </div>
          </div>`;
      }).join('');

      const moreHint = scored.length > renderCap
        ? `<div class="ips-more-hint">يتم عرض أول ${renderCap} مادة من أصل ${scored.length} — استخدم شرائح الأصناف أو البحث للتضييق</div>`
        : '';
      listEl.innerHTML = rowsHtml + moreHint;
    }

    function selectItemPickerSheetRow(itemId) {
      const key = activeItemPickerKey;
      if (!key) return;
      closeItemPickerSheet();
      if (key === 'inv') selectInvSmartItem(itemId);
      else selectSmartPickerItem(key, itemId);
    }

    // --- Backward-Compatible Wrappers for Invoices & All Other Templates ---
    function renderInvSelectedItemChip() {
      renderSmartPickerChip('inv');
    }
    function closeInvPickerResults() {
      if (activeItemPickerKey === 'inv') closeItemPickerSheet();
      invPickerOpen = false;
    }
    function openInvPickerForChange() {
      openItemPickerSheet('inv');
    }
    function selectInvSmartItem(itemId) {
      const sel = document.getElementById('inv-item-select');
      if (sel) sel.value = String(itemId);
      closeInvPickerResults();
      onInvItemSelect();
      if (ipsFocusTimer) clearTimeout(ipsFocusTimer);
      ipsFocusTimer = setTimeout(() => {
        ipsFocusTimer = null;
        if (activeItemPickerKey) return;
        const qtyEl = document.getElementById('inv-item-qty');
        if (qtyEl) { qtyEl.focus(); qtyEl.select?.(); }
      }, 120);
    }
    function filterInvItems(preserveSelected = false, skipOnSelect = false) {
      const eligible = getEligibleInvoiceItems();
      const sel = document.getElementById('inv-item-select');
      const prevVal = preserveSelected && sel ? sel.value : '';
      if (sel) {
        if (preserveSelected && prevVal && eligible.some(i => String(i.id) === String(prevVal))) {
          sel.value = prevVal;
        } else if (!preserveSelected) {
          sel.value = '';
        }
      }
      renderInvSelectedItemChip();
      if (activeItemPickerKey === 'inv') renderItemPickerSheet();
      if (skipOnSelect) updateInvItemStockHintOnly();
      else onInvItemSelect();
    }

    function renderSmartPickerChip(key) {
      const cfg = getSmartPickerConfig(key);
      const chip = document.getElementById(cfg.chipId);
      const trig = document.getElementById(cfg.triggerId);
      if (!chip) return;
      const itemId = Number(document.getElementById(cfg.hiddenId)?.value || 0);
      const item = (state.items || []).find(i => i.id === itemId);
      if (!item) {
        chip.classList.add('hidden');
        if (trig) trig.classList.remove('hidden');
        return;
      }
      const nameEl = document.getElementById(cfg.chipNameId);
      const metaEl = document.getElementById(cfg.chipMetaId);
      if (nameEl) nameEl.textContent = `✓ ${item.name}`;
      if (metaEl) metaEl.textContent = cfg.getChipMeta(item);
      chip.classList.remove('hidden');
      if (trig) trig.classList.add('hidden');
    }
    function closeSmartPickerResults(key) {
      if (activeItemPickerKey === key) closeItemPickerSheet();
      if (SMART_PICKER_STATE[key]) SMART_PICKER_STATE[key].open = false;
    }
    function openSmartPickerForChange(key) {
      openItemPickerSheet(key);
    }
    function selectSmartPickerItem(key, itemId) {
      const cfg = getSmartPickerConfig(key);
      const hid = document.getElementById(cfg.hiddenId);
      if (hid) hid.value = String(itemId);
      closeSmartPickerResults(key);
      renderSmartPickerChip(key);
      if (typeof cfg.onSelect === 'function') cfg.onSelect(itemId);
      if (cfg.focusAfterId) {
        if (ipsFocusTimer) clearTimeout(ipsFocusTimer);
        ipsFocusTimer = setTimeout(() => {
          ipsFocusTimer = null;
          if (activeItemPickerKey) return;
          const target = document.getElementById(cfg.focusAfterId);
          if (target) { target.focus(); target.select?.(); }
        }, 120);
      }
    }
    function clearSmartPickerSelection(key) {
      const cfg = getSmartPickerConfig(key);
      const hid = document.getElementById(cfg.hiddenId);
      if (hid) hid.value = '';
      renderSmartPickerChip(key);
      if (activeItemPickerKey === key) renderItemPickerSheet();
    }
    function syncSmartItemPicker(key, preserveSelected = true) {
      if (!SMART_PICKER_STATE[key]) return;
      const cfg = getSmartPickerConfig(key);
      const eligible = cfg.getItems();
      const hid = document.getElementById(cfg.hiddenId);
      if (hid) {
        const prev = hid.value;
        if (preserveSelected && prev && eligible.some(i => String(i.id) === String(prev))) {
          hid.value = prev;
        } else if (!preserveSelected || (prev && !eligible.some(i => String(i.id) === String(prev)))) {
          hid.value = '';
        }
      }
      renderSmartPickerChip(key);
      if (activeItemPickerKey === key) renderItemPickerSheet();
    }

    function onInvoiceTypeChange() {
      const type = document.getElementById('inv-type').value;
      const isSale = type.startsWith('sale');
      const isPurchAny = type === 'purchase' || type === 'purchase_return';
      invActiveCatId = 'all';
      closeInvPickerResults();
      document.getElementById('inv-return-reason-wrap').classList.toggle('hidden', !type.endsWith('return'));
      document.getElementById('inv-price-tier-wrap')?.classList.toggle('hidden', !isSale);
      setInvLinePriceTier(getInvHeaderPriceTier(), { skipPrice: true });
      document.getElementById('inv-disc-label')?.classList.toggle('hidden', isPurchAny);
      document.getElementById('inv-disc-mode-toggle')?.classList.toggle('hidden', !isPurchAny);
      document.getElementById('inv-purch-exp-wrap')?.classList.toggle('hidden', type !== 'purchase');
      document.getElementById('inv-cust-freight-wrap')?.classList.toggle('hidden', type !== 'sale');
      if (!isPurchAny && typeof setInvDiscountMode === 'function') {
        setInvDiscountMode('amount', { silent: true });
      }
      document.getElementById('inv-party-label').textContent = isSale ? 'الزبون (اختياري للنقدي)' : 'المورد (اختياري للنقدي)';
      if (isSale) document.getElementById('inv-currency').value = 'SYP';
      filterInvParties();
      filterInvItems();
      syncBranchPriceLockUI();
      onInvoiceCurrencyChange();
    }

    function isBranchPriceLocked(invType = null) {
      const t = invType || (document.getElementById('inv-type')?.value || '');
      if (userProfile?.role !== 'branch') return false;
      if (t !== 'sale' && t !== 'sale_return') return false;
      return state.settings?.allow_branch_price_edit !== true;
    }

    function getBranchMaxDiscountPct(invType = null) {
      const t = invType || (document.getElementById('inv-type')?.value || '');
      if (userProfile?.role !== 'branch') return 0;
      if (t !== 'sale' && t !== 'sale_return') return 0;
      return Math.max(0, Number(state.settings?.branch_max_discount_pct || 0));
    }

    function getBranchDiscountCeilingCheck(subtotal, discount, curr, invType = null) {
      const maxPct = getBranchMaxDiscountPct(invType);
      if (maxPct <= 0 || subtotal <= 0 || discount <= 0) {
        return { maxPct, exceeded: false, effPct: 0, maxAmt: 0 };
      }
      const effPct = Number(((discount / subtotal) * 100).toFixed(2));
      const maxAmt = curr === 'SYP'
        ? Math.round((subtotal * maxPct) / 100)
        : Number(((subtotal * maxPct) / 100).toFixed(4));
      const tol = curr === 'SYP' ? 1 : 0.001;
      return { maxPct, exceeded: discount > (maxAmt + tol), effPct, maxAmt };
    }

    function syncBranchPriceLockUI() {
      const locked = isBranchPriceLocked();
      const priceEl = document.getElementById('inv-item-price');
      const lockBadge = document.getElementById('inv-price-lock-badge');
      if (priceEl) {
        priceEl.readOnly = locked;
        priceEl.classList.toggle('inv-price-locked', locked);
        priceEl.tabIndex = locked ? -1 : 0;
        if (locked) {
          priceEl.title = 'السعر مقفل حسب التسعيرة الرسمية — استخدم الكمية أو الإجمالي أو حقل الحسم';
        } else {
          priceEl.removeAttribute('title');
        }
      }
      if (lockBadge) lockBadge.classList.toggle('hidden', !locked);
      if (typeof syncInvLineTotalUI === 'function') syncInvLineTotalUI();
    }
    function onInvoiceBranchChange() { filterInvItems(true); updateInvoiceHeaderSummary(); }
    function onInvoiceCurrencyChange() {
      const curr = document.getElementById('inv-currency').value;
      document.getElementById('inv-price-curr').textContent = curr;
      document.querySelectorAll('.inv-curr-lbl').forEach(el => el.textContent = curr);
      onInvItemSelect();
      if (invPickerOpen) renderInvSmartPickerResults();
      recalcInvoiceTotals();
      updateInvoiceHeaderSummary();
    }

    function getItemPiecesPerUnit(item) {
      const n = Number(item?.pieces_per_unit || 0);
      return Number.isFinite(n) && n > 0 ? n : 0;
    }

    function isDualPieceItem(item) {
      return getItemPiecesPerUnit(item) > 0;
    }

    // v121: هل المادة (أو وضع البيع المختار) تلزم بأعداد صحيحة فقط وتقفل الإجمالي العكسي؟
    function isItemIntegerOnly(item, saleUnit = 'base') {
      if (!item) return false;
      if (saleUnit === 'piece') return true;
      if (isDualPieceItem(item)) return false; // في وضع الكيلو/الوزن للمادة المزدوجة تُقبل الكسور
      return item.allow_decimals !== true;
    }

    function isStrictIntegerQty(val) {
      const n = Number(val);
      return Number.isFinite(n) && n > 0 && Math.abs(n - Math.round(n)) < 1e-9;
    }

    function applyQtyInputMode(el, isIntOnly, intPlaceholder = 'عدد صحيح...', decPlaceholder = 'أدخل الكمية...') {
      if (!el) return;
      el.step = isIntOnly ? '1' : 'any';
      el.min = isIntOnly ? '1' : '0.0001';
      el.setAttribute('inputmode', isIntOnly ? 'numeric' : 'decimal');
      el.placeholder = isIntOnly ? intPlaceholder : decPlaceholder;
    }

    function getInvLineTotalCapabilities() {
      const itemId = Number(document.getElementById('inv-item-select')?.value || 0);
      const item = state.items.find(i => i.id === itemId) || null;
      const type = document.getElementById('inv-type')?.value || '';
      const su = (item && type.startsWith('sale') && isDualPieceItem(item) && document.getElementById('inv-sale-unit')?.value === 'piece')
        ? 'piece' : 'base';
      const isIntOnly = Boolean(item && isItemIntegerOnly(item, su));
      const priceLocked = isBranchPriceLocked();
      const canCalcQty = !isIntOnly;
      const canCalcPrice = !priceLocked;
      const locked = Boolean(item && !canCalcQty && !canCalcPrice);
      return { item, su, isIntOnly, priceLocked, canCalcQty, canCalcPrice, locked };
    }

    function resolveInvTotalTarget(preferred = null) {
      const caps = getInvLineTotalCapabilities();
      if (caps.locked) return 'none';
      if (caps.canCalcQty && caps.canCalcPrice) {
        const p = preferred || invTotalCalcTarget;
        return p === 'price' ? 'price' : 'qty';
      }
      return caps.canCalcPrice ? 'price' : 'qty';
    }

    function syncInvLineTotalUI(preferredTarget = null) {
      const caps = getInvLineTotalCapabilities();
      const totEl = document.getElementById('inv-item-line-total');
      const btnEl = document.getElementById('btn-inv-total-mode');
      invTotalCalcTarget = resolveInvTotalTarget(preferredTarget);

      if (totEl) {
        totEl.readOnly = caps.locked;
        totEl.classList.toggle('inv-total-locked', caps.locked);
        totEl.tabIndex = caps.locked ? -1 : 0;
        if (caps.locked) {
          totEl.title = 'السعر مقفل وهذه المادة قطع صحيحة — يُحسب الإجمالي تلقائياً من الكمية × السعر';
          invLineInputMode = 'qty';
        } else if (invTotalCalcTarget === 'price') {
          totEl.title = 'الكتابة هنا تُثبّت الكمية وتعدّل سعر الوحدة تلقائياً';
        } else {
          totEl.title = 'الكتابة هنا تُثبّت سعر الوحدة وتحسب الكمية تلقائياً';
        }
      }

      if (btnEl) {
        if (!caps.item) {
          btnEl.classList.add('hidden');
          return;
        }
        btnEl.classList.remove('hidden', 'is-mode-price', 'is-mode-qty', 'is-locked');
        if (caps.locked) {
          btnEl.classList.add('is-locked');
          btnEl.disabled = true;
          btnEl.textContent = '🔒 تلقائي (قطع صحيحة)';
          btnEl.title = 'السعر مقفل وهذه المادة قطع صحيحة';
        } else if (caps.canCalcQty && caps.canCalcPrice) {
          btnEl.disabled = false;
          if (invTotalCalcTarget === 'price') {
            btnEl.classList.add('is-mode-price');
            btnEl.textContent = '⇄ يعدّل السعر';
            btnEl.title = 'الكتابة في الإجمالي تثبّت الكمية وتعدّل السعر — اضغط للتبديل إلى حساب الكمية';
          } else {
            btnEl.classList.add('is-mode-qty');
            btnEl.textContent = '⇄ يحسب الكمية';
            btnEl.title = 'الكتابة في الإجمالي تثبّت السعر وتحسب الكمية — اضغط للتبديل إلى تعديل السعر';
          }
        } else if (caps.canCalcPrice) {
          btnEl.classList.add('is-mode-price');
          btnEl.disabled = true;
          btnEl.textContent = '⇄ يعدّل السعر (قطع صحيحة)';
          btnEl.title = 'المادة قطع صحيحة — الكتابة في الإجمالي تثبّت عدد القطع وتعدّل السعر فقط';
        } else {
          btnEl.classList.add('is-mode-qty');
          btnEl.disabled = true;
          btnEl.textContent = '⇄ يحسب الكمية';
          btnEl.title = 'السعر مقفل — الكتابة في الإجمالي تحسب الكمية تلقائياً';
        }
      }
    }

    function toggleInvTotalCalcTarget() {
      const caps = getInvLineTotalCapabilities();
      if (!(caps.canCalcQty && caps.canCalcPrice)) return;
      const next = invTotalCalcTarget === 'price' ? 'qty' : 'price';
      syncInvLineTotalUI(next);
      toast(
        next === 'price'
          ? 'الكتابة في الإجمالي الآن تُثبّت الكمية وتعدّل السعر'
          : 'الكتابة في الإجمالي الآن تُثبّت السعر وتحسب الكمية',
        'info'
      );
      document.getElementById('inv-item-line-total')?.focus();
    }

    function getItemSalePriceForUnit(item, tier = 'retail', saleUnit = 'base', curr = 'SYP') {
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const p = getItemEffectivePrices(item, tier);
      const ppu = getItemPiecesPerUnit(item);
      const sUnit = (ppu > 0 && saleUnit === 'piece') ? 'piece' : 'base';
      if (ppu <= 0) {
        return curr === 'SYP' ? p.syp : p.usd;
      }
      if (tier === 'retail') {
        if (sUnit === 'piece') return curr === 'SYP' ? p.syp : p.usd;
        const kgSyp = Math.round(Number(p.syp || 0) * ppu);
        return curr === 'SYP' ? kgSyp : Number((kgSyp / rate).toFixed(4));
      } else {
        const hasDistinctWh = item.price_currency === 'SYP'
          ? Number(item.wholesale_price_syp || 0) > 0
          : Number(item.wholesale_price_usd || 0) > 0;
        if (!hasDistinctWh) {
          if (sUnit === 'piece') return curr === 'SYP' ? p.syp : p.usd;
          const kgSyp = Math.round(Number(p.syp || 0) * ppu);
          return curr === 'SYP' ? kgSyp : Number((kgSyp / rate).toFixed(4));
        }
        if (sUnit === 'base') return curr === 'SYP' ? p.syp : p.usd;
        if (curr === 'USD') return Number((Number(p.usd || 0) / ppu).toFixed(4));
        return roundSypByTier(Number(p.syp || 0) / ppu, 'retail');
      }
    }

    function getInvLineDisplay(l) {
      const isPiece = l && l.sale_unit === 'piece';
      const itObj = (state.items || []).find(x => Number(x.id) === Number(l?.item_id));
      const dispQty = isPiece ? Number(l.sale_qty ?? l.qty ?? 0) : Number(l?.qty || 0);
      const dispPrice = isPiece ? Number(l.sale_unit_price ?? l.unit_price ?? 0) : Number(l?.unit_price || 0);
      const dispUnit = isPiece ? 'قطعة' : (itObj ? (getUnitName(itObj.unit_id) || '—') : '—');
      return { isPiece, dispQty, dispPrice, dispUnit };
    }

    function setInvSaleUnit(unit, opts = {}) {
      const itemId = Number(document.getElementById('inv-item-select')?.value || 0);
      const item = state.items.find(i => i.id === itemId);
      const type = document.getElementById('inv-type')?.value || '';
      const isDual = Boolean(item && type.startsWith('sale') && isDualPieceItem(item));
      const finalUnit = (isDual && unit === 'piece') ? 'piece' : 'base';
      const inp = document.getElementById('inv-sale-unit');
      if (inp) inp.value = finalUnit;

      const wrap = document.getElementById('inv-sale-unit-wrap');
      if (wrap) wrap.classList.toggle('hidden', !isDual);
      const btnP = document.getElementById('btn-inv-su-piece');
      const btnB = document.getElementById('btn-inv-su-base');
      const baseUName = item ? (getUnitName(item.unit_id) || 'كغ') : 'كغ';
      if (btnP) {
        btnP.classList.toggle('active', finalUnit === 'piece');
        btnP.textContent = '🧩 قطعة';
      }
      if (btnB) {
        btnB.classList.toggle('active', finalUnit === 'base');
        btnB.textContent = `⚖️ ${baseUName}`;
      }

      const isIntOnly = Boolean(item && isItemIntegerOnly(item, finalUnit));
      const qtyEl = document.getElementById('inv-item-qty');
      const qtyLbl = document.getElementById('inv-qty-lbl');
      const priceLbl = document.getElementById('inv-price-lbl');
      if (qtyEl) {
        const intPh = finalUnit === 'piece' ? 'عدد القطع...' : 'عدد صحيح...';
        applyQtyInputMode(qtyEl, isIntOnly, intPh, 'أدخل الكمية...');
        if (isIntOnly && qtyEl.value && !isStrictIntegerQty(Number(qtyEl.value))) {
          const roundedQ = Math.max(1, Math.round(Number(qtyEl.value)));
          qtyEl.value = String(roundedQ);
        }
      }
      const curQtyForMode = Number(qtyEl?.value || 0);
      syncInvLineTotalUI(isIntOnly ? 'price' : (curQtyForMode > 0 ? 'price' : 'qty'));
      if (qtyLbl) qtyLbl.textContent = isDual ? (finalUnit === 'piece' ? 'الكمية (قطعة)' : `الكمية (${baseUName})`) : 'الكمية';
      if (priceLbl) priceLbl.textContent = isDual ? (finalUnit === 'piece' ? 'سعر القطعة' : `سعر ${baseUName}`) : 'سعر الوحدة';

      if (!opts.skipPrice && item && type.startsWith('sale')) {
        const curr = document.getElementById('inv-currency')?.value || 'SYP';
        const tier = getActiveInvLinePriceTier();
        const priceVal = getItemSalePriceForUnit(item, tier, finalUnit, curr);
        document.getElementById('inv-item-price').value = formatNumForInput(priceVal, curr === 'SYP' ? 0 : 4);
        const qty = Number(document.getElementById('inv-item-qty')?.value || 0);
        document.getElementById('inv-item-line-total').value = (qty > 0 && priceVal > 0) ? formatNumForInput(qty * priceVal, curr === 'SYP' ? 0 : 3) : '';
      }
    }

    function getItemEffectivePrices(item, tier = 'retail') {
      const rate = Math.max(1, Number(state.settings.exchange_rate || 15000));
      if (!item || item.item_type === 'raw') return { usd: 0, syp: 0 };
      const isWh = tier === 'wholesale';
      // 1) Dynamic Wholesale: auto-updates with FX rate & wholesale rounding when price_currency = 'USD'
      if (isWh && item.price_currency !== 'SYP' && Number(item.wholesale_price_usd || 0) > 0) {
        const usd = Number(item.wholesale_price_usd);
        return { usd, syp: roundSypByTier(usd * rate, 'wholesale') };
      }
      // 2) Fixed SYP: ALWAYS for Retail; and for Wholesale on SYP-fixed items or fallback
      const retSyp = Number(item.sale_price_syp || 0);
      const whSyp = Number(item.wholesale_price_syp || 0);
      let syp = (isWh && whSyp > 0) ? whSyp : retSyp;
      if (syp <= 0 && Number(item.sale_price_usd || 0) > 0) {
        syp = roundSypByTier(Number(item.sale_price_usd) * rate, 'retail');
      }
      return { usd: Number((syp / rate).toFixed(4)), syp };
    }

    function onInvItemSelect() {
      const itemId = Number(document.getElementById('inv-item-select')?.value || 0);
      const item = state.items.find(i => i.id === itemId);
      const brId = getActiveBranchId('inv-branch');
      const type = document.getElementById('inv-type').value;
      const curr = document.getElementById('inv-currency').value;
      const tier = getActiveInvLinePriceTier();
      const rate = Math.max(1, Number(state.settings.exchange_rate || 15000));
      renderInvSelectedItemChip();
      if (!item) {
        setInvSaleUnit('base', { skipPrice: true });
        document.getElementById('inv-item-stock-hint').textContent = '';
        document.getElementById('inv-item-price').value = '';
        document.getElementById('inv-item-line-total').value = '';
        return;
      }
      const defSaleUnit = (type.startsWith('sale') && isDualPieceItem(item))
        ? (tier === 'wholesale' ? 'base' : 'piece')
        : 'base';
      setInvSaleUnit(defSaleUnit, { skipPrice: true });
      updateInvItemStockHintOnly();
      let priceVal = 0;
      if (type.startsWith('sale')) {
        priceVal = getItemSalePriceForUnit(item, tier, defSaleUnit, curr);
      } else {
        const costUsd = Number(item.avg_cost_usd || 0);
        priceVal = curr === 'USD' ? costUsd : roundSyp(costUsd * rate);
      }
      invLineInputMode = 'qty';
      document.getElementById('inv-item-price').value = formatNumForInput(priceVal, curr === 'SYP' ? 0 : 4);
      const qty = Number(document.getElementById('inv-item-qty').value || 0);
      document.getElementById('inv-item-line-total').value = qty > 0 ? formatNumForInput(qty * priceVal, curr === 'SYP' ? 0 : 3) : '';
      syncInvLineTotalUI(qty > 0 ? 'price' : 'qty');
    }

    function getInvLineAmount(l) {
      if (!l) return 0;
      if (l.fixed_line_total !== undefined && l.fixed_line_total !== null && Number(l.fixed_line_total) > 0) {
        return Number(l.fixed_line_total);
      }
      return Number(l.qty || 0) * Number(l.unit_price || 0);
    }

    function onInvQtyInput() {
      invLineInputMode = 'qty';
      const curr = document.getElementById('inv-currency').value;
      const qty = Number(document.getElementById('inv-item-qty').value || 0);
      const price = parseFormattedNum(document.getElementById('inv-item-price').value);
      document.getElementById('inv-item-line-total').value = (qty > 0 && price > 0) ? formatNumForInput(qty * price, curr === 'SYP' ? 0 : 3) : '';
      // عند إدخال الكمية يدوياً يتحول حقل الإجمالي تلقائياً لوضع «يعدّل السعر»، وعند تفريغها يعود لـ «يحسب الكمية»
      syncInvLineTotalUI(qty > 0 ? 'price' : 'qty');
    }
    function onInvPriceInput() {
      const priceEl = document.getElementById('inv-item-price');
      if (isBranchPriceLocked()) {
        onInvItemSelect();
        return;
      }
      formatLiveCommaInput(priceEl);
      const caps = getInvLineTotalCapabilities();
      const curr = document.getElementById('inv-currency').value;
      const price = parseFormattedNum(priceEl.value);
      const qty = Number(document.getElementById('inv-item-qty').value || 0);
      const lineTotal = parseFormattedNum(document.getElementById('inv-item-line-total').value);
      if (invLineInputMode === 'total_qty' && caps.canCalcQty) {
        document.getElementById('inv-item-qty').value = (lineTotal > 0 && price > 0) ? Number((lineTotal / price).toFixed(4)) : '';
      } else {
        invLineInputMode = 'qty';
        document.getElementById('inv-item-line-total').value = (qty > 0 && price > 0) ? formatNumForInput(qty * price, curr === 'SYP' ? 0 : 3) : '';
      }
    }
    function onInvLineTotalInput() {
      const caps = getInvLineTotalCapabilities();
      if (caps.locked) {
        invLineInputMode = 'qty';
        onInvQtyInput();
        return;
      }
      const lineTotalEl = document.getElementById('inv-item-line-total');
      formatLiveCommaInput(lineTotalEl);
      const lineTotal = parseFormattedNum(lineTotalEl.value);
      const curr = document.getElementById('inv-currency').value;
      const target = resolveInvTotalTarget();

      if (target === 'price') {
        const qty = Number(document.getElementById('inv-item-qty').value || 0);
        if (qty > 0) {
          invLineInputMode = 'total_price';
          const newPrice = lineTotal > 0 ? (lineTotal / qty) : 0;
          const priceDec = curr === 'SYP' ? 2 : 4;
          document.getElementById('inv-item-price').value = newPrice > 0 ? formatNumForInput(newPrice, priceDec) : '';
        } else if (caps.canCalcQty) {
          // الكمية فارغة والمادة تقبل الكسور -> حساب الكمية تلقائياً (الحالة 2)
          syncInvLineTotalUI('qty');
          invLineInputMode = 'total_qty';
          const price = parseFormattedNum(document.getElementById('inv-item-price').value);
          document.getElementById('inv-item-qty').value = (lineTotal > 0 && price > 0) ? Number((lineTotal / price).toFixed(4)) : '';
        } else {
          // مادة قطع صحيحة والكمية فارغة -> لا نحسب كمية كسرية أبداً
          invLineInputMode = 'total_price';
        }
      } else {
        invLineInputMode = 'total_qty';
        const price = parseFormattedNum(document.getElementById('inv-item-price').value);
        document.getElementById('inv-item-qty').value = (lineTotal > 0 && price > 0) ? Number((lineTotal / price).toFixed(4)) : '';
      }
    }

    function syncInvEditButtonUI() {
      const btn = document.getElementById('btn-add-inv-line');
      const cancelBtn = document.getElementById('btn-cancel-inv-edit');
      const isEditing = invEditLineIdx !== null && invEditLineIdx >= 0 && invEditLineIdx < invLines.length;
      if (btn) {
        btn.innerHTML = isEditing ? `${uiIcon('save')} حفظ تعديل السطر (#${invEditLineIdx + 1})` : `${uiIcon('plus')} إضافة للفاتورة`;
        btn.classList.toggle('is-editing', isEditing);
      }
      if (cancelBtn) cancelBtn.classList.toggle('hidden', !isEditing);
    }

    function editInvoiceLine(idx) {
      const line = invLines[idx];
      if (!line) return;
      const curr = document.getElementById('inv-currency')?.value || 'SYP';
      const dec = curr === 'SYP' ? 0 : 3;
      const priceDec = curr === 'SYP' ? 2 : 4;

      closeInvPickerResults();

      const lineTier = (line.price_tier === 'wholesale' || line.price_tier === 'retail') ? line.price_tier : getInvHeaderPriceTier();
      setInvLinePriceTier(lineTier, { skipPrice: true });
      const sel = document.getElementById('inv-item-select');
      if (sel) {
        sel.value = String(line.item_id);
        onInvItemSelect();
      }
      const lineSaleUnit = line.sale_unit === 'piece' ? 'piece' : 'base';
      setInvSaleUnit(lineSaleUnit, { skipPrice: true });
      const disp = getInvLineDisplay(line);
      let editPrice = Number(disp.dispPrice || 0);
      if (isBranchPriceLocked()) {
        const itObj = state.items.find(x => x.id === line.item_id);
        if (itObj) {
          const offVal = getItemSalePriceForUnit(itObj, lineTier, lineSaleUnit, curr);
          if (offVal > 0) editPrice = offVal;
        }
      }
      document.getElementById('inv-item-qty').value = disp.dispQty;
      document.getElementById('inv-item-price').value = formatNumForInput(editPrice, priceDec);
      document.getElementById('inv-item-line-total').value = formatNumForInput(editPrice === Number(disp.dispPrice || 0) ? getInvLineAmount(line) : (Number(disp.dispQty || 0) * editPrice), dec);
      syncBranchPriceLockUI();
      const editItObj = state.items.find(x => x.id === line.item_id);
      const editIsIntOnly = Boolean(editItObj && isItemIntegerOnly(editItObj, lineSaleUnit));
      const hasFixed = line.fixed_line_total !== undefined && line.fixed_line_total !== null && Number(line.fixed_line_total) > 0;
      if (hasFixed) {
        invLineInputMode = (editIsIntOnly || line.total_mode === 'price') ? 'total_price' : 'total_qty';
      } else {
        invLineInputMode = 'qty';
      }
      syncInvLineTotalUI(Number(disp.dispQty || 0) > 0 ? 'price' : 'qty');

      invEditLineIdx = idx;
      syncInvEditButtonUI();
      renderInvoiceLines();
      document.getElementById('inv-card-body')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => { document.getElementById('inv-item-qty')?.focus(); }, 180);
    }

    function cancelEditInvoiceLine() {
      invEditLineIdx = null;
      invLineInputMode = 'qty';
      invTotalCalcTarget = 'qty';
      const sel = document.getElementById('inv-item-select');
      if (sel) sel.value = '';
      document.getElementById('inv-item-qty').value = '';
      document.getElementById('inv-item-price').value = '';
      document.getElementById('inv-item-line-total').value = '';
      setInvLinePriceTier(getInvHeaderPriceTier(), { skipPrice: true });
      onInvItemSelect();
      syncInvEditButtonUI();
      renderInvoiceLines();
    }

    function syncInvNotebookModeUI() {
      const btn = document.getElementById('btn-inv-notebook-mode');
      if (btn) {
        btn.classList.toggle('is-active', Boolean(invNotebookMode));
        btn.textContent = invNotebookMode ? '📓 وضع الدفتر ✓' : '📓 وضع الدفتر';
      }
    }

    function toggleInvNotebookMode() {
      invNotebookMode = !invNotebookMode;
      syncInvNotebookModeUI();
      saveInvoiceDraft();
      toast(invNotebookMode ? '📓 تم تفعيل وضع الدفتر' : 'تم إيقاف وضع الدفتر', 'info');
    }

    function mergeInvoiceLinesForPost(lines, curr = 'SYP') {
      const merged = [];
      const byKey = new Map();
      const headerTier = getInvHeaderPriceTier();
      for (const raw of (lines || [])) {
        const itemId = Number(raw.item_id);
        const saleUnit = raw.sale_unit === 'piece' ? 'piece' : 'base';
        const lineTier = (raw.price_tier === 'wholesale' || raw.price_tier === 'retail') ? raw.price_tier : headerTier;
        const itObj = (state.items || []).find(x => Number(x.id) === itemId);
        const ppu = getItemPiecesPerUnit(itObj);
        const qty = Number(raw.qty || 0);
        const saleQty = saleUnit === 'piece' ? Number(raw.sale_qty ?? qty) : qty;
        const salePrice = saleUnit === 'piece' ? Number(raw.sale_unit_price ?? raw.unit_price ?? 0) : Number(raw.unit_price || 0);
        const unitPrice = Number(raw.unit_price || 0);
        if (!itemId || qty <= 0 || saleQty <= 0) continue;
        const key = `${itemId}::${saleUnit}::${lineTier}::${salePrice}`;
        const existing = byKey.get(key);
        if (!existing) {
          const clone = {
            item_id: itemId,
            name: raw.name,
            qty,
            unit_price: unitPrice,
            sale_unit: saleUnit,
            sale_qty: saleQty,
            sale_unit_price: salePrice,
            price_tier: lineTier
          };
          if (raw.fixed_line_total !== undefined && raw.fixed_line_total !== null && Number(raw.fixed_line_total) > 0) {
            clone.fixed_line_total = Number(raw.fixed_line_total);
          }
          if (raw.total_mode) clone.total_mode = raw.total_mode;
          byKey.set(key, clone);
          merged.push(clone);
        } else if (saleUnit === 'piece' && ppu > 0) {
          existing.sale_qty = Math.round(Number(existing.sale_qty || 0) + saleQty);
          existing.qty = Number((existing.sale_qty / ppu).toFixed(6));
          const exactTot = curr === 'SYP'
            ? Math.round(existing.sale_qty * salePrice)
            : Number((existing.sale_qty * salePrice).toFixed(4));
          existing.fixed_line_total = exactTot;
          existing.unit_price = existing.qty > 0 ? Number((exactTot / existing.qty).toFixed(4)) : salePrice;
        } else {
          const isIntBase = Boolean(itObj && isItemIntegerOnly(itObj, 'base'));
          const hasFixed = (raw.fixed_line_total !== undefined && raw.fixed_line_total !== null)
            || (existing.fixed_line_total !== undefined && existing.fixed_line_total !== null);
          if (isIntBase) {
            existing.qty = Math.round(existing.qty + qty);
            existing.sale_qty = existing.qty;
            if (hasFixed) {
              const mergedRaw = getInvLineAmount(existing) + getInvLineAmount(raw);
              const mergedTotal = curr === 'SYP' ? Math.round(mergedRaw) : Number(mergedRaw.toFixed(4));
              existing.unit_price = existing.qty > 0 ? Number((mergedTotal / existing.qty).toFixed(4)) : unitPrice;
              existing.sale_unit_price = existing.unit_price;
              if (Math.abs((existing.qty * existing.unit_price) - mergedTotal) > 0.00005) {
                existing.fixed_line_total = mergedTotal;
              } else {
                delete existing.fixed_line_total;
              }
            }
          } else if (hasFixed && unitPrice > 0) {
            const mergedRaw = getInvLineAmount(existing) + getInvLineAmount(raw);
            const mergedTotal = curr === 'SYP' ? Math.round(mergedRaw) : Number(mergedRaw.toFixed(4));
            const keepQtyFixed = existing.total_mode === 'price' || raw.total_mode === 'price';
            if (keepQtyFixed) {
              existing.qty = Number((existing.qty + qty).toFixed(4));
              existing.sale_qty = existing.qty;
              existing.unit_price = existing.qty > 0 ? Number((mergedTotal / existing.qty).toFixed(4)) : unitPrice;
              existing.sale_unit_price = existing.unit_price;
              if (Math.abs((existing.qty * existing.unit_price) - mergedTotal) > 0.00005) {
                existing.fixed_line_total = mergedTotal;
              } else {
                delete existing.fixed_line_total;
              }
            } else {
              existing.qty = Number((mergedTotal / unitPrice).toFixed(4));
              existing.sale_qty = existing.qty;
              if (Math.abs((existing.qty * unitPrice) - mergedTotal) > 0.00005) {
                existing.fixed_line_total = mergedTotal;
              } else {
                delete existing.fixed_line_total;
              }
            }
          } else {
            existing.qty = Number((existing.qty + qty).toFixed(4));
            existing.sale_qty = existing.qty;
          }
        }
      }
      return merged;
    }

    function addInvoiceLine() {
      const curr = document.getElementById('inv-currency')?.value || 'SYP';
      const invType = document.getElementById('inv-type')?.value || '';
      const itemId = Number(document.getElementById('inv-item-select').value);
      const item = state.items.find(i => i.id === itemId);
      const ppu = getItemPiecesPerUnit(item);
      const saleUnit = (invType.startsWith('sale') && ppu > 0 && document.getElementById('inv-sale-unit')?.value === 'piece') ? 'piece' : 'base';

      const lineTier = invType.startsWith('sale') ? getActiveInvLinePriceTier() : 'retail';
      const priceLocked = isBranchPriceLocked();
      let unitPrice = parseFormattedNum(document.getElementById('inv-item-price').value);
      if (item && priceLocked) {
        const offVal = getItemSalePriceForUnit(item, lineTier, saleUnit, curr);
        if (offVal > 0) unitPrice = offVal;
      }
      const isIntOnly = Boolean(item && isItemIntegerOnly(item, saleUnit));
      const lineTotal = parseFormattedNum(document.getElementById('inv-item-line-total').value);
      let qty = Number(document.getElementById('inv-item-qty').value || 0);
      let fixedTotal = null;
      let totalModeTag = null;

      if (invLineInputMode === 'total_price' && !priceLocked && qty > 0 && lineTotal > 0) {
        // الحالة 3: الكمية ثابتة والمستخدم عدّل الإجمالي -> تعديل السعر وتثبيت الإجمالي بدقة الليرة
        const targetTotal = curr === 'SYP' ? Math.round(lineTotal) : Number(lineTotal.toFixed(4));
        unitPrice = Number((targetTotal / qty).toFixed(4));
        totalModeTag = 'price';
        if (Math.abs((qty * unitPrice) - targetTotal) > 0.00005) {
          fixedTotal = targetTotal;
        }
      } else if (!isIntOnly && lineTotal > 0 && unitPrice > 0) {
        // الحالة 2: المادة تقبل الكسور والمستخدم أدخل الإجمالي لحساب الكمية
        const calcQty = Number((lineTotal / unitPrice).toFixed(4));
        if (!qty || qty <= 0) {
          qty = calcQty;
          fixedTotal = curr === 'SYP' ? Math.round(lineTotal) : Number(lineTotal.toFixed(4));
          totalModeTag = 'qty';
        } else if (invLineInputMode === 'total_qty' && Math.abs(qty - calcQty) <= 0.0001) {
          const targetTotal = curr === 'SYP' ? Math.round(lineTotal) : Number(lineTotal.toFixed(4));
          totalModeTag = 'qty';
          if (Math.abs((qty * unitPrice) - targetTotal) > 0.00005) {
            fixedTotal = targetTotal;
          }
        }
      }
      if (!item || qty <= 0 || unitPrice < 0) {
        toast(
          (item && isIntOnly && (!qty || qty <= 0))
            ? `المادة «${item.name}» قطع صحيحة — يرجى إدخال عدد القطع أولاً في حقل الكمية`
            : 'اختر مادة من البحث أو التصفح ثم أدخل كمية وسعراً صحيحين',
          'error'
        );
        if (item && isIntOnly && (!qty || qty <= 0)) document.getElementById('inv-item-qty')?.focus();
        return;
      }
      if (isIntOnly) {
        if (!isStrictIntegerQty(qty)) {
          toast(
            saleUnit === 'piece'
              ? 'عند التعامل بالقطعة يجب إدخال عدد صحيح فقط (لا يُسمح بنصف قطعة)'
              : `المادة «${item.name}» قطع صحيحة ولا تقبل الكسور — يرجى إدخال عدد صحيح في حقل الكمية`,
            'error'
          );
          document.getElementById('inv-item-qty')?.focus();
          return;
        }
        qty = Math.round(qty);
      }

      let newRow;
      if (saleUnit === 'piece') {
        const saleQty = Math.round(qty);
        const baseKgQty = Number((saleQty / ppu).toFixed(6));
        const exactTot = (totalModeTag === 'price' && lineTotal > 0)
          ? (curr === 'SYP' ? Math.round(lineTotal) : Number(lineTotal.toFixed(4)))
          : (curr === 'SYP' ? Math.round(saleQty * unitPrice) : Number((saleQty * unitPrice).toFixed(4)));
        const effSaleUnitPrice = saleQty > 0 ? Number((exactTot / saleQty).toFixed(4)) : unitPrice;
        newRow = {
          item_id: itemId,
          name: item.name,
          qty: baseKgQty,
          unit_price: baseKgQty > 0 ? Number((exactTot / baseKgQty).toFixed(4)) : effSaleUnitPrice,
          fixed_line_total: exactTot,
          sale_unit: 'piece',
          sale_qty: saleQty,
          sale_unit_price: effSaleUnitPrice,
          price_tier: lineTier
        };
        if (totalModeTag) newRow.total_mode = totalModeTag;
      } else {
        newRow = {
          item_id: itemId,
          name: item.name,
          qty,
          unit_price: unitPrice,
          sale_unit: 'base',
          sale_qty: qty,
          sale_unit_price: unitPrice,
          price_tier: lineTier
        };
        if (fixedTotal !== null) newRow.fixed_line_total = fixedTotal;
        if (totalModeTag) newRow.total_mode = totalModeTag;
      }

      if (invEditLineIdx !== null && invEditLineIdx >= 0 && invEditLineIdx < invLines.length) {
        invLines[invEditLineIdx] = newRow;
        invEditLineIdx = null;
        syncInvEditButtonUI();
        toast('تم تعديل السطر بنجاح', 'success');
      } else if (invNotebookMode) {
        invLines.push(newRow);
      } else {
        const headerTier = getInvHeaderPriceTier();
        const existing = invLines.find(l => {
          const lsu = l.sale_unit === 'piece' ? 'piece' : 'base';
          const lpt = (l.price_tier === 'wholesale' || l.price_tier === 'retail') ? l.price_tier : headerTier;
          const lsp = lsu === 'piece' ? Number(l.sale_unit_price ?? l.unit_price ?? 0) : Number(l.unit_price || 0);
          return l.item_id === itemId && lsu === saleUnit && lpt === lineTier && lsp === unitPrice;
        });
        if (existing) {
          if (saleUnit === 'piece') {
            existing.sale_qty = Math.round(Number(existing.sale_qty || 0) + newRow.sale_qty);
            existing.qty = Number((existing.sale_qty / ppu).toFixed(6));
            const exactTot = curr === 'SYP'
              ? Math.round(existing.sale_qty * unitPrice)
              : Number((existing.sale_qty * unitPrice).toFixed(4));
            existing.fixed_line_total = exactTot;
            existing.unit_price = existing.qty > 0 ? Number((exactTot / existing.qty).toFixed(4)) : unitPrice;
          } else {
            const hasFixed = (fixedTotal !== null) || (existing.fixed_line_total !== undefined && existing.fixed_line_total !== null);
            if (isIntOnly) {
              existing.qty = Math.round(existing.qty + qty);
              existing.sale_qty = existing.qty;
              if (hasFixed) {
                const mergedRaw = getInvLineAmount(existing) + getInvLineAmount(newRow);
                const mergedTotal = curr === 'SYP' ? Math.round(mergedRaw) : Number(mergedRaw.toFixed(4));
                existing.unit_price = existing.qty > 0 ? Number((mergedTotal / existing.qty).toFixed(4)) : unitPrice;
                existing.sale_unit_price = existing.unit_price;
                if (Math.abs((existing.qty * existing.unit_price) - mergedTotal) > 0.00005) {
                  existing.fixed_line_total = mergedTotal;
                } else {
                  delete existing.fixed_line_total;
                }
              }
            } else if (hasFixed && unitPrice > 0) {
              const mergedRaw = getInvLineAmount(existing) + getInvLineAmount(newRow);
              const mergedTotal = curr === 'SYP' ? Math.round(mergedRaw) : Number(mergedRaw.toFixed(4));
              const keepQtyFixed = existing.total_mode === 'price' || newRow.total_mode === 'price';
              if (keepQtyFixed) {
                existing.qty = Number((existing.qty + qty).toFixed(4));
                existing.sale_qty = existing.qty;
                existing.unit_price = existing.qty > 0 ? Number((mergedTotal / existing.qty).toFixed(4)) : unitPrice;
                existing.sale_unit_price = existing.unit_price;
                if (Math.abs((existing.qty * existing.unit_price) - mergedTotal) > 0.00005) {
                  existing.fixed_line_total = mergedTotal;
                } else {
                  delete existing.fixed_line_total;
                }
              } else {
                existing.qty = Number((mergedTotal / unitPrice).toFixed(4));
                existing.sale_qty = existing.qty;
                if (Math.abs((existing.qty * unitPrice) - mergedTotal) > 0.00005) {
                  existing.fixed_line_total = mergedTotal;
                } else {
                  delete existing.fixed_line_total;
                }
              }
            } else {
              existing.qty = Number((existing.qty + qty).toFixed(4));
              existing.sale_qty = existing.qty;
            }
          }
        } else {
          invLines.push(newRow);
        }
      }
      invLineInputMode = 'qty';
      invTotalCalcTarget = 'qty';
      const sel = document.getElementById('inv-item-select');
      if (sel) sel.value = '';
      document.getElementById('inv-item-qty').value = '';
      document.getElementById('inv-item-price').value = '';
      document.getElementById('inv-item-line-total').value = '';
      setInvLinePriceTier(getInvHeaderPriceTier(), { skipPrice: true });
      setInvSaleUnit('base', { skipPrice: true });
      renderInvSelectedItemChip();
      updateInvItemStockHintOnly();
      renderInvoiceLines();
      saveInvoiceDraft();
    }

    function removeInvoiceLine(idx) {
      if (invEditLineIdx === idx) {
        invEditLineIdx = null;
        syncInvEditButtonUI();
      } else if (invEditLineIdx !== null && idx < invEditLineIdx) {
        invEditLineIdx--;
        syncInvEditButtonUI();
      }
      invLines.splice(idx, 1);
      renderInvoiceLines();
      saveInvoiceDraft();
    }

    function renderInvoiceLines() {
      const tbody = document.getElementById('inv-lines-body');
      const mobileBox = document.getElementById('inv-lines-mobile-body');
      const curr = document.getElementById('inv-currency')?.value || 'SYP';
      const dec = curr === 'SYP' ? 0 : 3;
      const priceDec = curr === 'SYP' ? 2 : 4;
      const currUnit = curr === 'SYP' ? 'ل.س' : '$';
      const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`;
      const delSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;

      if (!invLines.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد مواد مضافة بعد</td></tr>`;
        mobileBox.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:12px;margin-bottom:0;">لا توجد مواد مضافة بعد</div>`;
      } else {
        const invTypeCur = document.getElementById('inv-type')?.value || '';
        const isSaleCur = invTypeCur.startsWith('sale');
        const headerTierCur = getInvHeaderPriceTier();
        const getTierPillHtml = (l) => {
          if (!isSaleCur) return '';
          const lt = (l.price_tier === 'wholesale' || l.price_tier === 'retail') ? l.price_tier : headerTierCur;
          if (lt === headerTierCur) return '';
          return lt === 'wholesale'
            ? ' <span class="inv-lt-pill is-wh">📦 جملة</span>'
            : ' <span class="inv-lt-pill is-ret">🛒 مفرق</span>';
        };
        tbody.innerHTML = invLines.map((l, idx) => {
          const d = getInvLineDisplay(l);
          const qtyDisp = d.isPiece ? `${fmt(d.dispQty, 0)} قطعة` : fmt(d.dispQty, 4);
          const tierPill = getTierPillHtml(l);
          return `
          <tr style="${idx === invEditLineIdx ? 'background:#fefce8;' : ''}">
            <td class="num font-bold" style="text-align:center;color:var(--primary-dark);">${idx + 1}</td>
            <td class="font-bold">${escapeHtmlText(l.name)}${tierPill}${d.isPiece ? ' <span class="pr-dual-pill">قطعة</span>' : ''}</td>
            <td class="num">${qtyDisp}</td>
            <td class="num">${fmt(d.dispPrice, priceDec)}</td>
            <td class="num font-bold" style="color:#14532d;">${fmt(getInvLineAmount(l), dec)}</td>
            <td style="text-align:center;">
              <div class="flex items-center justify-between gap-1" style="justify-content:center;">
                <button type="button" class="inv-act-ico-btn inv-act-edit" onclick="editInvoiceLine(${idx})" title="تعديل السطر" aria-label="تعديل">${editSvg}</button>
                <button type="button" class="inv-act-ico-btn inv-act-del" onclick="removeInvoiceLine(${idx})" title="حذف السطر" aria-label="حذف">${delSvg}</button>
              </div>
            </td>
          </tr>`;
        }).join('');
        mobileBox.innerHTML = invLines.map((l, idx) => {
          const d = getInvLineDisplay(l);
          const totalHtml = fmtAmtHtml(getInvLineAmount(l), curr, dec);
          const tierPill = getTierPillHtml(l);
          const qtyPart = d.isPiece
            ? `<span class="num">${fmt(d.dispQty, 0)}</span> قطعة`
            : `<span class="num">${fmt(d.dispQty, 4)}</span>${d.dispUnit && d.dispUnit !== '—' ? ' ' + escapeHtmlText(d.dispUnit) : ''}`;
          const subHtml = curr === 'SYP'
            ? `${qtyPart} × <span class="num">${fmt(d.dispPrice, priceDec)}</span> <span class="curr-u">ل.س</span>`
            : `${qtyPart} × <span class="num">$${fmt(d.dispPrice, priceDec)}</span>`;
          return `
          <div class="inv-line-row-card ${idx === invEditLineIdx ? 'is-editing' : ''}">
            <div class="inv-line-row-info">
              <div class="inv-line-row-title">${idx + 1}. ${escapeHtmlText(l.name)}${tierPill}</div>
              <div class="inv-line-row-sub">${subHtml}</div>
            </div>
            <div class="inv-line-row-actions">
              <span class="inv-line-row-total">${totalHtml}</span>
              <button type="button" class="inv-act-ico-btn inv-act-edit" onclick="editInvoiceLine(${idx})" title="تعديل السطر" aria-label="تعديل">${editSvg}</button>
              <button type="button" class="inv-act-ico-btn inv-act-del" onclick="removeInvoiceLine(${idx})" title="حذف السطر" aria-label="حذف">${delSvg}</button>
            </div>
          </div>`;
        }).join('');
      }
      if (document.getElementById('inv-type')?.value) filterInvItems(true, true);
      if (typeof syncInvNotebookModeUI === 'function') syncInvNotebookModeUI();
      recalcInvoiceTotals();
    }

    function resetInvPaidRateToOfficial() {
      const rateEl = document.getElementById('inv-paid-usd-rate');
      if (rateEl) rateEl.value = state.settings.exchange_rate || 15000;
      recalcInvoiceTotals();
    }

    let invChangeManualMode = 'auto'; // 'auto' | 'usd' | 'syp'
    let invChangeSplitInvalid = false;

    function getInvoiceDiscountCalc(subtotal, curr) {
      const invType = document.getElementById('inv-type')?.value || 'sale';
      const isPurchAny = invType === 'purchase' || invType === 'purchase_return';
      const mode = (isPurchAny && (document.getElementById('inv-discount-mode')?.value === 'percent')) ? 'percent' : 'amount';
      const raw = parseFormattedNum(document.getElementById('inv-discount')?.value || '');
      if (mode === 'percent') {
        const pct = Math.max(0, raw);
        const amount = (subtotal > 0 && pct > 0)
          ? (curr === 'SYP' ? Math.round(subtotal * pct / 100) : Number((subtotal * pct / 100).toFixed(4)))
          : 0;
        return { mode: 'percent', pct, amount, invalidPct: pct >= 100 };
      }
      return { mode: 'amount', pct: 0, amount: Math.max(0, raw), invalidPct: false };
    }

    function setInvDiscountMode(mode, opts = {}) {
      const invType = document.getElementById('inv-type')?.value || 'sale';
      const isPurchAny = invType === 'purchase' || invType === 'purchase_return';
      const finalMode = (isPurchAny && mode === 'percent') ? 'percent' : 'amount';
      const modeEl = document.getElementById('inv-discount-mode');
      if (modeEl) modeEl.value = finalMode;
      document.getElementById('btn-disc-mode-amt')?.classList.toggle('active', finalMode === 'amount');
      document.getElementById('btn-disc-mode-pct')?.classList.toggle('active', finalMode === 'percent');
      document.getElementById('inv-disc-label')?.classList.toggle('hidden', isPurchAny);
      document.getElementById('inv-disc-mode-toggle')?.classList.toggle('hidden', !isPurchAny);

      const inp = document.getElementById('inv-discount');
      if (inp) {
        inp.placeholder = finalMode === 'percent' ? 'مثال: 10%' : '0';
        inp.classList.toggle('inv-disc-input-pct', finalMode === 'percent');
        if (!opts.silent) {
          inp.value = '';
          if (!inp.disabled) inp.focus();
        }
      }
      if (!opts.silent) {
        recalcInvoiceTotals();
        saveInvoiceDraft();
      }
    }

    function togglePurchaseExpensesBox(forceOpen = null) {
      const body = document.getElementById('inv-purch-exp-body');
      const arrow = document.getElementById('inv-purch-exp-arrow');
      if (!body) return;
      const open = forceOpen !== null ? Boolean(forceOpen) : body.classList.contains('hidden');
      body.classList.toggle('hidden', !open);
      if (arrow) arrow.textContent = open ? '➖' : '➕';
    }

    function toggleCustomerFreightBox(forceOpen = null) {
      const body = document.getElementById('inv-cf-body');
      const arrow = document.getElementById('inv-cf-arrow');
      if (!body) return;
      const open = forceOpen !== null ? Boolean(forceOpen) : body.classList.contains('hidden');
      body.classList.toggle('hidden', !open);
      if (arrow) arrow.textContent = open ? '➖' : '➕';
    }

    function onInvChangeSplitInput(which) {
      invChangeManualMode = which === 'usd' ? 'usd' : 'syp';
      recalcInvoiceTotals(which === 'usd' ? 'chg_usd' : 'chg_syp');
      saveInvoiceDraft();
    }

    function recalcInvoiceTotals(source = '') {
      const curr = document.getElementById('inv-currency').value;
      const invType = document.getElementById('inv-type')?.value || 'sale';
      const fmtInvText = v => curr === 'SYP' ? fmtSypText(v, 0) : `$${fmt(v, 3)}`;
      const cnt = invLines.length;
      const subtotal = invLines.reduce((s, l) => s + getInvLineAmount(l), 0);
      const isEmpty = (cnt === 0 || subtotal <= 0);

      const discEl = document.getElementById('inv-discount');
      const discHint = document.getElementById('inv-disc-pct-hint');
      const paidSypEl = document.getElementById('inv-paid-syp');
      const paidUsdEl = document.getElementById('inv-paid-usd');
      const expSypEl = document.getElementById('inv-exp-syp');
      const expUsdEl = document.getElementById('inv-exp-usd');
      const expAllocEl = document.getElementById('inv-exp-alloc');
      const expBadge = document.getElementById('inv-purch-exp-badge');
      const expHint = document.getElementById('inv-exp-summary-hint');
      const cfSypEl = document.getElementById('inv-cf-syp');
      const cfUsdEl = document.getElementById('inv-cf-usd');
      const cfNoteEl = document.getElementById('inv-cf-note');
      const cfBadge = document.getElementById('inv-cf-badge');
      const cfHint = document.getElementById('inv-cf-summary-hint');
      const exactSypBtn = document.getElementById('btn-inv-exact-syp');
      const netSypEqEl = document.getElementById('inv-net-syp-eq');
      const remSypEqEl = document.getElementById('inv-credit-rem-syp');
      const rateEl = document.getElementById('inv-paid-usd-rate');
      const rateWrap = document.getElementById('inv-pay-rate-wrap');
      const rateLbl = document.getElementById('inv-pay-rate-lbl');
      const rateHint = document.getElementById('inv-pay-rate-hint');
      const remBar = document.getElementById('inv-rem-bar');
      const chgBar = document.getElementById('inv-change-bar');
      const chgSplitRow = document.getElementById('inv-change-split-row');
      const chgUsdInp = document.getElementById('inv-change-usd-input');
      const chgSypInp = document.getElementById('inv-change-syp-input');
      const chgWarnEl = document.getElementById('inv-change-split-warn');
      const overBar = document.getElementById('inv-overpay-bar');
      const bodyBadge = document.getElementById('inv-body-count-badge');
      const linesHint = document.getElementById('inv-lines-sub-hint');
      const footBadge = document.getElementById('inv-footer-status-badge');
      const postBtn = document.getElementById('btn-post-invoice');

      // قفل حقول الحسم والدفع ومصاريف الشراء تلقائياً ما دامت الفاتورة فارغة لمنع أي إدخال غير مقصود
      if (discEl) discEl.disabled = isEmpty;
      if (paidSypEl) paidSypEl.disabled = isEmpty;
      if (paidUsdEl) paidUsdEl.disabled = isEmpty;
      if (expSypEl) expSypEl.disabled = isEmpty;
      if (expUsdEl) expUsdEl.disabled = isEmpty;
      if (expAllocEl) expAllocEl.disabled = isEmpty;
      if (cfSypEl) cfSypEl.disabled = isEmpty;
      if (cfUsdEl) cfUsdEl.disabled = isEmpty;
      if (cfNoteEl) cfNoteEl.disabled = isEmpty;
      if (exactSypBtn) {
        exactSypBtn.classList.toggle('hidden', curr !== 'USD');
        exactSypBtn.disabled = isEmpty;
      }

      invChangeSplitInvalid = false;

      if (isEmpty) {
        if (discEl && discEl.value) discEl.value = '';
        if (discHint) { discHint.textContent = ''; discHint.classList.add('hidden'); }
        if (paidSypEl && paidSypEl.value) paidSypEl.value = '';
        if (paidUsdEl && paidUsdEl.value) paidUsdEl.value = '';
        if (chgSypInp && chgSypInp.value) chgSypInp.value = '';
        if (chgUsdInp && chgUsdInp.value) chgUsdInp.value = '';
        if (expSypEl && expSypEl.value) expSypEl.value = '';
        if (expUsdEl && expUsdEl.value) expUsdEl.value = '';
        if (cfSypEl && cfSypEl.value) cfSypEl.value = '';
        if (cfUsdEl && cfUsdEl.value) cfUsdEl.value = '';
        if (cfNoteEl && cfNoteEl.value) cfNoteEl.value = '';
        cfBadge?.classList.add('hidden');
        if (cfHint) { cfHint.textContent = ''; cfHint.classList.add('hidden'); }
        invChangeManualMode = 'auto';
        document.getElementById('inv-change-syp').value = 0;
        document.getElementById('inv-change-usd').value = 0;
        document.getElementById('inv-subtotal').innerHTML = fmtAmtHtml(0, curr);
        document.getElementById('inv-net-total').innerHTML = fmtAmtHtml(0, curr);
        document.getElementById('inv-credit-rem').innerHTML = fmtAmtHtml(0, curr);
        if (netSypEqEl) { netSypEqEl.textContent = ''; netSypEqEl.classList.add('hidden'); }
        if (remSypEqEl) { remSypEqEl.textContent = ''; remSypEqEl.classList.add('hidden'); }
        rateWrap?.classList.add('hidden');
        rateWrap?.classList.remove('warn');
        chgBar?.classList.add('hidden');
        chgSplitRow?.classList.add('hidden');
        chgWarnEl?.classList.add('hidden');
        overBar?.classList.add('hidden');
        remBar?.classList.remove('hidden');
        expBadge?.classList.add('hidden');
        if (bodyBadge) bodyBadge.textContent = '0 مواد';
        if (linesHint) linesHint.textContent = 'أضف المواد من الأعلى';
        if (footBadge) {
          footBadge.className = 'badge badge-gray';
          footBadge.textContent = 'فاتورة فارغة';
        }
        if (postBtn && !postBtn.disabled) postBtn.innerHTML = `${uiIcon('check')} ترحيل الفاتورة`;
        return;
      }

      const discCalc = getInvoiceDiscountCalc(subtotal, curr);
      const discount = discCalc.amount;
      const net = Math.max(0, subtotal - discount);
      document.getElementById('inv-subtotal').innerHTML = fmtAmtHtml(subtotal, curr);
      document.getElementById('inv-net-total').innerHTML = fmtAmtHtml(net, curr);

      const brDiscChk = getBranchDiscountCeilingCheck(subtotal, discount, curr, invType);
      if (discHint) {
        if (discCalc.mode === 'percent' && discCalc.pct > 0) {
          discHint.textContent = discCalc.invalidPct
            ? '⚠️ النسبة يجب أن تكون أقل من 100%'
            : `حسم ${fmt(discCalc.pct, 2)}% = ${fmtInvText(discount)}`;
          discHint.style.color = discCalc.invalidPct ? '#b91c1c' : '#b45309';
          discHint.classList.remove('hidden');
        } else if (brDiscChk.exceeded) {
          discHint.textContent = `⚠️ الحسم (${fmt(brDiscChk.effPct, 2)}%) يتجاوز السقف المسموح للفروع (${fmt(brDiscChk.maxPct, 2)}% = ${fmtInvText(brDiscChk.maxAmt)})`;
          discHint.style.color = '#b91c1c';
          discHint.classList.remove('hidden');
        } else if (brDiscChk.maxPct > 0 && discount > 0) {
          discHint.textContent = `✓ نسبة الحسم ${fmt(brDiscChk.effPct, 2)}% (السقف المسموح: ${fmt(brDiscChk.maxPct, 2)}% = ${fmtInvText(brDiscChk.maxAmt)})`;
          discHint.style.color = '#15803d';
          discHint.classList.remove('hidden');
        } else {
          discHint.textContent = '';
          discHint.classList.add('hidden');
        }
      }

      const paidSyp = parseFormattedNum(paidSypEl.value);
      const paidUsd = parseFormattedNum(paidUsdEl.value);
      const officialRate = Math.max(1, Number(state.settings.exchange_rate || 15000));

      // تحديد سعر الصرف المؤقت لحساب الفائض مع الحفاظ على السعر المخصّص طوال الجلسة
      const rawRateVal = Number(rateEl?.value || 0);
      const prelimRate = rawRateVal > 0 ? Math.max(1, rawRateVal) : officialRate;

      const tol = curr === 'SYP' ? 1 : 0.005;
      const totPaidEq = curr === 'SYP'
        ? (paidSyp + (paidUsd * prelimRate))
        : (paidUsd + (paidSyp / prelimRate));

      let remCredit = Math.max(0, net - totPaidEq);
      if (remCredit < tol) remCredit = 0;

      const overpayAmt = Math.max(0, totPaidEq - net);
      const hasOverpay = overpayAmt > tol;

      // الباقي المرجع مسموح في فواتير البيع (ليرة أو دولار مع تقسيم بالعملتين)، وفي مشتريات الليرة المدفوعة بالدولار فقط
      const isSaleChange = hasOverpay && invType === 'sale';
      const isPurchUsdChange = hasOverpay && invType === 'purchase' && curr === 'SYP' && paidUsd > 0 && paidSyp === 0;
      const isOverpayError = hasOverpay && !isSaleChange && !isPurchUsdChange;

      let changeSyp = 0;
      let changeUsd = 0;
      let splitWarnMsg = '';

      if (isSaleChange) {
        const overpaySyp = curr === 'SYP' ? Math.round(overpayAmt) : Math.round(overpayAmt * prelimRate);
        const overpayUsd = curr === 'USD' ? Number(overpayAmt.toFixed(4)) : Number((overpayAmt / prelimRate).toFixed(4));

        if (invChangeManualMode === 'usd') {
          changeUsd = Math.max(0, parseFormattedNum(chgUsdInp?.value || ''));
          const usedSyp = changeUsd * prelimRate;
          if (usedSyp > overpaySyp + Math.max(10, prelimRate * 0.01)) {
            changeSyp = 0;
            invChangeSplitInvalid = true;
            splitWarnMsg = `⚠️ المرجع بالدولار ($${fmt(changeUsd, 3)}) يتجاوز الباقي المستحق للزبون ($${fmt(overpayUsd, 3)})`;
          } else {
            changeSyp = Math.max(0, Math.round(overpaySyp - usedSyp));
            if (changeSyp < 1) changeSyp = 0;
          }
          if (source !== 'chg_syp' && chgSypInp && document.activeElement !== chgSypInp) {
            chgSypInp.value = changeSyp > 0 ? formatNumForInput(changeSyp, 0) : '';
          }
        } else if (invChangeManualMode === 'syp') {
          changeSyp = Math.max(0, Math.round(parseFormattedNum(chgSypInp?.value || '')));
          if (changeSyp > overpaySyp + 10) {
            changeUsd = 0;
            invChangeSplitInvalid = true;
            splitWarnMsg = `⚠️ المرجع بالليرة (${fmtSypText(changeSyp, 0)}) يتجاوز الباقي المستحق للزبون (${fmtSypText(overpaySyp, 0)})`;
          } else {
            changeUsd = Math.max(0, Number(((overpaySyp - changeSyp) / prelimRate).toFixed(3)));
            if (changeUsd < 0.005) changeUsd = 0;
          }
          if (source !== 'chg_usd' && chgUsdInp && document.activeElement !== chgUsdInp) {
            chgUsdInp.value = changeUsd > 0 ? formatNumForInput(changeUsd, 3) : '';
          }
        } else {
          // الوضع الافتراضي التلقائي بدون أي نقرة إضافية
          if (curr === 'SYP') {
            changeSyp = overpaySyp;
            changeUsd = 0;
          } else {
            changeUsd = Number(overpayAmt.toFixed(3));
            changeSyp = 0;
          }
          if (chgSypInp && document.activeElement !== chgSypInp) chgSypInp.value = changeSyp > 0 ? formatNumForInput(changeSyp, 0) : '';
          if (chgUsdInp && document.activeElement !== chgUsdInp) chgUsdInp.value = changeUsd > 0 ? formatNumForInput(changeUsd, 3) : '';
        }
      } else if (isPurchUsdChange) {
        invChangeManualMode = 'auto';
        changeSyp = Math.round(overpayAmt);
        changeUsd = 0;
      } else {
        changeSyp = 0;
        changeUsd = 0;
        if (source !== 'rate') {
          invChangeManualMode = 'auto';
          if (chgSypInp && chgSypInp.value) chgSypInp.value = '';
          if (chgUsdInp && chgUsdInp.value) chgUsdInp.value = '';
        }
      }

      const cfSyp = invType === 'sale' ? Math.max(0, parseFormattedNum(cfSypEl?.value || '')) : 0;
      const cfUsd = invType === 'sale' ? Math.max(0, parseFormattedNum(cfUsdEl?.value || '')) : 0;

      // إظهار حقل سعر الصرف الفعلي تلقائياً في فواتير الدولار، أو عند الدفع/الرد/الشحن بعملة مخالفة في فواتير الليرة
      const crossCurr = (curr === 'SYP' && (paidUsd > 0 || changeUsd > 0 || cfUsd > 0)) || (curr === 'USD' && (paidSyp > 0 || changeSyp > 0 || cfSyp > 0));
      const showRateBox = (curr === 'USD') || crossCurr;
      if (rateWrap) {
        if (showRateBox) {
          rateWrap.classList.remove('hidden');
          if (!Number(rateEl?.value || 0) && rateEl && document.activeElement !== rateEl) {
            rateEl.value = officialRate;
          }
        } else {
          rateWrap.classList.add('hidden');
          rateWrap.classList.remove('warn');
        }
      }

      const usdRate = showRateBox ? Math.max(1, Number(rateEl?.value || officialRate)) : officialRate;
      if (showRateBox && rateWrap && rateHint) {
        if (rateLbl) {
          rateLbl.textContent = curr === 'SYP'
            ? '💱 سعر صرف الدولار في هذه الفاتورة (ل.س لكل 1$)'
            : '💱 سعر الصرف الفعلي للفاتورة (ل.س لكل 1$)';
        }
        const devPct = Math.abs(usdRate - officialRate) / officialRate;
        const isHighDev = devPct > FX_MAX_DEV_RATIO;
        rateWrap.classList.toggle('warn', isHighDev);
        const netUsdMoved = paidUsd - changeUsd;
        const eqTxt = curr === 'SYP'
          ? (paidUsd > 0 && changeUsd > 0
              ? `صافي الدولار: $${fmt(netUsdMoved, 3)} = ${fmtSypText(Math.round(netUsdMoved * usdRate), 0)}`
              : (paidUsd > 0
                  ? `معادل $${fmt(paidUsd, 3)} = ${fmtSypText(Math.round(paidUsd * usdRate), 0)}`
                  : `معادل المرجع $${fmt(changeUsd, 3)} = ${fmtSypText(Math.round(changeUsd * usdRate), 0)}`))
          : (paidSyp > 0
              ? `المدفوع ${fmtSypText(paidSyp, 0)} = $${fmt(paidSyp / usdRate, 3)} • إجمالي الفاتورة: ${fmtSypText(Math.round(net * usdRate), 0)}`
              : (changeSyp > 0
                  ? `المرجع ${fmtSypText(changeSyp, 0)} = $${fmt(changeSyp / usdRate, 3)} • إجمالي الفاتورة: ${fmtSypText(Math.round(net * usdRate), 0)}`
                  : `ترجمة صافي الفاتورة بالليرة: ${fmtSypText(Math.round(net * usdRate), 0)}`));
        const warnTxt = isHighDev ? ` • ⚠️ يختلف بنسبة ${(devPct * 100).toFixed(1)}% عن الرسمي` : '';
        rateHint.textContent = `${eqTxt} (الرسمي: ${fmtSypText(officialRate, 0)})${warnTxt}`;
      }

      if (netSypEqEl) {
        if (curr === 'USD' && net > 0) {
          netSypEqEl.innerHTML = `≈ ${fmtSypHtml(Math.round(net * usdRate), 0)}`;
          netSypEqEl.classList.remove('hidden');
        } else {
          netSypEqEl.textContent = '';
          netSypEqEl.classList.add('hidden');
        }
      }

      document.getElementById('inv-change-syp').value = changeSyp;
      document.getElementById('inv-change-usd').value = changeUsd;
      document.getElementById('inv-credit-rem').innerHTML = fmtAmtHtml(remCredit, curr);
      if (remSypEqEl) {
        if (curr === 'USD' && remCredit > 0) {
          remSypEqEl.innerHTML = `≈ ${fmtSypHtml(Math.round(remCredit * usdRate), 0)}`;
          remSypEqEl.classList.remove('hidden');
        } else {
          remSypEqEl.textContent = '';
          remSypEqEl.classList.add('hidden');
        }
      }

      const chgLbl = document.getElementById('inv-change-lbl');
      const chgDisp = document.getElementById('inv-change-disp');
      if (chgLbl) chgLbl.textContent = isPurchUsdChange ? '💵 باقي ليرة مسترد من المورد:' : '💵 الباقي المرجع للزبون:';
      if (chgDisp) {
        if (isSaleChange) {
          const eqAlt = curr === 'SYP'
            ? `<span class="text-xs" style="opacity:0.85;">(يعادل <span class="num">$${fmt(overpayAmt / usdRate, 3)}</span>)</span>`
            : `<span class="text-xs" style="opacity:0.85;">(يعادل ${fmtSypHtml(Math.round(overpayAmt * usdRate), 0)})</span>`;
          chgDisp.innerHTML = `${fmtAmtHtml(overpayAmt, curr)} ${eqAlt}`;
        } else {
          chgDisp.innerHTML = fmtSypHtml(changeSyp, 0);
        }
      }
      chgSplitRow?.classList.toggle('hidden', !isSaleChange);
      if (chgWarnEl) {
        chgWarnEl.textContent = splitWarnMsg;
        chgWarnEl.classList.toggle('hidden', !splitWarnMsg);
      }

      const overDisp = document.getElementById('inv-overpay-disp');
      if (overDisp) overDisp.innerHTML = fmtAmtHtml(overpayAmt, curr);

      if (isOverpayError) {
        remBar?.classList.add('hidden');
        chgBar?.classList.add('hidden');
        overBar?.classList.remove('hidden');
      } else if (isSaleChange || isPurchUsdChange) {
        remBar?.classList.add('hidden');
        overBar?.classList.add('hidden');
        chgBar?.classList.remove('hidden');
      } else {
        chgBar?.classList.add('hidden');
        overBar?.classList.add('hidden');
        remBar?.classList.remove('hidden');
      }

      // حساب مصاريف الشراء المرسملة (في فاتورة الشراء فقط)
      const expSyp = invType === 'purchase' ? Math.max(0, parseFormattedNum(expSypEl?.value || '')) : 0;
      const expUsd = invType === 'purchase' ? Math.max(0, parseFormattedNum(expUsdEl?.value || '')) : 0;
      const expTotalUsd = Number((expUsd + (expSyp / officialRate)).toFixed(4));
      if (expBadge) {
        if (expTotalUsd > 0) {
          expBadge.textContent = `+$${fmt(expTotalUsd, 3)}`;
          expBadge.classList.remove('hidden');
        } else {
          expBadge.classList.add('hidden');
        }
      }
      if (expHint) {
        if (expTotalUsd > 0) {
          const netUsdApprox = curr === 'USD' ? net : (net / officialRate);
          const totalCapUsd = netUsdApprox + expTotalUsd;
          const allocTxt = (expAllocEl?.value === 'qty') ? 'حسب الكمية' : 'حسب القيمة';
          expHint.textContent = `المصاريف المرسملة: $${fmt(expTotalUsd, 3)} (${allocTxt}) • كلفة المخزون: $${fmt(totalCapUsd, 3)}`;
          expHint.classList.remove('hidden');
        } else {
          expHint.textContent = '';
          expHint.classList.add('hidden');
        }
      }

      // حساب أجور الشحن المدفوعة عن الزبون (في فاتورة البيع فقط — تُقيّد على حساب الزبون وتخرج من الصندوق)
      const cfCharged = invType === 'sale' && (cfSyp > 0 || cfUsd > 0)
        ? (curr === 'USD'
            ? Number((cfUsd + (cfSyp / usdRate)).toFixed(3))
            : Math.round(cfSyp + (cfUsd * usdRate)))
        : 0;
      if (cfBadge) {
        if (cfCharged > 0) {
          cfBadge.textContent = `+${fmtInvText(cfCharged)}`;
          cfBadge.classList.remove('hidden');
        } else {
          cfBadge.classList.add('hidden');
        }
      }
      if (cfHint) {
        if (cfCharged > 0) {
          const cfPartyId = Number(document.getElementById('inv-party')?.value || 0);
          const cfParty = cfPartyId ? (state.parties || []).find(x => Number(x.id) === cfPartyId) : null;
          if (!cfParty) {
            cfHint.style.color = '#b91c1c';
            cfHint.textContent = '⚠️ لا يمكن تقييد أجور الشحن على «نقدي مباشر» — افتح الترويسة بالأعلى واختر الزبون أولاً.';
          } else if (cfParty.currency && cfParty.currency !== curr) {
            cfHint.style.color = '#b91c1c';
            cfHint.textContent = `⚠️ عملة الفاتورة (${curr}) لا تطابق عملة حساب الزبون ${cfParty.name} (${cfParty.currency}) — وحّد العملة أولاً.`;
          } else {
            cfHint.textContent = '';
            cfHint.classList.add('hidden');
          }
          if (cfHint.textContent) cfHint.classList.remove('hidden');
        } else {
          cfHint.textContent = '';
          cfHint.classList.add('hidden');
        }
      }

      const cntLabel = cnt === 1 ? 'مادة واحدة' : cnt === 2 ? 'مادتان' : `${cnt} مواد`;
      if (bodyBadge) {
        bodyBadge.textContent = `${cntLabel} • ${fmtInvText(subtotal)}`;
      }
      if (linesHint) {
        linesHint.textContent = `الإجمالي الفرعي: ${fmtInvText(subtotal)}`;
      }

      if (footBadge) {
        if (discCalc.invalidPct || discount >= subtotal) {
          footBadge.className = 'badge badge-danger';
          footBadge.textContent = discCalc.invalidPct ? '⚠️ نسبة الحسم غير صالحة' : '⚠️ الحسم يتجاوز الإجمالي';
        } else if (isOverpayError || invChangeSplitInvalid) {
          footBadge.className = 'badge badge-danger';
          footBadge.textContent = invChangeSplitInvalid ? '⚠️ خطأ بتقسيم المرجع' : '⚠️ المدفوع أكبر من الصافي';
        } else if (isSaleChange || isPurchUsdChange) {
          footBadge.className = 'badge badge-warning';
          footBadge.textContent = isPurchUsdChange ? 'نقدي + باقي ليرة مسترد' : 'نقدي + باقي مرجع للزبون';
        } else if (remCredit <= (curr === 'SYP' ? 0.5 : 0.001)) {
          footBadge.className = 'badge badge-success';
          footBadge.textContent = 'مسدّدة نقداً ✓';
        } else if (totPaidEq > 0) {
          footBadge.className = 'badge badge-warning';
          footBadge.textContent = 'دفع جزئي + ذمة';
        } else {
          footBadge.className = 'badge badge-info';
          footBadge.textContent = 'على الحساب (ذمة)';
        }
      }

      if (postBtn && !postBtn.disabled) {
        postBtn.innerHTML = `${uiIcon('check')} ترحيل الفاتورة (${cntLabel} • ${fmtInvText(net)})`;
      }
    }

    function fillExactCash() {
      const curr = document.getElementById('inv-currency').value;
      const subtotal = invLines.reduce((s, l) => s + getInvLineAmount(l), 0);
      const discCalc = getInvoiceDiscountCalc(subtotal, curr);
      const net = Math.max(0, subtotal - discCalc.amount);
      if (net <= 0 && !invLines.length) {
        toast('أضف مادة واحدة على الأقل أولاً', 'info');
        return;
      }
      invChangeManualMode = 'auto';
      if (curr === 'SYP') {
        document.getElementById('inv-paid-syp').value = net > 0 ? formatNumForInput(net, 0) : '';
        document.getElementById('inv-paid-usd').value = '';
      } else {
        document.getElementById('inv-paid-usd').value = net > 0 ? formatNumForInput(net, 3) : '';
        document.getElementById('inv-paid-syp').value = '';
      }
      recalcInvoiceTotals();
      saveInvoiceDraft();
    }

    function fillExactCashInSyp() {
      const curr = document.getElementById('inv-currency').value;
      if (curr !== 'USD') { fillExactCash(); return; }
      const subtotal = invLines.reduce((s, l) => s + getInvLineAmount(l), 0);
      const discCalc = getInvoiceDiscountCalc(subtotal, curr);
      const net = Math.max(0, subtotal - discCalc.amount);
      if (net <= 0 && !invLines.length) {
        toast('أضف مادة واحدة على الأقل أولاً', 'info');
        return;
      }
      const officialRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const rateEl = document.getElementById('inv-paid-usd-rate');
      const payRate = Math.max(1, Number(rateEl?.value || officialRate));
      const sypVal = Math.round(net * payRate);
      invChangeManualMode = 'auto';
      document.getElementById('inv-paid-syp').value = sypVal > 0 ? formatNumForInput(sypVal, 0) : '';
      document.getElementById('inv-paid-usd').value = '';
      recalcInvoiceTotals();
      saveInvoiceDraft();
    }

    function previewDraftInvoicePdf() {
      if (!invLines.length) {
        toast('أضف مادة واحدة على الأقل لمعاينة الفاتورة', 'error');
        return;
      }
      const invType = document.getElementById('inv-type').value;
      const curr = document.getElementById('inv-currency').value;
      const subtotal = invLines.reduce((s, l) => s + getInvLineAmount(l), 0);
      const discCalc = getInvoiceDiscountCalc(subtotal, curr);
      const discount = discCalc.amount;
      const net = Math.max(0, subtotal - discount);
      const paidSyp = parseFormattedNum(document.getElementById('inv-paid-syp').value);
      const paidUsd = parseFormattedNum(document.getElementById('inv-paid-usd').value);
      const changeSyp = Number(document.getElementById('inv-change-syp').value || 0);
      const changeUsd = Number(document.getElementById('inv-change-usd').value || 0);
      const expSyp = invType === 'purchase' ? parseFormattedNum(document.getElementById('inv-exp-syp')?.value || '') : 0;
      const expUsd = invType === 'purchase' ? parseFormattedNum(document.getElementById('inv-exp-usd')?.value || '') : 0;
      const cfSyp = invType === 'sale' ? Math.max(0, parseFormattedNum(document.getElementById('inv-cf-syp')?.value || '')) : 0;
      const cfUsd = invType === 'sale' ? Math.max(0, parseFormattedNum(document.getElementById('inv-cf-usd')?.value || '')) : 0;
      const cfNote = invType === 'sale' ? (document.getElementById('inv-cf-note')?.value?.trim() || '') : '';
      const officialRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const payRate = Math.max(1, Number(document.getElementById('inv-paid-usd-rate')?.value || officialRate));
      const expTotalUsd = Number((expUsd + (expSyp / officialRate)).toFixed(4));
      const cfCharged = (cfSyp > 0 || cfUsd > 0)
        ? (curr === 'USD' ? Number((cfUsd + (cfSyp / payRate)).toFixed(4)) : Math.round(cfSyp + (cfUsd * payRate)))
        : 0;
      const branchId = getActiveBranchId('inv-branch');

      const prevInv = activeDetailInvoice;
      const prevLines = activeDetailLines;
      try {
        activeDetailInvoice = {
          id: 0,
          doc_no: 'مسودة (قبل الترحيل)',
          invoice_type: invType,
          invoice_date: getLocalIsoDate(new Date().toISOString()),
          branch_id: branchId,
          party_id: document.getElementById('inv-party').value ? Number(document.getElementById('inv-party').value) : null,
          price_tier: invType.startsWith('sale') ? (document.getElementById('inv-price-tier')?.value || 'retail') : 'retail',
          currency: curr,
          exchange_rate: officialRate,
          paid_usd_rate: payRate,
          subtotal,
          discount_amount: discount,
          discount_pct: discCalc.pct,
          net_total: net,
          paid_syp: paidSyp,
          paid_usd: paidUsd,
          change_syp: changeSyp,
          change_usd: changeUsd,
          purchase_expense_syp: expSyp,
          purchase_expense_usd: expUsd,
          purchase_expense_usd_total: expTotalUsd,
          expense_alloc_method: document.getElementById('inv-exp-alloc')?.value || 'value',
          customer_freight_syp: cfSyp,
          customer_freight_usd: cfUsd,
          customer_freight_charged: cfCharged,
          customer_freight_note: cfNote,
          status: 'draft',
          return_reason: document.getElementById('inv-return-reason')?.value?.trim() || '',
          notes: document.getElementById('inv-notes')?.value?.trim() || ''
        };
        const draftHdrTier = invType.startsWith('sale') ? (document.getElementById('inv-price-tier')?.value || 'retail') : 'retail';
        activeDetailLines = invLines.map((l, idx) => {
          const d = getInvLineDisplay(l);
          return {
            seq: idx + 1,
            item_id: l.item_id,
            name: l.name,
            unit: d.dispUnit,
            qty: d.dispQty,
            unit_price: d.dispPrice,
            line_total: getInvLineAmount(l),
            price_tier: invType.startsWith('sale') ? ((l.price_tier === 'wholesale' || l.price_tier === 'retail') ? l.price_tier : draftHdrTier) : 'retail'
          };
        });
        exportActiveInvoicePdf();
      } finally {
        activeDetailInvoice = prevInv;
        activeDetailLines = prevLines;
      }
    }

    async function submitInvoice() {
      if (submitLocks.inv) return;
      if (!invLines.length) { toast('أضف مادة واحدة على الأقل قبل الترحيل', 'error'); return; }
      const invType = document.getElementById('inv-type').value;
      const curr = document.getElementById('inv-currency').value;
      const subtotal = invLines.reduce((s, l) => s + getInvLineAmount(l), 0);
      const discCalc = getInvoiceDiscountCalc(subtotal, curr);
      if (discCalc.invalidPct) { toast('نسبة الحسم يجب أن تكون أقل من 100%', 'error'); return; }
      const discAmt = discCalc.amount;
      if (discAmt >= subtotal) { toast('قيمة الحسم يجب أن تكون أقل من المجموع الفرعي', 'error'); return; }
      const brDiscChk = getBranchDiscountCeilingCheck(subtotal, discAmt, curr, invType);
      if (brDiscChk.exceeded) {
        const maxDisp = curr === 'SYP' ? fmtSypText(brDiscChk.maxAmt, 0) : `$${fmt(brDiscChk.maxAmt, 3)}`;
        toast(`قيمة الحسم (${fmt(brDiscChk.effPct, 2)}%) تتجاوز الحد الأقصى المسموح للفروع (${fmt(brDiscChk.maxPct, 2)}% = ${maxDisp})`, 'error');
        return;
      }
      const overBar = document.getElementById('inv-overpay-bar');
      if (overBar && !overBar.classList.contains('hidden')) {
        toast('المبلغ المدفوع يتجاوز صافي الفاتورة — اضغط «ضبط مطابق» أو عدّل المبلغ أولاً', 'error');
        return;
      }
      if (invChangeSplitInvalid) {
        toast('الباقي المرجع للزبون يتجاوز الفائض المستحق — يرجى تعديل المبالغ المرجعة أولاً', 'error');
        return;
      }
      const returnReason = document.getElementById('inv-return-reason').value.trim() || null;
      if (invType.endsWith('return') && !returnReason) { toast('يرجى كتابة سبب المرتجع', 'error'); return; }
      const branchId = getActiveBranchId('inv-branch');
      if (!branchId) { toast('يرجى اختيار الفرع / المستودع أولاً', 'error'); return; }
      // v106.1 Smart Payment Guard (Confirmation only upon clicking Submit — no permanent note box)
      {
        const isSaleSide = invType.startsWith('sale');
        const isReturn = invType.endsWith('return');
        const partySel = document.getElementById('inv-party');
        const partyIdVal = (partySel?.value || '').trim();
        const hasParty = Boolean(partyIdVal);
        const partyLabel = isSaleSide ? 'الزبون' : 'المورد';
        const partyName = hasParty ? getPartyName(Number(partyIdVal)) : '';
        const typeLabelsAr = { sale: 'فاتورة بيع', sale_return: 'مرتجع بيع', purchase: 'فاتورة شراء', purchase_return: 'مرتجع شراء' };
        const typeLabel = typeLabelsAr[invType] || 'فاتورة';
        const fmtInvVal = (v, c) => c === 'SYP' ? fmtSypText(v, 0) : `$${fmt(v, 3)}`;

        const net = Math.max(0, subtotal - discAmt);
        const paidSypVal = Math.max(0, parseFormattedNum(document.getElementById('inv-paid-syp')?.value));
        const paidUsdVal = Math.max(0, parseFormattedNum(document.getElementById('inv-paid-usd')?.value));
        const chgSypVal = Math.max(0, Number(document.getElementById('inv-change-syp')?.value || 0));
        const chgUsdVal = Math.max(0, Number(document.getElementById('inv-change-usd')?.value || 0));
        const officialRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
        const rawPayRate = Number(document.getElementById('inv-paid-usd-rate')?.value || 0);
        const effRate = rawPayRate > 0 ? Math.max(1, rawPayRate) : officialRate;

        const tol = curr === 'SYP' ? 1 : 0.005;
        const totPaidEq = curr === 'SYP'
          ? (paidSypVal + (paidUsdVal * effRate))
          : (paidUsdVal + (paidSypVal / effRate));
        let remCredit = Math.max(0, net - totPaidEq);
        if (remCredit < tol) remCredit = 0;

        const overpayAmt = Math.max(0, totPaidEq - net);
        const hasOverpay = overpayAmt > tol;
        const isSaleChange = hasOverpay && invType === 'sale';
        const isPurchUsdChange = hasOverpay && invType === 'purchase' && curr === 'SYP' && paidUsdVal > 0 && paidSypVal === 0;
        const isUnpaid = paidSypVal <= 0 && paidUsdVal <= 0;

        const paidParts = [];
        if (paidSypVal > 0) paidParts.push(fmtInvVal(paidSypVal, 'SYP'));
        if (paidUsdVal > 0) paidParts.push(fmtInvVal(paidUsdVal, 'USD'));
        const paidSummary = paidParts.length ? paidParts.join(' + ') : '0';

        const chgParts = [];
        if (chgUsdVal > 0) chgParts.push(fmtInvVal(chgUsdVal, 'USD'));
        if (chgSypVal > 0) chgParts.push(fmtInvVal(chgSypVal, 'SYP'));
        const changeSummary = chgParts.length ? chgParts.join(' + ') : fmtInvVal(overpayAmt, curr);

        const cfSypChk = invType === 'sale' ? Math.max(0, parseFormattedNum(document.getElementById('inv-cf-syp')?.value || '')) : 0;
        const cfUsdChk = invType === 'sale' ? Math.max(0, parseFormattedNum(document.getElementById('inv-cf-usd')?.value || '')) : 0;
        const hasCfChk = cfSypChk > 0 || cfUsdChk > 0;
        const cfChargedChk = hasCfChk
          ? (curr === 'USD' ? Number((cfUsdChk + (cfSypChk / effRate)).toFixed(3)) : Math.round(cfSypChk + (cfUsdChk * effRate)))
          : 0;

        if (hasCfChk && !hasParty) {
          toast('لا يمكن تقييد أجور شحن على فاتورة «نقدي مباشر» — افتح الترويسة واختر الزبون أولاً', 'error');
          toggleInvoiceHeaderCollapse(false);
          return;
        }
        if (hasCfChk && hasParty) {
          const cfPartyObj = (state.parties || []).find(x => Number(x.id) === Number(partyIdVal));
          if (cfPartyObj && cfPartyObj.currency && cfPartyObj.currency !== curr) {
            toast(`عملة الفاتورة (${curr}) لا تطابق عملة حساب الزبون «${cfPartyObj.name}» (${cfPartyObj.currency}) — وحّد العملة أولاً`, 'error');
            return;
          }
        }

        if (remCredit > 0 && !hasParty) {
          toast(`لا يمكن ترحيل فاتورة «نقدي مباشر» مع وجود متبقي (${fmtInvVal(remCredit, curr)}) — أدخل كامل المبلغ المدفوع أو اختر ${partyLabel} أولاً`, 'error');
          const targetInp = document.getElementById(curr === 'USD' ? 'inv-paid-usd' : 'inv-paid-syp');
          if (targetInp && !targetInp.disabled) { try { targetInp.focus(); } catch (_) {} }
          return;
        }

        const cfExtraTxt = hasCfChk ? ` + أجور شحن (${fmtInvVal(cfChargedChk, curr)})` : '';
        if (remCredit > 0 && isUnpaid) {
          const dlgTitle = isReturn ? 'تأكيد قيد المرتجع' : 'تأكيد الترحيل على الحساب';
          const dlgMsg = isReturn
            ? `هل أنت متأكد من قيد المبلغ (${fmtInvVal(net, curr)}) في حساب ${partyLabel} «${partyName}»؟`
            : `هل أنت متأكد من إضافة المبلغ (${fmtInvVal(net, curr)})${cfExtraTxt} على حساب ${partyLabel} «${partyName}»؟`;
          const ok = await openAppDialog({
            title: dlgTitle,
            message: dlgMsg,
            okText: 'نعم، تأكيد',
            okClass: 'btn-primary'
          });
          if (!ok) return;
        } else if (remCredit > 0) {
          const dlgMsg = `هل أنت متأكد من إضافة المبلغ المتبقي (${fmtInvVal(remCredit, curr)})${cfExtraTxt} على حساب ${partyLabel} «${partyName}»؟`;
          const ok = await openAppDialog({
            title: 'تأكيد إضافة المتبقي',
            message: dlgMsg,
            okText: 'نعم، تأكيد',
            okClass: 'btn-primary'
          });
          if (!ok) return;
        } else if (hasCfChk) {
          const dlgMsg = `هل أنت متأكد من ترحيل الفاتورة وتقييد أجور الشحن (${fmtInvVal(cfChargedChk, curr)}) على حساب الزبون «${partyName}» وخصمها من الصندوق؟`;
          const ok = await openAppDialog({
            title: 'تأكيد تقييد أجور الشحن',
            message: dlgMsg,
            okText: 'نعم، تأكيد',
            okClass: 'btn-primary'
          });
          if (!ok) return;
        } else if (isSaleChange || isPurchUsdChange) {
          const dlgMsg = isPurchUsdChange
            ? `هل أنت متأكد من الترحيل واسترداد الباقي (${changeSummary}) من المورد؟`
            : `هل أنت متأكد من الترحيل وإرجاع الباقي (${changeSummary}) للزبون؟`;
          const ok = await openAppDialog({
            title: 'تأكيد الباقي المرجع',
            message: dlgMsg,
            okText: 'نعم، تأكيد',
            okClass: 'btn-primary'
          });
          if (!ok) return;
        }
      }

      const cashBrVal = document.getElementById('inv-cash-branch')?.value || '';
      const expSyp = invType === 'purchase' ? Math.max(0, parseFormattedNum(document.getElementById('inv-exp-syp')?.value || '')) : 0;
      const expUsd = invType === 'purchase' ? Math.max(0, parseFormattedNum(document.getElementById('inv-exp-usd')?.value || '')) : 0;
      const expAlloc = invType === 'purchase' ? (document.getElementById('inv-exp-alloc')?.value || 'value') : 'value';
      const cfSypPost = invType === 'sale' ? Math.max(0, parseFormattedNum(document.getElementById('inv-cf-syp')?.value || '')) : 0;
      const cfUsdPost = invType === 'sale' ? Math.max(0, parseFormattedNum(document.getElementById('inv-cf-usd')?.value || '')) : 0;
      const cfNotePost = invType === 'sale' ? (document.getElementById('inv-cf-note')?.value?.trim() || null) : null;

      // v90: دمج البنود المتشابهة (نفس المادة ونفس السعر) تلقائياً لحظة الترحيل لإبقاء المخزون وكشف المادة نظيفين
      const linesToPost = mergeInvoiceLinesForPost(invLines, curr);
      const mergedFromCount = invLines.length;
      const mergedToCount = linesToPost.length;

      if (!pendingInvReqId) pendingInvReqId = genClientReqId();
      const payload = {
        p_branch_id: branchId,
        p_invoice_type: invType,
        p_party_id: document.getElementById('inv-party').value ? Number(document.getElementById('inv-party').value) : null,
        p_currency: curr,
        p_discount_amount: discAmt,
        p_paid_syp: parseFormattedNum(document.getElementById('inv-paid-syp').value),
        p_paid_usd: parseFormattedNum(document.getElementById('inv-paid-usd').value),
        p_paid_usd_rate: Number(document.getElementById('inv-paid-usd-rate').value || state.settings.exchange_rate),
        p_change_syp: Number(document.getElementById('inv-change-syp').value || 0),
        p_return_reason: returnReason,
        p_notes: document.getElementById('inv-notes').value.trim() || null,
        p_items: linesToPost.map(l => {
          const obj = { item_id: l.item_id, qty: l.qty, unit_price: l.unit_price };
          if (invType.startsWith('sale')) {
            obj.price_tier = (l.price_tier === 'wholesale' || l.price_tier === 'retail')
              ? l.price_tier
              : (document.getElementById('inv-price-tier')?.value === 'wholesale' ? 'wholesale' : 'retail');
          }
          if (l.sale_unit === 'piece') {
            obj.sale_unit = 'piece';
            obj.sale_qty = Number(l.sale_qty || 0);
            obj.sale_unit_price = Number(l.sale_unit_price || 0);
          }
          if (l.fixed_line_total !== undefined && l.fixed_line_total !== null && Number(l.fixed_line_total) > 0) {
            obj.line_total = Number(l.fixed_line_total);
          }
          return obj;
        }),
        p_invoice_date: getLocalIsoDate(new Date().toISOString()),
        p_cash_branch_id: (userProfile.role === 'admin' && cashBrVal) ? Number(cashBrVal) : null,
        p_price_tier: invType.startsWith('sale') ? (document.getElementById('inv-price-tier')?.value || 'retail') : 'retail',
        p_client_request_id: pendingInvReqId,
        p_change_usd: Number(document.getElementById('inv-change-usd').value || 0),
        p_discount_pct: discCalc.pct,
        p_purchase_expense_syp: expSyp,
        p_purchase_expense_usd: expUsd,
        p_expense_alloc_method: expAlloc,
        p_customer_freight_syp: cfSypPost,
        p_customer_freight_usd: cfUsdPost,
        p_customer_freight_note: cfNotePost
      };

      // Snapshot purchase invoice lines & previous costs before clearing draft (for smart post-purchase pricing check — v45)
      const isPurchasePost = invType === 'purchase' && (userProfile.role === 'admin' || userProfile.role === 'purchasing');
      const postedPurchLines = isPurchasePost ? linesToPost.map(l => ({ item_id: Number(l.item_id), qty: Number(l.qty || 0), unit_price: Number(l.unit_price || 0) })) : [];
      const prevAvgByItem = new Map();
      if (isPurchasePost) {
        postedPurchLines.forEach(l => {
          const it = state.items.find(x => Number(x.id) === l.item_id);
          prevAvgByItem.set(l.item_id, Number(it?.avg_cost_usd || 0));
        });
      }
      const postedCurr = curr;
      const postedSubtotal = subtotal;
      const postedDiscAmt = discAmt;
      const postedRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const postedExpUsdTotal = Number(expUsd || 0) + (Number(expSyp || 0) / postedRate);
      const postedExpAlloc = expAlloc;
      const postedDateStr = payload.p_invoice_date;

      const btn = document.getElementById('btn-post-invoice');
      submitLocks.inv = true;
      btn.disabled = true; btn.textContent = 'جاري الترحيل وتوليد القيد المزدوج...';
      try {
        const { data, error } = await sb.rpc('rpc_post_invoice', payload);
        if (error) { toast('خطأ في الترحيل: ' + error.message, 'error'); return; }
        pendingInvReqId = null;
        const postedDocNo = data?.doc_no || '';
        const mergeNote = (mergedFromCount > mergedToCount) ? ` (دُمج ${mergedFromCount} سطر إلى ${mergedToCount} بند)` : '';
        toast(isNonAdminFriendlyUI() ? `تم حفظ الفاتورة (${formatFriendlyDocNo(postedDocNo, 'invoice', '', { invoiceType: invType })}) بنجاح!${mergeNote}` : `تم ترحيل الفاتورة ${postedDocNo} وتوليد القيد ${data?.journal_doc_no || ''} بنجاح!${mergeNote}`, 'success');
        resetInvoiceFormToDefaults(invType);
        await refreshPartialData({ cash: true, stock: true, items: isPurchasePost });
        if (payload.p_party_id) ensurePartyBalancesFresh(true);

        if (isPurchasePost && postedPurchLines.length) {
          await checkPostPurchasePricingImpact({
            lines: postedPurchLines,
            prevAvgByItem,
            currency: postedCurr,
            subtotal: postedSubtotal,
            discountAmt: postedDiscAmt,
            rate: postedRate,
            expUsdTotal: postedExpUsdTotal,
            expAlloc: postedExpAlloc,
            invoiceDate: postedDateStr,
            docNo: postedDocNo
          });
        }
      } catch (err) {
        toast('حدث خطأ في الاتصال أثناء الترحيل: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.inv = false;
        btn.disabled = false;
        recalcInvoiceTotals();
      }
    }

    // Invoice History & Detail Modal + Reverse Invoice
    function setInvoiceHistoryRange(mode) {
      const fromEl = document.getElementById('inv-hist-date-from');
      const toEl = document.getElementById('inv-hist-date-to');
      const now = new Date(); const today = getLocalIsoDate(now.toISOString());
      if (mode === 'today') { fromEl.value = today; toEl.value = today; }
      else if (mode === 'week') { const s = new Date(now); s.setDate(now.getDate() - 6); fromEl.value = getLocalIsoDate(s.toISOString()); toEl.value = today; }
      else { fromEl.value = today.slice(0, 8) + '01'; toEl.value = today; }
      fetchInvoicesHistory();
    }

    async function fetchInvoicesHistory(force = false) {
      const tbody = document.getElementById('invoices-list-body');
      const today = getLocalIsoDate(new Date().toISOString());
      const dateFrom = document.getElementById('inv-hist-date-from')?.value || today;
      const dateTo = document.getElementById('inv-hist-date-to')?.value || today;
      const typeFilter = document.getElementById('inv-hist-type')?.value || 'all';
      const brFilter = userProfile.role === 'branch' ? String(userProfile.branch_id) : (document.getElementById('inv-hist-branch')?.value || 'all');

      const cacheKey = `${dateFrom}|${dateTo}|${typeFilter}|${brFilter}`;
      const cached = screenCache.invoices.get(cacheKey);
      const hasFreshCache = cached && ((Date.now() - cached.ts) < SCREEN_CACHE_TTL_MS);

      if (cached && !force) {
        invoiceHistoryRows = cached.rows;
        renderInvoicesHistoryTable();
        if (hasFreshCache) return;
      } else {
        tbody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">جاري التحميل...</td></tr>`;
      }

      let q = sb.from('invoices').select(INVOICES_LIST_COLS).order('created_at', { ascending: false }).order('id', { ascending: false }).limit(TABLE_RENDER_CAP);
      if (dateFrom) q = q.gte('invoice_date', dateFrom);
      if (dateTo) q = q.lte('invoice_date', dateTo);
      if (brFilter !== 'all') q = q.eq('branch_id', Number(brFilter));
      if (typeFilter !== 'all') q = q.eq('invoice_type', typeFilter);

      const { data, error } = await q;
      if (error) {
        if (!cached) { toast('خطأ: ' + error.message, 'error'); invoiceHistoryRows = []; renderInvoicesHistoryTable(); }
        return;
      }
      invoiceHistoryRows = data || [];
      screenCache.invoices.set(cacheKey, { rows: invoiceHistoryRows, ts: Date.now() });
      if (invoiceHistoryRows.length >= TABLE_RENDER_CAP && !cached) {
        toast(`تم عرض أحدث ${TABLE_RENDER_CAP} فاتورة لتسريع التصفح — ضيّق نطاق التاريخ لعرض فواتير أقدم`, 'info');
      }
      renderInvoicesHistoryTable();
    }

    function renderInvoicesHistoryTable() {
      const tbody = document.getElementById('invoices-list-body');
      const q = (document.getElementById('inv-hist-search')?.value || '').trim().toLowerCase();
      const labels = {
        sale: '<span class="badge badge-success">مبيع</span>',
        sale_return: '<span class="badge badge-warning">مرتجع بيع</span>',
        purchase: '<span class="badge badge-info">شراء</span>',
        purchase_return: '<span class="badge badge-danger">مرتجع شراء</span>'
      };
      syncStmtSortButton('invoices');
      const matched = invoiceHistoryRows.filter(inv => {
        if (!q) return true;
        const party = inv.party_id ? getPartyName(inv.party_id) : 'نقدي';
        return String(inv.doc_no || inv.id).toLowerCase().includes(q) || party.toLowerCase().includes(q) || (inv.notes || '').toLowerCase().includes(q);
      });
      const filtered = stmtSortOrder.invoices === 'asc' ? [...matched].reverse() : matched;
      lastFilteredInvoiceHistoryRows = filtered;

      const posted = filtered.filter(i => i.status === 'posted');
      document.getElementById('inv-hist-count').textContent = fmt(posted.length, 0);
      document.getElementById('inv-hist-total-syp').innerHTML = fmtSypHtml(posted.filter(i => i.currency === 'SYP').reduce((s, i) => s + Number(i.net_total || 0), 0), 0);
      document.getElementById('inv-hist-total-usd').textContent = `$${fmt(posted.filter(i => i.currency === 'USD').reduce((s, i) => s + Number(i.net_total || 0), 0), 3)}`;

      const friendly = isNonAdminFriendlyUI();
      const brVal = userProfile.role === 'branch' ? String(userProfile.branch_id) : (document.getElementById('inv-hist-branch')?.value || 'all');
      const showBranchCol = brVal === 'all';
      document.getElementById('inv-hist-th-br')?.classList.toggle('hidden', !showBranchCol);

      tbody.innerHTML = filtered.map(inv => {
        const party = inv.party_id ? getPartyName(inv.party_id) : 'نقدي';
        const stBadge = inv.status === 'posted'
          ? '<span class="badge badge-success">مرحّلة</span>'
          : `<span class="badge badge-danger">${friendly ? 'ملغاة' : 'ملغاة عكسياً'}</span>`;
        const docDisp = formatFriendlyDocNo(inv.doc_no || inv.id, 'invoice', '', { invoiceType: inv.invoice_type });
        const brCls = showBranchCol ? `tr-br-accent ${getBranchColorClass(inv.branch_id)}` : '';
        return `
          <tr class="${brCls}" style="cursor:pointer;${inv.status !== 'posted' ? 'opacity:0.6;' : ''}" onclick="openInvoiceDetailModal(${inv.id})">
            <td class="${friendly ? 'font-bold text-xs' : 'num font-bold'}">${escapeHtmlText(docDisp)}</td>
            <td>${labels[inv.invoice_type] || inv.invoice_type}${inv.invoice_type && inv.invoice_type.startsWith('sale') ? (inv.price_tier === 'wholesale' ? ' <span class="badge badge-warning">جملة</span>' : ' <span class="badge badge-gray">مفرق</span>') : ''}</td>
            <td class="${showBranchCol ? '' : 'hidden'}">${renderBranchBadge(inv.branch_id)}</td>
            <td>${escapeHtmlText(party)}</td>
            <td class="num font-bold">${fmt(inv.net_total, inv.currency === 'SYP' ? 0 : 3)}</td>
            <td>${fmtFriendlyCurr(inv.currency)}</td>
            <td>${stBadge}</td>
            <td class="text-xs num">${formatDocDateTime(inv.invoice_date, inv.created_at)}</td>
            <td><button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openInvoiceDetailModal(${inv.id})">${uiIcon('pdf')} معاينة</button></td>
          </tr>`;
      }).join('') || `<tr><td colspan="9" class="text-muted" style="text-align:center;">لا توجد فواتير</td></tr>`;
    }

    let activeDetailInvoice = null;
    let activeDetailLines = [];
    async function openInvoiceDetailModal(invoiceId) {
      const inv = invoiceHistoryRows.find(x => x.id === invoiceId) || state.invoices.find(x => x.id === invoiceId);
      if (!inv) return;
      activeDetailInvoice = inv;
      activeDetailLines = [];
      exportActiveInvoicePdf({ loading: true });

      const { data, error } = await sb.from('invoice_items').select(INVOICE_ITEMS_SAFE_COLS).eq('invoice_id', invoiceId).order('id');
      if (activeDetailInvoice?.id !== invoiceId) return;
      if (error) {
        toast('خطأ في تحميل بنود الفاتورة: ' + error.message, 'error');
        return;
      }
      activeDetailLines = (data || []).map((li, i) => {
        const itObj = (state.items || []).find(x => Number(x.id) === Number(li.item_id));
        const isPiece = li.sale_unit === 'piece' && Number(li.sale_qty || 0) > 0;
        return {
          seq: i + 1,
          item_id: li.item_id,
          name: getItemName(li.item_id),
          unit: isPiece ? 'قطعة' : (itObj ? (getUnitName(itObj.unit_id) || '—') : '—'),
          qty: isPiece ? Number(li.sale_qty || 0) : Number(li.qty || 0),
          unit_price: isPiece ? Number(li.sale_unit_price || 0) : Number(li.unit_price || 0),
          line_total: Number(li.line_total || 0),
          raw_qty: Number(li.qty || 0),
          raw_unit_price: Number(li.unit_price || 0),
          sale_unit: isPiece ? 'piece' : 'base',
          sale_qty: isPiece ? Number(li.sale_qty || 0) : Number(li.qty || 0),
          sale_unit_price: isPiece ? Number(li.sale_unit_price || 0) : Number(li.unit_price || 0),
          price_tier: (li.price_tier === 'wholesale' || li.price_tier === 'retail') ? li.price_tier : (inv.price_tier || 'retail')
        };
      });
      exportActiveInvoicePdf({ loading: false, skipPush: true });
    }
    function filterInvoiceDetailLines() {
      const tbody = document.getElementById('invd-lines-body');
      if (!activeDetailInvoice) return;
      const q = (document.getElementById('invd-search').value || '').trim().toLowerCase();
      const dec = activeDetailInvoice.currency === 'SYP' ? 0 : 3;
      const rows = activeDetailLines.filter(r => !q || r.name.toLowerCase().includes(q));
      tbody.innerHTML = rows.map(r => `
        <tr>
          <td class="num font-bold" style="text-align:center;">${r.seq}</td>
          <td class="font-bold">${escapeHtmlText(r.name)}</td>
          <td class="num">${fmt(r.qty, 4)}</td>
          <td class="num">${fmt(r.unit_price, dec === 0 ? 0 : 4)}</td>
          <td class="num font-bold" style="color:#14532d;">${fmt(r.line_total, dec)}</td>
        </tr>`).join('') || `<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد بنود</td></tr>`;
    }
    function closeInvoiceDetailModal() { document.getElementById('inv-detail-modal').classList.add('hidden'); activeDetailInvoice = null; }
    function canReverseInvoice(inv) {
      if (!inv || !inv.id || inv.status !== 'posted' || !userProfile || !userProfile.role) return false;
      if (userProfile.role === 'admin') return true;
      const today = getLocalIsoDate(new Date().toISOString());
      if (String(inv.invoice_date || '') !== today) return false;
      if (userProfile.role === 'branch') {
        return (inv.invoice_type === 'sale' || inv.invoice_type === 'sale_return')
          && Number(inv.branch_id) === Number(userProfile.branch_id);
      }
      if (userProfile.role === 'purchasing') {
        return (inv.invoice_type === 'purchase' || inv.invoice_type === 'purchase_return');
      }
      return false;
    }

    async function loadReversedInvoiceToDraft(inv, rawItems) {
      if (!inv || !INV_TYPES.includes(inv.invoice_type)) return false;
      const invType = inv.invoice_type;
      const curr = inv.currency || 'SYP';
      const existingLines = invDraftsByType[invType]?.lines || [];
      if (existingLines.length > 0) {
        const typeNamesAr = { sale: 'فاتورة البيع', sale_return: 'مرتجع البيع', purchase: 'فاتورة الشراء', purchase_return: 'مرتجع الشراء' };
        const okReplace = await openAppDialog({
          title: 'مسودة موجودة حالياً',
          message: `توجد مسودة محفوظة لـ ${typeNamesAr[invType] || 'الفاتورة'} فيها (${existingLines.length}) مواد. هل تريد استبدالها ببيانات الفاتورة الملغاة للتعديل؟`,
          okText: 'نعم، استبدل وافتح للتعديل',
          okClass: 'btn-primary'
        });
        if (!okReplace) return false;
      }

      const restoredLines = (rawItems || []).map(li => {
        const itemId = Number(li.item_id);
        const name = li.name || getItemName(itemId);
        const isPiece = li.sale_unit === 'piece' && Number(li.sale_qty || 0) > 0;
        const baseQty = Number(li.raw_qty ?? li.qty ?? 0);
        const basePrice = Number(li.raw_unit_price ?? li.unit_price ?? 0);
        const lineTotal = Number(li.line_total || 0);
        if (isPiece) {
          const saleQty = Math.round(Number(li.sale_qty || 0));
          const salePrice = Number(li.sale_unit_price ?? li.unit_price ?? 0);
          return {
            item_id: itemId,
            name,
            qty: baseQty,
            unit_price: basePrice,
            fixed_line_total: lineTotal > 0 ? lineTotal : (curr === 'SYP' ? Math.round(saleQty * salePrice) : Number((saleQty * salePrice).toFixed(4))),
            sale_unit: 'piece',
            sale_qty: saleQty,
            sale_unit_price: salePrice,
            price_tier: (li.price_tier === 'wholesale' || li.price_tier === 'retail') ? li.price_tier : (inv.price_tier || 'retail')
          };
        }
        const row = {
          item_id: itemId,
          name,
          qty: baseQty,
          unit_price: basePrice,
          sale_unit: 'base',
          sale_qty: baseQty,
          sale_unit_price: basePrice,
          price_tier: (li.price_tier === 'wholesale' || li.price_tier === 'retail') ? li.price_tier : (inv.price_tier || 'retail')
        };
        if (lineTotal > 0 && Math.abs((baseQty * basePrice) - lineTotal) > 0.0005) {
          row.fixed_line_total = lineTotal;
        }
        return row;
      }).filter(r => r.item_id > 0 && r.qty > 0);

      if (!restoredLines.length) return false;

      const isPurchAny = invType === 'purchase' || invType === 'purchase_return';
      const hasPctDisc = isPurchAny && Number(inv.discount_pct || 0) > 0;
      const discVal = hasPctDisc
        ? String(Number(inv.discount_pct))
        : (Number(inv.discount_amount || 0) > 0 ? formatNumForInput(Number(inv.discount_amount), curr === 'SYP' ? 0 : 3) : '');

      const chgSypNum = Number(inv.change_syp || 0);
      const chgUsdNum = Number(inv.change_usd || 0);
      const hasSplitChg = invType === 'sale' && chgSypNum > 0 && chgUsdNum > 0;

      invDraftsByType[invType] = {
        currency: curr,
        priceTier: invType.startsWith('sale') ? (inv.price_tier === 'wholesale' ? 'wholesale' : 'retail') : 'retail',
        partyId: inv.party_id ? String(inv.party_id) : '',
        discountMode: hasPctDisc ? 'percent' : 'amount',
        discount: discVal,
        paidSyp: Number(inv.paid_syp || 0) > 0 ? formatNumForInput(Number(inv.paid_syp), 0) : '',
        paidUsd: Number(inv.paid_usd || 0) > 0 ? formatNumForInput(Number(inv.paid_usd), 3) : '',
        paidUsdRate: Number(inv.paid_usd_rate || 0) > 0 ? String(Number(inv.paid_usd_rate)) : String(state.settings?.exchange_rate || 15000),
        changeMode: hasSplitChg ? 'usd' : 'auto',
        changeSypInput: hasSplitChg ? formatNumForInput(chgSypNum, 0) : '',
        changeUsdInput: hasSplitChg ? formatNumForInput(chgUsdNum, 3) : '',
        expSyp: invType === 'purchase' && Number(inv.purchase_expense_syp || 0) > 0 ? formatNumForInput(Number(inv.purchase_expense_syp), 0) : '',
        expUsd: invType === 'purchase' && Number(inv.purchase_expense_usd || 0) > 0 ? formatNumForInput(Number(inv.purchase_expense_usd), 3) : '',
        expAlloc: inv.expense_alloc_method === 'qty' ? 'qty' : 'value',
        cfSyp: invType === 'sale' && Number(inv.customer_freight_syp || 0) > 0 ? formatNumForInput(Number(inv.customer_freight_syp), 0) : '',
        cfUsd: invType === 'sale' && Number(inv.customer_freight_usd || 0) > 0 ? formatNumForInput(Number(inv.customer_freight_usd), 3) : '',
        cfNote: invType === 'sale' ? (inv.customer_freight_note || '') : '',
        returnReason: inv.return_reason || '',
        notes: inv.notes || '',
        notebookMode: false,
        lines: restoredLines
      };
      localStorage.setItem(getDraftStorageKey(), JSON.stringify(invDraftsByType));
      pendingInvReqId = null;

      if (document.getElementById('sec-invoices')?.classList.contains('hidden')) {
        const secTitle = userProfile?.role === 'purchasing' ? 'فواتير الشراء والمرتجع' : 'الفواتير ونقطة البيع';
        openSection('sec-invoices', secTitle, true);
      }

      const brEl = document.getElementById('inv-branch');
      if (brEl && inv.branch_id && [...brEl.options].some(o => o.value === String(inv.branch_id))) {
        brEl.value = String(inv.branch_id);
      }
      const cashBrEl = document.getElementById('inv-cash-branch');
      if (cashBrEl && userProfile?.role === 'admin') {
        const cbVal = inv.cash_branch_id ? String(inv.cash_branch_id) : '';
        if (!cbVal || [...cashBrEl.options].some(o => o.value === cbVal)) {
          cashBrEl.value = cbVal;
        }
      }

      currentInvTypeKey = invType;
      openInvoiceTypeForm(invType);
      return true;
    }

    async function reverseActiveInvoice() {
      const inv = activeDetailInvoice ? { ...activeDetailInvoice } : null;
      if (!inv) return;
      if (!canReverseInvoice(inv)) {
        toast('يُسمح بإلغاء فواتير اليوم التابعة لك فقط — للفواتير الأقدم راجع المحاسب الرئيسي', 'error');
        return;
      }
      const isAdmin = userProfile?.role === 'admin';
      const docDisp = !isAdmin
        ? formatFriendlyDocNo(inv.doc_no || inv.id, 'invoice', '', { invoiceType: inv.invoice_type })
        : (inv.doc_no || `#${inv.id}`);
      const promptMsg = isAdmin
        ? `إلغاء عكسي للفاتورة ${inv.doc_no} (سيُعكس القيد والمخزون ويُضبط المتوسط المرجّح):`
        : `هل تريد إلغاء فاتورة اليوم (${docDisp}) وإرجاعها كمسودة للتعديل؟ اكتب سبب الإلغاء:`;
      const promptTitle = isAdmin ? 'إلغاء فاتورة بالقيد العكسي' : 'إلغاء فاتورة اليوم';

      const res = await uiPromptReversal(promptMsg, promptTitle, isAdmin ? (inv.invoice_date || '') : '');
      if (!res) return;
      const reason = (typeof res === 'string' ? res : res.reason || '').trim();
      if (!isAdmin && !reason) {
        toast('يرجى كتابة سبب إلغاء الفاتورة (إلزامي)', 'error');
        return;
      }

      let linesForDraft = Array.isArray(activeDetailLines) && activeDetailLines.length > 0
        ? activeDetailLines.map(x => ({ ...x }))
        : [];
      if (!linesForDraft.length) {
        const { data: liData } = await sb.from('invoice_items').select(INVOICE_ITEMS_SAFE_COLS).eq('invoice_id', inv.id).order('id');
        linesForDraft = (liData || []).map(li => {
          const isPiece = li.sale_unit === 'piece' && Number(li.sale_qty || 0) > 0;
          return {
            item_id: li.item_id,
            name: getItemName(li.item_id),
            raw_qty: Number(li.qty || 0),
            raw_unit_price: Number(li.unit_price || 0),
            line_total: Number(li.line_total || 0),
            sale_unit: isPiece ? 'piece' : 'base',
            sale_qty: isPiece ? Number(li.sale_qty || 0) : Number(li.qty || 0),
            sale_unit_price: isPiece ? Number(li.sale_unit_price || 0) : Number(li.unit_price || 0),
            price_tier: (li.price_tier === 'wholesale' || li.price_tier === 'retail') ? li.price_tier : (inv.price_tier || 'retail')
          };
        });
      }

      const { error } = await sb.rpc('rpc_reverse_invoice', {
        p_invoice_id: inv.id,
        p_reason: reason,
        p_reversal_date: isAdmin ? (typeof res === 'string' ? null : (res.date || null)) : null
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }

      closePdfPreview();
      closeInvoiceDetailModal();
      await refreshPartialData({ cash: true, stock: true });
      if (inv.party_id) ensurePartyBalancesFresh(true);

      let openedDraft = false;
      if (linesForDraft.length > 0) {
        if (!isAdmin) {
          openedDraft = await loadReversedInvoiceToDraft(inv, linesForDraft);
        } else {
          fetchInvoicesHistory(true);
          const wantDraft = await openAppDialog({
            title: 'فتح الفاتورة كمسودة',
            message: `تم إلغاء الفاتورة ${inv.doc_no} بنجاح. هل تريد فتحها كمسودة للتعديل وإعادة الترحيل؟`,
            okText: 'نعم، افتح كمسودة',
            okClass: 'btn-primary'
          });
          if (wantDraft) {
            openedDraft = await loadReversedInvoiceToDraft(inv, linesForDraft);
          }
        }
      }

      if (openedDraft) {
        toast('تم إلغاء الفاتورة وإرجاعها كمسودة جاهزة للتعديل!', 'success');
      } else {
        toast(isAdmin ? 'تم إلغاء الفاتورة بالقيد العكسي بنجاح!' : 'تم إلغاء فاتورة اليوم وإعادة المخزون والصندوق بنجاح!', 'success');
        if (!isAdmin) fetchInvoicesHistory(true);
      }
    }

    function exportInvoicesHistoryPdf() {
      const rows = lastFilteredInvoiceHistoryRows || [];
      if (!rows.length) { toast('لا توجد فواتير في القائمة الحالية للتصدير', 'info'); return; }
      const dateFrom = document.getElementById('inv-hist-date-from')?.value || '-';
      const dateTo = document.getElementById('inv-hist-date-to')?.value || '-';
      const typeVal = document.getElementById('inv-hist-type')?.value || 'all';
      const brVal = userProfile.role === 'branch' ? String(userProfile.branch_id) : (document.getElementById('inv-hist-branch')?.value || 'all');
      const scopeName = brVal === 'all' ? 'كافة الفروع / المستودعات' : getBranchName(Number(brVal));

      const typeNames = {
        all: userProfile.role === 'purchasing' ? 'فواتير الشراء ومرتجع الشراء' : (userProfile.role === 'branch' ? 'فواتير البيع ومرتجع البيع' : 'كافة أنواع الفواتير'),
        sale: 'فواتير البيع',
        sale_return: 'مرتجع البيع',
        purchase: 'فواتير الشراء',
        purchase_return: 'مرتجع الشراء'
      };
      const rowTypeNames = { sale: 'بيع', sale_return: 'مرتجع بيع', purchase: 'شراء', purchase_return: 'مرتجع شراء' };

      const posted = rows.filter(i => i.status === 'posted');
      const totSyp = posted.filter(i => i.currency === 'SYP').reduce((s, i) => s + Number(i.net_total || 0), 0);
      const totUsd = posted.filter(i => i.currency === 'USD').reduce((s, i) => s + Number(i.net_total || 0), 0);

      const friendly = isNonAdminFriendlyUI();
      const showBranchCol = brVal === 'all';
      const rowsHtml = rows.map((inv, idx) => {
        const party = inv.party_id ? getPartyName(inv.party_id) : 'نقدي';
        const dec = inv.currency === 'SYP' ? 0 : 3;
        const tierTxt = inv.invoice_type?.startsWith('sale') ? (inv.price_tier === 'wholesale' ? ' (جملة)' : ' (مفرق)') : '';
        const stTxt = inv.status === 'posted' ? 'مرحّلة' : (friendly ? 'ملغاة' : 'ملغاة عكسياً');
        const docDisp = formatFriendlyDocNo(inv.doc_no || inv.id, 'invoice', '', { invoiceType: inv.invoice_type });
        const isRetOrVoid = inv.status !== 'posted' || String(inv.invoice_type || '').endsWith('return');
        return `<tr ${isRetOrVoid ? 'class="row-return"' : ''}>
          <td class="center num">${idx + 1}</td>
          <td class="bold">${escapeHtmlText(docDisp)}</td>
          <td class="num">${escapeHtmlText(formatDocDateTime(inv.invoice_date, inv.created_at, { html: false }))}</td>
          <td>${escapeHtmlText((rowTypeNames[inv.invoice_type] || inv.invoice_type) + tierTxt)}</td>
          ${showBranchCol ? `<td>${escapeHtmlText(getBranchName(inv.branch_id))}</td>` : ''}
          <td>${escapeHtmlText(party)}</td>
          <td class="num">${fmt(inv.discount_amount || 0, dec)}</td>
          <td class="num bold">${fmt(inv.net_total || 0, dec)}</td>
          <td>${escapeHtmlText(fmtFriendlyCurr(inv.currency || ''))}</td>
          <td>${stTxt}</td>
        </tr>`;
      }).join('');

      const pdfHeaders = showBranchCol
        ? ['#', 'الرقم', 'التاريخ والوقت', 'النوع', 'الفرع / المستودع', 'الطرف', 'الحسم', 'الصافي', 'العملة', 'الحالة']
        : ['#', 'الرقم', 'التاريخ والوقت', 'النوع', 'الطرف', 'الحسم', 'الصافي', 'العملة', 'الحالة'];

      openStyledPrintPdf({
        reportTitle: `سجل ${typeNames[typeVal] || 'الفواتير'}`,
        branchId: brVal === 'all' ? null : Number(brVal),
        metaItems: [
          { label: 'الفترة', value: `${dateFrom} ← ${dateTo}` },
          { label: 'النطاق', value: scopeName },
          { label: 'النوع', value: typeNames[typeVal] || typeVal },
          { label: 'الترتيب', value: getStmtSortLabel('invoices') }
        ],
        summaryBoxes: [
          { label: 'عدد الفواتير المرحّلة', value: fmt(posted.length, 0), num: true },
          { label: 'إجمالي الفواتير (ل.س)', value: `${fmt(totSyp, 0)} ل.س`, num: true },
          { label: 'إجمالي الفواتير ($ USD)', value: `$${fmt(totUsd, 3)}`, num: true, accent: true }
        ],
        headers: pdfHeaders,
        rowsHtml,
        footerNote: 'سجل فواتير صادر عن ' + getCompanyName()
      });
    }

    function exportActiveInvoicePdf(opts = {}) {
      if (!activeDetailInvoice) { toast('لا توجد فاتورة مفتوحة للطباعة', 'error'); return; }
      const inv = activeDetailInvoice;
      const isLoading = opts.loading === true;
      const friendly = isNonAdminFriendlyUI();
      const curr = inv.currency || 'SYP';
      const dec = curr === 'SYP' ? 0 : 3;
      const priceDec = curr === 'SYP' ? 2 : 4;
      const currUnit = curr === 'SYP' ? 'ل.س' : '$';
      const fmtValText = (v, d = dec) => curr === 'SYP' ? fmtSypText(v, d) : `$${fmt(v, d)}`;
      const fmtValHtml = (v, d = dec) => fmtAmtHtml(v, curr, d);

      const typeLabels = { sale: 'فاتورة بيع', sale_return: 'مرتجع بيع', purchase: 'فاتورة شراء', purchase_return: 'مرتجع شراء' };
      const party = inv.party_id ? (state.parties.find(p => p.id === inv.party_id)?.name || `#${inv.party_id}`) : 'نقدي مباشر';
      const partyLbl = inv.invoice_type?.startsWith('sale') ? 'الزبون' : 'المورد';
      const invHdrTier = inv.price_tier === 'wholesale' ? 'wholesale' : 'retail';
      const isSaleInvPdf = Boolean(inv.invoice_type?.startsWith('sale'));
      const hasMixedPdfTier = isSaleInvPdf && !isLoading && (activeDetailLines || []).some(r => r.price_tier && r.price_tier !== invHdrTier);
      const tierTxt = isSaleInvPdf
        ? (invHdrTier === 'wholesale'
            ? (hasMixedPdfTier ? 'جملة (مع بنود مفرق)' : 'جملة')
            : (hasMixedPdfTier ? 'مفرق (مع بنود جملة)' : 'مفرق'))
        : null;
      const isDraftInv = inv.status === 'draft' || Number(inv.id || 0) === 0;
      const showStatusMeta = isDraftInv || inv.status !== 'posted';
      const stTxt = isDraftInv ? 'مسودة (قبل الترحيل)' : (friendly ? 'ملغاة' : 'ملغاة عكسياً');
      const docDisp = formatFriendlyDocNo(inv.doc_no || inv.id, 'invoice', '', { invoiceType: inv.invoice_type });

      const rowsHtml = isLoading
        ? `<tr><td colspan="6" class="center" style="padding:18px;color:#4b6b66;font-weight:700;">جاري تحميل بنود الفاتورة...</td></tr>`
        : ((activeDetailLines || []).map(r => {
            const uTxt = r.unit || ((r.item_id ? getUnitName((state.items || []).find(x => Number(x.id) === Number(r.item_id))?.unit_id) : '') || '—');
            const lineTierNote = (isSaleInvPdf && r.price_tier && r.price_tier !== invHdrTier)
              ? (r.price_tier === 'wholesale' ? ' (جملة)' : ' (مفرق)')
              : '';
            return `
        <tr>
          <td class="center num">${r.seq}</td>
          <td class="bold" style="text-align:right;">${escapeHtmlText(r.name)}${lineTierNote ? `<span style="font-size:10px;color:#92400e;font-weight:800;">${lineTierNote}</span>` : ''}</td>
          <td>${escapeHtmlText(uTxt)}</td>
          <td class="num">${fmt(r.qty, 4)}</td>
          <td>${fmtValHtml(r.unit_price, priceDec)}</td>
          <td class="bold">${fmtValHtml(r.line_total, dec)}</td>
        </tr>`;
          }).join('') || `<tr><td colspan="6" class="center">لا توجد بنود</td></tr>`);

      const rawPaidSyp = Number(inv.paid_syp || 0);
      const rawPaidUsd = Number(inv.paid_usd || 0);
      const chgSypVal = Number(inv.change_syp || 0);
      const chgUsdVal = Number(inv.change_usd || 0);
      const hasChange = chgSypVal > 0 || chgUsdVal > 0;

      const paidParts = [];
      if (rawPaidSyp > 0) paidParts.push(fmtSypText(rawPaidSyp, 0));
      if (rawPaidUsd > 0) paidParts.push(`$${fmt(rawPaidUsd, 3)}`);
      const paidSummary = paidParts.length ? paidParts.join(' + ') : '—';

      const changeParts = [];
      if (chgUsdVal > 0) changeParts.push(`$${fmt(chgUsdVal, 3)}`);
      if (chgSypVal > 0) changeParts.push(fmtSypText(chgSypVal, 0));
      const changeSummary = changeParts.join(' + ');

      const payRate = Math.max(1, Number(inv.paid_usd_rate || inv.exchange_rate || state.settings?.exchange_rate || 15000));
      const netTotal = Number(inv.net_total || 0);
      const netSypCash = rawPaidSyp - chgSypVal;
      const netUsdCash = rawPaidUsd - chgUsdVal;
      const paidEq = curr === 'SYP' ? (netSypCash + netUsdCash * payRate) : (netUsdCash + netSypCash / payRate);
      let remCredit = (inv.credit_amount !== undefined && inv.credit_amount !== null)
        ? Math.max(0, Number(inv.credit_amount))
        : Math.max(0, netTotal - paidEq);
      if (remCredit < (curr === 'SYP' ? 1 : 0.005)) remCredit = 0;

      const expSypVal = Number(inv.purchase_expense_syp || 0);
      const expUsdVal = Number(inv.purchase_expense_usd || 0);
      const expTotUsd = Number(inv.purchase_expense_usd_total || 0);
      const expParts = [];
      if (expUsdVal > 0) expParts.push(`$${fmt(expUsdVal, 3)}`);
      if (expSypVal > 0) expParts.push(fmtSypText(expSypVal, 0));
      const expSummary = expParts.length ? expParts.join(' + ') : (expTotUsd > 0 ? `$${fmt(expTotUsd, 3)}` : '');

      const cfSypVal = Number(inv.customer_freight_syp || 0);
      const cfUsdVal = Number(inv.customer_freight_usd || 0);
      const cfChargedVal = Number(inv.customer_freight_charged || 0) || (
        (cfSypVal > 0 || cfUsdVal > 0)
          ? (curr === 'USD' ? Number((cfUsdVal + (cfSypVal / payRate)).toFixed(4)) : Math.round(cfSypVal + (cfUsdVal * payRate)))
          : 0
      );
      const cfNoteVal = String(inv.customer_freight_note || '').trim();
      const totalWithFreightOnAcct = Number((remCredit + cfChargedVal).toFixed(dec));

      const isUsdSaleBlank = String(inv.invoice_type || '').startsWith('sale') && curr === 'USD' && isHideUsdStmtBrandingEnabled();

      const metaItems = [
        { label: 'رقم الفاتورة', value: docDisp },
        { label: 'التاريخ والوقت', value: formatDocDateTime(inv.invoice_date, inv.created_at, { html: false }) },
        ...(!isUsdSaleBlank ? [{ label: 'الفرع / المستودع', value: getBranchName(inv.branch_id) }] : []),
        { label: partyLbl, value: party },
        { label: 'العملة', value: fmtFriendlyCurr(curr) },
        ...(curr === 'USD' ? [{ label: 'سعر الصرف', value: fmtSypText(payRate, 0) }] : []),
        ...(tierTxt ? [{ label: 'التسعير', value: tierTxt }] : []),
        ...(showStatusMeta ? [{ label: 'الحالة', value: stTxt }] : [])
      ];

      const discountVal = Number(inv.discount_amount || 0);
      const discountPct = Number(inv.discount_pct || 0);
      const discLabel = discountPct > 0 ? `الحسم (${fmt(discountPct, 2)}%)` : 'قيمة الحسم';
      const netSypEquivPdf = curr === 'USD' ? Math.round(netTotal * payRate) : 0;
      const remSypEquivPdf = curr === 'USD' ? Math.round(remCredit * payRate) : 0;
      const summaryBoxes = [
        { label: 'المجموع الفرعي', value: fmtValText(inv.subtotal || netTotal, dec), num: curr === 'USD' },
        ...(discountVal > 0 ? [{ label: discLabel, value: fmtValText(discountVal, dec), num: curr === 'USD' }] : []),
        { label: 'صافي الفاتورة', value: fmtValText(netTotal, dec), num: curr === 'USD', accent: true },
        ...(curr === 'USD' && netSypEquivPdf > 0 ? [{ label: `المعادل بالليرة (بسعر ${fmt(payRate, 0)})`, value: fmtSypText(netSypEquivPdf, 0) }] : []),
        { label: hasChange ? 'المقبوض نقداً' : 'المدفوع نقداً', value: paidSummary },
        ...(hasChange ? [{ label: inv.invoice_type === 'purchase' ? 'باقي مسترد من المورد' : 'الباقي المرجع للزبون', value: changeSummary }] : []),
        ...(remCredit > 0 ? [{
          label: 'المتبقي ذمة (آجل)',
          value: curr === 'USD' ? `${fmtValText(remCredit, dec)} (≈ ${fmtSypText(remSypEquivPdf, 0)})` : fmtValText(remCredit, dec),
          num: false
        }] : []),
        ...(cfChargedVal > 0 ? [{
          label: '🚚 أجور شحن مدفوعة عن الزبون',
          value: fmtValText(cfChargedVal, dec),
          num: curr === 'USD'
        }] : []),
        ...(cfChargedVal > 0 && remCredit > 0 ? [{
          label: 'إجمالي المُقيّد على الحساب',
          value: fmtValText(totalWithFreightOnAcct, dec),
          num: curr === 'USD',
          accent: true
        }] : []),
        ...(expSummary ? [{ label: 'مصاريف شراء (مرسملة للكلفة)', value: expSummary }] : [])
      ];

      const expAllocLbl = inv.expense_alloc_method === 'qty' ? 'حسب الكمية' : 'حسب القيمة';
      const footerNotes = [
        inv.return_reason ? `سبب المرتجع: ${inv.return_reason}` : '',
        cfChargedVal > 0 ? `أجور الشحن (${fmtValText(cfChargedVal, dec)})${cfNoteVal ? ' — ' + cfNoteVal : ''} مدفوعة نقداً عن الزبون ومُقيّدة على حسابه` : '',
        expSummary ? `مصاريف الشراء (${expSummary} — توزيع ${expAllocLbl}) مدفوعة من صندوق المشتريات ولا تدخل برصيد المورد` : '',
        inv.notes ? `ملاحظات: ${inv.notes}` : '',
        inv.void_reason ? `سبب الإلغاء: ${inv.void_reason}` : ''
      ].filter(Boolean).join(' | ');

      const canReverse = !isDraftInv && canReverseInvoice(inv);
      const titleSuffix = friendly ? docDisp : `${typeLabels[inv.invoice_type] || 'فاتورة'} — ${inv.doc_no || inv.id}`;

      const invPdfBranchId = (inv.invoice_type?.startsWith('purchase') && inv.cash_branch_id && (state.branches || []).some(b => Number(b.id) === Number(inv.cash_branch_id) && b.branch_type === 'purchasing'))
        ? Number(inv.cash_branch_id)
        : (inv.branch_id ? Number(inv.branch_id) : null);
      openStyledPrintPdf({
        reportTitle: titleSuffix,
        branchId: isUsdSaleBlank ? null : invPdfBranchId,
        hideBranding: isUsdSaleBlank,
        showSignatures: !isUsdSaleBlank,
        metaItems,
        summaryBoxes,
        headers: ['#', 'المادة', 'الوحدة', 'الكمية', `سعر الوحدة (${currUnit})`, `الإجمالي (${currUnit})`],
        rowsHtml,
        footerNote: isUsdSaleBlank ? '' : (footerNotes || ('فاتورة صادرة عن ' + getCompanyName())),
        showInvoiceReverse: canReverse,
        skipPush: opts.skipPush === true,
        skipWarmCapture: isLoading
      });
    }

    function escapeHtmlText(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    let pdfPreviewZoom100 = false;
    let pdfPreviewOrigTitle = 'POS SMART';

    function updatePdfPreviewScale() {
      const overlay = document.getElementById('pdf-preview-overlay');
      const stage = document.getElementById('pdf-preview-stage');
      const scaleBox = document.getElementById('pdf-scale-box');
      const sheet = document.getElementById('pdf-a4-sheet');
      const lbl = document.getElementById('pdf-preview-scale-lbl');
      const zoomLbl = document.getElementById('pdf-zoom-btn-lbl');
      if (!overlay || overlay.classList.contains('hidden') || !stage || !scaleBox || !sheet) return;

      const A4_W = 760;
      const availW = Math.max(260, stage.clientWidth - 20);
      if (pdfPreviewZoom100) {
        sheet.style.transform = 'none';
        scaleBox.style.width = A4_W + 'px';
        scaleBox.style.height = 'auto';
        if (lbl) lbl.textContent = 'A4 • 100%';
        if (zoomLbl) zoomLbl.textContent = 'عرض الصفحة كاملة';
      } else {
        const scale = Math.min(1, availW / A4_W);
        sheet.style.transform = scale < 0.999 ? `scale(${scale.toFixed(4)})` : 'none';
        scaleBox.style.width = Math.round(A4_W * scale) + 'px';
        scaleBox.style.height = Math.ceil(sheet.offsetHeight * scale) + 'px';
        if (lbl) lbl.textContent = `A4 • ${Math.round(scale * 100)}%`;
        if (zoomLbl) zoomLbl.textContent = 'تكبير 100%';
      }
    }

    function togglePdfPreviewZoom() {
      pdfPreviewZoom100 = !pdfPreviewZoom100;
      updatePdfPreviewScale();
      const stage = document.getElementById('pdf-preview-stage');
      if (stage) {
        if (pdfPreviewZoom100) {
          requestAnimationFrame(() => {
            stage.scrollLeft = 0;
            if (stage.scrollWidth > stage.clientWidth && getComputedStyle(stage).direction === 'rtl') {
              stage.scrollLeft = 0;
            }
          });
        } else {
          stage.scrollLeft = 0;
        }
      }
    }

    let activePdfShareMeta = { reportTitle: 'تقرير', printDate: '', branchName: '', hideBranding: false };

    function isHideUsdStmtBrandingEnabled() {
      return state.settings?.owner_permissions?.hide_usd_stmt_branding !== false;
    }
    let activePdfShareCache = { pdfFile: null, imgFile: null, warmImgPromise: null, token: 0 };
    let activePdfShareToken = 0;
    let pdfWarmTimer = null;
    let pdfShareBusy = false;
    let html2canvasLoadPromise = null;
    let jspdfLoadPromise = null;

    function resetPdfShareState() {
      activePdfShareToken += 1;
      if (pdfWarmTimer) { clearTimeout(pdfWarmTimer); pdfWarmTimer = null; }
      activePdfShareCache = { pdfFile: null, imgFile: null, warmImgPromise: null, token: activePdfShareToken };
      const pdfLbl = document.getElementById('pdf-wa-pdf-lbl');
      const imgLbl = document.getElementById('pdf-wa-img-lbl');
      if (pdfLbl) pdfLbl.textContent = 'واتساب PDF';
      if (imgLbl) imgLbl.textContent = 'واتساب صورة';
      const pdfBtn = document.getElementById('pdf-wa-pdf-btn');
      const imgBtn = document.getElementById('pdf-wa-img-btn');
      if (pdfBtn) pdfBtn.disabled = false;
      if (imgBtn) imgBtn.disabled = false;
    }

    function loadScriptWithFallback(urls, checkReady) {
      return new Promise((resolve) => {
        if (checkReady()) { resolve(true); return; }
        let idx = 0;
        const tryNext = () => {
          if (checkReady()) { resolve(true); return; }
          if (idx >= urls.length) { resolve(false); return; }
          const sc = document.createElement('script');
          sc.src = urls[idx++];
          sc.async = true;
          sc.crossOrigin = 'anonymous';
          sc.onload = () => {
            if (checkReady()) resolve(true);
            else tryNext();
          };
          sc.onerror = () => {
            try { sc.remove(); } catch {}
            tryNext();
          };
          document.head.appendChild(sc);
        };
        tryNext();
      });
    }

    function ensureHtml2CanvasLoaded() {
      if (typeof window.html2canvas === 'function') return Promise.resolve(true);
      if (!html2canvasLoadPromise) {
        html2canvasLoadPromise = loadScriptWithFallback([
          'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
          'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
          'https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js'
        ], () => typeof window.html2canvas === 'function').then(ok => {
          if (!ok) html2canvasLoadPromise = null;
          return ok;
        });
      }
      return html2canvasLoadPromise;
    }

    function ensureJsPdfLoaded() {
      const hasJsPdf = () => Boolean(window.jspdf?.jsPDF || window.jsPDF);
      if (hasJsPdf()) return Promise.resolve(true);
      if (!jspdfLoadPromise) {
        jspdfLoadPromise = loadScriptWithFallback([
          'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
          'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
          'https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js'
        ], hasJsPdf).then(ok => {
          if (!ok) jspdfLoadPromise = null;
          return ok;
        });
      }
      return jspdfLoadPromise;
    }

    function preloadPdfShareLibs() {
      if (!navigator.onLine) return;
      ensureHtml2CanvasLoaded();
      ensureJsPdfLoaded();
    }

    function buildPdfShareFilename(ext) {
      const rawTitle = String(activePdfShareMeta?.reportTitle || 'تقرير')
        .replace(/[\/:*?"<>|]+/g, ' ')
        .replace(/\s+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 56);
      const dt = activePdfShareMeta?.printDate || getLocalIsoDate(new Date().toISOString());
      return `${rawTitle || 'تقرير'}_${dt}.${ext}`;
    }

    function triggerDirectFileDownload(blob, fileName) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        try { a.remove(); } catch {}
        try { URL.revokeObjectURL(url); } catch {}
      }, 1500);
    }

    async function captureActivePdfCanvas(mode = 'pdf') {
      const sheet = document.getElementById('pdf-a4-sheet');
      if (!sheet) throw new Error('ورقة التقرير غير متوفرة');
      if (document.fonts && document.fonts.status !== 'loaded' && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]);
      }

      const cssW = Math.max(760, sheet.offsetWidth || 760);
      const cssH = Math.max(200, sheet.scrollHeight || sheet.offsetHeight || 1000);

      const blocks = [];
      if (mode === 'pdf') {
        const sheetRect = sheet.getBoundingClientRect();
        const liveScale = (sheet.offsetWidth > 0 && sheetRect.width > 0) ? (sheetRect.width / sheet.offsetWidth) : 1;
        sheet.querySelectorAll('tr, .sum-box, .signatures, .footer-note, .meta-bar, .pdf-header').forEach(el => {
          const r = el.getBoundingClientRect();
          if (!r || r.height <= 0) return;
          const top = (r.top - sheetRect.top) / liveScale;
          const bottom = (r.bottom - sheetRect.top) / liveScale;
          if (bottom > top && top >= 0 && bottom <= cssH + 4) {
            blocks.push({ top, bottom, height: bottom - top });
          }
        });
      }

      const isImg = mode === 'image';
      const baseScale = isImg ? 1.65 : 2;
      const maxCanvasH = isImg ? 8000 : 12000;
      const targetScale = cssH > 3200
        ? Math.max(1.15, Math.min(baseScale, Math.floor((maxCanvasH / cssH) * 100) / 100))
        : baseScale;

      const canvas = await window.html2canvas(sheet, {
        scale: targetScale,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: false,
        logging: false,
        width: cssW,
        height: cssH,
        windowWidth: 920,
        scrollX: 0,
        scrollY: 0,
        ignoreElements: (el) => {
          if (!el || el.nodeType !== 1) return false;
          if (el.id === 'pdf-preview-bar') return true;
          return el.parentElement === document.body && el.id !== 'pdf-preview-overlay';
        },
        onclone: (clonedDoc) => {
          clonedDoc.body.classList.remove('dark-mode');
          const cSheet = clonedDoc.getElementById('pdf-a4-sheet');
          const cBox = clonedDoc.getElementById('pdf-scale-box');
          const cStage = clonedDoc.getElementById('pdf-preview-stage');
          if (cStage) {
            cStage.style.overflow = 'visible';
            cStage.style.padding = '0';
          }
          if (cBox) {
            cBox.style.width = cssW + 'px';
            cBox.style.height = 'auto';
            cBox.style.margin = '0';
          }
          if (cSheet) {
            cSheet.style.transform = 'none';
            cSheet.style.width = cssW + 'px';
            cSheet.style.boxShadow = 'none';
            cSheet.style.border = 'none';
            cSheet.style.borderRadius = '0';
            cSheet.style.margin = '0';
          }
        }
      });
      return { canvas, cssW, cssH, blocks };
    }

    async function buildWhatsAppImageFile(tokenGuard = null) {
      const captured = await captureActivePdfCanvas('image');
      if (tokenGuard !== null && tokenGuard !== activePdfShareToken) return null;
      const blob = await new Promise((resolve) => captured.canvas.toBlob(resolve, 'image/jpeg', 0.90));
      if (!blob) throw new Error('تعذّر إنشاء الصورة');
      if (tokenGuard !== null && tokenGuard !== activePdfShareToken) return null;
      return {
        file: new File([blob], buildPdfShareFilename('jpg'), { type: 'image/jpeg' }),
        cssH: captured.cssH
      };
    }

    function scheduleWarmPdfImageCapture() {
      if (pdfWarmTimer) { clearTimeout(pdfWarmTimer); pdfWarmTimer = null; }
      const myToken = activePdfShareToken;
      pdfWarmTimer = setTimeout(async () => {
        pdfWarmTimer = null;
        if (myToken !== activePdfShareToken || pdfShareBusy || activePdfShareCache.imgFile || activePdfShareCache.warmImgPromise) return;
        const overlay = document.getElementById('pdf-preview-overlay');
        const sheet = document.getElementById('pdf-a4-sheet');
        if (!overlay || overlay.classList.contains('hidden') || !sheet) return;
        const cssH = sheet.scrollHeight || sheet.offsetHeight || 0;
        if (cssH <= 0 || cssH > 3600) return;
        const okCanvas = await ensureHtml2CanvasLoaded();
        if (!okCanvas || myToken !== activePdfShareToken || pdfShareBusy || activePdfShareCache.imgFile) return;
        const warmP = buildWhatsAppImageFile(myToken)
          .then((res) => {
            if (res && myToken === activePdfShareToken) {
              activePdfShareCache.imgFile = res.file;
            }
            return res;
          })
          .catch(() => null)
          .finally(() => {
            if (activePdfShareCache.warmImgPromise === warmP) {
              activePdfShareCache.warmImgPromise = null;
            }
          });
        activePdfShareCache.warmImgPromise = warmP;
      }, 220);
    }

    function buildMultiPagePdfBlob({ canvas, cssW, cssH, blocks }) {
      const JsPDFCtor = window.jspdf?.jsPDF || window.jsPDF;
      const doc = new JsPDFCtor({ orientation: 'p', unit: 'mm', format: 'a4', compress: true });
      const pageW = 210;
      const pageH = 297;
      const margin = 8;
      const contentW = pageW - margin * 2;
      const contentH = pageH - margin * 2;
      const cssPageH = cssW * (contentH / contentW);
      const pxPerCss = canvas.width / cssW;

      const slices = [];
      let yCss = 0;
      let guard = 0;
      while (yCss < cssH - 1 && guard++ < 60) {
        let cutCss = Math.min(cssH, yCss + cssPageH);
        if (cutCss < cssH - 2) {
          let bestCut = cutCss;
          for (const b of blocks) {
            if (b.top < bestCut && b.bottom > bestCut && b.height < cssPageH * 0.45 && b.top > yCss + cssPageH * 0.22) {
              bestCut = Math.min(bestCut, Math.floor(b.top) - 2);
            }
          }
          if (bestCut > yCss + 120) cutCss = bestCut;
        }
        slices.push({ yStart: yCss, yEnd: cutCss });
        yCss = cutCss;
      }

      const totalPages = slices.length;
      const sliceCanvas = document.createElement('canvas');
      const sliceCtx = sliceCanvas.getContext('2d');

      slices.forEach((sl, idx) => {
        if (idx > 0) doc.addPage();
        const sy = Math.max(0, Math.round(sl.yStart * pxPerCss));
        const sh = Math.max(1, Math.min(canvas.height - sy, Math.round((sl.yEnd - sl.yStart) * pxPerCss)));
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = sh;
        sliceCtx.fillStyle = '#ffffff';
        sliceCtx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        sliceCtx.drawImage(canvas, 0, sy, canvas.width, sh, 0, 0, canvas.width, sh);

        const imgData = sliceCanvas.toDataURL('image/jpeg', 0.92);
        const drawH = (sh / canvas.width) * contentW;
        doc.addImage(imgData, 'JPEG', margin, margin, contentW, Math.min(contentH, drawH), undefined, 'FAST');

        if (totalPages > 1) {
          doc.setFontSize(8.5);
          doc.setTextColor(115, 130, 128);
          doc.text(`${idx + 1} / ${totalPages}`, pageW / 2, pageH - 3.2, { align: 'center' });
        }
      });

      return doc.output('blob');
    }

    async function dispatchOrDownloadShareFile(file, mode) {
      const title = activePdfShareMeta?.hideBranding
        ? (activePdfShareMeta?.reportTitle || 'كشف حساب')
        : `${getCompanyName()} — ${activePdfShareMeta?.reportTitle || 'تقرير'}`;
      const canNativeFileShare = typeof navigator.share === 'function'
        && typeof navigator.canShare === 'function'
        && navigator.canShare({ files: [file] });

      if (canNativeFileShare) {
        try {
          await navigator.share({ files: [file], title, text: title });
          return 'shared';
        } catch (err) {
          if (err && err.name === 'AbortError') return 'aborted';
          if (err && err.name === 'NotAllowedError') {
            const lblEl = document.getElementById(mode === 'pdf' ? 'pdf-wa-pdf-lbl' : 'pdf-wa-img-lbl');
            if (lblEl) lblEl.textContent = mode === 'pdf' ? 'إرسال PDF الآن ✓' : 'إرسال الصورة الآن ✓';
            toast('✅ الملف جاهز! اضغط على الزر مرة ثانية لفتح واتساب فوراً', 'info');
            return 'retry_tap';
          }
          triggerDirectFileDownload(file, file.name);
          toast(`📥 تم تنزيل الملف (${file.name}) — يمكنك إرساله عبر واتساب الآن`, 'success');
          return 'downloaded';
        }
      }

      triggerDirectFileDownload(file, file.name);
      toast(`📥 تم تنزيل الملف (${file.name}) — اسحبه إلى محادثة واتساب`, 'success');
      return 'downloaded';
    }

    async function shareActivePdfViaWhatsApp(mode = 'pdf') {
      if (pdfShareBusy) return;
      const isPdf = mode === 'pdf';
      const cachedFile = isPdf ? activePdfShareCache.pdfFile : activePdfShareCache.imgFile;
      if (cachedFile) {
        await dispatchOrDownloadShareFile(cachedFile, mode);
        return;
      }

      const btn = document.getElementById(isPdf ? 'pdf-wa-pdf-btn' : 'pdf-wa-img-btn');
      const otherBtn = document.getElementById(isPdf ? 'pdf-wa-img-btn' : 'pdf-wa-pdf-btn');
      const lbl = document.getElementById(isPdf ? 'pdf-wa-pdf-lbl' : 'pdf-wa-img-lbl');
      const origLbl = isPdf ? 'واتساب PDF' : 'واتساب صورة';

      pdfShareBusy = true;
      if (btn) btn.disabled = true;
      if (otherBtn) otherBtn.disabled = true;
      if (lbl) lbl.textContent = 'جاري التجهيز...';

      try {
        const okCanvas = await ensureHtml2CanvasLoaded();
        const okPdf = isPdf ? await ensureJsPdfLoaded() : true;
        if (!okCanvas || !okPdf) {
          toast('تعذّر تحميل مكتبة التصدير؛ تأكد من اتصال الإنترنت أو استخدم زر «حفظ PDF»', 'error');
          return;
        }

        let file = null;
        if (isPdf) {
          const captured = await captureActivePdfCanvas('pdf');
          const blob = buildMultiPagePdfBlob(captured);
          file = new File([blob], buildPdfShareFilename('pdf'), { type: 'application/pdf' });
          activePdfShareCache.pdfFile = file;
        } else {
          let imgRes = null;
          if (activePdfShareCache.warmImgPromise) {
            imgRes = await activePdfShareCache.warmImgPromise;
          }
          if (!imgRes || !imgRes.file) {
            imgRes = await buildWhatsAppImageFile(null);
          }
          if (imgRes.cssH > 3200) {
            toast('التقرير طويل — يفضّل «واتساب PDF» لوضوح أفضل', 'info');
          }
          file = imgRes.file;
          activePdfShareCache.imgFile = file;
        }

        const outcome = await dispatchOrDownloadShareFile(file, mode);
        if (outcome !== 'retry_tap' && lbl) lbl.textContent = origLbl;
      } catch (err) {
        console.error('WhatsApp share error:', err);
        toast('حدث خطأ أثناء تجهيز الملف — يمكنك استخدام زر «حفظ PDF» كبديل', 'error');
        if (lbl) lbl.textContent = origLbl;
      } finally {
        pdfShareBusy = false;
        if (btn) btn.disabled = false;
        if (otherBtn) otherBtn.disabled = false;
        if (lbl && lbl.textContent === 'جاري التجهيز...') lbl.textContent = origLbl;
      }
    }

    function closePdfPreview() {
      const overlay = document.getElementById('pdf-preview-overlay');
      if (overlay) overlay.classList.add('hidden');
      document.getElementById('pdf-reverse-btn')?.classList.add('hidden');
      document.body.style.overflow = '';
      document.title = pdfPreviewOrigTitle || 'POS SMART';
      resetPdfShareState();
    }

    function printActivePdfPreview() {
      window.print();
    }

    window.addEventListener('resize', () => {
      const overlay = document.getElementById('pdf-preview-overlay');
      if (overlay && !overlay.classList.contains('hidden')) updatePdfPreviewScale();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const ips = document.getElementById('item-picker-sheet-backdrop');
        if (ips && !ips.classList.contains('hidden')) { closeItemPickerSheet(); return; }
        const ss = document.getElementById('select-sheet-backdrop');
        if (ss && !ss.classList.contains('hidden')) { closeSelectSheet(); return; }
        const plOrder = document.getElementById('pl-order-modal');
        if (plOrder && !plOrder.classList.contains('hidden')) { closePriceListOrderModal(); return; }
        const overlay = document.getElementById('pdf-preview-overlay');
        if (overlay && !overlay.classList.contains('hidden')) closePdfPreview();
      }
    });

    function resolvePdfBranchContext(explicitBranchId = null, metaItems = []) {
      const branches = state.branches || [];
      if (explicitBranchId) {
        const b = branches.find(x => Number(x.id) === Number(explicitBranchId));
        if (b && b.branch_type !== 'hq') return b;
      }
      if (userProfile?.role === 'branch' || userProfile?.role === 'purchasing') {
        const b = branches.find(x => Number(x.id) === Number(userProfile.branch_id));
        if (b) return b;
      }
      const scopeLabels = new Set(['الفرع', 'الصندوق', 'المستودع', 'النطاق', 'الفرع / المستودع']);
      for (const m of (metaItems || [])) {
        if (!scopeLabels.has(String(m?.label || '').trim())) continue;
        const val = String(m?.value || '').trim();
        if (!val || val.includes('كافة') || val.includes('الكل') || val.includes('الشركة')) continue;
        const b = branches.find(x => x.branch_type !== 'hq' && String(x.name || '').trim() === val);
        if (b) return b;
      }
      return null;
    }

    function openStyledPrintPdf({ reportTitle, metaItems = [], summaryBoxes = [], headers = [], rowsHtml = '', customBodyHtml = '', footerNote = '', preferFooterNote = false, showSignatures = true, signatureLabels = null, showInvoiceReverse = false, skipPush = false, branchId = null, hideBranding = false, skipWarmCapture = false }) {
      const overlay = document.getElementById('pdf-preview-overlay');
      const sheet = document.getElementById('pdf-a4-sheet');
      const barTitle = document.getElementById('pdf-preview-bar-title');
      if (!overlay || !sheet) return;

      const comp = getCompanyProfile();
      const pdfBranch = resolvePdfBranchContext(branchId, metaItems);
      const branchPhone = String(pdfBranch?.phone || '').trim();
      const adminPhone = String(comp.phone || '').trim();
      let pdfBranchTagHtml = '';
      if (pdfBranch && pdfBranch.branch_type !== 'hq' && String(pdfBranch.name || '').trim()) {
        const rawBrName = String(pdfBranch.name).trim();
        const dispBrName = pdfBranch.branch_type === 'purchasing'
          ? (rawBrName.includes('مشتريات') ? rawBrName : `المشتريات — ${rawBrName}`)
          : (rawBrName.startsWith('فرع') ? rawBrName : `فرع ${rawBrName}`);
        pdfBranchTagHtml = `<span class="pdf-branch-tag">${escapeHtmlText(dispBrName)}</span>`;
      }
      const now = new Date();
      const printDate = getLocalIsoDate(now.toISOString());
      const printTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      const contactParts = [];
      if (comp.address) contactParts.push(`العنوان: ${escapeHtmlText(comp.address)}`);
      if (branchPhone) {
        const brPhLbl = pdfBranch?.branch_type === 'purchasing' ? 'هاتف المشتريات' : 'هاتف الفرع';
        contactParts.push(`${brPhLbl}: <span class="num">${escapeHtmlText(branchPhone)}</span>`);
      }
      if (adminPhone) {
        const admPhLbl = branchPhone ? 'الإدارة' : 'هاتف الإدارة';
        contactParts.push(`${admPhLbl}: <span class="num">${escapeHtmlText(adminPhone)}</span>`);
      }
      const legalParts = [];
      if (comp.cr_no) {
        const cleanCr = String(comp.cr_no).replace(/^س\s*\.?\s*ت\s*[:：\-]?\s*/, '').trim() || String(comp.cr_no).trim();
        legalParts.push(`س.ت: <span class="num">${escapeHtmlText(cleanCr)}</span>`);
      }
      if (comp.tax_no) legalParts.push(`الرقم الضريبي: <span class="num">${escapeHtmlText(comp.tax_no)}</span>`);

      const companyDetailsHtml = [
        contactParts.length ? `<div class="company-sub">${contactParts.join(' &nbsp;|&nbsp; ')}</div>` : '',
        legalParts.length ? `<div class="company-sub">${legalParts.join(' &nbsp;|&nbsp; ')}</div>` : ''
      ].join('');

      const logoHtml = comp.logo
        ? `<img src="${comp.logo}" alt="شعار الشركة" class="company-logo" onload="updatePdfPreviewScale()" />`
        : '';

      const finalFooterText = hideBranding ? '' : (preferFooterNote ? (footerNote || comp.footer) : (comp.footer || footerNote));
      const effShowSignatures = hideBranding ? false : showSignatures;

      const metaHtml = metaItems.map(m =>
        `<div class="meta-item"><span class="meta-lbl">${escapeHtmlText(m.label)}:</span> <strong>${escapeHtmlText(m.value)}</strong></div>`
      ).join('');

      const summaryHtml = summaryBoxes.length ? `
        <div class="summary-grid">
          ${summaryBoxes.map(b => `
            <div class="sum-box ${b.accent ? 'sum-accent' : ''}">
              <div class="sum-lbl">${escapeHtmlText(b.label)}</div>
              <div class="sum-val ${(b.num && !/[\u0600-\u06FF]/.test(String(b.value || ''))) ? 'num' : ''}">${escapeHtmlText(b.value)}</div>
            </div>
          `).join('')}
        </div>
      ` : '';

      const thHtml = headers.map(h => `<th>${escapeHtmlText(h)}</th>`).join('');

      const headerBrandHtml = hideBranding
        ? `<div class="pdf-header-brand">
            <div>
              <h1 class="company-name" style="margin:0;"><span>${escapeHtmlText(reportTitle)}</span></h1>
            </div>
          </div>`
        : `<div class="pdf-header-brand">
            ${logoHtml}
            <div>
              <h1 class="company-name"><span>${escapeHtmlText(comp.name)}</span>${pdfBranchTagHtml}</h1>
              ${companyDetailsHtml}
              <div class="report-title">${escapeHtmlText(reportTitle)}</div>
            </div>
          </div>`;

      sheet.innerHTML = `
        <div class="pdf-header">
          ${headerBrandHtml}
          <div class="print-stamp">
            <div>تاريخ التصدير: <span class="num">${printDate}</span></div>
            <div>الوقت: <span class="num">${printTime}</span></div>
          </div>
        </div>
        ${metaHtml ? `<div class="meta-bar">${metaHtml}</div>` : ''}
        ${summaryHtml}
        ${customBodyHtml ? customBodyHtml : `<table>
          <thead><tr>${thHtml}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>`}
        ${finalFooterText ? `<div class="footer-note">${escapeHtmlText(finalFooterText)}</div>` : ''}
        ${effShowSignatures ? `<div class="signatures">
          <div>${escapeHtmlText((Array.isArray(signatureLabels) && signatureLabels[0]) ? signatureLabels[0] : 'توقيع أمين المستودع / الفرع')}<div class="sig-line"></div></div>
          <div>${escapeHtmlText((Array.isArray(signatureLabels) && signatureLabels[1]) ? signatureLabels[1] : 'اعتماد المحاسب الرئيسي')}<div class="sig-line"></div></div>
        </div>` : ''}
      `;

      sheet.querySelectorAll('td.num, .sum-val.num, div.num, span.num').forEach(el => {
        if (/[\u0600-\u06FF]/.test(el.textContent || '')) {
          el.classList.remove('num');
          el.style.direction = 'rtl';
          el.style.unicodeBidi = 'isolate';
          el.style.whiteSpace = 'nowrap';
        }
      });

      activePdfShareMeta = { reportTitle: reportTitle || 'تقرير', printDate, branchName: hideBranding ? '' : (pdfBranch?.name || ''), hideBranding: Boolean(hideBranding) };
      resetPdfShareState();
      preloadPdfShareLibs();
      if (!skipWarmCapture) scheduleWarmPdfImageCapture();

      pdfPreviewOrigTitle = document.title || 'POS SMART';
      document.title = hideBranding ? (reportTitle || 'كشف حساب') : `${getCompanyName()} - ${reportTitle}`;
      if (barTitle) barTitle.textContent = `معاينة PDF — ${reportTitle}`;

      const revBtn = document.getElementById('pdf-reverse-btn');
      if (revBtn) {
        revBtn.classList.toggle('hidden', !Boolean(showInvoiceReverse));
        const sp = revBtn.querySelector('span');
        if (sp) sp.textContent = userProfile?.role === 'admin' ? 'إلغاء عكسي' : 'إلغاء فاتورة اليوم';
      }

      const wasHidden = overlay.classList.contains('hidden');
      if (wasHidden) pdfPreviewZoom100 = false;
      overlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      const stage = document.getElementById('pdf-preview-stage');
      if (stage && wasHidden) { stage.scrollTop = 0; stage.scrollLeft = 0; }

      requestAnimationFrame(() => {
        updatePdfPreviewScale();
        setTimeout(updatePdfPreviewScale, 160);
      });
      if (!skipPush && wasHidden) pushNavHistory('pdf-preview');
    }

    // =========================================================================
    // ITEM MOVEMENT CARD (كشف حركة مادة)
    // =========================================================================


    // =========================================================================
    // 2. VOUCHERS, CASH TRANSFERS & GL-BACKED CASHBOX STATEMENT
    // =========================================================================
    let vchSettledManualMode = false;
    let vchAccFxAnchor = 'rate'; // 'rate' | 'target'

    function getSelectedVchAccountObj() {
      const id = Number(document.getElementById('vch-account')?.value || 0);
      if (!id) return null;
      return (state.accounts || []).find(a => Number(a.id) === id) || null;
    }

    function onVchAccountChange() {
      const acc = getSelectedVchAccountObj();
      const currEl = document.getElementById('vch-currency');
      if (acc && acc.currency && currEl && (acc.currency === 'SYP' || acc.currency === 'USD')) {
        currEl.value = acc.currency;
      }
      vchAccFxAnchor = 'rate';
      const tInp = document.getElementById('v106-acc-fx-target');
      if (tInp) tInp.value = '';
      syncVoucherAutoNotes(false);
      syncVoucherAccFxUI({ source: 'account' });
    }

    function onVchAccFxRateInput() {
      vchAccFxAnchor = 'rate';
      syncVoucherAccFxUI({ source: 'rate' });
    }

    function onVchAccFxTargetInput() {
      vchAccFxAnchor = 'target';
      syncVoucherAccFxUI({ source: 'target' });
    }

    function syncVoucherAccFxUI(opts = {}) {
      const vType = document.getElementById('vch-type')?.value || 'receipt';
      const mode = document.getElementById('vch-mode')?.value || 'party';
      const box = document.getElementById('v106-acc-fx-box');
      const hint = document.getElementById('v106-acc-curr-hint');
      if (!box) return;

      if (vType === 'exchange' || mode !== 'account') {
        box.classList.add('hidden');
        hint?.classList.add('hidden');
        return;
      }

      const acc = getSelectedVchAccountObj();
      const accCurr = acc?.currency || null;
      const vchCurr = document.getElementById('vch-currency')?.value || 'SYP';
      const officialRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));

      if (hint) {
        if (accCurr) {
          const lbl = accCurr === 'USD' ? 'دولار أمريكي ($)' : 'ليرة سورية (ل.س)';
          hint.innerHTML = `عملة الحساب: <strong>${lbl}</strong>`;
          hint.classList.remove('hidden');
        } else {
          hint.classList.add('hidden');
        }
      }

      const isCross = Boolean(accCurr && accCurr !== vchCurr);
      box.classList.toggle('hidden', !isCross);
      if (!isCross) return;

      const headingEl = document.getElementById('v106-acc-fx-heading');
      const sysBadge = document.getElementById('v106-acc-fx-sys-badge');
      const targetLbl = document.getElementById('v106-acc-fx-target-lbl');
      const rateEl = document.getElementById('v106-acc-fx-rate');
      const targetEl = document.getElementById('v106-acc-fx-target');
      const sumEl = document.getElementById('v106-acc-fx-summary');
      const warnEl = document.getElementById('v106-acc-fx-warn');

      const cashCurrTxt = vchCurr === 'USD' ? 'دولار ($)' : 'ليرة (ل.س)';
      const accCurrTxt = accCurr === 'USD' ? 'دولار ($)' : 'ليرة (ل.س)';
      if (headingEl) headingEl.textContent = `💱 تسوية مختلفة العملة: الصندوق ${cashCurrTxt} ← الحساب ${accCurrTxt}`;
      if (sysBadge) sysBadge.textContent = `الصرف الرسمي: ${fmt(officialRate, 0)}`;
      if (targetLbl) targetLbl.textContent = `المبلغ المنزّل على الحساب (${accCurr === 'USD' ? '$ USD' : 'ل.س'})`;

      if (rateEl && (!Number(rateEl.value) || opts.source === 'account')) {
        rateEl.value = String(officialRate);
      }

      const amt = parseFormattedNum(document.getElementById('vch-amount')?.value);
      let effRate = Number(rateEl?.value || 0);
      let targetAmt = parseFormattedNum(targetEl?.value);

      if (vchAccFxAnchor === 'target') {
        if (amt > 0 && targetAmt > 0) {
          effRate = vchCurr === 'SYP' ? (amt / targetAmt) : (targetAmt / amt);
          if (rateEl && opts.source !== 'rate') {
            rateEl.value = effRate > 0 ? String(Number(effRate.toFixed(2))) : '';
          }
        }
      } else {
        const useRate = effRate > 0 ? effRate : officialRate;
        effRate = useRate;
        if (amt > 0) {
          targetAmt = accCurr === 'USD'
            ? Number((amt / useRate).toFixed(4))
            : Number((amt * useRate).toFixed(2));
          if (targetEl && opts.source !== 'target') {
            targetEl.value = formatNumForInput(targetAmt, accCurr === 'USD' ? 3 : 0);
          }
        } else if (targetEl && opts.source !== 'target') {
          targetEl.value = '';
          targetAmt = 0;
        }
      }

      if (sumEl && warnEl) {
        if (amt > 0 && targetAmt > 0 && effRate > 0) {
          const cashDisp = vchCurr === 'USD' ? `$${fmt(amt, 3)}` : `${fmt(amt, 0)} ل.س`;
          const accDisp = accCurr === 'USD' ? `$${fmt(targetAmt, 3)}` : `${fmt(targetAmt, 0)} ل.س`;
          const cashUsdEq = vchCurr === 'USD' ? amt : (amt / officialRate);
          const accUsdEq = accCurr === 'USD' ? targetAmt : (targetAmt / officialRate);
          const diffUsd = Number((accUsdEq - cashUsdEq).toFixed(4));
          const pctDev = ((effRate - officialRate) / officialRate) * 100;
          const devStr = `${pctDev > 0 ? '+' : ''}${pctDev.toFixed(2)}%`;

          let fxLine = '';
          if (Math.abs(diffUsd) >= 0.005) {
            const isPay = vType === 'payment';
            const isGain = isPay ? (diffUsd > 0) : (diffUsd < 0);
            fxLine = `<div style="margin-top:3px;color:${isGain ? '#15803d' : '#b91c1c'};font-weight:700;">
              ${isGain ? '📈 ربح فرق صرف تقديري' : '📉 خسارة فرق صرف تقديرية'}: $${fmt(Math.abs(diffUsd), 3)} (${fmt(Math.round(Math.abs(diffUsd) * officialRate), 0)} ل.س)
            </div>`;
          } else {
            fxLine = `<div style="margin-top:3px;color:#0f766e;">✓ مطابق للسعر الرسمي (بلا فرق صرف)</div>`;
          }

          const dirLabel = vType === 'payment' ? 'يخرج من الصندوق' : 'يدخل الصندوق';
          sumEl.innerHTML = `
            <div>• ${dirLabel}: <strong class="num">${cashDisp}</strong></div>
            <div>• يُنزَّل على «<strong>${escapeHtmlText(acc.name)}</strong>»: <strong class="num">${accDisp}</strong></div>
            <div>• الصرف المنفّذ: <strong class="num">${fmt(effRate, 2)}</strong> (انحراف عن الرسمي: <strong class="num">${devStr}</strong>)</div>
            ${fxLine}
          `;
          sumEl.classList.remove('hidden');

          const role = userProfile?.role || 'branch';
          if (Math.abs(pctDev) > FX_MAX_DEV_PCT) {
            if (role !== 'admin') {
              warnEl.className = 'v106-fx-warn danger';
              warnEl.textContent = `⛔ سعر الصرف المنفّذ يبتعد بنسبة ${devStr} (الحد المسموح ±${FX_MAX_DEV_PCT}% عن السعر الرسمي ${fmt(officialRate, 0)})`;
            } else {
              warnEl.className = 'v106-fx-warn warn';
              warnEl.textContent = `⚠️ تنبيه: سعر الصرف يبتعد بنسبة ${devStr} عن السعر الرسمي — سيُطلب تأكيد قبل الترحيل.`;
            }
            warnEl.classList.remove('hidden');
          } else {
            warnEl.classList.add('hidden');
          }
        } else {
          sumEl.classList.add('hidden');
          warnEl.classList.add('hidden');
        }
      }
    }

    function getSelectedVchParty() {
      const pid = Number(document.getElementById('vch-party')?.value || 0);
      return state.parties.find(x => x.id === pid) || null;
    }


    // v109: Voucher Mode Helpers (supporting payment_customer for Admin & Branch)
    function isVoucherPartyMode(mode) {
      return mode === 'party' || mode === 'party_customer';
    }

    function resolvePartyVoucherRpcType(vType, mode) {
      if (vType === 'receipt') return 'receipt_customer';
      if (mode === 'party_customer') return 'payment_customer';
      return 'payment_supplier';
    }

    function syncVoucherModeOptions(vType) {
      const sel = document.getElementById('vch-mode');
      if (!sel || vType === 'exchange') return;
      const role = userProfile?.role || 'branch';
      const isAdmin = role === 'admin';
      const prev = sel.value;
      const accLabel = isAdmin
        ? 'حساب من الشجرة (مصاريف / إيرادات / أصول / التزامات)'
        : 'مصاريف أو إيرادات أخرى';
      let opts = [];
      if (vType === 'receipt') {
        opts = [
          { value: 'party', label: 'زبون (قبض من حسابه)' },
          { value: 'account', label: accLabel }
        ];
      } else if (vType === 'payment') {
        if (role === 'branch') {
          opts = [
            { value: 'account', label: accLabel },
            { value: 'party_customer', label: '🚚 زبون (أجور شحن / دفع على حسابه)' }
          ];
        } else if (role === 'purchasing') {
          opts = [
            { value: 'party', label: 'مورد (سند دفع لمورد)' },
            { value: 'account', label: accLabel }
          ];
        } else {
          opts = [
            { value: 'party', label: 'مورد (سند دفع لمورد)' },
            { value: 'party_customer', label: '🚚 زبون (أجور شحن / دفع على حسابه)' },
            { value: 'account', label: accLabel }
          ];
        }
      }
      if (!opts.length) return;
      sel.innerHTML = opts.map(o => `<option value="${o.value}">${escapeHtmlText(o.label)}</option>`).join('');
      if (prev && opts.some(o => o.value === prev)) sel.value = prev;
      else sel.value = opts[0].value;
    }

    // v108/v112: Smart Auto-Fill Notes for Accounts/FX + Minimal Quick-Select Chips for Parties
    let vchNotesAutoFilled = false;
    const VCH_QUICK_NOTES = {
      payment_party:    ['دفعة نقدية', 'أجور شحن ونقل'],
      payment_customer: ['دفعة نقدية', 'أجور شحن ونقل'],
      receipt_party:    ['دفعة نقدية'],
      payment_account:  [],
      receipt_account:  [],
      exchange:         []
    };

    function isGenericMiscAccountName(name) {
      const norm = normalizeSmartSearch(name || '');
      if (!norm) return true;
      return /(^|\s)(ال)?(مختلفه|مختلف|نثريه|نثري|متنوعه|متنوع|عامه|عام|اخري|اخر|متفرقه|متفرق)(\s|$)/.test(norm);
    }

    function syncVoucherAutoNotes(force = false) {
      const inp = document.getElementById('vch-notes');
      if (!inp) return;
      const curVal = String(inp.value || '').trim();
      if (!force && curVal && !vchNotesAutoFilled) return;

      const vType = document.getElementById('vch-type')?.value || 'receipt';
      if (vType === 'exchange') {
        inp.value = 'تصريف عملة';
        vchNotesAutoFilled = true;
        inp.classList.remove('v108-note-err');
        return;
      }

      const mode = document.getElementById('vch-mode')?.value || 'party';
      if (mode === 'account') {
        const acc = getSelectedVchAccountObj();
        const accName = String(acc?.name || '').trim();
        if (accName && !isGenericMiscAccountName(accName)) {
          inp.value = accName;
          vchNotesAutoFilled = true;
          inp.classList.remove('v108-note-err');
        } else {
          if (vchNotesAutoFilled) inp.value = '';
          vchNotesAutoFilled = false;
        }
      } else {
        if (vchNotesAutoFilled) inp.value = '';
        vchNotesAutoFilled = false;
      }
    }

    function getVoucherQuickNoteKey() {
      const vType = document.getElementById('vch-type')?.value || 'receipt';
      if (vType === 'exchange') return 'exchange';
      const mode = document.getElementById('vch-mode')?.value || 'party';
      if (vType === 'payment' && mode === 'party_customer') return 'payment_customer';
      return `${vType === 'payment' ? 'payment' : 'receipt'}_${mode === 'account' ? 'account' : 'party'}`;
    }

    function renderVoucherQuickNotes() {
      const wrap = document.getElementById('vch-quick-notes');
      if (!wrap) return;
      const key = getVoucherQuickNoteKey();
      const presets = Array.isArray(VCH_QUICK_NOTES[key]) ? VCH_QUICK_NOTES[key] : [];
      if (!presets.length) {
        wrap.innerHTML = '';
        wrap.classList.add('hidden');
        return;
      }
      wrap.classList.remove('hidden');
      const curVal = String(document.getElementById('vch-notes')?.value || '').trim();
      wrap.innerHTML = presets.map(txt => {
        const isAct = curVal === txt || curVal.startsWith(txt + ' ');
        return `<button type="button" class="v108-qnote-chip${isAct ? ' is-active' : ''}" data-qnote="${escapeHtmlText(txt)}" onclick="applyVoucherQuickNote(this.dataset.qnote)">${escapeHtmlText(txt)}</button>`;
      }).join('');
    }

    function applyVoucherQuickNote(text) {
      const inp = document.getElementById('vch-notes');
      if (!inp) return;
      inp.value = String(text || '').trim();
      vchNotesAutoFilled = false;
      inp.classList.remove('v108-note-err');
      renderVoucherQuickNotes();
      try {
        inp.focus();
        const len = inp.value.length;
        if (typeof inp.setSelectionRange === 'function') inp.setSelectionRange(len, len);
      } catch (_) {}
    }

    function onVchNotesInput() {
      const inp = document.getElementById('vch-notes');
      if (!inp) return;
      vchNotesAutoFilled = false;
      const clean = String(inp.value || '').replace(/\s+/g, ' ').trim();
      if (clean.length >= 3) inp.classList.remove('v108-note-err');
      renderVoucherQuickNotes();
    }

    function validateAndGetVoucherNotes() {
      const inp = document.getElementById('vch-notes');
      const clean = String(inp?.value || '').replace(/\s+/g, ' ').trim();
      if (clean.length < 3) {
        toast('يرجى كتابة بيان / ملاحظة واضحة للسند (3 أحرف على الأقل — إلزامي)', 'error');
        if (inp) {
          inp.classList.add('v108-note-err');
          try {
            inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
            inp.focus();
          } catch (_) {}
        }
        return null;
      }
      if (inp) inp.classList.remove('v108-note-err');
      return clean;
    }

    function resetPartyDualVoucherFields() {
      vchSettledManualMode = false;
      ['vch-pay-syp', 'vch-pay-usd', 'vch-settled-amt', 'vch-discount-amt'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
      });
      const dr = document.getElementById('vch-deal-rate');
      if (dr) dr.value = state.settings?.exchange_rate || 15000;
      document.getElementById('vch-party-preview-box')?.classList.add('hidden');
      document.getElementById('vch-party-disc-line')?.classList.add('hidden');
      document.getElementById('vch-party-guard-warn')?.classList.add('hidden');
    }

    function onVoucherTypeChange() {
      const vType = document.getElementById('vch-type').value;
      const isFx = vType === 'exchange';
      document.getElementById('vch-mode-wrap').classList.toggle('hidden', isFx);
      if (!isFx) syncVoucherModeOptions(vType);
      const curMode = document.getElementById('vch-mode')?.value || 'party';
      const partyLbl = document.getElementById('vch-party-lbl');
      if (partyLbl) {
        partyLbl.textContent = (vType === 'receipt' || curMode === 'party_customer') ? 'الزبون' : 'المورد';
      }

      const sypLbl = document.getElementById('vch-pay-syp-lbl');
      const usdLbl = document.getElementById('vch-pay-usd-lbl');
      if (sypLbl) sypLbl.textContent = vType === 'receipt' ? '💵 المقبوض بالليرة السورية (SYP)' : '💵 المدفوع بالليرة السورية (SYP)';
      if (usdLbl) usdLbl.textContent = vType === 'receipt' ? '💲 المقبوض بالدولار الأمريكي (USD)' : '💲 المدفوع بالدولار الأمريكي (USD)';
      const discLbl = document.getElementById('vch-discount-lbl');
      if (discLbl) discLbl.textContent = vType === 'receipt' ? '🏷️ حسم مسموح به للزبون' : '🏷️ حسم مكتسب من المورد';

      document.getElementById('vch-curr-label').textContent = isFx ? 'العملة الخارجة' : 'العملة';
      document.getElementById('vch-amt-label').textContent = isFx ? 'المبلغ الخارج' : 'المبلغ';

      if (isFx) {
        document.getElementById('vch-party-wrap').classList.add('hidden');
        document.getElementById('vch-account-wrap').classList.add('hidden');
        document.getElementById('vch-party-dual-wrap')?.classList.add('hidden');
        document.getElementById('vch-single-row')?.classList.remove('hidden');
        document.getElementById('vch-fx-rate-wrap').classList.remove('hidden');
        document.getElementById('vch-fx-target-wrap').classList.remove('hidden');
        document.getElementById('vch-fx-hint-box')?.classList.add('hidden');
        vchFxAnchor = 'amount';
        vchFxUserSetAmount = false;
        vchFxUserSetTarget = false;
        document.getElementById('vch-custom-rate').value = state.settings.exchange_rate || 15000;
        onVoucherCurrChange();
      } else {
        document.getElementById('vch-fx-rate-wrap').classList.add('hidden');
        document.getElementById('vch-fx-target-wrap').classList.add('hidden');
        document.getElementById('vch-fx-hint-box')?.classList.add('hidden');
        onVoucherModeChange();
      }
      syncVoucherAccFxUI({ source: 'type' });
      syncVoucherAutoNotes(false);
      renderVoucherQuickNotes();
    }

    let partyBalancesLoaded = false;
    let partyBalancesFetchedAt = 0;
    let partyBalancesInFlight = null;
    const PARTY_BALANCES_TTL_MS = 30000;

    function formatVoucherPartyBalanceInfo(p) {
      if (!p) return { text: '', color: 'var(--muted)', loaded: false };
      const curr = p.currency || 'SYP';
      const currTag = curr === 'USD' ? 'USD' : 'ل.س';
      if (!partyBalancesLoaded && !state.partyBalances.has(Number(p.id))) {
        return { text: currTag, color: 'var(--muted)', loaded: false };
      }
      const b = state.partyBalances.get(Number(p.id));
      const balNat = Number(b?.balance_native || 0);
      const tol = curr === 'SYP' ? 1 : 0.005;
      if (Math.abs(balNat) < tol) {
        return { text: `خالص (${currTag})`, color: '#15803d', loaded: true };
      }
      const amtStr = curr === 'USD' ? `$${fmt(Math.abs(balNat), 3)}` : `${fmt(Math.abs(balNat), 0)} ل.س`;
      if (p.party_type === 'supplier') {
        return balNat < 0
          ? { text: `له علينا ${amtStr}`, color: '#b45309', loaded: true }
          : { text: `لنا عنده ${amtStr}`, color: '#0369a1', loaded: true };
      }
      return balNat > 0
        ? { text: `عليه ${amtStr}`, color: '#b91c1c', loaded: true }
        : { text: `له عندنا ${amtStr}`, color: '#15803d', loaded: true };
    }

    function filterVchParties() {
      const vType = document.getElementById('vch-type')?.value || 'receipt';
      const mode = document.getElementById('vch-mode')?.value || 'party';
      const targetType = (vType === 'receipt' || mode === 'party_customer')
        ? 'customer'
        : (vType === 'payment' ? 'supplier' : null);
      const q = (document.getElementById('vch-party-search')?.value || '').trim();
      const list = state.parties.filter(p => p.is_active && (!targetType || p.party_type === targetType) && partyMatchesSearch(p, q));
      const sel = document.getElementById('vch-party');
      const prevVal = sel.value;
      sel.innerHTML = list.length
        ? list.map(p => {
            const brTag = (userProfile?.role === 'admin' && p.party_type === 'customer' && p.branch_id) ? ` (${getBranchName(p.branch_id)})` : '';
            const bi = formatVoucherPartyBalanceInfo(p);
            return `<option value="${p.id}">${escapeHtmlText(p.name)}${escapeHtmlText(brTag)} • ${escapeHtmlText(bi.text)}</option>`;
          }).join('')
        : `<option value="">لا توجد حسابات مطابقة</option>`;
      if (prevVal && list.some(p => String(p.id) === String(prevVal))) sel.value = prevVal;
      onVchPartySelect(true);
    }

    function renderVoucherPartyBanner(p) {
      const banner = document.getElementById('vch-party-curr-banner');
      if (!banner) return;
      if (!p) {
        banner.innerHTML = '';
        banner.classList.add('hidden');
        return;
      }
      const curr = p.currency || 'SYP';
      const currAr = curr === 'USD' ? 'دولار ($)' : 'ليرة سورية (ل.س)';
      const vType = document.getElementById('vch-type')?.value || 'receipt';
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const drVal = Number(document.getElementById('vch-deal-rate')?.value || 0);
      const effRate = drVal > 0 ? drVal : sysRate;
      const bi = formatVoucherPartyBalanceInfo(p);
      const b = state.partyBalances.get(Number(p.id));
      const balNat = Number(b?.balance_native || 0);
      const tol = curr === 'SYP' ? 1 : 0.005;
      const absBal = Math.abs(balNat);
      const isDueInDir = (vType === 'receipt' && p.party_type === 'customer' && balNat > tol)
        || (vType === 'payment' && p.party_type === 'supplier' && balNat < -tol);

      let extraHtml = '';
      if (curr === 'USD' && bi.loaded && absBal >= tol) {
        const sypEq = Math.round(absBal * effRate);
        const eqLbl = p.party_type === 'supplier'
          ? (balNat < 0 ? 'المستحق له اليوم بالليرة' : 'لنا عنده اليوم بالليرة')
          : (balNat > 0 ? 'المطلوب اليوم بالليرة' : 'له عندنا اليوم بالليرة');
        const fillBtns = isDueInDir
          ? `<div class="vch-quick-fill-btns">
               <button type="button" class="vch-qf-btn" onclick="fillFullVoucherPartyBalance('syp')">💵 تعبئة كامل الرصيد بالليرة</button>
               <button type="button" class="vch-qf-btn is-alt" onclick="fillFullVoucherPartyBalance('usd')">💲 بالدولار</button>
             </div>`
          : '';
        extraHtml = `<div class="vch-banner-eq">
          <span>💱 ${eqLbl}: <strong>${fmtSypHtml(sypEq, 0)}</strong> <span style="opacity:0.82;">(بسعر ${fmt(effRate, 0)})</span></span>
          ${fillBtns}
        </div>`;
      } else if (curr === 'SYP' && bi.loaded && isDueInDir) {
        extraHtml = `<div class="vch-banner-eq">
          <span>💵 الرصيد المستحق: <strong>${fmtSypHtml(absBal, 0)}</strong></span>
          <div class="vch-quick-fill-btns">
            <button type="button" class="vch-qf-btn" onclick="fillFullVoucherPartyBalance('syp')">💵 تعبئة كامل الرصيد</button>
          </div>
        </div>`;
      }

      banner.innerHTML = `
        <div class="vch-banner-top">
          <span>💳 <strong>${escapeHtmlText(p.name)}</strong> • العملة: <strong>${currAr}</strong></span>
          <span>الرصيد: <strong style="color:${bi.color};">${escapeHtmlText(bi.text)}</strong></span>
        </div>${extraHtml}`;
      banner.classList.remove('hidden');
    }

    function resetVchDealRateToOfficial() {
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const dr = document.getElementById('vch-deal-rate');
      if (dr) dr.value = sysRate;
      recalcPartyDualVoucher('rate');
    }

    function fillFullVoucherPartyBalance(payCurr) {
      const p = getSelectedVchParty();
      if (!p) { toast('اختر الزبون أو المورد أولاً', 'info'); return; }
      const b = state.partyBalances.get(Number(p.id));
      const balNat = Number(b?.balance_native || 0);
      const absBal = Math.abs(balNat);
      const partyCurr = p.currency || 'SYP';
      if (absBal < (partyCurr === 'SYP' ? 1 : 0.005)) {
        toast('رصيد الحساب خالص بالفعل ✓', 'info');
        return;
      }
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const drVal = Number(document.getElementById('vch-deal-rate')?.value || 0);
      const effRate = drVal > 0 ? drVal : sysRate;
      const sypEl = document.getElementById('vch-pay-syp');
      const usdEl = document.getElementById('vch-pay-usd');
      vchSettledManualMode = false;

      if (partyCurr === 'USD') {
        if (payCurr === 'syp') {
          const sypVal = Math.round(absBal * effRate);
          if (sypEl) sypEl.value = formatNumForInput(sypVal, 0);
          if (usdEl) usdEl.value = '';
          recalcPartyDualVoucher('syp');
        } else {
          if (usdEl) usdEl.value = formatNumForInput(absBal, 3);
          if (sypEl) sypEl.value = '';
          recalcPartyDualVoucher('usd');
        }
      } else {
        if (sypEl) sypEl.value = formatNumForInput(Math.round(absBal), 0);
        if (usdEl) usdEl.value = '';
        recalcPartyDualVoucher('syp');
      }
    }

    function onVchPartySelect(keepAmounts = false) {
      const p = getSelectedVchParty();
      const curr = p?.currency || 'SYP';
      if (p?.currency) document.getElementById('vch-currency').value = curr;
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));

      const settledLbl = document.getElementById('vch-settled-curr-lbl');
      if (settledLbl) settledLbl.textContent = curr === 'USD' ? '$ USD' : 'ل.س SYP';
      const discCurrLbl = document.getElementById('vch-discount-curr-lbl');
      if (discCurrLbl) discCurrLbl.textContent = curr === 'USD' ? '$ USD' : 'ل.س SYP';
      const sysHint = document.getElementById('vch-sys-rate-hint');
      if (sysHint) sysHint.textContent = fmt(sysRate, 0);

      if (!keepAmounts) {
        vchSettledManualMode = false;
        const dr = document.getElementById('vch-deal-rate');
        if (dr) dr.value = sysRate;
      }
      renderVoucherPartyBanner(p);
      recalcPartyDualVoucher('party');
    }

    function filterVchAccounts() {
      const sel = document.getElementById('vch-account');
      if (!sel) return;
      const role = userProfile?.role || 'branch';
      const vType = document.getElementById('vch-type')?.value || 'receipt';
      const accounts = state.accounts || [];
      if (accounts.length > 0 && !('allowed_branch_ids' in accounts[0])) {
        ensureAccountsMetaFields().then(() => filterVchAccounts());
      }
      const blockedRoles = new Set([
        'cash_usd', 'cash_syp', 'cash_in_transit', 'inventory', 'stock_in_transit',
        'ar_control', 'ap_control', 'interbranch', 'sales', 'sales_return',
        'sales_discount', 'cogs', 'income_summary', 'accum_depr', 'retained_earnings',
        'stock_gain', 'stock_loss', 'fx_gain', 'fx_loss', 'depreciation_expense'
      ]);
      const activeBranchId = Number(getActiveBranchId('vch-branch') || userProfile?.branch_id || 0);
      const allowedGroups = vType === 'payment' ? [5, 2, 1, 3] : [4, 2, 1, 3];
      const groupRank = new Map(allowedGroups.map((g, idx) => [g, idx]));

      const valid = accounts.filter(a => {
        if (!a || a.is_group || a.is_active === false) return false;
        if (blockedRoles.has(a.account_role)) return false;
        if (!allowedGroups.includes(Number(a.group_no))) return false;
        if (role === 'branch') {
          if (!a.allow_branch_user) return false;
          if (!isBranchAllowedForAccount(a, activeBranchId)) return false;
        } else if (role === 'purchasing') {
          if (!a.allow_purchasing_user) return false;
          if (!isBranchAllowedForAccount(a, activeBranchId)) return false;
        }
        return true;
      }).sort((a, b) => {
        const ra = groupRank.get(Number(a.group_no)) ?? 99;
        const rb = groupRank.get(Number(b.group_no)) ?? 99;
        if (ra !== rb) return ra - rb;
        return String(a.code || '').localeCompare(String(b.code || ''));
      });

      const prevVal = sel.value;
      const showAccCode = role === 'admin';
      sel.innerHTML = valid.length
        ? valid.map(a => {
            const codePart = showAccCode ? `[${escapeHtmlText(a.code)}] ` : '';
            const hasCurrInName = a.currency && (String(a.name || '').includes('$') || String(a.name || '').includes('ل.س'));
            const currPart = (a.currency && !hasCurrInName) ? ` (${a.currency === 'USD' ? '$' : 'ل.س'})` : '';
            return `<option value="${a.id}">${codePart}${escapeHtmlText(a.name)}${currPart}</option>`;
          }).join('')
        : `<option value="">لا توجد حسابات مناسبة</option>`;

      if (prevVal && valid.some(a => String(a.id) === String(prevVal))) {
        sel.value = prevVal;
      } else if (valid.length > 0) {
        sel.value = String(valid[0].id);
        const firstAcc = valid[0];
        const currEl = document.getElementById('vch-currency');
        if (firstAcc && firstAcc.currency && currEl && (firstAcc.currency === 'SYP' || firstAcc.currency === 'USD')) {
          currEl.value = firstAcc.currency;
        }
      }
      if (!document.getElementById('cb-vouchers')?.classList.contains('hidden')) {
        syncVoucherAutoNotes(false);
      }
      syncVoucherAccFxUI({ source: 'filter' });
    }

    function onVoucherModeChange() {
      const vType = document.getElementById('vch-type')?.value || 'receipt';
      if (vType === 'exchange') return;
      const mode = document.getElementById('vch-mode').value;
      const isParty = isVoucherPartyMode(mode);
      const isPayCust = (vType === 'payment' && mode === 'party_customer');
      document.getElementById('vch-party-wrap').classList.toggle('hidden', !isParty);
      document.getElementById('vch-account-wrap').classList.toggle('hidden', isParty);
      document.getElementById('vch-party-dual-wrap')?.classList.toggle('hidden', !isParty);
      document.getElementById('vch-single-row')?.classList.toggle('hidden', isParty);
      const partyLbl = document.getElementById('vch-party-lbl');
      if (partyLbl) {
        partyLbl.textContent = (vType === 'receipt' || isPayCust) ? 'الزبون' : 'المورد';
      }
      const discWrap = document.getElementById('vch-discount-wrap');
      if (discWrap) discWrap.classList.toggle('hidden', isPayCust);
      if (isPayCust) {
        const dEl = document.getElementById('vch-discount-amt');
        if (dEl) dEl.value = '';
      }
      const settledLblEl = document.getElementById('vch-settled-lbl');
      if (settledLblEl) {
        settledLblEl.textContent = isPayCust ? '✅ المبلغ المُقيّد على الزبون' : '✅ صافي النقد المنزّل';
      }
      if (isParty) filterVchParties(); else filterVchAccounts();
      syncVoucherAutoNotes(false);
      syncVoucherAccFxUI({ source: 'mode' });
      renderVoucherQuickNotes();
    }

    function recalcPartyDualVoucher(source = 'syp') {
      const vType = document.getElementById('vch-type')?.value || 'receipt';
      const mode = document.getElementById('vch-mode')?.value || 'party';
      if (vType === 'exchange' || !isVoucherPartyMode(mode)) return;

      const p = getSelectedVchParty();
      const partyCurr = p?.currency || 'SYP';
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));

      const sypEl = document.getElementById('vch-pay-syp');
      const usdEl = document.getElementById('vch-pay-usd');
      const rateWrap = document.getElementById('vch-deal-rate-wrap');
      const rateEl = document.getElementById('vch-deal-rate');
      const settledEl = document.getElementById('vch-settled-amt');
      const editHint = document.getElementById('vch-settled-edit-hint');
      const sysHint = document.getElementById('vch-sys-rate-hint');
      if (sysHint) sysHint.textContent = fmt(sysRate, 0);

      const paidSyp = parseFormattedNum(sypEl?.value);
      const paidUsd = parseFormattedNum(usdEl?.value);
      const hasCross = (partyCurr === 'SYP' && paidUsd > 0) || (partyCurr === 'USD' && paidSyp > 0);
      const showDealRate = hasCross || (Boolean(p) && partyCurr === 'USD');

      rateWrap?.classList.toggle('hidden', !showDealRate);
      editHint?.classList.toggle('hidden', !hasCross);
      if (settledEl) {
        settledEl.readOnly = !hasCross;
        settledEl.style.background = hasCross ? '#ffffff' : '#dff1eb';
        settledEl.style.borderColor = hasCross ? 'var(--primary)' : 'var(--border)';
        settledEl.style.fontWeight = '800';
      }

      if (!hasCross) {
        vchSettledManualMode = false;
        if (rateEl && !Number(rateEl.value)) rateEl.value = sysRate;
        const nativeVal = partyCurr === 'SYP' ? paidSyp : paidUsd;
        if (settledEl) settledEl.value = nativeVal > 0 ? formatNumForInput(nativeVal, partyCurr === 'SYP' ? 0 : 3) : '';
      } else {
        if (source === 'discount') {
          // Keep existing cash settled amount & deal rate untouched when typing discount
        } else if (source === 'settled') {
          // Manual settled override: derive effective rate in preview & submit without corrupting rateEl while typing
          vchSettledManualMode = true;
        } else {
          vchSettledManualMode = false;
          const rawRate = Number(rateEl?.value || 0);
          const dealRate = rawRate > 0 ? rawRate : sysRate;
          if (source !== 'rate' && rawRate <= 0 && rateEl) rateEl.value = sysRate;
          if (partyCurr === 'SYP') {
            const calcSyp = Math.round(paidSyp + (paidUsd * dealRate));
            if (settledEl) settledEl.value = calcSyp > 0 ? formatNumForInput(calcSyp, 0) : '';
          } else {
            const calcUsd = Number((paidUsd + (paidSyp / dealRate)).toFixed(3));
            if (settledEl) settledEl.value = calcUsd > 0 ? formatNumForInput(calcUsd, 3) : '';
          }
        }
      }

      if (source === 'rate') renderVoucherPartyBanner(p);
      updatePartyDualPreview(p, partyCurr, vType, paidSyp, paidUsd, hasCross, sysRate);
    }

    function updatePartyDualPreview(party, partyCurr, vType, paidSyp, paidUsd, hasCross, sysRate) {
      const box = document.getElementById('vch-party-preview-box');
      const sumEl = document.getElementById('vch-party-preview-summary');
      const discEl = document.getElementById('vch-party-disc-line');
      const fxEl = document.getElementById('vch-party-fx-line');
      const warnEl = document.getElementById('vch-party-guard-warn');
      if (!box || !sumEl || !fxEl || !warnEl) return;

      const settledVal = parseFormattedNum(document.getElementById('vch-settled-amt')?.value);
      const discVal = parseFormattedNum(document.getElementById('vch-discount-amt')?.value);
      if ((paidSyp <= 0 && paidUsd <= 0) || settledVal <= 0) {
        box.classList.add('hidden');
        return;
      }

      box.classList.remove('hidden');
      const curMode = document.getElementById('vch-mode')?.value || 'party';
      const isPayCust = (vType === 'payment' && curMode === 'party_customer');
      const pName = party ? escapeHtmlText(party.name) : (vType === 'receipt' || isPayCust ? 'الزبون' : 'المورد');
      const dec = partyCurr === 'SYP' ? 0 : 3;
      const fmtPartyAmt = (val) => partyCurr === 'SYP'
        ? `<span class="num">${fmt(val, 0)}</span> ل.س`
        : `<span class="num">$${fmt(val, 3)}</span>`;
      const totalSettledVal = Number((settledVal + discVal).toFixed(dec));

      let effRate = Number(document.getElementById('vch-deal-rate')?.value || sysRate);
      let invalidManual = false;
      if (hasCross && vchSettledManualMode) {
        if (partyCurr === 'SYP') {
          if (settledVal <= paidSyp) invalidManual = true;
          else effRate = (settledVal - paidSyp) / paidUsd;
        } else {
          if (settledVal <= paidUsd) invalidManual = true;
          else effRate = paidSyp / (settledVal - paidUsd);
        }
      }

      if (invalidManual) {
        sumEl.innerHTML = `<span style="color:#b91c1c;">⚠️ صافي النقد المنزّل يجب أن يكون أكبر من الدفعة بنفس عملة الحساب لوجود مبلغ بالعملة الأخرى.</span>`;
        if (discEl) discEl.classList.add('hidden');
        fxEl.innerHTML = '';
        warnEl.classList.add('hidden');
        return;
      }

      const rateSuffix = hasCross
        ? ` &nbsp;|&nbsp; سعر الصرف الفعلي: <span class="num">${fmt(effRate, 2)}</span> ل.س`
        : '';
      const breakdownSuffix = discVal > 0
        ? ` <span class="text-xs text-muted">(نقداً: ${fmtPartyAmt(settledVal)} + حسم: ${fmtPartyAmt(discVal)})</span>`
        : '';
      sumEl.innerHTML = isPayCust
        ? `🚚 إجمالي المُقيّد على حساب الزبون <strong>${pName}</strong>: <span style="color:#b45309;">${fmtPartyAmt(totalSettledVal)}</span>${rateSuffix}`
        : `✅ إجمالي المنزّل من حساب <strong>${pName}</strong>: <span style="color:var(--primary-dark);">${fmtPartyAmt(totalSettledVal)}</span>${breakdownSuffix}${rateSuffix}`;

      const isAdminRole = userProfile?.role === 'admin';
      if (discEl) {
        if (isAdminRole && discVal > 0) {
          discEl.classList.remove('hidden');
          const discUsd = partyCurr === 'USD' ? discVal : (discVal / sysRate);
          if (vType === 'receipt') {
            discEl.innerHTML = `<span style="color:#b45309;">🏷️ حسم مسموح به للزبون [41300]: ${fmtPartyAmt(discVal)} (<span class="num">$${fmt(discUsd, 3)}</span>) — يظهر مستقلاً في كشف الحساب وتقارير المالك.</span>`;
          } else {
            discEl.innerHTML = `<span style="color:#15803d;">🏷️ حسم مكتسب من المورد [42400]: ${fmtPartyAmt(discVal)} (<span class="num">$${fmt(discUsd, 3)}</span>) — يرفع الربح ويظهر مستقلاً في كشف الحساب وتقارير المالك.</span>`;
          }
        } else {
          discEl.innerHTML = '';
          discEl.classList.add('hidden');
        }
      }

      if (!isAdminRole) {
        fxEl.innerHTML = '';
        fxEl.classList.add('hidden');
      } else {
        fxEl.classList.remove('hidden');
        const cashUsdEquiv = paidUsd + (paidSyp / sysRate);
        const settledUsd = partyCurr === 'SYP' ? (settledVal / sysRate) : settledVal;
        const fxDiffUsd = Number((vType === 'receipt' ? (cashUsdEquiv - settledUsd) : (settledUsd - cashUsdEquiv)).toFixed(3));
        const fxDiffSyp = Math.round(fxDiffUsd * sysRate);

        if (!hasCross || Math.abs(fxDiffUsd) < 0.001) {
          fxEl.innerHTML = `<span style="color:#15803d;">✓ مطابق لسعر الصرف الرسمي (${fmt(sysRate, 0)} ل.س) — لا يوجد فرق صرف.</span>`;
        } else if (fxDiffUsd > 0) {
          fxEl.innerHTML = `<span style="color:#15803d;">📈 فرق الصرف المرحّل تلقائياً لأرباح الصرف [42300]: <span class="num">+$${fmt(fxDiffUsd, 3)}</span> (<span class="num">+${fmt(fxDiffSyp, 0)}</span> ل.س)</span>`;
        } else {
          fxEl.innerHTML = `<span style="color:#b91c1c;">📉 فرق الصرف المرحّل تلقائياً لخسائر الصرف [52900]: <span class="num">-$${fmt(Math.abs(fxDiffUsd), 3)}</span> (<span class="num">-${fmt(Math.abs(fxDiffSyp), 0)}</span> ل.س)</span>`;
        }
      }

      if (hasCross && effRate > 0 && Number.isFinite(effRate)) {
        const pctDev = ((effRate - sysRate) / sysRate) * 100;
        if (Math.abs(pctDev) > FX_MAX_DEV_PCT) {
          warnEl.classList.remove('hidden');
          const role = userProfile?.role || 'branch';
          warnEl.innerHTML = role !== 'admin'
            ? `⛔ سعر الصرف الفعلي (<span class="num">${fmt(effRate, 2)}</span>) يبتعد بنسبة <span class="num">${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}%</span> عن السعر الرسمي (<span class="num">${fmt(sysRate, 0)}</span>) — الحد المسموح ±${FX_MAX_DEV_PCT}%.`
            : `⚠️ تنبيه حماية (±${FX_MAX_DEV_PCT}%): سعر الصرف الفعلي (<span class="num">${fmt(effRate, 2)}</span>) يبتعد بنسبة <span class="num">${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}%</span> عن السعر الرسمي (<span class="num">${fmt(sysRate, 0)}</span>) — تأكد من عدم وجود خطأ كتابي قبل الترحيل.`;
        } else {
          warnEl.classList.add('hidden');
        }
      } else {
        warnEl.classList.add('hidden');
      }
    }

    let vchFxAnchor = 'amount';
    let vchFxUserSetAmount = false;
    let vchFxUserSetTarget = false;
    function onVoucherCurrChange() {
      const curr = document.getElementById('vch-currency').value;
      document.getElementById('vch-target-curr-lbl').textContent = curr === 'SYP' ? 'USD' : 'SYP';
      vchFxUserSetAmount = false;
      vchFxUserSetTarget = false;
      recalcVoucherFx(vchFxAnchor || 'amount');
      vchAccFxAnchor = 'rate';
      const rInp = document.getElementById('v106-acc-fx-rate');
      if (rInp && !Number(rInp.value)) rInp.value = String(Math.max(1, Number(state.settings?.exchange_rate || 15000)));
      syncVoucherAccFxUI({ source: 'currency' });
    }
    function updateVoucherFxDiffPreview() {
      const el = document.getElementById('vch-fx-diff-line');
      const box = document.getElementById('vch-fx-hint-box');
      if (!el) return;
      if (document.getElementById('vch-type').value !== 'exchange' || userProfile?.role !== 'admin') { el.textContent = ''; box?.classList.add('hidden'); return; }
      const curr = document.getElementById('vch-currency').value;
      const amt = parseFormattedNum(document.getElementById('vch-amount').value);
      const targetAmt = parseFormattedNum(document.getElementById('vch-target-amount').value);
      const rawRate = Number(document.getElementById('vch-custom-rate')?.value || 0);
      const officialRate = Math.max(1, Number(state.settings.exchange_rate || 15000));
      if (amt <= 0 || targetAmt <= 0) { el.textContent = ''; box?.classList.add('hidden'); return; }
      box?.classList.remove('hidden');
      const outUsd = curr === 'USD' ? amt : (amt / officialRate);
      const inUsd = curr === 'USD' ? (targetAmt / officialRate) : targetAmt;
      const diffUsd = Number((inUsd - outUsd).toFixed(3));
      const diffSyp = Math.round(diffUsd * officialRate);
      const effRate = curr === 'SYP' ? (amt / targetAmt) : (targetAmt / amt);
      const rateNote = Number.isFinite(effRate) && effRate > 0
        ? `<div class="text-xs text-muted mt-1">معادلة التنفيذ: <span class="num">${fmt(amt, curr === 'SYP' ? 0 : 3)}</span> ${curr} ↔ <span class="num">${fmt(targetAmt, curr === 'SYP' ? 3 : 0)}</span> ${curr === 'SYP' ? 'USD' : 'SYP'} (سعر فعلي: <span class="num">${fmt(effRate, 2)}</span> ل.س${rawRate > 0 && Math.abs(effRate - rawRate) > 0.5 ? ` • المُدخل: <span class="num">${fmt(rawRate, 2)}</span>` : ''})</div>`
        : '';
      if (Math.abs(diffUsd) < 0.001) {
        el.innerHTML = `<span style="color:#15803d;">✓ مطابق تماماً لسعر الصرف الرسمي (${fmt(officialRate, 0)} ل.س)</span>${rateNote}`;
      } else if (diffUsd > 0) {
        el.innerHTML = `<span style="color:#15803d;">📈 فرق التصريف المرحّل تلقائياً لأرباح الصرف [42300]: <span class="num">+$${fmt(diffUsd, 3)}</span> (<span class="num">+${fmt(diffSyp, 0)}</span> ل.س)</span>${rateNote}`;
      } else {
        el.innerHTML = `<span style="color:#b91c1c;">📉 فرق التصريف المرحّل تلقائياً لخسائر الصرف [52900]: <span class="num">-$${fmt(Math.abs(diffUsd), 3)}</span> (<span class="num">-${fmt(Math.abs(diffSyp), 0)}</span> ل.س)</span>${rateNote}`;
      }
    }
    function recalcVoucherFx(source = 'amount') {
      if (document.getElementById('vch-type').value !== 'exchange') return;
      const curr = document.getElementById('vch-currency').value;
      const amtEl = document.getElementById('vch-amount');
      const rateEl = document.getElementById('vch-custom-rate');
      const targetEl = document.getElementById('vch-target-amount');

      const amt = parseFormattedNum(amtEl.value);
      const targetAmt = parseFormattedNum(targetEl.value);
      const rawRate = Number(rateEl.value || 0);
      const fallbackRate = Math.max(1, Number(state.settings.exchange_rate || 15000));
      const rate = rawRate > 0 ? rawRate : fallbackRate;

      if (source === 'amount') {
        vchFxAnchor = 'amount';
        if (amt > 0) {
          vchFxUserSetAmount = true;
          if (vchFxUserSetTarget && targetAmt > 0) {
            const effRate = curr === 'SYP' ? (amt / targetAmt) : (targetAmt / amt);
            if (Number.isFinite(effRate) && effRate > 0) {
              rateEl.value = String(Number(effRate.toFixed(4)));
            }
          } else {
            const targetVal = curr === 'SYP' ? Number((amt / rate).toFixed(3)) : Math.round(amt * rate);
            targetEl.value = formatNumForInput(targetVal, curr === 'SYP' ? 3 : 0);
          }
        } else {
          vchFxUserSetAmount = false;
          if (!vchFxUserSetTarget) targetEl.value = '';
        }
      } else if (source === 'target') {
        vchFxAnchor = 'target';
        if (targetAmt > 0) {
          vchFxUserSetTarget = true;
          if (vchFxUserSetAmount && amt > 0) {
            const effRate = curr === 'SYP' ? (amt / targetAmt) : (targetAmt / amt);
            if (Number.isFinite(effRate) && effRate > 0) {
              rateEl.value = String(Number(effRate.toFixed(4)));
            }
          } else {
            const outVal = curr === 'SYP' ? Math.round(targetAmt * rate) : Number((targetAmt / rate).toFixed(3));
            amtEl.value = formatNumForInput(outVal, curr === 'SYP' ? 0 : 3);
          }
        } else {
          vchFxUserSetTarget = false;
          if (!vchFxUserSetAmount) amtEl.value = '';
        }
      } else if (source === 'rate') {
        if (rawRate <= 0) { updateVoucherFxDiffPreview(); return; }
        if (vchFxAnchor === 'target' && targetAmt > 0) {
          vchFxUserSetAmount = false;
          const outVal = curr === 'SYP' ? Math.round(targetAmt * rawRate) : Number((targetAmt / rawRate).toFixed(3));
          amtEl.value = formatNumForInput(outVal, curr === 'SYP' ? 0 : 3);
        } else if (amt > 0) {
          vchFxUserSetTarget = false;
          const targetVal = curr === 'SYP' ? Number((amt / rawRate).toFixed(3)) : Math.round(amt * rawRate);
          targetEl.value = formatNumForInput(targetVal, curr === 'SYP' ? 3 : 0);
        } else if (targetAmt > 0) {
          vchFxUserSetAmount = false;
          const outVal = curr === 'SYP' ? Math.round(targetAmt * rawRate) : Number((targetAmt / rawRate).toFixed(3));
          amtEl.value = formatNumForInput(outVal, curr === 'SYP' ? 0 : 3);
        }
      }
      updateVoucherFxDiffPreview();
    }

    async function submitVoucher() {
      const vType = document.getElementById('vch-type').value;
      const isFx = vType === 'exchange';
      const mode = isFx ? 'fx' : document.getElementById('vch-mode').value;
      const branchId = getActiveBranchId('vch-branch');
      if (!branchId) { toast('يرجى اختيار الفرع / الصندوق أولاً', 'error'); return; }
      const cleanVchNotes = validateAndGetVoucherNotes();
      if (!cleanVchNotes) return;

      // Branch A: Dual-currency customer receipt / customer payment (freight) / supplier payment via rpc_post_party_voucher
      if (!isFx && isVoucherPartyMode(mode)) {
        const party = getSelectedVchParty();
        if (!party) { toast('يرجى اختيار الزبون أو المورد أولاً', 'error'); return; }

        const paidSyp = parseFormattedNum(document.getElementById('vch-pay-syp')?.value);
        const paidUsd = parseFormattedNum(document.getElementById('vch-pay-usd')?.value);
        if (paidSyp <= 0 && paidUsd <= 0) {
          toast('يرجى إدخال مبلغ بالليرة أو بالدولار أو بكليهما', 'error');
          return;
        }

        const partyCurr = party.currency || 'SYP';
        const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
        const hasCross = (partyCurr === 'SYP' && paidUsd > 0) || (partyCurr === 'USD' && paidSyp > 0);
        const settledVal = parseFormattedNum(document.getElementById('vch-settled-amt')?.value);
        const dealRateInput = Number(document.getElementById('vch-deal-rate')?.value || 0);

        let effRate = sysRate;
        if (hasCross) {
          if (vchSettledManualMode) {
            if (partyCurr === 'SYP' && settledVal <= paidSyp) {
              toast('الصافي المنزّل بالليرة يجب أن يكون أكبر من مبلغ الليرة المدفوع لوجود دفعة بالدولار', 'error');
              return;
            }
            if (partyCurr === 'USD' && settledVal <= paidUsd) {
              toast('الصافي المنزّل بالدولار يجب أن يكون أكبر من مبلغ الدولار المدفوع لوجود دفعة بالليرة', 'error');
              return;
            }
            effRate = partyCurr === 'SYP' ? ((settledVal - paidSyp) / paidUsd) : (paidSyp / (settledVal - paidUsd));
          } else {
            if (!dealRateInput || dealRateInput <= 0) {
              toast('يرجى إدخال سعر الصرف المتفق عليه بشكل صحيح', 'error');
              return;
            }
            effRate = dealRateInput;
          }

          if (effRate < sysRate * 0.25 || effRate > sysRate * 4) {
            toast(`سعر الصرف الفعلي (${fmt(effRate, 2)}) بعيد جداً عن السعر الرسمي (${fmt(sysRate, 0)}) — يرجى تصحيح الأرقام`, 'error');
            return;
          }

          const pctDev = ((effRate - sysRate) / sysRate) * 100;
          if (Math.abs(pctDev) > FX_MAX_DEV_PCT) {
            if ((userProfile?.role || 'branch') !== 'admin') {
              toast(`سعر الصرف الفعلي يبتعد بنسبة ${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}% عن السعر الرسمي (الحد المسموح ±${FX_MAX_DEV_PCT}%)`, 'error');
              return;
            }
            const settledStr = partyCurr === 'SYP' ? `${fmt(settledVal, 0)} ل.س` : `$${fmt(settledVal, 3)}`;
            const ok = await uiConfirm(
              `سعر الصرف المتفق عليه (${fmt(effRate, 2)} ل.س) يبتعد بنسبة ${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}% عن السعر الرسمي (${fmt(sysRate, 0)} ل.س).
سيُنزَّل من حساب «${party.name}»: ${settledStr}.
هل أنت متأكد من صحة الأرقام وترحيل السند؟`,
              `⚠️ تنبيه حماية فرق الصرف (±${FX_MAX_DEV_PCT}%)`,
              'نعم، رحّل السند'
            );
            if (!ok) return;
          }
        }

        const rpcPartyVchType = resolvePartyVoucherRpcType(vType, mode);
        const discAmt = rpcPartyVchType === 'payment_customer' ? 0 : parseFormattedNum(document.getElementById('vch-discount-amt')?.value);
        if (discAmt < 0) { toast('قيمة الحسم لا يمكن أن تكون سالبة', 'error'); return; }

        if (submitLocks.vch) return;
        const btn = document.getElementById('btn-post-vch');
        if (!pendingVchReqId) pendingVchReqId = genClientReqId();
        submitLocks.vch = true;
        btn.disabled = true;
        try {
          const { data, error } = await sb.rpc('rpc_post_party_voucher', {
            p_branch_id: branchId,
            p_voucher_type: rpcPartyVchType,
            p_party_id: party.id,
            p_paid_syp: paidSyp,
            p_paid_usd: paidUsd,
            p_deal_rate: hasCross && !vchSettledManualMode ? effRate : null,
            p_settled_amount: hasCross && vchSettledManualMode ? settledVal : null,
            p_notes: cleanVchNotes,
            p_voucher_date: getLocalIsoDate(new Date().toISOString()),
            p_discount_amount: discAmt,
            p_client_request_id: pendingVchReqId
          });
          if (error) { toast('خطأ: ' + error.message, 'error'); return; }
          pendingVchReqId = null;

          const fxVal = Number(data?.fx_diff_usd || 0);
          const fxTag = Math.abs(fxVal) >= 0.001
            ? ` | فرق صرف: ${fxVal > 0 ? '+' : '-'}$${fmt(Math.abs(fxVal), 3)}`
            : '';
          toast(isNonAdminFriendlyUI() ? `تم تسجيل السند (${formatFriendlyDocNo(data?.doc_no)}) بنجاح!` : `تم ترحيل السند ${data?.doc_no || ''} وتوليد قيده المزدوج بنجاح!${fxTag}`, 'success');
          resetPartyDualVoucherFields();
          document.getElementById('vch-notes').value = '';
          vchNotesAutoFilled = false;
          renderVoucherQuickNotes();
          await refreshPartialData({ cash: true });
          fetchPartyBalances();
        } catch (err) {
          toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
        } finally {
          submitLocks.vch = false;
          btn.disabled = false;
        }
        return;
      }

      // Branch B: Accounts (Expense / Revenue) & FX Exchange via rpc_post_voucher
      const amt = parseFormattedNum(document.getElementById('vch-amount').value);
      if (!amt || amt <= 0) { toast('يرجى إدخال مبلغ صحيح', 'error'); return; }
      const vchCurr = document.getElementById('vch-currency').value;
      const officialRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      let fxRateToSend = Number(document.getElementById('vch-custom-rate').value || 0);
      if (isFx) {
        const tAmt = parseFormattedNum(document.getElementById('vch-target-amount').value);
        if (!tAmt || tAmt <= 0) { toast('يرجى إدخال المبلغ المقابل بشكل صحيح', 'error'); return; }
        const impliedRate = vchCurr === 'SYP' ? (amt / tAmt) : (tAmt / amt);
        if (!fxRateToSend || fxRateToSend <= 0 || Math.abs(impliedRate - fxRateToSend) > 0.5) {
          fxRateToSend = Number(impliedRate.toFixed(4));
        }
        if (!fxRateToSend || fxRateToSend <= 0) { toast('تعذّر احتساب سعر الصرف المنفّذ', 'error'); return; }
        if ((userProfile?.role || 'branch') !== 'admin') {
          const fxPctDev = ((fxRateToSend - officialRate) / officialRate) * 100;
          if (Math.abs(fxPctDev) > FX_MAX_DEV_PCT) {
            toast(`سعر الصرف المنفّذ (${fmt(fxRateToSend, 2)}) يبتعد بنسبة ${fxPctDev > 0 ? '+' : ''}${fxPctDev.toFixed(1)}% عن السعر الرسمي (الحد المسموح ±${FX_MAX_DEV_PCT}%)`, 'error');
            return;
          }
        }
        if (fxRateToSend < officialRate * 0.25 || fxRateToSend > officialRate * 4) {
          toast(`سعر الصرف المنفّذ (${fmt(fxRateToSend, 2)}) يبتعد كثيراً عن السعر الرسمي (${fmt(officialRate, 0)}) — راجع المبلغين`, 'error');
          return;
        }
      }

      const accountId = (!isFx && mode === 'account' && document.getElementById('vch-account').value) ? Number(document.getElementById('vch-account').value) : null;
      let rpcType = 'fx_exchange';
      let pTargetCurr = isFx ? (vchCurr === 'SYP' ? 'USD' : 'SYP') : null;
      let pTargetAmt = isFx ? parseFormattedNum(document.getElementById('vch-target-amount').value) : null;
      let pCustomRate = isFx ? fxRateToSend : null;

      if (!isFx) {
        if (!accountId) { toast('يرجى اختيار الحساب', 'error'); return; }
        rpcType = vType === 'receipt' ? 'revenue' : 'expense';
        const acc = getSelectedVchAccountObj();
        const accCurr = acc?.currency || null;
        if (accCurr && accCurr !== vchCurr) {
          const role = userProfile?.role || 'branch';
          const rateVal = Number(document.getElementById('v106-acc-fx-rate')?.value || 0);
          const targetVal = parseFormattedNum(document.getElementById('v106-acc-fx-target')?.value);
          let effRate = officialRate;
          let resolvedTargetAmt = 0;

          if (vchAccFxAnchor === 'target') {
            if (!targetVal || targetVal <= 0) {
              toast('يرجى إدخال المبلغ المنزّل على الحساب بشكل صحيح', 'error');
              return;
            }
            resolvedTargetAmt = accCurr === 'USD' ? Number(targetVal.toFixed(4)) : Number(targetVal.toFixed(2));
            effRate = vchCurr === 'SYP' ? (amt / resolvedTargetAmt) : (resolvedTargetAmt / amt);
            pTargetCurr = accCurr;
            pTargetAmt = resolvedTargetAmt;
            pCustomRate = null;
          } else {
            if (!rateVal || rateVal <= 0) {
              toast('يرجى إدخال سعر الصرف المنفّذ بشكل صحيح', 'error');
              return;
            }
            effRate = rateVal;
            resolvedTargetAmt = accCurr === 'USD' ? Number((amt / effRate).toFixed(4)) : Number((amt * effRate).toFixed(2));
            pTargetCurr = accCurr;
            pTargetAmt = null;
            pCustomRate = Number(effRate.toFixed(4));
          }

          if (!effRate || effRate <= 0 || effRate < officialRate * 0.25 || effRate > officialRate * 4) {
            toast(`سعر الصرف المنفّذ (${fmt(effRate, 2)}) بعيد جداً عن السعر الرسمي (${fmt(officialRate, 0)})`, 'error');
            return;
          }

          const pctDev = ((effRate - officialRate) / officialRate) * 100;
          if (Math.abs(pctDev) > FX_MAX_DEV_PCT) {
            if (role !== 'admin') {
              toast(`سعر الصرف المنفّذ يبتعد بنسبة ${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}% عن السعر الرسمي (الحد المسموح ±${FX_MAX_DEV_PCT}%)`, 'error');
              return;
            }
            const targetDisp = accCurr === 'USD' ? `$${fmt(resolvedTargetAmt, 3)}` : `${fmt(resolvedTargetAmt, 0)} ل.س`;
            const ok = await uiConfirm(
              `سعر الصرف المنفّذ (${fmt(effRate, 2)}) يبتعد بنسبة ${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}% عن السعر الرسمي (${fmt(officialRate, 0)}).\nسيُنزَّل على «${acc.name}»: ${targetDisp}.\nهل أنت متأكد من ترحيل السند؟`,
              `⚠️ تنبيه حماية فرق الصرف (±${FX_MAX_DEV_PCT}%)`,
              'نعم، رحّل السند'
            );
            if (!ok) return;
          }
        }
      }

      if (submitLocks.vch) return;
      const btn = document.getElementById('btn-post-vch');
      if (!pendingVchReqId) pendingVchReqId = genClientReqId();
      submitLocks.vch = true;
      btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_post_voucher', {
          p_branch_id: branchId,
          p_voucher_type: rpcType,
          p_party_id: null,
          p_account_id: accountId,
          p_currency: vchCurr,
          p_amount: amt,
          p_target_currency: pTargetCurr,
          p_target_amount: pTargetAmt,
          p_custom_rate: pCustomRate,
          p_notes: cleanVchNotes,
          p_voucher_date: getLocalIsoDate(new Date().toISOString()),
          p_client_request_id: pendingVchReqId
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        pendingVchReqId = null;
        toast(isNonAdminFriendlyUI() ? `تم تسجيل السند (${formatFriendlyDocNo(data?.doc_no)}) بنجاح!` : `تم ترحيل السند ${data?.doc_no || ''} وتوليد قيده المزدوج بنجاح!`, 'success');
        vchFxAnchor = 'amount';
        vchFxUserSetAmount = false;
        vchFxUserSetTarget = false;
        vchAccFxAnchor = 'rate';
        document.getElementById('vch-amount').value = '';
        document.getElementById('vch-target-amount').value = '';
        document.getElementById('vch-notes').value = '';
        vchNotesAutoFilled = false;
        syncVoucherAutoNotes(true);
        renderVoucherQuickNotes();
        const accTgtEl = document.getElementById('v106-acc-fx-target');
        if (accTgtEl) accTgtEl.value = '';
        updateVoucherFxDiffPreview();
        syncVoucherAccFxUI({ source: 'reset' });
        await refreshPartialData({ cash: true });
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.vch = false;
        btn.disabled = false;
      }
    }

    async function cancelVoucher(id, docNo) {
      const res = await uiPromptReversal(isNonAdminFriendlyUI() ? `هل تريد إلغاء السند (${docNo})؟ اكتب سبب الإلغاء:` : `إلغاء عكسي للسند ${docNo}. اكتب سبب الإلغاء:`, isNonAdminFriendlyUI() ? 'إلغاء السند' : 'إلغاء السند بالقيد العكسي');
      if (!res) return;
      const { error } = await sb.rpc('rpc_cancel_voucher', {
        p_voucher_id: id,
        p_reason: typeof res === 'string' ? res : res.reason,
        p_reversal_date: typeof res === 'string' ? null : res.date
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast(isNonAdminFriendlyUI() ? 'تم إلغاء السند وإعادة المبلغ بنجاح' : 'تم إلغاء السند بالقيد العكسي بنجاح', 'success');
      await refreshPartialData({ cash: true });
      if (!document.getElementById('cb-expenses')?.classList.contains('hidden')) fetchCashboxExpensesStatement(true);
      if (!document.getElementById('cb-statement')?.classList.contains('hidden')) fetchCashboxStatement();
    }

    function getDateRangePreset(mode) {
      const now = new Date();
      const today = getLocalIsoDate(now.toISOString());
      if (mode === 'today') return { from: today, to: today };
      if (mode === 'week') {
        const s = new Date(now); s.setDate(now.getDate() - 6);
        return { from: getLocalIsoDate(s.toISOString()), to: today };
      }
      if (mode === 'month') return { from: today.slice(0, 8) + '01', to: today };
      return { from: '', to: '' };
    }
    function setCashboxStatementRange(mode) {
      const r = getDateRangePreset(mode);
      document.getElementById('cb-st-date-from').value = r.from;
      document.getElementById('cb-st-date-to').value = r.to;
      markStmtPresetActive('cb-range-seg', mode);
      fetchCashboxStatement();
    }
    function renderCashboxStatement() { fetchCashboxStatement(); }

    async function fetchCashboxStatement() {
      const tbody = document.getElementById('vouchers-list-body');
      if (!tbody) return;
      const friendly = isNonAdminFriendlyUI();
      const brVal = userProfile.role === 'admin' ? (document.getElementById('cb-st-branch')?.value || 'all') : String(userProfile.branch_id);
      const curr = document.getElementById('cb-st-currency')?.value || 'SYP';
      const dateFrom = (document.getElementById('cb-st-date-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('cb-st-date-to')?.value || '').trim() || null;
      const dec = curr === 'SYP' ? 0 : 3;
      const unit = curr === 'SYP' ? 'ل.س' : '$';
      const currLbl = fmtFriendlyCurr(curr);

      const cbKey = `${brVal}|${curr}|${dateFrom || ''}|${dateTo || ''}`;
      const cbCached = screenCache.cashbox.get(cbKey);
      let data = null;
      if (cbCached && ((Date.now() - cbCached.ts) < SCREEN_CACHE_TTL_MS)) {
        data = cbCached.data;
      } else {
        if (!cbCached) tbody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">${friendly ? 'جاري تحميل كشف الصندوق...' : 'جاري تحميل كشف الصندوق من دفتر الأستاذ...'}</td></tr>`;
        const res = await sb.rpc('rpc_get_cashbox_statement', {
          p_branch_id: brVal === 'all' ? null : Number(brVal),
          p_currency: curr,
          p_date_from: dateFrom,
          p_date_to: dateTo
        });
        if (res.error) { toast('خطأ: ' + res.error.message, 'error'); return; }
        data = res.data;
        screenCache.cashbox.set(cbKey, { data, ts: Date.now() });
      }
      cachedCashboxStmt = { ...data, branchId: brVal === 'all' ? null : Number(brVal), scopeName: brVal === 'all' ? 'كافة الصناديق' : getBranchName(Number(brVal)), dateFrom, dateTo, dec, unit };

      document.getElementById('cb-st-opening-lbl').textContent = dateFrom ? `قبل ${dateFrom}` : 'رصيد سابق';
      document.getElementById('cb-st-opening').innerHTML = fmtAmtHtml(data.opening, curr, dec);
      const cbInEl = document.getElementById('cb-st-in-sum');
      const cbOutEl = document.getElementById('cb-st-out-sum');
      if (cbInEl) cbInEl.textContent = fmt(data.total_in, dec);
      if (cbOutEl) cbOutEl.textContent = fmt(data.total_out, dec);
      document.getElementById('cb-st-final-lbl').textContent = `الرصيد النهائي (${currLbl})`;
      document.getElementById('cb-st-final').innerHTML = fmtAmtHtml(data.ending, curr, dec);

      renderCashboxStatementTable();
    }

    function renderCashboxStatementTable() {
      const data = cachedCashboxStmt;
      if (!data) return;
      syncStmtSortButton('cashbox');
      const friendly = isNonAdminFriendlyUI();
      const dec = data.dec ?? (data.currency === 'SYP' ? 0 : 3);
      const showBrPrefix = !friendly && data.scopeName === 'كافة الصناديق';
      const displayRows = getSortedStatementRows(data.rows || [], 'cashbox');
      const cbUnit = data.unit || (data.currency === 'SYP' ? 'ل.س' : '$');
      renderCappedTableRows({
        tbodyId: 'vouchers-list-body',
        mobileFeedId: 'vouchers-mobile-feed',
        rows: displayRows,
        colspan: 8,
        emptyText: 'لا توجد حركات مسجلة في الفترة المحددة',
        expandKey: 'cashbox_stmt',
        newestFirst: stmtSortOrder.cashbox === 'desc',
        renderRow: r => {
          const cbHint = r.source_type === 'invoice' ? { isPurchaseReturn: Number(r.amt_in || 0) > 0 && Number(r.amt_out || 0) === 0 } : {};
          const docDisp = formatFriendlyDocNo(r.doc_no || r.journal_doc_no, r.source_type, r.memo, cbHint);
          const memoDisp = formatFriendlyMemo(r.memo, r.source_type, r.doc_no || r.journal_doc_no, 'cash', cbHint);
          const cancelLbl = friendly ? 'إلغاء' : 'إلغاء عكسي';
          return `
        <tr class="${showBrPrefix && r.branch_name ? 'tr-br-accent ' + getBranchColorClass(null, r.branch_name) : ''}">
          <td class="text-xs num">${formatDocDateTime(r.entry_date, r.created_at)}</td>
          <td class="${friendly ? 'font-bold text-xs' : 'num font-bold'}">${escapeHtmlText(docDisp)}</td>
          <td>${getCashboxSourceBadge(r)}</td>
          <td class="text-xs">${showBrPrefix && r.branch_name ? renderBranchBadge(null, r.branch_name) + ' ' : ''}${escapeHtmlText(memoDisp)}</td>
          <td class="num font-bold" style="color:#15803d;">${r.amt_in > 0 ? fmt(r.amt_in, dec) : '—'}</td>
          <td class="num font-bold" style="color:#b91c1c;">${r.amt_out > 0 ? fmt(r.amt_out, dec) : '—'}</td>
          <td class="num font-bold">${fmt(r.balance, dec)}</td>
          <td><div class="flex gap-1 flex-wrap">${r.voucher_id ? `<button type="button" class="btn-secondary btn-sm" onclick="openVoucherPdfById(${r.voucher_id})" title="إيصال PDF / واتساب">${uiIcon('file')} PDF</button>` : ''}${r.can_cancel_voucher ? `<button type="button" class="btn-danger btn-sm" data-doc="${escapeHtmlText(docDisp)}" onclick="cancelVoucher(${r.voucher_id}, this.dataset.doc)">${cancelLbl}</button>` : (!r.voucher_id ? '—' : '')}</div></td>
        </tr>`;
        },
        renderCard: r => {
          const cbHint = r.source_type === 'invoice' ? { isPurchaseReturn: Number(r.amt_in || 0) > 0 && Number(r.amt_out || 0) === 0 } : {};
          const docDisp = formatFriendlyDocNo(r.doc_no || r.journal_doc_no, r.source_type, r.memo, cbHint);
          const memoDisp = formatFriendlyMemo(r.memo, r.source_type, r.doc_no || r.journal_doc_no, 'cash', cbHint);
          const cancelLbl = friendly ? 'إلغاء' : 'إلغاء عكسي';
          const isIn = Number(r.amt_in || 0) > 0;
          const isOut = Number(r.amt_out || 0) > 0;
          const amtText = isIn
            ? `+${fmt(r.amt_in, dec)} ${cbUnit}`
            : (isOut ? `-${fmt(r.amt_out, dec)} ${cbUnit}` : '0');
          const amtCls = isIn ? 'is-credit' : (isOut ? 'is-debit' : '');
          const cardCls = isIn ? 'tx-credit' : (isOut ? 'tx-debit' : '');
          const amtLbl = isIn ? 'وارد' : (isOut ? 'صادر' : '');
          return `
            <div class="stmt-tx-card ${cardCls}">
              <div class="stmt-tx-top">
                <div class="stmt-tx-main">
                  <div class="stmt-tx-title">${escapeHtmlText(memoDisp)}</div>
                  <div class="stmt-tx-tags">
                    <span class="stmt-tx-doc">${escapeHtmlText(docDisp)}</span>
                    ${getCashboxSourceBadge(r)}
                    ${showBrPrefix && r.branch_name ? renderBranchBadge(null, r.branch_name) : ''}
                  </div>
                </div>
                <div class="stmt-tx-amt-col">
                  <span class="stmt-tx-amt num ${amtCls}">${amtText}</span>
                  ${amtLbl ? `<span class="stmt-tx-amt-lbl">${amtLbl}</span>` : ''}
                </div>
              </div>
              <div class="stmt-tx-foot">
                <span class="text-xs text-muted">${formatDocDateTime(r.entry_date, r.created_at)}</span>
                <div class="flex items-center gap-1">
                  <span class="stmt-tx-bal">الرصيد: <span class="num">${fmt(r.balance, dec)}</span> ${cbUnit}</span>
                  ${r.voucher_id ? `<button type="button" class="btn-secondary btn-sm" style="min-height:28px;padding:2px 8px;font-size:11px;" onclick="openVoucherPdfById(${r.voucher_id})" title="إيصال PDF / واتساب">📄 PDF</button>` : ''}
                  ${r.can_cancel_voucher ? `<button type="button" class="btn-danger btn-sm" style="min-height:28px;padding:2px 8px;font-size:11px;" data-doc="${escapeHtmlText(docDisp)}" onclick="cancelVoucher(${r.voucher_id}, this.dataset.doc)">${cancelLbl}</button>` : ''}
                </div>
              </div>
            </div>`;
        }
      });
    }

    function exportCashboxStatementPdf() {
      if (!cachedCashboxStmt || !(cachedCashboxStmt.rows || []).length) { toast('لا توجد حركات للتصدير', 'error'); return; }
      const d = cachedCashboxStmt;
      const friendly = isNonAdminFriendlyUI();
      const currLbl = fmtFriendlyCurr(d.currency);
      const showBranchCol = d.scopeName === 'كافة الصناديق';
      const pdfRows = getSortedStatementRows(d.rows, 'cashbox');
      const rowsHtml = pdfRows.map((r, i) => {
        const cbHint = r.source_type === 'invoice' ? { isPurchaseReturn: Number(r.amt_in || 0) > 0 && Number(r.amt_out || 0) === 0 } : {};
        const docDisp = formatFriendlyDocNo(r.doc_no || r.journal_doc_no, r.source_type, r.memo, cbHint);
        const memoDisp = formatFriendlyMemo(r.memo, r.source_type, r.doc_no || r.journal_doc_no, 'cash', cbHint);
        return `
        <tr>
          <td class="center num">${i + 1}</td>
          <td class="num">${escapeHtmlText(formatDocDateTime(r.entry_date, r.created_at, { html: false }))}</td>
          <td class="bold">${escapeHtmlText(docDisp)}</td>
          ${showBranchCol ? `<td>${escapeHtmlText(r.branch_name || '')}</td>` : ''}
          <td>${escapeHtmlText(memoDisp)}</td>
          <td class="num bold">${r.amt_in > 0 ? fmt(r.amt_in, d.dec) : '—'}</td>
          <td class="num bold">${r.amt_out > 0 ? fmt(r.amt_out, d.dec) : '—'}</td>
          <td class="num bold">${fmt(r.balance, d.dec)}</td>
        </tr>`;
      }).join('');
      const headers = showBranchCol
        ? ['#', 'التاريخ', 'المرجع', 'الفرع', 'البيان', 'وارد (+)', 'صادر (-)', 'الرصيد']
        : ['#', 'التاريخ', 'المرجع', 'البيان', 'وارد (+)', 'صادر (-)', 'الرصيد'];
      openStyledPrintPdf({
        reportTitle: `كشف حركة الصندوق (${currLbl})`,
        branchId: d.branchId || null,
        metaItems: [{ label: 'الصندوق', value: d.scopeName }, { label: 'العملة', value: currLbl }, { label: 'الترتيب', value: getStmtSortLabel('cashbox') }],
        summaryBoxes: [
          { label: 'الرصيد السابق', value: `${fmt(d.opening, d.dec)} ${d.unit}`, num: true },
          { label: 'وارد / صادر', value: `+${fmt(d.total_in, d.dec)} / -${fmt(d.total_out, d.dec)}` },
          { label: 'الرصيد النهائي', value: `${fmt(d.ending, d.dec)} ${d.unit}`, num: true, accent: true }
        ],
        headers,
        rowsHtml,
        footerNote: (friendly ? 'كشف حركة الصندوق — ' : 'كشف صندوق مطابق لدفتر الأستاذ — ') + getCompanyName()
      });
    }

    // =========================================================================
    // v122: CASHBOX EXPENSES STATEMENT (كشف مصاريف الصندوق المستقل)
    // =========================================================================
    function populateCashboxExpensesAccountFilter() {
      const sel = document.getElementById('cb-exp-account');
      if (!sel) return;
      const role = userProfile?.role;
      const brId = role === 'admin'
        ? (document.getElementById('cb-exp-branch')?.value || 'all')
        : String(userProfile?.branch_id || '');
      const prev = sel.value || 'all';
      const expAccs = (state.accounts || []).filter(a => {
        if (a.is_group || a.root_type !== 'expense') return false;
        if (role === 'admin') return true;
        if (role === 'branch') return a.allow_branch_user === true && (brId === 'all' || isBranchAllowedForAccount(a, Number(brId)));
        if (role === 'purchasing') return a.allow_purchasing_user === true;
        return false;
      }).sort((a, b) => String(a.code || '').localeCompare(String(b.code || '')));

      const friendly = isNonAdminFriendlyUI();
      sel.innerHTML = `<option value="all">كافة بنود المصاريف</option>` +
        expAccs.map(a => `<option value="${a.id}">${friendly ? escapeHtmlText(a.name) : `[${escapeHtmlText(a.code)}] ${escapeHtmlText(a.name)}`}</option>`).join('');
      if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
      else sel.value = 'all';
    }

    function setCashboxExpensesRange(mode) {
      const r = getDateRangePreset(mode);
      const fromEl = document.getElementById('cb-exp-date-from');
      const toEl = document.getElementById('cb-exp-date-to');
      if (fromEl) fromEl.value = r.from;
      if (toEl) toEl.value = r.to;
      markStmtPresetActive('cb-exp-range-seg', mode);
      fetchCashboxExpensesStatement();
    }

    function selectCashboxExpenseAccountChip(accountId) {
      const sel = document.getElementById('cb-exp-account');
      if (!sel) return;
      const targetVal = (accountId === 'all' || !accountId) ? 'all' : String(accountId);
      if (sel.value === targetVal && targetVal !== 'all') {
        sel.value = 'all';
      } else if ([...sel.options].some(o => o.value === targetVal)) {
        sel.value = targetVal;
      } else if (targetVal !== 'all') {
        const opt = document.createElement('option');
        opt.value = targetVal;
        const found = (cachedCashboxExpenses?.by_account || []).find(x => String(x.account_id) === targetVal);
        opt.textContent = found ? found.account_name : `#${targetVal}`;
        sel.appendChild(opt);
        sel.value = targetVal;
      }
      fetchCashboxExpensesStatement();
    }

    async function fetchCashboxExpensesStatement(force = false) {
      const tbody = document.getElementById('cb-exp-list-body');
      if (!tbody) return;
      const isAdmin = userProfile?.role === 'admin';
      const brVal = isAdmin ? (document.getElementById('cb-exp-branch')?.value || 'all') : String(userProfile?.branch_id || '');
      const accVal = document.getElementById('cb-exp-account')?.value || 'all';
      const curr = document.getElementById('cb-exp-currency')?.value || 'all';
      const dateFrom = (document.getElementById('cb-exp-date-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('cb-exp-date-to')?.value || '').trim() || null;

      const cacheKey = `${brVal}|${accVal}|${curr}|${dateFrom || ''}|${dateTo || ''}`;
      const cached = screenCache.expenses.get(cacheKey);
      let data = null;
      if (!force && cached && ((Date.now() - cached.ts) < SCREEN_CACHE_TTL_MS)) {
        data = cached.data;
      } else {
        if (!cached) {
          tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">جاري تحميل كشف المصاريف...</td></tr>`;
          const feed = document.getElementById('cb-exp-mobile-feed');
          if (feed) feed.innerHTML = `<div class="stmt-feed-empty">جاري تحميل كشف المصاريف...</div>`;
        }
        const res = await sb.rpc('rpc_get_cashbox_expenses_statement', {
          p_branch_id: brVal === 'all' ? null : Number(brVal),
          p_account_id: accVal === 'all' ? null : Number(accVal),
          p_currency: curr,
          p_date_from: dateFrom,
          p_date_to: dateTo
        });
        if (res.error) {
          toast('خطأ في كشف المصاريف: ' + res.error.message, 'error');
          return;
        }
        data = res.data || { count: 0, total_syp: 0, total_usd: 0, by_account: [], rows: [] };
        screenCache.expenses.set(cacheKey, { data, ts: Date.now() });
      }

      const scopeName = brVal === 'all' ? 'كافة الصناديق' : getBranchName(Number(brVal));
      const accSel = document.getElementById('cb-exp-account');
      const accLabel = (accVal !== 'all' && accSel?.selectedOptions?.[0]) ? accSel.selectedOptions[0].textContent.trim() : 'كافة بنود المصاريف';
      cachedCashboxExpenses = {
        ...data,
        branchVal: brVal,
        accountVal: accVal,
        accountLabel: accLabel,
        currency: curr,
        dateFrom,
        dateTo,
        scopeName
      };
      renderCashboxExpensesTable();
    }

    function getFilteredCashboxExpenseRows() {
      const rows = cachedCashboxExpenses?.rows || [];
      const rawQ = (document.getElementById('cb-exp-search')?.value || '').trim();
      if (!rawQ) return rows;
      const q = normalizeSelectSearchText(rawQ);
      return rows.filter(r => {
        const hay = normalizeSelectSearchText(`${r.doc_no || ''} ${r.account_name || ''} ${r.account_code || ''} ${r.notes || ''} ${r.branch_name || ''}`);
        return hay.includes(q);
      });
    }

    function renderCashboxExpensesTable() {
      const data = cachedCashboxExpenses;
      if (!data) return;
      syncStmtSortButton('expenses');
      const friendly = isNonAdminFriendlyUI();
      const showBranchCol = !friendly && data.scopeName === 'كافة الصناديق';
      document.getElementById('cb-exp-th-br')?.classList.toggle('hidden', !showBranchCol);

      const filtered = getFilteredCashboxExpenseRows();
      const totSyp = filtered.filter(r => r.currency === 'SYP').reduce((s, r) => s + Number(r.amount || 0), 0);
      const totUsd = filtered.filter(r => r.currency === 'USD').reduce((s, r) => s + Number(r.amount || 0), 0);

      // Compute breakdown by account from filtered rows so search updates chips & counts live
      const byAccMap = new Map();
      filtered.forEach(r => {
        const key = String(r.account_id || r.account_name || 'other');
        if (!byAccMap.has(key)) {
          byAccMap.set(key, {
            account_id: r.account_id,
            account_code: r.account_code || '',
            account_name: r.account_name || 'مصروف عام',
            count: 0,
            total_syp: 0,
            total_usd: 0,
            total_usd_eq: 0
          });
        }
        const g = byAccMap.get(key);
        g.count += 1;
        if (r.currency === 'USD') {
          g.total_usd += Number(r.amount || 0);
          g.total_usd_eq += Number(r.amount || 0);
        } else {
          g.total_syp += Number(r.amount || 0);
          g.total_usd_eq += Number(r.amount || 0) / Math.max(1, Number(r.exchange_rate || 15000));
        }
      });
      const byAccList = Array.from(byAccMap.values()).sort((a, b) => b.total_usd_eq - a.total_usd_eq || arAlphaCompare(a.account_name, b.account_name));

      const sypEl = document.getElementById('cb-exp-tot-syp');
      const usdEl = document.getElementById('cb-exp-tot-usd');
      const cntEl = document.getElementById('cb-exp-count');
      const accCntEl = document.getElementById('cb-exp-acc-count');
      if (sypEl) sypEl.innerHTML = fmtSypHtml(Math.round(totSyp), 0);
      if (usdEl) usdEl.textContent = `$${fmt(totUsd, 3)}`;
      if (cntEl) cntEl.textContent = fmt(filtered.length, 0);
      if (accCntEl) accCntEl.textContent = fmt(byAccList.length, 0);

      // Render interactive breakdown chips
      const bdWrap = document.getElementById('cb-exp-breakdown-wrap');
      const bdChips = document.getElementById('cb-exp-breakdown-chips');
      const clrAccBtn = document.getElementById('btn-cb-exp-clear-acc');
      if (clrAccBtn) clrAccBtn.classList.toggle('hidden', data.accountVal === 'all');
      if (bdWrap && bdChips) {
        if (!byAccList.length) {
          bdWrap.classList.add('hidden');
          bdChips.innerHTML = '';
        } else {
          bdWrap.classList.remove('hidden');
          bdChips.innerHTML = byAccList.map(g => {
            const parts = [];
            if (g.total_syp > 0) parts.push(fmtSypText(Math.round(g.total_syp), 0));
            if (g.total_usd > 0) parts.push(`$${fmt(g.total_usd, 3)}`);
            const isAct = data.accountVal !== 'all' && String(g.account_id) === String(data.accountVal);
            return `<button type="button" class="cb-exp-chip ${isAct ? 'is-active' : ''}" onclick="selectCashboxExpenseAccountChip('${g.account_id || 'all'}')">
              <span class="cb-exp-chip-name">${escapeHtmlText(g.account_name)} <span class="num" style="opacity:0.75;">(${g.count})</span></span>
              <span class="cb-exp-chip-val">${escapeHtmlText(parts.join(' + ') || '0')}</span>
            </button>`;
          }).join('');
        }
      }

      const displayRows = getSortedStatementRows(filtered, 'expenses');
      const cancelLbl = friendly ? 'إلغاء' : 'إلغاء عكسي';

      renderCappedTableRows({
        tbodyId: 'cb-exp-list-body',
        mobileFeedId: 'cb-exp-mobile-feed',
        rows: displayRows,
        colspan: 7,
        emptyText: 'لا توجد مصاريف مسجّلة من الصندوق في الفترة المحددة',
        expandKey: 'cashbox_expenses_stmt',
        newestFirst: stmtSortOrder.expenses === 'desc',
        renderRow: r => {
          const docDisp = formatFriendlyDocNo(r.doc_no, 'voucher', r.notes);
          const dec = r.currency === 'SYP' ? 0 : 3;
          const accDisp = friendly ? r.account_name : `[${r.account_code}] ${r.account_name}`;
          const amtHtml = r.currency === 'SYP' ? fmtSypHtml(r.amount, 0) : fmtUsdHtml(r.amount, 3);
          return `
            <tr class="${showBranchCol && r.branch_name ? 'tr-br-accent ' + getBranchColorClass(r.branch_id, r.branch_name) : ''}">
              <td class="text-xs num">${formatDocDateTime(r.voucher_date, r.created_at)}</td>
              <td class="${friendly ? 'font-bold text-xs' : 'num font-bold'}">${escapeHtmlText(docDisp)}</td>
              <td class="${showBranchCol ? '' : 'hidden'}">${renderBranchBadge(r.branch_id, r.branch_name)}</td>
              <td><span class="badge badge-danger">${escapeHtmlText(accDisp)}</span></td>
              <td class="text-xs">${escapeHtmlText(r.notes || '-')}</td>
              <td class="font-bold" style="color:#b91c1c;">${amtHtml}</td>
              <td>
                <div class="flex gap-1 flex-wrap">
                  <button type="button" class="btn-secondary btn-sm" onclick="openVoucherPdfById(${r.voucher_id})" title="إيصال PDF / واتساب">${uiIcon('pdf')} PDF</button>
                  ${r.can_cancel_voucher ? `<button type="button" class="btn-danger btn-sm" data-doc="${escapeHtmlText(docDisp)}" onclick="cancelVoucher(${r.voucher_id}, this.dataset.doc)">${cancelLbl}</button>` : ''}
                </div>
              </td>
            </tr>`;
        },
        renderCard: r => {
          const docDisp = formatFriendlyDocNo(r.doc_no, 'voucher', r.notes);
          const accDisp = friendly ? r.account_name : `[${r.account_code}] ${r.account_name}`;
          const amtText = r.currency === 'SYP' ? `-${fmt(r.amount, 0)} ل.س` : `-$${fmt(r.amount, 3)}`;
          return `
            <div class="stmt-tx-card tx-debit">
              <div class="stmt-tx-top">
                <div class="stmt-tx-main">
                  <div class="stmt-tx-title">${escapeHtmlText(r.notes || r.account_name || '-')}</div>
                  <div class="stmt-tx-tags">
                    <span class="stmt-tx-doc">${escapeHtmlText(docDisp)}</span>
                    <span class="badge badge-danger">${escapeHtmlText(accDisp)}</span>
                    ${showBranchCol && r.branch_name ? renderBranchBadge(r.branch_id, r.branch_name) : ''}
                  </div>
                </div>
                <div class="stmt-tx-amt-col">
                  <span class="stmt-tx-amt num is-debit">${amtText}</span>
                  <span class="stmt-tx-amt-lbl">مصروف</span>
                </div>
              </div>
              <div class="stmt-tx-foot">
                <span class="text-xs text-muted">${formatDocDateTime(r.voucher_date, r.created_at)}</span>
                <div class="flex items-center gap-1">
                  <button type="button" class="btn-secondary btn-sm" style="min-height:30px;padding:2px 9px;font-size:11.5px;" onclick="openVoucherPdfById(${r.voucher_id})">${uiIcon('pdf')} إيصال</button>
                  ${r.can_cancel_voucher ? `<button type="button" class="btn-danger btn-sm" style="min-height:30px;padding:2px 9px;font-size:11.5px;" data-doc="${escapeHtmlText(docDisp)}" onclick="cancelVoucher(${r.voucher_id}, this.dataset.doc)">${cancelLbl}</button>` : ''}
                </div>
              </div>
            </div>`;
        }
      });
    }

    function exportCashboxExpensesPdf() {
      const d = cachedCashboxExpenses;
      if (!d) { toast('لا توجد بيانات للتصدير', 'info'); return; }
      const filtered = getFilteredCashboxExpenseRows();
      if (!filtered.length) { toast('لا توجد مصاريف في الفترة المحددة للتصدير', 'info'); return; }

      const friendly = isNonAdminFriendlyUI();
      const showBranchCol = !friendly && d.scopeName === 'كافة الصناديق';
      const pdfRows = getSortedStatementRows(filtered, 'expenses');
      const totSyp = filtered.filter(r => r.currency === 'SYP').reduce((s, r) => s + Number(r.amount || 0), 0);
      const totUsd = filtered.filter(r => r.currency === 'USD').reduce((s, r) => s + Number(r.amount || 0), 0);

      // Summary by expense account
      const byAccMap = new Map();
      filtered.forEach(r => {
        const key = String(r.account_id || r.account_name || 'other');
        if (!byAccMap.has(key)) {
          byAccMap.set(key, { name: r.account_name || 'مصروف عام', count: 0, syp: 0, usd: 0 });
        }
        const g = byAccMap.get(key);
        g.count += 1;
        if (r.currency === 'USD') g.usd += Number(r.amount || 0);
        else g.syp += Number(r.amount || 0);
      });
      const accGroups = Array.from(byAccMap.values()).sort((a, b) => (b.syp - a.syp) || (b.usd - a.usd));

      let summaryTableHtml = '';
      if (accGroups.length > 1) {
        const grpRows = accGroups.map((g, i) => `
          <tr>
            <td class="center num">${i + 1}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(g.name)}</td>
            <td class="center num">${g.count}</td>
            <td class="num bold">${g.syp > 0 ? fmtSypText(Math.round(g.syp), 0) : '—'}</td>
            <td class="num bold">${g.usd > 0 ? `$${fmt(g.usd, 3)}` : '—'}</td>
          </tr>`).join('');
        summaryTableHtml = `
          <div style="font-size:12px;font-weight:800;color:#0f4c46;margin:4px 0 5px;">ملخص المصاريف حسب البند</div>
          <table style="margin-bottom:12px;">
            <thead><tr><th style="width:36px;">#</th><th>بند المصروف</th><th style="width:70px;">العدد</th><th>الإجمالي (ل.س)</th><th>الإجمالي ($)</th></tr></thead>
            <tbody>${grpRows}</tbody>
          </table>
          <div style="font-size:12px;font-weight:800;color:#0f4c46;margin:4px 0 5px;">تفصيل سندات المصاريف</div>`;
      }

      const detailHeaders = showBranchCol
        ? ['#', 'التاريخ والوقت', 'المرجع', 'الفرع', 'بند المصروف', 'البيان', 'المبلغ']
        : ['#', 'التاريخ والوقت', 'المرجع', 'بند المصروف', 'البيان', 'المبلغ'];

      const detailRowsHtml = pdfRows.map((r, i) => {
        const docDisp = formatFriendlyDocNo(r.doc_no, 'voucher', r.notes);
        const amtDisp = r.currency === 'SYP' ? fmtSypHtml(r.amount, 0) : fmtUsdHtml(r.amount, 3);
        return `
          <tr>
            <td class="center num">${i + 1}</td>
            <td class="num">${escapeHtmlText(formatDocDateTime(r.voucher_date, r.created_at, { html: false }))}</td>
            <td class="bold">${escapeHtmlText(docDisp)}</td>
            ${showBranchCol ? `<td>${escapeHtmlText(r.branch_name || '')}</td>` : ''}
            <td class="bold">${escapeHtmlText(r.account_name || '-')}</td>
            <td style="text-align:right;">${escapeHtmlText(r.notes || '-')}</td>
            <td class="bold" style="color:#991b1b;">${amtDisp}</td>
          </tr>`;
      }).join('');

      const fullBodyHtml = `
        ${summaryTableHtml}
        <table>
          <thead><tr>${detailHeaders.map(h => `<th>${escapeHtmlText(h)}</th>`).join('')}</tr></thead>
          <tbody>${detailRowsHtml}</tbody>
        </table>`;

      const summaryBoxes = [
        { label: 'عدد سندات المصاريف', value: fmt(filtered.length, 0), num: true },
        { label: 'إجمالي المصاريف (ل.س)', value: fmtSypText(Math.round(totSyp), 0), accent: totSyp > 0 },
        { label: 'إجمالي المصاريف ($ USD)', value: `$${fmt(totUsd, 3)}`, num: true, accent: totUsd > 0 && totSyp === 0 }
      ];

      const currLbl = d.currency === 'all' ? 'الكل (ل.س + $)' : fmtFriendlyCurr(d.currency);
      openStyledPrintPdf({
        reportTitle: 'كشف مصاريف الصندوق',
        branchId: d.branchVal === 'all' ? null : Number(d.branchVal),
        metaItems: [
          { label: 'الصندوق', value: d.scopeName },
          { label: 'الفترة', value: `${d.dateFrom || 'البداية'} ← ${d.dateTo || 'اليوم'}` },
          { label: 'البند', value: d.accountLabel || 'كافة بنود المصاريف' },
          { label: 'العملة', value: currLbl },
          { label: 'الترتيب', value: getStmtSortLabel('expenses') }
        ],
        summaryBoxes,
        customBodyHtml: fullBodyHtml,
        footerNote: 'كشف مصاريف الصندوق — ' + getCompanyName()
      });
    }

    async function submitCashTransfer() {
      if (submitLocks.cashTrf) return;
      const fromBr = Number(document.getElementById('trf-cash-from').value);
      const toBr = Number(document.getElementById('trf-cash-to').value);
      const curr = document.getElementById('trf-cash-currency').value;
      const amt = parseFormattedNum(document.getElementById('trf-cash-amount').value);
      if (!fromBr || !toBr) { toast('يرجى اختيار المرسل والمستلم', 'error'); return; }
      if (fromBr === toBr) { toast('لا يمكن التحويل إلى نفس الصندوق', 'error'); return; }
      if (!amt || amt <= 0) { toast('أدخل مبلغاً صحيحاً', 'error'); return; }
      const btn = document.getElementById('btn-post-cash-trf');
      if (!pendingCashTrfReqId) pendingCashTrfReqId = genClientReqId();
      submitLocks.cashTrf = true;
      if (btn) btn.disabled = true;
      try {
        const { error } = await sb.rpc('rpc_send_transfer', {
          p_from_branch_id: fromBr, p_to_branch_id: toBr, p_transfer_type: 'cash',
          p_currency: curr, p_amount: amt, p_notes: document.getElementById('trf-cash-notes').value.trim() || null,
          p_items: [], p_client_request_id: pendingCashTrfReqId
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        pendingCashTrfReqId = null;
        toast(isNonAdminFriendlyUI() ? 'تم إرسال التحويل النقدي بنجاح (بانتظار الاستلام)' : 'تم إرسال التحويل النقدي (حساب 11300 نقدية بالطريق)', 'success');
        document.getElementById('trf-cash-amount').value = '';
        document.getElementById('trf-cash-notes').value = '';
        await refreshPartialData({ cash: true, transfers: true });
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.cashTrf = false;
        if (btn) btn.disabled = false;
      }
    }

    // =========================================================================
    // 3. WAREHOUSE, STOCK AS OF, ITEM MOVEMENT, MFG, TRANSFERS & ADJUSTMENTS
    // =========================================================================
    function onInventoryDateChange() { fetchStockReport(); }
    function renderItemsTable() { fetchStockReport(); }

    async function fetchStockReport() {
      const tbody = document.getElementById('items-list-body');
      if (!tbody) return;
      const canManage = userProfile.role === 'admin' || userProfile.role === 'purchasing';
      const canSeeAllWh = canViewAllStock();
      const dateVal = document.getElementById('inv-report-date')?.value || getLocalIsoDate(new Date().toISOString());
      const whVal = canSeeAllWh ? (document.getElementById('inv-report-warehouse')?.value || 'all') : String(userProfile.branch_id);
      const catVal = document.getElementById('inv-report-category')?.value || 'all';
      const q = (document.getElementById('items-table-search')?.value || '').trim().toLowerCase();

      const { data, error } = await sb.rpc('rpc_get_stock_as_of', {
        p_as_of_date: dateVal,
        p_branch_id: whVal === 'all' ? null : Number(whVal),
        p_category_id: catVal === 'all' ? null : Number(catVal)
      });
      if (error) { toast('خطأ في جلب الجرد: ' + error.message, 'error'); return; }
      cachedStockAsOf = data;

      const typeBadges = { commercial: '<span class="badge badge-info">تجارية</span>', raw: '<span class="badge badge-warning">أولية</span>', manufactured: '<span class="badge badge-success">مُصنّع</span>' };
      const rows = (data.rows || []).filter(r => {
        if (q && !r.name.toLowerCase().includes(q) && !(r.category_name || '').toLowerCase().includes(q)) return false;
        if (whVal !== 'all' && Number(r.qty || 0) <= 0) return false;
        return true;
      });
      lastFilteredStockRows = rows;

      tbody.innerHTML = rows.map(r => {
        const pRet = getItemEffectivePrices(r, 'retail');
        const pWh = getItemEffectivePrices(r, 'wholesale');
        const currBadge = r.item_type === 'raw' ? '<span class="badge badge-gray">-</span>' : (r.price_currency === 'SYP' ? '<span class="badge badge-warning">🔒 ل.س ثابت</span>' : '<span class="badge badge-info">💲 جملة $ / مفرق ل.س</span>');
        const retCell = r.item_type === 'raw' ? '—' : `<div class="font-bold">${fmtSypHtml(pRet.syp, 0)}</div><div class="text-xs text-muted num">$${fmt(pRet.usd, 3)}</div>`;
        const whCell = r.item_type === 'raw' ? '—' : `<div class="font-bold" style="color:#b45309;">${fmtSypHtml(pWh.syp, 0)}</div><div class="text-xs text-muted num">$${fmt(pWh.usd, 3)}</div>`;
        return `
          <tr style="cursor:pointer;" onclick="openItemMovementPanel(${r.item_id})">
            <td class="item-name-cell"><span class="item-name-pill">${escapeHtmlText(r.name)}</span></td>
            <td>${typeBadges[r.item_type] || r.item_type}</td>
            <td>${r.category_name}</td>
            <td class="num admin-or-purch">${r.avg_cost_usd !== null ? '$' + fmt(r.avg_cost_usd, 4) : '—'}</td>
            <td>${currBadge}</td>
            <td>${retCell}</td>
            <td>${whCell}</td>
            <td class="num font-bold">${fmt(r.qty, 3)}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة</td></tr>`;
      document.querySelectorAll('#items-list-body .admin-or-purch').forEach(el => el.classList.toggle('hidden', !canManage));
    }

    function exportStockReportPdf() {
      if (!lastFilteredStockRows.length) { toast('لا توجد مواد للتصدير', 'error'); return; }
      const canManage = userProfile.role === 'admin' || userProfile.role === 'purchasing';
      const dateVal = document.getElementById('inv-report-date')?.value || getLocalIsoDate(new Date().toISOString());
      const headers = canManage
        ? ['#', 'المادة', 'الصنف', 'الوحدة', 'المتوسط ($)', 'مفرق (ل.س)', 'جملة (ل.س)', 'الكمية', 'القيمة ($)']
        : ['#', 'المادة', 'الصنف', 'الوحدة', 'مفرق (ل.س)', 'جملة (ل.س)', 'الكمية'];
      const rowsHtml = lastFilteredStockRows.map((r, i) => {
        const pRet = getItemEffectivePrices(r, 'retail');
        const pWh = getItemEffectivePrices(r, 'wholesale');
        if (canManage) {
          return `<tr><td class="center num">${i + 1}</td><td class="bold">${escapeHtmlText(r.name)}</td><td>${escapeHtmlText(r.category_name)}</td><td>${escapeHtmlText(r.unit_name)}</td><td class="num">$${fmt(r.avg_cost_usd, 4)}</td><td class="num bold">${fmt(pRet.syp, 0)}</td><td class="num bold">${fmt(pWh.syp, 0)}</td><td class="num bold">${fmt(r.qty, 3)}</td><td class="num bold">$${fmt(r.value_usd, 3)}</td></tr>`;
        }
        return `<tr><td class="center num">${i + 1}</td><td class="bold">${escapeHtmlText(r.name)}</td><td>${escapeHtmlText(r.category_name)}</td><td>${escapeHtmlText(r.unit_name)}</td><td class="num bold">${fmt(pRet.syp, 0)}</td><td class="num bold">${fmt(pWh.syp, 0)}</td><td class="num bold">${fmt(r.qty, 3)}</td></tr>`;
      }).join('');
      const totVal = cachedStockAsOf?.total_value_usd;
      const stockWhVal = canViewAllStock() ? (document.getElementById('inv-report-warehouse')?.value || 'all') : String(userProfile.branch_id);
      openStyledPrintPdf({
        reportTitle: `تقرير جرد المخزون التاريخي حتى ${dateVal}`,
        branchId: stockWhVal === 'all' ? null : Number(stockWhVal),
        metaItems: [
          { label: 'المستودع', value: canManage ? ((document.getElementById('inv-report-warehouse')?.value || 'all') === 'all' ? 'كافة المستودعات' : getBranchName(Number(document.getElementById('inv-report-warehouse').value))) : getBranchName(userProfile.branch_id) },
          { label: 'تاريخ الجرد', value: dateVal },
          { label: 'سعر الصرف', value: `${fmt(state.settings.exchange_rate, 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: 'عدد المواد', value: fmt(lastFilteredStockRows.length, 0), num: true },
          ...(canManage && totVal !== null ? [{ label: 'إجمالي قيمة المخزون ($)', value: `$${fmt(totVal, 3)}`, num: true, accent: true }] : [])
        ],
        headers, rowsHtml,
        footerNote: 'تقرير جرد مخزون صادر عن ' + getCompanyName()
      });
    }

    // =========================================================================
    // BRANCH MIN STOCK SETTINGS & LOW STOCK REPORT
    // =========================================================================
    function renderBranchMinItemsTable() {
      const tbody = document.getElementById('br-min-items-body');
      if (!tbody || userProfile?.role !== 'branch') return;
      const brId = userProfile.branch_id;
      const q = (document.getElementById('br-min-search')?.value || '').trim().toLowerCase();
      const catVal = document.getElementById('br-min-category')?.value || 'all';
      const fMode = document.getElementById('br-min-filter')?.value || 'all';
      const catMap = new Map(state.categories.map(c => [Number(c.id), c.name]));
      const unitMap = new Map(state.units.map(u => [Number(u.id), u.name]));

      const list = state.items.filter(it => {
        if (!it.is_active) return false;
        if (catVal !== 'all' && String(it.category_id) !== String(catVal)) return false;
        const catName = catMap.get(Number(it.category_id)) || '';
        if (q && !it.name.toLowerCase().includes(q) && !catName.toLowerCase().includes(q)) return false;
        const minQ = getBranchMinQty(brId, it.id);
        const curQ = getStockQty(brId, it.id);
        if (fMode === 'configured' && minQ <= 0) return false;
        if (fMode === 'low' && !(minQ > 0 && curQ <= minQ)) return false;
        return true;
      });

      tbody.innerHTML = list.map(it => {
        const curQ = getStockQty(brId, it.id);
        const minQ = getBranchMinQty(brId, it.id);
        const catName = catMap.get(Number(it.category_id)) || '-';
        const unitName = unitMap.get(Number(it.unit_id)) || '-';
        let stBadge = '<span class="badge badge-gray">غير مفعّل</span>';
        if (minQ > 0) {
          if (curQ <= 0) stBadge = '<span class="badge badge-danger">نفد</span>';
          else if (curQ <= minQ) stBadge = '<span class="badge badge-warning">منخفض</span>';
          else stBadge = '<span class="badge badge-success">آمن ✓</span>';
        }
        return `
          <tr>
            <td class="item-name-cell"><span class="item-name-pill">${escapeHtmlText(it.name)}</span></td>
            <td>${escapeHtmlText(catName)}</td>
            <td>${escapeHtmlText(unitName)}</td>
            <td class="num font-bold" style="${minQ > 0 && curQ <= minQ ? 'color:#b91c1c;' : ''}">${fmt(curQ, 3)}</td>
            <td>
              <input type="number" id="br-min-in-${it.id}" value="${minQ > 0 ? minQ : ''}" placeholder="0" step="any" min="0"
                style="min-height:36px;padding:4px 8px;font-size:13.5px;width:96px;display:inline-block;" dir="ltr" />
            </td>
            <td>${stBadge}</td>
            <td>
              <button type="button" class="btn-primary btn-sm" id="btn-save-min-${it.id}" onclick="saveBranchMinStock(${it.id})">${uiIcon('save')} حفظ</button>
            </td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة</td></tr>`;
    }

    async function saveBranchMinStock(itemId) {
      if (userProfile?.role !== 'branch') {
        toast('تحديد الحد الأدنى متاح لنقاط البيع (الفروع) فقط', 'error');
        return;
      }
      const inputEl = document.getElementById(`br-min-in-${itemId}`);
      const btn = document.getElementById(`btn-save-min-${itemId}`);
      const rawVal = inputEl ? inputEl.value.trim() : '';
      const minVal = rawVal === '' ? 0 : Number(rawVal);
      if (!Number.isFinite(minVal) || minVal < 0) {
        toast('يرجى إدخال قيمة صحيحة (0 أو أكبر)', 'error');
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = '...'; }
      try {
        const { data, error } = await sb.rpc('rpc_set_branch_min_stock', {
          p_item_id: Number(itemId),
          p_min_qty: minVal
        });
        if (error) {
          toast('خطأ في الحفظ: ' + error.message, 'error');
          return;
        }
        // Update local state.branchStock immediately
        const brId = userProfile.branch_id;
        const existing = state.branchStock.find(s => Number(s.branch_id) === Number(brId) && Number(s.item_id) === Number(itemId));
        if (existing) {
          existing.min_qty = Number(data?.min_qty ?? minVal);
        } else {
          state.branchStock.push({ branch_id: brId, item_id: Number(itemId), qty: 0, avg_cost_usd: 0, min_qty: Number(data?.min_qty ?? minVal) });
        }
        updateLowStockAlertBadges();
        renderBranchMinItemsTable();
        const itName = getItemName(itemId);
        toast(minVal > 0 ? `تم حفظ الحد الأدنى للمادة «${itName}» (${fmt(minVal, 3)})` : `تم إلغاء الحد الأدنى للمادة «${itName}»`, 'success');
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = `${uiIcon('save')} حفظ`; }
      }
    }

    async function fetchLowStockReport() {
      const tbody = document.getElementById('low-stock-list-body');
      if (!tbody) return;
      const canFilterAll = canViewAllStock();
      const whVal = canFilterAll ? (document.getElementById('low-stock-warehouse')?.value || 'all') : String(userProfile?.branch_id || '');
      const pBranchId = (canFilterAll && whVal === 'all') ? null : Number(whVal);

      tbody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">جاري فحص المواد المنخفضة...</td></tr>`;
      const [rpcRes, stockRes] = await Promise.all([
        sb.rpc('rpc_get_low_stock_report', { p_branch_id: pBranchId }),
        canFilterAll ? fetchAllRows(() => sb.from('branch_stock').select(BRANCH_STOCK_SAFE_COLS).order('branch_id').order('item_id')) : Promise.resolve({ data: null })
      ]);
      if (stockRes?.data) state.branchStock = stockRes.data;

      const { data, error } = rpcRes;
      if (error) {
        const fallbackRows = computeLowStockRowsFromState(pBranchId);
        cachedLowStockReport = {
          mode: pBranchId === null ? 'company' : 'branch',
          rows: fallbackRows,
          count: fallbackRows.length,
          out_count: fallbackRows.filter(r => r.severity === 'out').length,
          purchase_count: fallbackRows.filter(r => r.action_type === 'purchase').length,
          transfer_count: fallbackRows.filter(r => r.action_type === 'transfer').length
        };
        if (!String(error.message || '').includes('rpc_get_low_stock_report')) {
          toast('خطأ في جلب تقرير المواد المنخفضة: ' + error.message, 'error');
        }
      } else {
        cachedLowStockReport = data || { mode: pBranchId === null ? 'company' : 'branch', rows: [], count: 0, out_count: 0 };
        if (pBranchId === null || !canFilterAll) {
          updateLowStockAlertBadges(Number(cachedLowStockReport.count || 0));
        }
      }
      renderLowStockTable();
    }

    function formatLowActionText(r, isCompanyMode, canFilterAll) {
      const isOut = r.severity === 'out' || Number(r.qty) <= 0;
      if (!canFilterAll) return isOut ? 'نفدت' : 'منخفضة';
      if (isCompanyMode) {
        if (isOut) return 'نفدت من الشركة • شراء عاجل';
        if (r.action_type === 'purchase') return 'طلب شراء (تحت حد الشركة)';
        return 'تحويل داخلي (رصيد الشركة كافٍ)';
      }
      if (r.action_type === 'transfer') return isOut ? 'نفدت بالفرع • تحويل داخلي' : 'تحويل داخلي';
      return isOut ? 'نفدت بالفرع • طلب شراء' : 'طلب شراء';
    }

    // Build crisp per-branch rows (net shortage & net available surplus above min_qty) for UI, PDF & Excel
    function getLowStockBranchBreakdown(itemId, isCompanyMode, excludeBranchId = null) {
      const activeWhMap = new Map(state.branches.filter(b => b.is_active && b.is_warehouse).map(b => [Number(b.id), b]));
      const entries = [];
      for (const bs of (state.branchStock || [])) {
        if (Number(bs.item_id) !== Number(itemId)) continue;
        const brId = Number(bs.branch_id);
        if (!isCompanyMode && excludeBranchId && brId === Number(excludeBranchId)) continue;
        const br = activeWhMap.get(brId);
        if (!br) continue;
        const qty = Number(bs.qty || 0);
        const minQ = Number(bs.min_qty || 0);
        const diff = Number((qty - minQ).toFixed(4));
        if (isCompanyMode) {
          if (minQ > 0 && qty <= minQ) {
            const deficit = Number(Math.max(0, minQ - qty).toFixed(4));
            entries.push({
              kind: deficit > 0 ? 'short' : 'limit',
              branch_name: br.name,
              qty, min_qty: minQ,
              delta: deficit,
              order: qty <= 0 ? 0 : (deficit > 0 ? 1 : 2)
            });
          } else if (diff > 0) {
            entries.push({
              kind: 'surplus',
              branch_name: br.name,
              qty, min_qty: minQ,
              delta: diff,
              order: 3
            });
          }
        } else {
          if (qty > 0) {
            const netSurplus = Number(Math.max(0, qty - minQ).toFixed(4));
            entries.push({
              kind: netSurplus > 0 ? 'surplus' : 'neutral',
              branch_name: br.name,
              qty, min_qty: minQ,
              delta: netSurplus,
              order: netSurplus > 0 ? 0 : 1
            });
          }
        }
      }
      entries.sort((a, b) => a.order - b.order || b.delta - a.delta || a.branch_name.localeCompare(b.branch_name, 'ar'));
      return entries;
    }

    function renderLowStockBreakdownHtml(r, isCompanyMode) {
      const entries = getLowStockBranchBreakdown(r.item_id, isCompanyMode, isCompanyMode ? null : r.branch_id);
      if (!entries.length) {
        return `<div class="low-br-list"><div class="low-br-row br-neutral"><span class="text-xs text-muted">${isCompanyMode ? 'لا يوجد فائض بباقي المستودعات' : 'لا يوجد رصيد متوفر بباقي المستودعات'}</span></div></div>`;
      }
      return `<div class="low-br-list">${entries.map(e => {
        if (e.kind === 'short') {
          const ico = e.qty <= 0 ? '🔴' : '🔴';
          const deltaLbl = e.qty <= 0 ? `نفدت • ناقص ${fmt(e.delta, 3)}` : `ناقص ${fmt(e.delta, 3)}`;
          return `<div class="low-br-row br-short">
            <div class="low-br-info">
              <span class="low-br-name">${ico} ${escapeHtmlText(e.branch_name)}</span>
              <span class="low-br-nums">الرصيد <span class="num">${fmt(e.qty, 3)}</span> / الحد <span class="num">${fmt(e.min_qty, 3)}</span></span>
            </div>
            <span class="low-br-delta">${deltaLbl}</span>
          </div>`;
        }
        if (e.kind === 'limit') {
          return `<div class="low-br-row br-limit">
            <div class="low-br-info">
              <span class="low-br-name">🟠 ${escapeHtmlText(e.branch_name)}</span>
              <span class="low-br-nums">الرصيد <span class="num">${fmt(e.qty, 3)}</span> / الحد <span class="num">${fmt(e.min_qty, 3)}</span></span>
            </div>
            <span class="low-br-delta">وصل للحد</span>
          </div>`;
        }
        if (e.kind === 'surplus') {
          const subTxt = e.min_qty > 0
            ? `الرصيد <span class="num">${fmt(e.qty, 3)}</span> / الحد <span class="num">${fmt(e.min_qty, 3)}</span>`
            : `الرصيد <span class="num">${fmt(e.qty, 3)}</span>`;
          return `<div class="low-br-row br-surplus">
            <div class="low-br-info">
              <span class="low-br-name">🟢 ${escapeHtmlText(e.branch_name)}</span>
              <span class="low-br-nums">${subTxt}</span>
            </div>
            <span class="low-br-delta">فائض <span class="num">+${fmt(e.delta, 3)}</span></span>
          </div>`;
        }
        return `<div class="low-br-row br-neutral">
          <div class="low-br-info">
            <span class="low-br-name">⚪ ${escapeHtmlText(e.branch_name)}</span>
            <span class="low-br-nums">الرصيد <span class="num">${fmt(e.qty, 3)}</span> / الحد <span class="num">${fmt(e.min_qty, 3)}</span></span>
          </div>
          <span class="low-br-delta">بلا فائض</span>
        </div>`;
      }).join('')}</div>`;
    }

    function formatLowStockBreakdownLines(r, isCompanyMode) {
      const entries = getLowStockBranchBreakdown(r.item_id, isCompanyMode, isCompanyMode ? null : r.branch_id);
      if (!entries.length) return [isCompanyMode ? 'لا يوجد فائض بباقي المستودعات' : '0 (لا يوجد بباقي المستودعات)'];
      return entries.map(e => {
        if (e.kind === 'short') return `${e.branch_name}: رصيد ${fmt(e.qty, 3)} / حد ${fmt(e.min_qty, 3)} ← ناقص ${fmt(e.delta, 3)}`;
        if (e.kind === 'limit') return `${e.branch_name}: رصيد ${fmt(e.qty, 3)} / حد ${fmt(e.min_qty, 3)} ← وصل للحد`;
        if (e.kind === 'surplus') return `${e.branch_name}: رصيد ${fmt(e.qty, 3)}${e.min_qty > 0 ? ' / حد ' + fmt(e.min_qty, 3) : ''} ← فائض +${fmt(e.delta, 3)}`;
        return `${e.branch_name}: رصيد ${fmt(e.qty, 3)} / حد ${fmt(e.min_qty, 3)} (بلا فائض)`;
      });
    }

    function renderLowStockTable() {
      const tbody = document.getElementById('low-stock-list-body');
      if (!tbody) return;
      const canFilterAll = canViewAllStock();
      const isOwner = userProfile?.role === 'owner';
      const whVal = canFilterAll ? (document.getElementById('low-stock-warehouse')?.value || 'all') : String(userProfile?.branch_id || '');
      const isCompanyMode = canFilterAll && (cachedLowStockReport?.mode === 'company' || whVal === 'all');

      document.querySelectorAll('#wh-low-stock .admin-or-purch').forEach(el => {
        el.classList.toggle('hidden', userProfile?.role !== 'admin' && userProfile?.role !== 'purchasing');
      });
      document.querySelectorAll('#wh-low-stock .stock-monitor-only').forEach(el => {
        el.classList.toggle('hidden', !canFilterAll);
      });

      const thQty = document.getElementById('low-th-qty');
      const thMin = document.getElementById('low-th-min');
      const thShort = document.getElementById('low-th-shortage');
      const thOther = document.getElementById('low-th-other');
      const warnLbl = document.getElementById('low-kpi-warn-lbl');

      if (thQty) thQty.textContent = isCompanyMode ? 'إجمالي الشركة' : 'رصيد الفرع';
      if (thMin) thMin.textContent = isCompanyMode ? 'حد الشركة' : 'الحد الأدنى';
      if (thShort) thShort.textContent = isCompanyMode ? 'النقص / المطلوب' : 'نقص الفرع';
      if (thOther) thOther.textContent = isCompanyMode ? 'توزيع الفروع (النقص والفائض المتاح)' : 'متوفر بباقي المستودعات';
      if (warnLbl) warnLbl.textContent = canFilterAll ? '🟠 طلب شراء (تحت الحد)' : '🟠 تحت الحد الأدنى';

      const catVal = document.getElementById('low-stock-category')?.value || 'all';
      const actionVal = canFilterAll ? (document.getElementById('low-stock-action')?.value || 'all') : 'all';
      const q = (document.getElementById('low-stock-search')?.value || '').trim().toLowerCase();
      const allRows = cachedLowStockReport?.rows || [];

      const rows = allRows.filter(r => {
        if (catVal !== 'all' && String(r.category_id) !== String(catVal)) return false;
        if (actionVal !== 'all' && (r.action_type || 'purchase') !== actionVal) return false;
        if (q) {
          const hay = [r.item_name, r.branch_name, r.category_name, r.low_branches_detail, r.surplus_branches_detail, r.other_warehouses_detail].filter(Boolean).join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      lastFilteredLowStockRows = rows;

      const outCnt = rows.filter(r => r.severity === 'out' || Number(r.qty) <= 0).length;
      const transferCnt = canFilterAll ? rows.filter(r => r.action_type === 'transfer').length : 0;
      const purchaseWarnCnt = canFilterAll
        ? rows.filter(r => r.action_type === 'purchase' && r.severity !== 'out' && Number(r.qty) > 0).length
        : Math.max(0, rows.length - outCnt);

      document.getElementById('low-kpi-total').textContent = fmt(rows.length, 0);
      document.getElementById('low-kpi-out').textContent = fmt(outCnt, 0);
      document.getElementById('low-kpi-warn').textContent = fmt(purchaseWarnCnt, 0);
      const trfEl = document.getElementById('low-kpi-transfer');
      if (trfEl) trfEl.textContent = fmt(transferCnt, 0);

      tbody.innerHTML = rows.map(r => {
        const isOut = r.severity === 'out' || Number(r.qty) <= 0;
        const isTransfer = canFilterAll && r.action_type === 'transfer';

        let badgeHtml = '';
        if (!canFilterAll) {
          badgeHtml = isOut ? '<span class="badge badge-danger">نفدت</span>' : '<span class="badge badge-warning">منخفضة</span>';
        } else if (isCompanyMode) {
          if (isOut) badgeHtml = '<span class="badge badge-danger">🔴 نفدت • شراء عاجل</span>';
          else if (isTransfer) badgeHtml = '<span class="badge badge-info">🔵 تحويل داخلي</span>';
          else badgeHtml = '<span class="badge badge-warning">🟠 طلب شراء</span>';
        } else {
          if (isTransfer) badgeHtml = `${isOut ? '<span class="badge badge-danger">نفدت</span> ' : ''}<span class="badge badge-info">🔵 تحويل داخلي</span>`;
          else badgeHtml = isOut ? '<span class="badge badge-danger">🔴 نفدت • طلب شراء</span>' : '<span class="badge badge-warning">🟠 طلب شراء</span>';
        }

        const otherCellHtml = canFilterAll ? renderLowStockBreakdownHtml(r, isCompanyMode) : '—';
        const rowBg = isOut ? 'background:#fef2f2;' : (isTransfer ? 'background:#f0f9ff;' : '');
        const qtyColor = isOut ? '#b91c1c' : (isTransfer ? '#0369a1' : '#b45309');
        const shortColor = isTransfer ? '#0369a1' : '#b91c1c';
        return `
          <tr style="${isOwner ? '' : 'cursor:pointer;'}${rowBg}" ${isOwner ? '' : `onclick="openItemMovementPanel(${r.item_id})"`}>
            <td class="item-name-cell"><span class="item-name-pill">${escapeHtmlText(r.item_name || '')}</span></td>
            <td>${escapeHtmlText(r.category_name || '-')}</td>
            <td>${escapeHtmlText(r.unit_name || '-')}</td>
            <td class="num font-bold" style="color:${qtyColor};">${fmt(r.qty, 3)}</td>
            <td class="num font-bold">${fmt(r.min_qty, 3)}</td>
            <td class="num font-bold" style="color:${shortColor};">${fmt(r.shortage_qty, 3)}</td>
            <td class="stock-monitor-only low-br-cell">${otherCellHtml}</td>
            <td>${badgeHtml}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة حالياً ✓</td></tr>`;

      document.querySelectorAll('#low-stock-list-body .stock-monitor-only').forEach(el => el.classList.toggle('hidden', !canFilterAll));
      const tbl = document.getElementById('low-stock-table');
      if (tbl) applyMobileTableLabels(tbl);
    }

    function exportLowStockPdf() {
      if (!lastFilteredLowStockRows.length) { toast('لا توجد مواد منخفضة للتصدير', 'info'); return; }
      const canFilterAll = canViewAllStock();
      const whVal = canFilterAll ? (document.getElementById('low-stock-warehouse')?.value || 'all') : String(userProfile?.branch_id || '');
      const isCompanyMode = canFilterAll && (cachedLowStockReport?.mode === 'company' || whVal === 'all');
      const scopeName = isCompanyMode ? 'كافة الفروع (إجمالي الشركة)' : getBranchName(Number(whVal));
      const actionVal = canFilterAll ? (document.getElementById('low-stock-action')?.value || 'all') : 'all';
      const actionLabel = actionVal === 'purchase' ? 'طلبات الشراء فقط' : (actionVal === 'transfer' ? 'التحويلات الداخلية فقط' : 'الكل (شراء + تحويل)');

      const outCnt = lastFilteredLowStockRows.filter(r => r.severity === 'out' || Number(r.qty) <= 0).length;
      const purchCnt = canFilterAll ? lastFilteredLowStockRows.filter(r => r.action_type === 'purchase').length : lastFilteredLowStockRows.length;
      const trfCnt = canFilterAll ? lastFilteredLowStockRows.filter(r => r.action_type === 'transfer').length : 0;

      const headers = canFilterAll
        ? (isCompanyMode
            ? ['#', 'المادة', 'الصنف', 'الوحدة', 'إجمالي الشركة', 'حد الشركة', 'المطلوب', 'توزيع الفروع والفائض المتاح', 'الإجراء']
            : ['#', 'المادة', 'الصنف', 'الوحدة', 'رصيد الفرع', 'الحد الأدنى', 'نقص الفرع', 'متوفر بباقي المستودعات', 'الإجراء'])
        : ['#', 'المادة', 'الصنف', 'الوحدة', 'الرصيد الحالي', 'الحد الأدنى', 'النقص المطلوب', 'الحالة'];

      const rowsHtml = lastFilteredLowStockRows.map((r, i) => {
        const isOut = r.severity === 'out' || Number(r.qty) <= 0;
        const stTxt = formatLowActionText(r, isCompanyMode, canFilterAll);
        const rowCls = isOut ? 'class="row-return"' : '';
        if (canFilterAll) {
          const linesHtml = formatLowStockBreakdownLines(r, isCompanyMode)
            .map(line => `<div style="margin:2px 0;">${escapeHtmlText(line)}</div>`)
            .join('');
          return `<tr ${rowCls}><td class="center num">${i + 1}</td><td class="bold">${escapeHtmlText(r.item_name)}</td><td>${escapeHtmlText(r.category_name)}</td><td>${escapeHtmlText(r.unit_name)}</td><td class="num bold">${fmt(r.qty, 3)}</td><td class="num">${fmt(r.min_qty, 3)}</td><td class="num bold">${fmt(r.shortage_qty, 3)}</td><td style="font-size:11px;text-align:right;line-height:1.5;">${linesHtml}</td><td class="bold">${escapeHtmlText(stTxt)}</td></tr>`;
        }
        return `<tr ${rowCls}><td class="center num">${i + 1}</td><td class="bold">${escapeHtmlText(r.item_name)}</td><td>${escapeHtmlText(r.category_name)}</td><td>${escapeHtmlText(r.unit_name)}</td><td class="num bold">${fmt(r.qty, 3)}</td><td class="num">${fmt(r.min_qty, 3)}</td><td class="num bold">${fmt(r.shortage_qty, 3)}</td><td class="bold">${escapeHtmlText(stTxt)}</td></tr>`;
      }).join('');

      const summaryBoxes = canFilterAll
        ? [
            { label: 'إجمالي التنبيهات', value: fmt(lastFilteredLowStockRows.length, 0), num: true },
            { label: 'طلبات الشراء', value: fmt(purchCnt, 0), num: true, accent: true },
            { label: 'تحويلات داخلية', value: fmt(trfCnt, 0), num: true },
            { label: 'مواد نافدة (≤ 0)', value: fmt(outCnt, 0), num: true }
          ]
        : [
            { label: 'إجمالي المواد المنخفضة', value: fmt(lastFilteredLowStockRows.length, 0), num: true },
            { label: 'مواد نافدة (رصيد ≤ 0)', value: fmt(outCnt, 0), num: true },
            { label: 'تحت الحد الأدنى', value: fmt(Math.max(0, lastFilteredLowStockRows.length - outCnt), 0), num: true, accent: true }
          ];

      openStyledPrintPdf({
        reportTitle: isCompanyMode ? 'تقرير النواقص على مستوى الشركة (شراء وتحويل داخلي)' : `تقرير نواقص ${scopeName}`,
        branchId: isCompanyMode ? null : (Number(whVal) || null),
        metaItems: [
          { label: 'النطاق', value: scopeName },
          ...(canFilterAll ? [{ label: 'الإجراء', value: actionLabel }] : []),
          { label: 'التاريخ', value: getLocalIsoDate(new Date().toISOString()) }
        ],
        summaryBoxes,
        headers,
        rowsHtml,
        footerNote: 'تقرير نواقص وطلبات تزويد صادر عن ' + getCompanyName()
      });
    }

    // Item Movement Card (RPC-backed)
    function filterItemMovementItems(autoFetch = true) {
      syncSmartItemPicker('im', true);
      if (autoFetch) fetchItemMovement();
    }
    function openItemMovementPanel(itemId = null) {
      if (document.getElementById('sec-warehouse')?.classList.contains('hidden')) {
        openSection('sec-warehouse', userProfile?.role === 'purchasing' ? 'المخازن والنواقص' : 'المخازن والجرد', true);
      }
      openWarehouseSubPanel('wh-movement', 'بطاقة وحركة مادة');
      syncSmartItemPicker('im', true);
      if (itemId) {
        closeSmartPickerResults('im');
        document.getElementById('im-item-select').value = String(itemId);
        renderSmartPickerChip('im');
        fetchItemMovement();
      }
    }
    function setItemMovementRange(mode) {
      const r = getDateRangePreset(mode);
      document.getElementById('im-date-from').value = r.from;
      document.getElementById('im-date-to').value = r.to;
      markStmtPresetActive('im-range-seg', mode);
      fetchItemMovement();
    }
    async function fetchItemMovement() {
      const itemId = Number(document.getElementById('im-item-select')?.value || 0);
      const tbody = document.getElementById('im-table-body');
      const feedEl = document.getElementById('im-mobile-feed');
      const sumEl = document.getElementById('im-summary');
      if (!itemId) {
        sumEl?.classList.add('hidden');
        if (tbody) tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">اختر مادة لعرض حركتها</td></tr>`;
        if (feedEl) feedEl.innerHTML = `<div class="stmt-feed-empty">اختر مادة لعرض حركتها</div>`;
        return;
      }

      const whVal = canViewAllStock() ? (document.getElementById('im-warehouse')?.value || 'all') : String(userProfile.branch_id);
      const dateFrom = document.getElementById('im-date-from')?.value || null;
      const dateTo = document.getElementById('im-date-to')?.value || null;

      if (tbody) tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">جاري التحميل...</td></tr>`;
      if (feedEl) feedEl.innerHTML = `<div class="stmt-feed-empty">جاري التحميل...</div>`;
      const { data, error } = await sb.rpc('rpc_get_item_movement', {
        p_item_id: itemId, p_branch_id: whVal === 'all' ? null : Number(whVal),
        p_date_from: dateFrom, p_date_to: dateTo
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      cachedItemMovement = { ...data, branchId: whVal === 'all' ? null : Number(whVal), isAllWh: whVal === 'all', scopeName: whVal === 'all' ? 'كافة المستودعات' : getBranchName(Number(whVal)) };
      sumEl.classList.remove('hidden');
      document.getElementById('im-opening').textContent = fmt(data.opening_qty, 3);
      const imInEl = document.getElementById('im-in-sum');
      const imOutEl = document.getElementById('im-out-sum');
      if (imInEl) imInEl.textContent = fmt(data.total_in, 3);
      if (imOutEl) imOutEl.textContent = fmt(data.total_out, 3);
      document.getElementById('im-final').textContent = `${fmt(data.ending_qty, 3)} ${data.unit_name || ''}`;

      renderItemMovementTable();
    }

    function renderItemMovementTable() {
      const data = cachedItemMovement;
      if (!data) return;
      syncStmtSortButton('item');
      const friendly = isNonAdminFriendlyUI();
      const showWhPrefix = data.isAllWh === true;
      const uName = data.unit_name || '';
      const displayRows = getSortedStatementRows(data.rows || [], 'item');
      renderCappedTableRows({
        tbodyId: 'im-table-body',
        mobileFeedId: 'im-mobile-feed',
        rows: displayRows,
        colspan: 7,
        emptyText: 'لا توجد حركات لهذه المادة',
        expandKey: 'item_movement',
        newestFirst: stmtSortOrder.item === 'desc',
        renderRow: r => {
          const imHint = r.source_type === 'invoice' ? { isPurchaseReturn: Number(r.qty_out || 0) > 0 && Number(r.qty_in || 0) === 0 } : {};
          const docDisp = formatFriendlyDocNo(r.doc_no, r.source_type, r.notes, imHint);
          const noteDisp = formatFriendlyMemo(r.notes, r.source_type, r.doc_no, 'stock', imHint);
          const typeDisp = getItemMoveSourceBadgeText(r);
          return `
        <tr class="${showWhPrefix && r.branch_name ? 'tr-br-accent ' + getBranchColorClass(null, r.branch_name) : ''}">
          <td class="text-xs num">${formatDocDateTime(r.entry_date, r.created_at)}</td>
          <td class="${friendly ? 'font-bold text-xs' : 'num font-bold'}">${escapeHtmlText(docDisp)}</td>
          <td><span class="badge badge-info">${escapeHtmlText(typeDisp)}</span></td>
          <td class="text-xs">${showWhPrefix && r.branch_name ? renderBranchBadge(null, r.branch_name) + ' ' : ''}${escapeHtmlText(noteDisp)}</td>
          <td class="num font-bold" style="color:#15803d;">${r.qty_in > 0 ? fmt(r.qty_in, 3) : '—'}</td>
          <td class="num font-bold" style="color:#b91c1c;">${r.qty_out > 0 ? fmt(r.qty_out, 3) : '—'}</td>
          <td class="num font-bold">${fmt(r.balance_qty, 3)}</td>
        </tr>`;
        },
        renderCard: r => {
          const imHint = r.source_type === 'invoice' ? { isPurchaseReturn: Number(r.qty_out || 0) > 0 && Number(r.qty_in || 0) === 0 } : {};
          const docDisp = formatFriendlyDocNo(r.doc_no, r.source_type, r.notes, imHint);
          const noteDisp = formatFriendlyMemo(r.notes, r.source_type, r.doc_no, 'stock', imHint);
          const typeDisp = getItemMoveSourceBadgeText(r);
          const isIn = Number(r.qty_in || 0) > 0;
          const isOut = Number(r.qty_out || 0) > 0;
          const qtyText = isIn
            ? `+${fmt(r.qty_in, 3)}${uName ? ' ' + uName : ''}`
            : (isOut ? `-${fmt(r.qty_out, 3)}${uName ? ' ' + uName : ''}` : '0');
          return `
            <div class="stmt-tx-card ${isIn ? 'tx-credit' : (isOut ? 'tx-debit' : '')}">
              <div class="stmt-tx-top">
                <div class="stmt-tx-main">
                  <div class="stmt-tx-title">${escapeHtmlText(noteDisp)}</div>
                  <div class="stmt-tx-tags">
                    <span class="stmt-tx-doc">${escapeHtmlText(docDisp)}</span>
                    <span class="badge badge-info">${escapeHtmlText(typeDisp)}</span>
                    ${showWhPrefix && r.branch_name ? renderBranchBadge(null, r.branch_name) : ''}
                  </div>
                </div>
                <div class="stmt-tx-amt-col">
                  <span class="stmt-tx-amt num ${isIn ? 'is-credit' : (isOut ? 'is-debit' : '')}">${qtyText}</span>
                  <span class="stmt-tx-amt-lbl">${isIn ? 'وارد' : (isOut ? 'صادر' : '')}</span>
                </div>
              </div>
              <div class="stmt-tx-foot">
                <span class="text-xs text-muted">${formatDocDateTime(r.entry_date, r.created_at)}</span>
                <span class="stmt-tx-bal">الرصيد: <span class="num">${fmt(r.balance_qty, 3)}</span>${uName ? ' ' + escapeHtmlText(uName) : ''}</span>
              </div>
            </div>`;
        }
      });
    }
    function exportItemMovementPdf() {
      if (!cachedItemMovement || !(cachedItemMovement.rows || []).length) { toast('لا توجد حركات للتصدير', 'error'); return; }
      const d = cachedItemMovement;
      const showWhCol = d.isAllWh === true;
      const pdfRows = getSortedStatementRows(d.rows, 'item');
      const rowsHtml = pdfRows.map((r, i) => {
        const imHint = r.source_type === 'invoice' ? { isPurchaseReturn: Number(r.qty_out || 0) > 0 && Number(r.qty_in || 0) === 0 } : {};
        const docDisp = formatFriendlyDocNo(r.doc_no, r.source_type, r.notes, imHint);
        const noteDisp = formatFriendlyMemo(r.notes, r.source_type, r.doc_no, 'stock', imHint);
        return `
        <tr><td class="center num">${i + 1}</td><td class="num">${escapeHtmlText(formatDocDateTime(r.entry_date, r.created_at, { html: false }))}</td><td class="bold">${escapeHtmlText(docDisp)}</td>${showWhCol ? `<td>${escapeHtmlText(r.branch_name || '')}</td>` : ''}<td>${escapeHtmlText(noteDisp)}</td><td class="num bold">${r.qty_in > 0 ? fmt(r.qty_in, 3) : '—'}</td><td class="num bold">${r.qty_out > 0 ? fmt(r.qty_out, 3) : '—'}</td><td class="num bold">${fmt(r.balance_qty, 3)}</td></tr>`;
      }).join('');
      const headers = showWhCol
        ? ['#', 'التاريخ', 'المرجع', 'المستودع', 'البيان', 'وارد', 'صادر', 'الرصيد']
        : ['#', 'التاريخ', 'المرجع', 'البيان', 'وارد', 'صادر', 'الرصيد'];
      openStyledPrintPdf({
        reportTitle: `كشف حركة مادة: ${d.item_name}`,
        branchId: d.branchId || null,
        metaItems: [
          { label: 'المادة', value: d.item_name },
          { label: 'المستودع', value: d.scopeName || '-' },
          { label: 'الوحدة', value: d.unit_name || '-' },
          { label: 'الترتيب', value: getStmtSortLabel('item') }
        ],
        summaryBoxes: [
          { label: 'رصيد سابق', value: fmt(d.opening_qty, 3), num: true },
          { label: 'وارد / صادر', value: `+${fmt(d.total_in, 3)} / -${fmt(d.total_out, 3)}` },
          { label: 'الرصيد النهائي', value: `${fmt(d.ending_qty, 3)} ${d.unit_name || ''}`, num: true, accent: true }
        ],
        headers,
        rowsHtml, footerNote: getCompanyName()
      });
    }

    // Manufacturing
    function filterMfgOutputItems(preserveSelected = true) {
      syncSmartItemPicker('mfgOut', preserveSelected);
    }
    function filterMfgInputItems(preserveSelected = true) {
      syncSmartItemPicker('mfgIn', preserveSelected);
      onMfgInSelect();
    }
    function onMfgOutputChange() {
      const outId = Number(document.getElementById('mfg-output-item')?.value || 0);
      const outIt = state.items.find(i => i.id === outId);
      applyQtyInputMode(document.getElementById('mfg-output-qty'), Boolean(outIt && isItemIntegerOnly(outIt, 'base')));
      filterMfgInputItems(true);
      recalcMfgCost();
    }
    function onMfgInSelect() {
      const hintEl = document.getElementById('mfg-in-stock-hint');
      if (!hintEl) return;
      const itemId = Number(document.getElementById('mfg-in-item')?.value || 0);
      const item = state.items.find(i => i.id === itemId);
      applyQtyInputMode(document.getElementById('mfg-in-qty'), Boolean(item && isItemIntegerOnly(item, 'base')));
      const brId = userProfile?.branch_id;
      if (!item || !brId) { hintEl.textContent = ''; hintEl.style.color = ''; return; }
      const avail = getMfgAvailableStock(brId, itemId);
      const unit = getUnitName(item.unit_id);
      const unitSuffix = unit ? ` ${unit}` : '';
      hintEl.textContent = avail <= 0 ? `(نفد: ${fmt(avail, 3)}${unitSuffix})` : `(المتوفر: ${fmt(avail, 3)}${unitSuffix})`;
      hintEl.style.color = avail <= 0 ? '#b91c1c' : '#0f766e';
    }
    function addMfgInputLine() {
      const outId = Number(document.getElementById('mfg-output-item').value);
      const itemId = Number(document.getElementById('mfg-in-item').value);
      const qty = Number(document.getElementById('mfg-in-qty').value);
      const item = state.items.find(i => i.id === itemId);
      if (!item || qty <= 0 || itemId === outId) { toast('اختر مادة من البحث أو التصفح ثم أدخل كمية صحيحة', 'error'); return; }
      if (isItemIntegerOnly(item, 'base') && !isStrictIntegerQty(qty)) {
        toast(`المادة «${item.name}» قطع صحيحة ولا تقبل الكسور في التصنيع`, 'error');
        document.getElementById('mfg-in-qty')?.focus();
        return;
      }
      const cleanQty = isItemIntegerOnly(item, 'base') ? Math.round(qty) : Number(qty.toFixed(4));
      const ex = mfgInputs.find(x => x.item_id === itemId);
      if (ex) ex.qty = isItemIntegerOnly(item, 'base') ? Math.round(ex.qty + cleanQty) : Number((ex.qty + cleanQty).toFixed(4));
      else mfgInputs.push({ item_id: itemId, name: item.name, qty: cleanQty, unit_cost_usd: Number(item.avg_cost_usd || 0) });
      document.getElementById('mfg-in-qty').value = '';
      clearSmartPickerSelection('mfgIn');
      onMfgInSelect();
      renderMfgInputs();
    }
    function renderMfgInputs() {
      const tbody = document.getElementById('mfg-inputs-body');
      const isAdmin = userProfile?.role === 'admin';
      tbody.innerHTML = mfgInputs.length ? mfgInputs.map((l, idx) => `
        <tr>
          <td class="font-bold">${escapeHtmlText(l.name)}</td>
          <td class="num">${fmt(getStockQty(userProfile?.branch_id, l.item_id), 3)}</td>
          <td class="num font-bold">${fmt(l.qty, 3)}</td>
          <td class="num ${isAdmin ? '' : 'hidden'}">$${fmt(l.unit_cost_usd, 4)}</td>
          <td class="num font-bold ${isAdmin ? '' : 'hidden'}">$${fmt(l.qty * l.unit_cost_usd, 4)}</td>
          <td><button type="button" class="btn-danger btn-sm" onclick="mfgInputs.splice(${idx},1);renderMfgInputs()">حذف</button></td>
        </tr>`).join('') : `<tr><td colspan="${isAdmin ? 6 : 4}" class="text-muted" style="text-align:center;">أضف المواد المستهلكة في التصنيع</td></tr>`;
      syncSmartItemPicker('mfgIn', true);
      onMfgInSelect();
      recalcMfgCost();
    }
    function recalcMfgCost() {
      const totalUsd = mfgInputs.reduce((s, l) => s + (l.qty * l.unit_cost_usd), 0);
      const outQty = Number(document.getElementById('mfg-output-qty').value || 0);
      const unitUsd = outQty > 0 ? (totalUsd / outQty) : 0;
      const rate = Math.max(1, Number(state.settings.exchange_rate || 15000));
      document.getElementById('mfg-total-usd').textContent = `$${fmt(totalUsd, 4)}`;
      document.getElementById('mfg-unit-usd').textContent = `$${fmt(unitUsd, 4)}`;
      document.getElementById('mfg-unit-syp').innerHTML = fmtSypHtml(roundSyp(unitUsd * rate), 0);
    }
    async function submitManufacturing() {
      if (submitLocks.mfg) return;
      const docDate = document.getElementById('mfg-date').value;
      const outputItemId = Number(document.getElementById('mfg-output-item').value);
      const outputQty = Number(document.getElementById('mfg-output-qty').value);
      if (!docDate || !outputItemId || outputQty <= 0 || !mfgInputs.length) { toast('أكمل بيانات التصنيع أولاً', 'error'); return; }
      const outItemObj = state.items.find(i => i.id === outputItemId);
      if (outItemObj && isItemIntegerOnly(outItemObj, 'base') && !isStrictIntegerQty(outputQty)) {
        toast(`المنتج المُصنّع «${outItemObj.name}» قطع صحيحة ولا يقبل الكسور`, 'error');
        document.getElementById('mfg-output-qty')?.focus();
        return;
      }
      const btn = document.getElementById('btn-post-mfg');
      if (!pendingMfgReqId) pendingMfgReqId = genClientReqId();
      submitLocks.mfg = true;
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_post_manufacturing', {
          p_doc_date: docDate, p_output_item_id: outputItemId, p_output_qty: outputQty,
          p_inputs: mfgInputs.map(l => ({ item_id: l.item_id, qty: l.qty })),
          p_notes: document.getElementById('mfg-notes').value.trim() || null, p_branch_id: null,
          p_client_request_id: pendingMfgReqId
        });
        if (error) { toast('فشل التصنيع: ' + error.message, 'error'); return; }
        pendingMfgReqId = null;
        toast(`تم ترحيل سند التصنيع ${data.doc_no} بنجاح!`, 'success');
        mfgInputs = []; document.getElementById('mfg-output-qty').value = ''; document.getElementById('mfg-notes').value = '';
        clearSmartPickerSelection('mfgIn'); clearSmartPickerSelection('mfgOut');
        onMfgInSelect(); renderMfgInputs(); await refreshPartialData({ stock: true, mfg: true });
        openMfgView('log', true);
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.mfg = false;
        if (btn) btn.disabled = false;
      }
    }
    async function voidManufacturingOrder(orderId, docNo) {
      const ord = state.mfgOrders.find(x => x.id === orderId);
      const res = await uiPromptReversal(isNonAdminFriendlyUI() ? `هل تريد إلغاء سند التصنيع (${formatFriendlyDocNo(docNo)}) وإرجاع المواد للمخزن؟` : `إلغاء عكسي لسند التصنيع ${docNo}:`, 'إلغاء التصنيع', ord?.doc_date || '');
      if (!res) return;
      const { error } = await sb.rpc('rpc_void_manufacturing', {
        p_order_id: orderId,
        p_reason: typeof res === 'string' ? res : res.reason,
        p_reversal_date: typeof res === 'string' ? null : res.date
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast(isNonAdminFriendlyUI() ? 'تم إلغاء التصنيع وإرجاع المواد للمخزن بنجاح' : 'تم الإلغاء العكسي واستعادة المخزون بنجاح', 'success');
      await refreshPartialData({ stock: true, mfg: true });
    }

    // Stock Transfers
    let resendFromTransferMeta = null;
    let showHiddenRejectedTransfers = false;
    let activeDetailTrfId = null;

    function getHiddenRejectedTrfKey() { return `pos_smart_hidden_rej_trf_${currentUser?.id || 'guest'}`; }
    function getHiddenRejectedTrfSet() {
      try {
        const arr = JSON.parse(localStorage.getItem(getHiddenRejectedTrfKey()) || '[]');
        return new Set((Array.isArray(arr) ? arr : []).map(Number));
      } catch { return new Set(); }
    }
    function saveHiddenRejectedTrfSet(setObj) {
      try { localStorage.setItem(getHiddenRejectedTrfKey(), JSON.stringify([...setObj])); } catch {}
    }
    function getTrfFromBranchId() {
      const selVal = Number(document.getElementById('trf-stock-from')?.value || 0);
      if (selVal) return selVal;
      return userProfile?.role === 'branch' ? Number(userProfile.branch_id || 0) : 0;
    }
    function getTrfAvailableStock(branchId, itemId) {
      const raw = getStockQty(branchId, itemId);
      let used = 0;
      (trfLines || []).forEach(l => {
        if (Number(l.item_id) === Number(itemId)) used += Number(l.qty || 0);
      });
      return Number((raw - used).toFixed(4));
    }
    function onTrfItemSelect() {
      const hintEl = document.getElementById('trf-item-stock-hint');
      if (!hintEl) return;
      const itemId = Number(document.getElementById('trf-item-select')?.value || 0);
      const item = state.items.find(i => i.id === itemId);
      applyQtyInputMode(document.getElementById('trf-item-qty'), Boolean(item && isItemIntegerOnly(item, 'base')));
      const fromBr = getTrfFromBranchId();
      if (!item || !fromBr) { hintEl.textContent = ''; hintEl.style.color = ''; return; }
      const avail = getTrfAvailableStock(fromBr, itemId);
      const unit = getUnitName(item.unit_id);
      const unitSuffix = unit ? ` ${unit}` : '';
      if (avail <= 0) {
        hintEl.textContent = `(نفد: ${fmt(avail, 3)}${unitSuffix})`;
        hintEl.style.color = '#b91c1c';
      } else {
        hintEl.textContent = `(المتوفر: ${fmt(avail, 3)}${unitSuffix})`;
        hintEl.style.color = '#0f766e';
      }
    }
    function filterTrfItems(preserveSelected = false) {
      syncSmartItemPicker('trf', preserveSelected);
      onTrfItemSelect();
    }
    function syncResendTransferBannerUI() {
      const box = document.getElementById('trf-resend-banner');
      const txt = document.getElementById('trf-resend-banner-text');
      if (!box || !txt) return;
      if (!resendFromTransferMeta) {
        box.classList.add('hidden');
        txt.textContent = '';
        return;
      }
      const rsn = resendFromTransferMeta.reject_reason ? ` — سبب الرفض: «${resendFromTransferMeta.reject_reason}»` : '';
      txt.textContent = `✏️ تعديل وإعادة إرسال التحويل المرفوض (${resendFromTransferMeta.doc_no})${rsn}. عدّل الكميات أدناه ثم اضغط «إرسال البضاعة».`;
      box.classList.remove('hidden');
    }
    function clearResendTransferBanner() {
      resendFromTransferMeta = null;
      syncResendTransferBannerUI();
      saveTransferDraft();
    }
    function getTrfDraftKey() { return `pos_smart_trf_draft_${currentUser?.id || 'guest'}`; }
    function saveTransferDraft() {
      localStorage.setItem(getTrfDraftKey(), JSON.stringify({
        fromBr: document.getElementById('trf-stock-from')?.value || '',
        toBr: document.getElementById('trf-stock-to')?.value || '',
        notes: document.getElementById('trf-stock-notes')?.value || '',
        lines: trfLines,
        resendMeta: resendFromTransferMeta
      }));
    }
    function restoreTransferDraft() {
      try {
        const d = JSON.parse(localStorage.getItem(getTrfDraftKey()) || 'null');
        if (d) {
          if (Array.isArray(d.lines)) trfLines = d.lines;
          if (d.notes) document.getElementById('trf-stock-notes').value = d.notes;
          if (d.resendMeta) resendFromTransferMeta = d.resendMeta;
          syncResendTransferBannerUI();
          renderTransferLines();
        }
      } catch {}
    }
    async function discardStockTransferDraft() {
      if (!trfLines.length && !resendFromTransferMeta) { toast('القائمة فارغة', 'info'); return; }
      if (!(await uiConfirm('حذف كامل التحويل؟'))) return;
      trfLines = [];
      resendFromTransferMeta = null;
      document.getElementById('trf-stock-notes').value = '';
      document.getElementById('trf-item-qty').value = '';
      const trfNoteEl = document.getElementById('trf-item-note');
      if (trfNoteEl) trfNoteEl.value = '';
      clearSmartPickerSelection('trf');
      localStorage.removeItem(getTrfDraftKey());
      syncResendTransferBannerUI();
      renderTransferLines();
    }
    function addTransferLine() {
      const itemId = Number(document.getElementById('trf-item-select').value);
      const qty = Number(document.getElementById('trf-item-qty').value);
      const noteEl = document.getElementById('trf-item-note');
      const note = (noteEl?.value || '').trim().slice(0, 250);
      const item = state.items.find(i => i.id === itemId);
      if (!item || qty <= 0) { toast('اختر مادة من البحث أو التصفح ثم أدخل كمية صحيحة', 'error'); return; }
      if (isItemIntegerOnly(item, 'base') && !isStrictIntegerQty(qty)) {
        toast(`المادة «${item.name}» قطع صحيحة ولا تقبل الكسور في التحويلات`, 'error');
        document.getElementById('trf-item-qty')?.focus();
        return;
      }
      const cleanQty = isItemIntegerOnly(item, 'base') ? Math.round(qty) : Number(qty.toFixed(4));
      const ex = trfLines.find(x => x.item_id === itemId);
      if (ex) {
        ex.qty = isItemIntegerOnly(item, 'base') ? Math.round(ex.qty + cleanQty) : Number((ex.qty + cleanQty).toFixed(4));
        if (note) {
          ex.item_note = ex.item_note
            ? (ex.item_note === note ? ex.item_note : `${ex.item_note} | ${note}`.slice(0, 250))
            : note;
        }
      } else {
        trfLines.push({ item_id: itemId, name: item.name, qty: cleanQty, item_note: note });
      }
      document.getElementById('trf-item-qty').value = '';
      if (noteEl) noteEl.value = '';
      clearSmartPickerSelection('trf');
      renderTransferLines();
      saveTransferDraft();
    }
    function updateTransferLineQty(idx, rawVal) {
      const val = Number(rawVal);
      if (!trfLines[idx]) return;
      if (!Number.isFinite(val) || val <= 0) {
        toast('أدخل كمية أكبر من صفر', 'error');
        renderTransferLines();
        return;
      }
      const itObj = state.items.find(i => Number(i.id) === Number(trfLines[idx].item_id));
      if (itObj && isItemIntegerOnly(itObj, 'base') && !isStrictIntegerQty(val)) {
        toast(`المادة «${itObj.name}» قطع صحيحة ولا تقبل الكسور`, 'error');
        renderTransferLines();
        return;
      }
      trfLines[idx].qty = (itObj && isItemIntegerOnly(itObj, 'base')) ? Math.round(val) : Number(val.toFixed(4));
      renderTransferLines();
      saveTransferDraft();
    }
    function updateTransferLineNote(idx, rawVal) {
      if (!trfLines[idx]) return;
      trfLines[idx].item_note = String(rawVal || '').trim().slice(0, 250);
      saveTransferDraft();
    }
    function removeTransferLine(idx) { trfLines.splice(idx, 1); renderTransferLines(); saveTransferDraft(); }
    function renderTransferLines() {
      const tbody = document.getElementById('trf-lines-body');
      const mobileBox = document.getElementById('trf-lines-mobile-body');
      if (!trfLines.length) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد مواد مضافة</td></tr>`;
        mobileBox.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:12px;margin-bottom:0;">لا توجد مواد مضافة</div>`;
      } else {
        tbody.innerHTML = trfLines.map((l, i) => `
          <tr>
            <td class="num font-bold" style="text-align:center;">${i + 1}</td>
            <td class="font-bold">${escapeHtmlText(l.name)}</td>
            <td><input type="number" step="any" min="0.0001" dir="ltr" value="${l.qty}" onchange="updateTransferLineQty(${i}, this.value)" style="min-height:34px;padding:4px 8px;font-size:13.5px;font-weight:700;max-width:120px;background:#ffffff;" /></td>
            <td><input type="text" maxlength="250" value="${escapeHtmlText(l.item_note || '')}" placeholder="مثال: 2 كيس 25 + 1 كيس 10..." oninput="updateTransferLineNote(${i}, this.value)" style="min-height:34px;padding:4px 8px;font-size:12.5px;background:#ffffff;" /></td>
            <td style="text-align:center;"><button type="button" class="btn-danger btn-sm" onclick="removeTransferLine(${i})">حذف</button></td>
          </tr>`).join('');
        mobileBox.innerHTML = trfLines.map((l, i) => `
          <div class="inv-line-card" style="padding:9px 11px;margin-bottom:6px;">
            <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
              <div style="flex:1;min-width:130px;"><span class="badge badge-info num">${i + 1}</span> <strong>${escapeHtmlText(l.name)}</strong></div>
              <div class="flex items-center gap-1">
                <input type="number" step="any" min="0.0001" dir="ltr" value="${l.qty}" onchange="updateTransferLineQty(${i}, this.value)" style="width:88px;min-height:34px;padding:4px 8px;font-size:13.5px;font-weight:700;background:#ffffff;" />
                <button type="button" class="btn-danger btn-sm" style="min-height:34px;padding:4px 10px;" onclick="removeTransferLine(${i})">حذف</button>
              </div>
            </div>
            <div style="margin-top:6px;">
              <input type="text" maxlength="250" value="${escapeHtmlText(l.item_note || '')}" placeholder="📝 ملاحظة التعبئة / الأحجام (اختياري)..." oninput="updateTransferLineNote(${i}, this.value)" style="min-height:34px;padding:4px 9px;font-size:12.5px;background:#ffffff;" />
            </div>
          </div>`).join('');
      }
      filterTrfItems(true);
    }
    async function loadRejectedTransferForEdit(transferId) {
      const t = (state.transfers || []).find(x => Number(x.id) === Number(transferId));
      if (!t || t.transfer_type !== 'stock' || t.status !== 'rejected') return;
      if (trfLines.length > 0) {
        const ok = await uiConfirm('يوجد مواد في مسودة التحويل الحالية؛ هل تريد استبدالها بمواد التحويل المرفوض لتعديلها وإعادة إرسالها؟', 'تحميل التحويل المرفوض', 'تحميل وتعديل');
        if (!ok) return;
      }
      const fromEl = document.getElementById('trf-stock-from');
      const toEl = document.getElementById('trf-stock-to');
      if (fromEl && [...fromEl.options].some(o => Number(o.value) === Number(t.from_branch_id))) {
        fromEl.value = String(t.from_branch_id);
      }
      if (toEl && [...toEl.options].some(o => Number(o.value) === Number(t.to_branch_id))) {
        toEl.value = String(t.to_branch_id);
      }
      trfLines = (t.transfer_items || []).map(li => ({
        item_id: Number(li.item_id),
        name: getItemName(li.item_id),
        qty: Number(li.qty || 0),
        item_note: String(li.item_note || '').trim()
      })).filter(x => x.qty > 0);

      const notesEl = document.getElementById('trf-stock-notes');
      if (notesEl) notesEl.value = t.notes || '';

      resendFromTransferMeta = {
        id: Number(t.id),
        doc_no: t.doc_no || `#${t.id}`,
        reject_reason: t.reject_reason || ''
      };
      syncResendTransferBannerUI();
      renderTransferLines();
      saveTransferDraft();
      openTransferView('new', true);
      toast(`تم نسخ ${trfLines.length} مادة من التحويل المرفوض — عدّل الكميات ثم أعد الإرسال`, 'info');
    }
    async function hideRejectedTransfer(transferId) {
      const t = (state.transfers || []).find(x => Number(x.id) === Number(transferId));
      const docLbl = t?.doc_no || `#${transferId}`;
      const ok = await uiConfirm(`هل تريد إخفاء التحويل المرفوض (${docLbl}) من قائمتك؟
(يبقى القيد العكسي محفوظاً في سجل المحاسبة ويمكنك إظهاره لاحقاً بأي وقت)`, 'إخفاء التحويل المرفوض', 'إخفاء');
      if (!ok) return;
      const setObj = getHiddenRejectedTrfSet();
      setObj.add(Number(transferId));
      saveHiddenRejectedTrfSet(setObj);
      if (t && !t.sender_ack_at && Number(t.from_branch_id) === Number(userProfile?.branch_id || 0)) {
        ackRejectedAlert('transfer', transferId, true);
      }
      renderTransfersTables();
      toast('تم إخفاء التحويل المرفوض من القائمة', 'info');
    }
    function unhideRejectedTransfer(transferId) {
      const setObj = getHiddenRejectedTrfSet();
      setObj.delete(Number(transferId));
      saveHiddenRejectedTrfSet(setObj);
      renderTransfersTables();
      toast('تمت إعادة إظهار التحويل في القائمة', 'info');
    }
    function toggleShowHiddenRejectedTransfers() {
      showHiddenRejectedTransfers = !showHiddenRejectedTransfers;
      renderTransfersTables();
    }
    function resendActiveDetailTransfer() {
      const tid = activeDetailTrfId;
      closeTransferDetailModal();
      if (tid) loadRejectedTransferForEdit(tid);
    }

    // =========================================================================
    // INTERNAL MATERIAL REQUISITIONS ENGINE (طلبيات المواد الداخلية — v77)
    // =========================================================================
    let cachedStockRequests = [];
    let reqDraftLines = [];
    let activeStockRequestTab = 'in';
    let pendingStockReqSubmitId = null;
    let stockReqSubmitLock = false;

    let actionAlertsState = {
      in_cash_transfers: 0,
      rej_cash_transfers: 0,
      in_stock_transfers: 0,
      rej_stock_transfers: 0,
      in_stock_requests: 0,
      rej_stock_requests: 0,
      in_bad_debts: 0,
      rej_bad_debts: 0,
      unclosed_emp_periods: 0
    };
    let actionAlertsInitialized = false;

    function applyActionAlerts(partial = {}, opts = {}) {
      const announce = opts.announce === true && actionAlertsInitialized;
      const prev = { ...actionAlertsState };
      const next = { ...actionAlertsState };
      for (const k of Object.keys(next)) {
        if (partial && partial[k] !== undefined && partial[k] !== null) {
          next[k] = Math.max(0, Number(partial[k] || 0));
        }
      }
      actionAlertsState = next;
      actionAlertsInitialized = true;

      const setBadgeGroup = (selector, totalCount, hasRejected) => {
        const n = Math.max(0, Number(totalCount || 0));
        const txt = n > 99 ? '99+' : String(n);
        document.querySelectorAll(selector).forEach(el => {
          el.textContent = txt;
          el.classList.toggle('hidden', n <= 0);
          el.classList.toggle('alert-is-rejected', n > 0 && hasRejected);
        });
      };

      const cashTotal = next.in_cash_transfers + next.rej_cash_transfers;
      const stockTrfTotal = next.in_stock_transfers + next.rej_stock_transfers;
      const reqTotal = next.in_stock_requests + next.rej_stock_requests;
      const whTotal = stockTrfTotal + reqTotal;
      const bdTotal = next.in_bad_debts + next.rej_bad_debts;

      setBadgeGroup('.cash-trf-badge', cashTotal, next.rej_cash_transfers > 0);
      setBadgeGroup('.stock-trf-badge', stockTrfTotal, next.rej_stock_transfers > 0);
      setBadgeGroup('.stock-req-badge', reqTotal, next.rej_stock_requests > 0);
      setBadgeGroup('.wh-action-badge', whTotal, (next.rej_stock_transfers + next.rej_stock_requests) > 0);
      setBadgeGroup('.bad-debt-badge', bdTotal, next.rej_bad_debts > 0);
      setBadgeGroup('.emp-unclosed-badge', next.unclosed_emp_periods, false);

      if (announce) {
        if (next.in_cash_transfers > prev.in_cash_transfers) {
          toast('💸 لديك تحويل نقدي جديد بالطريق بانتظار الاستلام', 'info');
        } else if (next.in_stock_transfers > prev.in_stock_transfers) {
          toast('🚚 لديك إرسالية بضاعة بالطريق بانتظار الاستلام', 'info');
        } else if (next.in_stock_requests > prev.in_stock_requests) {
          toast('📋 وصلت طلبية مواد جديدة بانتظار التجهيز', 'info');
        } else if (next.rej_cash_transfers > prev.rej_cash_transfers) {
          toast('⚠️ تم رفض تحويل نقدي أرسلته وأُعيد المبلغ لصندوقك — راجع الصندوق', 'error');
        } else if (next.rej_stock_transfers > prev.rej_stock_transfers) {
          toast('⚠️ تم رفض إرسالية بضاعة أرسلتها وأُعيدت لمستودعك — راجع التحويلات', 'error');
        } else if (next.rej_stock_requests > prev.rej_stock_requests) {
          toast('⚠️ تم رفض طلبية مواد أرسلتها — راجع طلبيات المواد', 'error');
        } else if (next.rej_bad_debts > prev.rej_bad_debts) {
          toast('⚠️ تم رفض طلب إعدام دين — راجع الديون المعدومة', 'error');
        }
      }
    }

    function updateStockRequestAlertBadges(inCount = 0, rejCount = null) {
      const patch = { in_stock_requests: Number(inCount || 0) };
      if (rejCount !== null) patch.rej_stock_requests = Number(rejCount || 0);
      applyActionAlerts(patch);
    }

    async function ackRejectedAlert(entity, id, silent = false) {
      try {
        const { error } = await sb.rpc('rpc_ack_rejected_alert', { p_entity: entity, p_id: Number(id) });
        if (error) {
          if (!silent) toast('تعذر تأكيد الاطلاع: ' + error.message, 'error');
          return false;
        }
        if (entity === 'transfer') {
          const row = (state.transfers || []).find(x => Number(x.id) === Number(id));
          if (row) row.sender_ack_at = new Date().toISOString();
          renderTransfersTables();
        } else if (entity === 'stock_request') {
          const row = (cachedStockRequests || []).find(x => Number(x.id) === Number(id));
          if (row) row.sender_ack_at = new Date().toISOString();
          const myBr = Number(userProfile?.branch_id || 0);
          const isAdmin = userProfile?.role === 'admin';
          const inP = cachedStockRequests.filter(r => r.status === 'pending' && (isAdmin || Number(r.to_branch_id) === myBr)).length;
          const rejU = cachedStockRequests.filter(r => r.status === 'cancelled' && !r.sender_ack_at && Number(r.from_branch_id) === myBr).length;
          updateStockRequestAlertBadges(inP, rejU);
          renderStockRequestsLists();
        } else if (entity === 'bad_debt') {
          const row = (cachedBadDebts || []).find(x => Number(x.id) === Number(id));
          if (row) row.sender_ack_at = new Date().toISOString();
          await fetchBadDebtRequests();
        }
        if (!silent) toast('تم تأكيد الاطلاع وإخفاء التنبيه ✓', 'success');
        return true;
      } catch (err) {
        if (!silent) toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
        return false;
      }
    }

    function getDefaultMainWarehouseId(excludeBranchId = null) {
      const warehouses = (state.branches || []).filter(b => b.is_active && b.is_warehouse && b.branch_type === 'branch' && Number(b.id) !== Number(excludeBranchId));
      const mainWh = warehouses.find(b => b.can_view_all_stock === true);
      if (mainWh) return Number(mainWh.id);
      return warehouses.length ? Number(warehouses[0].id) : null;
    }

    function initStockRequestsPanel() {
      const fromEl = document.getElementById('req-from-branch');
      if (fromEl && userProfile?.role === 'admin' && !fromEl.value) {
        const firstBr = (state.branches || []).find(b => b.is_active && b.branch_type === 'branch');
        if (firstBr) fromEl.value = String(firstBr.id);
      }
      const myBr = userProfile?.role === 'admin' ? Number(fromEl?.value || 0) : Number(userProfile?.branch_id || 0);
      const toEl = document.getElementById('req-to-branch');
      if (toEl && !toEl.value) {
        const defTarget = getDefaultMainWarehouseId(myBr);
        if (defTarget) toEl.value = String(defTarget);
      }
      syncSmartItemPicker('req', true);
      renderStockRequestLines();
      fetchStockRequests(false);
    }

    function switchStockRequestTab(tab) {
      activeStockRequestTab = tab === 'out' ? 'out' : 'in';
      document.getElementById('btn-req-tab-in')?.classList.toggle('is-active', activeStockRequestTab === 'in');
      document.getElementById('btn-req-tab-out')?.classList.toggle('is-active', activeStockRequestTab === 'out');
      document.getElementById('req-tab-in-wrap')?.classList.toggle('hidden', activeStockRequestTab !== 'in');
      document.getElementById('req-tab-out-wrap')?.classList.toggle('hidden', activeStockRequestTab !== 'out');
    }

    function addStockRequestLine() {
      const itemId = Number(document.getElementById('req-item-select')?.value || 0);
      const qty = Number(document.getElementById('req-item-qty')?.value || 0);
      const noteEl = document.getElementById('req-item-note');
      const note = (noteEl?.value || '').trim().slice(0, 250);
      const item = (state.items || []).find(i => Number(i.id) === itemId);
      if (!item || qty <= 0) {
        toast('اختر مادة ثم أدخل كمية مطلوبة أكبر من صفر', 'error');
        return;
      }
      if (isItemIntegerOnly(item, 'base') && !isStrictIntegerQty(qty)) {
        toast(`المادة «${item.name}» قطع صحيحة ولا تقبل الكسور في الطلبيات`, 'error');
        document.getElementById('req-item-qty')?.focus();
        return;
      }
      const cleanQty = isItemIntegerOnly(item, 'base') ? Math.round(qty) : Number(qty.toFixed(4));
      const ex = reqDraftLines.find(x => Number(x.item_id) === itemId);
      if (ex) {
        ex.requested_qty = isItemIntegerOnly(item, 'base') ? Math.round(ex.requested_qty + cleanQty) : Number((ex.requested_qty + cleanQty).toFixed(4));
        if (note) {
          ex.item_note = ex.item_note
            ? (ex.item_note === note ? ex.item_note : `${ex.item_note} | ${note}`.slice(0, 250))
            : note;
        }
      } else {
        reqDraftLines.push({ item_id: itemId, name: item.name, requested_qty: cleanQty, item_note: note });
      }
      document.getElementById('req-item-qty').value = '';
      if (noteEl) noteEl.value = '';
      clearSmartPickerSelection('req');
      renderStockRequestLines();
    }

    function updateStockRequestDraftQty(idx, rawVal) {
      const val = Number(rawVal);
      if (!reqDraftLines[idx]) return;
      if (!Number.isFinite(val) || val <= 0) {
        toast('الكمية المطلوبة يجب أن تكون أكبر من صفر', 'error');
        renderStockRequestLines();
        return;
      }
      const itObj = (state.items || []).find(i => Number(i.id) === Number(reqDraftLines[idx].item_id));
      if (itObj && isItemIntegerOnly(itObj, 'base') && !isStrictIntegerQty(val)) {
        toast(`المادة «${itObj.name}» قطع صحيحة ولا تقبل الكسور`, 'error');
        renderStockRequestLines();
        return;
      }
      reqDraftLines[idx].requested_qty = (itObj && isItemIntegerOnly(itObj, 'base')) ? Math.round(val) : Number(val.toFixed(4));
      renderStockRequestLines();
    }

    function updateStockRequestDraftNote(idx, rawVal) {
      if (!reqDraftLines[idx]) return;
      reqDraftLines[idx].item_note = String(rawVal || '').trim().slice(0, 250);
    }

    function removeStockRequestDraftLine(idx) {
      reqDraftLines.splice(idx, 1);
      renderStockRequestLines();
    }

    function renderStockRequestLines() {
      const tbody = document.getElementById('req-lines-body');
      const mobileBox = document.getElementById('req-lines-mobile-body');
      if (!tbody || !mobileBox) return;
      if (!reqDraftLines.length) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد مواد مضافة للطلبية بعد</td></tr>`;
        mobileBox.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:12px;margin-bottom:0;">لا توجد مواد مضافة للطلبية بعد</div>`;
        return;
      }
      tbody.innerHTML = reqDraftLines.map((l, i) => `
        <tr>
          <td class="num font-bold" style="text-align:center;">${i + 1}</td>
          <td class="font-bold">${escapeHtmlText(l.name)}</td>
          <td><input type="number" step="any" min="0.0001" dir="ltr" value="${l.requested_qty}" onchange="updateStockRequestDraftQty(${i}, this.value)" style="min-height:34px;padding:4px 8px;font-size:13.5px;font-weight:700;max-width:120px;background:#ffffff;" /></td>
          <td><input type="text" maxlength="250" value="${escapeHtmlText(l.item_note || '')}" placeholder="مثال: 2 كيس 25 + 1 كيس 10..." oninput="updateStockRequestDraftNote(${i}, this.value)" style="min-height:34px;padding:4px 8px;font-size:12.5px;background:#ffffff;" /></td>
          <td style="text-align:center;"><button type="button" class="btn-danger btn-sm" onclick="removeStockRequestDraftLine(${i})">حذف</button></td>
        </tr>`).join('');
      mobileBox.innerHTML = reqDraftLines.map((l, i) => `
        <div class="inv-line-card" style="padding:9px 11px;margin-bottom:6px;">
          <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
            <div style="flex:1;min-width:130px;"><span class="badge badge-info num">${i + 1}</span> <strong>${escapeHtmlText(l.name)}</strong></div>
            <div class="flex items-center gap-1">
              <input type="number" step="any" min="0.0001" dir="ltr" value="${l.requested_qty}" onchange="updateStockRequestDraftQty(${i}, this.value)" style="width:88px;min-height:34px;padding:4px 8px;font-size:13.5px;font-weight:700;background:#ffffff;" />
              <button type="button" class="btn-danger btn-sm" style="min-height:34px;padding:4px 10px;" onclick="removeStockRequestDraftLine(${i})">حذف</button>
            </div>
          </div>
          <div style="margin-top:6px;">
            <input type="text" maxlength="250" value="${escapeHtmlText(l.item_note || '')}" placeholder="📝 ملاحظة التعبئة / الأحجام (اختياري)..." oninput="updateStockRequestDraftNote(${i}, this.value)" style="min-height:34px;padding:4px 9px;font-size:12.5px;background:#ffffff;" />
          </div>
        </div>`).join('');
    }

    function fillStockRequestFromBranchShortages() {
      const fromBrId = userProfile?.role === 'admin'
        ? Number(document.getElementById('req-from-branch')?.value || 0)
        : Number(userProfile?.branch_id || 0);
      if (!fromBrId) {
        toast('اختر الفرع الطالب أولاً', 'error');
        return;
      }
      const activeItemsMap = new Map((state.items || []).filter(i => i.is_active).map(i => [Number(i.id), i]));
      let addedCount = 0;
      for (const bs of (state.branchStock || [])) {
        if (Number(bs.branch_id) !== fromBrId) continue;
        const minQ = Number(bs.min_qty || 0);
        const curQ = Number(bs.qty || 0);
        if (minQ <= 0 || curQ > minQ) continue;
        const it = activeItemsMap.get(Number(bs.item_id));
        if (!it) continue;
        const rawShort = Math.max(0, minQ - curQ);
        const reqQ = it.allow_decimals ? Number(rawShort.toFixed(3)) : Math.max(1, Math.ceil(rawShort));
        if (reqQ <= 0) continue;
        const ex = reqDraftLines.find(x => Number(x.item_id) === Number(it.id));
        if (ex) {
          if (reqQ > ex.requested_qty) ex.requested_qty = reqQ;
        } else {
          reqDraftLines.push({ item_id: Number(it.id), name: it.name, requested_qty: reqQ, item_note: '' });
        }
        addedCount++;
      }
      if (!addedCount) {
        toast('لا توجد مواد وصلت للحد الأدنى في هذا الفرع حالياً ✓', 'info');
        return;
      }
      renderStockRequestLines();
      toast(`تم سحب ${addedCount} مادة من نواقص الفرع تلقائياً ✓`, 'success');
    }

    function resetStockRequestForm() {
      document.getElementById('req-edit-id').value = '';
      document.getElementById('req-form-title').textContent = '📋 طلبية مواد جديدة من مستودع';
      document.getElementById('btn-cancel-req-edit')?.classList.add('hidden');
      const saveBtn = document.getElementById('btn-save-req');
      if (saveBtn) saveBtn.textContent = '📤 إرسال الطلبية للمستودع المستهدف';
      document.getElementById('req-notes').value = '';
      document.getElementById('req-item-qty').value = '';
      const reqNoteEl = document.getElementById('req-item-note');
      if (reqNoteEl) reqNoteEl.value = '';
      clearSmartPickerSelection('req');
      reqDraftLines = [];
      pendingStockReqSubmitId = null;
      renderStockRequestLines();
    }

    function editPendingStockRequest(requestId) {
      const req = cachedStockRequests.find(r => Number(r.id) === Number(requestId));
      if (!req || req.status !== 'pending') return;
      document.getElementById('req-edit-id').value = String(req.id);
      document.getElementById('req-form-title').textContent = `✏️ تعديل الطلبية ${req.doc_no || '#' + req.id}`;
      document.getElementById('btn-cancel-req-edit')?.classList.remove('hidden');
      const saveBtn = document.getElementById('btn-save-req');
      if (saveBtn) saveBtn.textContent = '💾 حفظ تعديلات الطلبية';
      const fromEl = document.getElementById('req-from-branch');
      if (fromEl && userProfile?.role === 'admin') fromEl.value = String(req.from_branch_id);
      const toEl = document.getElementById('req-to-branch');
      if (toEl) toEl.value = String(req.to_branch_id);
      document.getElementById('req-notes').value = req.notes || '';
      reqDraftLines = (req.items || []).map(li => ({
        item_id: Number(li.item_id),
        name: getItemName(li.item_id),
        requested_qty: Number(li.requested_qty || 0),
        item_note: String(li.item_note || '').trim()
      })).filter(x => x.requested_qty > 0);
      renderStockRequestLines();
      openStockRequestView('new', true);
    }

    async function submitStockRequest() {
      if (stockReqSubmitLock) return;
      const editIdRaw = document.getElementById('req-edit-id')?.value || '';
      const editId = editIdRaw ? Number(editIdRaw) : null;
      const fromBr = userProfile?.role === 'admin'
        ? Number(document.getElementById('req-from-branch')?.value || 0)
        : Number(userProfile?.branch_id || 0);
      const toBr = Number(document.getElementById('req-to-branch')?.value || 0);
      if (!fromBr || !toBr) {
        toast('يرجى تحديد الفرع الطالب والمستودع المستهدف', 'error');
        return;
      }
      if (fromBr === toBr) {
        toast('لا يمكن طلب بضاعة من نفس الفرع', 'error');
        return;
      }
      if (!reqDraftLines.length) {
        toast('أضف مادة واحدة على الأقل إلى الطلبية', 'error');
        return;
      }
      const btn = document.getElementById('btn-save-req');
      if (!editId && !pendingStockReqSubmitId) pendingStockReqSubmitId = genClientReqId();
      stockReqSubmitLock = true;
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_save_stock_request', {
          p_request_id: editId,
          p_from_branch_id: fromBr,
          p_to_branch_id: toBr,
          p_notes: document.getElementById('req-notes')?.value?.trim() || null,
          p_items: reqDraftLines.map(l => ({ item_id: l.item_id, requested_qty: l.requested_qty, item_note: (l.item_note || '').trim() || null })),
          p_client_request_id: editId ? null : pendingStockReqSubmitId
        });
        if (error) {
          toast('خطأ: ' + error.message, 'error');
          return;
        }
        toast(editId ? `تم حفظ تعديلات الطلبية ${data?.doc_no || ''} ✓` : `تم إرسال الطلبية ${data?.doc_no || ''} بنجاح ✓`, 'success');
        resetStockRequestForm();
        switchStockRequestTab('out');
        openStockRequestView('log', true);
        await fetchStockRequests(true);
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        stockReqSubmitLock = false;
        if (btn) btn.disabled = false;
      }
    }

    async function fetchStockRequests(showToast = false) {
      if (!sb || !userProfile || !['admin', 'branch'].includes(userProfile.role)) return;
      const inWrap = document.getElementById('req-tab-in-wrap');
      if (inWrap && !cachedStockRequests.length) {
        inWrap.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:16px;">جاري تحميل الطلبيات...</div>`;
      }
      const { data, error } = await sb.rpc('rpc_list_stock_requests', { p_limit: 50 });
      if (error) {
        if (showToast) toast('خطأ في جلب الطلبيات: ' + error.message, 'error');
        return;
      }
      cachedStockRequests = Array.isArray(data) ? data : [];
      const myBr = Number(userProfile?.branch_id || 0);
      const isAdmin = userProfile?.role === 'admin';
      const inPending = cachedStockRequests.filter(r => r.status === 'pending' && (isAdmin || Number(r.to_branch_id) === myBr)).length;
      const rejUnacked = cachedStockRequests.filter(r => r.status === 'cancelled' && !r.sender_ack_at && Number(r.from_branch_id) === myBr).length;
      updateStockRequestAlertBadges(inPending, rejUnacked);
      renderStockRequestsLists();
      if (showToast) toast('تم تحديث طلبيات المواد ✓', 'success');
    }

    function setReqFulfillRowQty(reqId, itemId, qtyVal) {
      const inp = document.getElementById(`req-ful-qty-${reqId}-${itemId}`);
      if (!inp) return;
      const clean = Math.max(0, Number(Number(qtyVal || 0).toFixed(4)));
      inp.value = String(clean);
    }

    async function fulfillStockRequest(requestId) {
      const req = cachedStockRequests.find(r => Number(r.id) === Number(requestId));
      if (!req || req.status !== 'pending') return;
      const itemsPayload = [];
      let totalSend = 0;
      for (const li of (req.items || [])) {
        const inp = document.getElementById(`req-ful-qty-${req.id}-${li.item_id}`);
        const q = Math.max(0, Number(inp ? inp.value : li.requested_qty));
        const itObj = (state.items || []).find(i => Number(i.id) === Number(li.item_id));
        if (q > 0 && itObj && isItemIntegerOnly(itObj, 'base') && !isStrictIntegerQty(q)) {
          toast(`المادة «${itObj.name}» قطع صحيحة ولا تقبل الكسور عند التجهيز`, 'error');
          inp?.focus();
          return;
        }
        const cleanQ = (itObj && isItemIntegerOnly(itObj, 'base')) ? Math.round(q) : Number(q.toFixed(4));
        itemsPayload.push({ item_id: Number(li.item_id), fulfilled_qty: cleanQ });
        totalSend += cleanQ;
      }
      if (totalSend <= 0) {
        toast('أدخل كمية أكبر من صفر لمادة واحدة على الأقل قبل الإرسال', 'error');
        return;
      }
      const ok = await uiConfirm(
        `سيتم اعتماد الكميات المدخلة للطلبية (${req.doc_no || '#' + req.id}) وإرسالها فوراً كبضاعة بالطريق إلى «${getBranchName(req.from_branch_id)}».`,
        'تأكيد تجهيز وإرسال الطلبية',
        '🚚 اعتماد وإرسال الآن'
      );
      if (!ok) return;

      const btn = document.getElementById(`btn-fulfill-req-${req.id}`);
      if (btn) btn.disabled = true;
      try {
        const extraNote = document.getElementById(`req-ful-note-${req.id}`)?.value?.trim() || null;
        const { data, error } = await sb.rpc('rpc_fulfill_stock_request', {
          p_request_id: Number(req.id),
          p_items: itemsPayload,
          p_notes: extraNote,
          p_client_request_id: genClientReqId()
        });
        if (error) {
          toast('خطأ: ' + error.message, 'error');
          return;
        }
        toast(`تم تجهيز الطلبية وإصدار أمر التحويل (${data?.transfer_doc_no || ''}) كبضاعة بالطريق ✓`, 'success');
        await refreshPartialData({ stock: true, transfers: true });
        await fetchStockRequests(false);
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    async function cancelStockRequest(requestId) {
      const req = cachedStockRequests.find(r => Number(r.id) === Number(requestId));
      if (!req || req.status !== 'pending') return;
      const reason = await uiPrompt(`هل تريد إلغاء الطلبية (${req.doc_no || '#' + req.id})؟ يمكنك كتابة السبب (اختياري):`, 'إلغاء طلبية مواد', 'إلغاء الطلبية', 'سبب الإلغاء (اختياري)...');
      if (reason === null) return;
      const { error } = await sb.rpc('rpc_cancel_stock_request', {
        p_request_id: Number(req.id),
        p_reason: reason.trim() || null
      });
      if (error) {
        toast('خطأ: ' + error.message, 'error');
        return;
      }
      toast(`تم إلغاء الطلبية ${req.doc_no || ''} ✓`, 'info');
      await fetchStockRequests(false);
    }

    function openRedirectStockRequestModal(requestId) {
      const req = cachedStockRequests.find(r => Number(r.id) === Number(requestId));
      if (!req || req.status !== 'pending') return;
      document.getElementById('req-redir-id').value = String(req.id);
      document.getElementById('req-redir-sub').textContent = `الطلبية ${req.doc_no || '#' + req.id} • واردة من: ${getBranchName(req.from_branch_id)}`;
      document.getElementById('req-redir-note').value = '';
      const sel = document.getElementById('req-redir-target');
      const candidates = (state.branches || []).filter(b =>
        b.is_active && b.is_warehouse && b.branch_type === 'branch' &&
        Number(b.id) !== Number(req.from_branch_id) &&
        Number(b.id) !== Number(req.to_branch_id)
      );
      sel.innerHTML = `<option value="">-- اختر المستودع البديل --</option>` +
        candidates.map(b => `<option value="${b.id}">${escapeHtmlText(b.name)}</option>`).join('');
      document.getElementById('req-redirect-modal')?.classList.remove('hidden');
    }

    function closeRedirectStockRequestModal() {
      document.getElementById('req-redirect-modal')?.classList.add('hidden');
    }

    async function submitRedirectStockRequest() {
      const reqId = Number(document.getElementById('req-redir-id')?.value || 0);
      const newToId = Number(document.getElementById('req-redir-target')?.value || 0);
      if (!reqId || !newToId) {
        toast('اختر المستودع البديل أولاً', 'error');
        return;
      }
      const btn = document.getElementById('btn-confirm-req-redir');
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_redirect_stock_request', {
          p_request_id: reqId,
          p_new_to_branch_id: newToId,
          p_note: document.getElementById('req-redir-note')?.value?.trim() || null
        });
        if (error) {
          toast('خطأ: ' + error.message, 'error');
          return;
        }
        closeRedirectStockRequestModal();
        toast(`تم توجيه الطلبية إلى «${data?.to_branch_name || getBranchName(newToId)}» بنجاح ✓`, 'success');
        await fetchStockRequests(false);
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    function renderStockRequestsLists() {
      const inWrap = document.getElementById('req-tab-in-wrap');
      const outWrap = document.getElementById('req-tab-out-wrap');
      if (!inWrap || !outWrap) return;
      const myBr = Number(userProfile?.branch_id || 0);
      const isAdmin = userProfile?.role === 'admin';

      const incoming = cachedStockRequests.filter(r => isAdmin || Number(r.to_branch_id) === myBr);
      const outgoing = cachedStockRequests.filter(r => isAdmin || Number(r.from_branch_id) === myBr);

      const inPendingCnt = incoming.filter(r => r.status === 'pending').length;
      const outPendingCnt = outgoing.filter(r => r.status === 'pending').length;
      const inCntEl = document.getElementById('req-in-pending-cnt');
      const outCntEl = document.getElementById('req-out-pending-cnt');
      if (inCntEl) inCntEl.textContent = fmt(inPendingCnt, 0);
      if (outCntEl) outCntEl.textContent = fmt(outPendingCnt, 0);

      const renderStatusBadge = (r) => {
        if (r.status === 'pending') return '<span class="badge badge-info">⏳ بانتظار التجهيز</span>';
        if (r.status === 'fulfilled') return `<span class="badge badge-success">✅ نُفّذت${r.transfer_doc_no ? ' • ' + escapeHtmlText(r.transfer_doc_no) : ''}</span>`;
        return '<span class="badge badge-danger">❌ ملغاة</span>';
      };

      if (!incoming.length) {
        inWrap.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:18px;">لا توجد طلبيات واردة حالياً ✓</div>`;
      } else {
        inWrap.innerHTML = incoming.map(r => {
          const isPend = r.status === 'pending';
          const dtStr = formatDocDateTime(r.request_date, r.created_at, { html: false });
          const redirTag = r.redirected_from_branch_id
            ? `<span class="badge badge-warning">↪️ محوّلة من ${escapeHtmlText(getBranchName(r.redirected_from_branch_id))}</span>`
            : '';
          const linesHtml = (r.items || []).map(li => {
            const it = (state.items || []).find(x => Number(x.id) === Number(li.item_id));
            const uName = it ? getUnitName(it.unit_id) : '';
            const myAvail = getStockQty(Number(r.to_branch_id), Number(li.item_id));
            const reqQ = Number(li.requested_qty || 0);
            const fulQ = Number(li.fulfilled_qty || 0);
            const noteHtml = li.item_note ? `<div><span class="req-item-note-pill">📝 ${escapeHtmlText(li.item_note)}</span></div>` : '';
            if (isPend) {
              const suggestAvail = Math.min(reqQ, Math.max(0, myAvail));
              return `
                <div class="req-line-row">
                  <div style="flex:1;min-width:150px;">
                    <div class="font-bold">${escapeHtmlText(getItemName(li.item_id))} <span class="text-xs text-muted">${uName ? '(' + escapeHtmlText(uName) + ')' : ''}</span></div>
                    <div class="text-xs text-muted">المطلوب: <strong class="num">${fmt(reqQ, 3)}</strong> • المتوفر عندي: <strong class="num" style="color:${myAvail >= reqQ ? '#15803d' : '#b45309'};">${fmt(myAvail, 3)}</strong></div>
                    ${noteHtml}
                  </div>
                  <div class="flex items-center gap-1">
                    <button type="button" class="btn-outline btn-sm" style="min-height:34px;padding:3px 8px;font-size:11.5px;" onclick="setReqFulfillRowQty(${r.id}, ${li.item_id}, ${suggestAvail})" title="ضبط على المتوفر لدي">متاح</button>
                    <input type="number" id="req-ful-qty-${r.id}-${li.item_id}" step="any" min="0" dir="ltr" value="${suggestAvail}" style="width:86px;min-height:36px;height:36px;padding:4px 7px;font-size:13.5px;font-weight:800;text-align:center;background:#ffffff;" />
                  </div>
                </div>`;
            }
            const diffBadge = r.status === 'fulfilled' && Math.abs(fulQ - reqQ) > 0.0001
              ? (fulQ === 0
                  ? '<span class="badge badge-danger">لم يُرسل (0)</span>'
                  : `<span class="badge badge-warning">أُرسل ${fmt(fulQ, 3)} من ${fmt(reqQ, 3)}</span>`)
              : (r.status === 'fulfilled' ? `<span class="badge badge-success">أُرسل كامل (${fmt(fulQ, 3)})</span>` : '');
            return `
              <div class="req-line-row">
                <div style="flex:1;min-width:140px;">
                  <div class="font-bold">${escapeHtmlText(getItemName(li.item_id))}</div>
                  ${noteHtml}
                </div>
                <div class="text-xs">مطلوب: <strong class="num">${fmt(reqQ, 3)}</strong> ${diffBadge}</div>
              </div>`;
          }).join('');

          const actionsHtml = isPend ? `
            <div class="mt-2">
              <input type="text" id="req-ful-note-${r.id}" placeholder="ملاحظة على الإرسالية (اختياري)..." style="min-height:36px;padding:5px 10px;font-size:12.5px;margin-bottom:8px;background:#ffffff;" />
              <div class="flex gap-1 flex-wrap">
                <button type="button" id="btn-fulfill-req-${r.id}" class="btn-primary btn-sm" style="flex:1;min-width:170px;" onclick="fulfillStockRequest(${r.id})">🚚 اعتماد وإرسال كبضاعة بالطريق</button>
                <button type="button" class="btn-outline btn-sm" onclick="openRedirectStockRequestModal(${r.id})">↪️ توجيه لفرع آخر</button>
                <button type="button" class="btn-danger btn-sm" onclick="cancelStockRequest(${r.id})">❌ رفض</button>
              </div>
            </div>` : '';

          return `
            <div class="req-card ${isPend ? 'is-pending' : ''}">
              <div class="req-card-hdr">
                <div class="flex items-center gap-1 flex-wrap">
                  <span class="badge badge-gray num">${escapeHtmlText(r.doc_no || '#' + r.id)}</span>
                  <span>من: ${renderBranchBadge(r.from_branch_id)}</span>
                  ${isAdmin ? `<span>← إلى: ${renderBranchBadge(r.to_branch_id)}</span>` : ''}
                  ${redirTag}
                </div>
                <div class="flex items-center gap-1 flex-wrap">
                  ${renderStatusBadge(r)}
                  <span class="text-xs text-muted num">${escapeHtmlText(dtStr)}</span>
                  <button type="button" class="btn-secondary btn-sm" style="min-height:28px;padding:2px 8px;font-size:11.5px;" onclick="openStockRequestPdfDirect(${r.id})" title="معاينة PDF أو إرسال واتساب">${uiIcon('file')} PDF</button>
                </div>
              </div>
              ${r.notes ? `<div class="text-xs mb-2" style="color:#115e59;font-weight:700;">📝 ${escapeHtmlText(r.notes)}</div>` : ''}
              ${r.cancel_reason ? `<div class="text-xs mb-2" style="color:#b91c1c;font-weight:700;">❌ سبب الإلغاء: ${escapeHtmlText(r.cancel_reason)}</div>` : ''}
              ${linesHtml}
              ${actionsHtml}
            </div>`;
        }).join('');
      }

      if (!outgoing.length) {
        outWrap.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:18px;">لم ترسل أي طلبيات مواد بعد</div>`;
      } else {
        outWrap.innerHTML = outgoing.map(r => {
          const isPend = r.status === 'pending';
          const dtStr = formatDocDateTime(r.request_date, r.created_at, { html: false });
          const redirTag = r.redirected_from_branch_id
            ? `<span class="badge badge-warning">↪️ أُعيد توجيهها من ${escapeHtmlText(getBranchName(r.redirected_from_branch_id))}</span>`
            : '';
          const linesHtml = (r.items || []).map(li => {
            const reqQ = Number(li.requested_qty || 0);
            const fulQ = Number(li.fulfilled_qty || 0);
            const diffBadge = r.status === 'fulfilled'
              ? (Math.abs(fulQ - reqQ) > 0.0001
                  ? (fulQ === 0
                      ? '<span class="badge badge-danger">غير متوفر (0)</span>'
                      : `<span class="badge badge-warning">أُرسل ${fmt(fulQ, 3)} / نقص ${fmt(Math.max(0, reqQ - fulQ), 3)}</span>`)
                  : `<span class="badge badge-success">أُرسل ${fmt(fulQ, 3)} ✓</span>`)
              : '';
            const outNoteHtml = li.item_note ? `<div><span class="req-item-note-pill">📝 ${escapeHtmlText(li.item_note)}</span></div>` : '';
            return `
              <div class="req-line-row">
                <div style="flex:1;min-width:140px;">
                  <div class="font-bold">${escapeHtmlText(getItemName(li.item_id))}</div>
                  ${outNoteHtml}
                </div>
                <div class="text-xs">مطلوب: <strong class="num">${fmt(reqQ, 3)}</strong> ${diffBadge}</div>
              </div>`;
          }).join('');

          const isRejUnacked = r.status === 'cancelled' && !r.sender_ack_at && Number(r.from_branch_id) === myBr;
          const outActions = isPend ? `
            <div class="flex gap-1 flex-wrap mt-2">
              <button type="button" class="btn-outline btn-sm" onclick="editPendingStockRequest(${r.id})">✏️ تعديل الطلبية</button>
              <button type="button" class="btn-danger btn-sm" onclick="cancelStockRequest(${r.id})">❌ إلغاء الطلبية</button>
            </div>` : (isRejUnacked ? `
            <div class="flex gap-1 flex-wrap mt-2">
              <button type="button" class="btn-warning btn-sm" onclick="ackRejectedAlert('stock_request', ${r.id})">✓ تم الاطلاع (إخفاء التنبيه)</button>
            </div>` : '');

          return `
            <div class="req-card ${isPend ? 'is-pending' : (isRejUnacked ? 'is-rejected-unacked' : '')}">
              <div class="req-card-hdr">
                <div class="flex items-center gap-1 flex-wrap">
                  <span class="badge badge-gray num">${escapeHtmlText(r.doc_no || '#' + r.id)}</span>
                  <span>إلى: ${renderBranchBadge(r.to_branch_id)}</span>
                  ${redirTag}
                </div>
                <div class="flex items-center gap-1 flex-wrap">
                  ${renderStatusBadge(r)}
                  <span class="text-xs text-muted num">${escapeHtmlText(dtStr)}</span>
                  <button type="button" class="btn-secondary btn-sm" style="min-height:28px;padding:2px 8px;font-size:11.5px;" onclick="openStockRequestPdfDirect(${r.id})" title="معاينة PDF أو إرسال واتساب">${uiIcon('file')} PDF</button>
                </div>
              </div>
              ${r.notes ? `<div class="text-xs mb-2" style="color:#115e59;font-weight:700;">📝 ${escapeHtmlText(r.notes)}</div>` : ''}
              ${r.cancel_reason ? `<div class="text-xs mb-2" style="color:#b91c1c;font-weight:700;">❌ سبب الإلغاء: ${escapeHtmlText(r.cancel_reason)}</div>` : ''}
              ${linesHtml}
              ${outActions}
            </div>`;
        }).join('');
      }
    }

    let activeDetailTrfLines = [];
    function openTransferDetailModal(transferId) {
      const t = state.transfers.find(x => x.id === transferId); if (!t) return;
      activeDetailTrfId = Number(t.id);
      const isAdmin = userProfile?.role === 'admin';
      document.getElementById('trfd-title').textContent = `تحويل مخزني ${t.doc_no || t.id}`;
      const trfSentStr = formatDocDateTime(t.transfer_date, t.sent_at || t.created_at, { html: false });
      const trfResStr = t.resolved_at ? ` • الحسم: ${formatStmtDateTime(t.resolved_at)}` : '';
      document.getElementById('trfd-meta').textContent = `من: ${getBranchName(t.from_branch_id)} ← إلى: ${getBranchName(t.to_branch_id)} • ${trfSentStr}${trfResStr}`;
      document.getElementById('trfd-search').value = '';
      activeDetailTrfLines = (t.transfer_items || []).map((li, idx) => ({ seq: idx + 1, name: getItemName(li.item_id), qty: Number(li.qty || 0), item_note: String(li.item_note || '').trim() }));
      document.getElementById('trfd-count').textContent = activeDetailTrfLines.length;
      document.getElementById('trfd-total-qty').textContent = fmt(activeDetailTrfLines.reduce((s, r) => s + r.qty, 0), 4);
      filterTransferDetailLines();

      const notesBox = document.getElementById('trfd-notes-box');
      if (notesBox) {
        const parts = [];
        if (t.reject_reason) {
          parts.push(`<div style="background:#fee2e2;color:#991b1b;border:1px solid #fecaca;border-radius:8px;padding:7px 10px;font-weight:700;margin-bottom:5px;">❌ سبب الرفض: ${escapeHtmlText(t.reject_reason)}</div>`);
        }
        if (t.notes) {
          parts.push(`<div>📝 ملاحظات الإرسالية: ${escapeHtmlText(t.notes)}</div>`);
        }
        if (parts.length) {
          notesBox.innerHTML = parts.join('');
          notesBox.classList.remove('hidden');
        } else {
          notesBox.innerHTML = '';
          notesBox.classList.add('hidden');
        }
      }
      const canResend = t.status === 'rejected' && t.transfer_type === 'stock' && (isAdmin || Number(t.from_branch_id) === Number(userProfile?.branch_id));
      document.getElementById('trfd-resend-btn')?.classList.toggle('hidden', !canResend);

      document.getElementById('trf-detail-modal').classList.remove('hidden');
      pushNavHistory('modal-trf');
    }
    function filterTransferDetailLines() {
      const q = (document.getElementById('trfd-search').value || '').trim().toLowerCase();
      document.getElementById('trfd-lines-body').innerHTML = activeDetailTrfLines
        .filter(r => !q || r.name.toLowerCase().includes(q) || (r.item_note || '').toLowerCase().includes(q))
        .map(r => `<tr><td class="num font-bold" style="text-align:center;">${r.seq}</td><td class="font-bold">${escapeHtmlText(r.name)}</td><td class="num font-bold">${fmt(r.qty, 4)}</td><td>${r.item_note ? `<span class="req-item-note-pill">📝 ${escapeHtmlText(r.item_note)}</span>` : '<span class="text-muted">—</span>'}</td></tr>`)
        .join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لا توجد بنود</td></tr>`;
    }
    function closeTransferDetailModal() { document.getElementById('trf-detail-modal').classList.add('hidden'); }

    function renderStockTransferPdfDoc(trfObj, lines, opts = {}) {
      const isDraft = opts.isDraft === true;
      const docNo = trfObj.doc_no || (isDraft ? 'مسودة إرسالية' : `#${trfObj.id}`);
      const fromName = getBranchName(trfObj.from_branch_id);
      const toName = getBranchName(trfObj.to_branch_id);
      const statusMap = {
        draft: 'مسودة (قبل الإرسال)',
        in_transit: 'بالطريق (بانتظار الاستلام)',
        received: 'مستلَم ومطابَق ✓',
        rejected: 'مرفوض'
      };
      const statusLbl = statusMap[isDraft ? 'draft' : trfObj.status] || (trfObj.status || '—');
      const sentStr = formatDocDateTime(
        trfObj.transfer_date || getLocalIsoDate(new Date().toISOString()),
        trfObj.sent_at || trfObj.created_at,
        { html: false }
      );
      const resStr = trfObj.resolved_at ? formatStmtDateTime(trfObj.resolved_at) : '';
      const totalQty = (lines || []).reduce((s, r) => s + Number(r.qty || 0), 0);

      const rowsHtml = (lines || []).map((r, idx) => {
        const it = (state.items || []).find(x => Number(x.id) === Number(r.item_id));
        const name = r.name || it?.name || getItemName(r.item_id);
        const catName = it ? (getCategoryNameById(it.category_id) || '—') : '—';
        const unitName = it ? (getUnitName(it.unit_id) || '—') : '—';
        const qty = Number(r.qty || 0);
        const noteTxt = String(r.item_note || '').trim();
        return `
          <tr>
            <td class="center num">${idx + 1}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(name)}</td>
            <td>${escapeHtmlText(catName)}</td>
            <td>${escapeHtmlText(unitName)}</td>
            <td class="num bold">${fmt(qty, 4)}</td>
            <td style="text-align:right;">${noteTxt ? escapeHtmlText(noteTxt) : '—'}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="6" class="center">لا توجد مواد مسجّلة في هذه الإرسالية</td></tr>`;

      const metaItems = [
        { label: 'رقم الإرسالية', value: docNo },
        { label: 'التاريخ والوقت', value: sentStr },
        { label: 'من مستودع', value: fromName },
        { label: 'إلى مستودع', value: toName },
        { label: 'الحالة', value: statusLbl },
        ...(resStr ? [{ label: 'وقت الحسم', value: resStr }] : []),
        ...(trfObj.notes ? [{ label: 'ملاحظات', value: trfObj.notes }] : []),
        ...(trfObj.reject_reason ? [{ label: 'سبب الرفض', value: trfObj.reject_reason }] : [])
      ];

      const summaryBoxes = [
        { label: 'عدد الأصناف', value: fmt((lines || []).length, 0), num: true },
        { label: 'إجمالي الكميات', value: fmt(totalQty, 3), num: true, accent: true }
      ];

      const footerParts = [];
      if (trfObj.notes) footerParts.push(`ملاحظات الإرسالية: ${trfObj.notes}`);
      if (trfObj.reject_reason) footerParts.push(`سبب الرفض: ${trfObj.reject_reason}`);

      openStyledPrintPdf({
        reportTitle: isDraft ? 'مسودة إرسالية تحويل مخزني' : `إرسالية تحويل مخزني — ${docNo}`,
        branchId: trfObj.from_branch_id ? Number(trfObj.from_branch_id) : null,
        metaItems,
        summaryBoxes,
        headers: ['#', 'المادة', 'الصنف', 'الوحدة', 'الكمية', 'ملاحظة / التعبئة'],
        rowsHtml,
        footerNote: footerParts.join(' • '),
        showSignatures: true,
        signatureLabels: ['توقيع المُرسِل (المستودع المُرسل)', 'توقيع المُستلِم (المستودع المستلم)']
      });
    }

    function previewDraftStockTransferPdf() {
      if (!trfLines.length) {
        toast('أضف مادة واحدة على الأقل لمعاينة الإرسالية', 'error');
        return;
      }
      const fromBr = Number(document.getElementById('trf-stock-from')?.value || 0);
      const toBr = Number(document.getElementById('trf-stock-to')?.value || 0);
      if (!fromBr || !toBr) {
        toast('اختر المستودع المرسل والمستلم أولاً', 'error');
        return;
      }
      const trfObj = {
        doc_no: 'مسودة إرسالية',
        transfer_date: getLocalIsoDate(new Date().toISOString()),
        from_branch_id: fromBr,
        to_branch_id: toBr,
        status: 'draft',
        notes: (document.getElementById('trf-stock-notes')?.value || '').trim() || ''
      };
      const lines = trfLines.map(l => ({
        item_id: l.item_id,
        name: l.name,
        qty: Number(l.qty || 0),
        item_note: String(l.item_note || '').trim()
      }));
      renderStockTransferPdfDoc(trfObj, lines, { isDraft: true });
    }

    function openTransferPdfDirect(transferId) {
      const t = (state.transfers || []).find(x => Number(x.id) === Number(transferId));
      if (!t || t.transfer_type !== 'stock') {
        toast('تعذر العثور على بيانات التحويل المخزني', 'error');
        return;
      }
      const lines = (t.transfer_items || []).map(li => ({
        item_id: li.item_id,
        name: getItemName(li.item_id),
        qty: Number(li.qty || 0),
        item_note: String(li.item_note || '').trim()
      }));
      renderStockTransferPdfDoc(t, lines, { isDraft: false });
    }

    function exportActiveTransferPdf() {
      if (!activeDetailTrfId) {
        toast('لا يوجد تحويل مفتوح للتصدير', 'error');
        return;
      }
      const id = activeDetailTrfId;
      closeTransferDetailModal();
      openTransferPdfDirect(id);
    }

    // =========================================================================
    // COMPLETE OPERATIONAL PDF SUITE (v84):
    // 1) Individual Voucher Receipt/Payment/FX Slip
    // 2) Parties Balances Directory
    // 3) Internal Stock Request
    // 4) Cash Transfer Receipt
    // 5) Manufacturing Order
    // =========================================================================
    function renderVoucherReceiptPdfDoc(vObj, opts = {}) {
      const isDraft = opts.isDraft === true;
      const friendly = isNonAdminFriendlyUI();
      const vType = String(vObj.voucher_type || '');
      const docNo = vObj.doc_no || (isDraft ? 'مسودة سند' : `#${vObj.id}`);
      const sysRate = Math.max(1, Number(vObj.exchange_rate || state.settings?.exchange_rate || 15000));
      const dealRate = Math.max(1, Number(vObj.deal_rate || sysRate));

      const party = vObj.party_id ? (state.parties || []).find(p => Number(p.id) === Number(vObj.party_id)) : null;
      const acc = vObj.account_id ? (state.accounts || []).find(a => Number(a.id) === Number(vObj.account_id)) : null;

      const typeMap = {
        receipt_customer: 'إيصال سند قبض من زبون',
        payment_customer: 'سند دفع عن / إلى زبون',
        payment_supplier: 'سند دفع لمورد',
        receipt_account: 'سند قبض نقدي',
        payment_account: 'سند دفع / صرف نقدي',
        expense: 'سند صرف مصروف',
        revenue: 'سند قبض إيراد',
        asset_buy: 'سند شراء أصل',
        asset_sell: 'سند بيع أصل',
        liability_pay: 'سند تسديد التزام',
        liability_in: 'سند قبض التزام / قرض',
        capital_in: 'سند إيداع رأس مال',
        drawings_out: 'سند مسحوبات شخصية',
        fx_exchange: 'سند تصريف عملة'
      };
      const titleBase = typeMap[vType] || 'سند مالي';
      const showVchStatus = isDraft || vObj.status !== 'posted';
      const statusLbl = isDraft ? 'مسودة (قبل الترحيل)' : (friendly ? 'ملغى' : 'ملغى عكسياً');
      const dtStr = formatDocDateTime(vObj.voucher_date || getLocalIsoDate(new Date().toISOString()), vObj.created_at, { html: false });

      const isPartyDual = vType === 'receipt_customer' || vType === 'payment_customer' || vType === 'payment_supplier';
      const isPayCust = vType === 'payment_customer';
      const partyCurr = party?.currency || vObj.currency || 'SYP';
      const isUsdCustBlank = (vType === 'receipt_customer' || vType === 'payment_customer') && (partyCurr === 'USD') && isHideUsdStmtBrandingEnabled();

      const metaItems = [
        { label: 'رقم السند', value: docNo },
        { label: 'التاريخ والوقت', value: dtStr },
        ...(!isUsdCustBlank && vObj.branch_id ? [{ label: 'الصندوق / الفرع', value: getBranchName(vObj.branch_id) }] : []),
        ...(party ? [{ label: party.party_type === 'supplier' ? 'المورد' : 'الزبون', value: party.name }] : []),
        ...(acc ? [{ label: 'الحساب', value: acc.name }] : []),
        ...(showVchStatus ? [{ label: 'الحالة', value: statusLbl }] : [])
      ];

      let rowsHtml = '';
      let summaryBoxes = [];
      let headers = ['البند / التفصيل', 'المبلغ / القيمة'];

      if (vType === 'fx_exchange') {
        const fromCurr = vObj.currency || 'USD';
        const toCurr = vObj.target_currency || (fromCurr === 'USD' ? 'SYP' : 'USD');
        const fromAmt = Number(vObj.amount || 0);
        const toAmt = Number(vObj.target_amount || 0);
        const fromStr = fromCurr === 'SYP' ? fmtSypText(fromAmt, 0) : `$${fmt(fromAmt, 3)}`;
        const toStr = toCurr === 'SYP' ? fmtSypText(toAmt, 0) : `$${fmt(toAmt, 3)}`;
        metaItems.push({ label: 'سعر الصرف المنفّذ', value: fmtSypText(dealRate, 2) });
        rowsHtml = `
          <tr><td class="bold" style="text-align:right;">المبلغ الصادر (المُسلَّم)</td><td class="bold">${escapeHtmlText(fromStr)}</td></tr>
          <tr><td class="bold" style="text-align:right;">المبلغ الوارد (المُستلَم)</td><td class="bold">${escapeHtmlText(toStr)}</td></tr>
          <tr><td class="bold" style="text-align:right;">سعر الصرف المنفّذ</td><td class="num bold">${fmt(dealRate, 2)} ل.س / $</td></tr>
          ${vObj.notes ? `<tr><td class="bold" style="text-align:right;">البيان / الملاحظات</td><td style="text-align:right;">${escapeHtmlText(vObj.notes)}</td></tr>` : ''}`;
        summaryBoxes = [
          { label: 'صادر من الصندوق', value: fromStr },
          { label: 'وارد إلى الصندوق', value: toStr, accent: true }
        ];
      } else if (isPartyDual) {
        const paidSyp = Number(vObj.paid_syp || 0);
        const paidUsd = Number(vObj.paid_usd || 0);
        const discAmt = Number(vObj.discount_amount || 0);
        const totalSettled = Number(vObj.settled_amount || vObj.amount || 0);
        const cashSettled = Math.max(0, totalSettled - discAmt);
        const pDec = partyCurr === 'SYP' ? 0 : 3;
        const fmtP = (v) => partyCurr === 'SYP' ? fmtSypText(v, 0) : `$${fmt(v, 3)}`;
        const hasCross = (partyCurr === 'SYP' && paidUsd > 0) || (partyCurr === 'USD' && paidSyp > 0);
        if (hasCross || partyCurr === 'USD') {
          metaItems.push({ label: 'سعر الصرف', value: fmtSypText(dealRate, 2) });
        }
        const detailRows = [];
        if (paidSyp > 0) detailRows.push(`<tr><td class="bold" style="text-align:right;">النقد بالليرة السورية (SYP)</td><td class="bold">${escapeHtmlText(fmtSypText(paidSyp, 0))}</td></tr>`);
        if (paidUsd > 0) detailRows.push(`<tr><td class="bold" style="text-align:right;">النقد بالدولار الأمريكي (USD)</td><td class="num bold">$${fmt(paidUsd, 3)}</td></tr>`);
        if (hasCross) detailRows.push(`<tr><td class="bold" style="text-align:right;">سعر الصرف المتفق عليه</td><td class="num bold">${fmt(dealRate, 2)} ل.س</td></tr>`);
        detailRows.push(`<tr><td class="bold" style="text-align:right;">${isPayCust ? 'الصافي المُقيّد على حساب الزبون' : 'صافي النقد المنزّل في الحساب'}</td><td class="bold">${escapeHtmlText(fmtP(cashSettled))}</td></tr>`);
        if (discAmt > 0) detailRows.push(`<tr><td class="bold" style="text-align:right;">حسم عند السداد</td><td class="bold">${escapeHtmlText(fmtP(discAmt))}</td></tr>`);
        if (!isPayCust) detailRows.push(`<tr><td class="bold" style="text-align:right;">إجمالي التنزيل من الحساب</td><td class="bold">${escapeHtmlText(fmtP(totalSettled))}</td></tr>`);
        if (vObj.notes) detailRows.push(`<tr><td class="bold" style="text-align:right;">البيان / الملاحظات</td><td style="text-align:right;">${escapeHtmlText(vObj.notes)}</td></tr>`);
        rowsHtml = detailRows.join('');

        const sypEqTotal = partyCurr === 'USD' ? Math.round(totalSettled * dealRate) : 0;
        summaryBoxes = [
          ...(paidSyp > 0 ? [{ label: 'مدفوع بالليرة', value: fmtSypText(paidSyp, 0) }] : []),
          ...(paidUsd > 0 ? [{ label: 'مدفوع بالدولار', value: `$${fmt(paidUsd, 3)}`, num: true }] : []),
          ...(discAmt > 0 ? [{ label: 'حسم عند السداد', value: fmtP(discAmt), num: partyCurr === 'USD' }] : []),
          { label: isPayCust ? 'إجمالي المُقيّد على حساب الزبون' : 'إجمالي المنزّل في الحساب', value: fmtP(totalSettled), num: partyCurr === 'USD', accent: true },
          ...(partyCurr === 'USD' && sypEqTotal > 0 ? [{ label: `المعادل بالليرة (بسعر ${fmt(dealRate, 0)})`, value: fmtSypText(sypEqTotal, 0) }] : [])
        ];
      } else {
        const curr = vObj.currency || 'SYP';
        const amt = Number(vObj.amount || 0);
        const amtStr = curr === 'SYP' ? fmtSypText(amt, 0) : `$${fmt(amt, 3)}`;
        rowsHtml = `
          <tr><td class="bold" style="text-align:right;">الجهة / الحساب</td><td class="bold" style="text-align:right;">${escapeHtmlText(acc?.name || party?.name || '—')}</td></tr>
          <tr><td class="bold" style="text-align:right;">المبلغ</td><td class="bold">${escapeHtmlText(amtStr)}</td></tr>
          ${vObj.notes ? `<tr><td class="bold" style="text-align:right;">البيان / الملاحظات</td><td style="text-align:right;">${escapeHtmlText(vObj.notes)}</td></tr>` : ''}`;
        summaryBoxes = [
          { label: 'العملة', value: fmtFriendlyCurr(curr) },
          { label: 'صافي مبلغ السند', value: amtStr, num: curr === 'USD', accent: true }
        ];
      }

      const sigs = vType === 'receipt_customer'
        ? ['توقيع المُسلِّم (الزبون)', 'توقيع أمين الصندوق']
        : (vType === 'payment_customer'
          ? ['توقيع المُستلِم / السائق', 'توقيع أمين الصندوق']
          : (vType === 'payment_supplier'
            ? ['توقيع المُستلِم (المورد)', 'توقيع أمين الصندوق']
            : ['توقيع أمين الصندوق', 'توقيع الطرف الآخر / الاعتماد']));

      const footerParts = [];
      if (vObj.void_reason) footerParts.push(`سبب الإلغاء: ${vObj.void_reason}`);

      openStyledPrintPdf({
        reportTitle: isDraft ? `مسودة ${titleBase}` : `${titleBase} — ${docNo}`,
        branchId: (!isUsdCustBlank && vObj.branch_id) ? Number(vObj.branch_id) : null,
        hideBranding: isUsdCustBlank,
        showSignatures: !isUsdCustBlank,
        signatureLabels: sigs,
        metaItems,
        summaryBoxes,
        headers,
        rowsHtml,
        footerNote: footerParts.join(' • ')
      });
    }

    function previewDraftVoucherPdf() {
      const vTypeUi = document.getElementById('vch-type')?.value || 'receipt';
      const mode = document.getElementById('vch-mode')?.value || 'party';
      const branchId = getActiveBranchId('vch-branch');
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const notes = (document.getElementById('vch-notes')?.value || '').trim();

      if (vTypeUi === 'exchange') {
        const fromCurr = document.getElementById('vch-currency')?.value || 'USD';
        const toCurr = fromCurr === 'USD' ? 'SYP' : 'USD';
        const amt = parseFormattedNum(document.getElementById('vch-amount')?.value);
        const tAmt = parseFormattedNum(document.getElementById('vch-target-amount')?.value);
        const rate = Math.max(1, Number(document.getElementById('vch-custom-rate')?.value || sysRate));
        if (!amt || amt <= 0) { toast('أدخل مبلغ التصريف أولاً للمعاينة', 'error'); return; }
        renderVoucherReceiptPdfDoc({
          voucher_type: 'fx_exchange',
          branch_id: branchId,
          currency: fromCurr,
          amount: amt,
          target_currency: toCurr,
          target_amount: tAmt || (fromCurr === 'USD' ? Math.round(amt * rate) : Number((amt / rate).toFixed(3))),
          deal_rate: rate,
          exchange_rate: sysRate,
          notes,
          status: 'draft'
        }, { isDraft: true });
        return;
      }

      if (isVoucherPartyMode(mode)) {
        const p = getSelectedVchParty();
        if (!p) { toast('اختر الزبون أو المورد أولاً للمعاينة', 'error'); return; }
        const paidSyp = parseFormattedNum(document.getElementById('vch-pay-syp')?.value);
        const paidUsd = parseFormattedNum(document.getElementById('vch-pay-usd')?.value);
        const settledCash = parseFormattedNum(document.getElementById('vch-settled-amt')?.value);
        const discAmt = parseFormattedNum(document.getElementById('vch-discount-amt')?.value);
        const pCurrDraft = p.currency || 'SYP';
        const hasCrossDraft = (pCurrDraft === 'SYP' && paidUsd > 0) || (pCurrDraft === 'USD' && paidSyp > 0);
        let dealRate = Math.max(1, Number(document.getElementById('vch-deal-rate')?.value || sysRate));
        if (hasCrossDraft && vchSettledManualMode) {
          const impRate = pCurrDraft === 'SYP'
            ? (settledCash > paidSyp && paidUsd > 0 ? (settledCash - paidSyp) / paidUsd : 0)
            : (settledCash > paidUsd && paidSyp > 0 ? paidSyp / (settledCash - paidUsd) : 0);
          if (impRate > 0 && Number.isFinite(impRate)) dealRate = Number(impRate.toFixed(2));
        }
        if (paidSyp <= 0 && paidUsd <= 0) { toast('أدخل المبلغ بالليرة أو بالدولار أولاً للمعاينة', 'error'); return; }
        renderVoucherReceiptPdfDoc({
          voucher_type: resolvePartyVoucherRpcType(vTypeUi, mode),
          branch_id: branchId,
          party_id: p.id,
          currency: p.currency || 'SYP',
          paid_syp: paidSyp,
          paid_usd: paidUsd,
          deal_rate: dealRate,
          exchange_rate: sysRate,
          discount_amount: discAmt,
          settled_amount: Number((settledCash + discAmt).toFixed(p.currency === 'SYP' ? 0 : 4)),
          amount: Number((settledCash + discAmt).toFixed(p.currency === 'SYP' ? 0 : 4)),
          notes,
          status: 'draft'
        }, { isDraft: true });
        return;
      }

      const accId = Number(document.getElementById('vch-account')?.value || 0);
      const curr = document.getElementById('vch-currency')?.value || 'SYP';
      const amt = parseFormattedNum(document.getElementById('vch-amount')?.value);
      if (!accId || !amt || amt <= 0) { toast('اختر الحساب وأدخل المبلغ أولاً للمعاينة', 'error'); return; }
      renderVoucherReceiptPdfDoc({
        voucher_type: vTypeUi === 'receipt' ? 'receipt_account' : 'payment_account',
        branch_id: branchId,
        account_id: accId,
        currency: curr,
        amount: amt,
        exchange_rate: sysRate,
        notes,
        status: 'draft'
      }, { isDraft: true });
    }

    async function openVoucherPdfById(voucherId) {
      if (!voucherId) return;
      try {
        const { data, error } = await sb.from('vouchers').select('*').eq('id', Number(voucherId)).maybeSingle();
        if (error || !data) {
          toast('تعذر جلب بيانات السند: ' + (error?.message || 'غير موجود'), 'error');
          return;
        }
        renderVoucherReceiptPdfDoc(data, { isDraft: false });
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      }
    }

    function exportPartiesDirectoryPdf() {
      const isBranch = userProfile?.role === 'branch';
      const q = (document.getElementById('parties-table-search')?.value || '').trim();
      const fType = isBranch ? 'customer' : (document.getElementById('parties-table-filter')?.value || 'all');
      const filtered = (state.parties || []).filter(p => (fType === 'all' || p.party_type === fType) && partyMatchesSearch(p, q));
      if (!filtered.length) { toast('لا توجد حسابات مطابقة للتصدير', 'error'); return; }

      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const friendly = isNonAdminFriendlyUI();
      let sumSyp = 0;
      let sumUsd = 0;

      const rowsHtml = filtered.map((p, idx) => {
        const b = state.partyBalances.get(Number(p.id));
        const balNat = Number(b?.balance_native || 0);
        const balUsd = Number(b?.balance_usd || 0);
        if (p.currency === 'SYP') sumSyp += balNat;
        else sumUsd += balNat;
        const dec = p.currency === 'SYP' ? 0 : 3;
        const dirLbl = !friendly
          ? (Math.abs(balNat) < 0.01 ? 'متوازن' : (balNat > 0 ? 'مدين (لنا)' : 'دائن (علينا)'))
          : (Math.abs(balNat) < 0.01 ? 'خالص' : (p.party_type === 'supplier' ? (balNat > 0 ? 'لنا عنده' : 'له علينا') : (balNat > 0 ? 'لنا عليه' : 'له عندنا')));
        const balStr = `${fmt(Math.abs(balNat), dec)} ${p.currency === 'SYP' ? 'ل.س' : '$'} (${dirLbl})`;
        const eqStr = p.currency === 'USD'
          ? (Math.abs(balNat) >= 0.005 ? fmtSypText(Math.round(Math.abs(balNat) * sysRate), 0) : '0 ل.س')
          : `$${fmt(Math.abs(balUsd), 3)}`;
        return `
          <tr>
            <td class="center num">${idx + 1}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(p.name)}</td>
            <td class="num">${escapeHtmlText(p.phone || '—')}</td>
            <td>${p.party_type === 'customer' ? 'زبون' : 'مورد'}</td>
            <td>${p.currency === 'SYP' ? 'ل.س' : 'دولار'}</td>
            <td class="bold">${escapeHtmlText(balStr)}</td>
            <td class="num">${escapeHtmlText(eqStr)}</td>
          </tr>`;
      }).join('');

      const scopeTitle = fType === 'customer' ? 'دليل أرصدة الزبائن' : (fType === 'supplier' ? 'دليل أرصدة الموردين' : 'دليل أرصدة الزبائن والموردين');
      const totalEqUsd = sumUsd + (sumSyp / sysRate);
      openStyledPrintPdf({
        reportTitle: scopeTitle,
        branchId: isBranch ? userProfile.branch_id : null,
        metaItems: [
          { label: 'التاريخ', value: getLocalIsoDate(new Date().toISOString()) },
          { label: 'سعر الصرف', value: fmtSypText(sysRate, 0) },
          ...(q ? [{ label: 'بحث', value: q }] : [])
        ],
        summaryBoxes: [
          { label: 'عدد الحسابات', value: fmt(filtered.length, 0), num: true },
          { label: 'صافي حسابات الليرة', value: fmtSypText(sumSyp, 0) },
          { label: 'صافي حسابات الدولار', value: `$${fmt(sumUsd, 3)}`, num: true },
          { label: 'الإجمالي المعادل ($)', value: `$${fmt(totalEqUsd, 3)}`, num: true, accent: true }
        ],
        headers: ['#', 'الاسم', 'الهاتف', 'النوع', 'العملة', 'الرصيد الفعلي', 'المعادل'],
        rowsHtml,
        showSignatures: false
      });
    }

    function renderStockRequestPdfDoc(reqObj, lines, opts = {}) {
      const isDraft = opts.isDraft === true;
      const docNo = reqObj.doc_no || (isDraft ? 'مسودة طلبية' : `#${reqObj.id}`);
      const fromName = getBranchName(reqObj.from_branch_id);
      const toName = getBranchName(reqObj.to_branch_id);
      const statusMap = {
        draft: 'مسودة (قبل الإرسال)',
        pending: 'بانتظار التجهيز ⏳',
        fulfilled: `نُفّذت ✓${reqObj.transfer_doc_no ? ' (' + reqObj.transfer_doc_no + ')' : ''}`,
        cancelled: 'ملغاة / مرفوضة'
      };
      const statusLbl = statusMap[isDraft ? 'draft' : reqObj.status] || (reqObj.status || '—');
      const dtStr = formatDocDateTime(reqObj.request_date || getLocalIsoDate(new Date().toISOString()), reqObj.created_at, { html: false });
      const showFulfilledCol = !isDraft && reqObj.status === 'fulfilled';
      const totalReqQty = (lines || []).reduce((s, r) => s + Number(r.requested_qty || 0), 0);
      const totalFulQty = (lines || []).reduce((s, r) => s + Number(r.fulfilled_qty || 0), 0);

      const rowsHtml = (lines || []).map((li, idx) => {
        const it = (state.items || []).find(x => Number(x.id) === Number(li.item_id));
        const name = li.name || it?.name || getItemName(li.item_id);
        const catName = it ? (getCategoryNameById(it.category_id) || '—') : '—';
        const unitName = it ? (getUnitName(it.unit_id) || '—') : '—';
        const noteTxt = String(li.item_note || '').trim();
        return `
          <tr>
            <td class="center num">${idx + 1}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(name)}</td>
            <td>${escapeHtmlText(catName)}</td>
            <td>${escapeHtmlText(unitName)}</td>
            <td class="num bold">${fmt(Number(li.requested_qty || 0), 4)}</td>
            ${showFulfilledCol ? `<td class="num bold">${fmt(Number(li.fulfilled_qty || 0), 4)}</td>` : ''}
            <td style="text-align:right;">${noteTxt ? escapeHtmlText(noteTxt) : '—'}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="${showFulfilledCol ? 7 : 6}" class="center">لا توجد مواد في الطلبية</td></tr>`;

      const metaItems = [
        { label: 'رقم الطلبية', value: docNo },
        { label: 'التاريخ والوقت', value: dtStr },
        { label: 'الفرع الطالب', value: fromName },
        { label: 'المستودع المُجهِّز', value: toName },
        ...(reqObj.redirected_from_branch_id ? [{ label: 'محوّلة من', value: getBranchName(reqObj.redirected_from_branch_id) }] : []),
        { label: 'الحالة', value: statusLbl }
      ];
      const summaryBoxes = [
        { label: 'عدد الأصناف', value: fmt((lines || []).length, 0), num: true },
        { label: 'إجمالي المطلوب', value: fmt(totalReqQty, 3), num: true, accent: !showFulfilledCol },
        ...(showFulfilledCol ? [{ label: 'إجمالي المُرسَل', value: fmt(totalFulQty, 3), num: true, accent: true }] : [])
      ];
      const footerParts = [];
      if (reqObj.notes) footerParts.push(`ملاحظات: ${reqObj.notes}`);
      if (reqObj.cancel_reason) footerParts.push(`سبب الإلغاء: ${reqObj.cancel_reason}`);

      openStyledPrintPdf({
        reportTitle: isDraft ? 'مسودة طلبية مواد داخلية' : `طلبية مواد داخلية — ${docNo}`,
        branchId: reqObj.from_branch_id ? Number(reqObj.from_branch_id) : null,
        metaItems,
        summaryBoxes,
        headers: showFulfilledCol
          ? ['#', 'المادة', 'الصنف', 'الوحدة', 'الكمية المطلوبة', 'الكمية المُرسَلة', 'ملاحظة / التعبئة']
          : ['#', 'المادة', 'الصنف', 'الوحدة', 'الكمية المطلوبة', 'ملاحظة / التعبئة'],
        rowsHtml,
        footerNote: footerParts.join(' • '),
        showSignatures: true,
        signatureLabels: ['توقيع الفرع الطالب', 'توقيع المستودع المُجهِّز']
      });
    }

    function previewDraftStockRequestPdf() {
      if (!reqDraftLines.length) { toast('أضف مادة واحدة على الأقل لمعاينة الطلبية', 'error'); return; }
      const fromBr = userProfile?.role === 'admin'
        ? Number(document.getElementById('req-from-branch')?.value || 0)
        : Number(userProfile?.branch_id || 0);
      const toBr = Number(document.getElementById('req-to-branch')?.value || 0);
      if (!fromBr || !toBr) { toast('اختر الفرع الطالب والمستودع المستهدف أولاً', 'error'); return; }
      renderStockRequestPdfDoc({
        doc_no: 'مسودة طلبية',
        request_date: getLocalIsoDate(new Date().toISOString()),
        from_branch_id: fromBr,
        to_branch_id: toBr,
        status: 'draft',
        notes: (document.getElementById('req-notes')?.value || '').trim()
      }, reqDraftLines, { isDraft: true });
    }

    function openStockRequestPdfDirect(requestId) {
      const req = (cachedStockRequests || []).find(r => Number(r.id) === Number(requestId));
      if (!req) { toast('تعذر العثور على بيانات الطلبية', 'error'); return; }
      renderStockRequestPdfDoc(req, req.items || [], { isDraft: false });
    }

    function renderCashTransferPdfDoc(trfObj, opts = {}) {
      const isDraft = opts.isDraft === true;
      const docNo = trfObj.doc_no || (isDraft ? 'مسودة تحويل نقدي' : `#${trfObj.id}`);
      const curr = trfObj.currency || 'SYP';
      const amt = Number(trfObj.amount || 0);
      const rate = Math.max(1, Number(trfObj.exchange_rate || state.settings?.exchange_rate || 15000));
      const amtStr = curr === 'SYP' ? fmtSypText(amt, 0) : `$${fmt(amt, 3)}`;
      const statusMap = {
        draft: 'مسودة (قبل الإرسال)',
        in_transit: 'بالطريق (بانتظار الاستلام)',
        received: 'مستلَم ✓',
        rejected: 'مرفوض'
      };
      const statusLbl = statusMap[isDraft ? 'draft' : trfObj.status] || (trfObj.status || '—');
      const sentStr = formatDocDateTime(trfObj.transfer_date || getLocalIsoDate(new Date().toISOString()), trfObj.sent_at || trfObj.created_at, { html: false });
      const resStr = trfObj.resolved_at ? formatStmtDateTime(trfObj.resolved_at) : '';
      const eqSyp = curr === 'USD' ? Math.round(amt * rate) : 0;

      const rowsHtml = `
        <tr><td class="bold" style="text-align:right;">من صندوق / فرع</td><td class="bold">${escapeHtmlText(getBranchName(trfObj.from_branch_id))}</td></tr>
        <tr><td class="bold" style="text-align:right;">إلى صندوق / فرع</td><td class="bold">${escapeHtmlText(getBranchName(trfObj.to_branch_id))}</td></tr>
        <tr><td class="bold" style="text-align:right;">المبلغ المحوّل</td><td class="bold">${escapeHtmlText(amtStr)}</td></tr>
        ${curr === 'USD' ? `<tr><td class="bold" style="text-align:right;">المعادل بالليرة (بسعر ${fmt(rate, 0)})</td><td class="bold">${escapeHtmlText(fmtSypText(eqSyp, 0))}</td></tr>` : ''}
        ${trfObj.notes ? `<tr><td class="bold" style="text-align:right;">الملاحظات</td><td style="text-align:right;">${escapeHtmlText(trfObj.notes)}</td></tr>` : ''}
        ${trfObj.reject_reason ? `<tr><td class="bold" style="text-align:right;color:#b91c1c;">سبب الرفض</td><td style="text-align:right;color:#b91c1c;">${escapeHtmlText(trfObj.reject_reason)}</td></tr>` : ''}`;

      openStyledPrintPdf({
        reportTitle: isDraft ? 'مسودة إيصال تحويل نقدي' : `إيصال تحويل نقدي — ${docNo}`,
        branchId: trfObj.from_branch_id ? Number(trfObj.from_branch_id) : null,
        metaItems: [
          { label: 'رقم التحويل', value: docNo },
          { label: 'التاريخ والوقت', value: sentStr },
          { label: 'الحالة', value: statusLbl },
          ...(resStr ? [{ label: 'وقت الحسم', value: resStr }] : [])
        ],
        summaryBoxes: [
          { label: 'العملة', value: fmtFriendlyCurr(curr) },
          { label: 'المبلغ المحوّل', value: amtStr, num: curr === 'USD', accent: true },
          ...(curr === 'USD' && eqSyp > 0 ? [{ label: `المعادل بالليرة (${fmt(rate, 0)})`, value: fmtSypText(eqSyp, 0) }] : [])
        ],
        headers: ['البيان', 'القيمة'],
        rowsHtml,
        showSignatures: true,
        signatureLabels: ['توقيع المُسلِّم (الصندوق المُرسل)', 'توقيع المُستلِم (الصندوق المستلم)']
      });
    }

    function previewDraftCashTransferPdf() {
      const fromBr = Number(document.getElementById('trf-cash-from')?.value || 0);
      const toBr = Number(document.getElementById('trf-cash-to')?.value || 0);
      const curr = document.getElementById('trf-cash-currency')?.value || 'SYP';
      const amt = parseFormattedNum(document.getElementById('trf-cash-amount')?.value);
      if (!fromBr || !toBr || !amt || amt <= 0) {
        toast('اختر الصندوقين وأدخل المبلغ أولاً للمعاينة', 'error');
        return;
      }
      renderCashTransferPdfDoc({
        doc_no: 'مسودة تحويل نقدي',
        transfer_date: getLocalIsoDate(new Date().toISOString()),
        from_branch_id: fromBr,
        to_branch_id: toBr,
        currency: curr,
        amount: amt,
        status: 'draft',
        notes: (document.getElementById('trf-cash-notes')?.value || '').trim()
      }, { isDraft: true });
    }

    function openCashTransferPdfDirect(transferId) {
      const t = (state.transfers || []).find(x => Number(x.id) === Number(transferId));
      if (!t || t.transfer_type !== 'cash') { toast('تعذر العثور على بيانات التحويل النقدي', 'error'); return; }
      renderCashTransferPdfDoc(t, { isDraft: false });
    }

    function renderMfgOrderPdfDoc(ordObj, inputs, opts = {}) {
      const isDraft = opts.isDraft === true;
      const isAdmin = userProfile?.role === 'admin';
      const docNo = ordObj.doc_no || (isDraft ? 'مسودة تصنيع' : `#${ordObj.id}`);
      const outIt = (state.items || []).find(x => Number(x.id) === Number(ordObj.output_item_id));
      const outName = outIt?.name || getItemName(ordObj.output_item_id);
      const outUnit = outIt ? getUnitName(outIt.unit_id) : '';
      const outQty = Number(ordObj.output_qty || 0);
      const dtStr = formatDocDateTime(ordObj.doc_date || getLocalIsoDate(new Date().toISOString()), ordObj.created_at, { html: false });
      const showMfgStatus = isDraft || ordObj.status !== 'posted';
      const statusLbl = isDraft ? 'مسودة (قبل الترحيل)' : 'ملغى';

      const rowsHtml = (inputs || []).map((inp, idx) => {
        const it = (state.items || []).find(x => Number(x.id) === Number(inp.item_id));
        const name = inp.name || it?.name || getItemName(inp.item_id);
        const catName = it ? (getCategoryNameById(it.category_id) || '—') : '—';
        const unitName = it ? (getUnitName(it.unit_id) || '—') : '—';
        const q = Number(inp.qty || 0);
        const uCost = Number(inp.unit_cost_usd ?? it?.avg_cost_usd ?? 0);
        return `
          <tr>
            <td class="center num">${idx + 1}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(name)}</td>
            <td>${escapeHtmlText(catName)}</td>
            <td>${escapeHtmlText(unitName)}</td>
            <td class="num bold">${fmt(q, 4)}</td>
            ${isAdmin ? `<td class="num">$${fmt(uCost, 4)}</td><td class="num bold">$${fmt(q * uCost, 3)}</td>` : ''}
          </tr>`;
      }).join('') || `<tr><td colspan="${isAdmin ? 7 : 5}" class="center">لا توجد مواد مسحوبة</td></tr>`;

      const summaryBoxes = [
        { label: 'المنتج التام', value: outName },
        { label: 'الكمية المُنتجة', value: `${fmt(outQty, 3)}${outUnit ? ' ' + outUnit : ''}`, accent: true },
        { label: 'عدد المواد المسحوبة', value: fmt((inputs || []).length, 0), num: true },
        ...(isAdmin && Number(ordObj.total_cost_usd || 0) > 0 ? [
          { label: 'تكلفة الوحدة ($)', value: `$${fmt(ordObj.unit_cost_usd || (ordObj.total_cost_usd / Math.max(0.0001, outQty)), 4)}`, num: true },
          { label: 'إجمالي التكلفة ($)', value: `$${fmt(ordObj.total_cost_usd, 3)}`, num: true }
        ] : [])
      ];

      const footerParts = [];
      if (ordObj.notes) footerParts.push(`ملاحظات: ${ordObj.notes}`);
      if (ordObj.void_reason) footerParts.push(`سبب الإلغاء: ${ordObj.void_reason}`);

      openStyledPrintPdf({
        reportTitle: isDraft ? 'مسودة سند تصنيع وإنتاج' : `سند تصنيع وإنتاج — ${docNo}`,
        branchId: ordObj.branch_id ? Number(ordObj.branch_id) : null,
        metaItems: [
          { label: 'رقم السند', value: docNo },
          { label: 'التاريخ والوقت', value: dtStr },
          ...(ordObj.branch_id ? [{ label: 'الفرع / المستودع', value: getBranchName(ordObj.branch_id) }] : []),
          ...(showMfgStatus ? [{ label: 'الحالة', value: statusLbl }] : [])
        ],
        summaryBoxes,
        headers: isAdmin
          ? ['#', 'المادة المسحوبة', 'الصنف', 'الوحدة', 'الكمية المسحوبة', 'التكلفة ($)', 'الإجمالي ($)']
          : ['#', 'المادة المسحوبة', 'الصنف', 'الوحدة', 'الكمية المسحوبة'],
        rowsHtml,
        footerNote: footerParts.join(' • '),
        showSignatures: true,
        signatureLabels: ['توقيع مسؤول التصنيع / الفرع', 'اعتماد الإدارة']
      });
    }

    function previewDraftMfgPdf() {
      const outId = Number(document.getElementById('mfg-output-item')?.value || 0);
      const outQty = Number(document.getElementById('mfg-output-qty')?.value || 0);
      if (!outId || outQty <= 0 || !mfgInputs.length) {
        toast('اختر المنتج التام والكمية وأضف المواد المسحوبة أولاً للمعاينة', 'error');
        return;
      }
      const totCost = mfgInputs.reduce((s, l) => s + (Number(l.qty || 0) * Number(l.cost_usd || 0)), 0);
      renderMfgOrderPdfDoc({
        doc_no: 'مسودة تصنيع',
        doc_date: document.getElementById('mfg-date')?.value || getLocalIsoDate(new Date().toISOString()),
        branch_id: userProfile?.branch_id || null,
        output_item_id: outId,
        output_qty: outQty,
        total_cost_usd: totCost,
        unit_cost_usd: totCost / outQty,
        notes: (document.getElementById('mfg-notes')?.value || '').trim(),
        status: 'draft'
      }, mfgInputs.map(l => ({ item_id: l.item_id, name: l.name, qty: l.qty, unit_cost_usd: l.cost_usd })), { isDraft: true });
    }

    function openMfgOrderPdfDirect(orderId) {
      const ord = (state.mfgOrders || []).find(x => Number(x.id) === Number(orderId));
      if (!ord) { toast('تعذر العثور على بيانات سند التصنيع', 'error'); return; }
      renderMfgOrderPdfDoc(ord, ord.manufacturing_inputs || [], { isDraft: false });
    }

    async function submitStockTransfer() {
      if (submitLocks.stockTrf) return;
      const fromBr = Number(document.getElementById('trf-stock-from').value);
      const toBr = Number(document.getElementById('trf-stock-to').value);
      if (!fromBr || !toBr) { toast('اختر المستودع المرسل والمستلم أولاً', 'error'); return; }
      if (fromBr === toBr) { toast('لا يمكن التحويل لنفس المستودع', 'error'); return; }
      if (!trfLines.length) { toast('أضف مادة واحدة على الأقل', 'error'); return; }
      const btn = document.getElementById('btn-post-trf');
      if (!pendingStockTrfReqId) pendingStockTrfReqId = genClientReqId();
      submitLocks.stockTrf = true;
      if (btn) btn.disabled = true;
      try {
        const { error } = await sb.rpc('rpc_send_transfer', {
          p_from_branch_id: fromBr, p_to_branch_id: toBr, p_transfer_type: 'stock',
          p_currency: null, p_amount: 0, p_notes: document.getElementById('trf-stock-notes').value.trim() || null,
          p_items: trfLines.map(l => ({ item_id: l.item_id, qty: l.qty, item_note: (l.item_note || '').trim() || null })),
          p_client_request_id: pendingStockTrfReqId
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        pendingStockTrfReqId = null;
        if (resendFromTransferMeta?.id) {
          const setObj = getHiddenRejectedTrfSet();
          setObj.add(Number(resendFromTransferMeta.id));
          saveHiddenRejectedTrfSet(setObj);
          ackRejectedAlert('transfer', resendFromTransferMeta.id, true);
        }
        resendFromTransferMeta = null;
        syncResendTransferBannerUI();
        toast(isNonAdminFriendlyUI() ? 'تم إرسال البضاعة بنجاح (بانتظار استلام الفرع)' : 'تم إرسال البضاعة (حساب 11500 بضاعة بالطريق)', 'success');
        trfLines = []; document.getElementById('trf-stock-notes').value = ''; const trfNoteClr = document.getElementById('trf-item-note'); if (trfNoteClr) trfNoteClr.value = ''; localStorage.removeItem(getTrfDraftKey());
        renderTransferLines(); await refreshPartialData({ stock: true, transfers: true });
        openTransferView('log', true);
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.stockTrf = false;
        if (btn) btn.disabled = false;
      }
    }
    async function resolveTransfer(id, action) {
      let reason = null;
      if (action === 'reject') { reason = await uiPromptReason('اذكر سبب رفض التحويل:', 'رفض التحويل'); if (!reason) return; }
      const { error } = await sb.rpc('rpc_resolve_transfer', { p_transfer_id: id, p_action: action, p_reject_reason: reason });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast(isNonAdminFriendlyUI() ? (action === 'receive' ? 'تم استلام التحويل بنجاح' : 'تم رفض التحويل وإرجاعه للمرسل') : (action === 'receive' ? 'تم استلام التحويل وإقفال جاري الفروع بنجاح' : 'تم رفض التحويل وعكس القيد'), 'success');
      await refreshPartialData({ cash: true, stock: true, transfers: true });
    }

    // Stock Adjustments (Single Atomic Double-Entry Document!)
    function filterAdjItems(preserveSelected = true) {
      syncSmartItemPicker('adj', preserveSelected);
      onAdjItemSelect();
    }
    function onAdjItemSelect() {
      const itemId = Number(document.getElementById('adj-item')?.value || 0);
      const item = state.items.find(i => i.id === itemId);
      const costEl = document.getElementById('adj-cost');
      if (costEl && adjEditLineIdx === null) {
        const brIdForCost = Number(document.getElementById('adj-branch')?.value || 0);
        const brRec = brIdForCost ? stateMaps.stock.get(`${brIdForCost}_${itemId}`) : null;
        const suggestedCost = Number(brRec?.avg_cost_usd || item?.avg_cost_usd || 0);
        costEl.value = suggestedCost > 0 ? Number(suggestedCost) : '';
      }
      const qtyEl = document.getElementById('adj-qty');
      if (qtyEl) {
        applyQtyInputMode(qtyEl, Boolean(item && isItemIntegerOnly(item, 'base')), 'عدد صحيح...', 'أدخل الكمية...');
      }
      const hintEl = document.getElementById('adj-item-stock-hint');
      if (hintEl) {
        const brId = Number(document.getElementById('adj-branch')?.value || 0);
        if (item && brId) {
          const qty = getStockQty(brId, item.id);
          const u = getUnitName(item.unit_id);
          hintEl.textContent = `(الرصيد: ${fmt(qty, 3)}${u ? ' ' + u : ''})`;
          hintEl.style.color = qty > 0 ? '#0f766e' : '#64748b';
        } else {
          hintEl.textContent = '';
          hintEl.style.color = '';
        }
      }
    }
    function onAdjTypeChange(skipSave = false) {
      const adjType = document.getElementById('adj-type')?.value || 'in';
      const impEl = document.getElementById('adj-impact');
      if (impEl) {
        if (adjType === 'in' && impEl.value === 'expense') impEl.value = 'revenue';
        else if (adjType === 'out' && impEl.value === 'revenue') impEl.value = 'expense';
      }
      const costEl = document.getElementById('adj-cost');
      if (costEl) {
        costEl.placeholder = adjType === 'out' ? 'تلقائي (متوسط المستودع)' : '0';
      }
      renderAdjustmentLines();
      if (!skipSave) saveAdjustmentDraft();
    }
    function syncAdjEditButtonUI() {
      const btn = document.getElementById('btn-add-adj-line');
      const cancelBtn = document.getElementById('btn-cancel-adj-edit');
      const isEditing = adjEditLineIdx !== null && adjEditLineIdx >= 0 && adjEditLineIdx < adjLines.length;
      if (btn) {
        btn.innerHTML = isEditing ? `${uiIcon('save')} حفظ السطر (#${adjEditLineIdx + 1})` : '+ إضافة للتسوية';
        btn.classList.toggle('btn-warning', isEditing);
        btn.classList.toggle('btn-primary', !isEditing);
      }
      if (cancelBtn) cancelBtn.classList.toggle('hidden', !isEditing);
    }
    function getAdjDraftKey() { return `pos_smart_adj_draft_${currentUser?.id || 'guest'}`; }
    function saveAdjustmentDraft() {
      pendingAdjReqId = null;
      localStorage.setItem(getAdjDraftKey(), JSON.stringify({
        branchId: document.getElementById('adj-branch')?.value || '',
        docDate: document.getElementById('adj-date')?.value || '',
        adjType: document.getElementById('adj-type')?.value || 'in',
        impact: document.getElementById('adj-impact')?.value || 'capital',
        reason: document.getElementById('adj-reason')?.value || '',
        lines: adjLines
      }));
    }
    function restoreAdjustmentDraft() {
      try {
        const d = JSON.parse(localStorage.getItem(getAdjDraftKey()) || 'null');
        if (!d || typeof d !== 'object') return;
        const brEl = document.getElementById('adj-branch');
        if (brEl && d.branchId && [...brEl.options].some(o => o.value === String(d.branchId))) {
          brEl.value = String(d.branchId);
        }
        const dtEl = document.getElementById('adj-date');
        if (dtEl && d.docDate) dtEl.value = d.docDate;
        const typeEl = document.getElementById('adj-type');
        if (typeEl && (d.adjType === 'in' || d.adjType === 'out')) typeEl.value = d.adjType;
        const impEl = document.getElementById('adj-impact');
        if (impEl && ['capital', 'expense', 'revenue'].includes(d.impact)) impEl.value = d.impact;
        const rsnEl = document.getElementById('adj-reason');
        if (rsnEl && typeof d.reason === 'string') rsnEl.value = d.reason;
        if (Array.isArray(d.lines)) adjLines = d.lines;
        adjEditLineIdx = null;
        pendingAdjReqId = null;
        syncAdjEditButtonUI();
        onAdjTypeChange(true);
        syncSmartItemPicker('adj', true);
      } catch {}
    }
    async function discardAdjustmentDraft() {
      const hasAny = adjLines.length > 0 || (document.getElementById('adj-reason')?.value || '').trim();
      if (!hasAny) { toast('القائمة فارغة', 'info'); return; }
      if (!(await uiConfirm('حذف كامل مسودة التسوية المخزنية؟', 'حذف التسوية', 'حذف'))) return;
      adjLines = [];
      adjEditLineIdx = null;
      pendingAdjReqId = null;
      document.getElementById('adj-reason').value = '';
      document.getElementById('adj-qty').value = '';
      document.getElementById('adj-cost').value = '';
      const dtEl = document.getElementById('adj-date');
      if (dtEl) dtEl.value = getLocalIsoDate(new Date().toISOString());
      clearSmartPickerSelection('adj');
      onAdjItemSelect();
      syncAdjEditButtonUI();
      localStorage.removeItem(getAdjDraftKey());
      renderAdjustmentLines();
    }
    function editAdjustmentLine(idx) {
      const l = adjLines[idx];
      if (!l) return;
      adjEditLineIdx = idx;
      const hid = document.getElementById('adj-item');
      if (hid) hid.value = String(l.item_id);
      renderSmartPickerChip('adj');
      document.getElementById('adj-qty').value = Number(l.qty || 0);
      document.getElementById('adj-cost').value = l.cost_usd !== undefined && l.cost_usd !== null ? Number(l.cost_usd) : '';
      onAdjItemSelect();
      syncAdjEditButtonUI();
      renderAdjustmentLines();
      setTimeout(() => { document.getElementById('adj-qty')?.focus(); }, 100);
    }
    function cancelEditAdjustmentLine() {
      adjEditLineIdx = null;
      document.getElementById('adj-qty').value = '';
      document.getElementById('adj-cost').value = '';
      clearSmartPickerSelection('adj');
      onAdjItemSelect();
      syncAdjEditButtonUI();
      renderAdjustmentLines();
    }
    async function addAdjustmentLine() {
      const itemId = Number(document.getElementById('adj-item').value);
      const rawQty = Number(document.getElementById('adj-qty').value);
      const costUsd = Number(document.getElementById('adj-cost').value || 0);
      const adjType = document.getElementById('adj-type')?.value || 'in';
      const item = state.items.find(i => i.id === itemId);
      if (!item || !Number.isFinite(rawQty) || rawQty <= 0 || !Number.isFinite(costUsd) || costUsd < 0) {
        toast('اختر مادة من البحث أو التصفح ثم أدخل كمية وتكلفة صحيحة', 'error');
        return false;
      }
      if (isItemIntegerOnly(item, 'base') && !isStrictIntegerQty(rawQty)) {
        toast(`المادة «${item.name}» قطع صحيحة ولا تقبل الكسور — يرجى إدخال عدد صحيح فقط`, 'error');
        document.getElementById('adj-qty')?.focus();
        return false;
      }
      const qty = isItemIntegerOnly(item, 'base') ? Math.round(rawQty) : Number(rawQty.toFixed(4));
      if (adjType === 'in' && costUsd <= 0) {
        const okZero = await openAppDialog({
          title: '⚠️ تنبيه: تكلفة الوحدة 0$',
          message: `تكلفة الوحدة للمادة «${item.name}» تساوي 0$. إدخال كمية بكلفة صفرية يشوّه متوسط التكلفة وقد يُسقط القيد المحاسبي. هل تريد المتابعة بكلفة 0$ أم العودة لتعديل الكلفة؟`,
          okText: 'متابعة بكلفة 0$',
          okClass: 'btn-warning'
        });
        if (!okZero) {
          document.getElementById('adj-cost')?.focus();
          return false;
        }
      }

      if (adjEditLineIdx !== null && adjEditLineIdx >= 0 && adjEditLineIdx < adjLines.length) {
        adjLines[adjEditLineIdx] = { item_id: itemId, name: item.name, qty, cost_usd: costUsd };
        adjEditLineIdx = null;
        syncAdjEditButtonUI();
        toast('تم تحديث السطر في المسودة ✓', 'success');
      } else {
        const ex = adjLines.find(x => x.item_id === itemId && x.cost_usd === costUsd);
        if (ex) ex.qty = Number((ex.qty + qty).toFixed(4));
        else adjLines.push({ item_id: itemId, name: item.name, qty, cost_usd: costUsd });
      }
      document.getElementById('adj-qty').value = '';
      document.getElementById('adj-cost').value = '';
      clearSmartPickerSelection('adj');
      onAdjItemSelect();
      renderAdjustmentLines();
      saveAdjustmentDraft();
      return true;
    }
    function removeAdjustmentLine(idx) {
      if (adjEditLineIdx === idx) {
        adjEditLineIdx = null;
        syncAdjEditButtonUI();
      } else if (adjEditLineIdx !== null && idx < adjEditLineIdx) {
        adjEditLineIdx--;
        syncAdjEditButtonUI();
      }
      adjLines.splice(idx, 1);
      renderAdjustmentLines();
      saveAdjustmentDraft();
    }
    function renderAdjustmentLines() {
      const tbody = document.getElementById('adj-lines-body');
      const mobileBox = document.getElementById('adj-lines-mobile-body');
      const adjType = document.getElementById('adj-type')?.value || 'in';
      const tot = adjLines.reduce((s, l) => s + (l.qty * l.cost_usd), 0);
      document.getElementById('adj-count').textContent = adjLines.length;
      document.getElementById('adj-total-usd').textContent = `$${fmt(tot, 3)}`;
      const editSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`;
      const delSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;
      if (!adjLines.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد مواد مضافة بعد</td></tr>`;
        mobileBox.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:12px;margin-bottom:0;">لا توجد مواد مضافة بعد</div>`;
      } else {
        tbody.innerHTML = adjLines.map((l, i) => {
          const zWarn = (adjType === 'in' && Number(l.cost_usd || 0) <= 0) ? ' <span class="badge badge-danger" style="font-size:10.5px;">⚠️ 0$</span>' : '';
          return `<tr style="${i === adjEditLineIdx ? 'background:#fefce8;' : ''}"><td class="num font-bold" style="text-align:center;">${i + 1}</td><td class="font-bold">${escapeHtmlText(l.name)}${zWarn}</td><td class="num">${fmt(l.qty, 4)}</td><td class="num">$${fmt(l.cost_usd, 4)}</td><td class="num font-bold">$${fmt(l.qty * l.cost_usd, 3)}</td><td style="text-align:center;"><div class="flex items-center gap-1" style="justify-content:center;"><button type="button" class="inv-act-ico-btn inv-act-edit" onclick="editAdjustmentLine(${i})" title="تعديل السطر" aria-label="تعديل">${editSvg}</button><button type="button" class="inv-act-ico-btn inv-act-del" onclick="removeAdjustmentLine(${i})" title="حذف السطر" aria-label="حذف">${delSvg}</button></div></td></tr>`;
        }).join('');
        mobileBox.innerHTML = adjLines.map((l, i) => {
          const zWarn = (adjType === 'in' && Number(l.cost_usd || 0) <= 0) ? ' <span class="badge badge-danger" style="font-size:10px;">⚠️ 0$</span>' : '';
          return `<div class="inv-line-row-card ${i === adjEditLineIdx ? 'is-editing' : ''}" style="margin-bottom:6px;"><div class="inv-line-row-info"><div class="inv-line-row-title">${i + 1}. ${escapeHtmlText(l.name)}${zWarn}</div><div class="inv-line-row-sub"><span class="num">${fmt(l.qty, 4)}</span> × <span class="num">$${fmt(l.cost_usd, 4)}</span></div></div><div class="inv-line-row-actions"><span class="inv-line-row-total num">$${fmt(l.qty * l.cost_usd, 3)}</span><button type="button" class="inv-act-ico-btn inv-act-edit" onclick="editAdjustmentLine(${i})" title="تعديل" aria-label="تعديل">${editSvg}</button><button type="button" class="inv-act-ico-btn inv-act-del" onclick="removeAdjustmentLine(${i})" title="حذف" aria-label="حذف">${delSvg}</button></div></div>`;
        }).join('');
      }
    }
    async function submitAdjustment() {
      if (submitLocks.adj) return;
      const branchId = Number(document.getElementById('adj-branch').value);
      const docDate = (document.getElementById('adj-date')?.value || '').trim() || getLocalIsoDate(new Date().toISOString());
      const todayIso = getLocalIsoDate(new Date().toISOString());
      const adjType = document.getElementById('adj-type').value;
      const impactTarget = document.getElementById('adj-impact').value;
      const reason = document.getElementById('adj-reason').value.trim();

      if (!branchId) { toast('يرجى اختيار المستودع أولاً', 'error'); return; }
      if (docDate > todayIso) { toast(`لا يمكن الترحيل بتاريخ مستقبلي (${docDate}) — تاريخ اليوم (${todayIso})`, 'error'); return; }
      if (!reason) { toast('يرجى إدخال سبب التسوية', 'error'); return; }
      if (!adjLines.length && Number(document.getElementById('adj-qty').value || 0) > 0) {
        const added = await addAdjustmentLine();
        if (!added) return;
      }
      if (!adjLines.length) { toast('أضف مادة واحدة على الأقل', 'error'); return; }

      // فحص مبكر للكسور في المواد الصحيحة
      for (const l of adjLines) {
        const itObj = state.items.find(x => Number(x.id) === Number(l.item_id));
        if (itObj && isItemIntegerOnly(itObj, 'base') && !isStrictIntegerQty(l.qty)) {
          toast(`المادة «${itObj.name}» قطع صحيحة ولا تقبل كمية كسرية (${l.qty}) — عدّل السطر أولاً`, 'error');
          return;
        }
      }

      const totQty = adjLines.reduce((s, l) => s + Number(l.qty || 0), 0);
      const totUsd = adjLines.reduce((s, l) => s + (Number(l.qty || 0) * Number(l.cost_usd || 0)), 0);
      const zeroCostCnt = adjType === 'in' ? adjLines.filter(l => Number(l.cost_usd || 0) <= 0).length : 0;
      const typeLbl = adjType === 'in' ? 'إدخال / زيادة (+)' : 'إخراج / عجز (-)';
      const impLabels = { capital: 'رأس المال [31000]', expense: 'مصاريف / فروقات جرد', revenue: 'إيرادات / زيادات جرد' };
      const zeroWarnLine = zeroCostCnt > 0 ? `
⚠️ تنبيه: يوجد (${zeroCostCnt}) مادة بتكلفة 0$!` : '';
      const confirmMsg = `المستودع: ${getBranchName(branchId)} • التاريخ: ${docDate}
الحركة: ${typeLbl} • المقابل: ${impLabels[impactTarget] || impactTarget}
عدد المواد: ${fmt(adjLines.length, 0)} • إجمالي الكميات: ${fmt(totQty, 3)} • القيمة: $${fmt(totUsd, 3)}${zeroWarnLine}

هل تريد اعتماد وترحيل هذه التسوية الآن؟`;

      const ok = await openAppDialog({
        title: 'تأكيد ترحيل التسوية المخزنية',
        message: confirmMsg,
        okText: 'نعم، ترحيل الآن',
        okClass: zeroCostCnt > 0 ? 'btn-warning' : 'btn-primary'
      });
      if (!ok) return;

      if (!pendingAdjReqId) pendingAdjReqId = genClientReqId();
      const btn = document.getElementById('btn-post-adj');
      submitLocks.adj = true;
      btn.disabled = true;
      btn.textContent = 'جاري الترحيل...';
      try {
        const { data, error } = await sb.rpc('rpc_post_stock_adjustment', {
          p_branch_id: branchId,
          p_adj_type: adjType,
          p_impact_target: impactTarget,
          p_reason: reason,
          p_items: adjLines.map(l => ({ item_id: l.item_id, qty: l.qty, cost_usd: l.cost_usd })),
          p_doc_date: docDate,
          p_client_request_id: pendingAdjReqId
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        pendingAdjReqId = null;
        if (data?.idempotent_replay) {
          toast(`تم استرجاع الترحيل السابق (${data?.doc_no || ''}) — حماية منع التكرار ✓`, 'info');
        } else {
          toast(`تم ترحيل التسوية ${data?.doc_no || ''} بقيد مزدوج بنجاح!`, 'success');
        }
        adjLines = [];
        adjEditLineIdx = null;
        document.getElementById('adj-reason').value = '';
        document.getElementById('adj-qty').value = '';
        document.getElementById('adj-cost').value = '';
        clearSmartPickerSelection('adj');
        onAdjItemSelect();
        syncAdjEditButtonUI();
        localStorage.removeItem(getAdjDraftKey());
        renderAdjustmentLines();
        await refreshPartialData({ stock: true, adjustments: true });
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.adj = false;
        btn.disabled = false;
        btn.innerHTML = `${uiIcon('sliders')} ترحيل التسوية المخزنية`;
      }
    }


    // =========================================================================
    // 4. BRANCHES, CATALOG, PARTIES & SETTINGS
    // =========================================================================
    async function saveBranchWithUser() {
      const branchName = document.getElementById('branch-name').value.trim();
      const username = document.getElementById('branch-username').value.trim();
      const password = document.getElementById('branch-password').value.trim();
      if (!branchName || !username || password.length < 6) { toast('أدخل اسم الفرع والمستخدم وكلمة مرور 6 أحرف على الأقل', 'error'); return; }
      const btn = document.getElementById('btn-create-branch'); btn.disabled = true;
      try {
        const phoneVal = (document.getElementById('branch-phone')?.value || '').trim();
        const { data: createdBr, error } = await sb.rpc('rpc_create_branch_with_user', { p_branch_name: branchName, p_username: username, p_password: password });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        if (phoneVal) {
          let newBrId = Number(createdBr?.branch_id || createdBr?.id || 0);
          if (!newBrId) {
            const { data: brRow } = await sb.from('branches').select('id').eq('name', branchName).order('id', { ascending: false }).limit(1).maybeSingle();
            newBrId = Number(brRow?.id || 0);
          }
          if (newBrId) await sb.rpc('rpc_admin_set_branch_phone', { p_branch_id: newBrId, p_phone: phoneVal });
        }
        toast(`تم إنشاء الفرع "${branchName}" وحساباته التلقائية في الشجرة بنجاح!`, 'success');
        ['branch-name', 'branch-username', 'branch-password', 'branch-phone'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    async function createPurchasingUser() {
      const boxName = document.getElementById('purch-box-name').value.trim();
      const username = document.getElementById('purch-username').value.trim();
      const password = document.getElementById('purch-password').value.trim();
      if (!boxName || !username || password.length < 6) { toast('أدخل اسم الصندوق والمستخدم وكلمة مرور 6 أحرف على الأقل', 'error'); return; }
      const btn = document.getElementById('btn-create-purch-user'); btn.disabled = true;
      try {
        const phoneVal = (document.getElementById('purch-phone')?.value || '').trim();
        const { data: createdPur, error } = await sb.rpc('rpc_create_purchasing_user', { p_box_name: boxName, p_username: username, p_password: password });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        if (phoneVal) {
          let newBrId = Number(createdPur?.branch_id || createdPur?.id || 0);
          if (!newBrId) {
            const { data: brRow } = await sb.from('branches').select('id').eq('name', boxName).order('id', { ascending: false }).limit(1).maybeSingle();
            newBrId = Number(brRow?.id || 0);
          }
          if (newBrId) await sb.rpc('rpc_admin_set_branch_phone', { p_branch_id: newBrId, p_phone: phoneVal });
        }
        toast(`تم إنشاء عهدة المشتريات "${boxName}" وحساباتها التلقائية بنجاح!`, 'success');
        ['purch-box-name', 'purch-username', 'purch-password', 'purch-phone'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    function openEditBranch(branchId) {
      const b = state.branches.find(x => x.id === branchId); if (!b) return;
      const prof = state.profiles.find(p => p.branch_id === b.id && (p.role === 'branch' || p.role === 'purchasing'));
      document.getElementById('edit-branch-id').value = b.id;
      const uidEl = document.getElementById('edit-branch-user-id');
      if (uidEl) uidEl.value = prof ? prof.id : '';
      document.getElementById('edit-branch-name').value = b.name;
      document.getElementById('edit-branch-username').value = prof ? prof.username : '';
      const phEl = document.getElementById('edit-branch-phone');
      if (phEl) phEl.value = b.phone || '';
      const resetZone = document.getElementById('edit-branch-reset-zone');
      if (resetZone) resetZone.classList.toggle('hidden', !prof);
      const actEl = document.getElementById('edit-branch-active');
      if (actEl) {
        actEl.value = prof && prof.is_active === false ? 'false' : 'true';
        actEl.disabled = !prof;
      }
      const monZone = document.getElementById('edit-branch-monitor-zone');
      const monCb = document.getElementById('edit-branch-can-view-all-stock');
      if (monZone) monZone.classList.toggle('hidden', b.branch_type !== 'branch');
      if (monCb) monCb.checked = b.can_view_all_stock === true;
      document.getElementById('edit-branch-card').classList.remove('hidden');
      document.getElementById('edit-branch-card').scrollIntoView({ behavior: 'smooth' });
    }
    function closeEditBranch() { document.getElementById('edit-branch-card').classList.add('hidden'); }
    async function submitEditBranch() {
      const branchId = Number(document.getElementById('edit-branch-id').value);
      const branchName = document.getElementById('edit-branch-name').value.trim();
      if (!branchName) { toast('أدخل اسم الفرع', 'error'); return; }
      const prof = state.profiles.find(p => p.branch_id === branchId && (p.role === 'branch' || p.role === 'purchasing'));
      const newActive = document.getElementById('edit-branch-active')?.value !== 'false';
      const btn = document.getElementById('btn-update-branch'); btn.disabled = true;
      try {
        const { error } = await sb.rpc('rpc_admin_update_branch', {
          p_branch_id: branchId, p_branch_name: branchName,
          p_username: document.getElementById('edit-branch-username').value.trim() || null,
          p_password: null
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        const newPhone = (document.getElementById('edit-branch-phone')?.value || '').trim();
        const curBranch = state.branches.find(x => x.id === branchId);
        if (curBranch && String(curBranch.phone || '').trim() !== newPhone) {
          const { error: phErr } = await sb.rpc('rpc_admin_set_branch_phone', { p_branch_id: branchId, p_phone: newPhone });
          if (phErr) { toast('تم حفظ البيانات لكن تعذر حفظ رقم الهاتف: ' + phErr.message, 'error'); await refreshAllData(); return; }
        }
        const monCb = document.getElementById('edit-branch-can-view-all-stock');
        const newCanViewAll = monCb ? (monCb.checked === true) : false;
        if (curBranch && curBranch.branch_type === 'branch' && (curBranch.can_view_all_stock === true) !== newCanViewAll) {
          const { error: monErr } = await sb.rpc('rpc_admin_set_branch_stock_monitor', {
            p_branch_id: branchId, p_can_view_all_stock: newCanViewAll
          });
          if (monErr) { toast('تم حفظ البيانات لكن تعذر تحديث صلاحية المستودع الرئيسي: ' + monErr.message, 'error'); await refreshAllData(); return; }
        }
        if (prof && (prof.is_active !== false) !== newActive) {
          const { error: actErr } = await sb.rpc('rpc_admin_set_user_active', {
            p_user_id: prof.id, p_is_active: newActive
          });
          if (actErr) { toast('تم تحديث الفرع لكن تعذر تغيير حالة الحساب: ' + actErr.message, 'error'); await refreshAllData(); return; }
        }
        toast('تم تحديث البيانات بنجاح!', 'success'); closeEditBranch(); await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    async function quickToggleUserActive(userId, newActive, displayName) {
      const actionTxt = newActive ? 'تفعيل' : 'إيقاف';
      const msg = newActive
        ? `هل تريد إعادة تفعيل حساب «${displayName}» وإظهار فرعه/صندوقه مجدداً في القوائم؟`
        : `هل تريد إيقاف حساب «${displayName}»؟ سيُمنع فوراً من الدخول ويختفي فرعه/صندوقه من كافة القوائم (مع التحقق أولاً من عدم وجود تحويلات أو طلبيات معلّقة).`;
      if (!(await uiConfirm(msg, `${actionTxt} حساب مستخدم`, actionTxt))) return;
      const { error } = await sb.rpc('rpc_admin_set_user_active', {
        p_user_id: userId, p_is_active: newActive
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast(newActive ? `تم تفعيل حساب «${displayName}» بنجاح ✓` : `تم إيقاف حساب «${displayName}» مؤقتاً ⛔`, 'success');
      await refreshAllData();
    }

    // Items / Categories / Units (Split Pricing: Wholesale USD/SYP + Retail ALWAYS Fixed SYP + Target Margins — v67)
    function onItemHasPiecesToggle(fromUser = false) {
      const isRaw = document.getElementById('item-type')?.value === 'raw';
      const chk = document.getElementById('item-has-pieces');
      const active = !isRaw && Boolean(chk?.checked);
      document.getElementById('item-pieces-per-unit-wrap')?.classList.toggle('hidden', !active);
      if (active && fromUser) {
        const decSel = document.getElementById('item-decimals');
        if (decSel) decSel.value = 'true';
      }
      const whUsdLbl = document.getElementById('item-wh-usd-lbl');
      const whSypLbl = document.getElementById('item-wh-syp-lbl');
      const retSypLbl = document.getElementById('item-ret-syp-lbl');
      if (whUsdLbl) whUsdLbl.textContent = active ? 'سعر الجملة للكيلو ($ USD)' : 'سعر الجملة ($ USD)';
      if (whSypLbl) whSypLbl.textContent = active ? 'سعر الجملة للكيلو (ل.س)' : 'سعر الجملة (ل.س)';
      if (retSypLbl) retSypLbl.textContent = active ? 'سعر المفرق للقطعة (ل.س)' : 'سعر المفرق (ل.س)';
      updateItemCardUsdHints();
    }

    function updateItemCardUsdHints() {
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const isRaw = document.getElementById('item-type')?.value === 'raw';
      const pCurr = document.getElementById('item-price-curr')?.value || 'USD';
      const uWh = Number(document.getElementById('item-wholesale-price')?.value || 0);
      const sRet = Number(document.getElementById('item-sale-price-syp')?.value || 0);
      const sWh = Number(document.getElementById('item-wholesale-price-syp')?.value || 0);
      const hasPcs = !isRaw && Boolean(document.getElementById('item-has-pieces')?.checked);
      const ppu = hasPcs ? Number(document.getElementById('item-pieces-per-unit')?.value || 0) : 0;

      const hWhUsd = document.getElementById('item-wh-usd-syp-hint');
      const hRetSyp = document.getElementById('item-sale-syp-usd-hint');
      const hWhSyp = document.getElementById('item-wh-syp-usd-hint');
      const hPcs = document.getElementById('item-pieces-hint');
      if (hWhUsd) hWhUsd.innerHTML = (!isRaw && uWh > 0) ? `يعادل بالليرة الآن: <strong>${fmtSypHtml(roundSypByTier(uWh * rate, 'wholesale'), 0)}</strong> (يتغير تلقائياً مع الصرف)` : '';
      if (hRetSyp) hRetSyp.innerHTML = (!isRaw && sRet > 0) ? `المعادل المرجعي: <strong class="num">$${fmt(sRet / rate, 3)}</strong>${ppu > 0 ? ` • سعر الكيلو مفرق ≈ <strong>${fmtSypHtml(Math.round(sRet * ppu), 0)}</strong>` : ' (ثابت بالليرة — يُراقب بالطبقات الأربع)'}` : '';
      if (hWhSyp) hWhSyp.innerHTML = (!isRaw && sWh > 0) ? `المعادل المرجعي: <strong class="num">$${fmt(sWh / rate, 3)}</strong> (ثابت بالليرة)` : '';
      if (hPcs) {
        hPcs.innerHTML = ppu > 0
          ? `المخزون والشراء والجملة بـ <strong>كغ</strong> • المفرق بـ <strong>قطعة</strong> (كل قطعة تخصم <span class="num">${fmt(1 / ppu, 4)}</span> كغ)`
          : 'أدخل عدد القطع في الكيلو الواحد ليتم التحويل تلقائياً في فواتير البيع والتسعير.';
      }

      const costHint = document.getElementById('item-margin-cost-hint');
      if (costHint) {
        const editId = Number(document.getElementById('item-edit-id')?.value || 0);
        const it = editId ? state.items.find(x => Number(x.id) === editId) : null;
        if (it && !isRaw) {
          const avgCost = Number(it.avg_cost_usd || 0);
          const lastCost = Number(lastPurchaseCostMap.get(editId)?.costUsd || 0);
          const refCost = Math.max(avgCost, lastCost);
          if (refCost > 0) {
            const retRefCost = ppu > 0 ? (refCost / ppu) : refCost;
            const effRetUsd = sRet / rate;
            const effWhUsd = pCurr === 'USD' ? (uWh > 0 ? uWh : (ppu > 0 ? effRetUsd * ppu : effRetUsd)) : ((sWh > 0 ? sWh : (ppu > 0 ? sRet * ppu : sRet)) / rate);
            const actRet = effRetUsd > 0 ? ((effRetUsd - retRefCost) / retRefCost) * 100 : null;
            const actWh = effWhUsd > 0 ? ((effWhUsd - refCost) / refCost) * 100 : null;
            const pcsCostTxt = ppu > 0 ? ` • كلفة القطعة: <strong>${fmtSypHtml(Math.round(retRefCost * rate), 0)}</strong>` : '';
            costHint.innerHTML = `التكلفة الحامية: <strong class="num">$${fmt(refCost, 3)}</strong> (${fmtSypHtml(Math.round(refCost * rate), 0)})${pcsCostTxt}${actWh !== null ? ` • ربح الجملة الحالي: <strong class="num">${fmt(actWh, 1)}%</strong>` : ''}${actRet !== null ? ` • ربح المفرق الحالي: <strong class="num">${fmt(actRet, 1)}%</strong>` : ''}`;
          } else {
            costHint.textContent = 'تُستخدم النسبتان في شاشة «التسعير الذكي» لفرز المواد تلقائياً بالطبقات الأربع واقتراح السعر الجديد عند تغيّر الصرف أو أسعار الشراء.';
          }
        } else {
          costHint.textContent = 'تُستخدم النسبتان في شاشة «التسعير الذكي» لفرز المواد تلقائياً بالطبقات الأربع (🔴 خطر • 🟠 متوسط • 🟢 طبيعي • 🔵 فوق الحد).';
        }
      }

      const muHint = document.getElementById('item-major-unit-hint');
      if (muHint) {
        const muId = Number(document.getElementById('item-major-unit')?.value || 0);
        const muFac = Number(document.getElementById('item-major-factor')?.value || 0);
        const smId = Number(document.getElementById('item-unit')?.value || 0);
        if (!isRaw && muId && muFac > 0) {
          const muName = getUnitName(muId) || 'الوحدة الكبرى';
          const smName = getUnitName(smId) || 'وحدة';
          const whUsdEff = pCurr === 'USD'
            ? (uWh > 0 ? uWh : (sRet > 0 ? sRet / rate : 0))
            : ((sWh > 0 ? sWh : sRet) / rate);
          const majUsd = whUsdEff > 0 ? whUsdEff * muFac : 0;
          muHint.innerHTML = `1 ${escapeHtmlText(muName)} = <strong class="num">${fmt(muFac, 4)}</strong> ${escapeHtmlText(smName)}${majUsd > 0 ? ` ← <strong class="num" style="color:var(--primary-dark);">$${fmt(majUsd, 2)}</strong>` : ''}`;
          muHint.classList.remove('hidden');
        } else {
          muHint.textContent = '';
          muHint.classList.add('hidden');
        }
      }
    }
    function onItemCardPriceInput(which) {
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      if (which === 'wh_usd') {
        const u = Math.max(0, Number(document.getElementById('item-wholesale-price')?.value || 0));
        document.getElementById('item-wholesale-price-syp').value = u > 0 ? roundSypByTier(u * rate, 'wholesale') : '';
      } else if (which === 'ret_syp') {
        const s = Math.max(0, Number(document.getElementById('item-sale-price-syp')?.value || 0));
        document.getElementById('item-sale-price').value = s > 0 ? Number((s / rate).toFixed(4)) : '';
      } else if (which === 'wh_syp') {
        const s = Math.max(0, Number(document.getElementById('item-wholesale-price-syp')?.value || 0));
        document.getElementById('item-wholesale-price').value = s > 0 ? Number((s / rate).toFixed(4)) : '';
      }
      updateItemCardUsdHints();
    }
    function onItemPriceCurrChange(convertIfNeeded = false) {
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const pCurr = document.getElementById('item-price-curr')?.value || 'USD';
      const isUsd = pCurr === 'USD';
      document.getElementById('item-wholesale-usd-wrap')?.classList.toggle('hidden', !isUsd);
      document.getElementById('item-wholesale-syp-wrap')?.classList.toggle('hidden', isUsd);
      if (convertIfNeeded) {
        if (isUsd) {
          const sWh = Number(document.getElementById('item-wholesale-price-syp')?.value || 0);
          if (sWh > 0 && !Number(document.getElementById('item-wholesale-price')?.value || 0)) {
            document.getElementById('item-wholesale-price').value = Number((sWh / rate).toFixed(4));
          }
        } else {
          const uWh = Number(document.getElementById('item-wholesale-price')?.value || 0);
          if (uWh > 0 && !Number(document.getElementById('item-wholesale-price-syp')?.value || 0)) {
            document.getElementById('item-wholesale-price-syp').value = roundSypByTier(uWh * rate, 'wholesale');
          }
        }
      }
      updateItemCardUsdHints();
    }
    function onItemTypeFormChange() {
      const isRaw = document.getElementById('item-type').value === 'raw';
      ['item-price-curr', 'item-wholesale-price', 'item-sale-price-syp', 'item-wholesale-price-syp', 'item-target-ret-margin', 'item-target-wh-margin', 'item-major-unit', 'item-major-factor', 'item-has-pieces', 'item-pieces-per-unit'].forEach(id => {
        const el = document.getElementById(id); if (el) el.disabled = isRaw;
      });
      document.getElementById('item-dual-piece-row')?.classList.toggle('hidden', isRaw);
      document.getElementById('item-target-margins-row')?.classList.toggle('hidden', isRaw);
      document.getElementById('item-major-unit-row')?.classList.toggle('hidden', isRaw);
      onItemHasPiecesToggle(false);
    }
    async function saveItem() {
      const editId = document.getElementById('item-edit-id').value;
      const isRaw = document.getElementById('item-type').value === 'raw';
      const rate = Math.max(1, Number(state.settings.exchange_rate || 15000));
      const pCurr = isRaw ? 'USD' : (document.getElementById('item-price-curr')?.value === 'SYP' ? 'SYP' : 'USD');

      let retUsd = 0, whUsd = 0, retSyp = 0, whSyp = 0;
      if (!isRaw) {
        // المفرق دائماً ثابت بالليرة السورية
        retSyp = Math.max(0, Math.round(Number(document.getElementById('item-sale-price-syp')?.value || 0)));
        retUsd = retSyp > 0 ? Number((retSyp / rate).toFixed(4)) : 0;
        // الجملة حسب النمط المختار: دولار متغير أو ليرة ثابتة
        if (pCurr === 'USD') {
          whUsd = Math.max(0, Number(Number(document.getElementById('item-wholesale-price')?.value || 0).toFixed(4)));
          whSyp = whUsd > 0 ? roundSypByTier(whUsd * rate, 'wholesale') : 0;
        } else {
          whSyp = Math.max(0, Math.round(Number(document.getElementById('item-wholesale-price-syp')?.value || 0)));
          whUsd = whSyp > 0 ? Number((whSyp / rate).toFixed(4)) : 0;
        }
      }

      const targetRetMargin = !isRaw ? parseNullableMarginVal(document.getElementById('item-target-ret-margin')?.value) : null;
      const targetWhMargin = !isRaw ? parseNullableMarginVal(document.getElementById('item-target-wh-margin')?.value) : null;

      const unitIdVal = Number(document.getElementById('item-unit').value) || null;
      const rawMuId = !isRaw ? (Number(document.getElementById('item-major-unit')?.value || 0) || null) : null;
      const rawMuFacStr = !isRaw ? String(document.getElementById('item-major-factor')?.value || '').trim() : '';
      const rawMuFac = rawMuFacStr !== '' ? Number(rawMuFacStr) : null;

      if (!isRaw) {
        if (rawMuId && (!rawMuFac || !Number.isFinite(rawMuFac) || rawMuFac <= 0)) {
          toast('يرجى إدخال معامل التحويل (أكبر من الصفر) للوحدة الكبرى المختارة', 'error');
          return;
        }
        if (!rawMuId && rawMuFac !== null && rawMuFac > 0) {
          toast('يرجى اختيار الوحدة الكبرى أو تفريغ معامل التحويل', 'error');
          return;
        }
        if (rawMuId && unitIdVal && Number(rawMuId) === Number(unitIdVal)) {
          toast('الوحدة الكبرى يجب أن تختلف عن الوحدة الصغرى الأساسية', 'error');
          return;
        }
      }

      const hasPieces = !isRaw && Boolean(document.getElementById('item-has-pieces')?.checked);
      const rawPpu = hasPieces ? Number(document.getElementById('item-pieces-per-unit')?.value || 0) : 0;
      if (hasPieces && (!Number.isFinite(rawPpu) || rawPpu <= 0)) {
        toast('يرجى إدخال عدد القطع في الكيلو (أكبر من الصفر) أو إلغاء تفعيل خيار البيع بالقطعة', 'error');
        return;
      }
      const allowDecVal = hasPieces ? true : (document.getElementById('item-decimals').value === 'true');

      const payload = {
        name: document.getElementById('item-name').value.trim(),
        item_type: document.getElementById('item-type').value,
        category_id: Number(document.getElementById('item-category').value) || null,
        unit_id: unitIdVal,
        major_unit_id: rawMuId,
        major_unit_factor: (rawMuId && rawMuFac > 0) ? Number(rawMuFac.toFixed(4)) : null,
        pieces_per_unit: (hasPieces && rawPpu > 0) ? Number(rawPpu.toFixed(4)) : null,
        price_currency: pCurr,
        sale_price_syp: retSyp,
        wholesale_price_syp: whSyp,
        sale_price_usd: retUsd,
        wholesale_price_usd: whUsd,
        target_retail_margin_pct: targetRetMargin,
        target_wholesale_margin_pct: targetWhMargin,
        allow_decimals: allowDecVal,
        is_active: document.getElementById('item-active').value === 'true'
      };
      if (!payload.name) { toast('أدخل اسم المادة', 'error'); return; }
      const dupExisting = (state.items || []).find(it =>
        String(it.name || '').trim() === payload.name && (!editId || Number(it.id) !== Number(editId))
      );
      if (dupExisting) {
        const inactiveHint = dupExisting.is_active === false ? ' (حالتها حالياً: موقوفة)' : '';
        toast(`المادة «${payload.name}» مسجّلة مسبقاً${inactiveHint} — افتح «دليل المواد» واضغط «تعديل» عليها`, 'error');
        return;
      }
      const saveBtn = document.getElementById('btn-save-item');
      if (saveBtn?.disabled) return;
      if (saveBtn) saveBtn.disabled = true;
      try {
        if (editId && !isRaw) {
          await ensurePriceListBaselinesBeforeEdit([Number(editId)]);
        }
        const { error } = editId ? await sb.from('items').update(payload).eq('id', Number(editId)) : await sb.from('items').insert(payload);
        if (error) {
          const isDupName = error.code === '23505' || String(error.message || '').includes('items_name_key');
          const errMsg = isDupName
            ? `المادة «${payload.name}» مسجّلة مسبقاً — افتح «دليل المواد» واضغط «تعديل» عليها`
            : ('خطأ: ' + error.message);
          toast(errMsg, 'error');
          return;
        }
        const shouldReturnToCatalog = itemEditReturnToCatalog;
        itemEditReturnToCatalog = false;
        toast(editId ? 'تم حفظ تعديلات بطاقة المادة بنجاح ✓' : 'تم إضافة المادة الجديدة بنجاح ✓', 'success');
        resetItemForm();
        await refreshPartialData({ items: true });
        if (shouldReturnToCatalog) {
          openCardSubPanel('card-sub-items-list', 'دليل المواد', true);
        } else {
          setTimeout(() => document.getElementById('item-name')?.focus(), 50);
        }
      } finally {
        if (saveBtn) saveBtn.disabled = false;
      }
    }
    function editItem(id) {
      const it = state.items.find(i => i.id === id); if (!it) return;
      itemEditReturnToCatalog = true;
      document.getElementById('item-edit-id').value = it.id;
      document.getElementById('item-name').value = it.name;
      document.getElementById('item-type').value = it.item_type;
      document.getElementById('item-category').value = it.category_id;
      document.getElementById('item-unit').value = it.unit_id;
      const pCurr = it.price_currency === 'SYP' ? 'SYP' : 'USD';
      document.getElementById('item-price-curr').value = pCurr;
      const pRet = getItemEffectivePrices(it, 'retail');
      const hasDistinctWh = pCurr === 'SYP'
        ? Number(it.wholesale_price_syp || 0) > 0
        : Number(it.wholesale_price_usd || 0) > 0;
      const pWh = getItemEffectivePrices(it, 'wholesale');
      document.getElementById('item-sale-price-syp').value = it.item_type === 'raw' ? '' : (pRet.syp || '');
      document.getElementById('item-wholesale-price-syp').value = (it.item_type === 'raw' || !hasDistinctWh) ? '' : (pWh.syp || '');
      document.getElementById('item-sale-price').value = it.item_type === 'raw' ? '' : (Number(it.sale_price_usd || 0) || (pRet.usd || ''));
      document.getElementById('item-wholesale-price').value = (it.item_type === 'raw' || !hasDistinctWh) ? '' : (Number(it.wholesale_price_usd || 0) || (pWh.usd || ''));
      const tRetEl = document.getElementById('item-target-ret-margin');
      const tWhEl = document.getElementById('item-target-wh-margin');
      if (tRetEl) tRetEl.value = (it.target_retail_margin_pct !== null && it.target_retail_margin_pct !== undefined) ? it.target_retail_margin_pct : '';
      if (tWhEl) tWhEl.value = (it.target_wholesale_margin_pct !== null && it.target_wholesale_margin_pct !== undefined) ? it.target_wholesale_margin_pct : '';
      const muSel = document.getElementById('item-major-unit');
      const muFacEl = document.getElementById('item-major-factor');
      if (muSel) muSel.value = it.major_unit_id ? String(it.major_unit_id) : '';
      if (muFacEl) muFacEl.value = (it.major_unit_factor && Number(it.major_unit_factor) > 0) ? Number(it.major_unit_factor) : '';
      const ppuVal = getItemPiecesPerUnit(it);
      const hasPcsChk = document.getElementById('item-has-pieces');
      const ppuInp = document.getElementById('item-pieces-per-unit');
      if (hasPcsChk) hasPcsChk.checked = ppuVal > 0;
      if (ppuInp) ppuInp.value = ppuVal > 0 ? ppuVal : '';
      document.getElementById('item-decimals').value = String(it.allow_decimals);
      document.getElementById('item-active').value = String(it.is_active);
      onItemPriceCurrChange(false); onItemTypeFormChange();
      const headEl = document.getElementById('item-form-heading');
      if (headEl) headEl.textContent = `✏️ تعديل بطاقة مادة: ${it.name}`;
      const saveBtn = document.getElementById('btn-save-item');
      if (saveBtn) saveBtn.innerHTML = `${uiIcon('save')} حفظ التعديل والعودة للدليل`;
      const cancelBtn = document.getElementById('btn-cancel-item');
      if (cancelBtn) cancelBtn.textContent = 'إلغاء والعودة للدليل';
      if (document.getElementById('sec-cards')?.classList.contains('hidden')) {
        openSection('sec-cards', 'بطاقات التأسيس', true);
      }
      openCardSubPanel('card-sub-items', 'تعديل بطاقة مادة');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function resetItemForm() {
      ['item-edit-id', 'item-name', 'item-sale-price', 'item-wholesale-price', 'item-sale-price-syp', 'item-wholesale-price-syp', 'item-target-ret-margin', 'item-target-wh-margin', 'item-major-unit', 'item-major-factor', 'item-pieces-per-unit'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
      });
      const hasPcsReset = document.getElementById('item-has-pieces');
      if (hasPcsReset) hasPcsReset.checked = false;
      document.getElementById('item-type').value = 'commercial';
      document.getElementById('item-price-curr').value = 'USD';
      document.getElementById('item-decimals').value = 'false';
      document.getElementById('item-active').value = 'true';
      const headEl = document.getElementById('item-form-heading');
      if (headEl) headEl.textContent = '➕ إضافة مادة جديدة';
      const saveBtn = document.getElementById('btn-save-item');
      if (saveBtn) saveBtn.innerHTML = `${uiIcon('save')} حفظ بطاقة المادة`;
      const cancelBtn = document.getElementById('btn-cancel-item');
      if (cancelBtn) cancelBtn.textContent = itemEditReturnToCatalog ? 'إلغاء والعودة للدليل' : 'جديد / تفريغ';
      onItemPriceCurrChange(false); onItemTypeFormChange();
    }
    function cancelItemForm() {
      const shouldReturnToCatalog = itemEditReturnToCatalog;
      itemEditReturnToCatalog = false;
      resetItemForm();
      if (shouldReturnToCatalog) {
        openCardSubPanel('card-sub-items-list', 'دليل المواد', true);
      }
    }
    function editCategory(id) {
      const cat = state.categories.find(c => Number(c.id) === Number(id));
      if (!cat) return;
      document.getElementById('cat-edit-id').value = cat.id;
      const inp = document.getElementById('cat-name');
      inp.value = cat.name;
      document.getElementById('cat-form-title').textContent = `✏️ تعديل الصنف: ${cat.name}`;
      document.getElementById('btn-save-cat').innerHTML = `${uiIcon('save')} حفظ التعديل`;
      document.getElementById('btn-cancel-cat-edit').classList.remove('hidden');
      inp.focus();
      inp.select();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function resetCategoryForm() {
      const eid = document.getElementById('cat-edit-id');
      const inp = document.getElementById('cat-name');
      const ttl = document.getElementById('cat-form-title');
      const btn = document.getElementById('btn-save-cat');
      const cnl = document.getElementById('btn-cancel-cat-edit');
      if (eid) eid.value = '';
      if (inp) inp.value = '';
      if (ttl) ttl.textContent = 'الأصناف / التصنيفات';
      if (btn) btn.innerHTML = `${uiIcon('plus')} إضافة`;
      if (cnl) cnl.classList.add('hidden');
    }
    async function saveCategory() {
      const editId = document.getElementById('cat-edit-id')?.value || '';
      const name = document.getElementById('cat-name').value.trim();
      if (!name) { toast('يرجى إدخال اسم الصنف', 'error'); return; }
      const btn = document.getElementById('btn-save-cat');
      if (btn) btn.disabled = true;
      try {
        let error = null;
        if (editId) {
          ({ error } = await sb.from('categories').update({ name }).eq('id', Number(editId)));
        } else {
          ({ error } = await sb.from('categories').insert({ name }));
        }
        if (error) {
          const msg = error.code === '23505' ? 'يوجد صنف مسجّل مسبقاً بهذا الاسم' : error.message;
          toast(msg, 'error');
        } else {
          toast(editId ? 'تم تعديل اسم الصنف بنجاح' : 'تمت إضافة الصنف بنجاح', 'success');
          resetCategoryForm();
          await refreshPartialData({ categories: true });
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    }
    async function deleteCategory(id) {
      const cat = state.categories.find(c => Number(c.id) === Number(id));
      if (!cat) return;
      const usedCnt = state.items.filter(it => Number(it.category_id) === Number(id)).length;
      if (usedCnt > 0) {
        toast(`لا يمكن حذف الصنف «${cat.name}» لارتباطه بـ ${usedCnt} مادة؛ يمكنك تعديل اسمه فقط`, 'error');
        return;
      }
      const ok = await uiConfirm(`هل تريد حذف الصنف «${cat.name}» نهائياً؟`, 'حذف صنف', 'حذف');
      if (!ok) return;
      const { error } = await sb.from('categories').delete().eq('id', Number(id));
      if (error) {
        const msg = error.code === '23503' ? 'لا يمكن حذف هذا الصنف لارتباطه بمواد مسجّلة' : error.message;
        toast(msg, 'error');
      } else {
        if (String(document.getElementById('cat-edit-id')?.value) === String(id)) resetCategoryForm();
        toast('تم حذف الصنف بنجاح', 'success');
        await refreshPartialData({ categories: true });
      }
    }

    function editUnit(id) {
      const u = state.units.find(x => Number(x.id) === Number(id));
      if (!u) return;
      document.getElementById('unit-edit-id').value = u.id;
      const inp = document.getElementById('unit-name');
      inp.value = u.name;
      document.getElementById('unit-form-title').textContent = `✏️ تعديل وحدة القياس: ${u.name}`;
      document.getElementById('btn-save-unit').innerHTML = `${uiIcon('save')} حفظ التعديل`;
      document.getElementById('btn-cancel-unit-edit').classList.remove('hidden');
      inp.focus();
      inp.select();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function resetUnitForm() {
      const eid = document.getElementById('unit-edit-id');
      const inp = document.getElementById('unit-name');
      const ttl = document.getElementById('unit-form-title');
      const btn = document.getElementById('btn-save-unit');
      const cnl = document.getElementById('btn-cancel-unit-edit');
      if (eid) eid.value = '';
      if (inp) inp.value = '';
      if (ttl) ttl.textContent = 'وحدات القياس المعتمدة';
      if (btn) btn.innerHTML = `${uiIcon('plus')} إضافة`;
      if (cnl) cnl.classList.add('hidden');
    }
    async function saveUnit() {
      const editId = document.getElementById('unit-edit-id')?.value || '';
      const name = document.getElementById('unit-name').value.trim();
      if (!name) { toast('يرجى إدخال اسم وحدة القياس', 'error'); return; }
      const btn = document.getElementById('btn-save-unit');
      if (btn) btn.disabled = true;
      try {
        let error = null;
        if (editId) {
          ({ error } = await sb.from('units').update({ name }).eq('id', Number(editId)));
        } else {
          ({ error } = await sb.from('units').insert({ name }));
        }
        if (error) {
          const msg = error.code === '23505' ? 'توجد وحدة قياس مسجّلة مسبقاً بهذا الاسم' : error.message;
          toast(msg, 'error');
        } else {
          toast(editId ? 'تم تعديل وحدة القياس بنجاح' : 'تمت إضافة وحدة القياس بنجاح', 'success');
          resetUnitForm();
          await refreshPartialData({ units: true });
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    }
    async function deleteUnit(id) {
      const u = state.units.find(x => Number(x.id) === Number(id));
      if (!u) return;
      const usedCnt = state.items.filter(it => Number(it.unit_id) === Number(id) || Number(it.major_unit_id) === Number(id)).length;
      if (usedCnt > 0) {
        toast(`لا يمكن حذف الوحدة «${u.name}» لارتباطها بـ ${usedCnt} مادة؛ يمكنك تعديل اسمها فقط`, 'error');
        return;
      }
      const ok = await uiConfirm(`هل تريد حذف وحدة القياس «${u.name}» نهائياً؟`, 'حذف وحدة قياس', 'حذف');
      if (!ok) return;
      const { error } = await sb.from('units').delete().eq('id', Number(id));
      if (error) {
        const msg = error.code === '23503' ? 'لا يمكن حذف هذه الوحدة لارتباطها بمواد مسجّلة' : error.message;
        toast(msg, 'error');
      } else {
        if (String(document.getElementById('unit-edit-id')?.value) === String(id)) resetUnitForm();
        toast('تم حذف وحدة القياس بنجاح', 'success');
        await refreshPartialData({ units: true });
      }
    }

    // Parties (with Arabic Name & Phone Normalization + Live Similarity & Duplicate Guard)
    function normalizeArText(str) {
      return String(str || '').trim().toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/[ىئ]/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/[-_/.،,()]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }
    function normalizePhoneText(str) {
      let s = String(str || '')
        .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
        .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776))
        .replace(/[^0-9]/g, '');
      if (s.startsWith('00963') && s.length >= 13) s = '0' + s.slice(5);
      else if (s.startsWith('963') && s.length >= 11) s = '0' + s.slice(3);
      return s;
    }
    function partyMatchesSearch(p, rawQuery) {
      const q = String(rawQuery || '').trim();
      if (!q) return true;
      const nq = normalizeArText(q);
      const pq = normalizePhoneText(q);
      if (nq && normalizeArText(p.name).includes(nq)) return true;
      if (pq && normalizePhoneText(p.phone).includes(pq)) return true;
      return false;
    }

    let partyDupTimer = null;
    function hidePartyDupWarning() {
      const box = document.getElementById('party-dup-warning');
      if (box) { box.classList.add('hidden'); box.innerHTML = ''; }
    }
    function schedulePartyDuplicateCheck() {
      if (partyDupTimer) clearTimeout(partyDupTimer);
      partyDupTimer = setTimeout(() => { runPartyDuplicateCheck(); }, 280);
    }
    async function runPartyDuplicateCheck() {
      const box = document.getElementById('party-dup-warning');
      if (!box || !sb || !userProfile) return null;
      const name = (document.getElementById('party-name')?.value || '').trim();
      const phone = (document.getElementById('party-phone')?.value || '').trim();
      const editId = document.getElementById('party-edit-id')?.value || '';
      const pt = userProfile.role === 'branch' ? 'customer' : (userProfile.role === 'purchasing' ? 'supplier' : (document.getElementById('party-type')?.value || 'customer'));
      if (normalizeArText(name).length < 2 && normalizePhoneText(phone).length < 7) {
        hidePartyDupWarning();
        return null;
      }
      const targetBranchId = pt === 'customer'
        ? (userProfile.role === 'branch'
          ? (userProfile.branch_id || null)
          : (document.getElementById('party-branch')?.value ? Number(document.getElementById('party-branch').value) : null))
        : null;
      const { data, error } = await sb.rpc('rpc_check_similar_party', {
        p_name: name || null,
        p_phone: phone || null,
        p_party_type: pt,
        p_exclude_id: editId ? Number(editId) : null,
        p_branch_id: targetBranchId
      });
      if (error || !data) return null;

      const matches = data.matches || [];
      const hasHardBlock = Boolean(data.exact_phone_match || data.exact_name_match);
      if (!matches.length) {
        hidePartyDupWarning();
        return data;
      }

      box.style.background = hasHardBlock ? '#fee2e2' : '#fef3c7';
      box.style.border = hasHardBlock ? '1.5px solid #dc2626' : '1.5px solid #d97706';
      box.style.color = hasHardBlock ? '#991b1b' : '#92400e';

      let htmlMsg = hasHardBlock
        ? '<strong>⛔ تنبيه تكرار — لا يمكن الحفظ:</strong>'
        : '<strong>⚠️ توجد أسماء مشابهة مسجّلة مسبقاً (تحقّق قبل الإضافة):</strong>';

      if (matches.length) {
        htmlMsg += matches.map(m => {
          const reasonBadge = m.match_reason === 'exact_phone'
            ? '<span class="badge badge-danger">رقم هاتف مكرر</span>'
            : (m.match_reason === 'exact_name'
              ? '<span class="badge badge-danger">اسم مطابق تماماً</span>'
              : `<span class="badge badge-warning">تشابه ${m.similarity}%</span>`);
          const brBadge = (userProfile.role === 'admin' && m.branch_id) ? `<span class="badge badge-gray">${escapeHtmlText(getBranchName(m.branch_id))}</span>` : '';
          const phoneTxt = m.phone ? ` — <span class="num">${escapeHtmlText(m.phone)}</span>` : '';
          return `<div class="mt-1">• <strong>${escapeHtmlText(m.name)}</strong>${phoneTxt} ${reasonBadge} ${brBadge}</div>`;
        }).join('');
      }
      box.innerHTML = htmlMsg;
      box.classList.remove('hidden');
      return data;
    }

    function setPartyPriceTier(tier) {
      const t = tier === 'wholesale' ? 'wholesale' : 'retail';
      const el = document.getElementById('party-price-tier');
      if (el) el.value = t;
      const bRet = document.getElementById('btn-party-tier-retail');
      const bWh = document.getElementById('btn-party-tier-wholesale');
      if (bRet) bRet.className = t === 'retail' ? 'btn-primary btn-sm' : 'btn-outline btn-sm';
      if (bWh) bWh.className = t === 'wholesale' ? 'btn-warning btn-sm' : 'btn-outline btn-sm';
    }
    function onPartyTypeChange() {
      const isBranch = userProfile?.role === 'branch';
      const isPurch = userProfile?.role === 'purchasing';
      const pt = isBranch ? 'customer' : (isPurch ? 'supplier' : (document.getElementById('party-type')?.value || 'customer'));
      const curr = document.getElementById('party-currency');
      if (curr) curr.disabled = false;
      const tierWrap = document.getElementById('party-price-tier-wrap');
      if (tierWrap) tierWrap.classList.toggle('hidden', pt !== 'customer');
      const brRow = document.getElementById('party-branch-row');
      if (brRow) brRow.classList.toggle('hidden', isBranch || isPurch || pt !== 'customer');
      if (pt === 'customer') {
        const curTier = document.getElementById('party-price-tier')?.value || 'retail';
        setPartyPriceTier(curTier);
      }
    }
    function editParty(id) {
      if (userProfile?.role !== 'admin') return;
      const p = state.parties.find(x => x.id === id); if (!p) return;
      partyEditReturnToList = true;
      document.getElementById('party-edit-id').value = p.id;
      document.getElementById('party-type').value = p.party_type;
      document.getElementById('party-name').value = p.name;
      document.getElementById('party-phone').value = p.phone || '';
      document.getElementById('party-currency').value = p.currency;
      setPartyPriceTier(p.price_tier === 'wholesale' ? 'wholesale' : 'retail');
      document.getElementById('party-branch').value = p.branch_id ? String(p.branch_id) : '';
      openPartiesSubPanel('parties-add-panel', false, true);
      onPartyTypeChange();
      document.getElementById('party-form-title').textContent = `✏️ تعديل بطاقة: ${p.name}`;
      setSubScreenTitle(`تعديل: ${p.name}`);
      document.getElementById('btn-party-reset').classList.remove('hidden');
      hidePartyDupWarning();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function cancelPartyForm() {
      const goList = partyEditReturnToList;
      partyEditReturnToList = false;
      resetPartyForm();
      if (goList) openPartiesSubPanel('parties-list-panel', true, true);
    }
    function resetPartyForm() {
      const isBranch = userProfile?.role === 'branch';
      const isPurch = userProfile?.role === 'purchasing';
      document.getElementById('party-edit-id').value = '';
      document.getElementById('party-name').value = '';
      document.getElementById('party-phone').value = '';
      const ptEl = document.getElementById('party-type');
      if (ptEl) ptEl.value = isPurch ? 'supplier' : 'customer';
      const currEl = document.getElementById('party-currency');
      if (currEl && !isPurch) currEl.value = 'SYP';
      setPartyPriceTier('retail');
      const brEl = document.getElementById('party-branch');
      if (brEl) brEl.value = isBranch ? String(userProfile.branch_id || '') : '';
      onPartyTypeChange();
      document.getElementById('party-form-title').textContent = isBranch
        ? '➕ إضافة زبون جديد للفرع'
        : (isPurch ? '➕ إضافة مورد جديد' : '➕ إضافة زبون أو مورد جديد');
      document.getElementById('btn-party-reset').classList.add('hidden');
      hidePartyDupWarning();
    }
    async function saveParty() {
      const role = userProfile?.role;
      const isBranch = role === 'branch';
      const editId = isBranch ? '' : (document.getElementById('party-edit-id').value || '');
      const pt = isBranch ? 'customer' : (role === 'purchasing' ? 'supplier' : document.getElementById('party-type').value);
      const name = document.getElementById('party-name').value.trim();
      const phone = document.getElementById('party-phone').value.trim();

      if (!name) { toast('أدخل الاسم أولاً', 'error'); return; }
      const selectedBranchId = pt === 'customer'
        ? (isBranch ? userProfile.branch_id : (document.getElementById('party-branch')?.value ? Number(document.getElementById('party-branch').value) : null))
        : null;
      if (pt === 'customer' && !selectedBranchId) {
        toast('يرجى اختيار الفرع التابع له الزبون أولاً', 'error');
        document.getElementById('party-branch')?.focus();
        return;
      }
      if (isBranch && normalizePhoneText(phone).length < 7) {
        toast('يرجى إدخال رقم هاتف صحيح للزبون (7 أرقام على الأقل) لمنع التكرار', 'error');
        document.getElementById('party-phone').focus();
        return;
      }

      const btn = document.getElementById('btn-save-party');
      btn.disabled = true;
      try {
        const dup = await runPartyDuplicateCheck();
        if (dup) {
          if (dup.exact_phone_match) {
            toast('رقم الهاتف مسجّل مسبقاً! يرجى استخدام البطاقة الموجودة بدلاً من التكرار', 'error');
            return;
          }
          if (dup.exact_name_match) {
            toast('هذا الاسم موجود مسبقاً بنفس التهجئة! لا يمكن تكرار البطاقة', 'error');
            return;
          }
          const simList = (dup.matches || []).filter(m => m.match_reason === 'similar_name');
          if (simList.length > 0) {
            const namesSummary = simList.slice(0, 3).map(m => `${m.name}${m.phone ? ' (' + m.phone + ')' : ''}`).join(' ، ');
            const ok = await uiConfirm(
              `توجد أسماء مشابهة مسجّلة مسبقاً: ${namesSummary}. هل أنت متأكد أنه شخص مختلف وتريد إضافته؟`,
              'تأكيد عدم التكرار',
              'نعم، شخص مختلف — أضِفه'
            );
            if (!ok) return;
          }
        }

        const payload = {
          party_type: pt,
          name,
          phone,
          currency: (document.getElementById('party-currency')?.value === 'USD') ? 'USD' : 'SYP',
          price_tier: pt === 'customer' ? (document.getElementById('party-price-tier')?.value === 'wholesale' ? 'wholesale' : 'retail') : 'retail',
          branch_id: selectedBranchId
        };
        const { error } = editId
          ? await sb.from('parties').update(payload).eq('id', Number(editId))
          : await sb.from('parties').insert(payload);
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(isBranch ? 'تمت إضافة الزبون بنجاح' : 'تم حفظ البطاقة بنجاح', 'success');
        const returnToList = partyEditReturnToList || Boolean(editId);
        partyEditReturnToList = false;
        resetPartyForm();
        await refreshPartialData({ parties: true });
        fetchPartyBalances();
        if (returnToList) openPartiesSubPanel('parties-list-panel', true, true);
      } finally {
        btn.disabled = false;
      }
    }

    function ensurePartyBalancesFresh(force = false) {
      if (!sb || !userProfile || userProfile.role === 'owner') return Promise.resolve();
      if (!force && partyBalancesLoaded && (Date.now() - partyBalancesFetchedAt) < PARTY_BALANCES_TTL_MS) {
        return Promise.resolve();
      }
      return fetchPartyBalances();
    }

    async function fetchPartyBalances() {
      if (!sb || !userProfile || userProfile.role === 'owner') return;
      if (partyBalancesInFlight) return partyBalancesInFlight;
      partyBalancesInFlight = (async () => {
        try {
          const { data, error } = await sb.rpc('rpc_get_party_balances', { p_party_type: null, p_as_of_date: null, p_branch_id: null });
          if (!error && data?.rows) {
            state.partyBalances = new Map(data.rows.map(r => [Number(r.party_id), r]));
            partyBalancesLoaded = true;
            partyBalancesFetchedAt = Date.now();
          }
          renderPartiesTable();
          const cbVch = document.getElementById('cb-vouchers');
          if (cbVch && !cbVch.classList.contains('hidden')) {
            filterVchParties();
          }
          const psPanel = document.getElementById('parties-statement-panel');
          if (psPanel && !psPanel.classList.contains('hidden')) {
            filterRepParties(false);
          }
          const invWrap = document.getElementById('inv-editor-wrap');
          if (invWrap && !invWrap.classList.contains('hidden')) {
            filterInvParties();
            updateInvoiceHeaderSummary();
          }
          if (typeof activeSelectSheetEl !== 'undefined' && activeSelectSheetEl && ['vch-party', 'rep-party-select', 'inv-party'].includes(activeSelectSheetEl.id)) {
            renderSelectSheetOptions();
          }
        } finally {
          partyBalancesInFlight = null;
        }
      })();
      return partyBalancesInFlight;
    }

    function renderPartiesTable() {
      const isAdmin = userProfile?.role === 'admin';
      const isBranch = userProfile?.role === 'branch';
      const q = (document.getElementById('parties-table-search')?.value || '').trim();
      const fType = isBranch ? 'customer' : (document.getElementById('parties-table-filter')?.value || 'all');
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const filtered = state.parties.filter(p => (fType === 'all' || p.party_type === fType) && partyMatchesSearch(p, q));
      document.getElementById('parties-list-body').innerHTML = filtered.map(p => {
        const b = state.partyBalances.get(Number(p.id));
        const balNat = Number(b?.balance_native || 0);
        const balUsd = Number(b?.balance_usd || 0);
        const dec = p.currency === 'SYP' ? 0 : 3;
        const usdSypEqLine = (p.currency === 'USD' && Math.abs(balNat) >= 0.005)
          ? `<div class="text-xs text-muted" style="direction:rtl;font-weight:700;">≈ ${fmtSypHtml(Math.round(Math.abs(balNat) * sysRate), 0)}</div>`
          : '';
        const dirLbl = !isNonAdminFriendlyUI()
          ? (Math.abs(balNat) < 0.01 ? 'متوازن' : (balNat > 0 ? 'مدين (لنا)' : 'دائن (علينا)'))
          : (Math.abs(balNat) < 0.01 ? 'خالص' : (p.party_type === 'supplier' ? (balNat > 0 ? 'لنا عنده' : 'له علينا') : (balNat > 0 ? 'لنا عليه' : 'له عندنا')));
        const scopeBadge = (p.party_type === 'customer' && isAdmin && p.branch_id)
          ? `<span class="badge badge-gray">${escapeHtmlText(getBranchName(p.branch_id))}</span>`
          : '';
        const tierBadge = p.party_type === 'customer'
          ? (p.price_tier === 'wholesale' ? '<span class="badge badge-warning">📦 جملة</span>' : '<span class="badge badge-gray">🛒 مفرق</span>')
          : '';
        const phoneHtml = p.phone ? `<div class="td-phone-line">📞 ${escapeHtmlText(p.phone)}</div>` : '';
        return `
          <tr>
            <td><div class="td-stack"><div class="font-bold td-stack-inline">${escapeHtmlText(p.name)} ${tierBadge} ${scopeBadge}</div>${phoneHtml}</div></td>
            <td>${p.party_type === 'customer' ? '<span class="badge badge-success">زبون</span>' : '<span class="badge badge-info">مورد</span>'}</td>
            <td>${p.currency}</td>
            <td class="num font-bold"><div class="td-stack"><div class="td-stack-inline"><span>${fmt(Math.abs(balNat), dec)} ${p.currency}</span><span class="text-xs text-muted" style="direction:rtl;">(${dirLbl})</span></div>${usdSypEqLine}</div></td>
            <td class="num">$${fmt(Math.abs(balUsd), 3)}</td>
            <td><div class="flex gap-1 flex-wrap"><button type="button" class="btn-outline btn-sm" onclick="openPartyStatementDirect(${p.id})">${uiIcon('book')} كشف</button>${(p.party_type === 'customer' && balNat > (p.currency === 'SYP' ? 1 : 0.01) && (isAdmin || isBranch)) ? `<button type="button" class="btn-outline btn-sm" style="border-color:#fca5a5;color:#b91c1c;" onclick="openBadDebtDirect(${p.id})">${uiIcon('alert')} إعدام</button>` : ''}</div></td>
            <td class="admin-only"><button type="button" class="btn-outline btn-sm" onclick="editParty(${p.id})">${uiIcon('edit')} تعديل</button></td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد نتائج</td></tr>`;
      document.querySelectorAll('#parties-list-body .admin-only').forEach(el => el.classList.toggle('hidden', !isAdmin));
    }

    function openPartyStatementDirect(partyId) {
      openPartiesSubPanel('parties-statement-panel', false, true);
      document.getElementById('rep-party-search').value = '';
      filterRepParties(false);
      document.getElementById('rep-party-select').value = String(partyId);
      fetchPartyStatement();
    }
    // =========================================================================
    // BAD DEBTS WORKFLOW (Branch Request -> Admin Approval / Direct / Reversal)
    // =========================================================================
    let cachedBadDebts = [];

    function updateBadDebtAlertBadges(inCount = 0, rejCount = null) {
      const isAdmin = userProfile?.role === 'admin';
      const patch = {};
      if (isAdmin) patch.in_bad_debts = Number(inCount || 0);
      else patch.in_bad_debts = 0;
      if (rejCount !== null) patch.rej_bad_debts = Number(rejCount || 0);
      applyActionAlerts(patch);
    }

    async function refreshBadDebtBadge() {
      try {
        if (!userProfile || !['admin', 'branch'].includes(userProfile.role)) return;
        const { data, error } = await sb.rpc('rpc_list_bad_debt_requests', { p_status: 'pending', p_branch_id: null });
        if (!error && data) updateBadDebtAlertBadges(data.pending_count || 0);
      } catch {}
    }

    async function initBadDebtPanel(preselectPartyId = null) {
      const isAdmin = userProfile?.role === 'admin';
      const isBranch = userProfile?.role === 'branch';
      const hdg = document.getElementById('bd-form-heading');
      const bdg = document.getElementById('bd-form-badge');
      const btn = document.getElementById('btn-submit-bad-debt');
      if (hdg) hdg.textContent = isAdmin ? '⚠️ إعدام دين معدوم مباشر (بدون طلب مسبق)' : '⚠️ رفع طلب إعدام دين زبون (للاعتماد من المحاسب)';
      if (bdg) bdg.textContent = isAdmin ? 'قيد غير نقدي (52800 / 11601)' : 'يُرحّل فقط بعد موافقة المحاسب';
      if (btn) btn.innerHTML = isAdmin ? `${uiIcon('alert')} اعتماد وإعدام الدين مباشرة` : `${uiIcon('send')} إرسال طلب إعدام الدين للمحاسب الرئيسي`;
      const dateEl = document.getElementById('bd-date');
      if (dateEl && !dateEl.value) dateEl.value = getLocalIsoDate(new Date().toISOString());

      await fetchPartyBalances();
      filterBadDebtCustomers(preselectPartyId);
      await fetchBadDebtRequests();
    }

    function openBadDebtDirect(partyId) {
      openPartiesSubPanel('parties-bad-debts-panel', false, true);
      initBadDebtPanel(partyId);
    }

    function filterBadDebtCustomers(preselectPartyId = null) {
      const sel = document.getElementById('bd-party-select');
      if (!sel) return;
      const q = (document.getElementById('bd-party-search')?.value || '').trim();
      const prev = preselectPartyId ? String(preselectPartyId) : sel.value;
      const isBranch = userProfile?.role === 'branch';
      const myBr = userProfile?.branch_id;
      const custs = state.parties.filter(p => {
        if (!p.is_active || p.party_type !== 'customer') return false;
        if (isBranch && p.branch_id && Number(p.branch_id) !== Number(myBr)) return false;
        if (q && !partyMatchesSearch(p, q)) return false;
        const bal = Number(state.partyBalances.get(Number(p.id))?.balance_native || 0);
        return bal > (p.currency === 'SYP' ? 1 : 0.01) || (preselectPartyId && String(p.id) === String(preselectPartyId));
      });
      sel.innerHTML = custs.length
        ? `<option value="">-- اختر الزبون --</option>` + custs.map(p => {
            const b = Number(state.partyBalances.get(Number(p.id))?.balance_native || 0);
            const dec = p.currency === 'SYP' ? 0 : 3;
            return `<option value="${p.id}">${escapeHtmlText(p.name)} — رصيده: ${fmt(b, dec)} ${p.currency}</option>`;
          }).join('')
        : `<option value="">لا يوجد زبائن بذمم مدينة حالياً</option>`;
      if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
      onBadDebtCustomerChange();
    }

    function onBadDebtCustomerChange() {
      const pid = Number(document.getElementById('bd-party-select')?.value || 0);
      const box = document.getElementById('bd-party-bal-box');
      const txt = document.getElementById('bd-party-bal-text');
      const currLbl = document.getElementById('bd-curr-lbl');
      const p = state.parties.find(x => x.id === pid);
      if (!p) {
        box?.classList.add('hidden');
        if (currLbl) currLbl.textContent = 'SYP';
        return;
      }
      const b = state.partyBalances.get(Number(p.id));
      const balNat = Number(b?.balance_native || 0);
      const dec = p.currency === 'SYP' ? 0 : 3;
      if (currLbl) currLbl.textContent = p.currency;
      if (box && txt) {
        box.classList.remove('hidden');
        txt.innerHTML = `الرصيد المستحق على <strong>${escapeHtmlText(p.name)}</strong>: <span class="num" style="color:#b91c1c;">${fmt(Math.max(0, balNat), dec)} ${p.currency}</span>`;
      }
      if (userProfile?.role === 'admin') {
        const brSel = document.getElementById('bd-branch-select');
        if (brSel && p.branch_id && [...brSel.options].some(o => o.value === String(p.branch_id))) {
          brSel.value = String(p.branch_id);
        }
      }
    }

    function fillFullBadDebtAmount() {
      const pid = Number(document.getElementById('bd-party-select')?.value || 0);
      const p = state.parties.find(x => x.id === pid);
      if (!p) { toast('اختر الزبون أولاً', 'info'); return; }
      const balNat = Math.max(0, Number(state.partyBalances.get(Number(p.id))?.balance_native || 0));
      const dec = p.currency === 'SYP' ? 0 : 3;
      const amtEl = document.getElementById('bd-amount');
      if (amtEl) amtEl.value = balNat > 0 ? formatNumForInput(balNat, dec) : '';
    }

    async function submitBadDebtForm() {
      if (submitLocks.badDebt) return;
      const isAdmin = userProfile?.role === 'admin';
      const pid = Number(document.getElementById('bd-party-select')?.value || 0);
      const amt = parseFormattedNum(document.getElementById('bd-amount')?.value);
      const reason = (document.getElementById('bd-reason')?.value || '').trim();
      const p = state.parties.find(x => x.id === pid);

      if (!p) { toast('يرجى اختيار الزبون أولاً', 'error'); return; }
      if (!amt || amt <= 0) { toast('يرجى إدخال مبلغ صحيح للإعدام', 'error'); return; }
      if (!reason) { toast('يرجى كتابة سبب إعدام الدين (إلزامي)', 'error'); return; }

      const dec = p.currency === 'SYP' ? 0 : 3;
      const btn = document.getElementById('btn-submit-bad-debt');

      if (isAdmin) {
        const brId = Number(document.getElementById('bd-branch-select')?.value || 0);
        const dt = document.getElementById('bd-date')?.value || getLocalIsoDate(new Date().toISOString());
        if (!brId) { toast('يرجى اختيار الفرع الذي سيُحمّل عليه المصروف', 'error'); return; }
        const ok = await uiConfirm(
          `سيتم إعدام مبلغ ${fmt(amt, dec)} ${p.currency} من ذمة الزبون «${p.name}» وترحيله إلى [52800] مصروف ديون معدومة بتاريخ ${dt}. هل أنت متأكد؟`,
          '⚠️ تأكيد إعدام دين معدوم',
          'نعم، أعدم الدين'
        );
        if (!ok) return;
        submitLocks.badDebt = true;
        if (btn) btn.disabled = true;
        try {
          const { data, error } = await sb.rpc('rpc_admin_direct_bad_debt', {
            p_party_id: pid, p_branch_id: brId, p_amount: amt, p_reason: reason, p_writeoff_date: dt
          });
          if (error) { toast('خطأ: ' + error.message, 'error'); return; }
          toast(`تم إعدام الدين (${data?.doc_no || ''}) وتوليد القيد ${data?.journal_doc_no || ''} بنجاح!`, 'success');
          document.getElementById('bd-amount').value = '';
          document.getElementById('bd-reason').value = '';
          await fetchPartyBalances();
          filterBadDebtCustomers();
          await fetchBadDebtRequests();
        } catch (err) {
          toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
        } finally {
          submitLocks.badDebt = false;
          if (btn) btn.disabled = false;
        }
      } else {
        const ok = await uiConfirm(
          `سيتم إرسال طلب إعدام مبلغ ${fmt(amt, dec)} ${p.currency} من حساب الزبون «${p.name}» إلى المحاسب الرئيسي للمراجعة والاعتماد.`,
          '📤 إرسال طلب إعدام دين',
          'إرسال الطلب'
        );
        if (!ok) return;
        submitLocks.badDebt = true;
        if (btn) btn.disabled = true;
        try {
          const { data, error } = await sb.rpc('rpc_request_bad_debt', {
            p_party_id: pid, p_amount: amt, p_reason: reason, p_branch_id: null
          });
          if (error) { toast('خطأ: ' + error.message, 'error'); return; }
          toast(`تم إرسال طلب إعدام الدين (${data?.doc_no || ''}) للمحاسب الرئيسي بنجاح!`, 'success');
          document.getElementById('bd-amount').value = '';
          document.getElementById('bd-reason').value = '';
          await fetchPartyBalances();
          filterBadDebtCustomers();
          await fetchBadDebtRequests();
        } catch (err) {
          toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
        } finally {
          submitLocks.badDebt = false;
          if (btn) btn.disabled = false;
        }
      }
    }

    async function fetchBadDebtRequests() {
      const tbody = document.getElementById('bd-list-body');
      if (!tbody) return;
      const isAdmin = userProfile?.role === 'admin';
      const st = document.getElementById('bd-status-filter')?.value || 'all';
      const brVal = isAdmin ? (document.getElementById('bd-branch-filter')?.value || 'all') : 'all';
      const pBr = brVal === 'all' ? null : Number(brVal);

      tbody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">جاري التحميل...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_list_bad_debt_requests', { p_status: st, p_branch_id: pBr });
      if (error) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">تعذر التحميل: ${escapeHtmlText(translateSystemErrorToArabic(error.message))}</td></tr>`;
        return;
      }
      cachedBadDebts = data?.rows || [];
      if (pBr === null) updateBadDebtAlertBadges(data?.pending_count || 0, data?.unacked_rejected_count ?? null);

      const stBadgeMap = {
        pending: '<span class="badge badge-warning">⏳ بانتظار الاعتماد</span>',
        approved: '<span class="badge badge-success">✅ معتمد ومعدوم</span>',
        rejected: '<span class="badge badge-danger">❌ مرفوض</span>',
        reversed: '<span class="badge badge-gray">↩️ ملغى عكسياً</span>'
      };

      tbody.innerHTML = cachedBadDebts.map(r => {
        const dec = r.currency === 'SYP' ? 0 : 3;
        const dt = r.writeoff_date || getLocalIsoDate(r.requested_at);
        let actions = '—';
        if (isAdmin && r.status === 'pending') {
          actions = `<div class="flex gap-1 flex-wrap">
            <button type="button" class="btn-success btn-sm" onclick="reviewBadDebtRequest(${r.id}, 'approve', '${escapeHtmlText(r.doc_no)}')">${uiIcon('check')} اعتماد</button>
            <button type="button" class="btn-danger btn-sm" onclick="reviewBadDebtRequest(${r.id}, 'reject', '${escapeHtmlText(r.doc_no)}')">${uiIcon('x')} رفض</button>
          </div>`;
        } else if (isAdmin && r.status === 'approved') {
          actions = `<button type="button" class="btn-danger btn-sm" onclick="reverseBadDebtRequest(${r.id}, '${escapeHtmlText(r.doc_no)}', '${dt}')">${uiIcon('undo')} إلغاء عكسي</button>`;
        } else if (!isAdmin && r.status === 'rejected' && !r.sender_ack_at) {
          actions = `<button type="button" class="btn-warning btn-sm" onclick="ackRejectedAlert('bad_debt', ${r.id})">✓ تم الاطلاع</button>`;
        }
        const notesHtml = `<div class="text-xs">${escapeHtmlText(r.reason)}</div>`
          + (r.review_notes ? `<div class="text-xs text-muted">💬 ${escapeHtmlText(r.review_notes)}</div>` : '')
          + (r.void_reason ? `<div class="text-xs" style="color:#b91c1c;">↩️ ${escapeHtmlText(r.void_reason)}</div>` : '');
        return `
          <tr class="${isAdmin ? 'tr-br-accent ' + getBranchColorClass(r.branch_id, r.branch_name) : ''}" style="${r.status === 'pending' ? 'background:#fffbeb;' : ''}">
            <td class="num font-bold">${escapeHtmlText(r.doc_no || ('BD-' + r.id))}</td>
            <td class="num text-xs">${formatDocDateTime(dt, r.requested_at)}</td>
            <td class="${isAdmin ? '' : 'hidden'}">${renderBranchBadge(r.branch_id, r.branch_name)}</td>
            <td class="font-bold">${escapeHtmlText(r.party_name)}</td>
            <td class="num font-bold" style="color:#b91c1c;">${fmt(r.amount, dec)} ${r.currency}</td>
            <td class="num">$${fmt(r.amount_usd, 3)}</td>
            <td>${notesHtml}</td>
            <td>${stBadgeMap[r.status] || r.status}</td>
            <td>${actions}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="9" class="text-muted" style="text-align:center;">لا توجد طلبات أو ديون معدومة مطابقة</td></tr>`;
    }

    async function reviewBadDebtRequest(reqId, decision, docNo) {
      if (decision === 'approve') {
        const res = await openAppDialog({
          title: `✅ اعتماد وإعدام الدين (${docNo})`,
          message: 'سيتم ترحيل قيد مزدوج غير نقدي (مدين 52800 مصروف ديون معدومة / دائن 11601 ذمم الزبائن). يمكنك إضافة ملاحظة اختيارية وتحديد تاريخ القيد:',
          optionalInput: true,
          showDate: true,
          defaultDate: getLocalIsoDate(new Date().toISOString()),
          dateLabel: 'تاريخ قيد الإعدام (افتراضياً اليوم)',
          placeholder: 'ملاحظة المحاسب (اختياري)...',
          okText: 'اعتماد وترحيل القيد',
          okClass: 'btn-success'
        });
        if (!res) return;
        const { data, error } = await sb.rpc('rpc_admin_review_bad_debt', {
          p_request_id: reqId,
          p_decision: 'approve',
          p_review_notes: res.reason || null,
          p_writeoff_date: res.date || getLocalIsoDate(new Date().toISOString())
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم اعتماد الدين المعدوم (${docNo}) وتوليد القيد ${data?.journal_doc_no || ''} بنجاح!`, 'success');
      } else {
        const reason = await uiPromptReason(`هل تريد رفض طلب إعدام الدين (${docNo})؟ اكتب سبب الرفض:`, '❌ رفض طلب إعدام دين', 'سبب الرفض...', 'تأكيد الرفض');
        if (!reason) return;
        const { error } = await sb.rpc('rpc_admin_review_bad_debt', {
          p_request_id: reqId, p_decision: 'reject', p_review_notes: reason, p_writeoff_date: null
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم رفض الطلب (${docNo}) بنجاح`, 'info');
      }
      await fetchPartyBalances();
      filterBadDebtCustomers();
      await fetchBadDebtRequests();
    }

    async function reverseBadDebtRequest(reqId, docNo, origDate) {
      const res = await uiPromptReversal(`هل تريد إلغاء الدين المعدوم (${docNo}) وإعادة المبلغ إلى ذمة الزبون بقيد عكسي؟`, '↩️ إلغاء عكسي لدين معدوم', origDate);
      if (!res) return;
      const { error } = await sb.rpc('rpc_reverse_bad_debt', {
        p_request_id: reqId,
        p_reason: typeof res === 'object' ? res.reason : res,
        p_reversal_date: typeof res === 'object' ? res.date : null
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast(`تم عكس الدين المعدوم (${docNo}) وإعادة الرصيد لحساب الزبون بنجاح!`, 'success');
      await fetchPartyBalances();
      filterBadDebtCustomers();
      await fetchBadDebtRequests();
    }


    function filterRepParties(autoFetch = true) {
      const sel = document.getElementById('rep-party-select'); if (!sel) return;
      const prev = sel.value;
      const q = (document.getElementById('rep-party-search')?.value || '').trim();
      const showTypeTag = userProfile?.role === 'admin';
      const list = state.parties.filter(p => partyMatchesSearch(p, q));
      sel.innerHTML = (q ? '' : `<option value="">-- اختر حساباً --</option>`) +
        list.map(p => {
          const brTag = (showTypeTag && p.party_type === 'customer' && p.branch_id) ? ` — ${getBranchName(p.branch_id)}` : '';
          const typeTag = showTypeTag ? ` (${p.party_type === 'customer' ? 'زبون' : 'مورد'}${brTag})` : '';
          const bi = formatVoucherPartyBalanceInfo(p);
          return `<option value="${p.id}">${escapeHtmlText(p.name)}${escapeHtmlText(typeTag)} • ${escapeHtmlText(bi.text)}</option>`;
        }).join('');
      if (prev && list.some(p => String(p.id) === String(prev))) sel.value = prev;
      else if (q && list.length) sel.value = String(list[0].id);
      if (autoFetch) fetchPartyStatement();
    }
    function setPartyStatementRange(mode) {
      const r = getDateRangePreset(mode);
      document.getElementById('rep-ps-date-from').value = r.from;
      document.getElementById('rep-ps-date-to').value = r.to;
      markStmtPresetActive('ps-range-seg', mode);
      fetchPartyStatement();
    }
    let cachedPartyStmtInvMap = {};
    let cachedPartyStmtInvPartyId = null;

    function getPartyStmtInvoiceKey(r) {
      const code = extractRealDocCode(r.doc_no, r.description);
      if (code && ['SL', 'SR', 'PU', 'PUR', 'PR', 'PRR', 'PRT', 'PT', 'RP'].includes(code.prefix)) {
        return code.raw.toUpperCase();
      }
      return null;
    }

    function formatCleanPartyStmtDesc(r, isSupp, psHint = {}) {
      const raw = String(r.description || '').trim();
      const st = String(r.source_type || '').toLowerCase();
      const code = extractRealDocCode(r.doc_no, raw);
      const invCodeInDesc = extractRealDocCode('', raw);
      const refNum = code?.num || invCodeInDesc?.num || '';

      // 1) حسم عند السداد
      if (/حسم\s+(?:مسموح|مكتسب)\s+.*عند السداد/.test(raw)) {
        return isSupp ? 'حسم مكتسب عند السداد' : 'حسم ممنوح عند السداد';
      }
      // 2) دين معدوم
      if (st === 'bad_debt' || /إعدام دين معدوم/.test(raw)) {
        return /عكس|إلغاء/.test(raw) ? 'إلغاء إعدام دين معدوم' : 'إعدام دين معدوم';
      }
      // 3) رصيد افتتاحي
      if (st === 'opening' || /افتتاحي/.test(raw)) {
        return 'رصيد افتتاحي';
      }
      // 4) قيود الإلغاء العكسي
      if (st === 'reversal' || code?.prefix === 'REV' || /^عكس|^إلغاء/.test(raw)) {
        const inner = invCodeInDesc || code;
        const innerNum = inner?.num || '';
        const numSuffix = innerNum ? ` رقم ${innerNum}` : '';
        if (isPurchaseReturnHint(r.doc_no, raw, psHint)) return `إلغاء مرتجع مشتريات${numSuffix}`;
        if (/مرتجع\s*(?:بيع|مبيعات)|SR-\d+/i.test(raw)) return `إلغاء مرتجع مبيعات${numSuffix}`;
        if (/مشتريات|شراء|(?:PU|PUR|PR)-\d+/i.test(raw)) return `إلغاء فاتورة مشتريات${numSuffix}`;
        if (/مبيعات|بيع|SL-\d+/i.test(raw)) return `إلغاء فاتورة مبيعات${numSuffix}`;
        if (/سند|قبض|دفع|\b(?:VCH|RC|PC|PY)-\d+/i.test(raw)) {
          return (isSupp || /\bPC-\d+|دفع عن/i.test(raw)) ? `إلغاء سند دفع${numSuffix}` : `إلغاء دفعة نقدية من الزبون${numSuffix}`;
        }
        return `إلغاء حركة${numSuffix}`;
      }
      // 5A-0) أجور شحن مدفوعة عن الزبون ومُقيّدة على حسابه ضمن فاتورة البيع
      if (r.is_customer_freight === true) {
        const numSuffix = refNum ? ` رقم ${refNum}` : '';
        return `أجور شحن — فاتورة مبيعات${numSuffix}`;
      }
      // 5A) سداد / دفعة نقدية فورية أو أجور نقل/شحن مرافقة لفاتورة (الترحيل الإجمالي لزبائن الجملة والموردين)
      if (r.is_invoice_payment === true) {
        const numSuffix = refNum ? ` رقم ${refNum}` : '';
        const invT = String(r.invoice_type || '');
        const isFullCash = r.is_fully_cash_invoice === true;
        const isFreight = r.payment_is_freight === true || /أجور\s*(?:نقل|شحن)/.test(raw);
        if (isFreight) {
          return `أجور نقل / شحن — فاتورة مشتريات${numSuffix}`;
        }
        if (invT === 'sale_return' || /رد نقدي/.test(raw)) {
          return `${isFullCash ? 'رد نقدي فوري' : 'رد نقدي جزئي'} — مرتجع مبيعات${numSuffix}`;
        }
        if (invT === 'purchase_return' || /استرداد نقدي/.test(raw)) {
          return `${isFullCash ? 'استرداد نقدي فوري' : 'استرداد نقدي جزئي'} — مرتجع مشتريات${numSuffix}`;
        }
        if (isSupp || invT === 'purchase') {
          return `${isFullCash ? 'سداد نقدي فوري' : 'دفعة نقدية'} — فاتورة مشتريات${numSuffix}`;
        }
        return `${isFullCash ? 'سداد نقدي فوري' : 'دفعة نقدية'} — فاتورة مبيعات${numSuffix}`;
      }
      // 5B) الفواتير (بيع / شراء / مرتجعات) — بيان صافٍ بدون مبالغ أو تفاصيل مشوّشة
      if (st === 'invoice' || (code && ['SL', 'SR', 'PU', 'PUR', 'PR', 'PRR', 'PRT', 'PT', 'RP'].includes(code.prefix))) {
        const numSuffix = refNum ? ` رقم ${refNum}` : '';
        const invT = String(r.invoice_type || '');
        if (invT === 'sale_return' || code?.prefix === 'SR' || /مرتجع\s*(?:بيع|مبيعات)/.test(raw)) return `مرتجع مبيعات${numSuffix}`;
        if (invT === 'purchase_return' || isPurchaseReturnHint(r.doc_no, raw, psHint)) return `مرتجع مشتريات${numSuffix}`;
        if (isSupp || invT === 'purchase' || (code && ['PU', 'PUR', 'PR'].includes(code.prefix)) || /شراء|مشتريات/.test(raw)) {
          return `فاتورة مشتريات${numSuffix}`;
        }
        return `فاتورة مبيعات${numSuffix}`;
      }
      // 6) السندات النقدية (قبض / دفع) — بيان صافٍ بدون تكرار المبلغ والعملة
      if (st === 'voucher' || (code && ['VCH', 'RC', 'PC', 'PY'].includes(code.prefix)) || /سند\s*(?:قبض|دفع|صرف)/.test(raw)) {
        const numSuffix = refNum ? ` رقم ${refNum}` : '';
        if (isSupp) {
          return (Number(r.credit_native || 0) > 0 && Number(r.debit_native || 0) === 0)
            ? `سند قبض من المورد${numSuffix}`
            : `سند دفع للمورد${numSuffix}`;
        }
        return (code?.prefix === 'PC' || (Number(r.debit_native || 0) > 0 && Number(r.credit_native || 0) === 0))
          ? `سند دفع عن زبون${numSuffix}`
          : `دفعة نقدية من الزبون${numSuffix}`;
      }

      // 7) fallback: إزالة أي مبالغ أو عملات مكررة
      const cleaned = formatFriendlyMemo(raw, st, r.doc_no, 'cash', psHint)
        .replace(/\s*[—\-]\s*صافي الفاتورة:.*$/i, '')
        .replace(/\s*\(مدفوع نقداً:.*?\)/gi, '')
        .replace(/\s*[—\-]\s*[\d,]+(?:\.\d+)?\s*(?:ل\.س|دولار|SYP|USD|\$)\s*/gi, '')
        .trim();
      return cleaned || 'حركة مالية';
    }


    // v108/v114: Strip exchange-rate fragments and auto-amount notes; remove "مرجع:" prefix
    function stripExchangeRateNoteSuffix(txt) {
      return String(txt || '')
        .replace(/\s*\(\s*بسعر\s+[^)]*\)/g, '')
        .replace(/\s*[—\-|•]\s*بسعر\s+[0-9,٠-٩.]+(?:\s*ل\.س)?/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }

    function isAutoAmountOnlyNote(txt) {
      const s = stripExchangeRateNoteSuffix(txt);
      if (!s) return true;
      const amtTok = '(?:\\$[0-9,]+(?:\\.[0-9]+)?|[0-9,]+(?:\\.[0-9]+)?\\s*(?:ل\\.س|دولار|SYP|USD))';
      return new RegExp('^' + amtTok + '(?:\\s*\\+\\s*' + amtTok + ')*$', 'i').test(s);
    }

    function resolvePartyStmtRowPresentation(r, isSupp, psHint = {}) {
      const baseDesc = formatCleanPartyStmtDesc(r, isSupp, psHint);
      const rawDesc = String(r.description || '');
      const st = String(r.source_type || '').toLowerCase();
      const isDiscRow = /حسم\s+(?:مسموح|مكتسب)\s+.*عند السداد/.test(rawDesc);
      const isBdRow = st === 'bad_debt' || /إعدام دين معدوم/.test(rawDesc);
      const isRevRow = st === 'reversal' || /^عكس\b|^إلغاء\b/.test(rawDesc);
      const strippedNote = stripExchangeRateNoteSuffix(r.note);
      const cleanNote = isAutoAmountOnlyNote(strippedNote) ? '' : strippedNote;

      // للسندات النقدية (قبض/دفع): إذا كانت الملاحظة مكررة مع العنوان (مثل "دفعة نقدية") يُعرض العنوان الصافي وحده
      if (st === 'voucher' && !isDiscRow && !isBdRow && !isRevRow && cleanNote) {
        if (baseDesc.includes(cleanNote)) {
          return {
            primaryText: baseDesc,
            subText: '',
            isNotePrimary: false,
            baseDesc,
            cleanNote
          };
        }
        return {
          primaryText: cleanNote,
          subText: baseDesc,
          isNotePrimary: true,
          baseDesc,
          cleanNote
        };
      }

      // لباقي الحركات (الفواتير / سطور الحسم / الإلغاء): العنوان القياسي أولاً والملاحظة تحته إن وُجدت
      const showSub = Boolean(cleanNote && !baseDesc.includes(cleanNote));
      return {
        primaryText: baseDesc,
        subText: showSub ? cleanNote : '',
        isNotePrimary: false,
        baseDesc,
        cleanNote
      };
    }

    async function loadPartyStatementInvoiceDetails(partyId, rows) {
      if (!partyId || !rows?.length) return;
      const docNos = [...new Set(
        rows
          .filter(r => r.source_type === 'invoice' && r.is_invoice_payment !== true && r.is_customer_freight !== true)
          .map(r => getPartyStmtInvoiceKey(r))
          .filter(Boolean)
      )];
      if (!docNos.length) return;
      const missing = docNos.filter(dn => !cachedPartyStmtInvMap[dn]);
      if (!missing.length && cachedPartyStmtInvPartyId === partyId) return;

      try {
        const { data: invs, error: invErr } = await sb
          .from('invoices')
          .select('id, doc_no, currency, subtotal, discount_amount, net_total, invoice_type')
          .eq('party_id', partyId)
          .in('doc_no', missing);
        if (invErr || !invs?.length) return;

        const invIds = invs.map(x => x.id);
        const { data: items, error: itErr } = await sb
          .from('invoice_items')
          .select('invoice_id, item_id, qty, unit_price, line_total, sale_unit, sale_qty, sale_unit_price')
          .in('invoice_id', invIds)
          .order('id');
        if (itErr) return;

        const byInvId = {};
        (items || []).forEach(li => {
          if (!byInvId[li.invoice_id]) byInvId[li.invoice_id] = [];
          const itObj = (state.items || []).find(x => Number(x.id) === Number(li.item_id));
          const isPiece = li.sale_unit === 'piece' && Number(li.sale_qty || 0) > 0;
          byInvId[li.invoice_id].push({
            name: getItemName(li.item_id),
            unit: isPiece ? 'قطعة' : (itObj ? getUnitName(itObj.unit_id) : ''),
            qty: isPiece ? Number(li.sale_qty || 0) : Number(li.qty || 0),
            unit_price: isPiece ? Number(li.sale_unit_price || 0) : Number(li.unit_price || 0),
            line_total: Number(li.line_total || 0)
          });
        });
        invs.forEach(inv => {
          const key = String(inv.doc_no || '').toUpperCase();
          if (key) {
            cachedPartyStmtInvMap[key] = {
              id: inv.id,
              doc_no: inv.doc_no,
              currency: inv.currency,
              discount_amount: Number(inv.discount_amount || 0),
              net_total: Number(inv.net_total || 0),
              lines: byInvId[inv.id] || []
            };
          }
        });
        cachedPartyStmtInvPartyId = partyId;
      } catch (e) {
        console.warn('loadPartyStatementInvoiceDetails:', e);
      }
    }

    async function setPartyStatementViewMode(mode) {
      const norm = mode === 'detailed' ? 'detailed' : 'summary';
      const inp = document.getElementById('rep-ps-view-mode');
      if (inp) inp.value = norm;
      const btnSum = document.getElementById('btn-ps-mode-summary');
      const btnDet = document.getElementById('btn-ps-mode-detailed');
      if (btnSum) btnSum.classList.toggle('is-active', norm === 'summary');
      if (btnDet) btnDet.classList.toggle('is-active', norm === 'detailed');

      if (cachedPartyStmt) {
        if (norm === 'detailed') {
          const partyId = Number(document.getElementById('rep-party-select')?.value || 0);
          await loadPartyStatementInvoiceDetails(partyId, cachedPartyStmt.rows || []);
        }
        renderPartyStatementTable();
      }
    }

    function getFilteredPartyStmtRows(data) {
      const allRows = data?.rows || [];
      const scope = document.getElementById('rep-ps-scope-mode')?.value || 'all';
      if (scope === 'credit_only') {
        return allRows.filter(r => r.is_fully_cash_invoice !== true);
      }
      return allRows;
    }

    function syncPartyStatementScopeButton() {
      const scope = document.getElementById('rep-ps-scope-mode')?.value || 'all';
      const btn = document.getElementById('btn-ps-scope-toggle');
      if (!btn) return;
      const isCred = scope === 'credit_only';
      btn.classList.toggle('is-active-warn', isCred);
      btn.textContent = isCred ? '📌 الآجل والدفعات فقط' : '📋 الكل (نقدي + آجل)';
    }

    function togglePartyStatementScopeMode() {
      const inp = document.getElementById('rep-ps-scope-mode');
      if (!inp) return;
      inp.value = inp.value === 'credit_only' ? 'all' : 'credit_only';
      syncPartyStatementScopeButton();
      if (cachedPartyStmt) renderPartyStatementTable();
    }

    function updatePartyStatementSummaryBoxes(data, filteredRows) {
      if (!data) return;
      const friendly = isNonAdminFriendlyUI();
      const dec = data.currency === 'SYP' ? 0 : 3;
      const isSupp = data.party_type === 'supplier';
      const drShort = !isSupp ? 'عليه' : (!friendly ? 'مدين (عليه)' : 'دفعنا له');
      const crShort = !isSupp ? 'له' : (!friendly ? 'دائن (له)' : 'له علينا');
      const scope = document.getElementById('rep-ps-scope-mode')?.value || 'all';
      const pdDr = scope === 'credit_only'
        ? filteredRows.reduce((s, r) => s + Number(r.debit_native || 0), 0)
        : Number(data.period_debit_native || 0);
      const pdCr = scope === 'credit_only'
        ? filteredRows.reduce((s, r) => s + Number(r.credit_native || 0), 0)
        : Number(data.period_credit_native || 0);
      const drLblEl = document.getElementById('rep-ps-dr-sum-lbl');
      const crLblEl = document.getElementById('rep-ps-cr-sum-lbl');
      const drValEl = document.getElementById('rep-ps-dr-sum');
      const crValEl = document.getElementById('rep-ps-cr-sum');
      if (drLblEl) drLblEl.textContent = drShort;
      if (crLblEl) crLblEl.textContent = crShort;
      if (drValEl) drValEl.textContent = fmt(pdDr, dec);
      if (crValEl) crValEl.textContent = fmt(pdCr, dec);
    }

    function renderPartyStatementTable() {
      const data = cachedPartyStmt;
      const tbody = document.getElementById('rep-party-body');
      const feedEl = document.getElementById('rep-party-mobile-feed');
      if (!data || (!tbody && !feedEl)) return;
      const friendly = isNonAdminFriendlyUI();
      const dec = data.currency === 'SYP' ? 0 : 3;
      const priceDec = data.currency === 'SYP' ? 0 : 4;
      const currUnit = data.currency === 'SYP' ? 'ل.س' : '$';
      const isSupp = data.party_type === 'supplier';
      const isDetailed = (document.getElementById('rep-ps-view-mode')?.value || 'summary') === 'detailed';
      const fmtDir = (v) => formatPartyDirLabel(v, data.party_type, data.currency);
      const filteredRows = getFilteredPartyStmtRows(data);

      updatePartyStatementSummaryBoxes(data, filteredRows);
      syncPartyStatementScopeButton();

      const distinctBrs = [...new Set(filteredRows.map(r => (r.branch_name || '').trim()).filter(Boolean))];
      const showBranchCol = userProfile.role !== 'branch' && distinctBrs.length > 1;
      const desktopCols = showBranchCol ? 7 : 6;
      document.getElementById('rep-ps-th-br')?.classList.toggle('hidden', !showBranchCol);

      const drShortLbl = !isSupp ? 'عليه' : (!friendly ? 'مدين' : 'دفعنا له');
      const crShortLbl = !isSupp ? 'له' : (!friendly ? 'دائن' : 'له علينا');

      const buildRowCtx = (r) => {
        const isInvPay = r.is_invoice_payment === true;
        const isCustFreight = r.is_customer_freight === true;
        const isPRet = r.invoice_type
          ? (r.invoice_type === 'purchase_return')
          : (isSupp && r.source_type === 'invoice' && !isInvPay && !isCustFreight && Number(r.debit_native || 0) > 0 && Number(r.credit_native || 0) === 0);
        const psHint = (isSupp && r.source_type === 'invoice') ? { isPurchaseReturn: isPRet } : {};
        const docDisp = formatFriendlyDocNo(r.doc_no, r.source_type || '', r.description, psHint);
        const pres = resolvePartyStmtRowPresentation(r, isSupp, psHint);
        const descDisp = pres.primaryText;
        const descSub = pres.subText;
        const rawDesc = String(r.description || '');
        const isDiscRow = /حسم\s+(?:مسموح|مكتسب)\s+.*عند السداد/.test(rawDesc);
        const isBdRow = r.source_type === 'bad_debt' || /إعدام دين معدوم/.test(rawDesc);
        const tagHtml = isBdRow
          ? '<span class="badge badge-danger">دين معدوم</span>'
          : (isCustFreight
            ? '<span class="badge badge-warning">🚚 أجور شحن</span>'
            : (isDiscRow
              ? '<span class="badge badge-warning">حسم سداد</span>'
              : (isInvPay
                ? ((r.payment_is_freight === true || /أجور\s*(?:نقل|شحن)/.test(rawDesc))
                    ? '<span class="badge badge-warning">🚚 أجور نقل/شحن</span>'
                    : `<span class="badge ${r.is_fully_cash_invoice ? 'badge-success' : 'badge-info'}">${r.is_fully_cash_invoice ? 'سداد فوري' : 'دفعة فاتورة'}</span>`)
                : (r.is_fully_cash_invoice ? '<span class="badge badge-gray">نقدي</span>' : ''))));
        const invKey = (isDetailed && r.source_type === 'invoice' && !isInvPay && !isCustFreight) ? getPartyStmtInvoiceKey(r) : null;
        const det = invKey ? cachedPartyStmtInvMap[invKey] : null;
        return { isInvPay, isCustFreight, docDisp, descDisp, descSub, isDiscRow, isBdRow, tagHtml, det };
      };

      syncStmtSortButton('party');
      renderCappedTableRows({
        tbodyId: 'rep-party-body',
        mobileFeedId: 'rep-party-mobile-feed',
        rows: getSortedStatementRows(filteredRows, 'party'),
        colspan: 7,
        emptyText: 'لا توجد حركات في هذه الفترة',
        expandKey: 'party_stmt',
        newestFirst: stmtSortOrder.party === 'desc',
        renderRow: r => {
          const { isInvPay, isCustFreight, docDisp, descDisp, descSub, isDiscRow, isBdRow, tagHtml, det } = buildRowCtx(r);
          const rowBg = isBdRow
            ? 'background:#fef2f2;'
            : ((isDiscRow || isCustFreight) ? 'background:#fffbeb;' : (isInvPay ? 'background:#f0fdf4;' : ''));
          const subLineHtml = descSub ? `<div class="ps-ref-sub">${escapeHtmlText(descSub)}</div>` : '';
          let mainRow = `
        <tr class="${showBranchCol && r.branch_name ? 'tr-br-accent ' + getBranchColorClass(null, r.branch_name) : ''}" style="${rowBg}">
          <td class="text-xs num">${formatDocDateTime(r.entry_date, r.created_at)}</td>
          <td class="${friendly ? 'font-bold text-xs' : 'num font-bold'}">${escapeHtmlText(docDisp)}</td>
          <td class="${showBranchCol ? '' : 'hidden'}">${r.branch_name ? renderBranchBadge(null, r.branch_name) : ''}</td>
          <td class="text-xs" style="white-space:normal;">${tagHtml ? tagHtml + ' ' : ''}<span class="font-bold">${escapeHtmlText(descDisp)}</span>${subLineHtml}</td>
          <td class="num font-bold" style="color:#b91c1c;">${r.debit_native > 0 ? fmt(r.debit_native, dec) : '—'}</td>
          <td class="num font-bold" style="color:#15803d;">${r.credit_native > 0 ? fmt(r.credit_native, dec) : '—'}</td>
          <td class="num font-bold">${fmtDir(r.balance_native)}</td>
        </tr>`;
          if (det && det.lines?.length) {
            const subRows = det.lines.map(li => `
              <tr>
                <td class="font-bold" style="text-align:right;">${escapeHtmlText(li.name)}</td>
                <td class="num" style="text-align:center;">${fmt(li.qty, 4)}${li.unit ? ' ' + escapeHtmlText(li.unit) : ''}</td>
                <td class="num" style="text-align:center;">${fmt(li.unit_price, priceDec)} ${currUnit}</td>
                <td class="num font-bold" style="text-align:left;color:var(--primary-dark);">${fmt(li.line_total, dec)} ${currUnit}</td>
              </tr>`).join('');
            const discRow = det.discount_amount > 0
              ? `<tr class="ps-mini-disc"><td colspan="3" style="text-align:right;">حسم على الفاتورة</td><td class="num" style="text-align:left;">-${fmt(det.discount_amount, dec)} ${currUnit}</td></tr>`
              : '';
            mainRow += `
              <tr class="ps-det-subrow">
                <td colspan="${desktopCols}">
                  <table class="ps-desk-mini-tbl">
                    <thead><tr><th style="text-align:right;">المادة</th><th style="text-align:center;">الكمية</th><th style="text-align:center;">السعر</th><th style="text-align:left;">الإجمالي</th></tr></thead>
                    <tbody>${subRows}${discRow}</tbody>
                  </table>
                </td>
              </tr>`;
          }
          return mainRow;
        },
        renderCard: r => {
          const { isInvPay, isCustFreight, docDisp, descDisp, descSub, isDiscRow, isBdRow, tagHtml, det } = buildRowCtx(r);
          const isDr = Number(r.debit_native || 0) > 0;
          const isCr = Number(r.credit_native || 0) > 0;
          const cardCls = isBdRow ? 'tx-bd' : ((isDiscRow || isCustFreight) ? 'tx-warn' : (isInvPay ? 'tx-pay' : (isDr ? 'tx-debit' : (isCr ? 'tx-credit' : ''))));
          const amtText = isDr
            ? `${fmt(r.debit_native, dec)} ${currUnit}`
            : (isCr ? `${fmt(r.credit_native, dec)} ${currUnit}` : '0');
          const amtCls = isDr ? 'is-debit' : (isCr ? 'is-credit' : '');
          const amtLbl = isDr ? drShortLbl : (isCr ? crShortLbl : '');

          let receiptHtml = '';
          if (det && det.lines?.length) {
            const linesHtml = det.lines.map(li => `
              <div class="stmt-rcpt-item">
                <div class="stmt-rcpt-row1">
                  <span class="stmt-rcpt-name">${escapeHtmlText(li.name)}</span>
                  <span class="stmt-rcpt-tot num">${fmt(li.line_total, dec)} ${currUnit}</span>
                </div>
                <div class="stmt-rcpt-calc">
                  <span class="num">${fmt(li.qty, 4)}</span>${li.unit ? `<span>${escapeHtmlText(li.unit)}</span>` : ''}
                  <span>×</span>
                  <span class="num">${fmt(li.unit_price, priceDec)} ${currUnit}</span>
                </div>
              </div>`).join('');
            const discHtml = det.discount_amount > 0
              ? `<div class="stmt-rcpt-disc"><span>🏷️ حسم على الفاتورة</span><span class="num">-${fmt(det.discount_amount, dec)} ${currUnit}</span></div>`
              : '';
            receiptHtml = `
              <div class="stmt-rcpt-box">
                <div class="stmt-rcpt-hdr">
                  <span>📦 تفاصيل المواد (${det.lines.length})</span>
                  <span>الإجمالي</span>
                </div>
                ${linesHtml}
                ${discHtml}
              </div>`;
          }

          return `
            <div class="stmt-tx-card ${cardCls}">
              <div class="stmt-tx-top">
                <div class="stmt-tx-main">
                  <div class="stmt-tx-title">${escapeHtmlText(descDisp)}</div>
                  ${descSub ? `<div class="ps-ref-sub">${escapeHtmlText(descSub)}</div>` : ''}
                  <div class="stmt-tx-tags">
                    <span class="stmt-tx-doc">${escapeHtmlText(docDisp)}</span>
                    ${tagHtml}
                    ${showBranchCol && r.branch_name ? renderBranchBadge(null, r.branch_name) : ''}
                  </div>
                </div>
                <div class="stmt-tx-amt-col">
                  <span class="stmt-tx-amt num ${amtCls}">${amtText}</span>
                  ${amtLbl ? `<span class="stmt-tx-amt-lbl">${amtLbl}</span>` : ''}
                </div>
              </div>
              ${receiptHtml}
              <div class="stmt-tx-foot">
                <span class="text-xs text-muted">${formatDocDateTime(r.entry_date, r.created_at)}</span>
                <span class="stmt-tx-bal">الرصيد: ${escapeHtmlText(fmtDir(r.balance_native))}</span>
              </div>
            </div>`;
        }
      });
    }

    async function fetchPartyStatement() {
      const partyId = Number(document.getElementById('rep-party-select')?.value || 0);
      const tbody = document.getElementById('rep-party-body');
      const feedEl = document.getElementById('rep-party-mobile-feed');
      const sumWrap = document.getElementById('rep-party-summary');
      const friendly = isNonAdminFriendlyUI();
      if (!partyId) {
        sumWrap.classList.add('hidden');
        if (tbody) tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">اختر حساباً لعرض كشفه</td></tr>`;
        if (feedEl) feedEl.innerHTML = `<div class="stmt-feed-empty">اختر حساباً لعرض كشفه</div>`;
        return;
      }

      const dateFrom = document.getElementById('rep-ps-date-from')?.value || null;
      const dateTo = document.getElementById('rep-ps-date-to')?.value || null;
      const psKey = `${partyId}|${dateFrom || ''}|${dateTo || ''}`;
      const psCached = screenCache.partyStmt.get(psKey);
      let data = null;
      if (psCached && ((Date.now() - psCached.ts) < SCREEN_CACHE_TTL_MS)) {
        data = psCached.data;
      } else {
        const loadMsg = friendly ? 'جاري تحميل كشف الحساب...' : 'جاري التحميل من دفتر الأستاذ...';
        if (!psCached) {
          if (tbody) tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">${loadMsg}</td></tr>`;
          if (feedEl) feedEl.innerHTML = `<div class="stmt-feed-empty">${loadMsg}</div>`;
        }
        const res = await sb.rpc('rpc_get_party_statement', {
          p_party_id: partyId, p_date_from: dateFrom, p_date_to: dateTo, p_branch_id: null
        });
        if (res.error) { toast('خطأ: ' + res.error.message, 'error'); return; }
        data = res.data;
        screenCache.partyStmt.set(psKey, { data, ts: Date.now() });
      }
      cachedPartyStmt = data;
      if (cachedPartyStmtInvPartyId !== partyId) {
        cachedPartyStmtInvMap = {};
        cachedPartyStmtInvPartyId = partyId;
      }

      const isSupp = data.party_type === 'supplier';
      const drLbl = !isSupp ? 'عليه' : (!friendly ? 'مدين (عليه)' : 'دفعنا له');
      const crLbl = !isSupp ? 'له' : (!friendly ? 'دائن (له)' : 'له (مشترياتنا)');
      const fmtDir = (v) => formatPartyDirLabel(v, data.party_type, data.currency);

      const thDr = document.getElementById('rep-ps-th-dr');
      const thCr = document.getElementById('rep-ps-th-cr');
      if (thDr) thDr.textContent = drLbl;
      if (thCr) thCr.textContent = crLbl;

      sumWrap.classList.remove('hidden');
      document.getElementById('rep-ps-opening-lbl').textContent = dateFrom ? `قبل ${dateFrom}` : 'رصيد سابق';
      document.getElementById('rep-ps-opening').textContent = fmtDir(data.opening_native);
      document.getElementById('rep-ps-final-lbl').textContent = `صافي الرصيد النهائي (${fmtFriendlyCurr(data.currency)})`;
      document.getElementById('rep-ps-final').textContent = fmtDir(data.ending_native);
      const psFinalSypEl = document.getElementById('rep-ps-final-syp');
      if (psFinalSypEl) {
        psFinalSypEl.textContent = '';
        psFinalSypEl.classList.add('hidden');
      }

      if ((document.getElementById('rep-ps-view-mode')?.value || 'summary') === 'detailed') {
        await loadPartyStatementInvoiceDetails(partyId, data.rows || []);
      }
      renderPartyStatementTable();
    }

    async function exportPartyStatementPdf() {
      if (!cachedPartyStmt || !(cachedPartyStmt.rows || []).length) { toast('لا توجد حركات للتصدير', 'error'); return; }
      const d = cachedPartyStmt;
      const dec = d.currency === 'SYP' ? 0 : 3;
      const priceDec = d.currency === 'SYP' ? 0 : 4;
      const currUnit = d.currency === 'SYP' ? 'ل.س' : 'دولار';
      const isSupp = d.party_type === 'supplier';
      const isDetailed = (document.getElementById('rep-ps-view-mode')?.value || 'summary') === 'detailed';

      if (isDetailed) {
        const partyId = Number(document.getElementById('rep-party-select')?.value || 0);
        await loadPartyStatementInvoiceDetails(partyId, d.rows || []);
      }

      const scope = document.getElementById('rep-ps-scope-mode')?.value || 'all';
      const filteredRows = getFilteredPartyStmtRows(d);
      if (!filteredRows.length) { toast('لا توجد حركات مطابقة للفلتر الحالي للتصدير', 'info'); return; }

      // =========================================================================
      // UNIFIED EXECUTIVE ACCOUNTING STATEMENT (Suppliers & Customers — v114)
      // - Pure 5-column layout: التاريخ | البيان | مدين | دائن | الرصيد (لا عمود مرجع ولا فرع)
      // - Chronological Oldest -> Newest with Brought-Forward Opening Balance first + Totals row
      // - Zero exchange rate anywhere (no meta FX, no SYP equivalent, no "(بسعر ...)" in rows)
      // - Formal "السيد / ..." salutation + reconciliation footer + dual signatures
      // =========================================================================
      const rawPartyName = String(d.party_name || '').trim();
      const formalName = /^(?:السيد|السادة)\b/.test(rawPartyName) ? rawPartyName : `السيد / ${rawPartyName}`;
      const dateFrom = document.getElementById('rep-ps-date-from')?.value || '';
      const dateTo = document.getElementById('rep-ps-date-to')?.value || '';
      const todayIso = getLocalIsoDate(new Date().toISOString());
      const periodLabel = (dateFrom && dateTo)
        ? `من ${dateFrom} إلى ${dateTo}`
        : (dateFrom ? `من ${dateFrom} حتى ${todayIso}` : (dateTo ? `حتى ${dateTo}` : `كامل الفترة حتى ${todayIso}`));

      const balTol = d.currency === 'SYP' ? 0.5 : 0.005;
      const fmtAccBal = (v) => {
        const val = Number(v || 0);
        if (Math.abs(val) < balTol) return `0 ${currUnit}`;
        const dir = isSupp
          ? (val > 0 ? 'لنا' : 'له')
          : (val > 0 ? 'عليه' : 'له');
        return `${fmt(Math.abs(val), dec)} ${currUnit} (${dir})`;
      };

      // دائماً من الأقدم إلى الأحدث (الرصيد السابق أولاً ثم الحركات بالتسلسل الزمني)
      const ascRows = [...filteredRows];
      const pdfPdDr = scope === 'credit_only'
        ? ascRows.reduce((s, r) => s + Number(r.debit_native || 0), 0)
        : Number(d.period_debit_native || 0);
      const pdfPdCr = scope === 'credit_only'
        ? ascRows.reduce((s, r) => s + Number(r.credit_native || 0), 0)
        : Number(d.period_credit_native || 0);

      const openVal = Number(d.opening_native || 0);
      const openDr = openVal > balTol ? openVal : 0;
      const openCr = openVal < -balTol ? Math.abs(openVal) : 0;
      const totalDrWithOpen = Number((pdfPdDr + openDr).toFixed(dec));
      const totalCrWithOpen = Number((pdfPdCr + openCr).toFixed(dec));

      const openingRowHtml = `
        <tr class="row-opening">
          <td class="num">${escapeHtmlText(dateFrom || '—')}</td>
          <td class="bold" style="text-align:right;">رصيد مدوّر (سابق)</td>
          <td class="num bold">${openDr > 0 ? fmt(openDr, dec) : '—'}</td>
          <td class="num bold">${openCr > 0 ? fmt(openCr, dec) : '—'}</td>
          <td class="bold">${escapeHtmlText(fmtAccBal(d.opening_native))}</td>
        </tr>`;

      const txRowsHtml = ascRows.map(r => {
        const isInvPay = r.is_invoice_payment === true;
        const isCustFreight = r.is_customer_freight === true;
        const isFreight = isCustFreight || (isInvPay && (r.payment_is_freight === true || /أجور\s*(?:نقل|شحن)/.test(String(r.description || ''))));
        const isPRet = isSupp && (
          r.invoice_type
            ? (r.invoice_type === 'purchase_return')
            : (r.source_type === 'invoice' && !isInvPay && Number(r.debit_native || 0) > 0 && Number(r.credit_native || 0) === 0)
        );
        const isSRet = !isSupp && (r.invoice_type === 'sale_return');
        const psHint = (isSupp && r.source_type === 'invoice') ? { isPurchaseReturn: isPRet } : {};
        const pres = resolvePartyStmtRowPresentation(r, isSupp, psHint);
        const descDisp = pres.primaryText;
        const noteHtml = pres.subText
          ? `<div class="${pres.isNotePrimary ? 'ps-pdf-ref-sub' : 'ps-pdf-note'}">${escapeHtmlText(pres.subText)}</div>`
          : '';
        const trClass = isFreight
          ? ' class="row-freight"'
          : ((isPRet || isSRet) ? ' class="row-return"' : '');
        const trStyle = (!isFreight && isInvPay) ? ' style="background:#f0fdf4;"' : '';

        let mainTr = `
          <tr${trClass}${trStyle}>
            <td class="num">${escapeHtmlText(r.entry_date || '')}</td>
            <td style="text-align:right;"><div class="bold">${escapeHtmlText(descDisp)}</div>${noteHtml}</td>
            <td class="num bold">${Number(r.debit_native || 0) > 0 ? fmt(r.debit_native, dec) : '—'}</td>
            <td class="num bold">${Number(r.credit_native || 0) > 0 ? fmt(r.credit_native, dec) : '—'}</td>
            <td class="bold">${escapeHtmlText(fmtAccBal(r.balance_native))}</td>
          </tr>`;

        if (isDetailed && r.source_type === 'invoice' && !isInvPay && !isCustFreight) {
          const invKey = getPartyStmtInvoiceKey(r);
          const det = invKey ? cachedPartyStmtInvMap[invKey] : null;
          if (det && det.lines?.length) {
            const subLines = det.lines.map(li => `
              <tr>
                <td style="text-align:right;font-weight:700;">${escapeHtmlText(li.name)}</td>
                <td class="num">${fmt(li.qty, 4)}${li.unit ? ' ' + escapeHtmlText(li.unit) : ''}</td>
                <td class="num">${fmt(li.unit_price, priceDec)} ${currUnit}</td>
                <td class="num bold">${fmt(li.line_total, dec)} ${currUnit}</td>
              </tr>`).join('');
            const discLine = det.discount_amount > 0
              ? `<tr class="ps-pdf-disc-tr"><td colspan="3" style="text-align:right;">حسم على الفاتورة</td><td class="num">-${fmt(det.discount_amount, dec)} ${currUnit}</td></tr>`
              : '';
            mainTr += `<tr class="ps-pdf-detail-row"><td colspan="5"><table class="ps-pdf-mini-tbl"><thead><tr><th style="text-align:right;">المادة</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>${subLines}${discLine}</tbody></table></td></tr>`;
          }
        }
        return mainTr;
      }).join('');

      const totalsRowHtml = `
        <tr class="row-totals">
          <td colspan="2" style="text-align:right;">المجموع وصافي الرصيد النهائي</td>
          <td class="num">${fmt(totalDrWithOpen, dec)}</td>
          <td class="num">${fmt(totalCrWithOpen, dec)}</td>
          <td>${escapeHtmlText(fmtAccBal(d.ending_native))}</td>
        </tr>`;

      const isUsdCustBlank = !isSupp && d.currency === 'USD' && isHideUsdStmtBrandingEnabled();
      const psPartyObj = (state.parties || []).find(p => Number(p.id) === Number(d.party_id || document.getElementById('rep-party-select')?.value || 0));

      openStyledPrintPdf({
        reportTitle: `${isSupp ? 'كشف حساب مورّد' : 'كشف حساب زبون'} — ${isDetailed ? 'تفصيلي' : 'إجمالي'}`,
        branchId: (!isSupp && !isUsdCustBlank && psPartyObj?.branch_id) ? Number(psPartyObj.branch_id) : null,
        hideBranding: isUsdCustBlank,
        showSignatures: !isUsdCustBlank,
        signatureLabels: ['المحاسبة / الإدارة المالية', `مصادقة ${formalName}`],
        metaItems: [
          { label: 'حساب', value: formalName },
          { label: 'الفترة', value: periodLabel },
          { label: 'العملة', value: fmtFriendlyCurr(d.currency) },
          { label: 'نوع الكشف', value: isDetailed ? 'تفصيلي (بالمواد)' : 'إجمالي' }
        ],
        summaryBoxes: [
          { label: 'الرصيد المدوّر', value: fmtAccBal(d.opening_native) },
          { label: isSupp ? 'مدين الفترة' : 'إجمالي عليه', value: `${fmt(pdfPdDr, dec)} ${currUnit}` },
          { label: isSupp ? 'دائن الفترة' : 'إجمالي له', value: `${fmt(pdfPdCr, dec)} ${currUnit}` },
          { label: 'صافي الرصيد النهائي', value: fmtAccBal(d.ending_native), accent: true }
        ],
        headers: isSupp ? ['التاريخ', 'البيان', 'مدين', 'دائن', 'الرصيد'] : ['التاريخ', 'البيان', 'عليه', 'له', 'الرصيد'],
        rowsHtml: openingRowHtml + txRowsHtml + totalsRowHtml,
        footerNote: isUsdCustBlank ? '' : 'يرجى مراجعة هذا الكشف ومطابقته مع سجلاتكم، وإشعارنا بأي ملاحظة.',
        preferFooterNote: true
      });
    }

    // Settings
    async function updateRate() {
      const r = Number(document.getElementById('set-rate').value); if (!r || r <= 0) return;
      const oldRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      if (Math.abs(r - oldRate) > 0.01) {
        try { await ensurePriceListBaselinesBeforeEdit([]); } catch {}
      }
      const { data, error } = await sb.rpc('rpc_update_exchange_rate', { p_new_rate: r });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      const rv = data?.revaluation;
      if (rv?.posted) {
        const diff = Number(rv.net_diff_usd || 0);
        toast(`تم اعتماد الصرف ${fmt(r, 0)} وإعادة تقييم الليرة تلقائياً (${rv.doc_no} — صافي الفرق: ${diff >= 0 ? '+' : '-'}$${fmt(Math.abs(diff), 3)})`, 'success');
      } else {
        toast(`تم اعتماد سعر الصرف الجديد (${fmt(r, 0)} ل.س)`, 'success');
      }
      await refreshAllData();
      if (Math.abs(r - oldRate) > 0.01 && (userProfile?.role === 'admin' || userProfile?.role === 'purchasing')) {
        await checkPostRatePricingImpact(r);
      }
    }

    async function checkPostRatePricingImpact(newRate) {
      try {
        await fetchLastPurchaseCosts(false);
        const all = getSellableItemsForPricing();
        let dangerCnt = 0, warnCnt = 0, highCnt = 0;
        all.forEach(it => {
          const cur = getItemCurrentSypPair(it);
          const m = evaluatePricingMarginStatus(it, cur.retSyp, cur.whSyp, newRate);
          if (m.level === 'danger') dangerCnt++;
          else if (m.level === 'warn') warnCnt++;
          else if (m.level === 'high') highCnt++;
        });
        if (dangerCnt === 0 && warnCnt === 0 && highCnt === 0) return;
        const parts = [];
        if (dangerCnt > 0) parts.push(`🔴 خطر: ${dangerCnt} مادة`);
        if (warnCnt > 0) parts.push(`🟠 متوسط: ${warnCnt} مادة`);
        if (highCnt > 0) parts.push(`🔵 فوق الحد: ${highCnt} مادة`);
        const defaultTier = dangerCnt > 0 ? 'danger' : (warnCnt > 0 ? 'warn' : 'high');
        const go = await uiConfirm(
          `تأثير سعر الصرف الجديد (${fmt(newRate, 0)} ل.س) على طبقات التسعير:
${parts.join(' • ')}

هل تريد فتح شاشة «التسعير الذكي» مباشرةً على الطبقة الأكثر أولوية لمراجعة الأسعار أو تعديلها؟`,
          'تحليل تأثير سعر الصرف على الأسعار',
          '🏷️ فتح شاشة التسعير'
        );
        if (go) {
          openPricingQuickPanel(false, false);
          setPricingTierFilter(defaultTier);
        }
      } catch {}
    }
    function updateCompanyLogoPreview() {
      const img = document.getElementById('set-company-logo-preview');
      const remBtn = document.getElementById('btn-remove-company-logo');
      if (pendingCompanyLogo) { img.src = pendingCompanyLogo; img.classList.remove('hidden'); remBtn.classList.remove('hidden'); }
      else { img.src = ''; img.classList.add('hidden'); remBtn.classList.add('hidden'); }
    }
    function onCompanyLogoFileChange(event) {
      const file = event?.target?.files?.[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 220; let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) { const r = Math.min(maxDim / w, maxDim / h); w = Math.round(w * r); h = Math.round(h * r); }
          const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
          pendingCompanyLogo = c.toDataURL('image/png', 0.85); updateCompanyLogoPreview();
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
    function removeCompanyLogo() { pendingCompanyLogo = ''; document.getElementById('set-company-logo-file').value = ''; updateCompanyLogoPreview(); }
    async function saveCompanyProfile() {
      const payload = {
        company_name: document.getElementById('set-company-name').value.trim() || DEFAULT_COMPANY_NAME,
        company_address: document.getElementById('set-company-address').value.trim(),
        company_phone: document.getElementById('set-company-phone').value.trim(),
        company_cr_no: document.getElementById('set-company-cr').value.trim(),
        company_tax_no: document.getElementById('set-company-tax').value.trim(),
        company_footer: document.getElementById('set-company-footer').value.trim(),
        company_logo: pendingCompanyLogo || ''
      };
      localStorage.setItem('pos_smart_company_profile', JSON.stringify(payload));
      const { error } = await sb.from('settings').update(payload).eq('id', 1);
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast('تم حفظ بطاقة الشركة بنجاح', 'success'); await refreshAllData();
    }
    function toggleAdminPassVisibility() {
      const show = document.getElementById('admin-show-pass')?.checked;
      const t = show ? 'text' : 'password';
      ['admin-cur-pass', 'admin-new-pass', 'admin-new-pass-confirm'].forEach(id => {
        const el = document.getElementById(id); if (el) el.type = t;
      });
    }

    async function submitAdminChangePassword() {
      if (userProfile?.role !== 'admin') { toast('هذه الميزة مخصصة للمحاسب الرئيسي فقط', 'error'); return; }
      const curPass = document.getElementById('admin-cur-pass').value;
      const newPass = document.getElementById('admin-new-pass').value;
      const confirmPass = document.getElementById('admin-new-pass-confirm').value;

      if (!curPass) { toast('يرجى إدخال كلمة المرور الحالية', 'error'); return; }
      if (!newPass || newPass.length < 6) { toast('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل', 'error'); return; }
      if (newPass !== confirmPass) { toast('تأكيد كلمة المرور الجديدة غير متطابق', 'error'); return; }
      if (newPass === curPass) { toast('كلمة المرور الجديدة يجب أن تختلف عن الحالية', 'error'); return; }

      const btn = document.getElementById('btn-change-admin-pass');
      btn.disabled = true; btn.textContent = 'جاري التحقق وتحديث كلمة المرور...';
      try {
        // 1) التحقق من كلمة المرور الحالية أولاً
        const { error: authErr } = await sb.auth.signInWithPassword({ email: currentUser.email, password: curPass });
        if (authErr) {
          toast('كلمة المرور الحالية غير صحيحة', 'error');
          return;
        }
        // 2) تحديث كلمة المرور عبر Supabase Auth
        const { error: updErr } = await sb.auth.updateUser({ password: newPass });
        if (updErr) {
          toast('تعذر تغيير كلمة المرور: ' + updErr.message, 'error');
          return;
        }
        // 3) تنظيف أي كلمة مرور نصية قديمة من التخزين المحلي
        try { localStorage.removeItem('pos_smart_login_pass'); } catch {}
        ['admin-cur-pass', 'admin-new-pass', 'admin-new-pass-confirm'].forEach(id => {
          const el = document.getElementById(id); if (el) el.value = '';
        });
        toast('تم تغيير كلمة مرور الأدمن بنجاح وتحديثها على هذا الجهاز!', 'success');
      } catch (err) {
        toast('حدث خطأ أثناء تغيير كلمة المرور: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false; btn.innerHTML = `${uiIcon('key')} حفظ كلمة المرور الجديدة`;
      }
    }

    // =========================================================================
    // v56: USER SELF-SERVICE PASSWORD CHANGE & ADMIN TEMP-CODE RESET (ALL ROLES)
    // =========================================================================
    let lastLoginPasswordMem = '';
    let userPasswordModalMandatory = false;
    let activeAdminTempPassInfo = null;

    function togglePassFieldVis(inputId) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      inp.type = inp.type === 'password' ? 'text' : 'password';
    }

    function enforceMandatoryPasswordChange() {
      if (!userProfile || userProfile.role === 'admin' || sessionExpiredLocked) return;
      const sysOverlayVisible = !document.getElementById('system-lock-overlay')?.classList.contains('hidden');
      if (sysOverlayVisible) return;
      if (userProfile.must_change_password === true) {
        openUserChangePasswordModal(true);
      }
    }

    function openUserChangePasswordModal(mandatory = false) {
      if (!userProfile) return;
      userPasswordModalMandatory = mandatory === true;
      const modal = document.getElementById('user-password-modal');
      if (!modal) return;

      document.getElementById('upm-title').textContent = userPasswordModalMandatory
        ? '🔐 مطلوب تعيين كلمة مرور جديدة خاصة بك'
        : '🔑 تغيير كلمة المرور الخاصة بحسابك';
      document.getElementById('upm-mandatory-banner')?.classList.toggle('hidden', !userPasswordModalMandatory);
      document.getElementById('upm-voluntary-sub')?.classList.toggle('hidden', userPasswordModalMandatory);
      document.getElementById('usr-cur-pass-wrap')?.classList.toggle('hidden', userPasswordModalMandatory);
      document.getElementById('upm-cancel-btn')?.classList.toggle('hidden', userPasswordModalMandatory);
      document.getElementById('upm-logout-btn')?.classList.toggle('hidden', !userPasswordModalMandatory);

      const submitBtn = document.getElementById('btn-submit-user-pass');
      if (submitBtn) {
        submitBtn.innerHTML = userPasswordModalMandatory
          ? `${uiIcon('key')} اعتماد كلمة المرور ومتابعة العمل`
          : `${uiIcon('key')} حفظ كلمة المرور الجديدة`;
      }

      ['usr-cur-pass', 'usr-new-pass', 'usr-new-pass-confirm'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = ''; el.type = 'password'; }
      });

      modal.classList.remove('hidden');
      setTimeout(() => {
        const focusId = userPasswordModalMandatory ? 'usr-new-pass' : 'usr-cur-pass';
        document.getElementById(focusId)?.focus();
      }, 60);
    }

    function closeUserChangePasswordModal(force = false) {
      if (userPasswordModalMandatory && !force) return;
      userPasswordModalMandatory = false;
      document.getElementById('user-password-modal')?.classList.add('hidden');
    }

    async function submitUserChangePassword() {
      if (!currentUser || !userProfile) return;
      const isMand = userPasswordModalMandatory === true;
      const curPass = document.getElementById('usr-cur-pass')?.value || '';
      const newPass = document.getElementById('usr-new-pass')?.value || '';
      const confirmPass = document.getElementById('usr-new-pass-confirm')?.value || '';

      if (!isMand && !curPass) { toast('يرجى إدخال كلمة المرور الحالية', 'error'); return; }
      if (!newPass || newPass.length < 6) { toast('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل', 'error'); return; }
      if (newPass !== confirmPass) { toast('تأكيد كلمة المرور الجديدة غير متطابق', 'error'); return; }
      if (!isMand && newPass === curPass) { toast('كلمة المرور الجديدة يجب أن تختلف عن الحالية', 'error'); return; }
      if (isMand && lastLoginPasswordMem && newPass === lastLoginPasswordMem) {
        toast('يرجى اختيار كلمة مرور جديدة تختلف عن الرمز المؤقت', 'error');
        return;
      }

      const btn = document.getElementById('btn-submit-user-pass');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري حفظ كلمة المرور...'; }
      try {
        if (!isMand) {
          const { error: authErr } = await sb.auth.signInWithPassword({ email: currentUser.email, password: curPass });
          if (authErr) {
            toast('كلمة المرور الحالية غير صحيحة', 'error');
            return;
          }
        }
        const { error: updErr } = await sb.auth.updateUser({ password: newPass });
        if (updErr) {
          toast('تعذر تحديث كلمة المرور: ' + updErr.message, 'error');
          return;
        }
        const { error: flagErr } = await sb.rpc('rpc_complete_password_change');
        if (flagErr && isMand) {
          toast('تم تغيير كلمة المرور لكن تعذر إنهاء القفل: ' + flagErr.message, 'error');
          return;
        }
        userProfile.must_change_password = false;
        lastLoginPasswordMem = '';
        try { localStorage.removeItem('pos_smart_login_pass'); } catch {}
        closeUserChangePasswordModal(true);
        toast(isMand ? 'تم اعتماد كلمة مرورك الجديدة بنجاح — مرحباً بك!' : 'تم تغيير كلمة المرور الخاصة بك بنجاح ✓', 'success');
      } catch (err) {
        toast('حدث خطأ أثناء تغيير كلمة المرور: ' + (err?.message || err), 'error');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = userPasswordModalMandatory
            ? `${uiIcon('key')} اعتماد كلمة المرور ومتابعة العمل`
            : `${uiIcon('key')} حفظ كلمة المرور الجديدة`;
        }
      }
    }

    function triggerAdminResetFromEditBranch() {
      const uid = document.getElementById('edit-branch-user-id')?.value || '';
      const name = document.getElementById('edit-branch-name')?.value?.trim() || 'الفرع';
      const uname = document.getElementById('edit-branch-username')?.value?.trim() || '';
      if (!uid) { toast('لا يوجد حساب دخول مرتبط بهذا الفرع', 'error'); return; }
      adminResetUserPassword(uid, name, uname);
    }

    function triggerAdminResetFromEditOwner() {
      const uid = document.getElementById('edit-owner-id')?.value || '';
      const name = document.getElementById('edit-owner-fullname')?.value?.trim() || 'المالك';
      const uname = document.getElementById('edit-owner-username')?.value?.trim() || '';
      if (!uid) { toast('لا يوجد حساب محدد', 'error'); return; }
      adminResetUserPassword(uid, name, uname);
    }

    async function adminResetUserPassword(userId, displayName, username) {
      if (userProfile?.role !== 'admin') return;
      const ok = await uiConfirm(
        `سيتم إلغاء كلمة المرور الحالية لحساب «${displayName}» (${username || '—'})، وإنهاء جميع جلساته المفتوحة فوراً، وتوليد رمز مؤقت لمرة واحدة يُجبر المستخدم على تعيين كلمة سر جديدة خاصة به فور الدخول. هل تريد المتابعة؟`,
        '🔑 إعادة تعيين كلمة المرور',
        'توليد رمز مؤقت الآن'
      );
      if (!ok) return;
      try {
        const { data, error } = await sb.rpc('rpc_admin_reset_user_password', { p_user_id: userId });
        if (error) {
          toast('تعذر إعادة التعيين: ' + error.message, 'error');
          return;
        }
        activeAdminTempPassInfo = {
          displayName: displayName || data?.full_name || data?.username || 'المستخدم',
          username: data?.username || username || '',
          tempPassword: data?.temp_password || ''
        };
        document.getElementById('atp-target-info').innerHTML = `الحساب: <strong>${escapeHtmlText(activeAdminTempPassInfo.displayName)}</strong> &nbsp;•&nbsp; اسم المستخدم: <strong class="num">${escapeHtmlText(activeAdminTempPassInfo.username)}</strong>`;
        document.getElementById('atp-code').textContent = activeAdminTempPassInfo.tempPassword;
        document.getElementById('admin-temp-pass-modal')?.classList.remove('hidden');
        await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      }
    }

    function closeAdminTempPassModal() {
      document.getElementById('admin-temp-pass-modal')?.classList.add('hidden');
      activeAdminTempPassInfo = null;
    }

    async function copyAdminTempPassword(asMessage = false) {
      if (!activeAdminTempPassInfo?.tempPassword) return;
      const text = asMessage
        ? `تم إعادة تعيين كلمة مرور حساب (${activeAdminTempPassInfo.displayName})
اسم المستخدم: ${activeAdminTempPassInfo.username}
الرمز المؤقت: ${activeAdminTempPassInfo.tempPassword}
ملاحظة: فور تسجيل الدخول بهذا الرمز سيطلب منك التطبيق تعيين كلمة مرور جديدة خاصة بك.`
        : activeAdminTempPassInfo.tempPassword;
      try {
        await navigator.clipboard.writeText(text);
        toast(asMessage ? 'تم نسخ الرسالة الجاهزة للإرسال ✓' : 'تم نسخ الرمز المؤقت ✓', 'success');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        toast(asMessage ? 'تم نسخ الرسالة الجاهزة للإرسال ✓' : 'تم نسخ الرمز المؤقت ✓', 'success');
      }
    }

    async function saveGeneralSettings() {
      const rawMaxDisc = Number(document.getElementById('set-br-max-disc-pct')?.value || 0);
      if (!Number.isFinite(rawMaxDisc) || rawMaxDisc < 0 || rawMaxDisc >= 100) {
        toast('أقصى نسبة حسم للفروع يجب أن تكون بين 0 (مفتوح) و 99.99%', 'error');
        return;
      }
      const retStep = Math.max(1, Math.round(Number(document.getElementById('set-rounding')?.value || 100)));
      const whStep = Math.max(1, Math.round(Number(document.getElementById('set-wh-rounding')?.value || retStep)));
      const rndModeVal = document.getElementById('set-rounding-mode')?.value || 'nearest';
      const curOp = (state.settings?.owner_permissions && typeof state.settings.owner_permissions === 'object')
        ? { ...state.settings.owner_permissions }
        : { ...DEFAULT_OWNER_PERMS };
      curOp.hide_usd_stmt_branding = document.getElementById('set-hide-usd-stmt-branding')?.checked !== false;
      const updPayload = {
        rounding_step: retStep,
        wholesale_rounding_step: whStep,
        rounding_mode: ['nearest', 'up', 'down'].includes(rndModeVal) ? rndModeVal : 'nearest',
        lock_date: document.getElementById('set-lock-date').value || null,
        auto_revalue_fx: document.getElementById('set-auto-revalue-fx')?.checked !== false,
        allow_negative_cash: document.getElementById('set-allow-neg-cash')?.checked === true,
        allow_branch_price_edit: document.getElementById('set-allow-br-price-edit')?.checked === true,
        branch_max_discount_pct: Number(rawMaxDisc.toFixed(2)),
        owner_permissions: curOp
      };
      const { data: savedRow, error } = await sb.from('settings')
        .update(updPayload)
        .eq('id', 1)
        .select('rounding_step, wholesale_rounding_step, rounding_mode, lock_date, auto_revalue_fx, allow_negative_cash, allow_branch_price_edit, branch_max_discount_pct, owner_permissions')
        .single();
      if (error) { toast('خطأ في حفظ الإعدادات: ' + error.message, 'error'); return; }
      if (savedRow && state.settings) Object.assign(state.settings, savedRow);
      toast('تم حفظ إعدادات النظام والرقابة بنجاح', 'success');
      await refreshAllData();
    }

    // =========================================================================
    // MAINTENANCE MODE, FORCE VERSION UPDATE & USER LOCK GUARD
    // =========================================================================
    function renderMaintenanceSettingsUI() {
      const isMaint = state.settings?.maintenance_mode === true;
      const msg = state.settings?.maintenance_message || 'النظام قيد التحديث والصيانة حالياً، يرجى الانتظار قليلاً ثم إعادة المحاولة.';
      const minVer = Number(state.settings?.min_app_version || APP_VERSION_NUM);

      const badge = document.getElementById('set-maint-badge');
      const btn = document.getElementById('btn-toggle-maint');
      const msgEl = document.getElementById('set-maint-msg');
      const verEl = document.getElementById('set-min-app-ver');
      const banner = document.getElementById('admin-maint-banner');

      if (badge) {
        badge.className = isMaint ? 'badge badge-danger' : 'badge badge-success';
        badge.textContent = isMaint ? '🔴 وضع الصيانة مفعّل — المستخدمون متوقفون' : '🟢 النظام يعمل بشكل طبيعي';
      }
      if (btn) {
        btn.className = isMaint ? 'btn-success' : 'btn-warning';
        btn.innerHTML = isMaint ? `${uiIcon('check')} إيقاف وضع الصيانة وإعادة تشغيل النظام` : `${uiIcon('lock')} تفعيل وضع الصيانة وإيقاف المستخدمين`;
      }
      const curVerLbl = document.getElementById('set-cur-ver-lbl');
      const curVerBtn = document.getElementById('btn-set-cur-ver');
      if (curVerLbl) curVerLbl.textContent = APP_VERSION_LABEL;
      if (curVerBtn) {
        curVerBtn.innerHTML = `<svg class="act-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="16 12 12 8 8 12"/><line x1="12" y1="16" x2="12" y2="8"/></svg> ضبط على ${APP_VERSION_LABEL}`;
      }
      if (msgEl && document.activeElement !== msgEl) msgEl.value = msg;
      if (verEl && document.activeElement !== verEl) verEl.value = minVer;
      if (banner) banner.classList.toggle('hidden', !(userProfile?.role === 'admin' && isMaint));
    }

    async function toggleMaintenanceMode(forceState = null) {
      if (userProfile?.role !== 'admin') return;
      const curMaint = state.settings?.maintenance_mode === true;
      const nextMaint = forceState !== null ? Boolean(forceState) : !curMaint;
      if (nextMaint) {
        const ok = await uiConfirm(
          'سيتم تفعيل وضع الصيانة وإيقاف كافة الفروع والمشتريات والمالكين عن تنفيذ أي عمليات فوراً، بينما تبقى أنت كمحاسب رئيسي تعمل وتعدّل بحرية تامة. هل تريد المتابعة؟',
          '🛠️ تفعيل وضع الصيانة',
          'تفعيل الصيانة الآن'
        );
        if (!ok) return;
      }
      const msg = (document.getElementById('set-maint-msg')?.value || state.settings?.maintenance_message || '').trim() || null;
      const btn = document.getElementById('btn-toggle-maint');
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_admin_set_maintenance', {
          p_enabled: nextMaint,
          p_message: msg,
          p_min_app_version: null
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        if (data) {
          state.settings.maintenance_mode = data.maintenance_mode;
          state.settings.maintenance_message = data.maintenance_message;
          state.settings.min_app_version = data.min_app_version;
        }
        renderMaintenanceSettingsUI();
        toast(nextMaint ? '🔒 تم تفعيل وضع الصيانة — كافة المستخدمين متوقفون الآن' : '✅ تم إيقاف وضع الصيانة وإعادة فتح النظام للجميع', 'success');
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    async function saveMaintenanceSettings() {
      if (userProfile?.role !== 'admin') return;
      const msg = (document.getElementById('set-maint-msg')?.value || '').trim();
      const minVer = Math.max(1, Math.floor(Number(document.getElementById('set-min-app-ver')?.value || APP_VERSION_NUM)));
      if (minVer > APP_VERSION_NUM) {
        const ok = await uiConfirm(
          `أدنى إصدار أدخلته (v${minVer}) أحدث من الإصدار المفتوح لديك الآن (v${APP_VERSION_NUM}). تأكد من أنك رفعت v${minVer} فعلياً على GitHub قبل الحفظ!`,
          '⚠️ تأكيد رقم الإصدار',
          'حفظ على أي حال'
        );
        if (!ok) return;
      }
      const btn = document.getElementById('btn-save-maint-cfg');
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_admin_set_maintenance', {
          p_enabled: null,
          p_message: msg || null,
          p_min_app_version: minVer
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        if (data) {
          state.settings.maintenance_mode = data.maintenance_mode;
          state.settings.maintenance_message = data.maintenance_message;
          state.settings.min_app_version = data.min_app_version;
        }
        renderMaintenanceSettingsUI();
        toast(`تم حفظ إعدادات الصيانة وأدنى إصدار (v${minVer}) بنجاح ✓`, 'success');
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    async function setMinVersionToCurrent() {
      const verEl = document.getElementById('set-min-app-ver');
      if (verEl) verEl.value = APP_VERSION_NUM;
      await saveMaintenanceSettings();
    }

    function forceReloadNewVersion(targetVer) {
      try {
        const u = new URL(window.location.href);
        u.searchParams.set('v', String(targetVer || APP_VERSION_NUM));
        u.searchParams.set('t', String(Date.now()));
        window.location.replace(u.toString());
      } catch {
        window.location.reload();
      }
    }

    function applySystemLockState(st) {
      if (sessionExpiredLocked) return;
      if (!st || !userProfile) return;
      const isAdmin = userProfile.role === 'admin';
      const banner = document.getElementById('admin-maint-banner');
      const overlay = document.getElementById('system-lock-overlay');
      if (banner) banner.classList.toggle('hidden', !(isAdmin && st.maintenance_mode === true));
      if (!overlay) return;

      // Admin is never locked out by maintenance mode or min_app_version
      if (isAdmin) {
        overlay.classList.add('hidden');
        return;
      }

      const icoEl = document.getElementById('sys-lock-ico');
      const titleEl = document.getElementById('sys-lock-title');
      const msgEl = document.getElementById('sys-lock-msg');
      const noteEl = document.getElementById('sys-lock-note');
      const actEl = document.getElementById('sys-lock-actions');

      if (st.is_active === false) {
        icoEl.textContent = '⛔';
        titleEl.textContent = 'تم إيقاف حسابك مؤقتاً';
        msgEl.textContent = 'تم إيقاف صلاحية الدخول وتنفيذ العمليات لهذا الحساب من قِبل الإدارة. يرجى التواصل مع المحاسب الرئيسي.';
        noteEl.textContent = '💾 مسوداتك غير المرحّلة تبقى محفوظة على جهازك.';
        actEl.innerHTML = `<button type="button" class="btn-danger" style="min-width:170px;" onclick="logoutUser()">تسجيل الخروج</button>`;
        overlay.classList.remove('hidden');
        return;
      }

      if (st.maintenance_mode === true) {
        icoEl.textContent = '🛠️';
        titleEl.textContent = 'النظام قيد التحديث والصيانة';
        msgEl.textContent = st.maintenance_message || 'النظام قيد التحديث والصيانة حالياً، يرجى الانتظار قليلاً ثم إعادة المحاولة.';
        noteEl.textContent = '💾 مسوداتك غير المرحّلة محفوظة بأمان على جهازك — يمكنك إعادة المحاولة فور انتهاء التحديث.';
        actEl.innerHTML = `
          <button type="button" class="btn-primary" style="min-width:155px;" onclick="checkSystemLockStatus(true)">${uiIcon('refresh')} إعادة المحاولة</button>
          <button type="button" class="btn-outline" onclick="logoutUser()">خروج</button>`;
        overlay.classList.remove('hidden');
        return;
      }

      const minVer = Number(st.min_app_version || 1);
      if (minVer > APP_VERSION_NUM) {
        icoEl.textContent = '🚀';
        titleEl.textContent = `يتوفر تحديث جديد إلزامي (v${minVer})`;
        msgEl.textContent = `التطبيق مفتوح لديك على نسخة قديمة (v${APP_VERSION_NUM}). يرجى تحديث الصفحة الآن للانتقال إلى النسخة الجديدة (v${minVer}) قبل تنفيذ أي عمليات.`;
        noteEl.textContent = '💾 مسوداتك محفوظة محلياً ولن تضيع عند التحديث.';
        actEl.innerHTML = `<button type="button" class="btn-primary" style="width:100%;" onclick="forceReloadNewVersion(${minVer})">${uiIcon('refresh')} تحديث التطبيق الآن إلى v${minVer}</button>`;
        overlay.classList.remove('hidden');
        return;
      }

      overlay.classList.add('hidden');
    }

    async function checkSystemLockStatus(showToastIfClear = false) {
      if (!sb || !userProfile) return;
      try {
        const [stRes, pwdRes] = await Promise.all([
          sb.rpc('rpc_get_system_status'),
          userProfile.role !== 'admin' && currentUser?.id
            ? sb.from('user_profiles').select('must_change_password').eq('id', currentUser.id).single()
            : Promise.resolve({ data: null })
        ]);
        const { data, error } = stRes;
        if (error || !data) {
          const em = String(error?.message || '').toLowerCase();
          if (error?.status === 401 || em.includes('jwt') || em.includes('session') || em.includes('unauthorized')) {
            showSessionExpiredOverlay();
            return;
          }
          if (showToastIfClear) toast('تعذر التحقق من حالة النظام حالياً، تأكد من الاتصال بالإنترنت', 'error');
          return;
        }
        userProfile.is_active = data.is_active !== false;
        if (!pwdRes?.error && pwdRes?.data) {
          userProfile.must_change_password = pwdRes.data.must_change_password === true;
        }
        state.settings.maintenance_mode = data.maintenance_mode === true;
        state.settings.maintenance_message = data.maintenance_message || state.settings.maintenance_message;
        state.settings.min_app_version = Number(data.min_app_version || 1);

        const wasLocked = !document.getElementById('system-lock-overlay')?.classList.contains('hidden');
        applySystemLockState(data);
        enforceMandatoryPasswordChange();
        if (userProfile.role === 'admin') renderMaintenanceSettingsUI();

        const isNowLocked = !document.getElementById('system-lock-overlay')?.classList.contains('hidden');
        if (showToastIfClear) {
          if (!isNowLocked) {
            toast('النظام متاح الآن ويعمل بشكل طبيعي ✓', 'success');
            if (wasLocked) await refreshAllData();
          } else {
            toast('لا يزال التقييد مفعّلاً من الإدارة — حاول بعد لحظات', 'info');
          }
        }
      } catch {}
    }

    function startSystemStatusWatcher() {
      if (sysStatusPollTimer) clearInterval(sysStatusPollTimer);
      if (userProfile?.role === 'admin') return;
      sysStatusPollTimer = setInterval(() => {
        if (document.visibilityState === 'visible' && navigator.onLine && (Date.now() - lastDataSyncAt) >= 40000) {
          checkSystemLockStatus(false);
        }
      }, 60000);
      if (!sysStatusWatcherAttached) {
        sysStatusWatcherAttached = true;
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible' && userProfile && userProfile.role !== 'admin' && navigator.onLine) {
            checkSystemLockStatus(false);
          }
        });
      }
    }


    // =========================================================================
    // FULL DATABASE BACKUP & ATOMIC RESTORE (JSON)
    // =========================================================================
    let pendingRestoreBackupObj = null;

    function triggerJsonDownload(obj, filename) {
      const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 300);
    }

    function buildBackupFilename(prefix = 'POS_SMART_Backup') {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
      return `${prefix}_${stamp}.json`;
    }

    async function downloadFullBackupJson(silent = false, prefix = 'POS_SMART_Backup') {
      const btn = document.getElementById('btn-export-backup');
      if (btn && !silent) { btn.disabled = true; btn.textContent = 'جاري تجهيز النسخة الاحتياطية...'; }
      try {
        const { data, error } = await sb.rpc('rpc_export_full_backup');
        if (error) {
          if (!silent) toast('فشل أخذ النسخة الاحتياطية: ' + error.message, 'error');
          return null;
        }
        const fname = buildBackupFilename(prefix);
        triggerJsonDownload(data, fname);
        const c = data.counts || {};
        const statusEl = document.getElementById('backup-last-status');
        if (statusEl && !silent) {
          statusEl.textContent = `✅ تم حفظ النسخة الاحتياطية (${fname}) — القيود: ${fmt(c.journal_entries, 0)} | الفواتير: ${fmt(c.invoices, 0)} | السندات: ${fmt(c.vouchers, 0)} | المواد: ${fmt(c.items, 0)} | الأطراف: ${fmt(c.parties, 0)} | الشركاء: ${fmt(c.partners, 0)}`;
          statusEl.classList.remove('hidden');
        }
        if (!silent) toast('تم تحميل النسخة الاحتياطية الكاملة على جهازك بنجاح!', 'success');
        return data;
      } finally {
        if (btn && !silent) { btn.disabled = false; btn.innerHTML = `${uiIcon('save')} تحميل نسخة احتياطية الآن (JSON)`; }
      }
    }

    function clearBackupRestoreSelection() {
      pendingRestoreBackupObj = null;
      const inp = document.getElementById('backup-restore-file');
      if (inp) inp.value = '';
      document.getElementById('backup-preview-box')?.classList.add('hidden');
    }

    function onBackupFileSelected(e) {
      const file = e.target?.files?.[0];
      if (!file) { clearBackupRestoreSelection(); return; }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          if (!parsed || parsed.app !== 'POS_SMART_ERP' || !parsed.tables || !Array.isArray(parsed.tables.accounts) || !Array.isArray(parsed.tables.branches)) {
            toast('هذا الملف ليس نسخة احتياطية صالحة لنظام POS SMART ERP', 'error');
            clearBackupRestoreSelection();
            return;
          }
          pendingRestoreBackupObj = parsed;
          const t = parsed.tables;
          const expTime = parsed.exported_at ? formatStmtDateTime(parsed.exported_at) : 'غير محدد';
          document.getElementById('backup-preview-meta').innerHTML = `
            <div>• <strong>الشركة:</strong> ${escapeHtmlText(parsed.company_name || '—')} &nbsp;|&nbsp; <strong>تاريخ النسخة:</strong> <span class="num">${escapeHtmlText(expTime)}</span></div>
            <div>• <strong>الفروع:</strong> <span class="num">${fmt((t.branches || []).length, 0)}</span> &nbsp;|&nbsp; <strong>الحسابات:</strong> <span class="num">${fmt((t.accounts || []).length, 0)}</span> &nbsp;|&nbsp; <strong>المواد:</strong> <span class="num">${fmt((t.items || []).length, 0)}</span> &nbsp;|&nbsp; <strong>الزبائن والموردون:</strong> <span class="num">${fmt((t.parties || []).length, 0)}</span> &nbsp;|&nbsp; <strong>الشركاء:</strong> <span class="num">${fmt((t.partners || []).length, 0)}</span></div>
            <div>• <strong>القيود المحاسبية:</strong> <span class="num">${fmt((t.journal_entries || []).length, 0)}</span> &nbsp;|&nbsp; <strong>الفواتير:</strong> <span class="num">${fmt((t.invoices || []).length, 0)}</span> &nbsp;|&nbsp; <strong>السندات:</strong> <span class="num">${fmt((t.vouchers || []).length, 0)}</span></div>
          `;
          document.getElementById('backup-preview-box').classList.remove('hidden');
        } catch (err) {
          toast('تعذر قراءة ملف JSON — تأكد أنه غير تالف', 'error');
          clearBackupRestoreSelection();
        }
      };
      reader.readAsText(file, 'utf-8');
    }

    async function submitRestoreFullBackup() {
      if (!pendingRestoreBackupObj) { toast('اختر ملف نسخة احتياطية أولاً', 'error'); return; }
      const typed = await uiPromptReason(
        'سيتم استبدال كافة بيانات النظام الحالية بمحتوى النسخة المختارة (مع حفظ نسخة أمان تلقائية للوضع الحالي أولاً). للتأكيد اكتب كلمة: استعادة',
        'تأكيد استعادة النسخة الاحتياطية',
        'اكتب كلمة: استعادة',
        'تأكيد الاستعادة'
      );
      if (!typed) return;
      if (typed.trim() !== 'استعادة') {
        toast('تم إلغاء الاستعادة — يجب كتابة كلمة «استعادة» بالضبط للتأكيد', 'error');
        return;
      }

      const btn = document.getElementById('btn-run-restore');
      btn.disabled = true;
      btn.textContent = 'جاري حفظ نسخة أمان ثم الاستعادة...';
      try {
        // 1) Automatic pre-restore safety backup of current DB state
        await downloadFullBackupJson(true, 'POS_SMART_PreRestore_Safety');

        // 2) Execute atomic server-side restore (with full double-entry balance verification on COMMIT)
        const { data, error } = await sb.rpc('rpc_restore_full_backup', { p_backup: pendingRestoreBackupObj });
        if (error) {
          toast('فشلت الاستعادة ولم تتأثر بياناتك الحالية: ' + error.message, 'error');
          return;
        }
        clearBackupRestoreSelection();
        clearLocalPriceListSnapshotCache();
        let msg = `تمت الاستعادة بنجاح! (قيود: ${fmt(data?.journal_entries, 0)} • فواتير: ${fmt(data?.invoices, 0)} • سندات: ${fmt(data?.vouchers, 0)})`;
        if (Number(data?.disabled_orphan_profiles || 0) > 0) {
          msg += ` — تنبيه: تم إيقاف ${data.disabled_orphan_profiles} حساب موظف أُنشئ بعد تاريخ النسخة.`;
        }
        toast(msg, 'success');
        await refreshAllData();
      } finally {
        btn.disabled = false;
        btn.innerHTML = `${uiIcon('restore')} تنفيذ الاستعادة الكاملة الآن`;
      }
    }
    // =========================================================================
    // 10. LIGHTWEIGHT BRANCH EMPLOYEES & PAYROLL SUB-LEDGER (v114 — SYP ONLY)
    //     Open Current Period • FIFO Carryover • Fri-Thu Weekly (Thu Eve) • Review Banner
    //     100-SYP Auto Rounding + 1,000-SYP Worker-Favorable Settlement Tool
    // =========================================================================
    // v117: EMPLOYEES & PAYROLL MODULE
    // - Sequential Statement (Prior Carry-Forward -> Current Open Period Wage -> Movements)
    // - Pure Cash Payments (NO rounding in payment)
    // - Unified Close-Period Action (Close + Auto-Round 1,000 SYP + Optional Final Payment)
    // =========================================================================
    let cachedEmployeesSummary = null;
    let empShowInactive = false;
    let activeEmployeeId = null;
    let activeEmployeeObj = null;
    let cachedEmployeeStmt = null;
    let empStmtSortOrder = 'asc';
    let empFormReturnTo = 'hub'; // 'hub' | 'list' | 'detail'
    let empStmtReturnTo = 'hub'; // 'hub' | 'detail'
    let empTxBonusMode = 'fixed';
    let empTxLock = false;
    let pendingEmpTxReqId = null;
    let empCloseState = { preBal: 0, roundAdj: 0, roundedBal: 0, payAmt: 0, carryBal: 0, grossAmt: 0, days: 0 };

    const EMP_CYCLE_LABELS = { daily: 'يومي', weekly: 'أسبوعي', monthly: 'شهري' };
    const EMP_TX_META = {
      wage_accrual:   { label: 'إغلاق حساب العامل', badge: 'badge-success', ico: '✅' },
      virtual_wage:   { label: 'أجر الفترة الجارية', badge: 'badge-info',    ico: '⏳' },
      bonus:          { label: 'مكافأة / إضافي',    badge: 'badge-info',    ico: '🎁' },
      absence:        { label: 'غياب',              badge: 'badge-warning', ico: '🚫' },
      deduction:      { label: 'خصم',               badge: 'badge-danger',  ico: '✂️' },
      payment:        { label: 'دفعة للعامل',       badge: 'badge-danger',  ico: '💵' },
      advance_return: { label: 'استرداد مبلغ',      badge: 'badge-success', ico: '↩️' }
    };

    function empRoundDown100(val) {
      const n = Number(val || 0);
      if (!Number.isFinite(n) || n <= 0) return 0;
      return Math.max(100, Math.floor((n + 0.0001) / 100) * 100);
    }

    function empRoundUp100(val) {
      const n = Number(val || 0);
      if (!Number.isFinite(n) || n <= 0) return 0;
      return Math.ceil((n - 0.0001) / 100) * 100;
    }

    function empRound1000(bal) {
      const b = Math.round(Number(bal || 0));
      if (b === 0) return 0;
      if (b > 0) {
        const r = b % 1000;
        if (r === 0) return b;
        return r < 500 ? (b - r) : (b + (1000 - r));
      }
      const r = Math.abs(b) % 1000;
      if (r === 0) return b;
      return r <= 500 ? (b + r) : (b - (1000 - r));
    }

    function getEmpPeriodBoundsLocal(cycle, isoDate) {
      const refStr = String(isoDate || getLocalIsoDate(new Date().toISOString())).slice(0, 10);
      const parts = refStr.split('-').map(Number);
      const d = new Date(Date.UTC(parts[0], (parts[1] || 1) - 1, parts[2] || 1));
      const pad = (n) => String(n).padStart(2, '0');
      const toIso = (dt) => `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;

      if (cycle === 'daily') return { from: refStr, to: refStr };
      if (cycle === 'weekly') {
        const dow = d.getUTCDay();
        const friOffset = (dow + 2) % 7;
        const start = new Date(d.getTime() - friOffset * 86400000);
        const end = new Date(start.getTime() + 6 * 86400000);
        return { from: toIso(start), to: toIso(end) };
      }
      const start = new Date(Date.UTC(parts[0], (parts[1] || 1) - 1, 1));
      const end = new Date(Date.UTC(parts[0], parts[1] || 1, 0));
      return { from: toIso(start), to: toIso(end) };
    }

    function hideAllEmployeeViews() {
      ['emp-hub-menu', 'emp-list-view', 'emp-form-view', 'emp-detail-view', 'emp-stmt-view', 'emp-tx-form-card'].forEach(id => {
        document.getElementById(id)?.classList.add('hidden');
      });
    }

    function syncEmployeesHubTiles() {
      const canWrite = ['admin', 'branch'].includes(userProfile?.role);
      const addTile = document.getElementById('emp-tile-add');
      const stmtTile = document.getElementById('emp-tile-stmt');
      if (addTile) addTile.classList.toggle('hidden', !canWrite);
      if (stmtTile) stmtTile.classList.toggle('tile-span-full', canWrite);
    }

    function openEmployeesSection() {
      hideAllEmployeeViews();
      syncEmployeesHubTiles();
      document.getElementById('emp-hub-menu')?.classList.remove('hidden');
      activeEmployeeId = null;
      activeEmployeeObj = null;
      setSubScreenTitle('العمال');
      fetchEmployeesSummary();
    }

    function backToEmployeesHub() {
      hideAllEmployeeViews();
      syncEmployeesHubTiles();
      document.getElementById('emp-hub-menu')?.classList.remove('hidden');
      activeEmployeeId = null;
      activeEmployeeObj = null;
      setSubScreenTitle('العمال');
      fetchEmployeesSummary();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openEmployeesListView(skipPush = false) {
      hideAllEmployeeViews();
      document.getElementById('emp-list-view')?.classList.remove('hidden');
      activeEmployeeId = null;
      activeEmployeeObj = null;
      setSubScreenTitle('معالجة الدفعات والأجور');
      fetchEmployeesSummary();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('emp-list');
    }

    function backToEmployeesList() {
      openEmployeesListView(true);
    }

    function toggleEmployeesShowInactive() {
      empShowInactive = !empShowInactive;
      const btn = document.getElementById('btn-emp-show-inactive');
      if (btn) btn.classList.toggle('is-active', empShowInactive);
      fetchEmployeesSummary();
    }

    function populateEmpStmtWorkerSelect(selectedId = null) {
      const sel = document.getElementById('emp-st-worker-select');
      if (!sel) return;
      const rows = Array.isArray(cachedEmployeesSummary?.rows) ? cachedEmployeesSummary.rows : [];
      const curVal = selectedId ? String(selectedId) : (sel.value || (activeEmployeeId ? String(activeEmployeeId) : ''));
      if (!rows.length) {
        sel.innerHTML = `<option value="">-- لا يوجد عمال --</option>`;
        return;
      }
      const isAdmin = userProfile?.role === 'admin';
      sel.innerHTML = `<option value="">-- اختر العامل --</option>` + rows.map(r => {
        const net = Number(r.display_net_syp ?? r.actual_net_syp ?? r.net_payable_syp ?? 0);
        const dir = net > 0 ? 'له' : (net < 0 ? 'عليه' : 'خالص');
        const brTag = isAdmin && r.branch_name ? ` (${r.branch_name})` : '';
        const stTag = r.is_active ? '' : ' [موقوف]';
        return `<option value="${r.id}">${escapeHtmlText(r.full_name)}${escapeHtmlText(brTag)}${stTag} • ${fmt(Math.abs(net), 0)} ل.س ${dir}</option>`;
      }).join('');
      if (curVal && [...sel.options].some(o => o.value === curVal)) {
        sel.value = curVal;
      }
    }

    async function openEmployeeStatementView(empId = null, returnTo = 'hub', skipPush = false) {
      empStmtReturnTo = returnTo === 'detail' ? 'detail' : 'hub';
      hideAllEmployeeViews();
      document.getElementById('emp-stmt-view')?.classList.remove('hidden');

      document.getElementById('emp-st-from').value = '';
      document.getElementById('emp-st-to').value = '';
      markStmtPresetActive('emp-range-seg', 'all');
      empStmtSortOrder = 'asc';
      syncEmpSortBtn();

      if (!cachedEmployeesSummary) {
        await fetchEmployeesSummary();
      }
      const targetId = empId ? Number(empId) : (activeEmployeeId || Number(cachedEmployeesSummary?.rows?.[0]?.id || 0));
      populateEmpStmtWorkerSelect(targetId || null);

      if (targetId) {
        activeEmployeeId = targetId;
        activeEmployeeObj = (cachedEmployeesSummary?.rows || []).find(x => Number(x.id) === targetId) || activeEmployeeObj;
        setSubScreenTitle(activeEmployeeObj?.full_name ? `سجل: ${activeEmployeeObj.full_name}` : 'سجل الحركات');
        fetchEmployeeStatement();
      } else {
        activeEmployeeId = null;
        document.getElementById('emp-st-hero')?.classList.add('hidden');
        const tbody = document.getElementById('emp-st-body');
        const feed = document.getElementById('emp-st-mobile-feed');
        if (tbody) tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا يوجد عمال</td></tr>`;
        if (feed) feed.innerHTML = `<div class="stmt-feed-empty">لا يوجد عمال</div>`;
        setSubScreenTitle('سجل الحركات');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('emp-stmt');
    }

    function onEmpStmtWorkerChange() {
      const id = Number(document.getElementById('emp-st-worker-select')?.value || 0);
      if (!id) {
        activeEmployeeId = null;
        document.getElementById('emp-st-hero')?.classList.add('hidden');
        const tbody = document.getElementById('emp-st-body');
        const feed = document.getElementById('emp-st-mobile-feed');
        if (tbody) tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">اختر عاملاً</td></tr>`;
        if (feed) feed.innerHTML = `<div class="stmt-feed-empty">اختر عاملاً</div>`;
        setSubScreenTitle('سجل الحركات');
        return;
      }
      activeEmployeeId = id;
      activeEmployeeObj = (cachedEmployeesSummary?.rows || []).find(x => Number(x.id) === id) || null;
      setSubScreenTitle(activeEmployeeObj?.full_name ? `سجل: ${activeEmployeeObj.full_name}` : 'سجل الحركات');
      fetchEmployeeStatement();
    }

    function backFromEmployeeStatement() {
      if (empStmtReturnTo === 'detail' && activeEmployeeId) {
        empStmtReturnTo = 'hub';
        openEmployeeDetail(activeEmployeeId, true);
      } else {
        backToEmployeesHub();
      }
    }

    async function fetchEmployeesSummary() {
      const listEl = document.getElementById('emp-cards-list');
      if (listEl && !cachedEmployeesSummary) {
        listEl.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:18px;">جاري التحميل...</div>`;
      }
      const isAdmin = userProfile?.role === 'admin';
      const brVal = isAdmin ? (document.getElementById('emp-branch-filter')?.value || 'all') : String(userProfile?.branch_id || '');
      const brParam = (isAdmin && brVal !== 'all') ? Number(brVal) : (isAdmin ? null : Number(userProfile?.branch_id || 0));

      const { data, error } = await sb.rpc('rpc_get_employees_summary', {
        p_branch_id: brParam || null,
        p_include_inactive: empShowInactive
      });
      if (error) {
        toast('خطأ في تحميل قائمة العمال: ' + error.message, 'error');
        if (listEl) listEl.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:18px;">تعذّر التحميل</div>`;
        return;
      }
      cachedEmployeesSummary = data || { rows: [], active_count: 0, total_due_to_employees_syp: 0, total_advances_on_employees_syp: 0, unclosed_periods_total: 0 };

      const hubBadge = document.getElementById('badge-emp-unclosed-tile');
      const totalUnclosedAll = Number(cachedEmployeesSummary.unclosed_periods_total || 0);
      if (hubBadge) {
        hubBadge.textContent = totalUnclosedAll > 99 ? '99+' : String(totalUnclosedAll);
        hubBadge.classList.toggle('hidden', totalUnclosedAll <= 0);
      }
      if ((!isAdmin || brVal === 'all') && typeof applyActionAlerts === 'function') {
        applyActionAlerts({ unclosed_emp_periods: totalUnclosedAll }, { announce: false });
      }

      renderEmployeesCards();
      populateEmpStmtWorkerSelect(activeEmployeeId);
    }

    function renderEmployeesCards() {
      const listEl = document.getElementById('emp-cards-list');
      const reviewBannerEl = document.getElementById('emp-unclosed-global-banner');
      if (!listEl) return;
      const d = cachedEmployeesSummary || { rows: [] };
      const allRows = Array.isArray(d.rows) ? d.rows : [];
      const q = normalizeSmartSearch(document.getElementById('emp-search')?.value || '');
      const filtered = allRows.filter(r => {
        if (!q) return true;
        const hay = normalizeSmartSearch(`${r.full_name || ''} ${r.phone || ''} ${r.job_title || ''} ${r.branch_name || ''}`);
        return hay.includes(q);
      });

      const activeCnt = filtered.filter(r => r.is_active).length;
      const getNet = (r) => Number(r.display_net_syp ?? r.actual_net_syp ?? r.net_payable_syp ?? 0);
      const dueSum = filtered.reduce((s, r) => s + (getNet(r) > 0 ? getNet(r) : 0), 0);
      const advSum = filtered.reduce((s, r) => s + (getNet(r) < 0 ? Math.abs(getNet(r)) : 0), 0);

      const elAct = document.getElementById('emp-kpi-active');
      const elDue = document.getElementById('emp-kpi-due');
      const elAdv = document.getElementById('emp-kpi-adv');
      if (elAct) elAct.textContent = fmt(activeCnt, 0);
      if (elDue) elDue.innerHTML = fmtSypHtml(dueSum, 0);
      if (elAdv) elAdv.innerHTML = fmtSypHtml(advSum, 0);

      if (reviewBannerEl) {
        const workersWithUnclosed = filtered.filter(r => Number(r.unclosed_periods_count || 0) > 0);
        const totalUnclosed = workersWithUnclosed.reduce((s, r) => s + Number(r.unclosed_periods_count || 0), 0);
        if (totalUnclosed > 0) {
          const canWrite = ['admin', 'branch'].includes(userProfile?.role);
          const itemsHtml = workersWithUnclosed.slice(0, 6).map(r => {
            const firstP = Array.isArray(r.unclosed_periods) && r.unclosed_periods.length ? r.unclosed_periods[0] : null;
            const pTxt = firstP
              ? (firstP.period_from === firstP.period_to ? firstP.period_from : `${firstP.period_from} ← ${firstP.period_to}`)
              : '';
            const extraCnt = Number(r.unclosed_periods_count || 0) > 1 ? ` (+${Number(r.unclosed_periods_count) - 1})` : '';
            return `
              <div class="emp-review-item">
                <div class="emp-review-item-info">
                  <strong>${escapeHtmlText(r.full_name)}</strong> • <span class="num">${escapeHtmlText(pTxt)}</span>${extraCnt}
                  ${firstP ? ` • <strong class="num">${fmt(firstP.suggested_net_syp, 0)} ل.س</strong>` : ''}
                </div>
                ${canWrite ? `<button type="button" class="btn-warning btn-sm" style="min-height:32px;padding:3px 10px;font-size:12px;" onclick="openEmployeeDetailForReview(${r.id}, 0)">✅ إغلاق</button>` : ''}
              </div>`;
          }).join('');
          reviewBannerEl.innerHTML = `
            <div class="emp-review-head">
              <span>📋 فترات منتهية للإغلاق (${fmt(totalUnclosed, 0)})</span>
            </div>
            ${itemsHtml}`;
          reviewBannerEl.classList.remove('hidden');
        } else {
          reviewBannerEl.innerHTML = '';
          reviewBannerEl.classList.add('hidden');
        }
      }

      if (!filtered.length) {
        listEl.innerHTML = `<div class="stmt-feed-empty">لا يوجد عمال مسجلون</div>`;
        return;
      }

      const isAdmin = userProfile?.role === 'admin';
      const showBr = isAdmin && (document.getElementById('emp-branch-filter')?.value || 'all') === 'all';
      const canWrite = ['admin', 'branch'].includes(userProfile?.role);

      listEl.innerHTML = filtered.map(r => {
        const net = getNet(r);
        const isOpen = r.cur_period_open === true;
        const priorRaw = Number(r.prior_raw_syp || 0);
        const unclosedCnt = Number(r.unclosed_periods_count || 0);
        const cycLbl = EMP_CYCLE_LABELS[r.pay_cycle] || r.pay_cycle;
        const balCls = net > 0 ? 'is-due' : (net < 0 ? 'is-adv' : 'is-zero');
        const balCaption = net > 0 ? 'له' : (net < 0 ? 'عليه' : 'خالص');
        const balValHtml = net === 0 ? fmtSypHtml(0, 0) : fmtSypHtml(Math.abs(net), 0);

        const curRangeTxt = isOpen && r.cur_period_from && r.cur_period_to
          ? (r.cur_period_from === r.cur_period_to ? r.cur_period_from : `${r.cur_period_from} ← ${r.cur_period_to}`)
          : (r.last_period_to ? `مغلق حتى ${r.last_period_to}` : '');

        const statusPill = isOpen
          ? `<span class="emp-fifo-badge-open">قيد العمل</span>`
          : (r.is_active ? `<span class="badge badge-success">مغلق ✓</span>` : '');

        const priorPill = priorRaw !== 0
          ? `<span class="badge ${priorRaw > 0 ? 'badge-success' : 'badge-danger'}">مدوّر: ${fmt(Math.abs(priorRaw), 0)}</span>`
          : '';

        const unclosedPill = unclosedCnt > 0
          ? `<span class="emp-pend-pill">للإغلاق (${unclosedCnt})</span>`
          : '';

        const auditBadge = (isAdmin && Number(r.salary_changes_count || 0) > 0)
          ? `<span class="badge badge-warning">تعديل أجر (${r.salary_changes_count})</span>`
          : '';
        const editBtnHtml = canWrite
          ? `<button type="button" class="btn-outline btn-sm" style="min-height:28px;padding:2px 8px;font-size:11.5px;" onclick="event.stopPropagation();openEmployeeForm(${r.id}, 'list')">✏️ تعديل</button>`
          : '';

        return `
          <div class="emp-card ${r.is_active ? '' : 'is-inactive'}" onclick="openEmployeeDetail(${r.id})">
            <div class="emp-card-top">
              <div class="emp-card-info">
                <div class="emp-card-name">
                  <span>${escapeHtmlText(r.full_name)}</span>
                  <span class="emp-cycle-pill">${cycLbl}</span>
                  ${showBr ? renderBranchBadge(r.branch_id, r.branch_name) : ''}
                  ${r.is_active ? '' : '<span class="badge badge-gray">موقوف</span>'}
                  ${auditBadge}
                </div>
                <div class="emp-card-sub">
                  ${r.job_title ? `${escapeHtmlText(r.job_title)} • ` : ''}<strong>${fmtSypHtml(r.base_salary_syp, 0)}</strong> • اليوم <span class="num">${fmt(r.daily_rate_syp, 0)}</span> • الساعة <span class="num">${fmt(r.hourly_rate_syp, 0)}</span>
                </div>
              </div>
              <div class="emp-bal-pill ${balCls}">
                <span style="font-size:10.5px;opacity:0.88;">${balCaption}</span>
                <span>${balValHtml}</span>
              </div>
            </div>
            <div class="emp-card-foot">
              <div class="flex items-center gap-1 flex-wrap">
                ${curRangeTxt ? `<span class="num">📅 ${escapeHtmlText(curRangeTxt)}</span>` : ''}
                ${statusPill}
                ${priorPill}
                ${unclosedPill}
              </div>
              <div class="flex items-center gap-1">
                ${editBtnHtml}
              </div>
            </div>
          </div>`;
      }).join('');
    }

    async function openEmployeeDetailForReview(empId, periodIdx = 0) {
      openEmployeeDetail(empId);
      const targetId = Number(empId);
      const checkAndOpen = (tries = 0) => {
        if (activeEmployeeId !== targetId) return;
        const periods = cachedEmployeeStmt?.snapshot?.unclosed_periods;
        if (Array.isArray(periods) && periods[periodIdx] && Number(cachedEmployeeStmt?.employee?.id) === targetId) {
          openEmployeeReviewPeriod(periodIdx);
        } else if (tries < 25) {
          setTimeout(() => checkAndOpen(tries + 1), 120);
        }
      };
      setTimeout(() => checkAndOpen(0), 160);
    }

    function openEmployeeForm(empId = null, returnTo = 'hub') {
      if (!['admin', 'branch'].includes(userProfile?.role)) return;
      if (returnTo === true) empFormReturnTo = 'detail';
      else if (returnTo === false) empFormReturnTo = 'list';
      else empFormReturnTo = ['hub', 'list', 'detail'].includes(returnTo) ? returnTo : 'hub';

      const isEdit = Boolean(empId);
      const emp = isEdit
        ? ((cachedEmployeesSummary?.rows || []).find(x => Number(x.id) === Number(empId)) || (activeEmployeeObj && Number(activeEmployeeObj.id) === Number(empId) ? activeEmployeeObj : null))
        : null;

      document.getElementById('emp-f-id').value = emp ? String(emp.id) : '';
      document.getElementById('emp-form-title').textContent = emp ? `✏️ تعديل: ${emp.full_name}` : '➕ إضافة عامل جديد';

      const brWrap = document.getElementById('emp-f-branch-wrap');
      const brSel = document.getElementById('emp-f-branch');
      if (userProfile?.role === 'admin') {
        if (brWrap) brWrap.classList.toggle('hidden', Boolean(emp));
        if (brSel && !emp) {
          const curFilter = document.getElementById('emp-branch-filter')?.value || 'all';
          brSel.value = curFilter !== 'all' ? curFilter : '';
        }
      }

      document.getElementById('emp-f-name').value = emp?.full_name || '';
      document.getElementById('emp-f-phone').value = emp?.phone || '';
      document.getElementById('emp-f-job').value = emp?.job_title || '';
      document.getElementById('emp-f-cycle').value = emp?.pay_cycle || 'monthly';
      document.getElementById('emp-f-salary').value = emp ? formatNumForInput(emp.base_salary_syp, 0) : '';
      document.getElementById('emp-f-days').value = emp ? String(emp.work_days_per_cycle) : '30';
      document.getElementById('emp-f-hours').value = emp ? String(emp.work_hours_per_day) : '8';
      document.getElementById('emp-f-hire-date').value = emp?.hire_date || getLocalIsoDate(new Date().toISOString());

      const actWrap = document.getElementById('emp-f-active-wrap');
      const actSel = document.getElementById('emp-f-active');
      if (actWrap) actWrap.classList.toggle('hidden', !emp);
      if (actSel) actSel.value = emp ? String(emp.is_active !== false) : 'true';

      const audWrap = document.getElementById('emp-f-audit-wrap');
      const audLog = (userProfile?.role === 'admin' && Array.isArray(emp?.salary_audit_log)) ? emp.salary_audit_log : [];
      if (audWrap) {
        if (audLog.length > 0) {
          audWrap.innerHTML = `<div class="font-bold mb-1">سجل تعديلات الأجر:</div>` +
            audLog.slice().reverse().slice(0, 8).map(ev => {
              const dt = formatStmtDateTime(ev.changed_at);
              return `<div>• <span class="num">${dt}</span> — <strong>${escapeHtmlText(ev.changed_by_name || '')}</strong>: <span class="num">${fmt(ev.old_salary, 0)}</span> ← <strong class="num">${fmt(ev.new_salary, 0)} ل.س</strong> (${EMP_CYCLE_LABELS[ev.new_cycle] || ev.new_cycle} • ${ev.new_days}ي × ${ev.new_hours}س)</div>`;
            }).join('');
          audWrap.classList.remove('hidden');
        } else {
          audWrap.innerHTML = '';
          audWrap.classList.add('hidden');
        }
      }

      updateEmpFormRatePreview();
      hideAllEmployeeViews();
      document.getElementById('emp-form-view')?.classList.remove('hidden');
      setSubScreenTitle(emp ? 'تعديل بطاقة عامل' : 'إضافة عامل جديد');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      pushNavHistory('emp-form');
    }

    function closeEmployeeForm() {
      const dest = empFormReturnTo;
      empFormReturnTo = 'hub';
      if (dest === 'detail' && activeEmployeeId) {
        openEmployeeDetail(activeEmployeeId, true);
      } else if (dest === 'list') {
        openEmployeesListView(true);
      } else {
        backToEmployeesHub();
      }
    }

    function onEmpCycleChange() {
      const cyc = document.getElementById('emp-f-cycle')?.value || 'monthly';
      const daysEl = document.getElementById('emp-f-days');
      if (daysEl) {
        if (cyc === 'daily') daysEl.value = '1';
        else if (cyc === 'weekly') daysEl.value = '7';
        else daysEl.value = '30';
      }
      updateEmpFormRatePreview();
    }

    function updateEmpFormRatePreview() {
      const el = document.getElementById('emp-f-rate-preview');
      if (!el) return;
      const sal = parseFormattedNum(document.getElementById('emp-f-salary')?.value);
      const days = Math.max(0.5, Number(document.getElementById('emp-f-days')?.value || 1));
      const hrs = Math.max(0.5, Number(document.getElementById('emp-f-hours')?.value || 8));
      const daily = sal > 0 ? empRoundDown100(sal / days) : 0;
      const hourly = sal > 0 ? empRoundDown100(sal / (days * hrs)) : 0;
      el.innerHTML = `اليوم: <strong class="num">${fmt(daily, 0)}</strong> ل.س &nbsp;•&nbsp; الساعة: <strong class="num">${fmt(hourly, 0)}</strong> ل.س`;
    }

    async function saveEmployeeForm() {
      const empIdVal = document.getElementById('emp-f-id')?.value || '';
      const isEdit = Boolean(empIdVal);
      const name = (document.getElementById('emp-f-name')?.value || '').trim();
      const phone = (document.getElementById('emp-f-phone')?.value || '').trim();
      const job = (document.getElementById('emp-f-job')?.value || '').trim();
      const cycle = document.getElementById('emp-f-cycle')?.value || 'monthly';
      const salary = Math.round(parseFormattedNum(document.getElementById('emp-f-salary')?.value));
      const days = Number(document.getElementById('emp-f-days')?.value || 0);
      const hours = Number(document.getElementById('emp-f-hours')?.value || 0);
      const hireDate = document.getElementById('emp-f-hire-date')?.value || getLocalIsoDate(new Date().toISOString());
      const isActive = isEdit ? (document.getElementById('emp-f-active')?.value === 'true') : true;

      let branchId = null;
      if (!isEdit) {
        if (userProfile?.role === 'admin') {
          branchId = Number(document.getElementById('emp-f-branch')?.value || 0);
          if (!branchId) { toast('يرجى اختيار الفرع', 'error'); return; }
        } else {
          branchId = userProfile?.branch_id || null;
        }
      }

      if (name.length < 2) { toast('يرجى إدخال اسم العامل', 'error'); return; }
      if (salary <= 0) { toast('يرجى إدخال الأجر', 'error'); return; }
      if (days <= 0 || days > 31) { toast('عدد أيام الدوام بين 1 و 31', 'error'); return; }
      if (hours <= 0 || hours > 24) { toast('عدد الساعات بين 1 و 24', 'error'); return; }

      const btn = document.getElementById('btn-emp-save');
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_save_employee', {
          p_employee_id: isEdit ? Number(empIdVal) : null,
          p_branch_id: branchId,
          p_full_name: name,
          p_phone: phone,
          p_job_title: job,
          p_pay_cycle: cycle,
          p_base_salary_syp: salary,
          p_work_days_per_cycle: days,
          p_work_hours_per_day: hours,
          p_hire_date: hireDate,
          p_is_active: isActive
        });
        if (error) { toast('خطأ في الحفظ: ' + error.message, 'error'); return; }

        toast(isEdit ? 'تم تحديث بطاقة العامل' : 'تمت إضافة العامل', 'success');
        if (data?.warning_open_balance) {
          const rem = Number(data.net_payable_syp || 0);
          const dirTxt = rem > 0 ? `له ${fmtSypText(rem, 0)}` : `عليه ${fmtSypText(Math.abs(rem), 0)}`;
          toast(`⚠️ العامل موقوف ورصيده غير صفري (${dirTxt})`, 'warning');
        }

        const savedId = Number(data?.id || empIdVal || 0);
        const dest = empFormReturnTo;
        empFormReturnTo = 'hub';
        await fetchEmployeesSummary();
        if (dest === 'detail' && savedId) {
          openEmployeeDetail(savedId, true);
        } else if (dest === 'list') {
          openEmployeesListView(true);
        } else {
          backToEmployeesHub();
        }
      } catch (err) {
        toast('خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    function openEmployeeDetail(empId, skipPush = false) {
      activeEmployeeId = Number(empId);
      activeEmployeeObj = (cachedEmployeesSummary?.rows || []).find(x => Number(x.id) === activeEmployeeId) || activeEmployeeObj;
      const canWrite = ['admin', 'branch'].includes(userProfile?.role);
      document.getElementById('btn-emp-d-edit')?.classList.toggle('hidden', !canWrite);
      document.getElementById('emp-quick-actions')?.classList.toggle('hidden', !canWrite);

      hideAllEmployeeViews();
      document.getElementById('emp-detail-view')?.classList.remove('hidden');

      setSubScreenTitle(activeEmployeeObj?.full_name || 'معالجة الدفعات');
      fetchEmployeeStatement();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory('emp-detail');
    }

    function editActiveEmployeeCard() {
      if (!activeEmployeeId) return;
      openEmployeeForm(activeEmployeeId, 'detail');
    }

    function setEmployeeStatementRange(preset) {
      const today = getLocalIsoDate(new Date().toISOString());
      const fEl = document.getElementById('emp-st-from');
      const tEl = document.getElementById('emp-st-to');
      if (preset === 'month') {
        fEl.value = today.slice(0, 8) + '01';
        tEl.value = today;
      } else if (preset === '30d') {
        const d = new Date();
        d.setDate(d.getDate() - 29);
        fEl.value = getLocalIsoDate(d.toISOString());
        tEl.value = today;
      } else {
        fEl.value = '';
        tEl.value = '';
      }
      markStmtPresetActive('emp-range-seg', preset);
      fetchEmployeeStatement();
    }

    function syncEmpSortBtn() {
      const btn = document.getElementById('btn-emp-sort-toggle');
      if (!btn) return;
      const isAsc = empStmtSortOrder === 'asc';
      btn.textContent = isAsc ? '⬆️ الأقدم أولاً' : '⬇️ الأحدث أولاً';
      btn.classList.toggle('is-asc', isAsc);
    }

    function toggleEmpStatementSort() {
      empStmtSortOrder = empStmtSortOrder === 'asc' ? 'desc' : 'asc';
      syncEmpSortBtn();
      renderEmployeeStatement();
    }

    async function fetchEmployeeStatement() {
      if (!activeEmployeeId) return;
      const stmtOpen = !document.getElementById('emp-stmt-view')?.classList.contains('hidden');
      const tbody = document.getElementById('emp-st-body');
      const feed = document.getElementById('emp-st-mobile-feed');
      if (stmtOpen) {
        if (tbody) tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">جاري التحميل...</td></tr>`;
        if (feed) feed.innerHTML = `<div class="stmt-feed-empty">جاري التحميل...</div>`;
      }

      const dateFrom = stmtOpen ? (document.getElementById('emp-st-from')?.value || null) : null;
      const dateTo = stmtOpen ? (document.getElementById('emp-st-to')?.value || null) : null;

      const { data, error } = await sb.rpc('rpc_get_employee_statement', {
        p_employee_id: activeEmployeeId,
        p_date_from: dateFrom,
        p_date_to: dateTo
      });
      if (error) {
        toast('خطأ في تحميل البيانات: ' + error.message, 'error');
        return;
      }
      cachedEmployeeStmt = data;
      if (data?.employee) {
        activeEmployeeObj = { ...(activeEmployeeObj || {}), ...data.employee };
      }
      renderEmployeeStatement();
    }

    function buildEmpTxSubDetails(r) {
      if (r.is_virtual) {
        return 'قيد العمل — يُثبّت عند إغلاق حساب العامل';
      }
      const parts = [];
      if (r.period_from && r.period_to) {
        parts.push(r.period_from === r.period_to ? r.period_from : `${r.period_from} ← ${r.period_to}`);
      }
      if (r.qty_units && Number(r.qty_units) > 0) {
        if (r.unit_kind === 'hour') parts.push(`${fmt(r.qty_units, 1)} س`);
        else if (r.unit_kind === 'day') parts.push(`${fmt(r.qty_units, 1)} يوم`);
      }
      if (r.tx_type === 'wage_accrual') {
        if (Number(r.settled_deductions_syp || 0) > 0) {
          parts.push(`حسم: ${fmt(r.settled_deductions_syp, 0)}`);
        }
        if (Number(r.rounding_adj_syp || 0) !== 0) {
          const adj = Number(r.rounding_adj_syp);
          parts.push(`الأجر: ${fmt(r.amount_syp, 0)}`);
          if (!String(r.notes || '').includes('تقريب')) {
            parts.push(`تقريب: ${adj > 0 ? '+' : '-'}${fmt(Math.abs(adj), 0)}`);
          }
        }
      }
      if (r.tx_type === 'payment' && Number(r.rounding_adj_syp || 0) !== 0) {
        const adj = Number(r.rounding_adj_syp);
        parts.push(`مدفوع نقداً: ${fmt(r.amount_syp, 0)}`);
        if (!String(r.notes || '').includes('تقريب')) {
          parts.push(`تقريب: ${adj > 0 ? '+' : '-'}${fmt(Math.abs(adj), 0)}`);
        }
      }
      if (r.is_pending_deduction) {
        parts.push('⏳ معلّق');
      }
      return parts.join(' • ');
    }

    // يبني جدول كشف العامل بالتسلسل الطبيعي: المدوّر السابق -> أجر الفترة الجارية من البطاقة (إن كانت مفتوحة) -> حركات الفترة
    function buildEmpStatementDisplayModel(d) {
      const snap = d?.snapshot || {};
      const dateFrom = document.getElementById('emp-st-from')?.value || '';
      const dateTo = document.getElementById('emp-st-to')?.value || '';
      const openBal = Number(d?.opening_syp || 0);
      const rawRows = Array.isArray(d?.rows) ? d.rows : [];

      const curFrom = snap.cur_effective_from || snap.cur_period_from || '';
      const curTo = snap.cur_period_to || '';
      const vWage = Number(snap.cur_virtual_wage_syp || 0);
      const showVirtual = snap.cur_period_open === true
        && vWage > 0
        && Boolean(curFrom)
        && (!dateFrom || curFrom >= dateFrom)
        && (!dateTo || curFrom <= dateTo);

      const seqRows = [];
      let insertedVirtual = false;

      const makeVirtualRow = () => {
        const pRange = (curFrom && curTo && curFrom !== curTo) ? `${curFrom} ← ${curTo}` : curFrom;
        return {
          id: 'virtual_cur_wage',
          doc_no: '',
          tx_date: curFrom,
          created_at: null,
          tx_type: 'virtual_wage',
          period_from: curFrom,
          period_to: curTo,
          amount_syp: vWage,
          credit_syp: vWage,
          debit_syp: 0,
          notes: `أجر الفترة الجارية (${pRange})`,
          is_virtual: true,
          can_reverse: false
        };
      };

      for (const r of rawRows) {
        if (showVirtual && !insertedVirtual && String(r.tx_date || '') >= curFrom) {
          seqRows.push(makeVirtualRow());
          insertedVirtual = true;
        }
        seqRows.push({ ...r, is_virtual: false });
      }
      if (showVirtual && !insertedVirtual) {
        seqRows.push(makeVirtualRow());
      }

      let runBal = openBal;
      let totCredit = 0;
      let totDebit = 0;
      const calcRows = seqRows.map(r => {
        const cr = Number(r.credit_syp || 0);
        const dr = Number(r.debit_syp || 0);
        totCredit += cr;
        totDebit += dr;
        runBal += (cr - dr);
        return { ...r, balance_syp: runBal };
      });

      return {
        opening: openBal,
        totalCredit: totCredit,
        totalDebit: totDebit,
        ending: runBal,
        hasVirtual: showVirtual,
        rowsAsc: calcRows
      };
    }

    function openEmployeeReviewPeriod(periodIdx = 0) {
      const periods = cachedEmployeeStmt?.snapshot?.unclosed_periods;
      if (!Array.isArray(periods) || !periods[periodIdx]) return;
      openEmployeeTxForm('wage_accrual', periods[periodIdx]);
    }

    function renderEmployeeStatement() {
      if (!cachedEmployeeStmt) return;
      const d = cachedEmployeeStmt;
      const emp = d.employee || activeEmployeeObj || {};
      const snap = d.snapshot || {};
      const cycLbl = EMP_CYCLE_LABELS[emp.pay_cycle] || emp.pay_cycle || '';
      const isOpen = snap.cur_period_open === true;
      const dispNet = Number(snap.display_net_syp ?? d.ending_syp ?? 0);
      const actualNet = Number(snap.actual_net_syp ?? d.ending_syp ?? 0);
      const priorRaw = Number(snap.prior_raw_syp || 0);
      const curBase = Number(snap.cur_base_syp || 0);
      const curBonuses = Number(snap.cur_bonuses_syp || 0);
      const curAbsDed = Number(snap.cur_absences_syp || 0) + Number(snap.cur_deductions_syp || 0);
      const curPaidNet = Number(snap.cur_paid_net_syp || 0);
      const canWrite = ['admin', 'branch'].includes(userProfile?.role);

      // --- 1) Populate Payments/Operations Detail View ---
      const detailVisible = !document.getElementById('emp-detail-view')?.classList.contains('hidden');
      if (detailVisible) setSubScreenTitle(emp.full_name || 'معالجة الدفعات');

      const dName = document.getElementById('emp-d-name');
      if (dName) {
        dName.innerHTML = `${escapeHtmlText(emp.full_name || '')} <span class="emp-cycle-pill">${cycLbl}</span> ${emp.is_active === false ? '<span class="badge badge-gray">موقوف</span>' : ''}`;
      }
      const dMeta = document.getElementById('emp-d-meta');
      if (dMeta) {
        dMeta.textContent = [emp.branch_name, emp.job_title, emp.phone || ''].filter(Boolean).join(' • ');
      }
      const dRates = document.getElementById('emp-d-rates');
      if (dRates) {
        dRates.innerHTML = `الأجر: <strong>${fmtSypHtml(emp.base_salary_syp, 0)}</strong> (${fmt(emp.work_days_per_cycle, 1)}ي × ${fmt(emp.work_hours_per_day, 1)}س) &nbsp;•&nbsp; اليوم: <strong class="num">${fmt(emp.daily_rate_syp, 0)}</strong> &nbsp;•&nbsp; الساعة: <strong class="num">${fmt(emp.hourly_rate_syp, 0)}</strong>`;
      }

      const revBanner = document.getElementById('emp-d-review-banner');
      const unclosedList = Array.isArray(snap.unclosed_periods) ? snap.unclosed_periods : [];
      if (revBanner) {
        if (unclosedList.length > 0) {
          revBanner.innerHTML = `
            <div class="emp-review-head">
              <span>📋 فترات منتهية للإغلاق (${fmt(unclosedList.length, 0)})</span>
            </div>` +
            unclosedList.map((p, idx) => {
              const pRange = p.period_from === p.period_to ? p.period_from : `${p.period_from} ← ${p.period_to}`;
              const dedNote = Number(p.pending_deductions_syp || 0) > 0
                ? ` • حسم: <strong class="num">${fmt(p.pending_deductions_syp, 0)}</strong>`
                : '';
              return `
                <div class="emp-review-item">
                  <div class="emp-review-item-info">
                    <span class="num font-bold">${escapeHtmlText(pRange)}</span> (${fmt(p.suggested_days, 1)}ي) • <strong class="num">${fmt(p.suggested_net_syp, 0)} ل.س</strong>${dedNote}
                  </div>
                  ${canWrite ? `<button type="button" class="btn-warning btn-sm" style="min-height:32px;padding:3px 11px;font-size:12px;" onclick="openEmployeeReviewPeriod(${idx})">✅ إغلاق</button>` : ''}
                </div>`;
            }).join('');
          revBanner.classList.remove('hidden');
        } else {
          revBanner.innerHTML = '';
          revBanner.classList.add('hidden');
        }
      }

      const endLblEl = document.getElementById('emp-d-final-lbl');
      const endValEl = document.getElementById('emp-d-final');
      if (endLblEl) {
        endLblEl.textContent = dispNet > 0 ? 'المتبقي للعامل (له)' : (dispNet < 0 ? 'على العامل (عليه)' : 'خالص');
      }
      if (endValEl) {
        endValEl.innerHTML = fmtSypHtml(Math.abs(dispNet), 0);
        endValEl.style.color = dispNet > 0 ? '#bbf7d0' : (dispNet < 0 ? '#fecaca' : '#ffffff');
      }

      const m1Lbl = document.getElementById('emp-d-m1-lbl');
      const m2Lbl = document.getElementById('emp-d-m2-lbl');
      const m3Lbl = document.getElementById('emp-d-m3-lbl');
      const m1El = document.getElementById('emp-d-opening');
      const m2El = document.getElementById('emp-d-credit');
      const m3El = document.getElementById('emp-d-debit');
      if (m1Lbl) m1Lbl.textContent = priorRaw > 0 ? 'مدوّر سابق (له)' : (priorRaw < 0 ? 'مدوّر سابق (عليه)' : 'مدوّر سابق');
      if (m1El) m1El.innerHTML = fmtSypHtml(Math.abs(priorRaw), 0);
      if (m2Lbl) m2Lbl.textContent = isOpen ? 'الفترة الجارية' : 'الفترة (مغلقة)';
      if (m2El) m2El.innerHTML = fmtSypHtml(curBase + curBonuses, 0);
      if (m3Lbl) m3Lbl.textContent = 'حسم ودفعات';
      if (m3El) m3El.innerHTML = fmtSypHtml(Math.max(0, curAbsDed + curPaidNet), 0);

      const fifoBox = document.getElementById('emp-d-fifo-box');
      if (fifoBox) {
        const pRange = (snap.cur_period_from && snap.cur_period_to)
          ? (snap.cur_period_from === snap.cur_period_to ? snap.cur_period_from : `${snap.cur_period_from} ← ${snap.cur_period_to}`)
          : '';
        if (pRange) {
          const badgeHtml = isOpen
            ? '<span class="emp-fifo-badge-open">قيد العمل</span>'
            : '<span class="badge badge-success">مغلقة ✓</span>';
          fifoBox.innerHTML = `
            <div class="emp-fifo-row">
              <span>📅 الفترة: <strong class="num">${escapeHtmlText(pRange)}</strong></span>
              ${badgeHtml}
            </div>`;
          fifoBox.classList.remove('hidden');
        } else {
          fifoBox.innerHTML = '';
          fifoBox.classList.add('hidden');
        }
      }

      const advRetBtn = document.getElementById('btn-emp-act-adv-ret');
      if (advRetBtn) advRetBtn.classList.toggle('is-disabled-hint', actualNet >= 0);

      // --- 2) Populate Standalone Statement View (Sequential with Explicit Virtual Current-Period Row) ---
      const model = buildEmpStatementDisplayModel(d);
      const stHero = document.getElementById('emp-st-hero');
      if (stHero) {
        const stLblEl = document.getElementById('emp-st-final-lbl');
        const stValEl = document.getElementById('emp-st-final');
        if (stLblEl) stLblEl.textContent = model.ending > 0 ? 'له' : (model.ending < 0 ? 'عليه (سلفة)' : 'خالص');
        if (stValEl) {
          stValEl.innerHTML = fmtSypHtml(Math.abs(model.ending), 0);
          stValEl.style.color = model.ending > 0 ? '#bbf7d0' : (model.ending < 0 ? '#fecaca' : '#ffffff');
        }
        const stOpEl = document.getElementById('emp-st-opening');
        const stCrEl = document.getElementById('emp-st-credit');
        const stDrEl = document.getElementById('emp-st-debit');
        if (stOpEl) stOpEl.innerHTML = fmtSypHtml(Math.abs(model.opening), 0);
        if (stCrEl) stCrEl.innerHTML = fmtSypHtml(model.totalCredit, 0);
        if (stDrEl) stDrEl.innerHTML = fmtSypHtml(model.totalDebit, 0);
        stHero.classList.remove('hidden');
      }

      const rows = empStmtSortOrder === 'desc' ? [...model.rowsAsc].reverse() : model.rowsAsc;

      renderCappedTableRows({
        tbodyId: 'emp-st-body',
        mobileFeedId: 'emp-st-mobile-feed',
        rows,
        colspan: 7,
        emptyText: 'لا توجد حركات في هذه الفترة',
        expandKey: 'emp_stmt',
        newestFirst: empStmtSortOrder === 'desc',
        renderRow: (r) => {
          const meta = EMP_TX_META[r.tx_type] || { label: r.tx_type, badge: 'badge-gray', ico: '•' };
          const sub = buildEmpTxSubDetails(r);
          const bal = Number(r.balance_syp || 0);
          const balDir = bal > 0 ? 'له' : (bal < 0 ? 'عليه' : '');
          const revBtn = r.can_reverse
            ? `<button type="button" class="btn-danger btn-sm" style="min-height:28px;padding:2px 8px;font-size:11.5px;" onclick="reverseEmployeeTx(${r.id}, '${escapeHtmlText(r.doc_no || '')}')">↩️ إلغاء</button>`
            : '<span class="text-xs text-muted">—</span>';
          return `
            <tr class="${r.is_virtual ? 'emp-virtual-row' : ''}">
              <td class="num text-xs">${r.is_virtual ? escapeHtmlText(r.tx_date) : formatDocDateTime(r.tx_date, r.created_at)}</td>
              <td><span class="badge ${meta.badge}">${meta.ico} ${meta.label}</span></td>
              <td>
                <div class="font-bold">${escapeHtmlText(r.notes || meta.label)}</div>
                ${sub ? `<div class="ps-ref-sub">${escapeHtmlText(sub)}</div>` : ''}
              </td>
              <td class="num font-bold" style="color:#15803d;">${Number(r.credit_syp || 0) > 0 ? fmt(r.credit_syp, 0) : '—'}</td>
              <td class="num font-bold" style="color:#b91c1c;">${Number(r.debit_syp || 0) > 0 ? fmt(r.debit_syp, 0) : '—'}</td>
              <td class="num font-bold">${fmt(Math.abs(bal), 0)} ${balDir}</td>
              <td style="text-align:center;">${revBtn}</td>
            </tr>`;
        },
        renderCard: (r) => {
          const meta = EMP_TX_META[r.tx_type] || { label: r.tx_type, badge: 'badge-gray', ico: '•' };
          const sub = buildEmpTxSubDetails(r);
          const isCr = ['wage_accrual', 'virtual_wage', 'bonus', 'advance_return'].includes(r.tx_type);
          const amt = isCr ? Number(r.credit_syp || r.amount_syp || 0) : Number(r.debit_syp || r.amount_syp || 0);
          const bal = Number(r.balance_syp || 0);
          const balDir = bal > 0 ? 'له' : (bal < 0 ? 'عليه' : 'خالص');
          const revBtn = r.can_reverse
            ? `<button type="button" class="btn-danger btn-sm" style="min-height:28px;padding:2px 9px;font-size:11.5px;" onclick="reverseEmployeeTx(${r.id}, '${escapeHtmlText(r.doc_no || '')}')">↩️ إلغاء</button>`
            : '';
          return `
            <div class="stmt-tx-card ${r.is_virtual ? 'is-virtual' : (isCr ? 'is-in' : 'is-out')}">
              <div class="stmt-tx-top">
                <div class="stmt-tx-main">
                  <div class="stmt-tx-title">${escapeHtmlText(r.notes || meta.label)}</div>
                  <div class="stmt-tx-meta">
                    <span class="badge ${meta.badge}" style="font-size:10.5px;">${meta.ico} ${meta.label}</span>
                    <span class="num">${r.is_virtual ? escapeHtmlText(r.tx_date) : formatDocDateTime(r.tx_date, r.created_at)}</span>
                  </div>
                  ${sub ? `<div class="ps-ref-sub">${escapeHtmlText(sub)}</div>` : ''}
                </div>
                <div class="stmt-tx-amt-col">
                  <div class="stmt-tx-amt ${isCr ? 'is-credit' : 'is-debit'}">${isCr ? '+' : '-'}${fmtSypHtml(amt, 0)}</div>
                  <div class="stmt-tx-bal">الرصيد: ${fmtSypHtml(Math.abs(bal), 0)} (${balDir})</div>
                </div>
              </div>
              ${revBtn ? `<div class="flex justify-between items-center mt-1" style="justify-content:flex-end;">${revBtn}</div>` : ''}
            </div>`;
        }
      });
    }

    function calcInclusiveDaysIso(fromIso, toIso) {
      if (!fromIso || !toIso) return 0;
      const p1 = String(fromIso).slice(0, 10).split('-').map(Number);
      const p2 = String(toIso).slice(0, 10).split('-').map(Number);
      const d1 = Date.UTC(p1[0], (p1[1] || 1) - 1, p1[2] || 1);
      const d2 = Date.UTC(p2[0], (p2[1] || 1) - 1, p2[2] || 1);
      if (!Number.isFinite(d1) || !Number.isFinite(d2) || d2 < d1) return 0;
      return Math.round((d2 - d1) / 86400000) + 1;
    }

    function getEmpPostedBalanceUpTo(cutoffIso) {
      const rows = Array.isArray(cachedEmployeeStmt?.rows) ? cachedEmployeeStmt.rows : [];
      const openBal = Number(cachedEmployeeStmt?.opening_syp || 0);
      let bal = openBal;
      for (const r of rows) {
        if (cutoffIso && String(r.tx_date || '') > cutoffIso) continue;
        bal += Number(r.credit_syp || 0) - Number(r.debit_syp || 0);
      }
      return Math.round(bal);
    }

    function updateEmpClosePreview() {
      const grossAmt = Math.round(parseFormattedNum(document.getElementById('emp-tx-amt')?.value));
      const days = Number(document.getElementById('emp-tx-wage-days')?.value || 0);
      const pTo = document.getElementById('emp-tx-pto')?.value || '';
      const today = getLocalIsoDate(new Date().toISOString());
      const wageDate = (pTo && pTo <= today) ? pTo : today;
      const cutoff = (pTo && pTo > wageDate) ? pTo : wageDate;

      const balBefore = getEmpPostedBalanceUpTo(cutoff);
      const preBal = balBefore + grossAmt;
      const applyRound = document.getElementById('emp-close-round-chk')?.checked !== false;
      const roundedIfOn = empRound1000(preBal);
      const rawDiff = roundedIfOn - preBal;
      const effAdj = applyRound ? rawDiff : 0;
      const netAfter = preBal + effAdj;
      const payAmt = Math.max(0, Math.round(parseFormattedNum(document.getElementById('emp-close-pay-amt')?.value)));
      const carryBal = netAfter - payAmt;

      empCloseState = { preBal, roundAdj: effAdj, roundedBal: netAfter, payAmt, carryBal, grossAmt, days };

      const fmtDir = (v) => v > 0 ? `${fmtSypText(v, 0)} (له)` : (v < 0 ? `${fmtSypText(Math.abs(v), 0)} (عليه)` : '0 ل.س (خالص)');

      const preEl = document.getElementById('emp-close-pre-val');
      if (preEl) preEl.textContent = fmtDir(preBal);

      const rRow = document.getElementById('emp-close-round-row');
      const rVal = document.getElementById('emp-close-round-val');
      if (rRow) rRow.classList.toggle('hidden', rawDiff === 0);
      if (rVal && rawDiff !== 0) {
        const s = rawDiff > 0 ? `+${fmt(rawDiff, 0)}` : `-${fmt(Math.abs(rawDiff), 0)}`;
        rVal.textContent = applyRound ? `${s} ل.س` : 'معطّل';
        rVal.style.color = applyRound ? (rawDiff > 0 ? '#15803d' : '#b45309') : 'var(--muted)';
      }

      const netLbl = document.getElementById('emp-close-net-lbl');
      const netEl = document.getElementById('emp-close-net-val');
      if (netLbl) netLbl.textContent = (rawDiff !== 0 && applyRound) ? 'الصافي بعد التقريب' : 'صافي الحساب';
      if (netEl) netEl.textContent = fmtDir(netAfter);

      const fillBtn = document.getElementById('btn-emp-close-fill-pay');
      if (fillBtn) {
        if (netAfter > 0) {
          fillBtn.textContent = `تعبئة الكامل (${fmt(netAfter, 0)})`;
          fillBtn.classList.remove('hidden');
        } else {
          fillBtn.classList.add('hidden');
        }
      }

      const carryEl = document.getElementById('emp-close-carry-val');
      if (carryEl) carryEl.textContent = fmtDir(carryBal);

      const laterEl = document.getElementById('emp-close-later-note');
      if (laterEl) {
        const laterRows = (cachedEmployeeStmt?.rows || []).filter(r => String(r.tx_date || '') > cutoff);
        if (laterRows.length > 0) {
          const laterNet = laterRows.reduce((s, r) => s + Number(r.credit_syp || 0) - Number(r.debit_syp || 0), 0);
          const liveAfterLater = carryBal + laterNet;
          const signTxt = laterNet >= 0 ? `+${fmt(laterNet, 0)}` : `-${fmt(Math.abs(laterNet), 0)}`;
          laterEl.textContent = `ℹ️ تنبيه: توجد (${laterRows.length}) حركات أحدث بعد ${cutoff} (صافيها ${signTxt} ل.س)، فيكون الرصيد الحي النهائي بعدها: ${fmtDir(liveAfterLater)}.`;
          laterEl.classList.remove('hidden');
        } else {
          laterEl.textContent = '';
          laterEl.classList.add('hidden');
        }
      }

      if (userProfile?.role === 'admin' && document.getElementById('emp-tx-type')?.value === 'wage_accrual') {
        document.getElementById('emp-tx-cash-branch-wrap')?.classList.toggle('hidden', payAmt <= 0);
      }
    }

    function fillEmpCloseFullPay() {
      const net = Number(empCloseState?.roundedBal || 0);
      if (net <= 0) return;
      const inp = document.getElementById('emp-close-pay-amt');
      if (inp) inp.value = formatNumForInput(net, 0);
      updateEmpClosePreview();
    }

    function onEmpClosePeriodDatesChange(presetPeriod = null) {
      if (!activeEmployeeObj) return;
      const emp = activeEmployeeObj;
      const pFrom = document.getElementById('emp-tx-pfrom')?.value || '';
      const pTo = document.getElementById('emp-tx-pto')?.value || '';
      const today = getLocalIsoDate(new Date().toISOString());
      const baseDays = Math.max(1, Number(emp.work_days_per_cycle || 30));
      const baseSal = Number(emp.base_salary_syp || 0);

      let effDays = baseDays;
      let effAmt = baseSal;

      if (presetPeriod && presetPeriod.period_from === pFrom && presetPeriod.period_to === pTo) {
        effDays = Number(presetPeriod.suggested_days || baseDays);
        effAmt = Number(presetPeriod.suggested_gross_syp || baseSal);
      } else if (pFrom && pTo && pFrom <= pTo) {
        const fullBnd = getEmpPeriodBoundsLocal(emp.pay_cycle, pFrom);
        const calDays = calcInclusiveDaysIso(pFrom, pTo);
        if (pFrom === fullBnd.from && pTo === fullBnd.to) {
          effDays = baseDays;
          effAmt = baseSal;
        } else if (calDays > 0) {
          effDays = Math.min(baseDays, calDays);
          effAmt = effDays >= baseDays ? baseSal : empRoundUp100((baseSal * effDays) / baseDays);
        }
      }

      const daysEl = document.getElementById('emp-tx-wage-days');
      const amtEl = document.getElementById('emp-tx-amt');
      const dateEl = document.getElementById('emp-tx-date');
      const notesEl = document.getElementById('emp-tx-notes');

      if (daysEl) daysEl.value = String(effDays);
      if (amtEl) amtEl.value = formatNumForInput(effAmt, 0);
      if (dateEl) dateEl.value = (pTo && pTo <= today) ? pTo : today;
      if (notesEl && pFrom && pTo) {
        const pTag = pFrom === pTo ? pFrom : `${pFrom} ← ${pTo}`;
        notesEl.value = `إغلاق حساب الفترة (${pTag})`;
      }
      updateEmpClosePreview();
    }

    function openEmployeeTxForm(txType, prefillPeriod = null) {
      if (!activeEmployeeObj || !['admin', 'branch'].includes(userProfile?.role)) return;
      const emp = activeEmployeeObj;
      const snap = cachedEmployeeStmt?.snapshot || {};
      const actualNet = Number(snap.actual_net_syp ?? cachedEmployeeStmt?.ending_syp ?? 0);
      const dispNet = Number(snap.display_net_syp ?? cachedEmployeeStmt?.ending_syp ?? 0);

      if (emp.is_active === false && !['payment', 'advance_return'].includes(txType)) {
        toast('العامل موقوف — يُسمح بدفعة للعامل أو استرداد مبلغ فقط', 'error');
        return;
      }
      if (txType === 'advance_return' && actualNet >= 0) {
        toast('لا يوجد مبلغ للاسترداد على هذا العامل', 'info');
        return;
      }

      pendingEmpTxReqId = null;
      document.getElementById('emp-tx-type').value = txType;

      document.querySelectorAll('#emp-quick-actions .emp-act-btn').forEach(b => {
        b.classList.toggle('is-active', b.dataset.etype === txType);
      });

      const titles = {
        wage_accrual:   '✅ إغلاق حساب العامل',
        payment:        '💵 دفعة للعامل',
        absence:        '🚫 غياب',
        bonus:          '🎁 مكافأة / إضافي',
        deduction:      '✂️ خصم',
        advance_return: '↩️ استرداد مبلغ'
      };
      document.getElementById('emp-tx-title').textContent = titles[txType] || 'حركة عامل';

      const today = getLocalIsoDate(new Date().toISOString());
      const isBranchLockDate = userProfile?.role === 'branch' && txType !== 'wage_accrual';
      const dateEl = document.getElementById('emp-tx-date');
      if (dateEl) {
        dateEl.value = today;
        dateEl.max = today;
        if (isBranchLockDate) {
          dateEl.min = today;
          dateEl.readOnly = true;
          dateEl.title = 'التسجيل لنقطة البيع محصور بتاريخ اليوم الحالي فقط';
        } else {
          dateEl.removeAttribute('min');
          dateEl.readOnly = false;
          dateEl.title = '';
        }
      }

      const isCloseAcct = txType === 'wage_accrual';
      document.getElementById('emp-tx-period-wrap').classList.toggle('hidden', !isCloseAcct);
      document.getElementById('emp-tx-amt-date-wrap')?.classList.toggle('hidden', isCloseAcct);
      document.getElementById('emp-tx-abs-wrap').classList.toggle('hidden', txType !== 'absence');
      document.getElementById('emp-tx-bonus-wrap').classList.toggle('hidden', txType !== 'bonus');

      const submitBtn = document.getElementById('btn-emp-tx-submit');
      if (submitBtn) submitBtn.textContent = isCloseAcct ? '✅ إغلاق حساب العامل' : '✅ حفظ وترحيل';

      const showCashBr = userProfile?.role === 'admin' && ['payment', 'advance_return'].includes(txType);
      const cbWrap = document.getElementById('emp-tx-cash-branch-wrap');
      const cbSel = document.getElementById('emp-tx-cash-branch');
      if (cbWrap) cbWrap.classList.toggle('hidden', !showCashBr);
      if (cbSel && emp.branch_id) {
        if ([...cbSel.options].some(o => o.value === String(emp.branch_id))) cbSel.value = String(emp.branch_id);
      }

      const payTarget = dispNet > 0 ? dispNet : (actualNet > 0 ? actualNet : 0);
      const fillBtn = document.getElementById('btn-emp-fill-bal');
      if (fillBtn) {
        if (txType === 'payment' && payTarget > 0) {
          fillBtn.textContent = `تعبئة المتبقي (${fmt(payTarget, 0)})`;
          fillBtn.classList.remove('hidden');
        } else if (txType === 'advance_return' && actualNet < 0) {
          fillBtn.textContent = `تعبئة المبلغ (${fmt(Math.abs(actualNet), 0)})`;
          fillBtn.classList.remove('hidden');
        } else {
          fillBtn.classList.add('hidden');
        }
      }

      const notesEl = document.getElementById('emp-tx-notes');
      const notesLbl = document.getElementById('emp-tx-notes-lbl');
      const qWrap = document.getElementById('emp-tx-qnotes');
      if (notesEl) notesEl.value = '';
      if (qWrap) { qWrap.innerHTML = ''; qWrap.classList.add('hidden'); }

      if (txType === 'wage_accrual') {
        document.getElementById('emp-tx-unit-kind').value = 'day';
        const payInp = document.getElementById('emp-close-pay-amt');
        if (payInp) payInp.value = '';
        const rChk = document.getElementById('emp-close-round-chk');
        if (rChk) rChk.checked = true;

        const unclosedList = Array.isArray(snap.unclosed_periods) ? snap.unclosed_periods : [];
        const targetP = prefillPeriod || (unclosedList.length > 0 ? unclosedList[0] : null);
        const pFromEl = document.getElementById('emp-tx-pfrom');
        const pToEl = document.getElementById('emp-tx-pto');
        if (pFromEl) pFromEl.max = today;

        if (targetP) {
          pFromEl.value = targetP.period_from;
          pToEl.value = targetP.period_to;
          onEmpClosePeriodDatesChange(targetP);
        } else {
          const bnd = getEmpPeriodBoundsLocal(emp.pay_cycle, today);
          const effFrom = (emp.hire_date && emp.hire_date > bnd.from && emp.hire_date <= bnd.to)
            ? emp.hire_date
            : bnd.from;
          pFromEl.value = effFrom;
          pToEl.value = bnd.to;
          onEmpClosePeriodDatesChange(null);
        }
        if (notesLbl) notesLbl.innerHTML = 'البيان';
      } else if (txType === 'absence') {
        applyEmpAbsencePreset('day', 1);
        if (notesLbl) notesLbl.innerHTML = 'البيان';
        if (notesEl) notesEl.value = 'غياب عن العمل';
      } else if (txType === 'bonus') {
        setEmpBonusMode('fixed');
        document.getElementById('emp-tx-amt').value = '';
        if (notesLbl) notesLbl.innerHTML = 'السبب <span class="v108-req-badge">إلزامي</span>';
        if (notesEl) notesEl.placeholder = 'سبب المكافأة...';
      } else if (txType === 'deduction') {
        document.getElementById('emp-tx-unit-kind').value = 'fixed';
        document.getElementById('emp-tx-amt').value = '';
        if (notesLbl) notesLbl.innerHTML = 'السبب <span class="v108-req-badge">إلزامي</span>';
        if (notesEl) notesEl.placeholder = 'سبب الخصم...';
      } else if (txType === 'payment') {
        document.getElementById('emp-tx-unit-kind').value = 'fixed';
        document.getElementById('emp-tx-amt').value = '';
        if (notesLbl) notesLbl.innerHTML = 'البيان';
        if (notesEl) notesEl.placeholder = 'دفعة للعامل...';
        if (qWrap) {
          const chips = ['دفعة للعامل', 'سلفة نقدية', 'دفعة من الأجر'];
          qWrap.innerHTML = chips.map(txt =>
            `<button type="button" class="v108-qnote-chip" onclick="document.getElementById('emp-tx-notes').value='${txt}'">${txt}</button>`
          ).join('');
          qWrap.classList.remove('hidden');
        }
      } else if (txType === 'advance_return') {
        document.getElementById('emp-tx-unit-kind').value = 'fixed';
        document.getElementById('emp-tx-amt').value = '';
        if (notesLbl) notesLbl.innerHTML = 'البيان';
        if (notesEl) notesEl.value = 'استرداد مبلغ';
      }

      const card = document.getElementById('emp-tx-form-card');
      if (card) {
        card.classList.remove('hidden');
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function closeEmployeeTxForm() {
      document.getElementById('emp-tx-form-card')?.classList.add('hidden');
      document.querySelectorAll('#emp-quick-actions .emp-act-btn').forEach(b => b.classList.remove('is-active'));
      pendingEmpTxReqId = null;
    }

    function applyEmpAbsencePreset(unit, qty) {
      document.getElementById('emp-tx-abs-unit').value = unit;
      document.getElementById('emp-tx-abs-qty').value = String(qty);
      document.getElementById('emp-tx-unit-kind').value = unit;
      recalcEmpAbsenceAmount();
    }

    function recalcEmpAbsenceAmount() {
      if (!activeEmployeeObj) return;
      const unit = document.getElementById('emp-tx-abs-unit')?.value || 'day';
      const qty = Math.max(0, Number(document.getElementById('emp-tx-abs-qty')?.value || 0));
      document.getElementById('emp-tx-unit-kind').value = unit;
      const lbl = document.getElementById('emp-tx-abs-qty-lbl');
      if (lbl) lbl.textContent = unit === 'hour' ? 'الساعات' : 'الأيام';
      const exactDaily = Number(activeEmployeeObj.daily_rate_exact || (Number(activeEmployeeObj.base_salary_syp || 0) / Math.max(1, Number(activeEmployeeObj.work_days_per_cycle || 30))));
      const exactHourly = Number(activeEmployeeObj.hourly_rate_exact || (exactDaily / Math.max(1, Number(activeEmployeeObj.work_hours_per_day || 8))));
      const rawVal = qty * (unit === 'hour' ? exactHourly : exactDaily);
      const calc = rawVal > 0 ? empRoundDown100(rawVal) : 0;
      document.getElementById('emp-tx-amt').value = calc > 0 ? formatNumForInput(calc, 0) : '';
    }

    function setEmpBonusMode(mode) {
      empTxBonusMode = mode === 'hour' ? 'hour' : 'fixed';
      document.getElementById('emp-tx-unit-kind').value = empTxBonusMode;
      document.getElementById('btn-emp-bonus-fixed')?.classList.toggle('is-active', empTxBonusMode === 'fixed');
      document.getElementById('btn-emp-bonus-hours')?.classList.toggle('is-active', empTxBonusMode === 'hour');
      document.getElementById('emp-tx-bonus-hours-wrap')?.classList.toggle('hidden', empTxBonusMode !== 'hour');
      if (empTxBonusMode === 'hour') recalcEmpBonusAmount();
    }

    function recalcEmpBonusAmount() {
      if (!activeEmployeeObj || empTxBonusMode !== 'hour') return;
      const hrs = Math.max(0, Number(document.getElementById('emp-tx-bonus-hours')?.value || 0));
      const exactDaily = Number(activeEmployeeObj.daily_rate_exact || (Number(activeEmployeeObj.base_salary_syp || 0) / Math.max(1, Number(activeEmployeeObj.work_days_per_cycle || 30))));
      const exactHourly = Number(activeEmployeeObj.hourly_rate_exact || (exactDaily / Math.max(1, Number(activeEmployeeObj.work_hours_per_day || 8))));
      const calc = hrs > 0 ? empRoundUp100(hrs * exactHourly) : 0;
      document.getElementById('emp-tx-amt').value = calc > 0 ? formatNumForInput(calc, 0) : '';
    }

    function fillEmpTxFullBalance() {
      const snap = cachedEmployeeStmt?.snapshot || {};
      const actualNet = Number(snap.actual_net_syp ?? cachedEmployeeStmt?.ending_syp ?? 0);
      const dispNet = Number(snap.display_net_syp ?? cachedEmployeeStmt?.ending_syp ?? 0);
      const txType = document.getElementById('emp-tx-type')?.value || '';

      if (txType === 'payment') {
        const target = dispNet > 0 ? dispNet : (actualNet > 0 ? actualNet : 0);
        if (target > 0) {
          document.getElementById('emp-tx-amt').value = formatNumForInput(target, 0);
        }
      } else if (txType === 'advance_return' && actualNet < 0) {
        document.getElementById('emp-tx-amt').value = formatNumForInput(Math.abs(actualNet), 0);
      }
    }

    async function submitEmployeeTx() {
      if (empTxLock || !activeEmployeeId) return;
      const txType = document.getElementById('emp-tx-type')?.value || '';

      // --- 1) إغلاق حساب العامل الموحّد (إغلاق الفترة + تقريب 1,000 + دفعة نقدية اختيارية) ---
      if (txType === 'wage_accrual') {
        const pFrom = document.getElementById('emp-tx-pfrom')?.value || '';
        const pTo = document.getElementById('emp-tx-pto')?.value || '';
        const todayChk = getLocalIsoDate(new Date().toISOString());
        if (!pFrom || !pTo) { toast('يرجى تحديد تاريخ البداية والنهاية', 'error'); return; }
        if (pFrom > todayChk) { toast('لا يُسمح بإغلاق فترة عمل مستقبلية لم تبدأ بعد', 'error'); return; }
        if (pFrom > pTo) { toast('تاريخ البداية لا يمكن أن يكون أحدث من تاريخ النهاية', 'error'); return; }

        const curNotesBefore = (document.getElementById('emp-tx-notes')?.value || '').trim();
        onEmpClosePeriodDatesChange(null);
        if (curNotesBefore) document.getElementById('emp-tx-notes').value = curNotesBefore;

        const grossAmt = Math.round(parseFormattedNum(document.getElementById('emp-tx-amt')?.value));
        const qtyDays = Number(document.getElementById('emp-tx-wage-days')?.value || 0) || null;
        const payAmt = Math.max(0, Math.round(parseFormattedNum(document.getElementById('emp-close-pay-amt')?.value)));
        const applyRound = document.getElementById('emp-close-round-chk')?.checked !== false;
        const notes = (document.getElementById('emp-tx-notes')?.value || '').trim();

        let cashBranchId = null;
        if (payAmt > 0 && userProfile?.role === 'admin') {
          cashBranchId = Number(document.getElementById('emp-tx-cash-branch')?.value || 0) || null;
          if (!cashBranchId) { toast('يرجى اختيار الصندوق للدفعة النقدية', 'error'); return; }
        }

        const rangeTxt = pFrom === pTo ? pFrom : `${pFrom} ← ${pTo}`;
        const fmtD = (v) => v > 0 ? `${fmtSypText(v, 0)} (له)` : (v < 0 ? `${fmtSypText(Math.abs(v), 0)} (عليه)` : '0 ل.س (خالص)');
        const msgParts = [
          `إغلاق حساب «${activeEmployeeObj?.full_name || ''}» عن الفترة (${rangeTxt})`,
          empCloseState.roundAdj !== 0 ? `فارق التقريب: ${empCloseState.roundAdj > 0 ? '+' : '-'}${fmt(Math.abs(empCloseState.roundAdj), 0)} ل.س` : '',
          payAmt > 0 ? `الدفعة النقدية الآن: ${fmtSypText(payAmt, 0)}` : '',
          `الرصيد المدوّر القادم: ${fmtD(empCloseState.carryBal)}`
        ].filter(Boolean).join('\n');

        const ok = await openAppDialog({
          title: 'تأكيد إغلاق حساب العامل',
          message: msgParts,
          okText: 'موافق، إغلاق الحساب',
          okClass: 'btn-primary'
        });
        if (!ok) return;

        if (!pendingEmpTxReqId) pendingEmpTxReqId = genClientReqId();
        const btn = document.getElementById('btn-emp-tx-submit');
        empTxLock = true;
        if (btn) { btn.disabled = true; btn.textContent = 'جاري الإغلاق...'; }

        try {
          const { error } = await sb.rpc('rpc_close_employee_period', {
            p_employee_id: activeEmployeeId,
            p_period_from: pFrom,
            p_period_to: pTo,
            p_amount_syp: grossAmt,
            p_qty_units: qtyDays,
            p_pay_amount_syp: payAmt,
            p_cash_branch_id: cashBranchId,
            p_notes: notes,
            p_apply_rounding: applyRound,
            p_client_request_id: pendingEmpTxReqId
          });
          if (error) { toast('خطأ في الإغلاق: ' + error.message, 'error'); return; }

          pendingEmpTxReqId = null;
          toast(payAmt > 0 ? 'تم إغلاق الحساب وترحيل الدفعة النقدية بنجاح' : 'تم إغلاق حساب العامل بنجاح', 'success');
          closeEmployeeTxForm();
          if (payAmt > 0) await refreshPartialData({ cash: true });
          await fetchEmployeeStatement();
          fetchEmployeesSummary();
        } catch (err) {
          toast('خطأ في الاتصال: ' + (err?.message || err), 'error');
        } finally {
          empTxLock = false;
          if (btn) { btn.disabled = false; btn.textContent = '✅ إغلاق حساب العامل'; }
        }
        return;
      }

      // --- 2) باقي الحركات (دفعة صافية بلا تقريب، غياب، مكافأة، خصم، استرداد مبلغ) ---
      const amt = Math.round(parseFormattedNum(document.getElementById('emp-tx-amt')?.value));
      const txDate = document.getElementById('emp-tx-date')?.value || getLocalIsoDate(new Date().toISOString());
      const notes = (document.getElementById('emp-tx-notes')?.value || '').trim();
      const unitKind = document.getElementById('emp-tx-unit-kind')?.value || 'fixed';

      if (amt <= 0) { toast('يرجى إدخال مبلغ صحيح', 'error'); return; }
      if (['deduction', 'bonus'].includes(txType) && notes.length < 3) {
        toast('يرجى كتابة السبب', 'error');
        document.getElementById('emp-tx-notes')?.focus();
        return;
      }

      let qtyUnits = null;
      let cashBranchId = null;

      if (txType === 'absence') {
        qtyUnits = Number(document.getElementById('emp-tx-abs-qty')?.value || 0) || null;
      } else if (txType === 'bonus' && empTxBonusMode === 'hour') {
        qtyUnits = Number(document.getElementById('emp-tx-bonus-hours')?.value || 0) || null;
      } else if (['payment', 'advance_return'].includes(txType)) {
        if (userProfile?.role === 'admin') {
          cashBranchId = Number(document.getElementById('emp-tx-cash-branch')?.value || 0) || null;
          if (!cashBranchId) { toast('يرجى اختيار الصندوق', 'error'); return; }
        }
      }

      if (!pendingEmpTxReqId) pendingEmpTxReqId = genClientReqId();
      const btn = document.getElementById('btn-emp-tx-submit');
      empTxLock = true;
      if (btn) { btn.disabled = true; btn.textContent = 'جاري الترحيل...'; }

      try {
        const { error } = await sb.rpc('rpc_post_employee_tx', {
          p_employee_id: activeEmployeeId,
          p_tx_type: txType,
          p_amount_syp: amt,
          p_tx_date: txDate,
          p_notes: notes,
          p_qty_units: qtyUnits,
          p_unit_kind: unitKind,
          p_period_from: null,
          p_period_to: null,
          p_cash_branch_id: cashBranchId,
          p_client_request_id: pendingEmpTxReqId,
          p_rounding_adj_syp: 0
        });
        if (error) { toast('خطأ في الترحيل: ' + error.message, 'error'); return; }

        pendingEmpTxReqId = null;
        const meta = EMP_TX_META[txType] || { label: 'الحركة' };
        toast(`تم تسجيل (${meta.label})`, 'success');
        closeEmployeeTxForm();
        const affectsCash = ['payment', 'advance_return'].includes(txType);
        if (affectsCash) await refreshPartialData({ cash: true });
        await fetchEmployeeStatement();
        fetchEmployeesSummary();
      } catch (err) {
        toast('خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        empTxLock = false;
        if (btn) { btn.disabled = false; btn.textContent = '✅ حفظ وترحيل'; }
      }
    }

    async function reverseEmployeeTx(txId, docNo = '') {
      const isAdmin = userProfile?.role === 'admin';
      const promptMsg = isAdmin
        ? `إلغاء حركة العامل (${docNo || '#' + txId}):`
        : `إلغاء حركة اليوم (${docNo || '#' + txId}):`;
      const res = await uiPromptReversal(promptMsg, isAdmin ? 'إلغاء حركة عامل' : 'إلغاء حركة اليوم');
      if (!res) return;
      const reason = (typeof res === 'string' ? res : res.reason || '').trim();
      const revDate = isAdmin ? (typeof res === 'string' ? null : (res.date || null)) : null;

      const { error } = await sb.rpc('rpc_reverse_employee_tx', {
        p_tx_id: Number(txId),
        p_reason: reason,
        p_reversal_date: revDate
      });
      if (error) { toast('خطأ في الإلغاء: ' + error.message, 'error'); return; }

      toast('تم إلغاء الحركة', 'success');
      await refreshPartialData({ cash: true });
      await fetchEmployeeStatement();
      fetchEmployeesSummary();
    }

    function exportEmployeesSummaryPdf() {
      const d = cachedEmployeesSummary;
      if (!d || !Array.isArray(d.rows) || !d.rows.length) {
        toast('لا يوجد عمال للتصدير', 'info');
        return;
      }
      const q = normalizeSmartSearch(document.getElementById('emp-search')?.value || '');
      const rows = d.rows.filter(r => !q || normalizeSmartSearch(`${r.full_name} ${r.phone} ${r.job_title} ${r.branch_name}`).includes(q));
      if (!rows.length) { toast('لا توجد نتائج مطابقة', 'info'); return; }

      const isAdmin = userProfile?.role === 'admin';
      const brVal = isAdmin ? (document.getElementById('emp-branch-filter')?.value || 'all') : String(userProfile?.branch_id || '');
      const showBr = isAdmin && brVal === 'all';
      const scopeName = showBr ? 'كافة الفروع' : getBranchName(Number(brVal));

      const getNet = (r) => Number(r.display_net_syp ?? r.actual_net_syp ?? r.net_payable_syp ?? 0);
      const dueSum = rows.reduce((s, r) => s + (getNet(r) > 0 ? getNet(r) : 0), 0);
      const advSum = rows.reduce((s, r) => s + (getNet(r) < 0 ? Math.abs(getNet(r)) : 0), 0);

      const rowsHtml = rows.map((r, i) => {
        const net = getNet(r);
        const dirTxt = net > 0 ? 'له' : (net < 0 ? 'عليه' : 'خالص');
        return `
          <tr>
            <td class="center num">${i + 1}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(r.full_name)}${r.is_active ? '' : ' (موقوف)'}</td>
            ${showBr ? `<td>${escapeHtmlText(r.branch_name || '')}</td>` : ''}
            <td>${EMP_CYCLE_LABELS[r.pay_cycle] || r.pay_cycle}</td>
            <td class="num">${fmt(r.base_salary_syp, 0)}</td>
            <td class="num bold">${fmt(Math.abs(net), 0)} ${dirTxt}</td>
            <td style="width:95px;"></td>
          </tr>`;
      }).join('');

      const headers = showBr
        ? ['#', 'العامل', 'الفرع', 'الدورية', 'الأجر', 'الرصيد الحالي', 'التوقيع']
        : ['#', 'العامل', 'الدورية', 'الأجر', 'الرصيد الحالي', 'التوقيع'];

      openStyledPrintPdf({
        reportTitle: 'كشف أرصدة وأجور العمال',
        branchId: showBr ? null : Number(brVal),
        metaItems: [
          { label: 'النطاق', value: scopeName },
          { label: 'العدد', value: fmt(rows.length, 0) },
          { label: 'العملة', value: 'ل.س' }
        ],
        summaryBoxes: [
          { label: 'مستحق للعمال', value: fmtSypText(dueSum, 0), accent: true },
          { label: 'سلف على العمال', value: fmtSypText(advSum, 0) },
          { label: 'الصافي', value: fmtSypText(dueSum - advSum, 0) }
        ],
        headers,
        rowsHtml,
        footerNote: getCompanyName(),
        signatureLabels: ['مسؤول الفرع', 'الإدارة المالية']
      });
    }

    function exportEmployeeStatementPdf() {
      if (!cachedEmployeeStmt || !cachedEmployeeStmt.employee) {
        toast('اختر عاملاً أولاً', 'info');
        return;
      }
      const d = cachedEmployeeStmt;
      const emp = d.employee;
      const model = buildEmpStatementDisplayModel(d);
      const dateFrom = document.getElementById('emp-st-from')?.value || 'البداية';
      const dateTo = document.getElementById('emp-st-to')?.value || getLocalIsoDate(new Date().toISOString());
      const rows = empStmtSortOrder === 'desc' ? [...model.rowsAsc].reverse() : model.rowsAsc;

      const dispNet = model.ending;
      const dispDir = dispNet > 0 ? 'له' : (dispNet < 0 ? 'عليه' : 'خالص');
      const openBal = model.opening;
      const openDir = openBal > 0 ? 'له' : (openBal < 0 ? 'عليه' : '');

      const openingRowHtml = openBal !== 0 ? `
        <tr class="row-opening">
          <td class="num">—</td>
          <td>رصيد سابق</td>
          <td style="text-align:right;">مدوّر من السابق</td>
          <td class="num">${openBal > 0 ? fmt(openBal, 0) : '—'}</td>
          <td class="num">${openBal < 0 ? fmt(Math.abs(openBal), 0) : '—'}</td>
          <td class="num bold">${fmt(Math.abs(openBal), 0)} ${openDir}</td>
        </tr>` : '';

      const bodyRowsHtml = rows.map(r => {
        const meta = EMP_TX_META[r.tx_type] || { label: r.tx_type };
        const sub = buildEmpTxSubDetails(r);
        const bal = Number(r.balance_syp || 0);
        const bDir = bal > 0 ? 'له' : (bal < 0 ? 'عليه' : '');
        return `
          <tr class="${r.is_virtual ? 'row-opening' : ''}">
            <td class="num">${escapeHtmlText(String(r.tx_date || ''))}</td>
            <td>${escapeHtmlText(meta.label)}</td>
            <td style="text-align:right;">
              <div class="bold">${escapeHtmlText(r.notes || meta.label)}</div>
              ${sub ? `<div class="ps-pdf-ref-sub">${escapeHtmlText(sub)}</div>` : ''}
            </td>
            <td class="num">${Number(r.credit_syp || 0) > 0 ? fmt(r.credit_syp, 0) : '—'}</td>
            <td class="num">${Number(r.debit_syp || 0) > 0 ? fmt(r.debit_syp, 0) : '—'}</td>
            <td class="num bold">${fmt(Math.abs(bal), 0)} ${bDir}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="6" class="center">لا توجد حركات</td></tr>`;

      const totCrAll = model.totalCredit + (openBal > 0 ? openBal : 0);
      const totDrAll = model.totalDebit + (openBal < 0 ? Math.abs(openBal) : 0);
      const totalsRowHtml = `
        <tr class="row-totals">
          <td colspan="3" style="text-align:right;" class="bold">المجموع والصافي</td>
          <td class="num bold">${fmt(totCrAll, 0)}</td>
          <td class="num bold">${fmt(totDrAll, 0)}</td>
          <td class="num bold">${fmt(Math.abs(dispNet), 0)} ${dispDir}</td>
        </tr>`;

      openStyledPrintPdf({
        reportTitle: `كشف حساب عامل — ${emp.full_name}`,
        branchId: Number(emp.branch_id) || null,
        metaItems: [
          { label: 'العامل', value: emp.full_name },
          { label: 'الفرع', value: emp.branch_name || getBranchName(emp.branch_id) },
          { label: 'الأجر', value: `${fmtSypText(emp.base_salary_syp, 0)} (${EMP_CYCLE_LABELS[emp.pay_cycle] || ''} • ${emp.work_days_per_cycle}ي × ${emp.work_hours_per_day}س)` },
          { label: 'الفترة', value: `${dateFrom} ← ${dateTo}` }
        ],
        summaryBoxes: [
          { label: 'له (+)', value: fmtSypText(totCrAll, 0) },
          { label: 'عليه (-)', value: fmtSypText(totDrAll, 0) },
          { label: 'الصافي', value: `${fmtSypText(Math.abs(dispNet), 0)} (${dispDir})`, accent: true }
        ],
        headers: ['التاريخ', 'النوع', 'البيان', 'له (ل.س)', 'عليه (ل.س)', 'الرصيد (ل.س)'],
        rowsHtml: openingRowHtml + bodyRowsHtml + totalsRowHtml,
        footerNote: getCompanyName(),
        preferFooterNote: true,
        signatureLabels: ['مسؤول الفرع', `توقيع العامل: ${emp.full_name}`]
      });
    }
