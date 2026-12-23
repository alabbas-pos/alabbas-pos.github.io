// =========================================================================
// POS SMART ERP v129 — MODULE 2: ERP Accounting Reports, Partners & Excel
// =========================================================================
    // =========================================================================
    // 5. ERP ACCOUNTING REPORTS (TRIAL BALANCE, INCOME STMT, BALANCE SHEET, GL)
    // =========================================================================
    function getReportFilters() {
      const dateFrom = (document.getElementById('rep-date-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('rep-date-to')?.value || '').trim() || null;
      const brVal = (userProfile.role === 'admin' || userProfile.role === 'purchasing')
        ? (document.getElementById('rep-branch-filter')?.value || 'all')
        : String(userProfile.branch_id);
      const branchId = brVal === 'all' ? null : Number(brVal);
      const periodLabel = (dateFrom && dateTo) ? (dateFrom === dateTo ? `تاريخ: ${dateFrom}` : `من ${dateFrom} إلى ${dateTo}`) : (dateTo ? `حتى ${dateTo}` : 'كامل الفترة');
      const scopeLabel = branchId ? getBranchName(branchId) : 'كافة الفروع (إجمالي)';
      return { dateFrom, dateTo, branchId, periodLabel, scopeLabel };
    }

    // Chart of Accounts (v106.1 Native: Currency + Branch Permissions + Group 2 Advances)
    const ACC_PERM_BLOCKED_ROLES = new Set([
      'cash_usd', 'cash_syp', 'cash_in_transit', 'inventory', 'stock_in_transit',
      'ar_control', 'ap_control', 'interbranch', 'sales', 'sales_return',
      'sales_discount', 'cogs', 'income_summary', 'accum_depr', 'retained_earnings',
      'stock_gain', 'stock_loss', 'fx_gain', 'fx_loss', 'depreciation_expense'
    ]);

    function renderAccountBranchCheckboxes(containerId, inputClass, selectedIds) {
      const el = document.getElementById(containerId);
      if (!el) return;
      const branches = (state.branches || []).filter(b => b.is_active !== false);
      const selSet = new Set((selectedIds || []).map(Number));
      if (!branches.length) {
        el.innerHTML = `<div class="text-xs text-muted">لا توجد فروع محمّلة بعد</div>`;
        return;
      }
      el.innerHTML = branches.map(b => `
        <label class="v106-br-item">
          <input type="checkbox" class="${inputClass}" value="${b.id}" ${selSet.has(Number(b.id)) ? 'checked' : ''} />
          <span>${escapeHtmlText(b.name)}</span>
        </label>
      `).join('');
    }

    function getCheckedAccountBranchIds(inputClass) {
      return Array.from(document.querySelectorAll(`.${inputClass}:checked`))
        .map(el => Number(el.value))
        .filter(n => Number.isFinite(n) && n > 0);
    }

    function clearAccountBranchCheckboxes(inputClass) {
      document.querySelectorAll(`.${inputClass}`).forEach(chk => { chk.checked = false; });
    }

    function onAccountParentChange() {
      document.getElementById('acc-perms-wrap')?.classList.remove('hidden');
      document.getElementById('v106-acc-extra-wrap')?.classList.remove('hidden');
      const grid = document.getElementById('v106-acc-branches-grid');
      if (grid && !grid.querySelector('.v106-add-br-chk')) {
        renderAccountBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', []);
      }
    }

    function openAccountsSubView(view = 'menu', skipPush = false) {
      const hub = document.getElementById('acc-hub-menu');
      const addEl = document.getElementById('acc-sub-add');
      const listEl = document.getElementById('acc-sub-list');
      if (!hub || !addEl || !listEl) return;
      const v = (view === 'add' || view === 'list') ? view : 'menu';
      hub.classList.toggle('hidden', v !== 'menu');
      addEl.classList.toggle('hidden', v !== 'add');
      listEl.classList.toggle('hidden', v !== 'list');
      if (v === 'menu') {
        setSubScreenTitle('دليل الحسابات (الشجرة القياسية)');
      } else if (v === 'add') {
        setSubScreenTitle('إضافة حساب جديد');
        if (typeof renderAccountBranchCheckboxes === 'function') {
          renderAccountBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', getCheckedAccountBranchIds('v106-add-br-chk'));
        }
      } else {
        setSubScreenTitle('دليل الحسابات القياسي');
        renderAccountsTreeTable();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush && v !== 'menu') pushNavHistory('acc-' + v);
    }

    async function saveAccount() {
      const parentId = Number(document.getElementById('acc-parent')?.value || 0);
      const code = (document.getElementById('acc-code')?.value || '').trim();
      const name = (document.getElementById('acc-name')?.value || '').trim();
      if (!parentId || !code || !name) { toast('أكمل الحساب الأب والرمز والاسم', 'error'); return; }
      const allowBr = Boolean(document.getElementById('acc-allow-branch')?.checked);
      const allowPurch = Boolean(document.getElementById('acc-allow-purch')?.checked);
      const currVal = (document.getElementById('acc-currency')?.value || '').trim() || null;
      const brIds = getCheckedAccountBranchIds('v106-add-br-chk');

      const { error } = await sb.rpc('rpc_create_account', {
        p_parent_id: parentId,
        p_code: code,
        p_name: name,
        p_allow_branch_user: allowBr,
        p_allow_purchasing_user: allowPurch,
        p_allowed_branch_ids: brIds.length ? brIds : null,
        p_currency: currVal
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast('تمت إضافة الحساب في الشجرة بنجاح!', 'success');
      const codeEl = document.getElementById('acc-code');
      const nameEl = document.getElementById('acc-name');
      const currEl = document.getElementById('acc-currency');
      if (codeEl) codeEl.value = '';
      if (nameEl) nameEl.value = '';
      if (currEl) currEl.value = '';
      clearAccountBranchCheckboxes('v106-add-br-chk');
      await refreshAllData();
      renderAccountsTreeTable();
      filterVchAccounts();
    }

    function canEditAccountPerm(a) {
      return Boolean(a && !a.is_group && !ACC_PERM_BLOCKED_ROLES.has(a.account_role));
    }

    async function openAccountPermModal(accountId) {
      if (typeof ensureAccountsMetaFields === 'function') await ensureAccountsMetaFields();
      const a = state.accounts.find(x => Number(x.id) === Number(accountId));
      if (!a) return;
      const grpNames = { 1: '1 - الأصول', 2: '2 - الالتزامات', 3: '3 - حقوق الملكية', 4: '4 - الإيرادات', 5: '5 - التكاليف والمصاريف' };
      const canPerm = canEditAccountPerm(a);
      const isSys = Boolean(a.is_system);

      document.getElementById('accp-id').value = String(a.id);
      document.getElementById('accp-title').textContent = `✏️ تعديل الحساب [${a.code}]`;
      document.getElementById('accp-sub').textContent = `${grpNames[a.group_no] || a.group_no} • ${a.is_group ? 'حساب رئيسي' : (isSys ? 'حساب فرعي نظامي' : 'حساب فرعي مخصّص')}`;

      const nameEl = document.getElementById('accp-name');
      if (nameEl) nameEl.value = a.name || '';

      const currWrap = document.getElementById('accp-curr-wrap');
      const currSel = document.getElementById('accp-currency');
      const currLockNote = document.getElementById('accp-curr-lock-note');
      if (currWrap && currSel) {
        const showCurr = !a.is_group && canPerm;
        currWrap.classList.toggle('hidden', !showCurr);
        currSel.value = a.currency || '';
        currSel.disabled = isSys;
        currLockNote?.classList.toggle('hidden', !(showCurr && isSys));
      }

      document.getElementById('accp-perms-section')?.classList.toggle('hidden', !canPerm);
      document.getElementById('accp-name-only-note')?.classList.toggle('hidden', canPerm);

      if (canPerm) {
        document.getElementById('accp-branch').checked = Boolean(a.allow_branch_user);
        document.getElementById('accp-purch').checked = Boolean(a.allow_purchasing_user);
        document.getElementById('accp-purch-wrap')?.classList.remove('hidden');
        renderAccountBranchCheckboxes(
          'v106-accp-branches-grid',
          'v106-edit-br-chk',
          Array.isArray(a.allowed_branch_ids) ? a.allowed_branch_ids : []
        );
      }

      document.getElementById('acc-perm-modal')?.classList.remove('hidden');
      pushNavHistory('modal-accp');
      setTimeout(() => { nameEl?.focus(); nameEl?.select?.(); }, 60);
    }

    function closeAccountPermModal() {
      document.getElementById('acc-perm-modal')?.classList.add('hidden');
    }

    async function submitAccountPermUpdate() {
      const accId = Number(document.getElementById('accp-id')?.value || 0);
      const a = state.accounts.find(x => Number(x.id) === accId);
      if (!a) return;

      const newName = (document.getElementById('accp-name')?.value || '').trim();
      if (!newName) { toast('يرجى إدخال اسم الحساب', 'error'); return; }

      const canPerm = canEditAccountPerm(a);
      const isSys = Boolean(a.is_system);
      const newCurr = (!a.is_group && canPerm && !isSys)
        ? ((document.getElementById('accp-currency')?.value || '').trim() || null)
        : (a.currency || null);

      const allowBr = canPerm ? Boolean(document.getElementById('accp-branch')?.checked) : Boolean(a.allow_branch_user);
      const allowPurch = canPerm ? Boolean(document.getElementById('accp-purch')?.checked) : Boolean(a.allow_purchasing_user);
      const brIds = canPerm ? getCheckedAccountBranchIds('v106-edit-br-chk') : (Array.isArray(a.allowed_branch_ids) ? a.allowed_branch_ids : []);
      const nextBrIds = brIds.length ? brIds : null;

      const patch = {};
      if (newName !== (a.name || '')) patch.name = newName;
      if (!a.is_group && canPerm && !isSys && newCurr !== (a.currency || null)) patch.currency = newCurr;

      const prevBrKey = JSON.stringify((Array.isArray(a.allowed_branch_ids) ? a.allowed_branch_ids : []).map(Number).sort((x, y) => x - y));
      const nextBrKey = JSON.stringify((nextBrIds || []).map(Number).sort((x, y) => x - y));
      const permsChanged = canPerm && (
        allowBr !== Boolean(a.allow_branch_user) ||
        allowPurch !== Boolean(a.allow_purchasing_user) ||
        prevBrKey !== nextBrKey
      );

      if (!Object.keys(patch).length && !permsChanged) {
        closeAccountPermModal();
        toast('لم يتم تغيير أي بيانات', 'info');
        return;
      }

      const btn = document.getElementById('btn-save-accp');
      if (btn) btn.disabled = true;
      try {
        if (Object.keys(patch).length > 0) {
          const { error: uErr } = await sb.from('accounts').update(patch).eq('id', accId);
          if (uErr) { toast('خطأ في تحديث الحساب: ' + uErr.message, 'error'); return; }
          if (patch.name !== undefined) a.name = patch.name;
          if (Object.prototype.hasOwnProperty.call(patch, 'currency')) a.currency = patch.currency;
        }
        if (permsChanged) {
          const { error: pErr } = await sb.rpc('rpc_update_account_permissions', {
            p_account_id: accId,
            p_allow_branch_user: allowBr,
            p_allow_purchasing_user: allowPurch,
            p_allowed_branch_ids: nextBrIds
          });
          if (pErr) { toast('خطأ في حفظ الصلاحية: ' + pErr.message, 'error'); return; }
          a.allow_branch_user = allowBr;
          a.allow_purchasing_user = allowPurch;
          a.allowed_branch_ids = nextBrIds;
        }
        closeAccountPermModal();
        toast(`تم تحديث الحساب [${a.code}] «${a.name}» بنجاح ✓`, 'success');
        renderHeaderAndSelectors();
        filterVchAccounts();
        filterRepAccounts(false);
        renderAccountsTreeTable();
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    function formatAccountPermLabel(a, plainText = false) {
      if (a.is_group) return '—';
      let base;
      if (a.allow_branch_user && a.allow_purchasing_user) base = 'الجميع';
      else if (a.allow_branch_user) base = 'إدارة + فروع';
      else if (a.allow_purchasing_user) base = 'إدارة + مشتريات';
      else base = 'المحاسب فقط';

      if (Array.isArray(a.allowed_branch_ids) && a.allowed_branch_ids.length > 0 && (a.allow_branch_user || a.allow_purchasing_user)) {
        const names = a.allowed_branch_ids.map(id => getBranchName(id)).join('، ');
        if (plainText) return `${base} (${names})`;
        return `${base}<div class="text-xs text-muted" style="margin-top:2px;">🏢 ${escapeHtmlText(names)}</div>`;
      }
      return base;
    }

    function renderAccountsTreeTable() {
      const grid = document.getElementById('v106-acc-branches-grid');
      if (grid && !grid.querySelector('.v106-add-br-chk')) {
        renderAccountBranchCheckboxes('v106-acc-branches-grid', 'v106-add-br-chk', []);
      }
      const tbody = document.getElementById('accounts-list-body'); if (!tbody) return;
      if (state.accounts.length > 0 && !('allowed_branch_ids' in state.accounts[0]) && typeof ensureAccountsMetaFields === 'function') {
        ensureAccountsMetaFields().then(() => { if (tbody.isConnected) renderAccountsTreeTable(); });
      }
      const q = (document.getElementById('accounts-search')?.value || '').trim().toLowerCase();
      const grpNames = { 1: '1 - الأصول', 2: '2 - الالتزامات', 3: '3 - حقوق الملكية', 4: '4 - الإيرادات', 5: '5 - التكاليف والمصاريف' };
      const list = state.accounts.filter(a => !q || String(a.code || '').toLowerCase().includes(q) || String(a.name || '').toLowerCase().includes(q));
      tbody.innerHTML = list.map(a => {
        const permHtml = formatAccountPermLabel(a);
        const currBadge = a.currency
          ? `<span class="v106-curr-pill ${a.currency === 'USD' ? 'v106-curr-usd' : 'v106-curr-syp'}">${a.currency === 'USD' ? '$' : 'ل.س'}</span>`
          : '';
        const editBtn = `<button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openAccountPermModal(${a.id})" title="تعديل اسم الحساب وصلاحياته">${uiIcon('edit')} تعديل</button>`;
        return `
          <tr style="cursor:pointer;${a.is_group ? 'background:#e6f4ef;font-weight:800;' : ''}" onclick="openAccountStatementPanel(${a.id})">
            <td class="num font-bold">${escapeHtmlText(a.code)}</td>
            <td style="${a.is_group ? 'font-weight:800;color:var(--primary-dark);' : 'padding-right:22px;'}">${a.is_group ? '📂 ' : '↳ '}${escapeHtmlText(a.name)}${currBadge}</td>
            <td class="text-xs">${grpNames[a.group_no] || a.group_no}</td>
            <td>${a.is_group ? '<span class="badge badge-info">رئيسي</span>' : '<span class="badge badge-gray">فرعي</span>'}</td>
            <td class="text-xs">${permHtml}</td>
            <td><div class="flex items-center gap-1 flex-wrap"><button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openAccountStatementPanel(${a.id})">${uiIcon('book')} كشف</button>${editBtn}</div></td>
          </tr>`;
      }).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حسابات</td></tr>`;
    }

    function exportAccountsTreePdf() {
      const q = (document.getElementById('accounts-search')?.value || '').trim().toLowerCase();
      const grpNames = { 1: '1 - الأصول', 2: '2 - الالتزامات', 3: '3 - حقوق الملكية', 4: '4 - الإيرادات', 5: '5 - التكاليف والمصاريف' };
      const list = (state.accounts || [])
        .filter(a => !q || String(a.code || '').toLowerCase().includes(q) || String(a.name || '').toLowerCase().includes(q))
        .sort((a, b) => String(a.code || '').localeCompare(String(b.code || '')));
      if (!list.length) { toast('لا توجد حسابات مطابقة للتصدير', 'info'); return; }

      const groupsCount = list.filter(a => a.is_group).length;
      const leavesCount = list.length - groupsCount;
      const rowsHtml = list.map(a => {
        const currTxt = a.is_group ? '—' : (a.currency === 'USD' ? 'دولار ($)' : (a.currency === 'SYP' ? 'ليرة (ل.س)' : 'متعدد'));
        const permTxt = formatAccountPermLabel(a, true);
        return `
          <tr style="${a.is_group ? 'background:#e6f4ef;font-weight:800;' : ''}">
            <td class="num bold">${escapeHtmlText(a.code)}</td>
            <td style="text-align:right;${a.is_group ? 'font-weight:800;color:#0f3d39;' : 'padding-right:18px;'}">${a.is_group ? '📂 ' : '↳ '}${escapeHtmlText(a.name)}</td>
            <td>${escapeHtmlText(grpNames[a.group_no] || String(a.group_no || ''))}</td>
            <td>${a.is_group ? 'رئيسي' : 'فرعي'}</td>
            <td>${escapeHtmlText(currTxt)}</td>
            <td>${escapeHtmlText(permTxt)}</td>
          </tr>`;
      }).join('');

      openStyledPrintPdf({
        reportTitle: 'دليل الحسابات القياسي (الشجرة المحاسبية)',
        metaItems: [
          ...(q ? [{ label: 'فلتر البحث', value: q }] : []),
          { label: 'إجمالي الحسابات', value: `${fmt(list.length, 0)} حساب` }
        ],
        summaryBoxes: [
          { label: 'الحسابات الرئيسية', value: fmt(groupsCount, 0), num: true },
          { label: 'الحسابات الفرعية', value: fmt(leavesCount, 0), num: true, accent: true },
          { label: 'الإجمالي', value: fmt(list.length, 0), num: true }
        ],
        headers: ['الرمز', 'اسم الحساب', 'المجموعة', 'النوع', 'العملة', 'صلاحية الظهور'],
        rowsHtml,
        footerNote: 'دليل الحسابات المعتمد — التعديل على الأسماء لا يؤثر على الأرقام أو القيود المرحّلة',
        showSignatures: false
      });
    }

    // Dashboard Summary
    async function fetchDashboardSummary() {
      const f = getReportFilters();
      document.getElementById('rep-today-date').textContent = `${f.periodLabel} • ${f.scopeLabel}`;
      const { data, error } = await sb.rpc('rpc_get_dashboard_summary', {
        p_date_from: f.dateFrom, p_date_to: f.dateTo, p_branch_id: f.branchId
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      cachedDashboardSummary = { ...data, ...f };
      if (data.net_sales_syp !== null) document.getElementById('rep-sales-syp').innerHTML = fmtSypHtml(data.net_sales_syp, 0);
      if (data.net_sales_usd !== null) document.getElementById('rep-sales-usd').textContent = `$${fmt(data.net_sales_usd, 3)}`;
      if (data.net_purch_syp !== null) document.getElementById('rep-purch-syp').innerHTML = fmtSypHtml(data.net_purch_syp, 0);
      if (data.net_purch_usd !== null) document.getElementById('rep-purch-usd').textContent = `$${fmt(data.net_purch_usd, 3)}`;
      if (userProfile.role === 'admin') {
        const pUsd = Number(data.net_profit_usd || 0);
        const pSyp = Number(data.net_profit_syp || 0);
        const uEl = document.getElementById('rep-profit-usd');
        const sEl = document.getElementById('rep-profit-syp');
        uEl.textContent = `${pUsd < 0 ? '-' : ''}$${fmt(Math.abs(pUsd), 3)}`;
        sEl.innerHTML = fmtSypHtml(pSyp, 0);
        uEl.style.color = pUsd >= 0 ? '#14532d' : '#b91c1c';
        sEl.style.color = pSyp >= 0 ? '#14532d' : '#b91c1c';
      }
    }

    // Trial Balance
    async function fetchTrialBalance() {
      const f = getReportFilters();
      document.getElementById('tb-list-body').innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">جاري احتساب ميزان المراجعة...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_get_trial_balance', {
        p_date_from: f.dateFrom, p_date_to: f.dateTo, p_branch_id: f.branchId, p_exclude_closing: false
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      cachedTrialBalance = { ...data, ...f };
      renderTrialBalance();
    }
    function renderTrialBalance() {
      if (!cachedTrialBalance) return;
      const d = cachedTrialBalance;
      const curr = document.getElementById('tb-currency')?.value || 'USD';
      const r = d.exchange_rate || state.settings.exchange_rate || 15000;
      const fVal = (v) => Math.abs(v) < 0.0001 ? '—' : fmtMoney(v, curr, r);
      const t = d.totals;

      document.getElementById('tb-tot-dr').textContent = fmtMoney(t.ending_debit_usd, curr, r);
      document.getElementById('tb-tot-cr').textContent = fmtMoney(t.ending_credit_usd, curr, r);
      document.getElementById('tb-tot-diff').textContent = fmtMoney(t.diff_usd, curr, r);
      const badge = document.getElementById('tb-status-badge');
      badge.textContent = t.is_balanced ? 'متوازن 100% ✓' : 'غير متوازن!';
      badge.className = t.is_balanced ? 'badge badge-success' : 'badge badge-danger';

      document.getElementById('tb-list-body').innerHTML = (d.rows || []).map(row => `
        <tr style="cursor:pointer;" onclick="openAccountStatementPanel(${row.account_id})">
          <td class="num font-bold">${row.code}</td>
          <td class="font-bold" style="color:var(--primary-dark);">${escapeHtmlText(row.name)}</td>
          <td class="num text-xs">${fVal(row.opening_debit_usd)}</td>
          <td class="num text-xs">${fVal(row.opening_credit_usd)}</td>
          <td class="num">${fVal(row.period_debit_usd)}</td>
          <td class="num">${fVal(row.period_credit_usd)}</td>
          <td class="num font-bold" style="color:#b91c1c;">${fVal(row.ending_debit_usd)}</td>
          <td class="num font-bold" style="color:#15803d;">${fVal(row.ending_credit_usd)}</td>
        </tr>`).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد قيود مرحّلة بعد</td></tr>`;
    }
    function exportTrialBalancePdf() {
      if (!cachedTrialBalance) return;
      const d = cachedTrialBalance;
      const curr = document.getElementById('tb-currency')?.value || 'USD';
      const r = d.exchange_rate || 15000;
      const fVal = (v) => Math.abs(v) < 0.0001 ? '—' : fmtMoney(v, curr, r);
      const rowsHtml = (d.rows || []).map(row => `
        <tr><td class="num bold">${row.code}</td><td>${escapeHtmlText(row.name)}</td><td class="num">${fVal(row.opening_debit_usd)}</td><td class="num">${fVal(row.opening_credit_usd)}</td><td class="num">${fVal(row.period_debit_usd)}</td><td class="num">${fVal(row.period_credit_usd)}</td><td class="num bold">${fVal(row.ending_debit_usd)}</td><td class="num bold">${fVal(row.ending_credit_usd)}</td></tr>`).join('');
      openStyledPrintPdf({
        reportTitle: `ميزان المراجعة (${curr})`,
        metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }],
        summaryBoxes: [
          { label: 'إجمالي الأرصدة المدينة', value: fmtMoney(d.totals.ending_debit_usd, curr, r), num: true },
          { label: 'إجمالي الأرصدة الدائنة', value: fmtMoney(d.totals.ending_credit_usd, curr, r), num: true },
          { label: 'الحالة', value: d.totals.is_balanced ? 'متوازن 100% ✓' : 'غير متوازن', accent: true }
        ],
        headers: ['الرمز', 'الحساب', 'افتتاحي مدين', 'افتتاحي دائن', 'حركة مدين', 'حركة دائن', 'رصيد مدين', 'رصيد دائن'],
        rowsHtml, footerNote: 'ميزان المراجعة الرسمي — ' + getCompanyName()
      });
    }

    // Income Statement & Operating Expenses
    async function fetchIncomeStatement() {
      const f = getReportFilters();
      const { data, error } = await sb.rpc('rpc_get_income_statement', {
        p_date_from: f.dateFrom, p_date_to: f.dateTo, p_branch_id: f.branchId
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      cachedIncomeStmt = { ...data, ...f };
      renderIncomeStatementUI();
    }

    function renderIncomeStatementUI() {
      if (!cachedIncomeStmt) return;
      const d = cachedIncomeStmt;
      const curr = document.getElementById('inc-currency')?.value || 'USD';
      const r = d.exchange_rate || state.settings.exchange_rate || 15000;
      const fVal = (v) => fmtMoney(v, curr, r);
      const pct = (v) => d.net_sales_usd > 0 ? `${Number(((v / d.net_sales_usd) * 100).toFixed(1))}%` : '—';

      document.getElementById('inc-stmt-scope').textContent = `${d.periodLabel} • ${d.scopeLabel}`;
      document.getElementById('inc-hdr-curr').textContent = `المبلغ (${curr === 'SYP' ? 'ل.س' : '$ USD'}) / % من المبيعات`;

      const rows = [
        { key: 'gross_sales', sign: '+', signType: 'plus', label: '[41100] إجمالي المبيعات', usd: d.gross_sales_usd, style: 'bold' },
        ...(d.sales_return_usd > 0 ? [{ key: 'ret', sign: '−', signType: 'minus', label: '[41200] مرتجع المبيعات', usd: d.sales_return_usd, style: 'minus' }] : []),
        ...(d.sales_discount_usd > 0 ? [{ key: 'disc', sign: '−', signType: 'minus', label: '[41300] الحسم المسموح به', usd: d.sales_discount_usd, style: 'minus' }] : []),
        { key: 'sales', sign: '=', signType: 'eq', label: 'صافي المبيعات', usd: d.net_sales_usd, style: 'subtotal' },
        { key: 'cogs', sign: '−', signType: 'minus', label: '[51000] تكلفة البضاعة المباعة وفروقات الجرد', usd: d.total_cogs_usd, style: 'minus' },
        { key: 'gross', sign: '=', signType: 'eq', label: 'مجمل الربح التشغيلي', usd: d.gross_profit_usd, style: 'subtotal' },
        { key: 'rev', sign: '+', signType: 'plus', label: '[42000] الإيرادات الإضافية وأرباح فروقات الصرف', usd: d.total_other_rev_usd, style: 'plus' },
        { key: 'exp', sign: '−', signType: 'minus', label: '[52000] المصاريف التشغيلية والاهتلاك وخسائر الصرف', usd: d.total_op_exp_usd, style: 'minus', expandable: true },
        { key: 'net', sign: '=', signType: 'eq', label: d.net_profit_usd >= 0 ? 'صافي الربح الإجمالي' : 'صافي الخسارة الإجمالية', usd: d.net_profit_usd, style: 'final' }
      ];

      const expBreak = d.exp_breakdown || [];
      document.getElementById('income-stmt-body').innerHTML = rows.map(row => {
        const signCls = row.signType === 'minus' ? 'fin-sign-minus' : (row.signType === 'plus' ? 'fin-sign-plus' : 'fin-sign-eq');
        let rowCls = 'fin-row'; let amtColor = 'var(--secondary)';
        if (row.style === 'subtotal') { rowCls += ' fin-row-subtotal'; amtColor = row.usd >= 0 ? '#0f766e' : '#b91c1c'; }
        else if (row.style === 'final') { rowCls += row.usd >= 0 ? ' fin-row-final-pos' : ' fin-row-final-neg'; amtColor = row.usd >= 0 ? '#14532d' : '#b91c1c'; }
        else if (row.style === 'minus') amtColor = '#b91c1c';
        else if (row.style === 'plus') amtColor = '#15803d';

        if (row.expandable && expBreak.length) {
          const subs = expBreak.map(g => `<div class="fin-exp-subrow" style="cursor:pointer;" title="اضغط لعرض كشف حركة الحساب" onclick="openAccountStatementPanel(${g.account_id})"><div><span class="num text-xs text-muted">[${g.code}]</span> <strong style="color:var(--primary-dark);">${escapeHtmlText(g.name)}</strong> <span class="text-xs text-muted">(${g.count})</span></div><div class="num font-bold" style="color:#b91c1c;">${fVal(g.amount_usd)}</div></div>`).join('');
          return `
            <div class="${rowCls} fin-row-clickable" onclick="toggleIncomeExpensesBreakdown()">
              <div class="fin-row-left"><span class="fin-sign ${signCls}">${row.sign}</span><div class="fin-row-title">${row.label} <span class="fin-exp-toggle-pill" id="inc-exp-pill">▾ تفاصيل (${expBreak.length})</span></div></div>
              <div class="fin-row-right"><span class="fin-row-amt num" style="color:${amtColor};">${fVal(row.usd)}</span><span class="fin-row-pct">${pct(row.usd)}</span></div>
            </div>
            <div id="inc-exp-breakdown" class="fin-exp-breakdown hidden">${subs}</div>`;
        }
        return `
          <div class="${rowCls}">
            <div class="fin-row-left"><span class="fin-sign ${signCls}">${row.sign}</span><div class="fin-row-title">${row.label}</div></div>
            <div class="fin-row-right"><span class="fin-row-amt num" style="color:${amtColor};">${fVal(row.usd)}</span><span class="fin-row-pct">${pct(row.usd)}</span></div>
          </div>`;
      }).join('');

      lastFinancialReportSnapshot = { ...(lastFinancialReportSnapshot || {}), income: d, incomeRows: rows, incCurr: curr };
    }

    function toggleIncomeExpensesBreakdown() {
      const box = document.getElementById('inc-exp-breakdown');
      const pill = document.getElementById('inc-exp-pill');
      if (!box) return;
      const show = box.classList.contains('hidden');
      box.classList.toggle('hidden', !show);
      if (pill) pill.textContent = show ? '▴ إخفاء' : '▾ تفاصيل';
    }

    // Historical True Balance Sheet (Zero Plug!)
    async function fetchBalanceSheet() {
      const f = getReportFilters();
      const { data, error } = await sb.rpc('rpc_get_balance_sheet', {
        p_as_of_date: f.dateTo, p_branch_id: f.branchId
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      cachedBalanceSheet = { ...data, ...f };
      renderBalanceSheetUI();
    }

    function renderBalanceSheetUI() {
      if (!cachedBalanceSheet) return;
      const d = cachedBalanceSheet;
      const curr = document.getElementById('bs-currency')?.value || 'USD';
      const r = d.exchange_rate || state.settings.exchange_rate || 15000;
      const fVal = (v) => fmtMoney(v, curr, r);
      const totAssets = Number(d.totals.total_assets_usd || 0);
      const totLE = Number(d.totals.total_liab_equity_usd || 0);
      const calcPct = (v) => totAssets > 0 ? Number(((v / totAssets) * 100).toFixed(1)) : 0;
      const clampPct = (v) => totAssets > 0 ? Math.max(0, Math.min(100, Number(((Math.max(0, v) / totAssets) * 100).toFixed(1)))) : 0;

      document.getElementById('bs-assets-col-hdr').textContent = curr === 'SYP' ? 'القيمة (ل.س)' : 'القيمة ($ USD)';
      document.getElementById('bs-liab-col-hdr').textContent = curr === 'SYP' ? 'القيمة (ل.س)' : 'القيمة ($ USD)';

      const stBadge = document.getElementById('bs-balance-status');
      stBadge.textContent = d.totals.is_balanced ? `متوازنة 100% ✓ (حتى ${d.as_of_date})` : `فرق: $${fmt(d.totals.diff_usd, 3)}`;
      stBadge.className = d.totals.is_balanced ? 'badge badge-success' : 'badge badge-danger';

      const bsAssetsSections = [
        {
          title: '💵 [11000] الأصول المتداولة',
          total: d.totals.current_assets_usd,
          pct: calcPct(d.totals.current_assets_usd),
          rows: (d.current_assets || []).length
            ? d.current_assets.map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd) }))
            : [{ label: 'لا توجد أرصدة أصول متداولة', value: 0, pct: 0, muted: true }]
        },
        ...(d.fixed_assets?.length ? [{
          title: '🏢 [12000] الأصول الثابتة (بالصافي بعد الإهلاك)',
          total: d.totals.fixed_assets_usd,
          pct: calcPct(d.totals.fixed_assets_usd),
          rows: d.fixed_assets.map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd), isProfit: a.value_usd < 0 }))
        }] : [])
      ];

      const eqRows = [
        ...(d.equity_accounts || []).map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd), isProfit: a.value_usd < 0 })),
        ...(Math.abs(d.unclosed_profit_usd || 0) >= 0.005 ? [{ label: '[39000] صافي أرباح / خسائر الفترة غير المقفلة', value: d.unclosed_profit_usd, pct: calcPct(d.unclosed_profit_usd), isProfit: true }] : [])
      ];
      if (!eqRows.length) eqRows.push({ label: 'لا توجد أرصدة حقوق ملكية بعد', value: 0, pct: 0, muted: true });

      const bsLiabSections = [
        {
          title: '📑 [20000] الالتزامات والمطاليب',
          total: d.totals.total_liabilities_usd,
          pct: calcPct(d.totals.total_liabilities_usd),
          rows: (d.liabilities || []).length
            ? d.liabilities.map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd) }))
            : [{ label: 'لا توجد التزامات مسجلة', value: 0, pct: 0, muted: true }]
        },
        {
          title: '🏛️ [30000] حقوق الملكية',
          total: d.totals.total_equity_usd,
          pct: calcPct(d.totals.total_equity_usd),
          rows: eqRows
        }
      ];

      const renderSide = (sections, totalLabel, totalVal) => sections.map(sec => `
        <div class="bs-sec-hdr"><span>${sec.title}</span><span class="num">${fVal(sec.total)} (${sec.pct}%)</span></div>
        ${sec.rows.map(row => {
          const col = row.muted ? 'var(--muted)' : (row.isProfit ? (row.value >= 0 ? '#15803d' : '#b91c1c') : 'var(--secondary)');
          return `<div class="bs-row"><span class="bs-row-lbl" style="${row.muted ? 'color:var(--muted);' : ''}">${row.label}</span><div class="bs-row-val-wrap"><span class="bs-row-val num" style="color:${col};">${fVal(row.value)}</span>${!row.muted ? `<span class="bs-row-pct">${row.pct}%</span>` : ''}</div></div>`;
        }).join('')}`).join('') + `<div class="bs-side-total"><span>${totalLabel}</span><span class="num">${fVal(totalVal)}</span></div>`;

      document.getElementById('bs-assets-body').innerHTML = renderSide(bsAssetsSections, 'إجمالي الأصول (الموجودات)', totAssets);
      document.getElementById('bs-liab-body').innerHTML = renderSide(bsLiabSections, 'إجمالي الالتزامات وحقوق الملكية', totLE);

      lastFinancialReportSnapshot = { ...(lastFinancialReportSnapshot || {}), bs: d, bsCurr: curr, bsAssetsSections, bsLiabSections, bsTotalFormatted: fVal(totAssets) };
    }


    // Financial Analysis & Global Ratios Engine
    async function fetchFinancialAnalytics() {
      const f = getReportFilters();
      const { data, error } = await sb.rpc('rpc_get_financial_analytics', {
        p_date_from: f.dateFrom, p_date_to: f.dateTo, p_branch_id: f.branchId
      });
      if (error) { toast('خطأ في التحليل المالي: ' + error.message, 'error'); return; }
      cachedFinancialAnalytics = { ...data, ...f };
      renderFinancialAnalyticsUI();
    }

    function renderFinancialAnalyticsUI() {
      if (!cachedFinancialAnalytics) return;
      try {
      const d = cachedFinancialAnalytics;
      const curr = document.getElementById('an-currency')?.value || 'USD';
      const r = d.exchange_rate || state.settings.exchange_rate || 15000;
      const fVal = (v) => fmtMoney(v, curr, r);

      const tot = d.totals || {};
      const liq = d.liquidity || {};
      const prof = d.profitability || {};
      const eff = d.efficiency || {};
      const solv = d.solvency || {};
      const fx = d.fx_exposure || {};
      const alloc = d.allocation || { cash_usd: 0, stock_usd: 0, rec_usd: 0, fixed_usd: 0 };

      document.getElementById('an-scope-lbl').textContent = `النطاق: ${d.scopeLabel} • الفترة: ${d.periodLabel}`;
      document.getElementById('an-days-lbl').textContent = `مدة التحليل: ${d.period_days || 1} يوم • سعر الصرف: ${fmt(r, 0)} ل.س`;

      // Pending FX revaluation smart alert
      const pendFx = Number(fx.pending_fx_diff_usd || 0);
      const fxAlert = document.getElementById('an-fx-alert');
      if (Math.abs(pendFx) >= 0.05) {
        fxAlert.classList.remove('hidden');
        document.getElementById('an-fx-alert-text').innerHTML = `⚠️ يوجد فرق صرف غير مُعاد تقييمه قدره <strong class="num">${pendFx >= 0 ? '+' : '-'}$${fmt(Math.abs(pendFx), 3)}</strong> على أرصدة الليرة السورية بسعر الصرف الحالي — يُنصح بتشغيل إعادة التقييم قبل اعتماد القرارات.`;
      } else {
        fxAlert.classList.add('hidden');
      }

      const mkCard = ({ name, val, badgeText, status = 'neutral', desc }) => {
        const badgeCls = status === 'good' ? 'badge-success' : (status === 'warn' ? 'badge-warning' : (status === 'bad' ? 'badge-danger' : 'badge-gray'));
        return `
          <div class="ratio-card status-${status}">
            <div class="ratio-head">
              <span class="ratio-name">${name}</span>
              <span class="badge ${badgeCls}">${badgeText}</span>
            </div>
            <div class="ratio-val num">${val}</div>
            <div class="ratio-desc">${desc}</div>
          </div>`;
      };

      // 1) Profitability Hero KPIs (Transferred from Income Statement) + Return Ratios
      document.getElementById('an-kpi-sales').textContent = fVal(tot.net_sales_usd);
      document.getElementById('an-kpi-gross').textContent = fVal(tot.gross_profit_usd);
      document.getElementById('an-kpi-gross-pct').textContent = prof.gross_margin_pct == null ? '—' : `${prof.gross_margin_pct}%`;
      const anNetEl = document.getElementById('an-kpi-net');
      anNetEl.textContent = fVal(tot.net_profit_usd);
      anNetEl.style.color = tot.net_profit_usd >= 0 ? '#14532d' : '#b91c1c';
      document.getElementById('an-kpi-net-lbl').textContent = tot.net_profit_usd >= 0 ? 'صافي الربح' : 'صافي الخسارة';
      document.getElementById('an-kpi-net-pct').textContent = prof.net_margin_pct == null ? '—' : `${prof.net_margin_pct}%`;
      document.getElementById('an-kpi-net-card').style.background = tot.net_profit_usd >= 0 ? '#dcfce7' : '#fee2e2';

      const opM = prof.operating_margin_pct;
      const opexR = prof.opex_ratio_pct;
      const roa = prof.roa_pct;
      const roe = prof.roe_pct;
      document.getElementById('an-profit-ratios').innerHTML = [
        mkCard({
          name: 'هامش الربح التشغيلي (قبل الصرف)',
          val: opM == null ? '—' : `${opM}%`,
          badgeText: opM == null ? 'لا مبيعات' : (opM >= 15 ? 'ممتاز' : (opM >= 5 ? 'مقبول' : 'ضعيف')),
          status: opM == null ? 'neutral' : (opM >= 15 ? 'good' : (opM >= 5 ? 'warn' : 'bad')),
          desc: `الربح التشغيلي: ${fVal(tot.operating_profit_usd)} (يقيس كفاءة النشاط بمعزل عن تقلّب الصرف)`
        }),
        mkCard({
          name: 'نسبة المصاريف التشغيلية',
          val: opexR == null ? '—' : `${opexR}%`,
          badgeText: opexR == null ? 'لا مبيعات' : (opexR <= 15 ? 'منضبطة' : (opexR <= 25 ? 'متوسطة' : 'مرتفعة')),
          status: opexR == null ? 'neutral' : (opexR <= 15 ? 'good' : (opexR <= 25 ? 'warn' : 'bad')),
          desc: `إجمالي المصاريف: ${fVal(tot.opex_usd)} من صافي المبيعات`
        }),
        mkCard({
          name: 'العائد على الأصول (ROA)',
          val: roa == null ? '—' : `${roa}%`,
          badgeText: roa == null ? '—' : (roa >= 5 ? 'جيد' : (roa > 0 ? 'موجب' : 'سالب')),
          status: roa == null ? 'neutral' : (roa >= 5 ? 'good' : (roa > 0 ? 'warn' : 'bad')),
          desc: 'صافي الربح ÷ إجمالي الأصول (كفاءة استثمار كامل أصول الشركة)'
        }),
        mkCard({
          name: 'العائد على حقوق الملكية (ROE)',
          val: roe == null ? '—' : `${roe}%`,
          badgeText: roe == null ? '—' : (roe >= 10 ? 'قوي' : (roe > 0 ? 'موجب' : 'سالب')),
          status: roe == null ? 'neutral' : (roe >= 10 ? 'good' : (roe > 0 ? 'warn' : 'bad')),
          desc: 'صافي الربح ÷ حقوق الملكية (العائد الحقيقي على أموال الملاك)'
        })
      ].join('');

      // 2) Liquidity & Working Capital
      const wc = Number(liq.working_capital_usd || 0);
      const cr = liq.current_ratio;
      const qr = liq.quick_ratio;
      const cashR = liq.cash_ratio;
      const noCurLiab = Number(tot.current_liabilities_usd || 0) <= 0.01;
      document.getElementById('an-liquidity-ratios').innerHTML = [
        mkCard({
          name: 'صافي رأس المال العامل',
          val: fVal(wc),
          badgeText: wc > 0 ? 'فائض أمان ✓' : (wc === 0 ? 'متعادل' : 'عجز سيولة!'),
          status: wc > 0 ? 'good' : (wc === 0 ? 'neutral' : 'bad'),
          desc: `الأصول المتداولة (${fVal(tot.current_assets_usd)}) − الالتزامات المتداولة (${fVal(tot.current_liabilities_usd)})`
        }),
        mkCard({
          name: 'نسبة التداول (Current Ratio)',
          val: noCurLiab ? '∞' : `${cr}x`,
          badgeText: noCurLiab ? 'بلا التزامات ✓' : (cr >= 1.5 ? 'آمنة ✓' : (cr >= 1.0 ? 'مراقبة' : 'خطر!')),
          status: noCurLiab ? 'good' : (cr >= 1.5 ? 'good' : (cr >= 1.0 ? 'warn' : 'bad')),
          desc: 'المعيار العالمي الصحي ≥ 1.5 مرة لتغطية الالتزامات قصيرة الأجل'
        }),
        mkCard({
          name: 'نسبة السيولة السريعة (Quick Ratio)',
          val: noCurLiab ? '∞' : `${qr}x`,
          badgeText: noCurLiab ? 'بلا التزامات ✓' : (qr >= 1.0 ? 'ممتازة ✓' : (qr >= 0.7 ? 'مقبولة' : 'ضغط نقدي')),
          status: noCurLiab ? 'good' : (qr >= 1.0 ? 'good' : (qr >= 0.7 ? 'warn' : 'bad')),
          desc: '(النقدية + الذمم المدينة) ÷ الالتزامات المتداولة (دون تسييل المخزون، المعيار ≥ 1.0)'
        }),
        mkCard({
          name: 'نسبة السيولة النقدية (Cash Ratio)',
          val: noCurLiab ? '∞' : `${cashR}x`,
          badgeText: noCurLiab ? 'بلا التزامات ✓' : (cashR >= 0.5 ? 'مرتفعة ✓' : (cashR >= 0.2 ? 'مناسبة' : 'منخفضة')),
          status: noCurLiab ? 'good' : (cashR >= 0.5 ? 'good' : (cashR >= 0.2 ? 'warn' : 'bad')),
          desc: `النقدية الجاهزة (${fVal(tot.total_cash_usd)}) ÷ الالتزامات المتداولة`
        })
      ].join('');

      // 3) Efficiency & Cash Conversion Cycle
      const invT = eff.inventory_turnover;
      const dio = eff.dio_days;
      const dso = eff.dso_days;
      const dpo = eff.dpo_days;
      const ccc = eff.ccc_days;
      document.getElementById('an-efficiency-ratios').innerHTML = [
        mkCard({
          name: 'معدل دوران المخزون',
          val: invT == null ? '—' : `${invT} مرة`,
          badgeText: invT == null ? 'لا بيانات كافية' : (invT >= 2 ? 'نشط ✓' : 'بطيء نسبياً'),
          status: invT == null ? 'neutral' : (invT >= 2 ? 'good' : 'warn'),
          desc: `تكلفة المبيعات ÷ متوسط المخزون خلال الفترة (${d.period_days} يوم)`
        }),
        mkCard({
          name: 'أيام بقاء المخزون (DIO)',
          val: dio == null ? '—' : `${dio} يوم`,
          badgeText: dio == null ? '—' : (dio <= 30 ? 'سريع ✓' : (dio <= 60 ? 'متوسط' : 'تكدّس')),
          status: dio == null ? 'neutral' : (dio <= 30 ? 'good' : (dio <= 60 ? 'warn' : 'bad')),
          desc: 'متوسط عدد الأيام التي تبقى فيها البضاعة بالمستودعات قبل بيعها'
        }),
        mkCard({
          name: 'متوسط فترة تحصيل الذمم (DSO)',
          val: dso == null ? '—' : `${dso} يوم`,
          badgeText: dso == null ? '—' : (dso <= 15 ? 'تحصيل ممتاز ✓' : (dso <= 35 ? 'مقبول' : 'تأخّر تحصيل')),
          status: dso == null ? 'neutral' : (dso <= 15 ? 'good' : (dso <= 35 ? 'warn' : 'bad')),
          desc: `الذمم المدينة الحالية: ${fVal(tot.ar_usd)} (كلما قلّت الأيام زادت السيولة)`
        }),
        mkCard({
          name: 'دورة التحول النقدي (CCC)',
          val: ccc == null ? '—' : `${ccc} يوم`,
          badgeText: ccc == null ? '—' : (ccc <= 20 ? 'دورة ممتازة ✓' : (ccc <= 45 ? 'معتدلة' : 'دورة طويلة')),
          status: ccc == null ? 'neutral' : (ccc <= 20 ? 'good' : (ccc <= 45 ? 'warn' : 'bad')),
          desc: `أيام المخزون (${dio ?? 0}) + التحصيل (${dso ?? 0}) − سداد الموردين (${dpo ?? 0})`
        })
      ].join('');

      // 4) Asset Allocation (Transferred from Balance Sheet) & Solvency
      const totAssets = Number(tot.total_assets_usd || 0);
      const clampPct = (v) => totAssets > 0 ? Math.max(0, Math.min(100, Number(((Math.max(0, v) / totAssets) * 100).toFixed(1)))) : 0;
      const pCash = clampPct(alloc.cash_usd), pStock = clampPct(alloc.stock_usd), pFixed = clampPct(alloc.fixed_usd), pRec = clampPct(alloc.rec_usd);
      document.getElementById('an-alloc-total').textContent = fVal(totAssets);
      document.getElementById('an-bar-cash').style.width = `${pCash}%`;
      document.getElementById('an-bar-stock').style.width = `${pStock}%`;
      document.getElementById('an-bar-fixed').style.width = `${pFixed}%`;
      document.getElementById('an-bar-rec').style.width = `${pRec}%`;
      const leg = [
        `<span class="bs-leg-item"><span class="bs-leg-dot" style="background:#15803d;"></span>السيولة: <strong>${pCash}%</strong> (${fVal(alloc.cash_usd)})</span>`,
        `<span class="bs-leg-item"><span class="bs-leg-dot" style="background:#0f766e;"></span>المخزون: <strong>${pStock}%</strong> (${fVal(alloc.stock_usd)})</span>`
      ];
      if (alloc.fixed_usd > 0) leg.push(`<span class="bs-leg-item"><span class="bs-leg-dot" style="background:#0284c7;"></span>الأصول الثابتة: <strong>${pFixed}%</strong> (${fVal(alloc.fixed_usd)})</span>`);
      if (alloc.rec_usd > 0) leg.push(`<span class="bs-leg-item"><span class="bs-leg-dot" style="background:#d97706;"></span>الذمم: <strong>${pRec}%</strong> (${fVal(alloc.rec_usd)})</span>`);
      document.getElementById('an-alloc-legend').innerHTML = leg.join('');

      const debtR = solv.debt_ratio_pct;
      const eqR = solv.equity_ratio_pct;
      const dte = solv.debt_to_equity;
      document.getElementById('an-solvency-ratios').innerHTML = [
        mkCard({
          name: 'نسبة المديونية (Debt Ratio)',
          val: debtR == null ? '—' : `${debtR}%`,
          badgeText: debtR == null ? '—' : (debtR <= 40 ? 'آمنة جداً ✓' : (debtR <= 60 ? 'متوازنة' : 'مديونية عالية')),
          status: debtR == null ? 'neutral' : (debtR <= 40 ? 'good' : (debtR <= 60 ? 'warn' : 'bad')),
          desc: `إجمالي الالتزامات (${fVal(tot.total_liabilities_usd)}) ÷ إجمالي الأصول (${fVal(totAssets)})`
        }),
        mkCard({
          name: 'نسبة التمويل الذاتي (Equity Ratio)',
          val: eqR == null ? '—' : `${eqR}%`,
          badgeText: eqR == null ? '—' : (eqR >= 60 ? 'ملاءة قوية ✓' : (eqR >= 40 ? 'مقبولة' : 'ضعيفة')),
          status: eqR == null ? 'neutral' : (eqR >= 60 ? 'good' : (eqR >= 40 ? 'warn' : 'bad')),
          desc: `حقوق الملكية (${fVal(tot.total_equity_usd)}) ÷ إجمالي الأصول`
        }),
        mkCard({
          name: 'المديونية إلى حقوق الملكية (D/E)',
          val: dte == null ? '—' : `${dte}x`,
          badgeText: dte == null ? '—' : (dte <= 0.7 ? 'منخفضة المخاطر ✓' : (dte <= 1.5 ? 'متوسطة' : 'مرتفعة')),
          status: dte == null ? 'neutral' : (dte <= 0.7 ? 'good' : (dte <= 1.5 ? 'warn' : 'bad')),
          desc: 'حجم ديون الغير مقابل كل دولار واحد من رأس مال الملاك'
        })
      ].join('');

      // 5) SYP FX Exposure & ±10% Stress Test
      const netSyp = Number(fx.net_syp_native || 0);
      const netSypUsd = Number(fx.net_syp_usd || 0);
      const expPct = fx.syp_exposure_pct;
      const expStatus = expPct == null ? 'neutral' : (Math.abs(expPct) <= 20 ? 'good' : (Math.abs(expPct) <= 40 ? 'warn' : 'bad'));
      const up10 = Number(fx.stress_rate_up_10_usd || 0);
      const dn10 = Number(fx.stress_rate_down_10_usd || 0);
      document.getElementById('an-fx-exposure-grid').innerHTML = [
        mkCard({
          name: 'صافي المركز المكشوف بالليرة السورية',
          val: fmtSypText(netSyp, 0),
          badgeText: expPct == null ? '—' : `${expPct}% من الأصول`,
          status: expStatus,
          desc: `المعادل: ${netSypUsd < 0 ? '-' : ''}$${fmt(Math.abs(netSypUsd), 3)} (كاش ليرة: ${fmt(fx.syp_cash_native, 0)} + ذمم زبائن: ${fmt(fx.syp_ar_native, 0)} − موردين: ${fmt(fx.syp_ap_native, 0)})`
        }),
        mkCard({
          name: 'اختبار إجهاد: ارتفاع الصرف +10%',
          val: `${up10 >= 0 ? '+' : '-'}$${fmt(Math.abs(up10), 3)}`,
          badgeText: `عند ${fmt(Math.round(r * 1.1), 0)} ل.س`,
          status: up10 >= 0 ? 'good' : (Math.abs(up10) <= 50 ? 'warn' : 'bad'),
          desc: 'الأثر الفوري على ثروة الشركة بالدولار لو تراجعت الليرة 10%'
        }),
        mkCard({
          name: 'اختبار إجهاد: انخفاض الصرف −10%',
          val: `${dn10 >= 0 ? '+' : '-'}$${fmt(Math.abs(dn10), 3)}`,
          badgeText: `عند ${fmt(Math.round(r * 0.9), 0)} ل.س`,
          status: dn10 >= 0 ? 'good' : (Math.abs(dn10) <= 50 ? 'warn' : 'bad'),
          desc: 'الأثر الفوري على ثروة الشركة بالدولار لو تحسّنت الليرة 10%'
        })
      ].join('');

      // 6) Branch Performance Comparison Table
      const brRows = d.branches_performance || [];
      document.getElementById('an-branches-body').innerHTML = brRows.map(b => `
        <tr class="tr-br-accent ${getBranchColorClass(b.branch_id, b.branch_name)}">
          <td class="font-bold">${renderBranchBadge(b.branch_id, b.branch_name)}</td>
          <td class="num font-bold">${fVal(b.net_sales_usd)}</td>
          <td class="num">${fVal(b.gross_profit_usd)}</td>
          <td class="num" style="color:#b91c1c;">${fVal(b.opex_usd)}</td>
          <td class="num font-bold" style="color:${b.net_profit_usd >= 0 ? '#15803d' : '#b91c1c'};">${fVal(b.net_profit_usd)}</td>
          <td class="num font-bold">${b.net_margin_pct == null ? '—' : b.net_margin_pct + '%'}</td>
          <td class="num">${fVal(b.cash_usd)}</td>
          <td class="num">${fVal(b.stock_usd)}</td>
        </tr>`).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد حركات فروع في الفترة المختارة</td></tr>`;
      } catch (err) { toast('خطأ في عرض التحليل المالي: ' + (err?.message || err), 'error'); }
    }

    // Account Ledger Statement
    function filterRepAccounts(autoFetch = true) {
      const sel = document.getElementById('rep-acc-select'); if (!sel) return;
      const prev = sel.value;
      const q = (document.getElementById('rep-acc-search')?.value || '').trim().toLowerCase();
      const topGroups = [
        { no: 1, name: '10000 - كامل الأصول' },
        { no: 2, name: '20000 - كامل الالتزامات' },
        { no: 3, name: '30000 - كامل حقوق الملكية' },
        { no: 4, name: '40000 - كامل الإيرادات' },
        { no: 5, name: '50000 - كامل التكاليف والمصاريف' }
      ].filter(g => !q || g.name.toLowerCase().includes(q));
      const subs = state.accounts.filter(a => !q || a.code.toLowerCase().includes(q) || a.name.toLowerCase().includes(q));

      let html = q ? '' : `<option value="">-- اختر حساباً أو مجموعة --</option>`;
      if (topGroups.length) html += `<optgroup label="📂 المجموعات الرئيسية">` + topGroups.map(g => `<option value="group:${g.no}">${escapeHtmlText(g.name)}</option>`).join('') + `</optgroup>`;
      if (subs.length) html += `<optgroup label="📄 حسابات الشجرة">` + subs.map(a => `<option value="${a.id}">[${escapeHtmlText(a.code)}] ${escapeHtmlText(a.name)}${a.is_group ? ' (تجميعي)' : ''}</option>`).join('') + `</optgroup>`;
      sel.innerHTML = html || `<option value="">لا توجد نتائج</option>`;
      const vals = [...sel.options].map(o => o.value).filter(Boolean);
      if (prev && vals.includes(prev)) sel.value = prev;
      else if (q && vals.length) sel.value = vals[0];
      if (autoFetch) fetchAccountStatement();
    }

    async function fetchAccountStatement() {
      const raw = (document.getElementById('rep-acc-select')?.value || '').trim();
      const tbody = document.getElementById('rep-acc-body');
      const sumWrap = document.getElementById('rep-acc-summary');
      if (!raw) { sumWrap.classList.add('hidden'); tbody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">اختر حساباً لعرض حركته</td></tr>`; return; }

      const f = getReportFilters();
      const isGrp = raw.startsWith('group:');
      tbody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">جاري التحميل...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_get_account_statement', {
        p_account_id: isGrp ? null : Number(raw),
        p_group_no: isGrp ? Number(raw.split(':')[1]) : null,
        p_date_from: f.dateFrom, p_date_to: f.dateTo, p_branch_id: f.branchId
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      cachedAccountStmt = { ...data, ...f };
      renderAccountStatementTable();
    }

    function renderAccountStatementTable() {
      if (!cachedAccountStmt) return;
      const d = cachedAccountStmt;
      const curr = document.getElementById('rep-acc-currency')?.value || 'USD';
      const r = d.exchange_rate || state.settings.exchange_rate || 15000;
      const fBal = (v) => Math.abs(v) < 0.0001 ? '0 (متوازن)' : `${fmtMoney(Math.abs(v), curr, r)} (${v > 0 ? 'مدين' : 'دائن'})`;
      const q = (document.getElementById('rep-acc-row-search')?.value || '').trim().toLowerCase();

      document.getElementById('rep-acc-summary').classList.remove('hidden');
      document.getElementById('rep-acc-opening').textContent = fBal(d.opening_usd);
      document.getElementById('rep-acc-io').innerHTML = `<span style="color:#b91c1c;font-weight:800;">مدين: ${fmtMoney(d.period_debit_usd, curr, r)}</span> • <span style="color:#15803d;font-weight:800;">دائن: ${fmtMoney(d.period_credit_usd, curr, r)}</span>`;
      document.getElementById('rep-acc-final').textContent = fBal(d.ending_usd);

      const showBranchCol = !d.branchId;
      document.getElementById('rep-acc-th-br')?.classList.toggle('hidden', !showBranchCol);
      syncStmtSortButton('account');
      const rows = getSortedStatementRows(
        (d.rows || []).filter(row => !q || (row.doc_no || '').toLowerCase().includes(q) || (row.account_name || '').toLowerCase().includes(q) || (row.memo || '').toLowerCase().includes(q)),
        'account'
      );
      renderCappedTableRows({
        tbodyId: 'rep-acc-body',
        rows,
        colspan: 9,
        emptyText: 'لا توجد حركات مطابقة',
        expandKey: 'account_stmt',
        newestFirst: stmtSortOrder.account === 'desc',
        renderRow: row => `
        <tr class="${showBranchCol && row.branch_name ? 'tr-br-accent ' + getBranchColorClass(null, row.branch_name) : ''}">
          <td class="text-xs num">${formatDocDateTime(row.entry_date, row.created_at)}</td>
          <td class="num font-bold">${escapeHtmlText(row.doc_no)}</td>
          <td class="${showBranchCol ? '' : 'hidden'}">${row.branch_name ? renderBranchBadge(null, row.branch_name) : ''}</td>
          <td class="text-xs">[${escapeHtmlText(row.account_code)}] ${escapeHtmlText(row.account_name)}</td>
          <td class="text-xs">${escapeHtmlText(row.memo)}${row.party_name ? ' — ' + escapeHtmlText(row.party_name) : ''}</td>
          <td class="num text-xs">${Number(row.amount_original || 0) > 0 ? `${fmt(row.amount_original, row.currency === 'SYP' ? 0 : 3)} ${row.currency}` : '— (تقييم)'}</td>
          <td class="num font-bold" style="color:#b91c1c;">${row.debit_usd > 0 ? fmtMoney(row.debit_usd, curr, r) : '—'}</td>
          <td class="num font-bold" style="color:#15803d;">${row.credit_usd > 0 ? fmtMoney(row.credit_usd, curr, r) : '—'}</td>
          <td class="num font-bold">${fBal(row.balance_usd)}</td>
        </tr>`
      });
    }

    function exportAccountStatementPdf() {
      if (!cachedAccountStmt) { toast('اختر حساباً أولاً', 'error'); return; }
      const d = cachedAccountStmt;
      const curr = document.getElementById('rep-acc-currency')?.value || 'USD';
      const r = d.exchange_rate || 15000;
      const fBal = (v) => Math.abs(v) < 0.0001 ? '0 (متوازن)' : `${fmtMoney(Math.abs(v), curr, r)} (${v > 0 ? 'مدين' : 'دائن'})`;
      const showBranchCol = !d.branchId;
      const pdfRows = getSortedStatementRows(d.rows || [], 'account');
      const rowsHtml = pdfRows.map((row, i) => `
        <tr><td class="center num">${i + 1}</td><td class="num">${escapeHtmlText(formatDocDateTime(row.entry_date, row.created_at, { html: false }))}</td><td class="bold">${escapeHtmlText(row.doc_no)}</td>${showBranchCol ? `<td>${escapeHtmlText(row.branch_name)}</td>` : ''}<td>${escapeHtmlText(row.memo)}</td><td class="num bold">${row.debit_usd > 0 ? fmtMoney(row.debit_usd, curr, r) : '—'}</td><td class="num bold">${row.credit_usd > 0 ? fmtMoney(row.credit_usd, curr, r) : '—'}</td><td class="bold">${escapeHtmlText(fBal(row.balance_usd))}</td></tr>`).join('');
      const accHeaders = showBranchCol
        ? ['#', 'التاريخ', 'المرجع', 'الفرع', 'البيان', 'مدين', 'دائن', 'الرصيد']
        : ['#', 'التاريخ', 'المرجع', 'البيان', 'مدين', 'دائن', 'الرصيد'];
      openStyledPrintPdf({
        reportTitle: `كشف حساب: [${d.code}] ${d.title}`,
        branchId: d.branchId ? Number(d.branchId) : null,
        metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }, { label: 'الترتيب', value: getStmtSortLabel('account') }],
        summaryBoxes: [
          { label: 'رصيد سابق', value: fBal(d.opening_usd) },
          { label: 'حركة الفترة', value: `مدين ${fmtMoney(d.period_debit_usd, curr, r)} / دائن ${fmtMoney(d.period_credit_usd, curr, r)}` },
          { label: 'الرصيد النهائي', value: fBal(d.ending_usd), accent: true }
        ],
        headers: accHeaders,
        rowsHtml, footerNote: 'دفتر الأستاذ المساعد — ' + getCompanyName()
      });
    }

    // Adjusting Entries, Opening Balances & Fiscal Closing
    function onAdjustingTypeChange() {
      const eType = document.getElementById('adj-ent-type')?.value || 'accrued_expense';
      const drSel = document.getElementById('adj-ent-debit');
      const crSel = document.getElementById('adj-ent-credit');
      if (!drSel || !crSel) return;
      const blocked = new Set(['cash_usd', 'cash_syp', 'cash_in_transit', 'inventory', 'stock_in_transit']);
      const leaves = state.accounts.filter(a => a.is_active && !a.is_group && !blocked.has(a.account_role));
      const mk = (list, empty) => list.length ? list.map(a => `<option value="${a.id}">[${escapeHtmlText(a.code)}] ${escapeHtmlText(a.name)}</option>`).join('') : `<option value="">${escapeHtmlText(empty)}</option>`;

      if (eType === 'accrued_expense') {
        document.getElementById('adj-ent-debit-lbl').textContent = 'من حـ / حساب المصروف (5xxxx)';
        document.getElementById('adj-ent-credit-lbl').textContent = 'إلى حـ / المصروف المستحق الدفع (2xxxx)';
        drSel.innerHTML = mk(leaves.filter(a => Number(a.group_no) === 5), 'لا توجد مصاريف');
        crSel.innerHTML = mk(leaves.filter(a => Number(a.group_no) === 2), 'لا توجد التزامات');
      } else if (eType === 'accrued_revenue') {
        document.getElementById('adj-ent-debit-lbl').textContent = 'من حـ / أصل مقدّم أو تخفيض التزام (1xxxx / 2xxxx)';
        document.getElementById('adj-ent-credit-lbl').textContent = 'إلى حـ / حساب الإيراد (4xxxx)';
        drSel.innerHTML = mk(leaves.filter(a => [1, 2].includes(Number(a.group_no))), 'لا توجد حسابات');
        crSel.innerHTML = mk(leaves.filter(a => Number(a.group_no) === 4), 'لا توجد إيرادات');
      } else if (eType === 'depreciation') {
        document.getElementById('adj-ent-debit-lbl').textContent = 'من حـ / مصروف الإهلاك (52600)';
        document.getElementById('adj-ent-credit-lbl').textContent = 'إلى حـ / مجمع الإهلاك (12900) أو الأصل';
        drSel.innerHTML = mk(leaves.filter(a => Number(a.group_no) === 5), 'لا توجد مصاريف');
        crSel.innerHTML = mk(leaves.filter(a => Number(a.group_no) === 1), 'لا توجد أصول');
        const deprDr = leaves.find(a => a.code === '52600'); if (deprDr) drSel.value = String(deprDr.id);
        const deprCr = leaves.find(a => a.code === '12900'); if (deprCr) crSel.value = String(deprCr.id);
      } else {
        document.getElementById('adj-ent-debit-lbl').textContent = 'من حـ / الحساب المدين';
        document.getElementById('adj-ent-credit-lbl').textContent = 'إلى حـ / الحساب الدائن';
        drSel.innerHTML = mk(leaves, 'لا توجد حسابات');
        crSel.innerHTML = mk(leaves, 'لا توجد حسابات');
      }
      updateAdjustingPreview();
    }

    function updateAdjustingPreview() {
      const box = document.getElementById('adj-ent-preview'); if (!box) return;
      const drSel = document.getElementById('adj-ent-debit');
      const crSel = document.getElementById('adj-ent-credit');
      const curr = document.getElementById('adj-ent-currency').value;
      const amt = parseFormattedNum(document.getElementById('adj-ent-amount').value);
      const amtStr = amt > 0 ? (curr === 'SYP' ? `${fmt(amt, 0)} ل.س` : `$${fmt(amt, 3)}`) : '0';
      box.innerHTML = `
        <div class="font-bold" style="color:var(--primary-dark);">معاينة القيد المزدوج (متوازن 100%):</div>
        <div><strong class="num" style="color:#b91c1c;">${amtStr}</strong> &nbsp;من حـ / <strong>${drSel.options[drSel.selectedIndex]?.text || '—'}</strong> (مدين)</div>
        <div><strong class="num" style="color:#15803d;">${amtStr}</strong> &nbsp;إلى حـ / <strong>${crSel.options[crSel.selectedIndex]?.text || '—'}</strong> (دائن)</div>`;
    }

    async function submitAdjustingEntry() {
      const brVal = document.getElementById('adj-ent-branch').value;
      const drId = Number(document.getElementById('adj-ent-debit').value || 0);
      const crId = Number(document.getElementById('adj-ent-credit').value || 0);
      const amt = parseFormattedNum(document.getElementById('adj-ent-amount').value);
      if (!brVal) { toast('يرجى اختيار الفرع أولاً (إلزامي)', 'error'); return; }
      if (!drId || !crId || drId === crId || amt <= 0) { toast('اختر حسابين مختلفين ومبلغاً صحيحاً', 'error'); return; }
      const btn = document.getElementById('btn-post-adj-ent'); btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_post_adjusting_entry', {
          p_entry_date: document.getElementById('adj-ent-date').value,
          p_entry_type: document.getElementById('adj-ent-type').value,
          p_branch_id: Number(brVal), p_debit_account_id: drId, p_credit_account_id: crId,
          p_currency: document.getElementById('adj-ent-currency').value, p_amount: amt,
          p_notes: document.getElementById('adj-ent-notes').value.trim() || null
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم ترحيل قيد التسوية ${data?.doc_no || ''} بنجاح!`, 'success');
        document.getElementById('adj-ent-amount').value = ''; document.getElementById('adj-ent-notes').value = '';
        updateAdjustingPreview(); await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    // Cashbox Count Adjustment (تسوية الصندوق — v107.2)
    let cbadjLiveBookBalance = null;
    let cbadjLastDirection = null;

    function initCashboxAdjustmentTab() {
      const dateEl = document.getElementById('cbadj-date');
      if (dateEl && !dateEl.value) dateEl.value = getLocalIsoDate(new Date().toISOString());
      onCashboxAdjTargetChange();
    }

    function setCashboxAdjMode(mode) {
      const norm = mode === 'direct' ? 'direct' : 'count';
      const modeEl = document.getElementById('cbadj-mode');
      if (modeEl) modeEl.value = norm;
      document.getElementById('btn-cbadj-mode-count')?.classList.toggle('is-active', norm === 'count');
      document.getElementById('btn-cbadj-mode-direct')?.classList.toggle('is-active', norm === 'direct');
      document.getElementById('cbadj-count-wrap')?.classList.toggle('hidden', norm !== 'count');
      document.getElementById('cbadj-direct-wrap')?.classList.toggle('hidden', norm !== 'direct');
      cbadjLastDirection = null;
      recalcCashboxAdjustment();
    }

    function getCashboxAdjLocalBalance(branchId, curr) {
      if (!branchId) return null;
      const cb = (state.cashboxes || []).find(c => Number(c.branch_id) === Number(branchId) && c.currency === curr);
      return cb ? Number(cb.balance || 0) : 0;
    }

    async function refreshCashboxAdjLiveBalance(silent = false) {
      const brId = Number(document.getElementById('cbadj-branch')?.value || 0);
      const curr = document.getElementById('cbadj-currency')?.value || 'SYP';
      const valEl = document.getElementById('cbadj-book-val');
      if (!brId) {
        cbadjLiveBookBalance = null;
        if (valEl) valEl.textContent = 'اختر الصندوق لعرض الرصيد';
        recalcCashboxAdjustment();
        return;
      }
      cbadjLiveBookBalance = getCashboxAdjLocalBalance(brId, curr);
      if (valEl) valEl.innerHTML = fmtAmtHtml(cbadjLiveBookBalance, curr);
      try {
        const { data, error } = await sb.from('cashboxes')
          .select('id, balance')
          .eq('branch_id', brId)
          .eq('currency', curr)
          .maybeSingle();
        if (!error && data) {
          cbadjLiveBookBalance = Number(data.balance || 0);
          const localCb = (state.cashboxes || []).find(c => Number(c.id) === Number(data.id));
          if (localCb) localCb.balance = cbadjLiveBookBalance;
          if (valEl) valEl.innerHTML = fmtAmtHtml(cbadjLiveBookBalance, curr);
          updateHeaderCashBalances();
          if (!silent) toast('تم تحديث الرصيد الدفتري للصندوق ✓', 'success');
        }
      } catch (_) {}
      recalcCashboxAdjustment();
    }

    function onCashboxAdjTargetChange() {
      const curr = document.getElementById('cbadj-currency')?.value || 'SYP';
      document.querySelectorAll('.cbadj-curr-lbl').forEach(el => { el.textContent = curr; });
      cbadjLastDirection = null;
      refreshCashboxAdjLiveBalance(true);
    }

    function onCashboxAdjDirectionChange() {
      cbadjLastDirection = null;
      recalcCashboxAdjustment();
    }

    function populateCashboxAdjCounterAccounts(direction) {
      const sel = document.getElementById('cbadj-counter-acc');
      const lbl = document.getElementById('cbadj-counter-lbl');
      if (!sel) return;
      const curr = document.getElementById('cbadj-currency')?.value || 'SYP';
      const blocked = new Set([
        'cash_usd', 'cash_syp', 'cash_in_transit',
        'inventory', 'stock_in_transit',
        'ar_control', 'ap_control', 'interbranch',
        'income_summary', 'accum_depr', 'sales', 'sales_return', 'cogs'
      ]);
      const eligible = (state.accounts || []).filter(a =>
        a && !a.is_group && a.is_active !== false &&
        !blocked.has(a.account_role) &&
        (!a.currency || a.currency === curr)
      ).sort((a, b) => String(a.code || '').localeCompare(String(b.code || '')));

      const prevVal = sel.value;
      const mkOpts = (arr) => arr.map(a => `<option value="${a.id}">[${escapeHtmlText(a.code)}] ${escapeHtmlText(a.name)}</option>`).join('');
      const groups = [];

      if (direction === 'in') {
        if (lbl) lbl.textContent = 'الحساب المقابل للزيادة (دائن)';
        const g4 = eligible.filter(a => Number(a.group_no) === 4);
        const g2 = eligible.filter(a => Number(a.group_no) === 2);
        const g3 = eligible.filter(a => Number(a.group_no) === 3);
        const g1 = eligible.filter(a => Number(a.group_no) === 1);
        if (g4.length) groups.push(`<optgroup label="📈 الإيرادات وفروقات الجرد (4xxxx)">${mkOpts(g4)}</optgroup>`);
        if (g2.length) groups.push(`<optgroup label="🏛️ الالتزامات والأمانات والسلف (2xxxx)">${mkOpts(g2)}</optgroup>`);
        if (g3.length) groups.push(`<optgroup label="👥 حقوق الملكية وجاري المالك (3xxxx)">${mkOpts(g3)}</optgroup>`);
        if (g1.length) groups.push(`<optgroup label="📂 ذمم وأصول أخرى (1xxxx)">${mkOpts(g1)}</optgroup>`);
      } else {
        if (lbl) lbl.textContent = 'الحساب المقابل للعجز (مدين — مصروف أو ذمة/سلفة)';
        const g5 = eligible.filter(a => Number(a.group_no) === 5);
        const g1 = eligible.filter(a => Number(a.group_no) === 1);
        const g2 = eligible.filter(a => Number(a.group_no) === 2);
        const g3 = eligible.filter(a => Number(a.group_no) === 3);
        if (g5.length) groups.push(`<optgroup label="📉 خسائر الجرد والمصاريف (5xxxx)">${mkOpts(g5)}</optgroup>`);
        if (g1.length) groups.push(`<optgroup label="👤 ذمم وسلف الموظفين / أصول (1xxxx)">${mkOpts(g1)}</optgroup>`);
        if (g2.length) groups.push(`<optgroup label="🏛️ تخفيض التزامات وسلف (2xxxx)">${mkOpts(g2)}</optgroup>`);
        if (g3.length) groups.push(`<optgroup label="👥 المسحوبات الشخصية وجاري المالك (3xxxx)">${mkOpts(g3)}</optgroup>`);
      }

      sel.innerHTML = groups.length ? groups.join('') : '<option value="">لا توجد حسابات متاحة لهذه العملة</option>';

      if (prevVal && [...sel.options].some(o => o.value === prevVal) && cbadjLastDirection === direction) {
        sel.value = prevVal;
      } else {
        const prefCodes = direction === 'in' ? ['42200', '42100'] : ['51200', '52700', '52500'];
        const found = prefCodes.map(c => eligible.find(a => a.code === c)).find(Boolean);
        if (found) sel.value = String(found.id);
      }
      cbadjLastDirection = direction;
    }

    function getCashboxAdjCalc() {
      const brId = Number(document.getElementById('cbadj-branch')?.value || 0);
      const curr = document.getElementById('cbadj-currency')?.value || 'SYP';
      const mode = document.getElementById('cbadj-mode')?.value || 'count';
      const bookBal = brId ? Number(cbadjLiveBookBalance ?? getCashboxAdjLocalBalance(brId, curr) ?? 0) : null;
      const dec = curr === 'SYP' ? 0 : 3;
      const tol = curr === 'SYP' ? 0.5 : 0.001;

      if (!brId || bookBal === null) {
        return { ready: false, brId, curr, mode, bookBal: null, direction: 'out', amount: 0, targetBal: null, isZero: false };
      }

      if (mode === 'count') {
        const rawStr = (document.getElementById('cbadj-actual')?.value || '').trim();
        if (rawStr === '') {
          return { ready: false, brId, curr, mode, bookBal, direction: 'out', amount: 0, targetBal: bookBal, isZero: false };
        }
        const actual = Math.max(0, parseFormattedNum(rawStr));
        const diff = Number((actual - bookBal).toFixed(dec === 0 ? 2 : 4));
        if (Math.abs(diff) < tol) {
          return { ready: false, brId, curr, mode, bookBal, direction: 'in', amount: 0, targetBal: actual, isZero: true };
        }
        return {
          ready: true,
          brId, curr, mode, bookBal,
          direction: diff > 0 ? 'in' : 'out',
          amount: Number(Math.abs(diff).toFixed(dec === 0 ? 2 : 4)),
          targetBal: actual,
          isZero: false
        };
      }

      const dir = document.getElementById('cbadj-dir')?.value === 'in' ? 'in' : 'out';
      const amt = Math.max(0, parseFormattedNum(document.getElementById('cbadj-diff-amt')?.value));
      const cleanAmt = Number(amt.toFixed(dec === 0 ? 2 : 4));
      if (cleanAmt < tol) {
        return { ready: false, brId, curr, mode, bookBal, direction: dir, amount: 0, targetBal: bookBal, isZero: false };
      }
      const targetBal = dir === 'in' ? (bookBal + cleanAmt) : (bookBal - cleanAmt);
      return { ready: true, brId, curr, mode, bookBal, direction: dir, amount: cleanAmt, targetBal, isZero: false };
    }

    function recalcCashboxAdjustment() {
      const calc = getCashboxAdjCalc();
      const banner = document.getElementById('cbadj-diff-banner');
      if (cbadjLastDirection !== calc.direction) {
        populateCashboxAdjCounterAccounts(calc.direction);
      }

      if (banner) {
        if (calc.isZero) {
          banner.className = 'cbadj-diff-banner is-zero';
          banner.innerHTML = '✅ الرصيد الفعلي مطابق تماماً للرصيد الدفتري — لا يوجد فرق يحتاج لتسوية.';
          banner.classList.remove('hidden');
        } else if (calc.ready) {
          const isIn = calc.direction === 'in';
          const dec = calc.curr === 'SYP' ? 0 : 3;
          banner.className = `cbadj-diff-banner ${isIn ? 'is-in' : 'is-out'}`;
          banner.innerHTML = `
            <div>${isIn ? '🟢 زيادة نقدية بالصندوق (فائض):' : '🔴 عجز نقدي بالصندوق (نقص):'} <strong>${isIn ? '+' : '-'}${fmtAmtHtml(calc.amount, calc.curr, dec)}</strong></div>
            <div class="text-xs" style="margin-top:2px;opacity:0.9;">الرصيد بعد التسوية: <strong>${fmtAmtHtml(calc.targetBal, calc.curr, dec)}</strong></div>`;
          banner.classList.remove('hidden');
        } else {
          banner.classList.add('hidden');
        }
      }
      updateCashboxAdjPreview();
    }

    function updateCashboxAdjPreview() {
      const box = document.getElementById('cbadj-preview');
      if (!box) return;
      const calc = getCashboxAdjCalc();
      const counterSel = document.getElementById('cbadj-counter-acc');
      const counterTxt = counterSel?.options?.[counterSel.selectedIndex]?.text || '—';

      if (!calc.brId) {
        box.innerHTML = `<div class="text-xs text-muted">اختر الصندوق وأدخل الجرد الفعلي أو مبلغ الفرق لمعاينة القيد المزدوج.</div>`;
        return;
      }

      const brName = getBranchName(calc.brId);
      const cbLabel = `صندوق ${calc.curr === 'SYP' ? 'ليرة' : 'دولار'} — ${brName}`;
      const dec = calc.curr === 'SYP' ? 0 : 3;
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const amtDisp = calc.amount > 0 ? fmtAmtHtml(calc.amount, calc.curr, dec) : fmtAmtHtml(0, calc.curr, dec);
      const eqDisp = calc.amount > 0
        ? (calc.curr === 'SYP' ? ` (≈ $${fmt(calc.amount / rate, 3)})` : ` (≈ ${fmtSypText(Math.round(calc.amount * rate), 0)})`)
        : '';

      if (calc.direction === 'in') {
        box.innerHTML = `
          <div class="font-bold" style="color:var(--primary-dark);">معاينة قيد تسوية الصندوق (زيادة +):</div>
          <div><strong style="color:#b91c1c;">${amtDisp}</strong> &nbsp;من حـ / <strong>${escapeHtmlText(cbLabel)}</strong> (مدين — زيادة الصندوق)</div>
          <div style="padding-right:16px;"><strong style="color:#15803d;">${amtDisp}</strong> &nbsp;إلى حـ / <strong>${escapeHtmlText(counterTxt)}</strong> (دائن)</div>
          ${eqDisp ? `<div class="text-xs text-muted num" style="margin-top:3px;">المعادل بسعر الصرف (${fmt(rate, 0)}): ${escapeHtmlText(eqDisp)}</div>` : ''}`;
      } else {
        box.innerHTML = `
          <div class="font-bold" style="color:var(--primary-dark);">معاينة قيد تسوية الصندوق (عجز -):</div>
          <div><strong style="color:#b91c1c;">${amtDisp}</strong> &nbsp;من حـ / <strong>${escapeHtmlText(counterTxt)}</strong> (مدين)</div>
          <div style="padding-right:16px;"><strong style="color:#15803d;">${amtDisp}</strong> &nbsp;إلى حـ / <strong>${escapeHtmlText(cbLabel)}</strong> (دائن — تخفيض الصندوق)</div>
          ${eqDisp ? `<div class="text-xs text-muted num" style="margin-top:3px;">المعادل بسعر الصرف (${fmt(rate, 0)}): ${escapeHtmlText(eqDisp)}</div>` : ''}`;
      }
    }

    async function submitCashboxAdjustment() {
      const calc = getCashboxAdjCalc();
      if (!calc.brId) { toast('يرجى اختيار الصندوق / الفرع أولاً', 'error'); return; }
      if (calc.isZero) { toast('الرصيد الفعلي مطابق للدفتري — لا يوجد فرق للتسوية', 'info'); return; }
      if (!calc.ready || calc.amount <= 0) { toast('يرجى إدخال المبلغ الفعلي المعدود أو مبلغ الفرق', 'error'); return; }

      const counterId = Number(document.getElementById('cbadj-counter-acc')?.value || 0);
      if (!counterId) { toast('يرجى اختيار الحساب المقابل للتسوية', 'error'); return; }

      const notes = (document.getElementById('cbadj-notes')?.value || '').trim();
      if (!notes) {
        toast('يرجى كتابة سبب التسوية (إلزامي للتدقيق)', 'error');
        document.getElementById('cbadj-notes')?.focus();
        return;
      }

      const brName = getBranchName(calc.brId);
      const dec = calc.curr === 'SYP' ? 0 : 3;
      const fmtTxt = (v) => calc.curr === 'SYP' ? fmtSypText(v, 0) : `$${fmt(v, 3)}`;
      const dirWord = calc.direction === 'in' ? 'زيادة (+)' : 'عجز (-)';
      const ok = await openAppDialog({
        title: 'تأكيد ترحيل تسوية الصندوق',
        message: `سيتم ترحيل ${dirWord} بقيمة (${fmtTxt(calc.amount)}) على صندوق «${brName}» ليصبح الرصيد من (${fmtTxt(calc.bookBal)}) إلى (${fmtTxt(calc.targetBal)}). هل أنت متأكد؟`,
        okText: 'نعم، ترحيل التسوية',
        okClass: calc.direction === 'in' ? 'btn-primary' : 'btn-danger'
      });
      if (!ok) return;

      const btn = document.getElementById('btn-post-cbadj');
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_post_cashbox_adjustment', {
          p_branch_id: calc.brId,
          p_currency: calc.curr,
          p_direction: calc.direction,
          p_amount: calc.amount,
          p_counter_account_id: counterId,
          p_entry_date: document.getElementById('cbadj-date')?.value || null,
          p_notes: notes,
          p_expected_book_balance: calc.mode === 'count' ? calc.bookBal : null
        });
        if (error) { toast('خطأ في تسوية الصندوق: ' + error.message, 'error'); return; }
        toast(`تم ترحيل تسوية الصندوق (${data?.doc_no || ''}) وتحديث الرصيد بنجاح ✓`, 'success');
        ['cbadj-actual', 'cbadj-diff-amt', 'cbadj-notes'].forEach(id => {
          const el = document.getElementById(id); if (el) el.value = '';
        });
        await refreshPartialData({ cash: true });
        await refreshCashboxAdjLiveBalance(true);
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    function onOpeningKindChange() {
      const k = document.getElementById('opn-kind').value;
      document.getElementById('opn-party-wrap').classList.toggle('hidden', k !== 'party');
      document.getElementById('opn-account-wrap').classList.toggle('hidden', k !== 'account');
      if (k === 'cash') document.getElementById('opn-side').value = 'debit';
      if (k === 'party') onOpeningPartyChange();
    }
    function onOpeningPartyChange() {
      const p = state.parties.find(x => x.id === Number(document.getElementById('opn-party').value));
      if (!p) return;
      document.getElementById('opn-currency').value = p.currency;
      document.getElementById('opn-side').value = p.party_type === 'supplier' ? 'credit' : 'debit';
    }
    async function submitOpeningBalance() {
      if (submitLocks.opening) return;
      const brVal = document.getElementById('opn-branch').value;
      const kind = document.getElementById('opn-kind').value;
      const entryDate = document.getElementById('opn-date').value || getLocalIsoDate(new Date().toISOString());
      const side = document.getElementById('opn-side').value;
      const curr = document.getElementById('opn-currency').value;
      const amt = parseFormattedNum(document.getElementById('opn-amount').value);
      const notes = document.getElementById('opn-notes').value.trim() || 'رصيد افتتاحي أول المدة';
      if (!brVal || amt <= 0) { toast('يرجى تحديد الفرع ومبلغ صحيح', 'error'); return; }

      const partyId = kind === 'party' ? Number(document.getElementById('opn-party').value || 0) : null;
      const accountId = kind === 'account' ? Number(document.getElementById('opn-account').value || 0) : null;
      if (kind === 'party' && !partyId) { toast('يرجى اختيار الزبون أو المورد أولاً', 'error'); return; }
      if (kind === 'account' && !accountId) { toast('يرجى اختيار الحساب من الشجرة أولاً', 'error'); return; }

      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const amtDisp = curr === 'SYP'
        ? `${fmtSypText(amt, 0)} (≈ $${fmt(amt / rate, 3)})`
        : `$${fmt(amt, 3)} USD`;

      let targetDesc = '';
      let sideDesc = side === 'debit' ? 'مدين (أصل / لنا)' : 'دائن (التزام / علينا)';
      if (kind === 'cash') {
        targetDesc = `صندوق ${curr === 'SYP' ? 'الليرة' : 'الدولار'} — ${getBranchName(Number(brVal))}`;
        sideDesc = 'مدين (رصيد نقدي موجب بالصندوق)';
      } else if (kind === 'party') {
        const pObj = state.parties.find(x => Number(x.id) === partyId);
        const pTypeAr = pObj?.party_type === 'supplier' ? 'مورد' : 'زبون';
        targetDesc = `${pTypeAr}: ${pObj ? pObj.name : '#' + partyId}`;
        if (pObj?.party_type === 'supplier') {
          sideDesc = side === 'credit' ? 'دائن — له علينا (ذمة للمورد)' : 'مدين — لنا عنده (دفعة مقدّمة)';
        } else {
          sideDesc = side === 'debit' ? 'مدين — عليه لنا (ذمة على الزبون)' : 'دائن — له علينا (رصيد مقدّم للزبون)';
        }
      } else {
        const aObj = state.accounts.find(x => Number(x.id) === accountId);
        targetDesc = aObj ? `[${aObj.code}] ${aObj.name}` : `حساب #${accountId}`;
      }

      const ok = await openAppDialog({
        title: 'تأكيد ترحيل قيد الرصيد الافتتاحي',
        message: `التاريخ: ${entryDate} • الفرع: ${getBranchName(Number(brVal))}
البند: ${targetDesc}
المبلغ: ${amtDisp}
الطبيعة: ${sideDesc}
المقابل: رأس المال [31000]

هل تريد اعتماد وترحيل هذا الرصيد الافتتاحي؟`,
        okText: 'نعم، ترحيل الرصيد الافتتاحي',
        okClass: 'btn-primary'
      });
      if (!ok) return;

      const btn = document.getElementById('btn-post-opn');
      submitLocks.opening = true;
      btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_post_opening_balance', {
          p_entry_date: entryDate,
          p_branch_id: Number(brVal),
          p_target_kind: kind,
          p_party_id: partyId,
          p_account_id: accountId,
          p_balance_side: side,
          p_currency: curr,
          p_amount: amt,
          p_notes: notes
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم ترحيل قيد الرصيد الافتتاحي ${data?.doc_no || ''} بنجاح!`, 'success');
        document.getElementById('opn-amount').value = '';
        await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.opening = false;
        btn.disabled = false;
      }
    }

    async function reverseStockAdjustment(adjId, docNo) {
      const adj = state.stockAdjustments.find(x => x.id === adjId);
      const res = await uiPromptReversal(`إلغاء عكسي للتسوية المخزنية ${docNo} (سيُعكس القيد والمخزون ويُضبط المتوسط المرجّح):`, 'إلغاء تسوية مخزنية', adj?.doc_date || '');
      if (!res) return;
      const { error } = await sb.rpc('rpc_reverse_stock_adjustment', {
        p_adjustment_id: adjId,
        p_reason: typeof res === 'string' ? res : res.reason,
        p_reversal_date: typeof res === 'string' ? null : res.date
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast('تم إلغاء التسوية المخزنية بالقيد العكسي بنجاح!', 'success');
      await refreshPartialData({ stock: true, adjustments: true });
    }

    async function previewFxRevaluation() {
      const asOf = document.getElementById('fxr-date')?.value || getLocalIsoDate(new Date().toISOString());
      const rate = Number(document.getElementById('fxr-rate')?.value || state.settings.exchange_rate || 15000);
      const tbody = document.getElementById('fxr-preview-body');
      const sumBox = document.getElementById('fxr-summary');
      tbody.innerHTML = `<tr><td colspan="6" class="text-muted" style="text-align:center;">جاري احتساب فروقات الصرف...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_preview_fx_revaluation', { p_as_of_date: asOf, p_rate: rate });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      sumBox.classList.remove('hidden');
      document.getElementById('fxr-gain').textContent = `+$${fmt(data.total_gain_usd, 3)}`;
      document.getElementById('fxr-loss').textContent = `-$${fmt(data.total_loss_usd, 3)}`;
      const net = Number(data.net_diff_usd || 0);
      const netEl = document.getElementById('fxr-net');
      netEl.textContent = `${net >= 0 ? '+' : '-'}$${fmt(Math.abs(net), 3)}`;
      netEl.style.color = net >= 0 ? '#14532d' : '#b91c1c';

      const rows = data.rows || [];
      tbody.innerHTML = rows.map(r => {
        const d = Number(r.diff_usd || 0);
        const label = r.party_name ? `[${r.account_code}] ${r.party_name}` : `[${r.account_code}] ${r.account_name}`;
        return `
          <tr>
            <td>${escapeHtmlText(r.branch_name)}</td>
            <td class="font-bold">${escapeHtmlText(label)}</td>
            <td>${fmtSypHtml(r.net_syp, 0)}</td>
            <td class="num">$${fmt(r.book_usd, 3)}</td>
            <td class="num">$${fmt(r.target_usd, 3)}</td>
            <td class="num font-bold" style="color:${d >= 0 ? '#15803d' : '#b91c1c'};">${d >= 0 ? '+' : '-'}$${fmt(Math.abs(d), 3)}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">✅ كافة أرصدة الليرة السورية متطابقة تماماً مع سعر الصرف (${fmt(rate, 0)} ل.س) ولا توجد فروقات</td></tr>`;
    }

    async function submitFxRevaluation() {
      const asOf = document.getElementById('fxr-date')?.value || getLocalIsoDate(new Date().toISOString());
      const rate = Number(document.getElementById('fxr-rate')?.value || state.settings.exchange_rate || 15000);
      if (!rate || rate <= 0) { toast('أدخل سعر صرف صحيحاً', 'error'); return; }
      const btn = document.getElementById('btn-post-fxr'); btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_revalue_syp_balances', { p_as_of_date: asOf, p_rate: rate });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        if (!data?.posted) {
          toast('لا توجد فروقات صرف مفتوحة لإعادة تقييمها على هذا السعر', 'info');
          return;
        }
        const diff = Number(data.net_diff_usd || 0);
        toast(`تم ترحيل قيد إعادة التقييم ${data.doc_no} (${data.adjusted_count} بنود — الصافي: ${diff >= 0 ? '+' : '-'}$${fmt(Math.abs(diff), 3)})`, 'success');
        await refreshAllData();
        previewFxRevaluation();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    async function submitFiscalClosing() {
      const clsDate = document.getElementById('cls-date').value;
      const targetCode = document.getElementById('cls-target-code').value;
      const setLock = document.getElementById('cls-set-lock').checked;
      if (!clsDate) { toast('حدد تاريخ الإقفال أولاً', 'error'); return; }
      if (!(await uiConfirm(`سيتم تصفير كافة الإيرادات والمصاريف حتى ${clsDate} وترحيل الصافي إلى [${targetCode}]. هل أنت متأكد؟`, 'تأكيد إقفال الفترة المالية', 'تنفيذ الإقفال'))) return;
      const btn = document.getElementById('btn-close-fiscal'); btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_close_fiscal_period', {
          p_closing_date: clsDate, p_target_equity_code: targetCode, p_set_lock_date: setLock
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم إقفال الفترة بنجاح (${data?.doc_no}) — صافي النتيجة المُرَحّلة: $${fmt(data?.net_profit_usd, 3)}`, 'success');
        await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    // =========================================================================
    // MANUAL COMPOUND JOURNAL ENTRY ENGINE (سند قيد محاسبي يدوي — v107.3)
    // =========================================================================
    const MJE_BLOCKED_ROLES = new Set([
      'cash_usd', 'cash_syp', 'cash_in_transit',
      'inventory', 'stock_in_transit',
      'interbranch', 'sales', 'sales_return', 'cogs', 'income_summary'
    ]);
    let mjeLines = [];

    function createBlankMjeLine() {
      return { account_id: '', party_id: '', branch_id: '', debit: '', credit: '', memo: '' };
    }

    function initManualJournalEntryPanel() {
      const dateEl = document.getElementById('mje-date');
      if (dateEl && !dateEl.value) dateEl.value = getLocalIsoDate(new Date().toISOString());
      const rateEl = document.getElementById('mje-rate');
      if (rateEl && !Number(rateEl.value)) rateEl.value = String(Math.max(1, Number(state.settings?.exchange_rate || 15000)));
      if (!Array.isArray(mjeLines) || mjeLines.length < 2) {
        mjeLines = [createBlankMjeLine(), createBlankMjeLine()];
      }
      renderMjeLines();
      ensurePartyBalancesFresh(false);
    }

    function setMjeMultiBranch(isMulti) {
      const el = document.getElementById('mje-multi-branch');
      if (el) el.value = isMulti ? '1' : '0';
      document.getElementById('btn-mje-single-br')?.classList.toggle('is-active', !isMulti);
      document.getElementById('btn-mje-multi-br')?.classList.toggle('is-active', Boolean(isMulti));
      document.getElementById('mje-branch-wrap')?.classList.toggle('hidden', Boolean(isMulti));
      if (isMulti) {
        const defBr = document.getElementById('mje-branch')?.value || '';
        mjeLines.forEach(l => { if (!l.branch_id && defBr) l.branch_id = defBr; });
      }
      renderMjeLines();
    }

    function resetMjeRateToOfficial() {
      const rateEl = document.getElementById('mje-rate');
      if (rateEl) rateEl.value = String(Math.max(1, Number(state.settings?.exchange_rate || 15000)));
      renderMjeLines();
    }

    function onMjeCurrencyChange() {
      const curr = document.getElementById('mje-currency')?.value || 'SYP';
      // Clear any selected account that is locked to the opposite currency
      mjeLines.forEach(l => {
        if (l.account_id) {
          const a = (state.accounts || []).find(x => Number(x.id) === Number(l.account_id));
          if (a && a.currency && a.currency !== curr) {
            l.account_id = '';
            l.party_id = '';
          }
        }
      });
      renderMjeLines();
    }

    function onMjeRateChange() {
      recalcManualJournalState();
      // Update cross-currency party hints without full DOM rebuild while typing
      mjeLines.forEach((l, idx) => updateMjePartyHintEl(idx));
    }

    function getMjeEligibleAccounts(curr) {
      return (state.accounts || []).filter(a =>
        a && !a.is_group && a.is_active !== false &&
        !MJE_BLOCKED_ROLES.has(a.account_role) &&
        (!a.currency || a.currency === curr)
      ).sort((a, b) => String(a.code || '').localeCompare(String(b.code || '')));
    }

    function buildMjeAccountOptionsHtml(selectedId, curr) {
      const eligible = getMjeEligibleAccounts(curr);
      const grpLabels = {
        1: '1 — الأصول والذمم (1xxxx)',
        2: '2 — الالتزامات والموردين والسلف (2xxxx)',
        3: '3 — حقوق الملكية (3xxxx)',
        4: '4 — الإيرادات (4xxxx)',
        5: '5 — المصاريف والتكاليف (5xxxx)'
      };
      let htmlOpts = `<option value="">-- اختر الحساب --</option>`;
      [1, 2, 3, 4, 5].forEach(g => {
        const list = eligible.filter(a => Number(a.group_no) === g);
        if (!list.length) return;
        htmlOpts += `<optgroup label="${grpLabels[g]}">` + list.map(a => {
          const cTag = a.currency ? ` (${a.currency === 'USD' ? '$' : 'ل.س'})` : '';
          const sel = String(selectedId) === String(a.id) ? 'selected' : '';
          return `<option value="${a.id}" ${sel}>[${escapeHtmlText(a.code)}] ${escapeHtmlText(a.name)}${cTag}</option>`;
        }).join('') + `</optgroup>`;
      });
      return htmlOpts;
    }

    function buildMjePartyOptionsHtml(partyType, selectedId) {
      const list = (state.parties || [])
        .filter(p => p.is_active !== false && p.party_type === partyType)
        .sort((a, b) => arAlphaCompare(a.name, b.name));
      const lbl = partyType === 'customer' ? '-- اختر الزبون (إلزامي) --' : '-- اختر المورد (إلزامي) --';
      return `<option value="">${lbl}</option>` + list.map(p => {
        const brTag = (partyType === 'customer' && p.branch_id) ? ` (${getBranchName(p.branch_id)})` : '';
        const bi = formatVoucherPartyBalanceInfo(p);
        const sel = String(selectedId) === String(p.id) ? 'selected' : '';
        return `<option value="${p.id}" ${sel}>${escapeHtmlText(p.name)}${escapeHtmlText(brTag)} • ${escapeHtmlText(bi.text)}</option>`;
      }).join('');
    }

    function buildMjeBranchOptionsHtml(selectedId) {
      const activeBr = (state.branches || []).filter(b => b.is_active !== false);
      return `<option value="">-- اختر الفرع --</option>` + activeBr.map(b => {
        const nm = b.branch_type === 'hq' ? `🏛️ ${b.name} (الإدارة)` : b.name;
        const sel = String(selectedId) === String(b.id) ? 'selected' : '';
        return `<option value="${b.id}" ${sel}>${escapeHtmlText(nm)}</option>`;
      }).join('');
    }

    function getMjeLineEffectiveBranchId(l) {
      const isMulti = document.getElementById('mje-multi-branch')?.value === '1';
      const defBr = Number(document.getElementById('mje-branch')?.value || 0);
      const acc = (state.accounts || []).find(x => Number(x.id) === Number(l.account_id));
      if (acc && acc.account_role === 'ar_control' && l.party_id) {
        const p = (state.parties || []).find(x => Number(x.id) === Number(l.party_id));
        if (p && p.branch_id) return Number(p.branch_id);
      }
      if (isMulti) return Number(l.branch_id || 0);
      return defBr || Number(l.branch_id || 0);
    }

    function updateMjePartyHintEl(idx) {
      const el = document.getElementById(`mje-party-hint-${idx}`);
      if (!el) return;
      const l = mjeLines[idx];
      if (!l || !l.party_id) { el.classList.add('hidden'); el.textContent = ''; return; }
      const p = (state.parties || []).find(x => Number(x.id) === Number(l.party_id));
      if (!p) { el.classList.add('hidden'); return; }
      const curr = document.getElementById('mje-currency')?.value || 'SYP';
      const rate = Math.max(1, Number(document.getElementById('mje-rate')?.value || state.settings?.exchange_rate || 15000));
      const amt = parseFormattedNum(l.debit) || parseFormattedNum(l.credit);
      const parts = [];
      if (p.party_type === 'customer' && p.branch_id) {
        parts.push(`🏪 فرع الزبون المعتمد تلقائياً: ${getBranchName(p.branch_id)}`);
      }
      if (p.currency && p.currency !== curr) {
        if (amt > 0) {
          const eqTxt = p.currency === 'USD'
            ? `$${fmt(amt / rate, 3)} USD`
            : fmtSypText(Math.round(amt * rate), 0);
          parts.push(`💱 سيُقيّد على حساب «${p.name}» بعملته: ${eqTxt}`);
        } else {
          parts.push(`💱 عملة بطاقة الطرف (${p.currency}) تختلف عن القيد (${curr}) — سيُحوّل بسعر ${fmt(rate, 0)}`);
        }
      }
      if (parts.length) {
        el.textContent = parts.join(' • ');
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }

    function addMjeLine() {
      if (mjeLines.length >= 50) { toast('الحد الأقصى 50 سطراً للقيد الواحد', 'info'); return; }
      const nl = createBlankMjeLine();
      if (document.getElementById('mje-multi-branch')?.value === '1') {
        const lastBr = mjeLines[mjeLines.length - 1]?.branch_id || document.getElementById('mje-branch')?.value || '';
        nl.branch_id = lastBr;
      }
      mjeLines.push(nl);
      renderMjeLines();
    }

    function removeMjeLine(idx) {
      if (mjeLines.length <= 2) { toast('القيد يجب أن يحتوي على سطرين على الأقل', 'info'); return; }
      mjeLines.splice(idx, 1);
      renderMjeLines();
    }

    function onMjeLineAccountChange(idx, val) {
      if (!mjeLines[idx]) return;
      mjeLines[idx].account_id = val;
      mjeLines[idx].party_id = '';
      renderMjeLines();
    }

    function onMjeLinePartyChange(idx, val) {
      if (!mjeLines[idx]) return;
      mjeLines[idx].party_id = val;
      const acc = (state.accounts || []).find(x => Number(x.id) === Number(mjeLines[idx].account_id));
      if (acc && acc.account_role === 'ar_control' && val) {
        const p = (state.parties || []).find(x => Number(x.id) === Number(val));
        if (p && p.branch_id) mjeLines[idx].branch_id = String(p.branch_id);
      }
      renderMjeLines();
    }

    function onMjeLineBranchChange(idx, val) {
      if (!mjeLines[idx]) return;
      mjeLines[idx].branch_id = val;
      recalcManualJournalState();
    }

    function onMjeLineMemoInput(idx, val) {
      if (!mjeLines[idx]) return;
      mjeLines[idx].memo = val;
    }

    function onMjeLineAmountInput(idx, side, el) {
      if (!mjeLines[idx]) return;
      formatLiveCommaInput(el);
      const valStr = el.value;
      if (side === 'debit') {
        mjeLines[idx].debit = valStr;
        if (parseFormattedNum(valStr) > 0) {
          mjeLines[idx].credit = '';
          const crEl = document.getElementById(`mje-cr-${idx}`);
          if (crEl && crEl.value) crEl.value = '';
        }
      } else {
        mjeLines[idx].credit = valStr;
        if (parseFormattedNum(valStr) > 0) {
          mjeLines[idx].debit = '';
          const drEl = document.getElementById(`mje-dr-${idx}`);
          if (drEl && drEl.value) drEl.value = '';
        }
      }
      const card = document.getElementById(`mje-card-${idx}`);
      if (card) {
        const d = parseFormattedNum(mjeLines[idx].debit);
        const c = parseFormattedNum(mjeLines[idx].credit);
        card.classList.toggle('is-dr', d > 0);
        card.classList.toggle('is-cr', c > 0);
      }
      updateMjePartyHintEl(idx);
      recalcManualJournalState();
    }

    function fillMjeLineDiff(idx, side) {
      if (!mjeLines[idx]) return;
      const curr = document.getElementById('mje-currency')?.value || 'SYP';
      const dec = curr === 'SYP' ? 0 : 3;
      let otherDr = 0, otherCr = 0;
      mjeLines.forEach((l, i) => {
        if (i === idx) return;
        otherDr += parseFormattedNum(l.debit);
        otherCr += parseFormattedNum(l.credit);
      });
      const needed = side === 'debit' ? (otherCr - otherDr) : (otherDr - otherCr);
      if (needed <= 0) {
        toast('لا يوجد فرق متبقٍ لتعبئته في هذا الطرف', 'info');
        return;
      }
      const formatted = formatNumForInput(needed, dec);
      if (side === 'debit') {
        mjeLines[idx].debit = formatted;
        mjeLines[idx].credit = '';
      } else {
        mjeLines[idx].credit = formatted;
        mjeLines[idx].debit = '';
      }
      renderMjeLines();
    }

    function renderMjeLines() {
      const wrap = document.getElementById('mje-lines-wrap');
      if (!wrap) return;
      const curr = document.getElementById('mje-currency')?.value || 'SYP';
      const isMulti = document.getElementById('mje-multi-branch')?.value === '1';

      wrap.innerHTML = mjeLines.map((l, idx) => {
        const acc = (state.accounts || []).find(x => Number(x.id) === Number(l.account_id));
        const needsCust = acc && acc.account_role === 'ar_control';
        const needsSupp = acc && acc.account_role === 'ap_control';
        const needsParty = needsCust || needsSupp;
        const dVal = parseFormattedNum(l.debit);
        const cVal = parseFormattedNum(l.credit);
        const sideCls = dVal > 0 ? 'is-dr' : (cVal > 0 ? 'is-cr' : '');
        const custObj = needsCust && l.party_id ? (state.parties || []).find(x => Number(x.id) === Number(l.party_id)) : null;
        const branchLockedByCust = Boolean(custObj && custObj.branch_id);

        return `
          <div id="mje-card-${idx}" class="mje-line-card ${sideCls}">
            <div class="mje-line-head">
              <span class="mje-line-num">سطر #${idx + 1}</span>
              ${mjeLines.length > 2 ? `<button type="button" class="mje-line-del" onclick="removeMjeLine(${idx})">✕ حذف</button>` : ''}
            </div>

            <div>
              <label style="font-size:12px;">الحساب</label>
              <select data-sheet-title="اختر الحساب (سطر #${idx + 1})" onchange="onMjeLineAccountChange(${idx}, this.value)">
                ${buildMjeAccountOptionsHtml(l.account_id, curr)}
              </select>
            </div>

            ${needsParty ? `
              <div>
                <label style="font-size:12px;">${needsCust ? '👤 الزبون (إلزامي)' : '🤝 المورد (إلزامي)'}</label>
                <select data-sheet-title="${needsCust ? 'اختر الزبون' : 'اختر المورد'}" onchange="onMjeLinePartyChange(${idx}, this.value)">
                  ${buildMjePartyOptionsHtml(needsCust ? 'customer' : 'supplier', l.party_id)}
                </select>
              </div>
              <div id="mje-party-hint-${idx}" class="mje-party-hint hidden"></div>
            ` : ''}

            ${isMulti ? `
              <div>
                <label style="font-size:12px;">الفرع ${branchLockedByCust ? '(مقفل تلقائياً على فرع الزبون)' : ''}</label>
                <select data-sheet-title="اختر الفرع (سطر #${idx + 1})" ${branchLockedByCust ? 'disabled' : ''} onchange="onMjeLineBranchChange(${idx}, this.value)">
                  ${buildMjeBranchOptionsHtml(branchLockedByCust ? custObj.branch_id : l.branch_id)}
                </select>
              </div>
            ` : ''}

            <div class="mje-side-grid">
              <div>
                <div class="mje-amt-head">
                  <label style="margin:0;font-size:12px;color:#b91c1c;">مدين (${curr})</label>
                  <button type="button" class="mje-fill-btn" onclick="fillMjeLineDiff(${idx}, 'debit')" title="تعبئة الفرق المتبقي في المدين">⚡ أكمل الفرق</button>
                </div>
                <input type="text" id="mje-dr-${idx}" inputmode="decimal" dir="ltr" value="${escapeHtmlText(l.debit)}" placeholder="0" oninput="onMjeLineAmountInput(${idx}, 'debit', this)" style="background:#ffffff;" />
              </div>
              <div>
                <div class="mje-amt-head">
                  <label style="margin:0;font-size:12px;color:#15803d;">دائن (${curr})</label>
                  <button type="button" class="mje-fill-btn" onclick="fillMjeLineDiff(${idx}, 'credit')" title="تعبئة الفرق المتبقي في الدائن">⚡ أكمل الفرق</button>
                </div>
                <input type="text" id="mje-cr-${idx}" inputmode="decimal" dir="ltr" value="${escapeHtmlText(l.credit)}" placeholder="0" oninput="onMjeLineAmountInput(${idx}, 'credit', this)" style="background:#ffffff;" />
              </div>
            </div>

            <div>
              <input type="text" value="${escapeHtmlText(l.memo)}" placeholder="بيان خاص بالسطر (اختياري — وإلا يُعتمد البيان العام)..." oninput="onMjeLineMemoInput(${idx}, this.value)" style="min-height:36px;padding:5px 10px;font-size:12.5px;background:#ffffff;" />
            </div>
          </div>`;
      }).join('');

      mjeLines.forEach((_, idx) => updateMjePartyHintEl(idx));
      recalcManualJournalState();
    }

    function recalcManualJournalState() {
      const curr = document.getElementById('mje-currency')?.value || 'SYP';
      const dec = curr === 'SYP' ? 0 : 3;
      const tol = curr === 'SYP' ? 1 : 0.005;
      let sumDr = 0, sumCr = 0;
      const brNetMap = new Map();

      mjeLines.forEach(l => {
        const d = parseFormattedNum(l.debit);
        const c = parseFormattedNum(l.credit);
        sumDr += d;
        sumCr += c;
        const brId = getMjeLineEffectiveBranchId(l);
        if (brId && (d > 0 || c > 0)) {
          brNetMap.set(brId, Number(((brNetMap.get(brId) || 0) + d - c).toFixed(4)));
        }
      });

      const diff = Number((sumDr - sumCr).toFixed(dec === 0 ? 2 : 4));
      const absDiff = Math.abs(diff);
      const isBalanced = sumDr > 0 && absDiff <= tol;

      const drEl = document.getElementById('mje-tot-dr');
      const crEl = document.getElementById('mje-tot-cr');
      const diffEl = document.getElementById('mje-diff-val');
      const diffBox = document.getElementById('mje-diff-box');
      if (drEl) drEl.innerHTML = fmtAmtHtml(sumDr, curr, dec);
      if (crEl) crEl.innerHTML = fmtAmtHtml(sumCr, curr, dec);

      if (diffEl && diffBox) {
        if (sumDr === 0 && sumCr === 0) {
          diffEl.textContent = 'أدخل المبالغ';
          diffBox.className = 'je-kpi-box';
        } else if (isBalanced) {
          diffEl.textContent = 'متوازن 100% ✓';
          diffBox.className = 'je-kpi-box is-ok';
        } else {
          const missSide = diff > 0 ? 'ناقص بالدائن' : 'ناقص بالمدين';
          diffEl.innerHTML = `${missSide}: ${fmtAmtHtml(absDiff, curr, dec)}`;
          diffBox.className = 'je-kpi-box is-err';
        }
      }

      // Live interbranch [11900] preview if entry touches >1 branch with non-zero branch nets
      const ibBox = document.getElementById('mje-ib-notice');
      if (ibBox) {
        const unbalancedBrs = [...brNetMap.entries()].filter(([, net]) => Math.abs(net) > tol);
        if (isBalanced && unbalancedBrs.length >= 2) {
          const details = unbalancedBrs.map(([brId, net]) => {
            const sideTxt = net > 0 ? 'دائن 11900' : 'مدين 11900';
            const amtTxt = curr === 'SYP' ? fmtSypText(Math.abs(net), 0) : `$${fmt(Math.abs(net), 3)}`;
            return `${getBranchName(brId)} (${sideTxt}: ${amtTxt})`;
          }).join(' • ');
          ibBox.innerHTML = `🏢 <strong>قيد عابر للفروع:</strong> سيُولّد النظام تلقائياً سطور <strong>جاري الفروع [11900]</strong> لموازنة كل فرع: ${escapeHtmlText(details)}`;
          ibBox.classList.remove('hidden');
        } else {
          ibBox.classList.add('hidden');
          ibBox.innerHTML = '';
        }
      }

      return { curr, dec, tol, sumDr, sumCr, diff, isBalanced };
    }

    function resetManualJournalForm() {
      const descEl = document.getElementById('mje-desc');
      if (descEl) descEl.value = '';
      const rateEl = document.getElementById('mje-rate');
      if (rateEl) rateEl.value = String(Math.max(1, Number(state.settings?.exchange_rate || 15000)));
      mjeLines = [createBlankMjeLine(), createBlankMjeLine()];
      renderMjeLines();
    }

    function validateManualJournalPayload() {
      const calc = recalcManualJournalState();
      const desc = (document.getElementById('mje-desc')?.value || '').trim();
      const rate = Math.max(1, Number(document.getElementById('mje-rate')?.value || state.settings?.exchange_rate || 15000));
      const isMulti = document.getElementById('mje-multi-branch')?.value === '1';
      const defBr = Number(document.getElementById('mje-branch')?.value || 0);

      if (!desc) { toast('يرجى كتابة البيان العام للقيد', 'error'); document.getElementById('mje-desc')?.focus(); return null; }
      if (!isMulti && !defBr) { toast('يرجى اختيار الفرع أولاً', 'error'); return null; }

      const cleaned = [];
      for (let i = 0; i < mjeLines.length; i++) {
        const l = mjeLines[i];
        const dr = parseFormattedNum(l.debit);
        const cr = parseFormattedNum(l.credit);
        if (!l.account_id && dr === 0 && cr === 0) continue;
        if (!l.account_id) { toast(`السطر #${i + 1}: يرجى اختيار الحساب`, 'error'); return null; }
        if ((dr > 0 && cr > 0) || (dr <= 0 && cr <= 0)) {
          toast(`السطر #${i + 1}: أدخل مبلغاً في المدين فقط أو الدائن فقط`, 'error'); return null;
        }
        const acc = (state.accounts || []).find(x => Number(x.id) === Number(l.account_id));
        if (!acc) { toast(`السطر #${i + 1}: حساب غير صالح`, 'error'); return null; }
        if (acc.account_role === 'ar_control' && !l.party_id) {
          toast(`السطر #${i + 1}: يرجى اختيار الزبون لحساب [${acc.code}]`, 'error'); return null;
        }
        if (acc.account_role === 'ap_control' && !l.party_id) {
          toast(`السطر #${i + 1}: يرجى اختيار المورد لحساب [${acc.code}]`, 'error'); return null;
        }
        const effBr = getMjeLineEffectiveBranchId(l);
        if (!effBr) { toast(`السطر #${i + 1}: يرجى تحديد الفرع`, 'error'); return null; }
        cleaned.push({
          account_id: Number(l.account_id),
          account_code: acc.code,
          account_name: acc.name,
          party_id: l.party_id ? Number(l.party_id) : null,
          branch_id: effBr,
          debit: dr,
          credit: cr,
          memo: (l.memo || '').trim() || desc
        });
      }

      if (cleaned.length < 2) { toast('القيد يجب أن يحتوي على سطرين على الأقل (مدين ودائن)', 'error'); return null; }
      if (!calc.isBalanced) { toast('القيد غير متوازن! يجب أن يتساوى إجمالي المدين مع إجمالي الدائن', 'error'); return null; }

      return {
        entry_date: document.getElementById('mje-date')?.value || getLocalIsoDate(new Date().toISOString()),
        currency: calc.curr,
        exchange_rate: rate,
        description: desc,
        default_branch_id: defBr || cleaned[0].branch_id,
        lines: cleaned,
        total: calc.sumDr
      };
    }

    function previewManualJournalPdf() {
      const payload = validateManualJournalPayload();
      if (!payload) return;
      const curr = payload.currency;
      const dec = curr === 'SYP' ? 0 : 3;
      const fmtVal = (v) => curr === 'SYP' ? fmtSypText(v, 0) : `$${fmt(v, 3)}`;
      const ordered = [...payload.lines.filter(l => l.debit > 0), ...payload.lines.filter(l => l.credit > 0)];
      const rowsHtml = ordered.map((l, idx) => {
        const isDr = l.debit > 0;
        const pName = l.party_id ? getPartyName(l.party_id) : '';
        const brParty = [getBranchName(l.branch_id), pName].filter(Boolean).join(' • ');
        return `
          <tr>
            <td class="center num">${idx + 1}</td>
            <td class="num bold">${escapeHtmlText(l.account_code)}</td>
            <td style="text-align:right;${isDr ? '' : 'padding-right:18px;'}">
              <strong style="color:${isDr ? '#991b1b' : '#166534'};">${isDr ? 'من حـ/' : 'إلى حـ/'}</strong>
              ${escapeHtmlText(l.account_name)}
              ${l.memo && l.memo !== payload.description ? `<div style="font-size:9.5px;color:#64748b;">${escapeHtmlText(l.memo)}</div>` : ''}
            </td>
            <td>${escapeHtmlText(brParty)}</td>
            <td class="num bold" style="color:#991b1b;">${isDr ? escapeHtmlText(fmtVal(l.debit)) : '—'}</td>
            <td class="num bold" style="color:#166534;">${!isDr ? escapeHtmlText(fmtVal(l.credit)) : '—'}</td>
          </tr>`;
      }).join('') + `
        <tr class="row-totals">
          <td colspan="4" style="text-align:right;font-weight:800;">إجمالي سند القيد (مسودة)</td>
          <td class="num bold" style="color:#991b1b;">${escapeHtmlText(fmtVal(payload.total))}</td>
          <td class="num bold" style="color:#166534;">${escapeHtmlText(fmtVal(payload.total))}</td>
        </tr>`;

      openStyledPrintPdf({
        reportTitle: 'سند قيد محاسبي (معاينة قبل الترحيل)',
        metaItems: [
          { label: 'الحالة', value: 'مسودة (قبل الترحيل)' },
          { label: 'تاريخ القيد', value: payload.entry_date },
          { label: 'العملة', value: curr === 'SYP' ? 'ليرة سورية (ل.س)' : 'دولار أمريكي ($)' },
          { label: 'سعر الصرف', value: fmtSypText(payload.exchange_rate, 0) }
        ],
        summaryBoxes: [
          { label: 'إجمالي المدين', value: fmtVal(payload.total), num: curr === 'USD' },
          { label: 'إجمالي الدائن', value: fmtVal(payload.total), num: curr === 'USD' },
          { label: 'عدد الأطراف', value: fmt(ordered.length, 0), num: true, accent: true }
        ],
        headers: ['#', 'الرمز', 'الحساب (من حـ / إلى حـ)', 'الفرع / الطرف', `مدين (${curr === 'SYP' ? 'ل.س' : '$'})`, `دائن (${curr === 'SYP' ? 'ل.س' : '$'})`],
        rowsHtml,
        footerNote: `البيان: ${payload.description}`,
        preferFooterNote: true,
        signatureLabels: ['إعداد المحاسب', 'اعتماد الإدارة المالية']
      });
    }

    async function submitManualJournalEntry() {
      const payload = validateManualJournalPayload();
      if (!payload) return;
      const fmtVal = (v) => payload.currency === 'SYP' ? fmtSypText(v, 0) : `$${fmt(v, 3)}`;
      const ok = await openAppDialog({
        title: 'تأكيد ترحيل سند القيد',
        message: `هل أنت متأكد من ترحيل سند قيد محاسبي متوازن بقيمة (${fmtVal(payload.total)}) بعدد (${payload.lines.length}) أطراف؟`,
        okText: 'نعم، ترحيل القيد',
        okClass: 'btn-primary'
      });
      if (!ok) return;

      const btn = document.getElementById('btn-post-mje');
      if (btn) btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_post_manual_journal_entry', {
          p_entry_date: payload.entry_date,
          p_currency: payload.currency,
          p_exchange_rate: payload.exchange_rate,
          p_description: payload.description,
          p_default_branch_id: payload.default_branch_id,
          p_lines: payload.lines.map(l => ({
            account_id: l.account_id,
            branch_id: l.branch_id,
            party_id: l.party_id,
            debit: l.debit,
            credit: l.credit,
            memo: l.memo
          }))
        });
        if (error) { toast('خطأ في ترحيل القيد: ' + error.message, 'error'); return; }
        const ibTxt = data?.auto_interbranch_used ? ' (مع توسيط تلقائي لجاري الفروع 11900)' : '';
        toast(`تم ترحيل سند القيد ${data?.doc_no || ''} بنجاح!${ibTxt}`, 'success');
        resetManualJournalForm();
        invalidateScreenCaches('all');
        await refreshPartialData({ accounts: false });
        ensurePartyBalancesFresh(true);
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    // General Journal Viewer (v107.1 — Expandable Classic Cards + KPIs + Search + A4 PDF)
    const JE_SOURCE_META = {
      invoice: { label: 'فاتورة', cls: 'je-src-inv' },
      voucher: { label: 'سند', cls: 'je-src-vch' },
      transfer_send: { label: 'تحويل صادر', cls: 'je-src-trf' },
      transfer_receive: { label: 'تحويل وارد', cls: 'je-src-trf' },
      transfer_reject: { label: 'رفض تحويل', cls: 'je-src-rev' },
      manufacturing: { label: 'تصنيع', cls: 'je-src-mfg' },
      stock_adjustment: { label: 'تسوية مخزنية', cls: 'je-src-adj' },
      adjusting_entry: { label: 'قيد تسوية', cls: 'je-src-adj' },
      opening: { label: 'رصيد افتتاحي', cls: 'je-src-sys' },
      closing: { label: 'إقفال سنة', cls: 'je-src-sys' },
      reversal: { label: 'قيد عكسي', cls: 'je-src-rev' },
      fx_revaluation: { label: 'إعادة تقييم صرف', cls: 'je-src-adj' },
      partner_distribution: { label: 'توزيع شركاء', cls: 'je-src-sys' },
      partner_tx: { label: 'حركة شريك', cls: 'je-src-vch' },
      bad_debt: { label: 'دين معدوم', cls: 'je-src-rev' },
      payroll: { label: 'رواتب وعمال', cls: 'je-src-vch' }
    };
    let jeHideReversed = false;
    let jeExpandedIds = new Set();
    let jeAllExpanded = false;
    let lastFilteredJournalEntries = [];

    function getJeSourceMeta(srcType) {
      return JE_SOURCE_META[srcType] || { label: srcType || 'قيد', cls: 'je-src-sys' };
    }

    function fmtJeAmt(usdVal, curr, rateOverride = null) {
      const rate = Math.max(1, Number(rateOverride || state.settings?.exchange_rate || 15000));
      const v = Number(usdVal || 0);
      if (curr === 'SYP') return fmtSypHtml(Math.round(v * rate), 0);
      return fmtUsdHtml(v, 3);
    }

    function fmtJeAmtText(usdVal, curr, rateOverride = null) {
      const rate = Math.max(1, Number(rateOverride || state.settings?.exchange_rate || 15000));
      const v = Number(usdVal || 0);
      if (curr === 'SYP') return fmtSypText(Math.round(v * rate), 0);
      return `${v < 0 ? '-' : ''}$${fmt(Math.abs(v), 3)}`;
    }

    function toggleJournalHideReversed() {
      jeHideReversed = !jeHideReversed;
      const btn = document.getElementById('btn-je-hide-rev');
      if (btn) {
        btn.classList.toggle('is-active', jeHideReversed);
        btn.textContent = jeHideReversed ? '👁️ المعكوسة مخفية ✓' : '👁️ إخفاء المعكوسة';
      }
      renderJournalEntriesList();
    }

    function toggleJournalExpandAll() {
      jeAllExpanded = !jeAllExpanded;
      if (jeAllExpanded) {
        lastFilteredJournalEntries.forEach(je => jeExpandedIds.add(Number(je.id)));
      } else {
        jeExpandedIds.clear();
      }
      const btn = document.getElementById('btn-je-expand-all');
      if (btn) {
        btn.classList.toggle('is-active', jeAllExpanded);
        btn.textContent = jeAllExpanded ? '⬆️ طي الكل' : '⬇️ توسيع الكل';
      }
      renderJournalEntriesList();
    }

    function toggleJournalCard(entryId) {
      const id = Number(entryId);
      if (jeExpandedIds.has(id)) jeExpandedIds.delete(id);
      else jeExpandedIds.add(id);
      const card = document.getElementById(`je-card-${id}`);
      const body = document.getElementById(`je-body-${id}`);
      if (card && body) {
        const isOpen = jeExpandedIds.has(id);
        card.classList.toggle('is-open', isOpen);
        body.classList.toggle('hidden', !isOpen);
      } else {
        renderJournalEntriesList();
      }
    }

    async function fetchJournalEntries() {
      const box = document.getElementById('journal-entries-container');
      const f = getReportFilters();
      const srcType = document.getElementById('je-source-filter')?.value || 'all';
      box.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:14px;">جاري تحميل القيود...</div>`;
      const { data, error } = await sb.rpc('rpc_get_journal_entries', {
        p_date_from: f.dateFrom, p_date_to: f.dateTo, p_branch_id: f.branchId, p_source_type: srcType, p_limit: 200
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      cachedJournalEntries = data?.rows || [];
      if (jeAllExpanded) {
        jeExpandedIds = new Set(cachedJournalEntries.map(x => Number(x.id)));
      } else {
        jeExpandedIds.clear();
      }
      renderJournalEntriesList();
    }

    function renderJournalEntriesList() {
      const box = document.getElementById('journal-entries-container');
      if (!box) return;
      const curr = document.getElementById('je-currency')?.value || 'USD';
      const q = (document.getElementById('je-search')?.value || '').trim().toLowerCase();
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));

      const filtered = (cachedJournalEntries || []).filter(je => {
        if (jeHideReversed && (je.status === 'reversed' || je.source_type === 'reversal')) return false;
        if (!q) return true;
        if (String(je.doc_no || '').toLowerCase().includes(q)) return true;
        if (String(je.description || '').toLowerCase().includes(q)) return true;
        if (String(je.entry_date || '').toLowerCase().includes(q)) return true;
        const meta = getJeSourceMeta(je.source_type);
        if (meta.label.toLowerCase().includes(q)) return true;
        return (je.lines || []).some(l =>
          String(l.account_code || '').toLowerCase().includes(q) ||
          String(l.account_name || '').toLowerCase().includes(q) ||
          String(l.party_name || '').toLowerCase().includes(q) ||
          String(l.branch_name || '').toLowerCase().includes(q) ||
          String(l.memo || '').toLowerCase().includes(q)
        );
      });
      lastFilteredJournalEntries = filtered;

      // Compute balanced KPI totals across visible entries
      let sumDrUsd = 0, sumCrUsd = 0, sumDrSyp = 0, sumCrSyp = 0;
      filtered.forEach(je => {
        const er = Math.max(1, Number(je.exchange_rate || sysRate));
        (je.lines || []).forEach(l => {
          const d = Number(l.debit_usd || 0);
          const c = Number(l.credit_usd || 0);
          sumDrUsd += d;
          sumCrUsd += c;
          sumDrSyp += d * er;
          sumCrSyp += c * er;
        });
      });

      const diffUsd = Math.abs(sumDrUsd - sumCrUsd);
      const isBalanced = diffUsd < 0.01;
      const cntEl = document.getElementById('je-kpi-count');
      const drEl = document.getElementById('je-kpi-debit');
      const crEl = document.getElementById('je-kpi-credit');
      const balEl = document.getElementById('je-kpi-balance');
      const balBox = document.getElementById('je-kpi-bal-box');

      if (cntEl) cntEl.textContent = cachedJournalEntries.length !== filtered.length
        ? `${fmt(filtered.length, 0)} / ${fmt(cachedJournalEntries.length, 0)}`
        : fmt(filtered.length, 0);
      if (drEl) drEl.innerHTML = curr === 'SYP' ? fmtSypHtml(Math.round(sumDrSyp), 0) : fmtUsdHtml(sumDrUsd, 3);
      if (crEl) crEl.innerHTML = curr === 'SYP' ? fmtSypHtml(Math.round(sumCrSyp), 0) : fmtUsdHtml(sumCrUsd, 3);
      if (balEl) balEl.textContent = isBalanced ? 'متوازن 100% ✓' : `فرق $${fmt(diffUsd, 3)}`;
      if (balBox) {
        balBox.classList.toggle('is-ok', isBalanced);
        balBox.classList.toggle('is-err', !isBalanced);
      }

      if (!filtered.length) {
        box.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:22px;">لا توجد قيود مطابقة للبحث أو الفترة المحددة</div>`;
        return;
      }

      const cardsHtml = filtered.map(je => {
        const isRev = je.status === 'reversed';
        const isOpen = jeExpandedIds.has(Number(je.id));
        const meta = getJeSourceMeta(je.source_type);
        const er = Math.max(1, Number(je.exchange_rate || sysRate));
        const allLines = je.lines || [];
        const drLines = allLines.filter(l => Number(l.debit_usd || 0) > 0);
        const crLines = allLines.filter(l => Number(l.credit_usd || 0) > 0);
        const orderedLines = [...drLines, ...crLines];

        const linesHtml = orderedLines.map(l => {
          const isDr = Number(l.debit_usd || 0) > 0;
          const usdAmt = isDr ? Number(l.debit_usd || 0) : Number(l.credit_usd || 0);
          const valHtml = fmtJeAmt(usdAmt, curr, er);
          const showOrig = (l.currency && l.currency !== curr && Number(l.amount_original || 0) > 0);
          const origStr = showOrig
            ? (l.currency === 'SYP' ? fmtSypText(l.amount_original, 0) : `$${fmt(l.amount_original, 3)}`)
            : '';
          const lineMemo = (l.memo && l.memo.trim() && l.memo.trim() !== (je.description || '').trim())
            ? `<span style="opacity:0.9;">• ${escapeHtmlText(l.memo.trim())}</span>`
            : '';
          return `
            <div class="je-line-row ${isDr ? 'is-dr' : 'is-cr'}">
              <div class="je-line-main">
                <div class="je-line-acc">
                  <span class="je-side-tag ${isDr ? 'dr' : 'cr'}">${isDr ? 'من حـ/' : 'إلى حـ/'}</span>
                  <span class="num text-xs text-muted">[${escapeHtmlText(l.account_code)}]</span>
                  ${escapeHtmlText(l.account_name)}
                  ${l.party_name ? ` <span class="badge badge-gray" style="font-size:10.5px;">${escapeHtmlText(l.party_name)}</span>` : ''}
                </div>
                <div class="je-line-meta">
                  ${l.branch_name ? renderBranchBadge(l.branch_id, l.branch_name) : ''}
                  ${lineMemo}
                </div>
              </div>
              <div class="je-line-amt-col">
                <span class="je-line-val ${isDr ? 'dr' : 'cr'}">${valHtml}</span>
                ${origStr ? `<span class="je-line-orig num">${escapeHtmlText(origStr)}</span>` : ''}
              </div>
            </div>`;
        }).join('');

        const cntTxt = allLines.length === 2 ? 'طرفان' : `${allLines.length} أطراف`;
        return `
          <div id="je-card-${je.id}" class="je-card ${isOpen ? 'is-open' : ''} ${isRev ? 'is-rev' : ''}">
            <div class="je-card-head" onclick="toggleJournalCard(${je.id})">
              <div class="je-head-right">
                <div class="je-head-top">
                  <span class="je-chev" aria-hidden="true">▾</span>
                  <span class="je-doc-no num">${escapeHtmlText(je.doc_no)}</span>
                  <span class="je-src-pill ${meta.cls}">${escapeHtmlText(meta.label)}</span>
                  ${isRev ? '<span class="badge badge-danger" style="font-size:10.5px;">معكوس</span>' : ''}
                  <span class="text-xs text-muted num">${escapeHtmlText(je.entry_date || '')}</span>
                </div>
                <div class="je-head-memo">${escapeHtmlText(je.description || '—')}</div>
              </div>
              <div class="je-head-left">
                <span class="je-total-amt">${fmtJeAmt(je.total_usd, curr, er)}</span>
                <span class="je-lines-cnt">${cntTxt}</span>
              </div>
            </div>
            <div id="je-body-${je.id}" class="je-card-body ${isOpen ? '' : 'hidden'}">
              <div class="je-lines-stack">${linesHtml}</div>
              <div class="je-card-foot">
                <span class="text-xs text-muted num">سعر الصرف بالقيد: ${fmt(er, 0)} ل.س</span>
                <div class="flex items-center gap-1 flex-wrap">
                  <button type="button" class="btn-secondary btn-sm" onclick="event.stopPropagation();exportSingleJournalEntryPdf(${je.id})">${uiIcon('pdf')} سند قيد PDF</button>
                  ${je.can_reverse ? `<button type="button" class="btn-danger btn-sm" onclick="event.stopPropagation();reverseJournalEntry(${je.id}, '${escapeHtmlText(je.doc_no)}')">${uiIcon('undo')} عكس القيد</button>` : ''}
                </div>
              </div>
            </div>
          </div>`;
      }).join('');

      box.innerHTML = `<div class="je-list">${cardsHtml}</div>`;
    }

    function exportJournalEntriesPdf() {
      const list = lastFilteredJournalEntries || [];
      if (!list.length) { toast('لا توجد قيود في القائمة الحالية للتصدير', 'info'); return; }
      const f = getReportFilters();
      const curr = document.getElementById('je-currency')?.value || 'USD';
      const sysRate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const srcEl = document.getElementById('je-source-filter');
      const srcLabel = srcEl?.selectedOptions?.[0]?.textContent?.trim() || 'الكل';
      const q = (document.getElementById('je-search')?.value || '').trim();

      let totDrUsd = 0, totCrUsd = 0, totDrSyp = 0, totCrSyp = 0;
      const rows = [];

      list.forEach(je => {
        const meta = getJeSourceMeta(je.source_type);
        const er = Math.max(1, Number(je.exchange_rate || sysRate));
        const revTag = je.status === 'reversed' ? ' [معكوس]' : '';
        rows.push(`
          <tr class="je-pdf-entry-hdr">
            <td colspan="5">
              <span class="num">${escapeHtmlText(je.doc_no)}</span>
              &nbsp;•&nbsp; ${escapeHtmlText(meta.label)}${revTag}
              &nbsp;•&nbsp; <span class="num">${escapeHtmlText(je.entry_date || '')}</span>
              ${je.description ? ` &nbsp;—&nbsp; <span style="font-weight:600;">${escapeHtmlText(je.description)}</span>` : ''}
            </td>
          </tr>`);

        const lines = je.lines || [];
        const ordered = [...lines.filter(l => Number(l.debit_usd || 0) > 0), ...lines.filter(l => Number(l.credit_usd || 0) > 0)];
        ordered.forEach(l => {
          const isDr = Number(l.debit_usd || 0) > 0;
          const dUsd = Number(l.debit_usd || 0);
          const cUsd = Number(l.credit_usd || 0);
          totDrUsd += dUsd;
          totCrUsd += cUsd;
          totDrSyp += dUsd * er;
          totCrSyp += cUsd * er;
          const showOrig = (l.currency && l.currency !== curr && Number(l.amount_original || 0) > 0);
          const origHtml = showOrig
            ? ` <span style="font-size:9.5px;color:#64748b;">(${escapeHtmlText(l.currency === 'SYP' ? fmtSypText(l.amount_original, 0) : ('$' + fmt(l.amount_original, 3)))})</span>`
            : '';
          const partyHtml = l.party_name ? ` <span style="font-size:10px;color:#0f766e;font-weight:700;">— ${escapeHtmlText(l.party_name)}</span>` : '';
          rows.push(`
            <tr ${je.status === 'reversed' ? 'style="opacity:0.65;"' : ''}>
              <td class="num">${escapeHtmlText(l.account_code)}</td>
              <td style="text-align:right;${isDr ? '' : 'padding-right:20px;'}">
                <strong style="color:${isDr ? '#991b1b' : '#166534'};">${isDr ? 'من حـ/' : 'إلى حـ/'}</strong>
                ${escapeHtmlText(l.account_name)}${partyHtml}${origHtml}
              </td>
              <td>${escapeHtmlText(l.branch_name || '—')}</td>
              <td class="num bold" style="color:#991b1b;">${dUsd > 0 ? escapeHtmlText(fmtJeAmtText(dUsd, curr, er)) : '—'}</td>
              <td class="num bold" style="color:#166534;">${cUsd > 0 ? escapeHtmlText(fmtJeAmtText(cUsd, curr, er)) : '—'}</td>
            </tr>`);
        });
      });

      const totDrDisp = curr === 'SYP' ? fmtSypText(Math.round(totDrSyp), 0) : `$${fmt(totDrUsd, 3)}`;
      const totCrDisp = curr === 'SYP' ? fmtSypText(Math.round(totCrSyp), 0) : `$${fmt(totCrUsd, 3)}`;
      const isBalanced = Math.abs(totDrUsd - totCrUsd) < 0.01;

      rows.push(`
        <tr class="row-totals">
          <td colspan="3" style="text-align:right;font-weight:800;">إجمالي دفتر اليومية (${fmt(list.length, 0)} قيد)</td>
          <td class="num bold" style="color:#991b1b;">${escapeHtmlText(totDrDisp)}</td>
          <td class="num bold" style="color:#166534;">${escapeHtmlText(totCrDisp)}</td>
        </tr>`);

      openStyledPrintPdf({
        reportTitle: 'دفتر اليومية العام',
        branchId: f.branchId || null,
        metaItems: [
          { label: 'الفترة', value: `${f.dateFrom || 'البداية'} ← ${f.dateTo || 'اليوم'}` },
          { label: 'الفرع / النطاق', value: f.scopeLabel },
          { label: 'المصدر', value: srcLabel },
          { label: 'عملة العرض', value: curr === 'SYP' ? 'ليرة سورية (ل.س)' : 'دولار أمريكي ($ USD)' },
          ...(q ? [{ label: 'فلتر البحث', value: q }] : []),
          ...(jeHideReversed ? [{ label: 'القيود المعكوسة', value: 'مخفية' }] : [])
        ],
        summaryBoxes: [
          { label: 'عدد القيود', value: fmt(list.length, 0), num: true },
          { label: 'إجمالي المدين', value: totDrDisp, num: curr === 'USD' },
          { label: 'إجمالي الدائن', value: totCrDisp, num: curr === 'USD' },
          { label: 'حالة التوازن', value: isBalanced ? 'متوازن 100% ✓' : `فرق $${fmt(Math.abs(totDrUsd - totCrUsd), 3)}`, accent: true }
        ],
        headers: ['الرمز', 'البيان والحسابات (من حـ / إلى حـ)', 'الفرع', `مدين (${curr === 'SYP' ? 'ل.س' : '$'})`, `دائن (${curr === 'SYP' ? 'ل.س' : '$'})`],
        rowsHtml: rows.join(''),
        footerNote: 'دفتر اليومية العام — القيد المزدوج الصادر عن ' + getCompanyName(),
        signatureLabels: ['إعداد المحاسب', 'اعتماد الإدارة المالية']
      });
    }

    function exportSingleJournalEntryPdf(entryId) {
      const je = (cachedJournalEntries || []).find(x => Number(x.id) === Number(entryId));
      if (!je) { toast('تعذر العثور على بيانات القيد', 'error'); return; }
      const curr = document.getElementById('je-currency')?.value || 'USD';
      const er = Math.max(1, Number(je.exchange_rate || state.settings?.exchange_rate || 15000));
      const meta = getJeSourceMeta(je.source_type);
      const lines = je.lines || [];
      const ordered = [...lines.filter(l => Number(l.debit_usd || 0) > 0), ...lines.filter(l => Number(l.credit_usd || 0) > 0)];

      let totDrUsd = 0, totCrUsd = 0;
      const rowsHtml = ordered.map((l, idx) => {
        const isDr = Number(l.debit_usd || 0) > 0;
        const dUsd = Number(l.debit_usd || 0);
        const cUsd = Number(l.credit_usd || 0);
        totDrUsd += dUsd;
        totCrUsd += cUsd;
        const origTxt = Number(l.amount_original || 0) > 0
          ? (l.currency === 'SYP' ? fmtSypText(l.amount_original, 0) : `$${fmt(l.amount_original, 3)}`)
          : '—';
        const brParty = [l.branch_name, l.party_name].filter(Boolean).join(' • ') || '—';
        return `
          <tr>
            <td class="center num">${idx + 1}</td>
            <td class="num bold">${escapeHtmlText(l.account_code)}</td>
            <td style="text-align:right;${isDr ? '' : 'padding-right:18px;'}">
              <strong style="color:${isDr ? '#991b1b' : '#166534'};">${isDr ? 'من حـ/' : 'إلى حـ/'}</strong>
              ${escapeHtmlText(l.account_name)}
              ${l.memo && l.memo.trim() !== (je.description || '').trim() ? `<div style="font-size:9.5px;color:#64748b;">${escapeHtmlText(l.memo)}</div>` : ''}
            </td>
            <td>${escapeHtmlText(brParty)}</td>
            <td class="num">${escapeHtmlText(origTxt)}</td>
            <td class="num bold" style="color:#991b1b;">${dUsd > 0 ? escapeHtmlText(fmtJeAmtText(dUsd, curr, er)) : '—'}</td>
            <td class="num bold" style="color:#166534;">${cUsd > 0 ? escapeHtmlText(fmtJeAmtText(cUsd, curr, er)) : '—'}</td>
          </tr>`;
      }).join('') + `
        <tr class="row-totals">
          <td colspan="5" style="text-align:right;font-weight:800;">إجمالي سند القيد</td>
          <td class="num bold" style="color:#991b1b;">${escapeHtmlText(fmtJeAmtText(totDrUsd, curr, er))}</td>
          <td class="num bold" style="color:#166534;">${escapeHtmlText(fmtJeAmtText(totCrUsd, curr, er))}</td>
        </tr>`;

      openStyledPrintPdf({
        reportTitle: `سند قيد محاسبي — ${je.doc_no}`,
        metaItems: [
          { label: 'رقم القيد', value: je.doc_no },
          { label: 'تاريخ القيد', value: je.entry_date || '-' },
          { label: 'نوع المصدر', value: meta.label },
          { label: 'الحالة', value: je.status === 'reversed' ? 'معكوس (ملغى)' : 'مرحّل ومعتمد' },
          { label: 'سعر الصرف', value: fmtSypText(er, 0) },
          { label: 'عملة العرض', value: curr === 'SYP' ? 'ليرة سورية' : 'دولار ($)' }
        ],
        summaryBoxes: [
          { label: 'إجمالي المدين', value: fmtJeAmtText(totDrUsd, curr, er), num: curr === 'USD' },
          { label: 'إجمالي الدائن', value: fmtJeAmtText(totCrUsd, curr, er), num: curr === 'USD' },
          { label: 'عدد الأطراف', value: fmt(ordered.length, 0), num: true, accent: true }
        ],
        headers: ['#', 'الرمز', 'الحساب (من حـ / إلى حـ)', 'الفرع / الطرف', 'المبلغ الأصلي', `مدين (${curr === 'SYP' ? 'ل.س' : '$'})`, `دائن (${curr === 'SYP' ? 'ل.س' : '$'})`],
        rowsHtml,
        footerNote: je.description ? `البيان: ${je.description}` : ('سند قيد محاسبي صادر عن ' + getCompanyName()),
        preferFooterNote: Boolean(je.description),
        signatureLabels: ['إعداد المحاسب', 'اعتماد الإدارة المالية']
      });
    }

    async function reverseJournalEntry(entryId, docNo) {
      const je = cachedJournalEntries.find(x => x.id === entryId);
      const res = await uiPromptReversal(`عكس القيد المحاسبي ${docNo}:`, 'عكس قيد محاسبي', je?.entry_date || '');
      if (!res) return;
      const { error } = await sb.rpc('rpc_reverse_journal_entry', {
        p_entry_id: entryId,
        p_reason: typeof res === 'string' ? res : res.reason,
        p_reversal_date: typeof res === 'string' ? null : res.date
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast('تم عكس القيد بنجاح', 'success'); await refreshAllData(); fetchJournalEntries();
    }


    // =========================================================================
    // 5B. PARTNERS & PROFIT DISTRIBUTION MODULE (الشركاء وتوزيع الأرباح)
    // =========================================================================
    function switchPartnerTab(tabId, btn) {
      document.querySelectorAll('#sec-partners .sub-pill').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('#sec-partners .prt-sub-tab').forEach(t => t.classList.add('hidden'));
      if (btn) btn.classList.add('active');
      document.getElementById(tabId)?.classList.remove('hidden');
      if (tabId === 'prt-tab-dist') onPartnerDistTypeChange();
      if (tabId === 'prt-tab-tx') updatePartnerTxPreview();
    }

    async function fetchPartnersDashboard() {
      if (userProfile?.role !== 'admin') return;
      const { data, error } = await sb.rpc('rpc_get_partners_dashboard');
      if (error) { toast('خطأ في تحميل بيانات الشركاء: ' + error.message, 'error'); return; }
      cachedPartnersData = data;
      renderPartnersDashboard();
    }

    function renderPartnersDashboard() {
      if (!cachedPartnersData) return;
      const d = cachedPartnersData;
      const cap31 = Number(d.capital_pool_31000_usd || 0);
      const ret33 = Number(d.retained_earnings_33000_usd || 0);
      const unclosed = Number(d.unclosed_profit_usd || 0);
      const cashUsd = Number(d.total_cash_usd || 0);
      const pendFx = Number(d.pending_fx_diff_usd || 0);
      const shareSum = Number(d.active_share_sum_pct || 0);
      const partners = d.partners || [];

      document.getElementById('prt-sum-31000').textContent = `$${fmt(cap31, 3)}`;
      const el33 = document.getElementById('prt-sum-33000');
      el33.textContent = `${ret33 < 0 ? '-' : ''}$${fmt(Math.abs(ret33), 3)}`;
      el33.style.color = ret33 >= 0 ? '#14532d' : '#b91c1c';
      const elUnc = document.getElementById('prt-sum-unclosed');
      elUnc.textContent = `${unclosed < 0 ? '-' : ''}$${fmt(Math.abs(unclosed), 3)}`;
      elUnc.style.color = unclosed >= 0 ? '#15803d' : '#b91c1c';
      document.getElementById('prt-sum-cash').textContent = `$${fmt(cashUsd, 3)}`;

      // Pending FXR warning
      const fxAlert = document.getElementById('prt-fx-alert');
      if (Math.abs(pendFx) >= 0.05) {
        fxAlert.classList.remove('hidden');
        document.getElementById('prt-fx-alert-text').innerHTML = `⚠️ يوجد فرق إعادة تقييم غير مرحّل على أرصدة الليرة السورية (<strong class="num">${pendFx >= 0 ? '+' : '-'}$${fmt(Math.abs(pendFx), 3)}</strong>) — يُنصح بتشغيل إعادة التقييم قبل إقفال الفترة وتوزيع الأرباح.`;
      } else {
        fxAlert.classList.add('hidden');
      }

      // Share sum badge
      const badge = document.getElementById('prt-share-sum-badge');
      const isSumOk = partners.length > 0 && Math.abs(shareSum - 100) <= 0.001;
      badge.textContent = `مجموع النسب الفعّالة: ${fmt(shareSum, 2)}% ${isSumOk ? '✓' : '⚠️'}`;
      badge.className = isSumOk ? 'badge badge-success' : 'badge badge-danger';

      // Partners Table
      document.getElementById('prt-list-body').innerHTML = partners.map(p => {
        const curUsd = Number(p.current_usd || 0);
        const curLbl = Math.abs(curUsd) < 0.01 ? 'متوازن' : (curUsd > 0 ? 'له (مستحق)' : 'عليه (مسحوبات)');
        const curColor = curUsd >= 0 ? '#15803d' : '#b91c1c';
        const stBadge = p.is_active ? '' : ' <span class="badge badge-gray">موقوف</span>';
        return `
          <tr style="${p.is_active ? '' : 'opacity:0.6;'}">
            <td><div class="td-stack"><div class="font-bold td-stack-inline">${escapeHtmlText(p.name)}${stBadge}</div>${p.phone ? `<div class="td-phone-line">📞 ${escapeHtmlText(p.phone)}</div>` : ''}</div></td>
            <td class="num font-bold">${fmt(p.share_pct, 2)}%</td>
            <td class="num font-bold"><div class="td-stack"><span>$${fmt(p.capital_usd, 3)}</span><span class="text-xs text-muted">[${p.capital_code}]</span></div></td>
            <td class="num font-bold" style="color:${curColor};"><div class="td-stack"><span>$${fmt(Math.abs(curUsd), 3)}</span><span class="text-xs text-muted" style="direction:rtl;">[${p.current_code}] ${curLbl}</span></div></td>
            <td class="num font-bold" style="color:${Number(p.total_equity_usd) < 0 ? '#b91c1c' : 'var(--primary-dark)'};">${Number(p.total_equity_usd) < 0 ? '-' : ''}$${fmt(Math.abs(p.total_equity_usd), 3)}</td>
            <td class="num">${p.is_active ? `${p.est_unclosed_share_usd < 0 ? '-' : ''}$${fmt(Math.abs(p.est_unclosed_share_usd), 3)}` : '—'}</td>
            <td>
              <div class="flex gap-1 flex-wrap">
                <button type="button" class="btn-outline btn-sm" onclick="openPartnerAccountLedger(${p.current_account_id})">${uiIcon('book')} الجاري</button>
                <button type="button" class="btn-outline btn-sm" onclick="openPartnerAccountLedger(${p.capital_account_id})">${uiIcon('landmark')} رأس المال</button>
              </div>
            </td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا يوجد شركاء مسجّلون بعد — أضف بطاقة كل شريك من النموذج أدناه</td></tr>`;

      // Populate partner dropdown for Tab 2 (Partner Tx — active partners only)
      const activePartnersOnly = partners.filter(p => p.is_active);
      const txSel = document.getElementById('prt-tx-partner');
      if (txSel) {
        const prev = txSel.value;
        txSel.innerHTML = activePartnersOnly.length
          ? activePartnersOnly.map(p => `<option value="${p.id}">${escapeHtmlText(p.name)} (${fmt(p.share_pct, 2)}%)</option>`).join('')
          : `<option value="">لا يوجد شركاء فعالون</option>`;
        if (prev && [...txSel.options].some(o => o.value === prev)) txSel.value = prev;
      }

      // Render Partner Cash Transactions History Table
      const txHistBody = document.getElementById('prt-txs-history-body');
      if (txHistBody) {
        txHistBody.innerHTML = (d.partner_txs || []).map(t => {
          const isRev = t.status === 'reversed';
          return `
            <tr style="${isRev ? 'opacity:0.6;' : ''}">
              <td class="num font-bold">${escapeHtmlText(t.doc_no)}</td>
              <td class="num text-xs">${escapeHtmlText(t.entry_date)}</td>
              <td class="text-xs">${escapeHtmlText(t.description)}</td>
              <td class="num font-bold">$${fmt(t.amount_usd, 3)}</td>
              <td>${isRev ? '<span class="badge badge-danger">ملغى عكسياً</span>' : '<span class="badge badge-success">مرحّل</span>'}</td>
              <td>${isRev ? '—' : `<button type="button" class="btn-danger btn-sm" onclick="reversePartnerTx(${t.entry_id}, '${escapeHtmlText(t.doc_no)}', '${escapeHtmlText(t.entry_date)}')">${uiIcon('undo')} إلغاء عكسي</button>`}</td>
            </tr>`;
        }).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حركات مسجّلة بعد</td></tr>`;
      }

      // Render Distributions History Table
      const distLabels = {
        profit_distribution: '<span class="badge badge-success">توزيع أرباح</span>',
        loss_allocation: '<span class="badge badge-danger">توزيع خسائر</span>',
        capital_allocation: '<span class="badge badge-info">توزيع رأس مال</span>'
      };
      document.getElementById('prt-dists-history-body').innerHTML = (d.distributions || []).map(x => {
        const isRev = x.status === 'reversed';
        const allocText = (x.allocations || []).map(a => `${escapeHtmlText(a.name)}: <strong>$${fmt(a.amount_usd, 3)}</strong> (${fmt(a.share_pct, 2)}%)`).join(' • ');
        return `
          <tr style="${isRev ? 'opacity:0.6;' : ''}">
            <td class="num font-bold">${escapeHtmlText(x.doc_no)}</td>
            <td class="num text-xs">${x.dist_date}</td>
            <td>${distLabels[x.dist_type] || x.dist_type}</td>
            <td class="num font-bold">$${fmt(x.total_amount_usd, 3)}</td>
            <td class="text-xs">${allocText}${x.notes ? `<div class="text-muted">${escapeHtmlText(x.notes)}</div>` : ''}</td>
            <td>${isRev ? `<span class="badge badge-danger">ملغى عكسياً</span>` : `<span class="badge badge-success">مرحّل</span>`}</td>
            <td>${isRev ? '—' : `<button type="button" class="btn-danger btn-sm" onclick="reversePartnerDistribution(${x.id}, '${escapeHtmlText(x.doc_no)}', '${escapeHtmlText(x.dist_date)}')">${uiIcon('undo')} إلغاء عكسي</button>`}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد توزيعات مسجّلة بعد</td></tr>`;

      // Render Share Change History Table
      const fmtSnap = (arr) => (arr || []).map(s => `${escapeHtmlText(s.name)} (${fmt(s.share_pct, 2)}%${s.is_active ? '' : ' موقوف'})`).join(' • ') || '—';
      document.getElementById('prt-share-history-body').innerHTML = (d.share_history || []).map(h => `
        <tr>
          <td class="num text-xs">${formatStmtDateTime(h.changed_at)}</td>
          <td class="text-xs">${fmtSnap(h.old_snapshot)}</td>
          <td class="text-xs font-bold">${fmtSnap(h.new_snapshot)}</td>
          <td class="text-xs">${escapeHtmlText(h.reason || '—')}</td>
        </tr>`).join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لم يتم تعديل نسب الشراكة بعد</td></tr>`;

      onPartnerDistTypeChange();
      updatePartnerTxPreview();
    }

    function openPartnerAccountLedger(accountId) {
      openSection('sec-reports', 'المحاسبة والتقارير');
      openAccountStatementPanel(accountId);
    }

    async function submitCreatePartner() {
      const name = document.getElementById('prt-new-name').value.trim();
      const share = Number(document.getElementById('prt-new-share').value);
      if (!name) { toast('أدخل اسم الشريك', 'error'); return; }
      if (!Number.isFinite(share) || share < 0 || share > 100) { toast('أدخل نسبة شراكة صحيحة بين 0 و 100', 'error'); return; }
      const btn = document.getElementById('btn-create-partner'); btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_create_partner', {
          p_name: name,
          p_share_pct: share,
          p_phone: document.getElementById('prt-new-phone').value.trim() || null,
          p_notes: document.getElementById('prt-new-notes').value.trim() || null
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تمت إضافة الشريك «${data.name}» وفتح حسابيه [${data.capital_code}] و[${data.current_code}] بنجاح!`, 'success');
        ['prt-new-name', 'prt-new-share', 'prt-new-phone', 'prt-new-notes'].forEach(id => document.getElementById(id).value = '');
        await refreshAllData();
        fetchPartnersDashboard();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    function toggleEditPartnerSharesBox(forceShow = null) {
      const card = document.getElementById('prt-edit-shares-card');
      const show = forceShow === null ? card.classList.contains('hidden') : forceShow;
      card.classList.toggle('hidden', !show);
      if (!show || !cachedPartnersData) return;
      const partners = cachedPartnersData.partners || [];
      document.getElementById('prt-edit-shares-body').innerHTML = partners.map(p => `
        <tr data-pid="${p.id}">
          <td><input type="text" class="prt-ed-name" value="${escapeHtmlText(p.name)}" style="min-height:38px;" /></td>
          <td><input type="text" class="prt-ed-phone" dir="ltr" value="${escapeHtmlText(p.phone || '')}" style="min-height:38px;" /></td>
          <td><input type="number" class="prt-ed-share" step="any" min="0" max="100" value="${p.share_pct}" oninput="recalcEditPartnerSharesSum()" style="min-height:38px;" /></td>
          <td>
            <select class="prt-ed-active" onchange="recalcEditPartnerSharesSum()" style="min-height:38px;">
              <option value="true" ${p.is_active ? 'selected' : ''}>فعّال</option>
              <option value="false" ${!p.is_active ? 'selected' : ''}>موقوف (تخارج)</option>
            </select>
          </td>
        </tr>`).join('');
      recalcEditPartnerSharesSum();
    }

    function recalcEditPartnerSharesSum() {
      let sum = 0;
      document.querySelectorAll('#prt-edit-shares-body tr').forEach(tr => {
        const isAct = tr.querySelector('.prt-ed-active').value === 'true';
        const shEl = tr.querySelector('.prt-ed-share');
        if (!isAct) { shEl.value = 0; shEl.disabled = true; }
        else { shEl.disabled = false; sum += Number(shEl.value || 0); }
      });
      const el = document.getElementById('prt-edit-live-sum');
      el.textContent = `${fmt(sum, 2)}% ${Math.abs(sum - 100) <= 0.001 ? '✓' : '⚠️'}`;
      el.style.color = Math.abs(sum - 100) <= 0.001 ? '#15803d' : '#b91c1c';
    }

    async function submitPartnerSharesUpdate(forceOpen = false) {
      const payload = [];
      document.querySelectorAll('#prt-edit-shares-body tr').forEach(tr => {
        payload.push({
          id: Number(tr.dataset.pid),
          name: tr.querySelector('.prt-ed-name').value.trim(),
          phone: tr.querySelector('.prt-ed-phone').value.trim(),
          share_pct: Number(tr.querySelector('.prt-ed-share').value || 0),
          is_active: tr.querySelector('.prt-ed-active').value === 'true'
        });
      });
      if (!payload.length) return;
      const reason = document.getElementById('prt-edit-reason').value.trim() || null;
      const btn = document.getElementById('btn-save-partner-shares'); btn.disabled = true;
      let retryWithForce = false;
      try {
        const { error } = await sb.rpc('rpc_update_partner_shares', {
          p_partners: payload, p_reason: reason, p_force_with_open_profit: forceOpen
        });
        if (error) {
          if (!forceOpen && String(error.message || '').includes('OPEN_PROFIT_WARNING:')) {
            const cleanMsg = error.message.replace('OPEN_PROFIT_WARNING:', '').trim();
            const ok = await uiConfirm(cleanMsg + ' — هل تريد المتابعة وتعديل النسب رغم وجود أرباح مفتوحة؟', 'تحذير محاسبي هام (المحذور الأول)', 'نعم، عدّل النسب على مسؤوليتي');
            if (ok) retryWithForce = true;
            return;
          }
          toast('خطأ: ' + error.message, 'error');
          return;
        }
        toast('تم اعتماد وتحديث نسب الشركاء وتوثيقها في سجل التدقيق بنجاح!', 'success');
        document.getElementById('prt-edit-reason').value = '';
        toggleEditPartnerSharesBox(false);
        await refreshAllData();
        fetchPartnersDashboard();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
      if (retryWithForce) return submitPartnerSharesUpdate(true);
    }

    function updatePartnerTxPreview() {
      const curr = document.getElementById('prt-tx-currency')?.value || 'USD';
      const amt = parseFormattedNum(document.getElementById('prt-tx-amount')?.value);
      const rate = Math.max(1, Number(state.settings.exchange_rate || 15000));
      const usd = curr === 'USD' ? amt : (amt / rate);
      const el = document.getElementById('prt-tx-usd-eq');
      if (el) el.textContent = `$${fmt(usd, 3)}`;
    }

    async function submitPartnerTransaction() {
      const pid = Number(document.getElementById('prt-tx-partner').value || 0);
      const brId = Number(document.getElementById('prt-tx-branch').value || 0);
      const amt = parseFormattedNum(document.getElementById('prt-tx-amount').value);
      if (!pid || !brId || amt <= 0) { toast('اختر الشريك والصندوق وأدخل مبلغاً صحيحاً', 'error'); return; }
      const btn = document.getElementById('btn-post-prt-tx'); btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_post_partner_transaction', {
          p_partner_id: pid,
          p_tx_type: document.getElementById('prt-tx-type').value,
          p_branch_id: brId,
          p_currency: document.getElementById('prt-tx-currency').value,
          p_amount: amt,
          p_notes: document.getElementById('prt-tx-notes').value.trim() || null,
          p_tx_date: document.getElementById('prt-tx-date').value || getLocalIsoDate(new Date().toISOString())
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم ترحيل قيد حركة الشريك (${data.journal_doc_no} — $${fmt(data.amount_usd, 3)}) بنجاح!`, 'success');
        document.getElementById('prt-tx-amount').value = '';
        document.getElementById('prt-tx-notes').value = '';
        updatePartnerTxPreview();
        await refreshPartialData({ cash: true });
        fetchPartnersDashboard();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    function onPartnerDistTypeChange() {
      if (!cachedPartnersData) return;
      const dtype = document.getElementById('prt-dist-type')?.value || 'profit_distribution';
      const avail = dtype === 'capital_allocation'
        ? Number(cachedPartnersData.capital_pool_31000_usd || 0)
        : Number(cachedPartnersData.retained_earnings_33000_usd || 0);
      const cashUsd = Number(cachedPartnersData.total_cash_usd || 0);
      document.getElementById('prt-dist-avail-lbl').textContent = dtype === 'capital_allocation'
        ? 'الرصيد المتاح للتوزيع في [31000] رأس المال الافتتاحي'
        : (avail < 0 ? 'صافي الخسارة المدوّرة في [33000]' : 'الأرباح المدوّرة المتاحة للتوزيع في [33000]');
      const valEl = document.getElementById('prt-dist-avail-val');
      valEl.textContent = `${avail < 0 ? '-' : ''}$${fmt(Math.abs(avail), 3)}`;
      valEl.style.color = avail >= 0 ? '#14532d' : '#b91c1c';
      document.getElementById('prt-dist-cash-val').textContent = `$${fmt(cashUsd, 3)}`;
      renderPartnerDistPreview();
    }

    function fillFullDistAmount() {
      if (!cachedPartnersData) return;
      const dtype = document.getElementById('prt-dist-type').value;
      const avail = Math.abs(dtype === 'capital_allocation'
        ? Number(cachedPartnersData.capital_pool_31000_usd || 0)
        : Number(cachedPartnersData.retained_earnings_33000_usd || 0));
      document.getElementById('prt-dist-amount').value = avail > 0 ? formatNumForInput(avail, 3) : '';
      renderPartnerDistPreview();
    }

    function renderPartnerDistPreview() {
      const tbody = document.getElementById('prt-dist-preview-body');
      const warnBox = document.getElementById('prt-dist-liq-warn');
      if (!tbody || !cachedPartnersData) return;
      const dtype = document.getElementById('prt-dist-type').value;
      const amt = parseFormattedNum(document.getElementById('prt-dist-amount').value);
      const activePartners = (cachedPartnersData.partners || []).filter(p => p.is_active && Number(p.share_pct) > 0);
      const cashUsd = Number(cachedPartnersData.total_cash_usd || 0);
      const ret33 = Number(cachedPartnersData.retained_earnings_33000_usd || 0);

      if (dtype === 'profit_distribution' && ret33 > 0 && amt > cashUsd + 0.01) {
        warnBox.textContent = `💡 تنبيه السيولة (المحذور الرابع): المبلغ المُراد توزيعه ($${fmt(amt, 3)}) يتجاوز السيولة النقدية الجاهزة حالياً ($${fmt(cashUsd, 3)}). يُمكن ترحيله في «جاري الشركاء» الآن، ولكن يُنصح بعدم سحبه نقداً بالكامل حتى لا تتأثر سيولة المشتريات.`;
        warnBox.classList.remove('hidden');
      } else {
        warnBox.classList.add('hidden');
      }

      if (!activePartners.length || amt <= 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-muted" style="text-align:center;">أدخل مبلغاً لمعاينة حصة كل شريك</td></tr>`;
        return;
      }

      let allocated = 0;
      tbody.innerHTML = activePartners.map((p, idx) => {
        const pAmt = idx === activePartners.length - 1
          ? Number((amt - allocated).toFixed(4))
          : Number((amt * (Number(p.share_pct) / 100)).toFixed(4));
        if (idx < activePartners.length - 1) allocated = Number((allocated + pAmt).toFixed(4));
        const targetLbl = dtype === 'capital_allocation' ? `[${p.capital_code}] رأس مال الشريك` : `[${p.current_code}] جاري الشريك`;
        return `
          <tr>
            <td class="font-bold">${escapeHtmlText(p.name)}</td>
            <td class="num font-bold">${fmt(p.share_pct, 2)}%</td>
            <td class="text-xs">${targetLbl}</td>
            <td class="num font-bold" style="color:var(--primary-dark);">$${fmt(pAmt, 3)}</td>
          </tr>`;
      }).join('');
    }

    async function submitPartnerDistribution() {
      const dtype = document.getElementById('prt-dist-type').value;
      const amt = parseFormattedNum(document.getElementById('prt-dist-amount').value);
      if (amt <= 0) { toast('أدخل مبلغاً صحيحاً للتوزيع', 'error'); return; }
      const ok = await uiConfirm(`سيتم ترحيل قيد مزدوج لتوزيع $${fmt(amt, 3)} على الشركاء حسب نسبهم المعتمدة. هل أنت متأكد؟`, 'تأكيد قيد التوزيع', 'اعتماد وترحيل');
      if (!ok) return;
      const btn = document.getElementById('btn-post-prt-dist'); btn.disabled = true;
      try {
        const { data, error } = await sb.rpc('rpc_distribute_partner_amount', {
          p_dist_type: dtype,
          p_amount_usd: amt,
          p_dist_date: document.getElementById('prt-dist-date').value || getLocalIsoDate(new Date().toISOString()),
          p_notes: document.getElementById('prt-dist-notes').value.trim() || null
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم ترحيل التوزيع ${data.doc_no} وتوليد القيد ${data.journal_doc_no} بنجاح!`, 'success');
        document.getElementById('prt-dist-amount').value = '';
        document.getElementById('prt-dist-notes').value = '';
        await refreshPartialData({ cash: true });
        fetchPartnersDashboard();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    async function reversePartnerTx(entryId, docNo, entryDate) {
      const res = await uiPromptReversal(`إلغاء عكسي لقيد حركة الشريك ${docNo} (سيُعكس أثر الصندوق وحساب الشريك):`, 'إلغاء حركة شريك', entryDate || '');
      if (!res) return;
      const { error } = await sb.rpc('rpc_reverse_journal_entry', {
        p_entry_id: entryId,
        p_reason: typeof res === 'string' ? res : res.reason,
        p_reversal_date: typeof res === 'string' ? null : res.date
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast('تم إلغاء حركة الشريك بالقيد العكسي بنجاح', 'success');
      await refreshPartialData({ cash: true });
      fetchPartnersDashboard();
    }

    async function reversePartnerDistribution(distId, docNo, distDate) {
      const res = await uiPromptReversal(`إلغاء عكسي لقيد التوزيع ${docNo}:`, 'إلغاء توزيع شركاء', distDate || '');
      if (!res) return;
      const { error } = await sb.rpc('rpc_reverse_partner_distribution', {
        p_dist_id: distId,
        p_reason: typeof res === 'string' ? res : res.reason,
        p_reversal_date: typeof res === 'string' ? null : res.date
      });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      toast('تم إلغاء قيد التوزيع بالقيد العكسي بنجاح', 'success');
      await refreshPartialData({ cash: true });
      fetchPartnersDashboard();
    }

    function exportPartnersPdf() {
      if (!cachedPartnersData) { toast('لا توجد بيانات للتصدير', 'error'); return; }
      const d = cachedPartnersData;
      const rowsHtml = (d.partners || []).map((p, i) => {
        const curLbl = Math.abs(p.current_usd) < 0.01 ? 'متوازن' : (p.current_usd > 0 ? 'له' : 'عليه');
        return `<tr><td class="center num">${i + 1}</td><td class="bold">${escapeHtmlText(p.name)}</td><td class="num bold">${fmt(p.share_pct, 2)}%</td><td class="num">$${fmt(p.capital_usd, 3)}</td><td class="num bold">$${fmt(Math.abs(p.current_usd), 3)} (${curLbl})</td><td class="num bold">$${fmt(p.total_equity_usd, 3)}</td></tr>`;
      }).join('');
      openStyledPrintPdf({
        reportTitle: 'تقرير حصص وأرصدة الشركاء',
        metaItems: [{ label: 'مجموع النسب الفعّالة', value: `${fmt(d.active_share_sum_pct, 2)}%` }, { label: 'سعر الصرف', value: `${fmt(d.exchange_rate, 0)} ل.س` }],
        summaryBoxes: [
          { label: 'الأرباح المدوّرة [33000]', value: `$${fmt(d.retained_earnings_33000_usd, 3)}`, num: true },
          { label: 'الأرباح المفتوحة', value: `$${fmt(d.unclosed_profit_usd, 3)}`, num: true },
          { label: 'السيولة المتوفرة', value: `$${fmt(d.total_cash_usd, 3)}`, num: true, accent: true }
        ],
        headers: ['#', 'الشريك', 'النسبة', 'رأس المال ($)', 'الجاري والمسحوبات ($)', 'إجمالي حقوق الشريك ($)'],
        rowsHtml,
        footerNote: 'تقرير حصص الشركاء مطابق لدفتر الأستاذ — ' + getCompanyName()
      });
    }

    // PDF Exports for Summary, Income, Balance Sheet (T-Account), Expenses
    function exportAdminReportPdf(kind) {
      if (kind === 'summary' && cachedDashboardSummary) {
        const d = cachedDashboardSummary;
        const rows = [
          { l: 'صافي المبيعات (ل.س)', v: `${fmt(d.net_sales_syp, 0)} ل.س` },
          { l: 'صافي المبيعات ($)', v: `$${fmt(d.net_sales_usd, 3)}` },
          { l: 'صافي المشتريات (ل.س)', v: `${fmt(d.net_purch_syp, 0)} ل.س` },
          { l: 'صافي المشتريات ($)', v: `$${fmt(d.net_purch_usd, 3)}` },
          { l: 'صافي الربح التشغيلي ($)', v: `$${fmt(d.net_profit_usd, 3)}` },
          { l: 'المعادل بالليرة السورية', v: `${fmt(d.net_profit_syp, 0)} ل.س` }
        ];
        openStyledPrintPdf({
          reportTitle: 'ملخص الأرباح والحركة',
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }],
          summaryBoxes: [{ label: 'صافي الربح ($)', value: `$${fmt(d.net_profit_usd, 3)}`, num: true, accent: true }],
          headers: ['#', 'البند', 'القيمة'],
          rowsHtml: rows.map((r, i) => `<tr><td class="center num">${i + 1}</td><td class="bold">${r.l}</td><td class="num bold">${r.v}</td></tr>`).join('')
        });
      } else if (kind === 'income' && cachedIncomeStmt) {
        const d = cachedIncomeStmt;
        const curr = document.getElementById('inc-currency')?.value || 'USD';
        const r = d.exchange_rate || 15000;
        const fVal = (v) => fmtMoney(v, curr, r);
        const rows = lastFinancialReportSnapshot?.incomeRows || [];
        openStyledPrintPdf({
          reportTitle: `قائمة الدخل (${curr})`,
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }],
          summaryBoxes: [
            { label: 'صافي المبيعات', value: fVal(d.net_sales_usd), num: true },
            { label: 'مجمل الربح', value: fVal(d.gross_profit_usd), num: true },
            { label: 'صافي الربح / الخسارة', value: fVal(d.net_profit_usd), num: true, accent: true }
          ],
          headers: ['الإشارة', 'البند المحاسبي', `المبلغ (${curr})`],
          rowsHtml: rows.map(x => `<tr class="${x.style === 'final' ? 'row-opening' : ''}"><td class="center bold">${x.sign}</td><td class="bold">${escapeHtmlText(x.label)}</td><td class="num bold">${fVal(x.usd)}</td></tr>`).join('')
        });
      } else if (kind === 'balance' && lastFinancialReportSnapshot?.bs) {
        const s = lastFinancialReportSnapshot;
        const d = s.bs; const curr = s.bsCurr; const r = d.exchange_rate || 15000;
        const fVal = (v) => fmtMoney(v, curr, r);
        const buildCol = (sections, title, footLbl, cls = '') => `
          <div class="pdf-t-col ${cls}">
            <table><thead><tr><th style="text-align:right;">${title}</th><th style="text-align:left;">القيمة (${curr})</th></tr></thead>
            <tbody>${sections.map(sec => `<tr class="pdf-t-sec"><td>${escapeHtmlText(sec.title)}</td><td class="num">${fVal(sec.total)}</td></tr>` + sec.rows.map(row => `<tr><td>${escapeHtmlText(row.label)}</td><td class="num bold">${fVal(row.value)}</td></tr>`).join('')).join('')}</tbody></table>
            <div class="pdf-t-foot"><span>${footLbl}</span><span class="num">${s.bsTotalFormatted}</span></div>
          </div>`;
        openStyledPrintPdf({
          reportTitle: `الميزانية العمومية التاريخية حتى ${d.as_of_date} (${curr})`,
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'حتى تاريخ', value: d.as_of_date }],
          summaryBoxes: [
            { label: 'السيولة', value: fVal(d.allocation.cash_usd), num: true },
            { label: 'المخزون', value: fVal(d.allocation.stock_usd), num: true },
            { label: 'إجمالي الميزانية (متوازنة 100% ✓)', value: s.bsTotalFormatted, num: true, accent: true }
          ],
          customBodyHtml: `<div class="pdf-t-grid">${buildCol(s.bsAssetsSections, 'الموجودات (الأصول)', 'إجمالي الأصول')}${buildCol(s.bsLiabSections, 'الالتزامات وحقوق الملكية', 'إجمالي الالتزامات والملكية', 'liab')}</div>`,
          footerNote: 'قائمة المركز المالي الحقيقية (بصيغة حرف T) — ' + getCompanyName()
        });
      } else if (kind === 'analytics' && cachedFinancialAnalytics) {
        const d = cachedFinancialAnalytics;
        const curr = document.getElementById('an-currency')?.value || 'USD';
        const r = d.exchange_rate || 15000;
        const fVal = (v) => fmtMoney(v, curr, r);
        const tot = d.totals, liq = d.liquidity, prof = d.profitability, eff = d.efficiency, solv = d.solvency, fx = d.fx_exposure;
        const noLiab = Number(tot.current_liabilities_usd || 0) <= 0.01;
        const rows = [
          ['السيولة', 'صافي رأس المال العامل', fVal(liq.working_capital_usd)],
          ['السيولة', 'نسبة التداول (Current Ratio)', noLiab ? '∞ (بلا التزامات)' : `${liq.current_ratio}x`],
          ['السيولة', 'نسبة السيولة السريعة (Quick Ratio)', noLiab ? '∞ (بلا التزامات)' : `${liq.quick_ratio}x`],
          ['السيولة', 'نسبة السيولة النقدية (Cash Ratio)', noLiab ? '∞ (بلا التزامات)' : `${liq.cash_ratio}x`],
          ['الربحية', 'هامش مجمل الربح (Gross Margin)', prof.gross_margin_pct === null ? '—' : `${prof.gross_margin_pct}%`],
          ['الربحية', 'هامش الربح التشغيلي (Operating Margin)', prof.operating_margin_pct === null ? '—' : `${prof.operating_margin_pct}%`],
          ['الربحية', 'هامش صافي الربح (Net Margin)', prof.net_margin_pct === null ? '—' : `${prof.net_margin_pct}%`],
          ['الربحية', 'نسبة المصاريف التشغيلية (OpEx Ratio)', prof.opex_ratio_pct === null ? '—' : `${prof.opex_ratio_pct}%`],
          ['العوائد', 'العائد على الأصول (ROA)', prof.roa_pct === null ? '—' : `${prof.roa_pct}%`],
          ['العوائد', 'العائد على حقوق الملكية (ROE)', prof.roe_pct === null ? '—' : `${prof.roe_pct}%`],
          ['الكفاءة', 'معدل دوران المخزون', eff.inventory_turnover === null ? '—' : `${eff.inventory_turnover} مرة`],
          ['الكفاءة', 'أيام بقاء المخزون (DIO)', eff.dio_days === null ? '—' : `${eff.dio_days} يوم`],
          ['الكفاءة', 'متوسط فترة تحصيل الذمم (DSO)', eff.dso_days === null ? '—' : `${eff.dso_days} يوم`],
          ['الكفاءة', 'دورة التحول النقدي (CCC)', eff.ccc_days === null ? '—' : `${eff.ccc_days} يوم`],
          ['الملاءة', 'نسبة المديونية (Debt Ratio)', solv.debt_ratio_pct === null ? '—' : `${solv.debt_ratio_pct}%`],
          ['الملاءة', 'نسبة التمويل الذاتي (Equity Ratio)', solv.equity_ratio_pct === null ? '—' : `${solv.equity_ratio_pct}%`],
          ['الملاءة', 'المديونية إلى حقوق الملكية (D/E)', solv.debt_to_equity === null ? '—' : `${solv.debt_to_equity}x`],
          ['مخاطر الصرف', 'صافي الانكشاف على الليرة السورية', `${fmt(fx.net_syp_native, 0)} ل.س ($${fmt(fx.net_syp_usd, 3)})`],
          ['مخاطر الصرف', 'أثر ارتفاع الصرف +10% / انخفاضه −10%', `${fx.stress_rate_up_10_usd >= 0 ? '+' : '-'}$${fmt(Math.abs(fx.stress_rate_up_10_usd), 3)} / ${fx.stress_rate_down_10_usd >= 0 ? '+' : '-'}$${fmt(Math.abs(fx.stress_rate_down_10_usd), 3)}`]
        ];
        openStyledPrintPdf({
          reportTitle: `تقرير التحليل المالي والمؤشرات العالمية (${curr})`,
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: `${d.periodLabel} (${d.period_days} يوم)` }],
          summaryBoxes: [
            { label: 'صافي المبيعات', value: fVal(tot.net_sales_usd), num: true },
            { label: 'صافي الربح', value: fVal(tot.net_profit_usd), num: true },
            { label: 'رأس المال العامل', value: fVal(liq.working_capital_usd), num: true, accent: true }
          ],
          headers: ['#', 'المحور', 'المؤشر المالي', 'القيمة'],
          rowsHtml: rows.map((row, i) => `<tr><td class="center num">${i + 1}</td><td>${escapeHtmlText(row[0])}</td><td class="bold">${escapeHtmlText(row[1])}</td><td class="num bold">${escapeHtmlText(row[2])}</td></tr>`).join(''),
          footerNote: 'تقرير التحليل المالي والمؤشرات — ' + getCompanyName()
        });
      }
    }

    // =========================================================================
    // 6. EXCEL EXPORTS (.XLSX — Lazy Loaded on Demand for Fast Boot)
    // =========================================================================
    let xlsxLoadPromise = null;
    async function ensureXlsxLoaded() {
      if (window.XLSX) return true;
      if (!xlsxLoadPromise) {
        toast('جاري تجهيز مكتبة Excel...', 'info');
        xlsxLoadPromise = new Promise((resolve) => {
          const sc = document.createElement('script');
          sc.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
          sc.onload = () => resolve(Boolean(window.XLSX));
          sc.onerror = () => { xlsxLoadPromise = null; resolve(false); };
          document.head.appendChild(sc);
        });
      }
      const ok = await xlsxLoadPromise;
      if (!ok) toast('تعذّر تحميل مكتبة Excel — تحقق من الإنترنت', 'error');
      return ok;
    }

    async function downloadSheet(rows, sheetName, fileName) {
      if (!(await ensureXlsxLoaded())) return;
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      wb.Workbook = { Views: [{ RTL: true }] };
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
      XLSX.writeFile(wb, `${fileName}_${getLocalIsoDate(new Date().toISOString())}.xlsx`);
      toast('تم تصدير ملف Excel بنجاح', 'success');
    }

    function exportTableExcel(kind) {
      if (kind === 'invoices') {
        const src = sortInvoicesAscending(lastFilteredInvoiceHistoryRows.length ? lastFilteredInvoiceHistoryRows : state.invoices);
        downloadSheet(src.map(i => ({ 'الرقم': i.doc_no, 'التاريخ': i.invoice_date, 'الوقت': formatDocDateTime(i.invoice_date, i.created_at, { html: false }), 'النوع': i.invoice_type, 'التسعير': i.invoice_type?.startsWith('sale') ? (i.price_tier === 'wholesale' ? 'جملة' : 'مفرق') : '-', 'الفرع': getBranchName(i.branch_id), 'الصافي': i.net_total, 'العملة': i.currency, 'الحالة': i.status })), 'الفواتير', 'سجل_الفواتير');
      } else if (kind === 'vouchers' && cachedCashboxStmt) {
        downloadSheet((cachedCashboxStmt.rows || []).map(r => ({ 'التاريخ': r.entry_date, 'المرجع': r.doc_no, 'الفرع': r.branch_name, 'البيان': r.memo, 'وارد': r.amt_in, 'صادر': r.amt_out, 'الرصيد': r.balance })), 'كشف_الصندوق', 'كشف_الصندوق');
      } else if (kind === 'cashbox_expenses' && cachedCashboxExpenses) {
        const expRows = typeof getFilteredCashboxExpenseRows === 'function' ? getFilteredCashboxExpenseRows() : (cachedCashboxExpenses.rows || []);
        downloadSheet(expRows.map(r => ({
          'التاريخ': r.voucher_date,
          'الوقت': formatDocDateTime(r.voucher_date, r.created_at, { html: false }),
          'المرجع': r.doc_no,
          'الفرع': r.branch_name,
          'رمز البند': r.account_code,
          'بند المصروف': r.account_name,
          'البيان': r.notes,
          'المبلغ': r.amount,
          'العملة': r.currency
        })), 'كشف_المصاريف', 'كشف_مصاريف_الصندوق');
      } else if (kind === 'inventory') {
        downloadSheet(lastFilteredStockRows.map(r => { const pr = getItemEffectivePrices(r, 'retail'); const pw = getItemEffectivePrices(r, 'wholesale'); return { 'المادة': r.name, 'الصنف': r.category_name, 'الوحدة': r.unit_name, 'المتوسط ($)': r.avg_cost_usd, 'مفرق (ل.س)': pr.syp, 'جملة (ل.س)': pw.syp, 'الكمية': r.qty, 'القيمة ($)': r.value_usd }; }), 'الجرد', 'جرد_المخزون');
      } else if (kind === 'price_audit') {
        downloadSheet((lastFilteredPriceAuditRows || []).map(r => ({
          'التاريخ': r.invoice_date,
          'الفاتورة': r.doc_no,
          'الفرع': r.branch_name,
          'الزبون': r.party_name,
          'المادة': r.item_name,
          'الفئة': r.price_tier === 'wholesale' ? 'جملة' : 'مفرق',
          'الكمية': r.qty,
          'العملة': r.currency,
          'السعر الرسمي': r.catalog_price,
          'سعر البيع الفعلي': r.actual_price,
          'الفرق الإجمالي': r.line_diff,
          'الفرق ($)': r.line_diff_usd,
          'التقييم': r.override_dir === 'lower' ? 'أقل من الرسمي' : (r.override_dir === 'higher' ? 'أعلى من الرسمي' : 'مطابق')
        })), 'رقابة_الأسعار', 'تقرير_رقابة_أسعار_البيع');
      } else if (kind === 'low_stock') {
        const canFilterAll = userProfile?.role === 'admin' || userProfile?.role === 'purchasing' || userProfile?.role === 'owner';
        const isComp = cachedLowStockReport?.mode === 'company';
        downloadSheet(lastFilteredLowStockRows.map(r => ({
          'النطاق': r.branch_name || 'إجمالي الشركة',
          'المادة': r.item_name,
          'الصنف': r.category_name,
          'الوحدة': r.unit_name,
          [isComp ? 'إجمالي الشركة' : 'رصيد الفرع']: r.qty,
          [isComp ? 'حد الشركة' : 'الحد الأدنى']: r.min_qty,
          'النقص المطلوب': r.shortage_qty,
          ...(canFilterAll ? (isComp
            ? { 'توزيع الفروع والفائض المتاح': formatLowStockBreakdownLines(r, true).join(' | ') }
            : { 'متوفر بباقي المستودعات': r.other_stock_qty ?? 0, 'تفاصيل باقي المستودعات': formatLowStockBreakdownLines(r, false).join(' | ') }) : {}),
          'الحالة / الإجراء': formatLowActionText(r, isComp, canFilterAll)
        })), 'المواد_المنخفضة', 'تقرير_المواد_المنخفضة');
      } else if (kind === 'mfg') {
        downloadSheet(state.mfgOrders.map(o => ({ 'الرقم': o.doc_no, 'التاريخ': o.doc_date, 'الفرع': getBranchName(o.branch_id), 'المنتج': getItemName(o.output_item_id), 'الكمية': o.output_qty, 'تكلفة الوحدة ($)': o.unit_cost_usd, 'الإجمالي ($)': o.total_cost_usd })), 'التصنيع', 'سجل_التصنيع');
      } else if (kind === 'branches') {
        downloadSheet(state.branches.map(b => ({ 'الرمز': b.code, 'الفرع': b.name, 'صندوق الليرة': state.cashboxes.find(c => c.branch_id === b.id && c.currency === 'SYP')?.balance || 0, 'صندوق الدولار': state.cashboxes.find(c => c.branch_id === b.id && c.currency === 'USD')?.balance || 0 })), 'الفروع', 'أرصدة_الفروع');
      } else if (kind === 'partners' && cachedPartnersData) {
        downloadSheet((cachedPartnersData.partners || []).map(p => ({
          'الشريك': p.name, 'الهاتف': p.phone || '', 'النسبة (%)': p.share_pct,
          'رمز رأس المال': p.capital_code, 'رأس المال ($)': p.capital_usd,
          'رمز الجاري': p.current_code, 'الجاري والمسحوبات ($)': p.current_usd,
          'إجمالي الحقوق ($)': p.total_equity_usd, 'الحالة': p.is_active ? 'فعال' : 'موقوف'
        })), 'الشركاء', 'حسابات_الشركاء');
      } else if (kind === 'parties') {
        downloadSheet(state.parties.map(p => { const b = state.partyBalances.get(Number(p.id)); return { 'الاسم': p.name, 'النوع': p.party_type, 'التسعير': p.party_type === 'customer' ? (p.price_tier === 'wholesale' ? 'جملة' : 'مفرق') : '-', 'العملة': p.currency, 'الرصيد': b?.balance_native || 0, 'المعادل ($)': b?.balance_usd || 0 }; }), 'الحسابات', 'الزبائن_والموردون');
      } else if (kind === 'party_statement' && cachedPartyStmt) {
        const isSuppEx = cachedPartyStmt.party_type === 'supplier';
        downloadSheet(getFilteredPartyStmtRows(cachedPartyStmt).map(r => {
          const pres = typeof resolvePartyStmtRowPresentation === 'function' ? resolvePartyStmtRowPresentation(r, isSuppEx) : null;
          const descOut = pres ? (pres.subText ? `${pres.primaryText} (${pres.subText})` : pres.primaryText) : r.description;
          return isSuppEx
            ? { 'التاريخ': r.entry_date, 'المرجع': r.doc_no, 'الفرع': r.branch_name, 'البيان': descOut, 'مدين': r.debit_native, 'دائن': r.credit_native, 'الرصيد': r.balance_native }
            : { 'التاريخ': r.entry_date, 'المرجع': r.doc_no, 'الفرع': r.branch_name, 'البيان': descOut, 'عليه': r.debit_native, 'له': r.credit_native, 'الرصيد': r.balance_native };
        }), 'كشف_حساب', `كشف_${cachedPartyStmt.party_name}`);
      } else if (kind === 'item_movement' && cachedItemMovement) {
        downloadSheet((cachedItemMovement.rows || []).map(r => ({ 'التاريخ': r.entry_date, 'المرجع': r.doc_no, 'المستودع': r.branch_name, 'البيان': r.notes, 'وارد': r.qty_in, 'صادر': r.qty_out, 'الرصيد': r.balance_qty })), 'حركة_مادة', `حركة_${cachedItemMovement.item_name}`);
      } else if (kind === 'trial_balance' && cachedTrialBalance) {
        downloadSheet((cachedTrialBalance.rows || []).map(r => ({ 'الرمز': r.code, 'الحساب': r.name, 'افتتاحي مدين ($)': r.opening_debit_usd, 'افتتاحي دائن ($)': r.opening_credit_usd, 'حركة مدين ($)': r.period_debit_usd, 'حركة دائن ($)': r.period_credit_usd, 'رصيد مدين ($)': r.ending_debit_usd, 'رصيد دائن ($)': r.ending_credit_usd })), 'ميزان_المراجعة', 'ميزان_المراجعة');
      } else if (kind === 'income_stmt' && lastFinancialReportSnapshot?.incomeRows) {
        downloadSheet(lastFinancialReportSnapshot.incomeRows.map(r => ({ 'الإشارة': r.sign, 'البند': r.label, 'المبلغ ($)': r.usd })), 'قائمة_الدخل', 'قائمة_الدخل');
      } else if (kind === 'balance_sheet' && lastFinancialReportSnapshot?.bs) {
        const s = lastFinancialReportSnapshot;
        const rows = [
          ...s.bsAssetsSections.flatMap(sec => sec.rows.map(r => ({ 'الجانب': 'الأصول', 'القسم': sec.title, 'البند': r.label, 'القيمة ($)': r.value }))),
          ...s.bsLiabSections.flatMap(sec => sec.rows.map(r => ({ 'الجانب': 'الالتزامات والملكية', 'القسم': sec.title, 'البند': r.label, 'القيمة ($)': r.value })))
        ];
        downloadSheet(rows, 'الميزانية', 'الميزانية_العمومية');
      } else if (kind === 'analytics' && cachedFinancialAnalytics) {
        const d = cachedFinancialAnalytics;
        const tot = d.totals, liq = d.liquidity, prof = d.profitability, eff = d.efficiency, solv = d.solvency, fx = d.fx_exposure;
        downloadSheet([
          { 'المحور': 'السيولة', 'المؤشر': 'صافي رأس المال العامل ($)', 'القيمة': liq.working_capital_usd },
          { 'المحور': 'السيولة', 'المؤشر': 'نسبة التداول (Current Ratio)', 'القيمة': liq.current_ratio ?? 'بلا التزامات' },
          { 'المحور': 'السيولة', 'المؤشر': 'نسبة السيولة السريعة (Quick Ratio)', 'القيمة': liq.quick_ratio ?? 'بلا التزامات' },
          { 'المحور': 'السيولة', 'المؤشر': 'نسبة السيولة النقدية (Cash Ratio)', 'القيمة': liq.cash_ratio ?? 'بلا التزامات' },
          { 'المحور': 'الربحية', 'المؤشر': 'هامش مجمل الربح (%)', 'القيمة': prof.gross_margin_pct ?? '-' },
          { 'المحور': 'الربحية', 'المؤشر': 'هامش الربح التشغيلي (%)', 'القيمة': prof.operating_margin_pct ?? '-' },
          { 'المحور': 'الربحية', 'المؤشر': 'هامش صافي الربح (%)', 'القيمة': prof.net_margin_pct ?? '-' },
          { 'المحور': 'الربحية', 'المؤشر': 'نسبة المصاريف التشغيلية (%)', 'القيمة': prof.opex_ratio_pct ?? '-' },
          { 'المحور': 'العوائد', 'المؤشر': 'العائد على الأصول ROA (%)', 'القيمة': prof.roa_pct ?? '-' },
          { 'المحور': 'العوائد', 'المؤشر': 'العائد على حقوق الملكية ROE (%)', 'القيمة': prof.roe_pct ?? '-' },
          { 'المحور': 'الكفاءة', 'المؤشر': 'معدل دوران المخزون', 'القيمة': eff.inventory_turnover ?? '-' },
          { 'المحور': 'الكفاءة', 'المؤشر': 'أيام بقاء المخزون DIO', 'القيمة': eff.dio_days ?? '-' },
          { 'المحور': 'الكفاءة', 'المؤشر': 'متوسط فترة تحصيل الذمم DSO', 'القيمة': eff.dso_days ?? '-' },
          { 'المحور': 'الكفاءة', 'المؤشر': 'دورة التحول النقدي CCC', 'القيمة': eff.ccc_days ?? '-' },
          { 'المحور': 'الملاءة', 'المؤشر': 'نسبة المديونية (%)', 'القيمة': solv.debt_ratio_pct ?? '-' },
          { 'المحور': 'الملاءة', 'المؤشر': 'نسبة التمويل الذاتي (%)', 'القيمة': solv.equity_ratio_pct ?? '-' },
          { 'المحور': 'الملاءة', 'المؤشر': 'المديونية لحقوق الملكية (D/E)', 'القيمة': solv.debt_to_equity ?? '-' },
          { 'المحور': 'مخاطر الصرف', 'المؤشر': 'صافي الانكشاف بالليرة (ل.س)', 'القيمة': fx.net_syp_native },
          { 'المحور': 'مخاطر الصرف', 'المؤشر': 'معادل الانكشاف ($)', 'القيمة': fx.net_syp_usd },
          { 'المحور': 'مخاطر الصرف', 'المؤشر': 'أثر ارتفاع الصرف +10% ($)', 'القيمة': fx.stress_rate_up_10_usd },
          { 'المحور': 'مخاطر الصرف', 'المؤشر': 'أثر انخفاض الصرف -10% ($)', 'القيمة': fx.stress_rate_down_10_usd }
        ], 'التحليل_المالي', 'التحليل_المالي_والمؤشرات');
      } else if (kind === 'account_stmt' && cachedAccountStmt) {
        downloadSheet((cachedAccountStmt.rows || []).map(r => ({ 'التاريخ': r.entry_date, 'المرجع': r.doc_no, 'الفرع': r.branch_name, 'الحساب': r.account_name, 'البيان': r.memo, 'مدين ($)': r.debit_usd, 'دائن ($)': r.credit_usd, 'الرصيد ($)': r.balance_usd })), 'دفتر_الأستاذ', `أستاذ_${cachedAccountStmt.code}`);
      } else if (kind === 'journal') {
        const srcList = (Array.isArray(lastFilteredJournalEntries) && lastFilteredJournalEntries.length) ? lastFilteredJournalEntries : cachedJournalEntries;
        const flat = srcList.flatMap(je => (je.lines || []).map(l => ({ 'القيد': je.doc_no, 'التاريخ': je.entry_date, 'المصدر': getJeSourceMeta(je.source_type).label, 'الحالة': je.status === 'reversed' ? 'معكوس' : 'مرحّل', 'الرمز': l.account_code, 'الحساب': l.account_name, 'الفرع': l.branch_name, 'الطرف': l.party_name || '', 'الأصلي': l.amount_original, 'العملة': l.currency, 'مدين ($)': l.debit_usd, 'دائن ($)': l.credit_usd, 'البيان': l.memo || je.description })));
        downloadSheet(flat, 'دفتر_اليومية', 'دفتر_اليومية_العام');
      } else if (kind === 'employees' && cachedEmployeesSummary) {
        const rows = (cachedEmployeesSummary.rows || []).map(r => ({
          'الاسم': r.full_name,
          'الفرع': r.branch_name,
          'الدورية': r.pay_cycle === 'daily' ? 'يومي' : (r.pay_cycle === 'weekly' ? 'أسبوعي' : 'شهري'),
          'الأجر (ل.س)': Number(r.base_salary_syp || 0),
          'المستحق / الرصيد (ل.س)': Number(r.display_net_syp ?? r.net_payable_syp ?? 0),
          'الرصيد المرحّل (ل.س)': Number(r.actual_net_syp || 0),
          'تاريخ المباشرة': r.hire_date || '',
          'الحالة': r.is_active ? 'فعّال' : 'موقوف'
        }));
        downloadSheet(rows, 'العمال_والرواتب', 'ملخص_العمال_والرواتب');
      } else if (kind === 'employee_statement' && cachedEmployeeStmt) {
        const d = cachedEmployeeStmt;
        const emp = d.employee || {};
        const model = typeof buildEmpStatementDisplayModel === 'function' ? buildEmpStatementDisplayModel(d) : { rowsAsc: d.rows || [] };
        const tLbl = { virtual_wage: 'أجر الفترة الجارية', wage_accrual: 'إغلاق فترة', payment: 'دفعة للعامل', absence: 'غياب', bonus: 'مكافأة / إضافي', deduction: 'خصم', advance_return: 'استرداد مبلغ' };
        downloadSheet((model.rowsAsc || []).map(r => ({
          'التاريخ': r.tx_date,
          'النوع': tLbl[r.tx_type] || r.tx_type,
          'البيان': r.notes || '',
          'له (ل.س)': Number(r.credit_syp || 0),
          'عليه (ل.س)': Number(r.debit_syp || 0),
          'الرصيد (ل.س)': Number(r.balance_syp || 0)
        })), 'كشف_عامل', `كشف_${emp.full_name || 'عامل'}`);
      }
    }

    async function exportFullWorkbookExcel() {
      if (!(await ensureXlsxLoaded())) return;
      const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.branches.map(b => ({ 'الرمز': b.code, 'الفرع': b.name, 'صندوق الليرة': state.cashboxes.find(c => c.branch_id === b.id && c.currency === 'SYP')?.balance || 0, 'صندوق الدولار': state.cashboxes.find(c => c.branch_id === b.id && c.currency === 'USD')?.balance || 0 }))), 'الفروع_والصناديق');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.accounts.map(a => ({ 'الرمز': a.code, 'الحساب': a.name, 'المجموعة': a.group_no, 'رئيسي': a.is_group ? 'نعم' : 'لا' }))), 'شجرة_الحسابات');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.items.map(it => ({ 'المادة': it.name, 'النوع': it.item_type, 'المتوسط ($)': it.avg_cost_usd, 'سعر المفرق ($)': it.sale_price_usd, 'سعر الجملة ($)': it.wholesale_price_usd || it.sale_price_usd }))), 'المواد');
      XLSX.writeFile(wb, `POS_SMART_Backup_${getLocalIsoDate(new Date().toISOString())}.xlsx`);
      toast('تم تصدير النسخة الاحتياطية الشاملة بنجاح!', 'success');
    }

