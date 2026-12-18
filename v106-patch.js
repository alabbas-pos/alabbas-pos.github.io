// POS SMART v106 Patch — Invoice Today Reversal, 4-Tier Advances Cross-Currency FX, Branch Account Permissions, Smart Payment Guard
(function () {
  'use strict';

  const V106_BLOCKED_ROLES = new Set([
    'cash_usd', 'cash_syp', 'cash_in_transit', 'inventory', 'stock_in_transit',
    'ar_control', 'ap_control', 'interbranch', 'sales', 'sales_return',
    'sales_discount', 'cogs', 'income_summary', 'accum_depr', 'retained_earnings',
    'stock_gain', 'stock_loss', 'fx_gain', 'fx_loss', 'depreciation_expense'
  ]);

  let v106Installed = false;
  let v106AccFxAnchor = 'rate'; // 'rate' | 'target'
  let v106VchLock = false;
  let v106PendingReqId = null;
  let v106HydratingAccounts = false;
  let origExportActiveInvoicePdf = null;
  let origOpenInvoiceDetailModal = null;
  let origOpenVoucherKindForm = null;
  let origOnVoucherModeChange = null;
  let origOnVoucherTypeChange = null;
  let origSubmitVoucher = null;
  let origRefreshAllData = null;
  let origRecalcInvoiceTotals = null;
  let origPostInvoice = null;
  let origOnInvoiceTypeChange = null;
  let origOnInvoiceCurrencyChange = null;

  function getState() { return typeof state !== 'undefined' ? state : null; }
  function getSb() { return typeof sb !== 'undefined' ? sb : null; }
  function getProfile() { return typeof userProfile !== 'undefined' ? userProfile : null; }
  function getActiveInv() { return typeof activeDetailInvoice !== 'undefined' ? activeDetailInvoice : null; }
  function getInvLinesArr() { return typeof invLines !== 'undefined' && Array.isArray(invLines) ? invLines : []; }

  function esc(str) {
    if (typeof escapeHtmlText === 'function') return escapeHtmlText(str);
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtNum(val, dec) {
    if (typeof fmt === 'function') return fmt(val, dec);
    const n = Number(val || 0);
    return Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: dec ?? 2 }) : '0';
  }

  function parseNum(val) {
    if (typeof parseFormattedNum === 'function') return parseFormattedNum(val);
    const clean = String(val ?? '').replace(/,/g, '').trim();
    const n = Number(clean);
    return Number.isFinite(n) ? n : 0;
  }

  function fmtInput(val, dec) {
    if (typeof formatNumForInput === 'function') return formatNumForInput(val, dec);
    const n = Number(val || 0);
    if (!Number.isFinite(n) || n <= 0) return '';
    return dec === 0 ? String(Math.round(n)) : String(Number(n.toFixed(dec)));
  }

  function getSyriaTodayIso() {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Damascus',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      const y = parts.find(p => p.type === 'year')?.value;
      const m = parts.find(p => p.type === 'month')?.value;
      const d = parts.find(p => p.type === 'day')?.value;
      if (y && m && d) return `${y}-${m}-${d}`;
    } catch (_) {}
    if (typeof getLocalIsoDate === 'function') return getLocalIsoDate(new Date().toISOString());
    return new Date().toISOString().slice(0, 10);
  }

  function getOfficialRate() {
    const st = getState();
    return Math.max(1, Number(st?.settings?.exchange_rate || 15000));
  }

  function genReqId() {
    if (typeof genClientReqId === 'function') return genClientReqId();
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function getBranchLabel(brId) {
    if (typeof getBranchName === 'function') return getBranchName(brId);
    const st = getState();
    const b = (st?.branches || []).find(x => Number(x.id) === Number(brId));
    return b ? b.name : `#${brId}`;
  }

  function isBranchAllowedForAccount(acc, branchId) {
    if (!acc) return false;
    const ids = acc.allowed_branch_ids;
    if (!Array.isArray(ids) || ids.length === 0) return true;
    const bid = Number(branchId || 0);
    if (!bid) return false;
    return ids.map(Number).includes(bid);
  }

  function injectV106Styles() {
    if (document.getElementById('v106-patch-styles')) return;
    const style = document.createElement('style');
    style.id = 'v106-patch-styles';
    style.textContent = `
      /* Hide Exact Cash quick-fill button to prevent accidental full payment */
      #btn-inv-exact-cash {
        display: none !important;
      }
      .v106-pay-check {
        margin-bottom: 10px;
        padding: 9px 12px;
        border-radius: 11px;
        font-size: 12.5px;
        font-weight: 700;
        line-height: 1.55;
        border: 1.5px solid transparent;
      }
      .v106-pay-check.is-ok {
        background: #ecfdf5;
        color: #166534;
        border-color: #86efac;
      }
      .v106-pay-check.is-warn {
        background: #fffbeb;
        color: #92400e;
        border-color: #fcd34d;
      }
      .v106-pay-check.is-credit {
        background: #eff6ff;
        color: #1e40af;
        border-color: #93c5fd;
      }
      .v106-pay-check.is-danger {
        background: #fef2f2;
        color: #991b1b;
        border-color: #fca5a5;
      }
      body.dark-mode .v106-pay-check.is-ok {
        background: rgba(22, 163, 74, 0.18);
        color: #86efac;
        border-color: rgba(74, 222, 128, 0.4);
      }
      body.dark-mode .v106-pay-check.is-warn {
        background: rgba(217, 119, 6, 0.2);
        color: #fde68a;
        border-color: rgba(251, 191, 36, 0.42);
      }
      body.dark-mode .v106-pay-check.is-credit {
        background: rgba(37, 99, 235, 0.2);
        color: #bfdbfe;
        border-color: rgba(96, 165, 250, 0.42);
      }
      body.dark-mode .v106-pay-check.is-danger {
        background: rgba(185, 28, 28, 0.22);
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.45);
      }
      .v106-box {
        background: #f0fdfa;
        border: 1.5px solid #99f6e4;
        border-radius: 12px;
        padding: 11px 12px;
        margin-bottom: 10px;
      }
      body.dark-mode .v106-box {
        background: rgba(15, 118, 110, 0.14);
        border-color: rgba(45, 212, 191, 0.35);
      }
      .v106-box-title {
        font-size: 13px;
        font-weight: 800;
        color: #0f766e;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }
      body.dark-mode .v106-box-title { color: #5eead4; }
      .v106-br-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(135px, 1fr));
        gap: 6px;
        margin-top: 6px;
      }
      .v106-br-item {
        display: flex;
        align-items: center;
        gap: 6px;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        padding: 6px 8px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        margin: 0 !important;
      }
      body.dark-mode .v106-br-item {
        background: #0f172a;
        border-color: #334155;
        color: #e2e8f0;
      }
      .v106-br-item input[type="checkbox"] {
        width: 16px !important;
        height: 16px !important;
        min-height: auto !important;
        accent-color: #0f766e;
        flex-shrink: 0;
      }
      .v106-curr-pill {
        display: inline-flex;
        align-items: center;
        padding: 1px 6px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 800;
        margin-right: 4px;
        border: 1px solid transparent;
        vertical-align: middle;
      }
      .v106-curr-usd {
        background: #dcfce7;
        color: #166534;
        border-color: #86efac;
      }
      .v106-curr-syp {
        background: #e0f2fe;
        color: #075985;
        border-color: #7dd3fc;
      }
      body.dark-mode .v106-curr-usd {
        background: rgba(22, 163, 74, 0.22);
        color: #86efac;
        border-color: rgba(74, 222, 128, 0.45);
      }
      body.dark-mode .v106-curr-syp {
        background: rgba(14, 165, 233, 0.22);
        color: #7dd3fc;
        border-color: rgba(56, 189, 248, 0.45);
      }
      .v106-fx-summary {
        margin-top: 8px;
        padding: 8px 10px;
        border-radius: 9px;
        background: #ffffff;
        border: 1px solid #cce7df;
        font-size: 12.5px;
        line-height: 1.6;
      }
      body.dark-mode .v106-fx-summary {
        background: #0b1620;
        border-color: #244643;
      }
      .v106-fx-warn {
        margin-top: 6px;
        padding: 7px 10px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 700;
      }
      .v106-fx-warn.danger {
        background: #fef2f2;
        color: #991b1b;
        border: 1px solid #fca5a5;
      }
      .v106-fx-warn.warn {
        background: #fffbeb;
        color: #92400e;
        border: 1px solid #fcd34d;
      }
      body.dark-mode .v106-fx-warn.danger {
        background: rgba(185, 28, 28, 0.22);
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.45);
      }
      body.dark-mode .v106-fx-warn.warn {
        background: rgba(217, 119, 6, 0.22);
        color: #fde68a;
        border-color: rgba(251, 191, 36, 0.45);
      }
      .v106-mini-link {
        background: transparent !important;
        border: none !important;
        color: #0284c7 !important;
        font-size: 11.5px !important;
        font-weight: 700 !important;
        padding: 0 4px !important;
        min-height: auto !important;
        height: auto !important;
        cursor: pointer;
        text-decoration: underline;
      }
    `;
    document.head.appendChild(style);
  }

  function updateVersionBadgesUI() {
    const pill = document.getElementById('hdr-ver-pill');
    if (pill) pill.textContent = 'v106';
    const badge = document.getElementById('conn-status-badge');
    if (badge && badge.title) badge.title = badge.title.replace(/v10\d/g, 'v106');
  }

  async function ensureAccountsV106Fields() {
    const st = getState();
    const client = getSb();
    if (!st || !client || !Array.isArray(st.accounts) || st.accounts.length === 0) return;
    const sample = st.accounts[0];
    if (('allowed_branch_ids' in sample) && ('currency' in sample)) return;
    if (v106HydratingAccounts) return;
    v106HydratingAccounts = true;
    try {
      const { data, error } = await client
        .from('accounts')
        .select('id, currency, allowed_branch_ids');
      if (!error && Array.isArray(data)) {
        const byId = new Map(data.map(r => [Number(r.id), r]));
        st.accounts.forEach(a => {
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
      v106HydratingAccounts = false;
    }
  }

  // =========================================================================
  // 1) INVOICE TODAY REVERSAL FOR BRANCH & PURCHASING (+ ADMIN)
  // =========================================================================
  function canReverseInvoiceV106(inv) {
    const prof = getProfile();
    if (!inv || !inv.id || inv.status !== 'posted' || !prof || !prof.role) return false;
    if (prof.role === 'admin') return true;
    const today = getSyriaTodayIso();
    if (String(inv.invoice_date || '') !== today) return false;
    if (prof.role === 'branch') {
      return (inv.invoice_type === 'sale' || inv.invoice_type === 'sale_return')
        && Number(inv.branch_id) === Number(prof.branch_id);
    }
    if (prof.role === 'purchasing') {
      return (inv.invoice_type === 'purchase' || inv.invoice_type === 'purchase_return');
    }
    return false;
  }

  function syncInvoiceReverseButtons(inv, isDraft) {
    const canRev = !isDraft && canReverseInvoiceV106(inv);
    const prof = getProfile();
    const isAdmin = prof?.role === 'admin';
    const labelTxt = isAdmin ? 'إلغاء عكسي' : 'إلغاء فاتورة اليوم';

    const pdfBtn = document.getElementById('pdf-reverse-btn');
    if (pdfBtn) {
      pdfBtn.classList.toggle('hidden', !canRev);
      const sp = pdfBtn.querySelector('span');
      if (sp) sp.textContent = labelTxt;
    }
    const modBtn = document.getElementById('invd-reverse-btn');
    if (modBtn) {
      modBtn.classList.toggle('hidden', !canRev);
    }
  }

  async function v106ReverseActiveInvoice() {
    const inv = getActiveInv();
    if (!inv) return;
    if (!canReverseInvoiceV106(inv)) {
      toast('يُسمح بإلغاء فواتير اليوم التابعة لك فقط — للفواتير الأقدم راجع المحاسب الرئيسي', 'error');
      return;
    }
    const prof = getProfile();
    const isAdmin = prof?.role === 'admin';
    const docDisp = (!isAdmin && typeof formatFriendlyDocNo === 'function')
      ? formatFriendlyDocNo(inv.doc_no || inv.id, 'invoice', '', { invoiceType: inv.invoice_type })
      : (inv.doc_no || `#${inv.id}`);

    const promptMsg = isAdmin
      ? `إلغاء عكسي للفاتورة ${inv.doc_no} (سيُعكس القيد والمخزون ويُضبط المتوسط المرجّح):`
      : `هل تريد إلغاء فاتورة اليوم (${docDisp})؟ سيُعاد المخزون والصندوق كما كانا. اكتب سبب الإلغاء (إلزامي):`;
    const promptTitle = isAdmin ? 'إلغاء فاتورة بالقيد العكسي' : 'إلغاء فاتورة اليوم';

    const res = await uiPromptReversal(promptMsg, promptTitle, isAdmin ? (inv.invoice_date || '') : '');
    if (!res) return;
    const reason = (typeof res === 'string' ? res : res.reason || '').trim();
    if (!isAdmin && !reason) {
      toast('يرجى كتابة سبب إلغاء الفاتورة (إلزامي)', 'error');
      return;
    }

    const { error } = await getSb().rpc('rpc_reverse_invoice', {
      p_invoice_id: inv.id,
      p_reason: reason,
      p_reversal_date: isAdmin ? (typeof res === 'string' ? null : (res.date || null)) : null
    });
    if (error) {
      toast('خطأ: ' + error.message, 'error');
      return;
    }
    toast(isAdmin ? 'تم إلغاء الفاتورة بالقيد العكسي بنجاح!' : 'تم إلغاء فاتورة اليوم وإعادة المخزون والصندوق بنجاح!', 'success');
    if (typeof closePdfPreview === 'function') closePdfPreview();
    if (typeof closeInvoiceDetailModal === 'function') closeInvoiceDetailModal();
    if (typeof refreshPartialData === 'function') await refreshPartialData({ cash: true, stock: true });
    if (typeof fetchInvoicesHistory === 'function') fetchInvoicesHistory();
  }

  // =========================================================================
  // 2) CHART OF ACCOUNTS — BRANCH PERMISSIONS, CURRENCY & GROUP 2 (ADVANCES)
  // =========================================================================
  function getActiveBranchesList() {
    const st = getState();
    return (st?.branches || []).filter(b => b.is_active !== false);
  }

  function renderBranchCheckboxes(containerId, inputClass, selectedIds) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const branches = getActiveBranchesList();
    const selSet = new Set((selectedIds || []).map(Number));
    if (!branches.length) {
      el.innerHTML = `<div class="text-xs text-muted">لا توجد فروع محمّلة بعد</div>`;
      return;
    }
    el.innerHTML = branches.map(b => `
      <label class="v106-br-item">
        <input type="checkbox" class="${inputClass}" value="${b.id}" ${selSet.has(Number(b.id)) ? 'checked' : ''} />
        <span>${esc(b.name)}</span>
      </label>
    `).join('');
  }

  function getCheckedBranchIds(inputClass) {
    return Array.from(document.querySelectorAll(`.${inputClass}:checked`))
      .map(el => Number(el.value))
      .filter(n => Number.isFinite(n) && n > 0);
  }

  function injectAddAccountV106UI() {
    const wrap = document.getElementById('acc-perms-wrap');
    if (!wrap || document.getElementById('v106-acc-extra-wrap')) return;

    const extra = document.createElement('div');
    extra.id = 'v106-acc-extra-wrap';
    extra.className = 'v106-box';
    extra.innerHTML = `
      <div class="grid grid-2 mb-2" style="gap:10px;">
        <div>
          <label style="font-size:12.5px;">عملة الحساب (للسلف والحسابات المحددة)</label>
          <select id="acc-currency">
            <option value="">متعدد العملات (افتراضي)</option>
            <option value="SYP">ليرة سورية فقط (SYP)</option>
            <option value="USD">دولار أمريكي فقط (USD)</option>
          </select>
        </div>
        <div class="flex items-end">
          <div id="v106-acc-curr-note" class="text-xs text-muted" style="padding-bottom:6px;">
            عند تحديد عملة للحساب (مثل السلف)، يمكن تسديده بعملة أخرى مع احتساب فرق الصرف تلقائياً.
          </div>
        </div>
      </div>
      <div>
        <div class="v106-box-title" style="margin-bottom:4px;">
          <span>🏢 تخصيص الظهور لفروع محددة (اختياري)</span>
          <button type="button" class="v106-mini-link" id="v106-acc-br-clear">إلغاء التخصيص (كل الفروع)</button>
        </div>
        <div class="text-xs text-muted">اترك جميع الفروع غير محددة ليظهر الحساب لجميع الفروع المسموح لها.</div>
        <div id="v106-acc-branches-grid" class="v106-br-grid"></div>
      </div>
    `;
    wrap.insertAdjacentElement('afterend', extra);

    document.getElementById('v106-acc-br-clear')?.addEventListener('click', function () {
      document.querySelectorAll('.v106-add-br-chk').forEach(chk => { chk.checked = false; });
    });

    renderBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', []);
  }

  function injectAccountPermModalV106UI() {
    const modal = document.getElementById('acc-perm-modal');
    if (!modal || document.getElementById('v106-accp-branches-wrap')) return;

    const anchor = document.getElementById('accp-purch-note')
      || document.getElementById('accp-purch-wrap')
      || document.getElementById('accp-branch')?.closest('label')
      || document.getElementById('accp-branch')?.parentElement;
    if (!anchor) return;

    const box = document.createElement('div');
    box.id = 'v106-accp-branches-wrap';
    box.className = 'v106-box';
    box.style.marginTop = '10px';
    box.innerHTML = `
      <div class="v106-box-title" style="margin-bottom:4px;">
        <span>🏢 تخصيص الظهور لفروع محددة</span>
        <button type="button" class="v106-mini-link" id="v106-accp-br-clear">الكل (بدون حصر)</button>
      </div>
      <div class="text-xs text-muted">إذا تركتها كلها فارغة يظهر لكل الفروع المفعّلة أعلاه، وإذا حددت فروعاً معيّنة يُحصر الظهور بها فقط.</div>
      <div id="v106-accp-branches-grid" class="v106-br-grid"></div>
    `;
    anchor.insertAdjacentElement('afterend', box);

    document.getElementById('v106-accp-br-clear')?.addEventListener('click', function () {
      document.querySelectorAll('.v106-edit-br-chk').forEach(chk => { chk.checked = false; });
    });
  }

  function v106CanEditAccountPerm(a) {
    return Boolean(a && !a.is_group && !V106_BLOCKED_ROLES.has(a.account_role));
  }

  function v106OnAccountParentChange() {
    injectAddAccountV106UI();
    document.getElementById('acc-perms-wrap')?.classList.remove('hidden');
    document.getElementById('v106-acc-extra-wrap')?.classList.remove('hidden');
    const grid = document.getElementById('v106-acc-branches-grid');
    if (grid && !grid.querySelector('.v106-add-br-chk')) {
      renderBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', []);
    }
  }

  async function v106SaveAccount() {
    const parentId = Number(document.getElementById('acc-parent')?.value || 0);
    const code = (document.getElementById('acc-code')?.value || '').trim();
    const name = (document.getElementById('acc-name')?.value || '').trim();
    if (!parentId || !code || !name) {
      toast('أكمل الحساب الأب والرمز والاسم', 'error');
      return;
    }
    const allowBr = Boolean(document.getElementById('acc-allow-branch')?.checked);
    const allowPurch = Boolean(document.getElementById('acc-allow-purch')?.checked);
    const currVal = (document.getElementById('acc-currency')?.value || '').trim() || null;
    const brIds = getCheckedBranchIds('v106-add-br-chk');

    const { error } = await getSb().rpc('rpc_create_account', {
      p_parent_id: parentId,
      p_code: code,
      p_name: name,
      p_allow_branch_user: allowBr,
      p_allow_purchasing_user: allowPurch,
      p_allowed_branch_ids: brIds.length ? brIds : null,
      p_currency: currVal
    });
    if (error) {
      toast('خطأ: ' + error.message, 'error');
      return;
    }
    toast('تمت إضافة الحساب في الشجرة بنجاح!', 'success');
    const codeEl = document.getElementById('acc-code');
    const nameEl = document.getElementById('acc-name');
    const currEl = document.getElementById('acc-currency');
    if (codeEl) codeEl.value = '';
    if (nameEl) nameEl.value = '';
    if (currEl) currEl.value = '';
    document.querySelectorAll('.v106-add-br-chk').forEach(chk => { chk.checked = false; });

    if (typeof refreshAllData === 'function') await refreshAllData();
    await ensureAccountsV106Fields();
    if (typeof renderAccountsTreeTable === 'function') renderAccountsTreeTable();
    if (typeof filterVchAccounts === 'function') filterVchAccounts();
  }

  async function v106OpenAccountPermModal(accountId) {
    await ensureAccountsV106Fields();
    const st = getState();
    const a = (st?.accounts || []).find(x => Number(x.id) === Number(accountId));
    if (!v106CanEditAccountPerm(a)) return;

    injectAccountPermModalV106UI();
    document.getElementById('accp-id').value = String(a.id);
    document.getElementById('accp-title').textContent = `⚙️ صلاحيات الحساب [${a.code}]`;
    const currTag = a.currency ? ` (${a.currency === 'USD' ? '$' : 'ل.س'})` : '';
    document.getElementById('accp-sub').textContent = `${a.name}${currTag}`;
    document.getElementById('accp-branch').checked = Boolean(a.allow_branch_user);
    document.getElementById('accp-purch').checked = Boolean(a.allow_purchasing_user);
    document.getElementById('accp-purch-wrap')?.classList.remove('hidden');
    document.getElementById('accp-purch-note')?.classList.add('hidden');

    renderBranchCheckboxes(
      'v106-accp-branches-grid',
      'v106-edit-br-chk',
      Array.isArray(a.allowed_branch_ids) ? a.allowed_branch_ids : []
    );

    document.getElementById('acc-perm-modal')?.classList.remove('hidden');
    if (typeof pushNavHistory === 'function') pushNavHistory('modal-accp');
  }

  async function v106SubmitAccountPermUpdate() {
    const accId = Number(document.getElementById('accp-id')?.value || 0);
    const st = getState();
    const a = (st?.accounts || []).find(x => Number(x.id) === accId);
    if (!v106CanEditAccountPerm(a)) return;

    const allowBr = Boolean(document.getElementById('accp-branch')?.checked);
    const allowPurch = Boolean(document.getElementById('accp-purch')?.checked);
    const brIds = getCheckedBranchIds('v106-edit-br-chk');

    const btn = document.getElementById('btn-save-accp');
    if (btn) btn.disabled = true;
    try {
      const { error } = await getSb().rpc('rpc_update_account_permissions', {
        p_account_id: accId,
        p_allow_branch_user: allowBr,
        p_allow_purchasing_user: allowPurch,
        p_allowed_branch_ids: brIds.length ? brIds : null
      });
      if (error) {
        toast('خطأ: ' + error.message, 'error');
        return;
      }
      a.allow_branch_user = allowBr;
      a.allow_purchasing_user = allowPurch;
      a.allowed_branch_ids = brIds.length ? brIds : null;

      toast('تم تحديث صلاحيات الحساب بنجاح!', 'success');
      if (typeof closeAccountPermModal === 'function') closeAccountPermModal();
      if (typeof renderAccountsTreeTable === 'function') renderAccountsTreeTable();
      if (typeof filterVchAccounts === 'function') filterVchAccounts();
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function formatAccountPermLabel(a) {
    if (a.is_group) return '—';
    let base;
    if (a.allow_branch_user && a.allow_purchasing_user) base = 'الجميع';
    else if (a.allow_branch_user) base = 'إدارة + فروع';
    else if (a.allow_purchasing_user) base = 'إدارة + مشتريات';
    else base = 'المحاسب فقط';

    if (Array.isArray(a.allowed_branch_ids) && a.allowed_branch_ids.length > 0 && (a.allow_branch_user || a.allow_purchasing_user)) {
      const names = a.allowed_branch_ids.map(id => getBranchLabel(id)).join('، ');
      return `${base}<div class="text-xs text-muted" style="margin-top:2px;">🏢 ${esc(names)}</div>`;
    }
    return base;
  }

  function v106RenderAccountsTreeTable() {
    injectAddAccountV106UI();
    const grid = document.getElementById('v106-acc-branches-grid');
    if (grid && !grid.querySelector('.v106-add-br-chk')) {
      renderBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', []);
    }

    const tbody = document.getElementById('accounts-list-body');
    if (!tbody) return;
    const st = getState();
    const accounts = st?.accounts || [];
    if (accounts.length > 0 && !('allowed_branch_ids' in accounts[0])) {
      ensureAccountsV106Fields().then(() => {
        if (tbody.isConnected) v106RenderAccountsTreeTable();
      });
    }

    const q = (document.getElementById('accounts-search')?.value || '').trim().toLowerCase();
    const grpNames = {
      1: '1 - الأصول',
      2: '2 - الالتزامات',
      3: '3 - حقوق الملكية',
      4: '4 - الإيرادات',
      5: '5 - التكاليف والمصاريف'
    };
    const list = accounts.filter(a => !q || String(a.code || '').toLowerCase().includes(q) || String(a.name || '').toLowerCase().includes(q));
    tbody.innerHTML = list.map(a => {
      const permHtml = formatAccountPermLabel(a);
      const currBadge = a.currency
        ? `<span class="v106-curr-pill ${a.currency === 'USD' ? 'v106-curr-usd' : 'v106-curr-syp'}">${a.currency === 'USD' ? '$' : 'ل.س'}</span>`
        : '';
      const permBtn = v106CanEditAccountPerm(a)
        ? `<button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openAccountPermModal(${a.id})" title="تعديل صلاحية الظهور للفروع والمشتريات">${typeof uiIcon === 'function' ? uiIcon('sliders') : '⚙️'} صلاحية</button>`
        : '';
      return `
        <tr style="cursor:pointer;${a.is_group ? 'background:#e6f4ef;font-weight:800;' : ''}" onclick="openAccountStatementPanel(${a.id})">
          <td class="num font-bold">${esc(a.code)}</td>
          <td style="${a.is_group ? 'font-weight:800;color:var(--primary-dark);' : 'padding-right:22px;'}">${a.is_group ? '📂 ' : '↳ '}${esc(a.name)}${currBadge}</td>
          <td class="text-xs">${grpNames[a.group_no] || a.group_no}</td>
          <td>${a.is_group ? '<span class="badge badge-info">رئيسي</span>' : '<span class="badge badge-gray">فرعي</span>'}</td>
          <td class="text-xs">${permHtml}</td>
          <td><div class="flex items-center gap-1 flex-wrap"><button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openAccountStatementPanel(${a.id})">${typeof uiIcon === 'function' ? uiIcon('book') : '📖'} كشف</button>${permBtn}</div></td>
        </tr>`;
    }).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حسابات</td></tr>`;
  }

  // =========================================================================
  // 3) VOUCHERS — ACCOUNT FILTERING + 4-TIER ADVANCES CROSS-CURRENCY FX
  // =========================================================================
  function getSelectedVchAccountObj() {
    const id = Number(document.getElementById('vch-account')?.value || 0);
    if (!id) return null;
    const st = getState();
    return (st?.accounts || []).find(a => Number(a.id) === id) || null;
  }

  function injectVoucherAccFxUI() {
    const accSel = document.getElementById('vch-account');
    if (accSel && !document.getElementById('v106-acc-curr-hint')) {
      const hint = document.createElement('div');
      hint.id = 'v106-acc-curr-hint';
      hint.className = 'text-xs text-muted hidden';
      hint.style.marginTop = '5px';
      accSel.insertAdjacentElement('afterend', hint);
    }

    const singleRow = document.getElementById('vch-single-row');
    if (singleRow && !document.getElementById('v106-acc-fx-box')) {
      const box = document.createElement('div');
      box.id = 'v106-acc-fx-box';
      box.className = 'v106-box hidden';
      box.innerHTML = `
        <div class="v106-box-title">
          <span id="v106-acc-fx-heading">💱 تسوية بعملة مختلفة عن عملة الحساب</span>
          <span id="v106-acc-fx-sys-badge" class="text-xs text-muted"></span>
        </div>
        <div class="grid grid-2" style="gap:10px;">
          <div>
            <label style="font-size:12.5px;">سعر الصرف المنفّذ (ل.س / $)</label>
            <input type="number" id="v106-acc-fx-rate" step="any" min="1" dir="ltr" placeholder="السعر الرسمي" />
          </div>
          <div>
            <label style="font-size:12.5px;"><span id="v106-acc-fx-target-lbl">المبلغ المنزّل على الحساب</span></label>
            <input type="text" id="v106-acc-fx-target" inputmode="decimal" dir="ltr" placeholder="0" />
          </div>
        </div>
        <div id="v106-acc-fx-summary" class="v106-fx-summary hidden"></div>
        <div id="v106-acc-fx-warn" class="v106-fx-warn hidden"></div>
      `;
      singleRow.insertAdjacentElement('afterend', box);

      const rateInp = document.getElementById('v106-acc-fx-rate');
      const targetInp = document.getElementById('v106-acc-fx-target');
      rateInp?.addEventListener('input', function () {
        v106AccFxAnchor = 'rate';
        syncVoucherAccFxUI({ source: 'rate' });
      });
      targetInp?.addEventListener('input', function () {
        if (typeof formatLiveCommaInput === 'function') formatLiveCommaInput(this);
        v106AccFxAnchor = 'target';
        syncVoucherAccFxUI({ source: 'target' });
      });
    }

    if (accSel && !accSel.dataset.v106Bound) {
      accSel.dataset.v106Bound = '1';
      accSel.addEventListener('change', function () {
        const acc = getSelectedVchAccountObj();
        const currEl = document.getElementById('vch-currency');
        if (acc && acc.currency && currEl && (acc.currency === 'SYP' || acc.currency === 'USD')) {
          currEl.value = acc.currency;
        }
        v106AccFxAnchor = 'rate';
        const tInp = document.getElementById('v106-acc-fx-target');
        if (tInp) tInp.value = '';
        syncVoucherAccFxUI({ source: 'account' });
      });
    }

    const currEl = document.getElementById('vch-currency');
    if (currEl && !currEl.dataset.v106Bound) {
      currEl.dataset.v106Bound = '1';
      currEl.addEventListener('change', function () {
        v106AccFxAnchor = 'rate';
        const rInp = document.getElementById('v106-acc-fx-rate');
        if (rInp && !Number(rInp.value)) rInp.value = String(getOfficialRate());
        syncVoucherAccFxUI({ source: 'currency' });
      });
    }

    const amtEl = document.getElementById('vch-amount');
    if (amtEl && !amtEl.dataset.v106Bound) {
      amtEl.dataset.v106Bound = '1';
      amtEl.addEventListener('input', function () {
        syncVoucherAccFxUI({ source: 'amount' });
      });
    }

    const brEl = document.getElementById('vch-branch');
    if (brEl && !brEl.dataset.v106Bound) {
      brEl.dataset.v106Bound = '1';
      brEl.addEventListener('change', function () {
        if (document.getElementById('vch-mode')?.value === 'account') {
          v106FilterVchAccounts();
        }
      });
    }
  }

  function syncVoucherAccFxUI(opts = {}) {
    injectVoucherAccFxUI();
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
    const officialRate = getOfficialRate();

    if (hint) {
      if (accCurr) {
        const lbl = accCurr === 'USD' ? 'دولار أمريكي ($)' : 'ليرة سورية (ل.س)';
        hint.innerHTML = `عملة هذا الحساب: <strong>${lbl}</strong> — يمكنك السداد/القبض بالعملة الأخرى وسيُعالج فرق الصرف تلقائياً.`;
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
    if (sysBadge) sysBadge.textContent = `الصرف الرسمي: ${fmtNum(officialRate, 0)}`;
    if (targetLbl) targetLbl.textContent = `المبلغ المنزّل على الحساب (${accCurr === 'USD' ? '$ USD' : 'ل.س'})`;

    if (rateEl && (!Number(rateEl.value) || opts.source === 'account')) {
      rateEl.value = String(officialRate);
    }

    const amt = parseNum(document.getElementById('vch-amount')?.value);
    let effRate = Number(rateEl?.value || 0);
    let targetAmt = parseNum(targetEl?.value);

    if (v106AccFxAnchor === 'target') {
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
          targetEl.value = fmtInput(targetAmt, accCurr === 'USD' ? 3 : 0);
        }
      } else if (targetEl && opts.source !== 'target') {
        targetEl.value = '';
        targetAmt = 0;
      }
    }

    if (sumEl && warnEl) {
      if (amt > 0 && targetAmt > 0 && effRate > 0) {
        const cashDisp = vchCurr === 'USD' ? `$${fmtNum(amt, 3)}` : `${fmtNum(amt, 0)} ل.س`;
        const accDisp = accCurr === 'USD' ? `$${fmtNum(targetAmt, 3)}` : `${fmtNum(targetAmt, 0)} ل.س`;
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
            ${isGain ? '📈 ربح فرق صرف تقديري' : '📉 خسارة فرق صرف تقديرية'}: $${fmtNum(Math.abs(diffUsd), 3)} (${fmtNum(Math.round(Math.abs(diffUsd) * officialRate), 0)} ل.س)
          </div>`;
        } else {
          fxLine = `<div style="margin-top:3px;color:#0f766e;">✓ مطابق للسعر الرسمي (بلا فرق صرف)</div>`;
        }

        const dirLabel = vType === 'payment' ? 'يخرج من الصندوق' : 'يدخل الصندوق';
        sumEl.innerHTML = `
          <div>• ${dirLabel}: <strong class="num">${cashDisp}</strong></div>
          <div>• يُنزَّل على «<strong>${esc(acc.name)}</strong>»: <strong class="num">${accDisp}</strong></div>
          <div>• الصرف المنفّذ: <strong class="num">${fmtNum(effRate, 2)}</strong> (انحراف عن الرسمي: <strong class="num">${devStr}</strong>)</div>
          ${fxLine}
        `;
        sumEl.classList.remove('hidden');

        const role = getProfile()?.role || 'branch';
        if (Math.abs(pctDev) > 5) {
          if (role !== 'admin') {
            warnEl.className = 'v106-fx-warn danger';
            warnEl.textContent = `⛔ سعر الصرف المنفّذ يبتعد بنسبة ${devStr} (الحد المسموح ±5% عن السعر الرسمي ${fmtNum(officialRate, 0)})`;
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

  function v106FilterVchAccounts() {
    injectVoucherAccFxUI();
    const sel = document.getElementById('vch-account');
    if (!sel) return;
    const st = getState();
    const prof = getProfile();
    const role = prof?.role || 'branch';
    const vType = document.getElementById('vch-type')?.value || 'receipt';
    const q = (document.getElementById('vch-account-search')?.value || '').trim().toLowerCase();

    const accounts = st?.accounts || [];
    if (accounts.length > 0 && !('allowed_branch_ids' in accounts[0])) {
      ensureAccountsV106Fields().then(() => v106FilterVchAccounts());
    }

    const activeBranchId = typeof getActiveBranchId === 'function'
      ? Number(getActiveBranchId('vch-branch') || prof?.branch_id || 0)
      : Number(document.getElementById('vch-branch')?.value || prof?.branch_id || 0);

    const allowedGroups = vType === 'payment' ? [5, 2, 1, 3] : [4, 2, 1, 3];
    const groupRank = new Map(allowedGroups.map((g, idx) => [g, idx]));

    const valid = accounts.filter(a => {
      if (!a || a.is_group || a.is_active === false) return false;
      if (V106_BLOCKED_ROLES.has(a.account_role)) return false;
      if (!allowedGroups.includes(Number(a.group_no))) return false;
      if (role === 'branch') {
        if (!a.allow_branch_user) return false;
        if (!isBranchAllowedForAccount(a, activeBranchId)) return false;
      } else if (role === 'purchasing') {
        if (!a.allow_purchasing_user) return false;
        if (!isBranchAllowedForAccount(a, activeBranchId)) return false;
      }
      if (q) {
        const hay = `${a.code || ''} ${a.name || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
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
          const codePart = showAccCode ? `[${esc(a.code)}] ` : '';
          const hasCurrInName = a.currency && (String(a.name || '').includes('$') || String(a.name || '').includes('ل.س'));
          const currPart = (a.currency && !hasCurrInName) ? ` (${a.currency === 'USD' ? '$' : 'ل.س'})` : '';
          return `<option value="${a.id}">${codePart}${esc(a.name)}${currPart}</option>`;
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
    syncVoucherAccFxUI({ source: 'filter' });
  }

  async function v106SubmitVoucher() {
    const vType = document.getElementById('vch-type')?.value || 'receipt';
    const isFx = vType === 'exchange';
    const mode = isFx ? 'fx' : (document.getElementById('vch-mode')?.value || 'party');

    if (isFx || mode !== 'account') {
      if (typeof origSubmitVoucher === 'function') return await origSubmitVoucher();
      return;
    }

    const branchId = typeof getActiveBranchId === 'function'
      ? getActiveBranchId('vch-branch')
      : Number(document.getElementById('vch-branch')?.value || getProfile()?.branch_id || 0);
    if (!branchId) {
      toast('يرجى اختيار الفرع / الصندوق أولاً', 'error');
      return;
    }

    const acc = getSelectedVchAccountObj();
    if (!acc) {
      toast('يرجى اختيار الحساب', 'error');
      return;
    }

    const amt = parseNum(document.getElementById('vch-amount')?.value);
    if (!amt || amt <= 0) {
      toast('يرجى إدخال مبلغ صحيح', 'error');
      return;
    }

    const vchCurr = document.getElementById('vch-currency')?.value || 'SYP';
    const accCurr = acc.currency || null;
    const isCross = Boolean(accCurr && accCurr !== vchCurr);
    const officialRate = getOfficialRate();
    const role = getProfile()?.role || 'branch';

    let pTargetCurr = null;
    let pTargetAmt = null;
    let pCustomRate = null;

    if (isCross) {
      const rateVal = Number(document.getElementById('v106-acc-fx-rate')?.value || 0);
      const targetVal = parseNum(document.getElementById('v106-acc-fx-target')?.value);
      let effRate = officialRate;
      let resolvedTargetAmt = 0;

      if (v106AccFxAnchor === 'target') {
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
        toast(`سعر الصرف المنفّذ (${fmtNum(effRate, 2)}) بعيد جداً عن السعر الرسمي (${fmtNum(officialRate, 0)})`, 'error');
        return;
      }

      const pctDev = ((effRate - officialRate) / officialRate) * 100;
      if (Math.abs(pctDev) > 5) {
        if (role !== 'admin') {
          toast(`سعر الصرف المنفّذ يبتعد بنسبة ${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}% عن السعر الرسمي (الحد المسموح ±5%)`, 'error');
          return;
        }
        if (typeof uiConfirm === 'function') {
          const targetDisp = accCurr === 'USD' ? `$${fmtNum(resolvedTargetAmt, 3)}` : `${fmtNum(resolvedTargetAmt, 0)} ل.س`;
          const ok = await uiConfirm(
            `سعر الصرف المنفّذ (${fmtNum(effRate, 2)}) يبتعد بنسبة ${pctDev > 0 ? '+' : ''}${pctDev.toFixed(1)}% عن السعر الرسمي (${fmtNum(officialRate, 0)}).\nسيُنزَّل على «${acc.name}»: ${targetDisp}.\nهل أنت متأكد من ترحيل السند؟`,
            '⚠️ تنبيه حماية فرق الصرف (±5%)',
            'نعم، رحّل السند'
          );
          if (!ok) return;
        }
      }
    }

    const rpcType = vType === 'receipt' ? 'revenue' : 'expense';
    if (v106VchLock) return;
    const btn = document.getElementById('btn-post-vch');
    if (!v106PendingReqId) v106PendingReqId = genReqId();
    v106VchLock = true;
    if (btn) btn.disabled = true;

    try {
      const { data, error } = await getSb().rpc('rpc_post_voucher', {
        p_branch_id: branchId,
        p_voucher_type: rpcType,
        p_party_id: null,
        p_account_id: acc.id,
        p_currency: vchCurr,
        p_amount: amt,
        p_target_currency: pTargetCurr,
        p_target_amount: pTargetAmt,
        p_custom_rate: pCustomRate,
        p_notes: (document.getElementById('vch-notes')?.value || '').trim() || null,
        p_voucher_date: getSyriaTodayIso(),
        p_client_request_id: v106PendingReqId
      });
      if (error) {
        toast('خطأ: ' + error.message, 'error');
        return;
      }
      v106PendingReqId = null;
      const friendly = typeof isNonAdminFriendlyUI === 'function' && isNonAdminFriendlyUI();
      const docLabel = friendly && typeof formatFriendlyDocNo === 'function'
        ? formatFriendlyDocNo(data?.doc_no)
        : (data?.doc_no || '');
      toast(friendly ? `تم تسجيل السند (${docLabel}) بنجاح!` : `تم ترحيل السند ${docLabel} وتوليد قيده المزدوج بنجاح!`, 'success');

      const amtEl = document.getElementById('vch-amount');
      const notesEl = document.getElementById('vch-notes');
      const targetEl = document.getElementById('v106-acc-fx-target');
      if (amtEl) amtEl.value = '';
      if (notesEl) notesEl.value = '';
      if (targetEl) targetEl.value = '';
      v106AccFxAnchor = 'rate';
      syncVoucherAccFxUI({ source: 'reset' });

      if (typeof refreshPartialData === 'function') await refreshPartialData({ cash: true });
    } catch (err) {
      toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
    } finally {
      v106VchLock = false;
      if (btn) btn.disabled = false;
    }
  }

  // =========================================================================
  // 4) SMART INVOICE PAYMENT GUARD & HIDE EXACT-CASH BUTTON
  // =========================================================================
  function hideExactCashButton() {
    const btn = document.getElementById('btn-inv-exact-cash');
    if (btn) {
      btn.style.display = 'none';
      btn.disabled = true;
      btn.setAttribute('aria-hidden', 'true');
      btn.setAttribute('tabindex', '-1');
    }
  }

  function ensureInvoicePayCheckBar() {
    let bar = document.getElementById('v106-pay-check-bar');
    if (bar) return bar;
    const anchor = document.getElementById('inv-overpay-bar')
      || document.getElementById('inv-change-bar')
      || document.getElementById('inv-rem-bar');
    if (!anchor) return null;
    bar = document.createElement('div');
    bar.id = 'v106-pay-check-bar';
    bar.className = 'v106-pay-check hidden';
    anchor.insertAdjacentElement('afterend', bar);
    return bar;
  }

  function fmtInvCurrText(val, curr) {
    if (curr === 'SYP') {
      return typeof fmtSypText === 'function' ? fmtSypText(val, 0) : `${fmtNum(Math.round(val), 0)} ل.س`;
    }
    return `$${fmtNum(val, 3)}`;
  }

  function getInvoiceTypeLabelAr(invType) {
    const map = {
      sale: 'فاتورة بيع',
      sale_return: 'مرتجع بيع',
      purchase: 'فاتورة شراء',
      purchase_return: 'مرتجع شراء'
    };
    return map[invType] || 'فاتورة';
  }

  function computeInvoicePayState() {
    const lines = getInvLinesArr();
    const curr = document.getElementById('inv-currency')?.value || 'SYP';
    const invType = document.getElementById('inv-type')?.value || 'sale';
    const isSaleSide = invType.startsWith('sale');
    const partySel = document.getElementById('inv-party');
    const partyId = (partySel?.value || '').trim();
    const hasParty = Boolean(partyId);
    const partyLabel = isSaleSide ? 'الزبون' : 'المورد';
    let partyName = '';
    if (hasParty) {
      if (typeof getPartyName === 'function') {
        partyName = getPartyName(Number(partyId));
      } else {
        const opt = partySel?.options?.[partySel.selectedIndex];
        partyName = (opt?.textContent || '').trim();
      }
    }

    const subtotal = lines.reduce((sum, l) => {
      if (typeof getInvLineAmount === 'function') return sum + Number(getInvLineAmount(l) || 0);
      return sum + (Number(l.qty || 0) * Number(l.unit_price || 0));
    }, 0);

    const discCalc = typeof getInvoiceDiscountCalc === 'function'
      ? getInvoiceDiscountCalc(subtotal, curr)
      : { mode: 'amount', pct: 0, amount: Math.max(0, parseNum(document.getElementById('inv-discount')?.value)), invalidPct: false };
    const discount = Number(discCalc.amount || 0);
    const net = Math.max(0, subtotal - discount);
    const isEmpty = !lines.length || subtotal <= 0;

    const paidSyp = Math.max(0, parseNum(document.getElementById('inv-paid-syp')?.value));
    const paidUsd = Math.max(0, parseNum(document.getElementById('inv-paid-usd')?.value));
    const changeSyp = Math.max(0, Number(document.getElementById('inv-change-syp')?.value || 0));
    const changeUsd = Math.max(0, Number(document.getElementById('inv-change-usd')?.value || 0));

    const officialRate = getOfficialRate();
    const rateWrap = document.getElementById('inv-pay-rate-wrap');
    const rateEl = document.getElementById('inv-paid-usd-rate');
    const effRate = (rateWrap && !rateWrap.classList.contains('hidden') && Number(rateEl?.value || 0) > 0)
      ? Math.max(1, Number(rateEl.value))
      : officialRate;

    const tol = curr === 'SYP' ? 1 : 0.005;
    const totPaidEq = curr === 'SYP'
      ? (paidSyp + (paidUsd * effRate))
      : (paidUsd + (paidSyp / effRate));

    let remCredit = Math.max(0, net - totPaidEq);
    if (remCredit < tol) remCredit = 0;

    const overpayAmt = Math.max(0, totPaidEq - net);
    const hasOverpay = overpayAmt > tol;

    const isSaleChange = hasOverpay && invType === 'sale';
    const isPurchUsdChange = hasOverpay && invType === 'purchase' && curr === 'SYP' && paidUsd > 0 && paidSyp === 0;
    const isOverpayError = hasOverpay && !isSaleChange && !isPurchUsdChange;

    const splitWarnEl = document.getElementById('inv-change-split-warn');
    const splitInvalid = Boolean(
      (typeof invChangeSplitInvalid !== 'undefined' && invChangeSplitInvalid) ||
      (splitWarnEl && !splitWarnEl.classList.contains('hidden') && splitWarnEl.textContent.trim())
    );

    const isUnpaid = paidSyp <= 0 && paidUsd <= 0;

    const paidParts = [];
    if (paidSyp > 0) paidParts.push(fmtInvCurrText(paidSyp, 'SYP'));
    if (paidUsd > 0) paidParts.push(fmtInvCurrText(paidUsd, 'USD'));
    const paidSummary = paidParts.length ? paidParts.join(' + ') : '0';

    const changeParts = [];
    if (changeUsd > 0) changeParts.push(fmtInvCurrText(changeUsd, 'USD'));
    if (changeSyp > 0) changeParts.push(fmtInvCurrText(changeSyp, 'SYP'));
    const changeSummary = changeParts.length ? changeParts.join(' + ') : fmtInvCurrText(overpayAmt, curr);

    return {
      isEmpty,
      curr,
      invType,
      typeLabel: getInvoiceTypeLabelAr(invType),
      hasParty,
      partyLabel,
      partyName,
      subtotal,
      discount,
      discInvalid: Boolean(discCalc.invalidPct) || (subtotal > 0 && discount >= subtotal),
      net,
      paidSyp,
      paidUsd,
      changeSyp,
      changeUsd,
      effRate,
      totPaidEq,
      remCredit,
      overpayAmt,
      hasOverpay,
      isSaleChange,
      isPurchUsdChange,
      isOverpayError,
      splitInvalid,
      isUnpaid,
      paidSummary,
      changeSummary
    };
  }

  function syncInvoicePayCheckUI() {
    hideExactCashButton();
    const bar = ensureInvoicePayCheckBar();
    if (!bar) return;

    const st = computeInvoicePayState();
    if (st.isEmpty) {
      bar.className = 'v106-pay-check hidden';
      bar.textContent = '';
      return;
    }

    if (st.discInvalid) {
      bar.className = 'v106-pay-check is-danger';
      bar.textContent = '⛔ قيمة أو نسبة الحسم غير صالحة — يرجى تعديل الحسم قبل الترحيل.';
      return;
    }

    if (st.isOverpayError || st.splitInvalid) {
      bar.className = 'v106-pay-check is-danger';
      bar.textContent = st.splitInvalid
        ? '⛔ خطأ في تقسيم الباقي المرجع — عدّل مبالغ المرجع قبل الترحيل.'
        : '⛔ المبلغ المدفوع يتجاوز صافي الفاتورة — عدّل المبلغ أو اضغط «ضبط مطابق».';
      return;
    }

    if (st.isSaleChange || st.isPurchUsdChange) {
      const chgLbl = st.isPurchUsdChange ? 'باقي ليرة مسترد من المورد' : 'باقي مرجع للزبون';
      bar.className = 'v106-pay-check is-warn';
      bar.textContent = `💵 فحص الدفع: مدفوع (${st.paidSummary}) لصافي ${fmtInvCurrText(st.net, st.curr)} • ${chgLbl}: ${st.changeSummary} (سيُطلب تأكيد عند الترحيل).`;
      return;
    }

    if (st.remCredit <= 0) {
      bar.className = 'v106-pay-check is-ok';
      bar.textContent = `✓ فحص الدفع: المبلغ المدفوع (${st.paidSummary}) مطابق تماماً لصافي الفاتورة (${fmtInvCurrText(st.net, st.curr)}).`;
      return;
    }

    if (!st.hasParty) {
      bar.className = 'v106-pay-check is-danger';
      bar.textContent = `⛔ فاتورة نقدي مباشر (بدون ${st.partyLabel}): الصافي ${fmtInvCurrText(st.net, st.curr)} والمتبقي ${fmtInvCurrText(st.remCredit, st.curr)} — أدخل كامل المبلغ المدفوع أو اختر ${st.partyLabel} لترحيل المتبقي على الذمة.`;
      return;
    }

    if (st.isUnpaid) {
      bar.className = 'v106-pay-check is-credit';
      bar.textContent = `📋 فحص الدفع: حقول الدفع فارغة — سيُرحّل كامل الصافي (${fmtInvCurrText(st.net, st.curr)}) على ذمة «${st.partyName}» بعد تأكيدك.`;
      return;
    }

    bar.className = 'v106-pay-check is-warn';
    bar.textContent = `⚠️ فحص الدفع (تسديد جزئي): المدفوع ${st.paidSummary} • المتبقي ${fmtInvCurrText(st.remCredit, st.curr)} سيُقيّد ذمة على «${st.partyName}» بعد تأكيدك.`;
  }

  async function v106PostInvoice() {
    const st = computeInvoicePayState();
    if (st.isEmpty || st.discInvalid || st.isOverpayError || st.splitInvalid) {
      if (typeof origPostInvoice === 'function') return await origPostInvoice.apply(this, arguments);
      return;
    }

    if (st.remCredit > 0 && !st.hasParty) {
      toast(
        `لا يمكن ترحيل فاتورة «نقدي مباشر» مع وجود متبقي (${fmtInvCurrText(st.remCredit, st.curr)}) — أدخل كامل المبلغ المدفوع أو اختر ${st.partyLabel} أولاً`,
        'error'
      );
      const targetInp = document.getElementById(st.curr === 'USD' ? 'inv-paid-usd' : 'inv-paid-syp');
      if (targetInp && !targetInp.disabled) {
        try { targetInp.focus(); } catch (_) {}
      }
      return;
    }

    if (typeof uiConfirm === 'function') {
      if (st.remCredit > 0 && st.isUnpaid) {
        const ok = await uiConfirm(
          `لم يتم إدخال أي مبلغ في حقول الدفع.\n• النوع: ${st.typeLabel}\n• ${st.partyLabel}: ${st.partyName}\n• المبلغ المُرحّل ذمة بالكامل: ${fmtInvCurrText(st.net, st.curr)}\n\nهل تؤكد ترحيل الفاتورة كـ «آجل بالكامل»؟`,
          '📋 تأكيد ترحيل فاتورة آجلة بالكامل',
          'نعم، رحّلها آجلة'
        );
        if (!ok) return;
      } else if (st.remCredit > 0) {
        const ok = await uiConfirm(
          `المبلغ المدفوع أقل من صافي الفاتورة:\n• النوع: ${st.typeLabel}\n• ${st.partyLabel}: ${st.partyName}\n• صافي الفاتورة: ${fmtInvCurrText(st.net, st.curr)}\n• المدفوع نقداً: ${st.paidSummary}\n• المتبقي على الذمة: ${fmtInvCurrText(st.remCredit, st.curr)}\n\nهل تؤكد الترحيل وتقييد المتبقي على الذمة؟`,
          '⚠️ تأكيد تسديد جزئي وترحيل الذمة',
          'نعم، رحّل وقيد الذمة'
        );
        if (!ok) return;
      } else if (st.isSaleChange || st.isPurchUsdChange) {
        const chgTitle = st.isPurchUsdChange ? 'باقي ليرة مسترد من المورد' : 'الباقي (الفراطة) المرجع للزبون';
        const ok = await uiConfirm(
          `• النوع: ${st.typeLabel}\n• صافي الفاتورة: ${fmtInvCurrText(st.net, st.curr)}\n• المقبوض/المدفوع: ${st.paidSummary}\n• ${chgTitle}: ${st.changeSummary}\n\nهل تؤكد الترحيل وتسوية الباقي المذكور؟`,
          '💵 تأكيد الباقي المرجع قبل الترحيل',
          'نعم، تأكيد وترحيل'
        );
        if (!ok) return;
      }
    }

    if (typeof origPostInvoice === 'function') {
      return await origPostInvoice.apply(this, arguments);
    }
  }

  function bindInvoicePayCheckListeners() {
    hideExactCashButton();
    ensureInvoicePayCheckBar();

    const partyEl = document.getElementById('inv-party');
    if (partyEl && !partyEl.dataset.v106PayBound) {
      partyEl.dataset.v106PayBound = '1';
      partyEl.addEventListener('change', syncInvoicePayCheckUI);
    }
    syncInvoicePayCheckUI();
  }

  // =========================================================================
  // INSTALL PATCH AFTER ALL SCRIPTS PARSE
  // =========================================================================
  function installV106Patch() {
    if (v106Installed) return;
    v106Installed = true;

    injectV106Styles();
    updateVersionBadgesUI();
    injectAddAccountV106UI();
    injectAccountPermModalV106UI();
    injectVoucherAccFxUI();
    bindInvoicePayCheckListeners();

    if (typeof window.exportActiveInvoicePdf === 'function') {
      origExportActiveInvoicePdf = window.exportActiveInvoicePdf;
      window.exportActiveInvoicePdf = function (opts = {}) {
        const res = origExportActiveInvoicePdf.apply(this, arguments);
        syncInvoiceReverseButtons(getActiveInv(), Boolean(opts && opts.isDraft));
        return res;
      };
    }
    if (typeof window.openInvoiceDetailModal === 'function') {
      origOpenInvoiceDetailModal = window.openInvoiceDetailModal;
      window.openInvoiceDetailModal = async function (invoiceId) {
        const res = await origOpenInvoiceDetailModal.apply(this, arguments);
        syncInvoiceReverseButtons(getActiveInv(), false);
        return res;
      };
    }
    window.reverseActiveInvoice = v106ReverseActiveInvoice;

    window.canEditAccountPerm = v106CanEditAccountPerm;
    window.onAccountParentChange = v106OnAccountParentChange;
    window.saveAccount = v106SaveAccount;
    window.openAccountPermModal = v106OpenAccountPermModal;
    window.submitAccountPermUpdate = v106SubmitAccountPermUpdate;
    window.renderAccountsTreeTable = v106RenderAccountsTreeTable;

    if (typeof window.recalcInvoiceTotals === 'function') {
      origRecalcInvoiceTotals = window.recalcInvoiceTotals;
      window.recalcInvoiceTotals = function () {
        const res = origRecalcInvoiceTotals.apply(this, arguments);
        syncInvoicePayCheckUI();
        return res;
      };
    }
    if (typeof window.onInvoiceTypeChange === 'function') {
      origOnInvoiceTypeChange = window.onInvoiceTypeChange;
      window.onInvoiceTypeChange = function () {
        const res = origOnInvoiceTypeChange.apply(this, arguments);
        syncInvoicePayCheckUI();
        return res;
      };
    }
    if (typeof window.onInvoiceCurrencyChange === 'function') {
      origOnInvoiceCurrencyChange = window.onInvoiceCurrencyChange;
      window.onInvoiceCurrencyChange = function () {
        const res = origOnInvoiceCurrencyChange.apply(this, arguments);
        syncInvoicePayCheckUI();
        return res;
      };
    }
    if (typeof window.postInvoice === 'function') {
      origPostInvoice = window.postInvoice;
      window.postInvoice = v106PostInvoice;
    }

    if (typeof window.openVoucherKindForm === 'function') {
      origOpenVoucherKindForm = window.openVoucherKindForm;
      window.openVoucherKindForm = function (vType, titleText) {
        const res = origOpenVoucherKindForm.apply(this, arguments);
        const prof = getProfile();
        const modeEl = document.getElementById('vch-mode');
        if (prof?.role === 'purchasing' && vType === 'receipt' && modeEl) {
          modeEl.value = 'account';
          if (typeof window.onVoucherModeChange === 'function') window.onVoucherModeChange();
        }
        v106AccFxAnchor = 'rate';
        const rInp = document.getElementById('v106-acc-fx-rate');
        const tInp = document.getElementById('v106-acc-fx-target');
        if (rInp) rInp.value = String(getOfficialRate());
        if (tInp) tInp.value = '';
        syncVoucherAccFxUI({ source: 'open' });
        return res;
      };
    }
    if (typeof window.onVoucherModeChange === 'function') {
      origOnVoucherModeChange = window.onVoucherModeChange;
      window.onVoucherModeChange = function () {
        const res = origOnVoucherModeChange.apply(this, arguments);
        syncVoucherAccFxUI({ source: 'mode' });
        return res;
      };
    }
    if (typeof window.onVoucherTypeChange === 'function') {
      origOnVoucherTypeChange = window.onVoucherTypeChange;
      window.onVoucherTypeChange = function () {
        const res = origOnVoucherTypeChange.apply(this, arguments);
        syncVoucherAccFxUI({ source: 'type' });
        return res;
      };
    }
    window.filterVchAccounts = v106FilterVchAccounts;
    if (typeof window.submitVoucher === 'function') {
      origSubmitVoucher = window.submitVoucher;
      window.submitVoucher = v106SubmitVoucher;
    }

    if (typeof window.refreshAllData === 'function') {
      origRefreshAllData = window.refreshAllData;
      window.refreshAllData = async function () {
        const res = await origRefreshAllData.apply(this, arguments);
        await ensureAccountsV106Fields();
        renderBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', getCheckedBranchIds('v106-add-br-chk'));
        bindInvoicePayCheckListeners();
        return res;
      };
    }

    setTimeout(function () {
      ensureAccountsV106Fields();
      v106OnAccountParentChange();
      bindInvoicePayCheckListeners();
    }, 800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installV106Patch);
  } else {
    installV106Patch();
  }
})();
