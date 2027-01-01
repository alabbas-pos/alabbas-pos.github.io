// =========================================================================
// POS SMART ERP v192 — LAZY MODULE: ERP ACCOUNTING REPORTS, PARTNERS & OWNER SUITE (Re-Eval Safe var Globals)
// Loaded automatically on-demand for Admin & Owner roles (Zero download for POS Branches / Purchasing)
// =========================================================================

// -------------------------------------------------------------------------
// PART 1: CHART OF ACCOUNTS & PERMISSIONS
// -------------------------------------------------------------------------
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
        if (typeof syncCashboxAccountsHubUI === 'function') syncCashboxAccountsHubUI();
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
      const allAccs = Array.isArray(state.accounts) ? state.accounts : [];
      const q = (document.getElementById('accounts-search')?.value || '').trim().toLowerCase();
      const grpNames = { 1: '1 - الأصول', 2: '2 - الالتزامات', 3: '3 - حقوق الملكية', 4: '4 - الإيرادات', 5: '5 - التكاليف والمصاريف' };

      const pillsEl = document.getElementById('acc-group-pills');
      if (pillsEl) {
        const defs = [
          { k: 'all', lbl: 'الكل', cnt: allAccs.length },
          { k: '1', lbl: 'الأصول (1)', cnt: allAccs.filter(x => Number(x.group_no) === 1).length },
          { k: '2', lbl: 'الالتزامات (2)', cnt: allAccs.filter(x => Number(x.group_no) === 2).length },
          { k: '3', lbl: 'الملكية (3)', cnt: allAccs.filter(x => Number(x.group_no) === 3).length },
          { k: '4', lbl: 'الإيرادات (4)', cnt: allAccs.filter(x => Number(x.group_no) === 4).length },
          { k: '5', lbl: 'المصاريف (5)', cnt: allAccs.filter(x => Number(x.group_no) === 5).length },
          { k: 'leaf', lbl: 'الفرعية فقط', cnt: allAccs.filter(x => !x.is_group).length }
        ];
        pillsEl.innerHTML = defs.map(g => `<button type="button" class="sq-pill ${accTreeGroupFilter === g.k ? 'is-active' : ''}" onclick="setAccountsTreeGroupFilter('${g.k}')"><span>${g.lbl}</span><span class="sq-pill-cnt">(${fmt(g.cnt, 0)})</span></button>`).join('');
      }

      const list = allAccs.filter(a => {
        if (accTreeGroupFilter === 'leaf' && a.is_group) return false;
        if (['1', '2', '3', '4', '5'].includes(accTreeGroupFilter) && String(a.group_no) !== accTreeGroupFilter) return false;
        if (!q) return true;
        return String(a.code || '').toLowerCase().includes(q) || String(a.name || '').toLowerCase().includes(q);
      });

      const cntSub = document.getElementById('accounts-count-sub');
      if (cntSub) cntSub.textContent = `${fmt(list.length, 0)} حساب${list.length !== allAccs.length ? ' من ' + fmt(allAccs.length, 0) : ''} — اضغط على أي حساب لفتح أستاذه`;

      // Desktop 6-column table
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
      }).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حسابات مطابقة</td></tr>`;

      // Mobile 2-line cards
      const mobEl = document.getElementById('accounts-mobile-feed');
      if (mobEl) {
        mobEl.innerHTML = list.length ? list.map(a => {
          const permTxt = formatAccountPermLabel(a, true);
          const currTag = a.currency === 'USD' ? 'دولار $' : (a.currency === 'SYP' ? 'ليرة ل.س' : '');
          return `<div class="sq-card ${a.is_group ? 'accent-sky' : ''}" onclick="openAccountStatementPanel(${a.id})">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${a.is_group ? '📂 ' : ''}${escapeHtmlText(a.name)}</div>
                <div class="sq-card-cat num">[${escapeHtmlText(a.code)}] • ${escapeHtmlText(grpNames[a.group_no] || String(a.group_no || ''))}</div>
              </div>
              <div class="sq-card-primary">
                <span class="badge ${a.is_group ? 'badge-info' : 'badge-gray'}">${a.is_group ? 'رئيسي' : 'فرعي'}</span>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                ${currTag ? `<span class="sq-mchip is-sky">${currTag}</span>` : ''}
                ${permTxt ? `<span class="sq-mchip">${escapeHtmlText(permTxt)}</span>` : ''}
              </div>
              <div class="acc-card-acts">
                <button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openAccountStatementPanel(${a.id})">${uiIcon('book')} كشف</button>
                <button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openAccountPermModal(${a.id})">${uiIcon('edit')} تعديل</button>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حسابات مطابقة</div>`;
      }
    }

    function exportAccountsTreePdf() {
      const q = (document.getElementById('accounts-search')?.value || '').trim().toLowerCase();
      const grpNames = { 1: '1 - الأصول', 2: '2 - الالتزامات', 3: '3 - حقوق الملكية', 4: '4 - الإيرادات', 5: '5 - التكاليف والمصاريف' };
      const list = (state.accounts || [])
        .filter(a => {
          if (accTreeGroupFilter === 'leaf' && a.is_group) return false;
          if (['1', '2', '3', '4', '5'].includes(accTreeGroupFilter) && String(a.group_no) !== accTreeGroupFilter) return false;
          return !q || String(a.code || '').toLowerCase().includes(q) || String(a.name || '').toLowerCase().includes(q);
        })
        .sort((a, b) => String(a.code || '').localeCompare(String(b.code || '')));
      if (!list.length) { toast('لا توجد حسابات مطابقة للتصدير', 'info'); return; }

      const groupsCount = list.filter(a => a.is_group).length;
      const leavesCount = list.length - groupsCount;
      const rowsHtml = list.map(a => {
        const currTxt = a.is_group ? '—' : (a.currency === 'USD' ? 'دولار ($)' : (a.currency === 'SYP' ? 'ليرة (ل.س)' : 'متعدد'));
        const permTxt = formatAccountPermLabel(a, true);
        return `
          <tr style="${a.is_group ? 'background:#e9f6f2;font-weight:800;' : ''}">
            <td class="num bold center">${escapeHtmlText(a.code)}</td>
            <td style="text-align:right;${a.is_group ? 'font-weight:800;color:#0f3d39;' : 'padding-right:18px;'}">${a.is_group ? '📂 ' : '↳ '}${escapeHtmlText(a.name)}</td>
            <td>${escapeHtmlText(grpNames[a.group_no] || String(a.group_no || ''))}</td>
            <td class="center">${a.is_group ? 'رئيسي' : 'فرعي'}</td>
            <td class="center">${escapeHtmlText(currTxt)}</td>
            <td>${escapeHtmlText(permTxt)}</td>
          </tr>`;
      }).join('');

      openStyledPrintPdf({
        reportTitle: 'دليل الحسابات القياسي (الشجرة المحاسبية)',
        metaItems: [
          ...(accTreeGroupFilter !== 'all' ? [{ label: 'المجموعة', value: accTreeGroupFilter === 'leaf' ? 'الحسابات الفرعية فقط' : (grpNames[Number(accTreeGroupFilter)] || accTreeGroupFilter) }] : []),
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
        editorial: true,
        footerNote: 'دليل الحسابات المعتمد — التعديل على الأسماء لا يؤثر على الأرقام أو القيود المرحّلة',
        showSignatures: false
      });
    }


// -------------------------------------------------------------------------
// PART 2A: TRIAL BALANCE, INCOME, BALANCE SHEET, CASH FLOW, ANALYTICS, GL & ADJUSTMENTS
// -------------------------------------------------------------------------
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
      const curr = document.getElementById('tb-currency')?.value || repSharedCurrency || 'USD';
      const r = d.exchange_rate || state.settings.exchange_rate || 15000;
      const fVal = (v) => Math.abs(v) < 0.0001 ? '—' : fmtMoney(v, curr, r);
      const t = d.totals || {};

      document.getElementById('tb-tot-dr').textContent = fmtMoney(t.ending_debit_usd || 0, curr, r);
      document.getElementById('tb-tot-cr').textContent = fmtMoney(t.ending_credit_usd || 0, curr, r);
      document.getElementById('tb-tot-diff').textContent = fmtMoney(t.diff_usd || 0, curr, r);
      const badge = document.getElementById('tb-status-badge');
      badge.textContent = t.is_balanced ? 'متوازن 100% ✓' : 'غير متوازن!';
      badge.className = t.is_balanced ? 'badge badge-success' : 'badge badge-danger';
      const heroCard = document.getElementById('tb-hero-card');
      if (heroCard) heroCard.classList.toggle('is-loss', !t.is_balanced);

      const allRows = Array.isArray(d.rows) ? d.rows : [];
      const subEl = document.getElementById('tb-scope-sub');
      if (subEl) subEl.textContent = `${d.periodLabel || ''} • ${d.scopeLabel || ''} — اضغط على أي حساب لفتح أستاذه`;

      // Group filter pills with counts
      const grpDefs = [
        { k: 'all', lbl: 'الكل' },
        { k: '1', lbl: 'الأصول (1)' },
        { k: '2', lbl: 'الالتزامات (2)' },
        { k: '3', lbl: 'الملكية (3)' },
        { k: '4', lbl: 'الإيرادات (4)' },
        { k: '5', lbl: 'المصاريف (5)' }
      ];
      const pillsEl = document.getElementById('tb-group-pills');
      if (pillsEl) {
        pillsEl.innerHTML = grpDefs.map(g => {
          const cnt = g.k === 'all' ? allRows.length : allRows.filter(x => String(x.code || '').startsWith(g.k)).length;
          return `<button type="button" class="sq-pill ${tbGroupFilter === g.k ? 'is-active' : ''}" onclick="setTrialBalanceGroupFilter('${g.k}')"><span>${g.lbl}</span><span class="sq-pill-cnt">(${fmt(cnt, 0)})</span></button>`;
        }).join('');
      }

      const q = (document.getElementById('tb-search')?.value || '').trim().toLowerCase();
      const rows = allRows.filter(row => {
        if (tbGroupFilter !== 'all' && !String(row.code || '').startsWith(tbGroupFilter)) return false;
        if (!q) return true;
        return String(row.code || '').toLowerCase().includes(q) || String(row.name || '').toLowerCase().includes(q);
      });

      const cntSub = document.getElementById('tb-hero-cnt-sub');
      if (cntSub) cntSub.textContent = `${fmt(rows.length, 0)} حساب${rows.length !== allRows.length ? ' من ' + fmt(allRows.length, 0) : ''} • عملة العرض: ${curr === 'SYP' ? 'ل.س' : '$'}`;

      // Desktop 8-column table
      document.getElementById('tb-list-body').innerHTML = rows.map(row => `
        <tr style="cursor:pointer;" onclick="openAccountStatementPanel(${row.account_id})">
          <td class="num font-bold">${row.code}</td>
          <td class="font-bold" style="color:var(--primary-dark);">${escapeHtmlText(row.name)}</td>
          <td class="num text-xs">${fVal(row.opening_debit_usd)}</td>
          <td class="num text-xs">${fVal(row.opening_credit_usd)}</td>
          <td class="num">${fVal(row.period_debit_usd)}</td>
          <td class="num">${fVal(row.period_credit_usd)}</td>
          <td class="num font-bold" style="color:#b91c1c;">${fVal(row.ending_debit_usd)}</td>
          <td class="num font-bold" style="color:#15803d;">${fVal(row.ending_credit_usd)}</td>
        </tr>`).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد حسابات مطابقة</td></tr>`;

      // Mobile 2-line cards
      const mobEl = document.getElementById('tb-mobile-feed');
      if (mobEl) {
        mobEl.innerHTML = rows.length ? rows.map(row => {
          const endDr = Number(row.ending_debit_usd || 0);
          const endCr = Number(row.ending_credit_usd || 0);
          const hasDr = Math.abs(endDr) >= 0.0001;
          const hasCr = Math.abs(endCr) >= 0.0001;
          const accCls = hasDr ? 'accent-red' : (hasCr ? 'accent-green' : '');
          const primVal = hasDr ? fVal(endDr) : (hasCr ? fVal(endCr) : '0');
          const primLbl = hasDr ? 'رصيد مدين' : (hasCr ? 'رصيد دائن' : 'متوازن');
          const primCol = hasDr ? '#b91c1c' : (hasCr ? '#15803d' : 'var(--muted)');
          const chips = [];
          if (Math.abs(row.opening_debit_usd || 0) >= 0.0001) chips.push(`<span class="sq-mchip">افتتاحي مدين: ${sqBdi(fVal(row.opening_debit_usd))}</span>`);
          if (Math.abs(row.opening_credit_usd || 0) >= 0.0001) chips.push(`<span class="sq-mchip">افتتاحي دائن: ${sqBdi(fVal(row.opening_credit_usd))}</span>`);
          if (Math.abs(row.period_debit_usd || 0) >= 0.0001) chips.push(`<span class="sq-mchip is-red">حركة مدين: ${sqBdi(fVal(row.period_debit_usd))}</span>`);
          if (Math.abs(row.period_credit_usd || 0) >= 0.0001) chips.push(`<span class="sq-mchip is-green">حركة دائن: ${sqBdi(fVal(row.period_credit_usd))}</span>`);
          return `<div class="sq-card ${accCls}" onclick="openAccountStatementPanel(${row.account_id})">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(row.name)}</div>
                <div class="sq-card-cat num">[${escapeHtmlText(row.code)}] • اضغط لكشف الحساب</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:${primCol};">${sqBdi(primVal)}</div>
                <div class="text-xs text-muted">${primLbl}</div>
              </div>
            </div>
            ${chips.length ? `<div class="sq-card-row2"><div class="sq-metric-chips">${chips.join('')}</div></div>` : ''}
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حسابات مطابقة</div>`;
      }
      syncReportsSharedFilterChips();
    }
    function exportTrialBalancePdf() {
      if (!cachedTrialBalance) return;
      const d = cachedTrialBalance;
      const curr = document.getElementById('tb-currency')?.value || repSharedCurrency || 'USD';
      const r = d.exchange_rate || 15000;
      const fVal = (v) => Math.abs(v) < 0.0001 ? '—' : fmtMoney(v, curr, r);
      const rowsHtml = (d.rows || []).map(row => `
        <tr><td class="num bold">${row.code}</td><td style="text-align:right;">${escapeHtmlText(row.name)}</td><td class="num">${fVal(row.opening_debit_usd)}</td><td class="num">${fVal(row.opening_credit_usd)}</td><td class="num">${fVal(row.period_debit_usd)}</td><td class="num">${fVal(row.period_credit_usd)}</td><td class="num bold">${fVal(row.ending_debit_usd)}</td><td class="num bold">${fVal(row.ending_credit_usd)}</td></tr>`).join('');
      const tableFootHtml = `<tr class="ed-total-row"><td colspan="6">إجمالي الأرصدة النهائية (${fmt((d.rows || []).length, 0)} حساب)</td><td class="num">${fmtMoney(d.totals.ending_debit_usd, curr, r)}</td><td class="num">${fmtMoney(d.totals.ending_credit_usd, curr, r)}</td></tr>`;
      openStyledPrintPdf({
        reportTitle: `ميزان المراجعة (${curr === 'SYP' ? 'ل.س' : '$'})`,
        metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }, { label: 'سعر الصرف', value: `${fmt(r, 0)} ل.س` }],
        summaryBoxes: [
          { label: 'إجمالي الأرصدة المدينة', value: fmtMoney(d.totals.ending_debit_usd, curr, r), num: curr === 'USD' },
          { label: 'إجمالي الأرصدة الدائنة', value: fmtMoney(d.totals.ending_credit_usd, curr, r), num: curr === 'USD' },
          { label: 'الحالة', value: d.totals.is_balanced ? 'متوازن 100% ✓' : 'غير متوازن', accent: true }
        ],
        headers: ['الرمز', 'الحساب', 'افتتاحي مدين', 'افتتاحي دائن', 'حركة مدين', 'حركة دائن', 'رصيد مدين', 'رصيد دائن'],
        rowsHtml,
        tableFootHtml,
        editorial: true,
        footerNote: 'ميزان المراجعة الرسمي — ' + getCompanyName()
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

      // v182: 3-Box Hero Profitability Strip
      const setIncT = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
      const isIncLoss = Number(d.net_profit_usd || 0) < -0.0005;
      setIncT('inc-kpi-sales', fVal(d.net_sales_usd || 0));
      setIncT('inc-kpi-gross', fVal(d.gross_profit_usd || 0));
      setIncT('inc-kpi-gross-pct', `هامش: ${pct(d.gross_profit_usd || 0)}`);
      setIncT('inc-kpi-net-lbl', isIncLoss ? 'صافي الخسارة الإجمالية' : 'صافي الربح الإجمالي');
      setIncT('inc-kpi-net', fVal(d.net_profit_usd || 0));
      setIncT('inc-kpi-net-pct', `هامش: ${pct(d.net_profit_usd || 0)}`);
      const incNetBox = document.getElementById('inc-kpi-net-box');
      if (incNetBox) {
        incNetBox.classList.toggle('is-net-neg', isIncLoss);
        incNetBox.classList.toggle('is-net-pos', !isIncLoss);
      }
      syncReportsSharedFilterChips();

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


      // v133: Shared Overhead Allocation Analytical Panel (Purchasing + HQ shared expenses)
      const ohBox = document.getElementById('inc-overhead-alloc-box');
      if (ohBox) {
        const oh = d.overhead_allocation;
        const sharedTot = Number(d.shared_overhead_total_usd || 0);
        if (oh && Number(oh.shared_total_usd || 0) > 0.0001) {
          const mode = window.__incOverheadMode === 'equal' ? 'equal' : 'sales';
          const shareUsd = mode === 'equal' ? Number(oh.alloc_equal_usd || 0) : Number(oh.alloc_by_sales_usd || 0);
          const netAfter = mode === 'equal' ? Number(oh.net_after_equal_alloc_usd || 0) : Number(oh.net_after_sales_alloc_usd || 0);
          const shareLbl = mode === 'equal'
            ? `بالتساوي على ${oh.active_pos_branches || 4} فروع`
            : `حسب حصة المبيعات (${fmt(oh.sales_share_pct || 0, 1)}%)`;
          ohBox.innerHTML = `
            <div class="flex items-center justify-between gap-2 flex-wrap mb-2">
              <div class="v134-surface-lbl" style="font-size:13.5px;">🌐 تحليل حصة الفرع من المصاريف المشتركة (المشتريات والإدارة)</div>
              <div class="flex gap-1">
                <button type="button" class="${mode === 'sales' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="window.__incOverheadMode='sales';renderIncomeStatementUI();">📊 حسب المبيعات (${fmt(oh.sales_share_pct || 0, 1)}%)</button>
                <button type="button" class="${mode === 'equal' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="window.__incOverheadMode='equal';renderIncomeStatementUI();">⚖️ بالتساوي</button>
              </div>
            </div>
            <div class="grid grid-3" style="gap:8px;">
              <div class="v134-oh-stat">
                <div class="text-xs text-muted">إجمالي المشترك (مشتريات ${fVal(oh.shared_purchasing_usd || 0)} + إدارة ${fVal(oh.shared_hq_usd || 0)})</div>
                <div class="num font-bold v134-oh-val-warn" style="font-size:15px;">${fVal(oh.shared_total_usd || 0)}</div>
              </div>
              <div class="v134-oh-stat is-neg">
                <div class="text-xs text-muted">حصة هذا الفرع (${shareLbl})</div>
                <div class="num font-bold v134-oh-val-neg" style="font-size:15px;">− ${fVal(shareUsd)}</div>
              </div>
              <div class="v134-oh-stat ${netAfter >= 0 ? 'is-pos' : 'is-loss'}">
                <div class="text-xs text-muted">صافي الربح النهائي للفرع (بعد المشترك)</div>
                <div class="num font-bold ${netAfter >= 0 ? 'v134-oh-val-pos' : 'v134-oh-val-neg'}" style="font-size:16px;">${fVal(netAfter)}</div>
              </div>
            </div>`;
          ohBox.classList.remove('hidden');
        } else if (!d.branch_id && sharedTot > 0.0001) {
          ohBox.innerHTML = `<div class="v134-surface-lbl text-xs" style="font-weight:500;">🌐 <strong>ملاحظة:</strong> صافي الربح الإجمالي أعلاه يشمل المصاريف العامة المشتركة للفترة بقيمة <strong class="num">${fVal(sharedTot)}</strong> (المشتريات: <span class="num">${fVal(d.shared_purchasing_usd || 0)}</span> • الإدارة: <span class="num">${fVal(d.shared_hq_usd || 0)}</span>). عند اختيار فرع محدد من الفلتر سيظهر توزيع حصته منها تلقائياً.</div>`;
          ohBox.classList.remove('hidden');
        } else {
          ohBox.innerHTML = '';
          ohBox.classList.add('hidden');
        }
      }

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

      document.getElementById('bs-assets-col-hdr').textContent = curr === 'SYP' ? 'القيمة (ل.س)' : 'القيمة ($)';
      document.getElementById('bs-liab-col-hdr').textContent = curr === 'SYP' ? 'القيمة (ل.س)' : 'القيمة ($)';

      const stBadge = document.getElementById('bs-balance-status');
      stBadge.textContent = d.totals.is_balanced ? `متوازنة 100% ✓` : `فرق: $${fmt(d.totals.diff_usd, 3)}`;
      stBadge.className = d.totals.is_balanced ? 'badge badge-success' : 'badge badge-danger';
      const bsSub = document.getElementById('bs-scope-sub');
      if (bsSub) bsSub.textContent = `حتى تاريخ ${d.as_of_date || ''} • ${d.scopeLabel || ''} — اضغط على أي حساب لفتح أستاذه`;

      // v182: 3-Box Balance Equation Strip
      const setBsT = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
      setBsT('bs-kpi-assets', fVal(totAssets));
      setBsT('bs-kpi-liab', fVal(d.totals.total_liabilities_usd || 0));
      setBsT('bs-kpi-liab-pct', `${calcPct(d.totals.total_liabilities_usd || 0)}%`);
      setBsT('bs-kpi-equity', fVal(d.totals.total_equity_usd || 0));
      setBsT('bs-kpi-equity-pct', `${calcPct(d.totals.total_equity_usd || 0)}%`);
      syncReportsSharedFilterChips();

      const bsAssetsSections = [
        {
          title: '💵 [11000] الأصول المتداولة',
          total: d.totals.current_assets_usd,
          pct: calcPct(d.totals.current_assets_usd),
          rows: (d.current_assets || []).length
            ? d.current_assets.map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd), account_id: a.account_id || (state.accounts || []).find(x => x.code === a.code)?.id || null }))
            : [{ label: 'لا توجد أرصدة أصول متداولة', value: 0, pct: 0, muted: true }]
        },
        ...(d.fixed_assets?.length ? [{
          title: '🏢 [12000] الأصول الثابتة (بالصافي بعد الإهلاك)',
          total: d.totals.fixed_assets_usd,
          pct: calcPct(d.totals.fixed_assets_usd),
          rows: d.fixed_assets.map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd), isProfit: a.value_usd < 0, account_id: a.account_id || (state.accounts || []).find(x => x.code === a.code)?.id || null }))
        }] : [])
      ];

      const eqRows = [
        ...(d.equity_accounts || []).map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd), isProfit: a.value_usd < 0, account_id: a.account_id || (state.accounts || []).find(x => x.code === a.code)?.id || null })),
        ...(Math.abs(d.unclosed_profit_usd || 0) >= 0.005 ? [{ label: '[39000] صافي أرباح / خسائر الفترة غير المقفلة', value: d.unclosed_profit_usd, pct: calcPct(d.unclosed_profit_usd), isProfit: true }] : [])
      ];
      if (!eqRows.length) eqRows.push({ label: 'لا توجد أرصدة حقوق ملكية بعد', value: 0, pct: 0, muted: true });

      const bsLiabSections = [
        {
          title: '📑 [20000] الالتزامات والمطاليب',
          total: d.totals.total_liabilities_usd,
          pct: calcPct(d.totals.total_liabilities_usd),
          rows: (d.liabilities || []).length
            ? d.liabilities.map(a => ({ label: `[${a.code}] ${a.name}`, value: a.value_usd, pct: calcPct(a.value_usd), account_id: a.account_id || (state.accounts || []).find(x => x.code === a.code)?.id || null }))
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
          const clkAttr = row.account_id ? ` onclick="openAccountStatementPanel(${Number(row.account_id)})" title="اضغط لفتح كشف حركة الحساب"` : '';
          return `<div class="bs-row ${row.account_id ? 'is-clickable' : ''}"${clkAttr}><span class="bs-row-lbl" style="${row.muted ? 'color:var(--muted);' : ''}">${escapeHtmlText(row.label)}</span><div class="bs-row-val-wrap"><span class="bs-row-val num" style="color:${col};">${fVal(row.value)}</span>${!row.muted ? `<span class="bs-row-pct">${row.pct}%</span>` : ''}</div></div>`;
        }).join('')}`).join('') + `<div class="bs-side-total"><span>${totalLabel}</span><span class="num">${fVal(totalVal)}</span></div>`;

      document.getElementById('bs-assets-body').innerHTML = renderSide(bsAssetsSections, 'إجمالي الأصول (الموجودات)', totAssets);
      document.getElementById('bs-liab-body').innerHTML = renderSide(bsLiabSections, 'إجمالي الالتزامات وحقوق الملكية', totLE);

      lastFinancialReportSnapshot = { ...(lastFinancialReportSnapshot || {}), bs: d, bsCurr: curr, bsAssetsSections, bsLiabSections, bsTotalFormatted: fVal(totAssets) };
    }


    // =========================================================================
    // v183: CASH FLOW STATEMENT ENGINE (IAS 7 Direct Method — Zero Plug)
    // =========================================================================

    async function fetchCashFlowStatement() {
      const f = getReportFilters();
      const bodyEl = document.getElementById('cashflow-stmt-body');
      if (bodyEl) bodyEl.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:18px;">جاري احتساب قائمة التدفقات النقدية...</div>`;
      const { data, error } = await sb.rpc('rpc_get_cash_flow_statement', {
        p_date_from: f.dateFrom, p_date_to: f.dateTo, p_branch_id: f.branchId
      });
      if (error) {
        toast('خطأ في جلب قائمة التدفقات النقدية: ' + error.message, 'error');
        if (bodyEl) bodyEl.innerHTML = `<div class="text-muted text-sm" style="text-align:center;padding:18px;">تعذر تحميل التدفقات النقدية — تأكد من تشغيل ملف SQL للتحديث v183</div>`;
        return;
      }
      cachedCashFlow = { ...data, ...f };
      renderCashFlowStatementUI();
    }

    function renderCashFlowStatementUI() {
      if (!cachedCashFlow) return;
      const d = cachedCashFlow;
      const curr = document.getElementById('cf-currency')?.value || repSharedCurrency || 'USD';
      const r = Number(d.exchange_rate || state.settings?.exchange_rate || 15000);
      const t = d.totals || {};
      const nat = d.native_cash || {};
      const fVal = (v) => fmtMoney(v || 0, curr, r);
      const fSigned = (v) => {
        const n = Number(v || 0);
        if (Math.abs(n) < 0.0001) return fVal(0);
        return (n > 0 ? '+' : '-') + fmtMoney(Math.abs(n), curr, r);
      };

      const badge = document.getElementById('cf-status-badge');
      if (badge) {
        badge.textContent = t.is_reconciled ? 'مطابقة للميزانية 100% ✓' : `فرق: $${fmt(t.diff_usd || 0, 3)}`;
        badge.className = t.is_reconciled ? 'badge badge-success' : 'badge badge-danger';
      }
      const subEl = document.getElementById('cf-scope-sub');
      if (subEl) subEl.textContent = `${d.periodLabel || ''} • ${d.scopeLabel || ''} (الطريقة المباشرة IAS 7)`;
      const hdrCurr = document.getElementById('cf-hdr-curr');
      if (hdrCurr) hdrCurr.textContent = `صافي التدفق (${curr === 'SYP' ? 'ل.س' : '$ USD'})`;

      const setT = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
      setT('cf-kpi-open', fVal(t.opening_cash_usd || 0));
      setT('cf-kpi-open-sub', d.dateFrom ? `قبل ${d.dateFrom}` : 'منذ البداية');
      const netChg = Number(t.net_change_usd || 0);
      setT('cf-kpi-net', fSigned(netChg));
      setT('cf-kpi-net-sub', netChg >= 0 ? 'فائض تدفق نقدي' : 'عجز تدفق نقدي');
      const netBox = document.getElementById('cf-kpi-net-box');
      if (netBox) {
        netBox.classList.toggle('is-net-neg', netChg < -0.0005);
        netBox.classList.toggle('is-net-pos', netChg >= -0.0005);
      }
      setT('cf-kpi-end', fVal(t.ending_cash_usd || 0));
      setT('cf-kpi-end-sub', d.date_to ? `حتى ${d.date_to} • مطابق ✓` : 'مطابق للميزانية ✓');

      // Native Dual-Currency Actual Cash Movement Bar
      const natGrid = document.getElementById('cf-native-grid');
      if (natGrid) {
        const sypPer = Number(nat.period_syp || 0);
        const usdPer = Number(nat.period_usd || 0);
        natGrid.innerHTML = `
          <div class="cf-native-card">
            <div class="cf-native-card-ttl">
              <span>حركة الليرة الفعلية (ل.س)</span>
              <span class="num" style="color:${sypPer >= 0 ? '#15803d' : '#b91c1c'};">${sypPer >= 0 ? '+' : '-'}${fmt(Math.abs(sypPer), 0)} ل.س</span>
            </div>
            <div class="cf-native-meta">
              <span>أول: <strong class="num">${fmt(nat.opening_syp || 0, 0)}</strong></span>
              <span>•</span>
              <span>آخر: <strong class="num">${fmt(nat.ending_syp || 0, 0)} ل.س</strong></span>
            </div>
          </div>
          <div class="cf-native-card">
            <div class="cf-native-card-ttl">
              <span>حركة الدولار الفعلية ($ USD)</span>
              <span class="num" style="color:${usdPer >= 0 ? '#15803d' : '#b91c1c'};">${usdPer >= 0 ? '+' : '-'}$${fmt(Math.abs(usdPer), 3)}</span>
            </div>
            <div class="cf-native-meta">
              <span>أول: <strong class="num">$${fmt(nat.opening_usd || 0, 3)}</strong></span>
              <span>•</span>
              <span>آخر: <strong class="num">$${fmt(nat.ending_usd || 0, 3)}</strong></span>
            </div>
          </div>`;
      }

      const trNote = document.getElementById('cf-transit-note');
      if (trNote) {
        const trUsd = Number(t.ending_transit_usd || 0);
        if (Math.abs(trUsd) >= 0.01) {
          trNote.textContent = `ملاحظة: رصيد النقدية آخر الفترة يشمل نقدية بالطريق بقيمة ${fVal(trUsd)} (مطابقة لبند الميزانية).`;
          trNote.classList.remove('hidden');
        } else {
          trNote.classList.add('hidden');
        }
      }

      const buildNativeHint = (row) => {
        const parts = [];
        const s = Number(row.amount_syp_native || 0);
        const u = Number(row.amount_usd_native || 0);
        if (Math.abs(s) >= 1) parts.push(`${s > 0 ? '+' : '-'}${fmt(Math.abs(s), 0)} ل.س`);
        if (Math.abs(u) >= 0.001) parts.push(`${u > 0 ? '+' : '-'}$${fmt(Math.abs(u), 3)}`);
        return parts.length ? `<span class="cf-native-pill num">${parts.join(' • ')}</span>` : '';
      };

      const renderSection = (title, cls, rows, subLabel, subVal, emptyTxt) => {
        const list = Array.isArray(rows) ? rows : [];
        const body = list.length
          ? list.map(row => {
              const v = Number(row.amount_usd || 0);
              const isPos = v >= 0;
              return `<div class="fin-row">
                <div class="fin-row-left">
                  <span class="fin-sign ${isPos ? 'fin-sign-plus' : 'fin-sign-minus'}">${isPos ? '+' : '−'}</span>
                  <div class="fin-row-title">${escapeHtmlText(row.label)}${buildNativeHint(row)}</div>
                </div>
                <div class="fin-row-right">
                  <span class="fin-row-amt num" style="color:${isPos ? '#15803d' : '#b91c1c'};">${fSigned(v)}</span>
                </div>
              </div>`;
            }).join('')
          : `<div class="fin-row"><div class="fin-row-left"><div class="fin-row-title text-muted text-xs">${emptyTxt}</div></div><div class="fin-row-right"><span class="fin-row-amt num text-muted">—</span></div></div>`;
        return `
          <div class="cf-sec-bar ${cls}">
            <span>${title}</span>
            <span class="num">${fSigned(subVal)}</span>
          </div>
          ${body}
          <div class="fin-row fin-row-subtotal">
            <div class="fin-row-left"><span class="fin-sign fin-sign-eq">=</span><div class="fin-row-title">${subLabel}</div></div>
            <div class="fin-row-right"><span class="fin-row-amt num" style="color:${Number(subVal || 0) >= 0 ? '#0f766e' : '#b91c1c'};">${fSigned(subVal)}</span></div>
          </div>`;
      };

      const fxRows = Array.isArray(d.fx_rows) ? d.fx_rows : [];
      const showFx = fxRows.length > 0 || Math.abs(Number(t.fx_effect_usd || 0)) >= 0.001;

      const htmlParts = [
        renderSection('1) الأنشطة التشغيلية (Operating)', '', d.operating_rows, 'صافي التدفق النقدي من الأنشطة التشغيلية', t.operating_usd || 0, 'لا توجد تدفقات تشغيلية خلال الفترة'),
        renderSection('2) الأنشطة الاستثمارية (Investing)', 'is-inv', d.investing_rows, 'صافي التدفق النقدي من الأنشطة الاستثمارية', t.investing_usd || 0, 'لا توجد حركات أصول ثابتة خلال الفترة'),
        renderSection('3) الأنشطة التمويلية (Financing)', 'is-fin', d.financing_rows, 'صافي التدفق النقدي من الأنشطة التمويلية', t.financing_usd || 0, 'لا توجد حركات رأس مال أو تمويل خلال الفترة'),
        ...(showFx ? [renderSection('4) أثر سعر الصرف وتصريف العملات (FX)', 'is-fx', fxRows, 'صافي أثر تغيّر أسعار الصرف والتصريف', t.fx_effect_usd || 0, 'لا يوجد أثر صرف')] : []),
        `<div class="fin-row">
          <div class="fin-row-left"><span class="fin-sign fin-sign-plus">+</span><div class="fin-row-title font-bold">رصيد النقدية وما في حكمها — بداية الفترة</div></div>
          <div class="fin-row-right"><span class="fin-row-amt num">${fVal(t.opening_cash_usd || 0)}</span></div>
        </div>`,
        `<div class="fin-row ${netChg >= 0 ? 'fin-row-final-pos' : 'fin-row-final-neg'}">
          <div class="fin-row-left"><span class="fin-sign fin-sign-eq">=</span><div class="fin-row-title">رصيد النقدية وما في حكمها — نهاية الفترة ${t.is_reconciled ? '(مطابق للميزانية ✓)' : ''}</div></div>
          <div class="fin-row-right"><span class="fin-row-amt num" style="color:${Number(t.ending_cash_usd || 0) >= 0 ? '#14532d' : '#b91c1c'};">${fVal(t.ending_cash_usd || 0)}</span></div>
        </div>`
      ];

      const bodyEl = document.getElementById('cashflow-stmt-body');
      if (bodyEl) bodyEl.innerHTML = htmlParts.join('');
      syncReportsSharedFilterChips();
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

      document.getElementById('an-scope-lbl').textContent = `${d.scopeLabel} • ${d.periodLabel}`;
      document.getElementById('an-days-lbl').textContent = `مدة التحليل: ${d.period_days || 1} يوم • سعر الصرف: ${fmt(r, 0)} ل.س`;
      const anCurrBadge = document.getElementById('an-curr-badge');
      if (anCurrBadge) anCurrBadge.textContent = `العملة: ${curr === 'SYP' ? 'ليرة (ل.س)' : 'دولار ($)'}`;
      syncReportsSharedFilterChips();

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

      // 6) Branch Performance Comparison (v183: Grand Totals + Native SYP/USD Liquidity + Dedicated PDF)
      const brRows = d.branches_performance || [];
      const resolveBranchNativeCash = (b) => {
        const hasServerNative = (b.cash_syp_native !== undefined && b.cash_syp_native !== null) || (b.cash_usd_native !== undefined && b.cash_usd_native !== null);
        if (hasServerNative) {
          return { syp: Number(b.cash_syp_native || 0), usd: Number(b.cash_usd_native || 0) };
        }
        const cbSyp = (state.cashboxes || []).find(c => Number(c.branch_id) === Number(b.branch_id) && c.currency === 'SYP');
        const cbUsd = (state.cashboxes || []).find(c => Number(c.branch_id) === Number(b.branch_id) && c.currency === 'USD');
        return { syp: Number(cbSyp?.balance || 0), usd: Number(cbUsd?.balance || 0) };
      };
      const enrichedBranches = brRows.map(b => {
        const nc = resolveBranchNativeCash(b);
        return { ...b, _sypNat: nc.syp, _usdNat: nc.usd };
      });
      const brTotals = enrichedBranches.reduce((acc, b) => {
        acc.sales += Number(b.net_sales_usd || 0);
        acc.gross += Number(b.gross_profit_usd || 0);
        acc.opex += Number(b.opex_usd || 0);
        acc.net += Number(b.net_profit_usd || 0);
        acc.cashEq += Number(b.cash_usd || 0);
        acc.cashSyp += Number(b._sypNat || 0);
        acc.cashUsd += Number(b._usdNat || 0);
        acc.stock += Number(b.stock_usd || 0);
        return acc;
      }, { sales: 0, gross: 0, opex: 0, net: 0, cashEq: 0, cashSyp: 0, cashUsd: 0, stock: 0 });
      brTotals.marginPct = brTotals.sales > 0.01 ? Number(((brTotals.net / brTotals.sales) * 100).toFixed(1)) : null;

      const fmtLiqCellHtml = (sypN, usdN, eqUsd) => {
        const lines = [];
        if (Math.abs(sypN) >= 1) lines.push(`<span class="an-liq-syp num">${fmtSypText(sypN, 0)}</span>`);
        if (Math.abs(usdN) >= 0.001) lines.push(`<span class="an-liq-usd num">$${fmt(usdN, 3)}</span>`);
        if (!lines.length) lines.push(`<span class="text-muted num">0</span>`);
        if (lines.length > 1 || (Math.abs(eqUsd) >= 0.01 && Math.abs(sypN) >= 1 && curr === 'USD') || (Math.abs(eqUsd) >= 0.01 && Math.abs(usdN) >= 0.001 && curr === 'SYP')) {
          lines.push(`<span class="an-liq-eq num">المعادل: ${fVal(eqUsd)}</span>`);
        }
        return `<div class="an-liq-cell">${lines.join('')}</div>`;
      };

      const mobAnBr = document.getElementById('an-branches-mobile-feed');
      if (mobAnBr) {
        if (enrichedBranches.length) {
          const cardsHtml = enrichedBranches.map(b => {
            const isNeg = Number(b.net_profit_usd || 0) < 0;
            const liqChips = [];
            if (Math.abs(b._sypNat) >= 1) liqChips.push(`<span class="sq-mchip is-sky">ل.س: ${sqBdi(fmt(b._sypNat, 0))}</span>`);
            if (Math.abs(b._usdNat) >= 0.001) liqChips.push(`<span class="sq-mchip is-sky">$: ${sqBdi('$' + fmt(b._usdNat, 3))}</span>`);
            if (!liqChips.length) liqChips.push(`<span class="sq-mchip">سيولة: 0</span>`);
            return `<div class="sq-card ${isNeg ? 'accent-red' : 'accent-green'}" style="cursor:default;">
              <div class="sq-card-row1">
                <div>
                  <div class="sq-card-title">${escapeHtmlText(b.branch_name || getBranchName(b.branch_id))}</div>
                  <div class="sq-card-cat">المبيعات: ${sqBdi(fVal(b.net_sales_usd))} • مجمل: ${sqBdi(fVal(b.gross_profit_usd))}</div>
                </div>
                <div class="sq-card-primary">
                  <div class="sq-card-val" style="color:${isNeg ? '#b91c1c' : '#15803d'};">${sqBdi(fVal(b.net_profit_usd))}</div>
                  <div class="text-xs text-muted">صافي (${b.net_margin_pct == null ? '—' : b.net_margin_pct + '%'})</div>
                </div>
              </div>
              <div class="sq-card-row2">
                <div class="sq-metric-chips">
                  <span class="sq-mchip is-red">مصاريف: ${sqBdi(fVal(b.opex_usd))}</span>
                  ${liqChips.join('')}
                  <span class="sq-mchip">مخزون: ${sqBdi(fVal(b.stock_usd))}</span>
                </div>
              </div>
            </div>`;
          }).join('');
          const totCardHtml = `<div class="sq-card accent-sky" style="cursor:default;background:#eefaf5;border-color:#6bc4b0;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">الإجمالي (${fmt(enrichedBranches.length, 0)} مراكز)</div>
                <div class="sq-card-cat">المبيعات: ${sqBdi(fVal(brTotals.sales))} • مجمل: ${sqBdi(fVal(brTotals.gross))}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:${brTotals.net < 0 ? '#b91c1c' : '#14532d'};">${sqBdi(fVal(brTotals.net))}</div>
                <div class="text-xs text-muted">هامش: ${brTotals.marginPct == null ? '—' : brTotals.marginPct + '%'}</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                <span class="sq-mchip is-red">مصاريف: ${sqBdi(fVal(brTotals.opex))}</span>
                <span class="sq-mchip is-sky">سوري: ${sqBdi(fmt(brTotals.cashSyp, 0))}</span>
                <span class="sq-mchip is-sky">دولار: ${sqBdi('$' + fmt(brTotals.cashUsd, 3))}</span>
                <span class="sq-mchip">مخزون: ${sqBdi(fVal(brTotals.stock))}</span>
              </div>
            </div>
          </div>`;
          mobAnBr.innerHTML = cardsHtml + totCardHtml;
        } else {
          mobAnBr.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حركات فروع في الفترة المختارة</div>`;
        }
      }

      document.getElementById('an-branches-body').innerHTML = enrichedBranches.map(b => `
        <tr class="tr-br-accent ${getBranchColorClass(b.branch_id, b.branch_name)}">
          <td class="font-bold">${renderBranchBadge(b.branch_id, b.branch_name)}</td>
          <td class="num font-bold">${fVal(b.net_sales_usd)}</td>
          <td class="num">${fVal(b.gross_profit_usd)}</td>
          <td class="num" style="color:#b91c1c;">${fVal(b.opex_usd)}</td>
          <td class="num font-bold" style="color:${b.net_profit_usd >= 0 ? '#15803d' : '#b91c1c'};">${fVal(b.net_profit_usd)}</td>
          <td class="num font-bold">${b.net_margin_pct == null ? '—' : b.net_margin_pct + '%'}</td>
          <td>${fmtLiqCellHtml(b._sypNat, b._usdNat, b.cash_usd)}</td>
          <td class="num">${fVal(b.stock_usd)}</td>
        </tr>`).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد حركات فروع في الفترة المختارة</td></tr>`;

      const brFootEl = document.getElementById('an-branches-foot');
      if (brFootEl) {
        brFootEl.innerHTML = enrichedBranches.length ? `
          <tr class="an-total-row">
            <td class="font-bold">الإجمالي (${fmt(enrichedBranches.length, 0)})</td>
            <td class="num">${fVal(brTotals.sales)}</td>
            <td class="num">${fVal(brTotals.gross)}</td>
            <td class="num" style="color:#b91c1c;">${fVal(brTotals.opex)}</td>
            <td class="num" style="color:${brTotals.net >= 0 ? '#14532d' : '#b91c1c'};">${fVal(brTotals.net)}</td>
            <td class="num">${brTotals.marginPct == null ? '—' : brTotals.marginPct + '%'}</td>
            <td>${fmtLiqCellHtml(brTotals.cashSyp, brTotals.cashUsd, brTotals.cashEq)}</td>
            <td class="num">${fVal(brTotals.stock)}</td>
          </tr>` : '';
      }
      } catch (err) { toast('خطأ في عرض التحليل المالي: ' + (err?.message || err), 'error'); }
    }

    function exportAnalyticsBranchesPdf() {
      const d = cachedFinancialAnalytics;
      const brRows = d?.branches_performance || [];
      if (!d || !brRows.length) { toast('لا توجد بيانات فروع لتصديرها في هذه الفترة', 'info'); return; }
      const curr = document.getElementById('an-currency')?.value || repSharedCurrency || 'USD';
      const isSyp = curr === 'SYP';
      const r = Number(d.exchange_rate || state.settings?.exchange_rate || 15000);
      const fVal = (v) => fmtMoney(v || 0, curr, r);

      // Pure numeric cell formatter + zero detector (centered, dimmed zeros, BiDi-safe minus)
      const isZeroNum = (usdVal) => {
        const n = Number(usdVal || 0);
        return isSyp ? roundSyp(n * r) === 0 : Math.abs(n) < 0.0005;
      };
      const fCellNum = (usdVal) => {
        const n = Number(usdVal || 0);
        if (isSyp) {
          const s = roundSyp(n * r);
          return s < 0 ? `−${fmt(Math.abs(s), 0)}` : fmt(s, 0);
        }
        return n < -0.0005 ? `−${fmt(Math.abs(n), 3)}` : fmt(Math.abs(n), 3);
      };

      const enriched = brRows.map(b => {
        const hasNative = (b.cash_syp_native !== undefined && b.cash_syp_native !== null) || (b.cash_usd_native !== undefined && b.cash_usd_native !== null);
        const sypN = hasNative
          ? Number(b.cash_syp_native || 0)
          : Number((state.cashboxes || []).find(c => Number(c.branch_id) === Number(b.branch_id) && c.currency === 'SYP')?.balance || 0);
        const usdN = hasNative
          ? Number(b.cash_usd_native || 0)
          : Number((state.cashboxes || []).find(c => Number(c.branch_id) === Number(b.branch_id) && c.currency === 'USD')?.balance || 0);
        return { ...b, _sypNat: sypN, _usdNat: usdN };
      });
      const tot = enriched.reduce((acc, b) => {
        acc.sales += Number(b.net_sales_usd || 0);
        acc.gross += Number(b.gross_profit_usd || 0);
        acc.opex += Number(b.opex_usd || 0);
        acc.net += Number(b.net_profit_usd || 0);
        acc.cashEq += Number(b.cash_usd || 0);
        acc.cashSyp += Number(b._sypNat || 0);
        acc.cashUsd += Number(b._usdNat || 0);
        acc.stock += Number(b.stock_usd || 0);
        return acc;
      }, { sales: 0, gross: 0, opex: 0, net: 0, cashEq: 0, cashSyp: 0, cashUsd: 0, stock: 0 });
      const totMargin = tot.sales > 0.01 ? `${Number(((tot.net / tot.sales) * 100).toFixed(1))}%` : '—';

      const fmtPdfLiq = (sypN, usdN) => {
        const p = [];
        if (Math.abs(sypN) >= 1) p.push(`<span style="white-space:nowrap;"><bdi dir="ltr">${fmt(sypN, 0)}</bdi> ل.س</span>`);
        if (Math.abs(usdN) >= 0.001) p.push(`<span style="color:#0369a1;white-space:nowrap;"><bdi dir="ltr">$${fmt(usdN, 3)}</bdi></span>`);
        return p.length ? p.join('<br>') : '<span style="color:#94a3b8;">0</span>';
      };

      const currUnit = isSyp ? 'ل.س' : '$';
      const bodyRowsHtml = enriched.map((b, i) => {
        const zSales = isZeroNum(b.net_sales_usd);
        const zGross = isZeroNum(b.gross_profit_usd);
        const zOpex = isZeroNum(b.opex_usd);
        const zNet = isZeroNum(b.net_profit_usd);
        const zStock = isZeroNum(b.stock_usd);
        const zMargin = b.net_margin_pct == null;
        return `
        <tr>
          <td class="center" style="width:22px;"><bdi dir="ltr">${i + 1}</bdi></td>
          <td class="bold" style="text-align:right;white-space:nowrap;">${escapeHtmlText(b.branch_name || getBranchName(b.branch_id))}</td>
          <td class="ed-num-col ${zSales ? 'ed-zero-val' : 'bold'}">${fCellNum(b.net_sales_usd)}</td>
          <td class="ed-num-col ${zGross ? 'ed-zero-val' : ''}">${fCellNum(b.gross_profit_usd)}</td>
          <td class="ed-num-col ${zOpex ? 'ed-zero-val' : ''}" style="${zOpex ? '' : 'color:#b91c1c;'}">${fCellNum(b.opex_usd)}</td>
          <td class="ed-num-col ${zNet ? 'ed-zero-val' : 'bold'}" style="${zNet ? '' : `color:${Number(b.net_profit_usd || 0) >= 0 ? '#15803d' : '#b91c1c'};`}">${fCellNum(b.net_profit_usd)}</td>
          <td class="ed-num-col ${zMargin ? 'ed-zero-val' : 'bold'}">${zMargin ? '—' : b.net_margin_pct + '%'}</td>
          <td class="ed-liq-col bold">${fmtPdfLiq(b._sypNat, b._usdNat)}</td>
          <td class="ed-num-col ${zStock ? 'ed-zero-val' : ''}">${fCellNum(b.stock_usd)}</td>
        </tr>`;
      }).join('');

      const footHtml = `
        <tr class="ed-total-row">
          <td colspan="2" style="text-align:right;white-space:nowrap;">الإجمالي (${fmt(enriched.length, 0)})</td>
          <td class="ed-num-col">${fCellNum(tot.sales)}</td>
          <td class="ed-num-col">${fCellNum(tot.gross)}</td>
          <td class="ed-num-col" style="color:#b91c1c;">${fCellNum(tot.opex)}</td>
          <td class="ed-num-col" style="color:${tot.net >= 0 ? '#14532d' : '#b91c1c'};">${fCellNum(tot.net)}</td>
          <td class="ed-num-col">${totMargin}</td>
          <td class="ed-liq-col">${fmtPdfLiq(tot.cashSyp, tot.cashUsd)}</td>
          <td class="ed-num-col">${fCellNum(tot.stock)}</td>
        </tr>`;

      const customTableHtml = `
        <div style="font-size:10px;color:#475569;margin-bottom:4px;font-weight:700;">جميع المبالغ بعملة التقرير (${isSyp ? 'ل.س' : '$ USD'}) باستثناء عمود السيولة المعروض بعملته الفعلية (ل.س / $).</div>
        <table class="ed-br-perf-tbl">
          <thead>
            <tr>
              <th style="text-align:center;width:22px;">#</th>
              <th style="text-align:right;">الفرع / المركز</th>
              <th class="ed-num-col">المبيعات (${currUnit})</th>
              <th class="ed-num-col">مجمل الربح</th>
              <th class="ed-num-col">المصاريف</th>
              <th class="ed-num-col">صافي الربح</th>
              <th class="ed-num-col">الهامش</th>
              <th class="ed-liq-col">السيولة (ل.س / $)</th>
              <th class="ed-num-col">المخزون</th>
            </tr>
          </thead>
          <tbody>${bodyRowsHtml}</tbody>
          <tfoot>${footHtml}</tfoot>
        </table>`;

      const liqBoxHtml = `<div class="ed-sum-dual">
        <span><bdi dir="ltr">${fmt(tot.cashSyp, 0)}</bdi> ل.س</span>
        <span style="color:#0369a1;font-size:12px;"><bdi dir="ltr">$${fmt(tot.cashUsd, 3)}</bdi></span>
      </div>`;

      openStyledPrintPdf({
        reportTitle: `تقرير مقارنة أداء وربحية الفروع (${currUnit})`,
        metaItems: [
          { label: 'الفترة', value: `${d.periodLabel || ''} (${d.period_days || 1} يوم)` },
          { label: 'عملة التقرير', value: isSyp ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)' },
          { label: 'سعر الصرف', value: `${fmt(r, 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: 'إجمالي صافي المبيعات', value: fVal(tot.sales), num: !isSyp },
          { label: 'إجمالي مجمل الربح', value: fVal(tot.gross), num: !isSyp },
          { label: `صافي الربح • الهامش ${totMargin}`, value: fVal(tot.net), num: !isSyp, accent: true },
          { label: 'إجمالي السيولة (ل.س / $)', value: '', valueHtml: liqBoxHtml }
        ],
        customBodyHtml: customTableHtml,
        signatureLabels: ['إعداد المحاسب الرئيسي', 'اعتماد الإدارة / صاحب العمل'],
        editorial: true,
        footerNote: `إجمالي قيمة المخزون: ${fVal(tot.stock)} • تقرير مقارنة أداء الفروع — ${getCompanyName()}`
      });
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
      if (!raw) { sumWrap.classList.add('hidden'); tbody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">اختر حساباً لعرض حركته</td></tr>`; const mf = document.getElementById('rep-acc-mobile-feed'); if (mf) mf.innerHTML = `<div class="stmt-feed-empty">اختر حساباً لعرض حركته</div>`; return; }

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
      const curr = document.getElementById('rep-acc-currency')?.value || repSharedCurrency || 'USD';
      const r = d.exchange_rate || state.settings.exchange_rate || 15000;
      const fBal = (v) => Math.abs(v) < 0.0001 ? '0 (متوازن)' : `${fmtMoney(Math.abs(v), curr, r)} (${v > 0 ? 'مدين' : 'دائن'})`;
      const q = (document.getElementById('rep-acc-row-search')?.value || '').trim().toLowerCase();

      const allRows = Array.isArray(d.rows) ? d.rows : [];
      document.getElementById('rep-acc-summary').classList.remove('hidden');
      document.getElementById('rep-acc-opening').textContent = fBal(d.opening_usd);
      const drSumEl = document.getElementById('rep-acc-dr-sum');
      const crSumEl = document.getElementById('rep-acc-cr-sum');
      if (drSumEl) drSumEl.textContent = fmtMoney(d.period_debit_usd || 0, curr, r);
      if (crSumEl) crSumEl.textContent = fmtMoney(d.period_credit_usd || 0, curr, r);
      document.getElementById('rep-acc-io').innerHTML = `مدين: ${fmtMoney(d.period_debit_usd, curr, r)} • دائن: ${fmtMoney(d.period_credit_usd, curr, r)}`;
      document.getElementById('rep-acc-final').textContent = fBal(d.ending_usd);
      const heroSub = document.getElementById('rep-acc-hero-sub');
      if (heroSub) heroSub.textContent = `[${d.code || ''}] ${d.title || ''} • ${fmt(allRows.length, 0)} حركة`;
      const scopeSub = document.getElementById('rep-acc-scope-sub');
      if (scopeSub) scopeSub.textContent = `${d.periodLabel || ''} • ${d.scopeLabel || ''}`;

      const sidePills = document.getElementById('rep-acc-side-pills');
      if (sidePills) {
        const cDr = allRows.filter(x => Number(x.debit_usd || 0) > 0).length;
        const cCr = allRows.filter(x => Number(x.credit_usd || 0) > 0).length;
        const mk = (k, lbl, cnt, tone = '') => `<button type="button" class="sq-pill ${tone} ${repAccSideFilter === k ? 'is-active' : ''}" onclick="setAccountStmtSideFilter('${k}')"><span>${lbl}</span><span class="sq-pill-cnt">(${fmt(cnt, 0)})</span></button>`;
        sidePills.innerHTML = mk('all', 'الكل', allRows.length) + mk('debit', 'مدين (+)', cDr, 'tone-red') + mk('credit', 'دائن (−)', cCr);
      }

      const showBranchCol = !d.branchId;
      document.getElementById('rep-acc-th-br')?.classList.toggle('hidden', !showBranchCol);
      syncStmtSortButton('account');
      const rows = getSortedStatementRows(
        allRows.filter(row => {
          if (repAccSideFilter === 'debit' && !(Number(row.debit_usd || 0) > 0)) return false;
          if (repAccSideFilter === 'credit' && !(Number(row.credit_usd || 0) > 0)) return false;
          if (!q) return true;
          return (row.doc_no || '').toLowerCase().includes(q)
            || (row.account_name || '').toLowerCase().includes(q)
            || (row.memo || '').toLowerCase().includes(q)
            || (row.party_name || '').toLowerCase().includes(q);
        }),
        'account'
      );
      renderCappedTableRows({
        tbodyId: 'rep-acc-body',
        mobileFeedId: 'rep-acc-mobile-feed',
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
        </tr>`,
        renderCard: row => {
          const isDr = Number(row.debit_usd || 0) > 0;
          const amtTxt = isDr ? fmtMoney(row.debit_usd, curr, r) : fmtMoney(row.credit_usd, curr, r);
          const origTxt = Number(row.amount_original || 0) > 0 ? `${fmt(row.amount_original, row.currency === 'SYP' ? 0 : 3)} ${row.currency}` : '';
          const memoFull = [row.memo, row.party_name].filter(Boolean).join(' — ');
          return `<div class="sq-card ${isDr ? 'accent-red' : 'accent-green'}" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(memoFull || row.account_name || row.doc_no)}</div>
                <div class="sq-card-cat num">${escapeHtmlText(row.doc_no)} • ${formatDocDateTime(row.entry_date, row.created_at, { html: false })}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:${isDr ? '#b91c1c' : '#15803d'};">${isDr ? '+' : '−'}${sqBdi(amtTxt)}</div>
                <div class="text-xs text-muted">${isDr ? 'مدين' : 'دائن'}</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                <span class="sq-mchip">الرصيد: ${sqBdi(fBal(row.balance_usd))}</span>
                ${showBranchCol && row.branch_name ? `<span class="sq-mchip is-sky">${escapeHtmlText(row.branch_name)}</span>` : ''}
                ${origTxt ? `<span class="sq-mchip">الأصلي: ${sqBdi(origTxt)}</span>` : ''}
              </div>
            </div>
          </div>`;
        }
      });
      syncReportsSharedFilterChips();
    }

    function exportAccountStatementPdf() {
      if (!cachedAccountStmt) { toast('اختر حساباً أولاً', 'error'); return; }
      const d = cachedAccountStmt;
      const curr = document.getElementById('rep-acc-currency')?.value || repSharedCurrency || 'USD';
      const r = d.exchange_rate || 15000;
      const fBal = (v) => Math.abs(v) < 0.0001 ? '0 (متوازن)' : `${fmtMoney(Math.abs(v), curr, r)} (${v > 0 ? 'مدين' : 'دائن'})`;
      const showBranchCol = !d.branchId;
      const pdfRows = getSortedStatementRows(d.rows || [], 'account');
      const rowsHtml = pdfRows.map((row, i) => `
        <tr><td class="center num">${i + 1}</td><td class="num">${escapeHtmlText(formatDocDateTime(row.entry_date, row.created_at, { html: false }))}</td><td class="bold">${escapeHtmlText(row.doc_no)}</td>${showBranchCol ? `<td>${escapeHtmlText(row.branch_name)}</td>` : ''}<td style="text-align:right;">${escapeHtmlText(row.memo)}${row.party_name ? ' — ' + escapeHtmlText(row.party_name) : ''}</td><td class="num bold" style="color:#b91c1c;">${row.debit_usd > 0 ? fmtMoney(row.debit_usd, curr, r) : '—'}</td><td class="num bold" style="color:#15803d;">${row.credit_usd > 0 ? fmtMoney(row.credit_usd, curr, r) : '—'}</td><td class="bold">${escapeHtmlText(fBal(row.balance_usd))}</td></tr>`).join('');
      const accHeaders = showBranchCol
        ? ['#', 'التاريخ', 'المرجع', 'الفرع', 'البيان', 'مدين', 'دائن', 'الرصيد']
        : ['#', 'التاريخ', 'المرجع', 'البيان', 'مدين', 'دائن', 'الرصيد'];
      const footColspan = showBranchCol ? 5 : 4;
      const tableFootHtml = `<tr class="ed-total-row"><td colspan="${footColspan}">إجمالي حركات الفترة (${fmt(pdfRows.length, 0)} حركة)</td><td class="num">${fmtMoney(d.period_debit_usd || 0, curr, r)}</td><td class="num">${fmtMoney(d.period_credit_usd || 0, curr, r)}</td><td>${escapeHtmlText(fBal(d.ending_usd))}</td></tr>`;
      openStyledPrintPdf({
        reportTitle: `كشف حساب: [${d.code}] ${d.title}`,
        branchId: d.branchId ? Number(d.branchId) : null,
        metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }, { label: 'عملة العرض', value: curr === 'SYP' ? 'ليرة (ل.س)' : 'دولار ($)' }, { label: 'الترتيب', value: getStmtSortLabel('account') }],
        summaryBoxes: [
          { label: 'رصيد سابق', value: fBal(d.opening_usd) },
          { label: 'إجمالي المدين (+)', value: fmtMoney(d.period_debit_usd || 0, curr, r), num: curr === 'USD' },
          { label: 'إجمالي الدائن (−)', value: fmtMoney(d.period_credit_usd || 0, curr, r), num: curr === 'USD' },
          { label: 'الرصيد النهائي', value: fBal(d.ending_usd), accent: true }
        ],
        headers: accHeaders,
        rowsHtml,
        tableFootHtml,
        editorial: true,
        footerNote: 'دفتر الأستاذ المساعد — ' + getCompanyName()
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
      if (submitLocks.adjEnt) return;
      const brVal = document.getElementById('adj-ent-branch').value;
      const drId = Number(document.getElementById('adj-ent-debit').value || 0);
      const crId = Number(document.getElementById('adj-ent-credit').value || 0);
      const amt = parseFormattedNum(document.getElementById('adj-ent-amount').value);
      if (!brVal) { toast('يرجى اختيار الفرع أولاً (إلزامي)', 'error'); return; }
      if (!drId || !crId || drId === crId || amt <= 0) { toast('اختر حسابين مختلفين ومبلغاً صحيحاً', 'error'); return; }
      const adjEntPayload = {
        p_entry_date: document.getElementById('adj-ent-date').value,
        p_entry_type: document.getElementById('adj-ent-type').value,
        p_branch_id: Number(brVal), p_debit_account_id: drId, p_credit_account_id: crId,
        p_currency: document.getElementById('adj-ent-currency').value, p_amount: amt,
        p_notes: document.getElementById('adj-ent-notes').value.trim() || null
      };
      const btn = document.getElementById('btn-post-adj-ent');
      submitLocks.adjEnt = true;
      btn.disabled = true;
      let guard = null;
      try {
        guard = await guardAccountingPost('adj_ent', adjEntPayload, 'قيد التسوية');
        if (!guard) return;
        const { data, error } = await sb.rpc('rpc_post_adjusting_entry', adjEntPayload);
        if (error) { guard.handleError(error); toast('خطأ: ' + error.message, 'error'); return; }
        guard.clear();
        toast(`تم ترحيل قيد التسوية ${data?.doc_no || ''} بنجاح!`, 'success');
        document.getElementById('adj-ent-amount').value = ''; document.getElementById('adj-ent-notes').value = '';
        if (typeof broadcastSyncChange === 'function') broadcastSyncChange({ cash: true }, { branchId: Number(brVal), ledger: true });
        updateAdjustingPreview(); await refreshAllData();
      } catch (err) {
        if (guard) guard.handleError(err);
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.adjEnt = false;
        btn.disabled = false;
      }
    }

    // Cashbox Count Adjustment (تسوية الصندوق — v107.2)
    var cbadjLiveBookBalance = null;
    var cbadjLastDirection = null;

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

      if (submitLocks.cbAdj) return;
      const cbAdjPayload = {
        p_branch_id: calc.brId,
        p_currency: calc.curr,
        p_direction: calc.direction,
        p_amount: calc.amount,
        p_counter_account_id: counterId,
        p_entry_date: document.getElementById('cbadj-date')?.value || null,
        p_notes: notes,
        p_expected_book_balance: calc.mode === 'count' ? calc.bookBal : null
      };
      const btn = document.getElementById('btn-post-cbadj');
      submitLocks.cbAdj = true;
      if (btn) btn.disabled = true;
      let guard = null;
      try {
        guard = await guardAccountingPost('cb_adj', cbAdjPayload, 'تسوية الصندوق');
        if (!guard) return;
        const { data, error } = await sb.rpc('rpc_post_cashbox_adjustment', cbAdjPayload);
        if (error) { guard.handleError(error); toast('خطأ في تسوية الصندوق: ' + error.message, 'error'); return; }
        guard.clear();
        toast(`تم ترحيل تسوية الصندوق (${data?.doc_no || ''}) وتحديث الرصيد بنجاح ✓`, 'success');
        ['cbadj-actual', 'cbadj-diff-amt', 'cbadj-notes'].forEach(id => {
          const el = document.getElementById(id); if (el) el.value = '';
        });
        await refreshPartialData({ cash: true }, { branchId: calc.brId, ledger: true });
        await refreshCashboxAdjLiveBalance(true);
      } catch (err) {
        if (guard) guard.handleError(err);
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.cbAdj = false;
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

      const opnPayload = {
        p_entry_date: entryDate,
        p_branch_id: Number(brVal),
        p_target_kind: kind,
        p_party_id: partyId,
        p_account_id: accountId,
        p_balance_side: side,
        p_currency: curr,
        p_amount: amt,
        p_notes: notes
      };
      const btn = document.getElementById('btn-post-opn');
      submitLocks.opening = true;
      btn.disabled = true;
      let guard = null;
      try {
        guard = await guardAccountingPost('opening_bal', opnPayload, 'الرصيد الافتتاحي');
        if (!guard) return;
        const { data, error } = await sb.rpc('rpc_post_opening_balance', opnPayload);
        if (error) { guard.handleError(error); toast('خطأ: ' + error.message, 'error'); return; }
        guard.clear();
        toast(`تم ترحيل قيد الرصيد الافتتاحي ${data?.doc_no || ''} بنجاح!`, 'success');
        document.getElementById('opn-amount').value = '';
        if (typeof broadcastSyncChange === 'function') broadcastSyncChange({ cash: kind === 'cash' }, { branchId: Number(brVal), ledger: true });
        await refreshAllData();
      } catch (err) {
        if (guard) guard.handleError(err);
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.opening = false;
        btn.disabled = false;
      }
    }


// -------------------------------------------------------------------------
// PART 2B: FX REVALUATION, CLOSING, MANUAL JE, GENERAL JOURNAL, PARTNERS & ADMIN PDF
// -------------------------------------------------------------------------
    async function previewFxRevaluation() {
      const asOf = document.getElementById('fxr-date')?.value || getLocalIsoDate(new Date().toISOString());
      const rate = Number(document.getElementById('fxr-rate')?.value || state.settings.exchange_rate || 15000);
      const tbody = document.getElementById('fxr-preview-body');
      const mobEl = document.getElementById('fxr-mobile-feed');
      const sumBox = document.getElementById('fxr-summary');
      tbody.innerHTML = `<tr><td colspan="6" class="text-muted" style="text-align:center;">جاري احتساب فروقات الصرف...</td></tr>`;
      if (mobEl) mobEl.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:14px;">جاري احتساب فروقات الصرف...</div>`;
      const { data, error } = await sb.rpc('rpc_preview_fx_revaluation', { p_as_of_date: asOf, p_rate: rate });
      if (error) { toast('خطأ: ' + error.message, 'error'); return; }
      lastFxRevalPreview = { ...data, asOf, rate };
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

      if (mobEl) {
        mobEl.innerHTML = rows.length ? rows.map(r => {
          const d = Number(r.diff_usd || 0);
          const label = r.party_name ? r.party_name : r.account_name;
          return `<div class="sq-card ${d >= 0 ? 'accent-green' : 'accent-red'}" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(label)}</div>
                <div class="sq-card-cat">[${escapeHtmlText(r.account_code)}] • ${escapeHtmlText(r.branch_name || '')}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:${d >= 0 ? '#15803d' : '#b91c1c'};">${d >= 0 ? '+' : '−'}${sqBdi('$' + fmt(Math.abs(d), 3))}</div>
                <div class="text-xs text-muted">فرق التقييم</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                <span class="sq-mchip is-sky">ل.س: ${sqBdi(fmt(r.net_syp, 0))}</span>
                <span class="sq-mchip">دفتري: ${sqBdi('$' + fmt(r.book_usd, 3))}</span>
                <span class="sq-mchip">تقييم: ${sqBdi('$' + fmt(r.target_usd, 3))}</span>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:14px;">✅ كافة أرصدة الليرة السورية متطابقة تماماً مع سعر الصرف (${fmt(rate, 0)} ل.س)</div>`;
      }
    }

    function exportFxRevalPdf() {
      const p = lastFxRevalPreview;
      if (!p) { toast('اضغط «معاينة الفروقات الآن» أولاً', 'info'); return; }
      const rows = p.rows || [];
      if (!rows.length) { toast('لا توجد فروقات صرف مفتوحة لتصديرها', 'info'); return; }
      const net = Number(p.net_diff_usd || 0);
      const rowsHtml = rows.map((r, i) => {
        const d = Number(r.diff_usd || 0);
        const label = r.party_name ? `[${r.account_code}] ${r.party_name}` : `[${r.account_code}] ${r.account_name}`;
        return `<tr>
          <td class="center num">${i + 1}</td>
          <td>${escapeHtmlText(r.branch_name || '')}</td>
          <td class="bold" style="text-align:right;">${escapeHtmlText(label)}</td>
          <td class="num">${fmt(r.net_syp, 0)} ل.س</td>
          <td class="num">$${fmt(r.book_usd, 3)}</td>
          <td class="num">$${fmt(r.target_usd, 3)}</td>
          <td class="num bold" style="color:${d >= 0 ? '#15803d' : '#b91c1c'};">${d >= 0 ? '+' : '−'}$${fmt(Math.abs(d), 3)}</td>
        </tr>`;
      }).join('');
      const tableFootHtml = `<tr class="ed-total-row"><td colspan="6">صافي أثر إعادة التقييم (${fmt(rows.length, 0)} بنود)</td><td class="num">${net >= 0 ? '+' : '−'}$${fmt(Math.abs(net), 3)}</td></tr>`;
      openStyledPrintPdf({
        reportTitle: `تقرير معاينة إعادة تقييم الصرف (FXR)`,
        metaItems: [
          { label: 'تاريخ التقييم', value: p.asOf || '' },
          { label: 'سعر الصرف المعتمد', value: `${fmt(p.rate, 0)} ل.س` },
          { label: 'عدد البنود', value: fmt(rows.length, 0) }
        ],
        summaryBoxes: [
          { label: 'أرباح فروقات الصرف (+)', value: `+$${fmt(p.total_gain_usd || 0, 3)}`, num: true },
          { label: 'خسائر فروقات الصرف (−)', value: `−$${fmt(p.total_loss_usd || 0, 3)}`, num: true },
          { label: 'صافي الأثر ($)', value: `${net >= 0 ? '+' : '−'}$${fmt(Math.abs(net), 3)}`, num: true, accent: true }
        ],
        headers: ['#', 'الفرع', 'الحساب / الطرف', 'الرصيد الفعلي (ل.س)', 'الدفتري ($)', 'بسعر التقييم ($)', 'الفرق ($)'],
        rowsHtml,
        tableFootHtml,
        editorial: true,
        signatureLabels: ['إعداد المحاسب الرئيسي', 'اعتماد الإدارة المالية'],
        footerNote: 'كشف فروقات إعادة تقييم أرصدة الليرة السورية — ' + getCompanyName()
      });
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
    var MJE_BLOCKED_ROLES = new Set([
      'cash_usd', 'cash_syp', 'cash_in_transit',
      'inventory', 'stock_in_transit',
      'interbranch', 'sales', 'sales_return', 'cogs', 'income_summary'
    ]);
    var mjeLines = [];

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
      syncAcctFormCurrencyTabs('mje-currency', 'mje-curr-tabs');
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

      const abBtn = document.getElementById('btn-mje-autobalance');
      if (diffEl && diffBox) {
        if (sumDr === 0 && sumCr === 0) {
          diffEl.textContent = 'أدخل المبالغ';
          diffBox.className = 'je-kpi-box';
          if (abBtn) abBtn.classList.add('hidden');
        } else if (isBalanced) {
          diffEl.textContent = 'متوازن 100% ✓';
          diffBox.className = 'je-kpi-box is-ok';
          if (abBtn) abBtn.classList.add('hidden');
        } else {
          const missSide = diff > 0 ? 'ناقص بالدائن' : 'ناقص بالمدين';
          diffEl.innerHTML = `${missSide}: ${fmtAmtHtml(absDiff, curr, dec)}`;
          diffBox.className = 'je-kpi-box is-err';
          if (abBtn) abBtn.classList.remove('hidden');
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


    function autoBalanceManualJournal() {
      const calc = recalcManualJournalState();
      const absDiff = Math.abs(calc.diff);
      if (absDiff <= calc.tol) { toast('القيد متوازن بالفعل ✓', 'info'); return; }
      const needCredit = calc.diff > 0;
      const formatted = formatNumForInput(absDiff, calc.dec);
      // Prefer an existing line that has 0 in both debit & credit
      let targetIdx = mjeLines.findIndex(l => parseFormattedNum(l.debit) === 0 && parseFormattedNum(l.credit) === 0);
      if (targetIdx === -1) {
        mjeLines.push(createBlankMjeLine());
        targetIdx = mjeLines.length - 1;
      }
      mjeLines[targetIdx].debit = needCredit ? '' : formatted;
      mjeLines[targetIdx].credit = needCredit ? formatted : '';
      renderMjeLines();
      toast(`تمت تعبئة الفرق (${formatted}) في السطر #${targetIdx + 1} (${needCredit ? 'دائن' : 'مدين'}) — اختر الحساب المقابل ثم رحّل`, 'success');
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
        <tr class="ed-total-row">
          <td colspan="4" style="text-align:right;">إجمالي سند القيد (مسودة)</td>
          <td class="num" style="color:#991b1b;">${escapeHtmlText(fmtVal(payload.total))}</td>
          <td class="num" style="color:#166534;">${escapeHtmlText(fmtVal(payload.total))}</td>
        </tr>`;

      openStyledPrintPdf({
        reportTitle: 'سند قيد محاسبي (معاينة قبل الترحيل)',
        editorial: true,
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

      if (submitLocks.mje) return;
      const mjePayload = {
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
      };
      const btn = document.getElementById('btn-post-mje');
      submitLocks.mje = true;
      if (btn) btn.disabled = true;
      let guard = null;
      try {
        guard = await guardAccountingPost('manual_je', mjePayload, 'سند القيد المحاسبي');
        if (!guard) return;
        const { data, error } = await sb.rpc('rpc_post_manual_journal_entry', mjePayload);
        if (error) { guard.handleError(error); toast('خطأ في ترحيل القيد: ' + error.message, 'error'); return; }
        guard.clear();
        const ibTxt = data?.auto_interbranch_used ? ' (مع توسيط تلقائي لجاري الفروع 11900)' : '';
        toast(`تم ترحيل سند القيد ${data?.doc_no || ''} بنجاح!${ibTxt}`, 'success');
        resetManualJournalForm();
        invalidateScreenCaches('all');
        await refreshPartialData({ cash: true }, { branchId: payload.default_branch_id, ledger: true });
        ensurePartyBalancesFresh(true);
      } catch (err) {
        if (guard) guard.handleError(err);
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.mje = false;
        if (btn) btn.disabled = false;
      }
    }

    // General Journal Viewer (v107.1 — Expandable Classic Cards + KPIs + Search + A4 PDF)
    var JE_SOURCE_META = {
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
    var jeHideReversed = false;
    var jeExpandedIds = new Set();
    var jeAllExpanded = false;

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

    // v140: Prefer exact original SYP amount on SYP lines to avoid 1-SYP USD->SYP roundtrip drift (e.g. 100,000 -> 99,999)
    function getJeLineSypAmount(l, usdVal, rateOverride = null) {
      const u = Number(usdVal || 0);
      if (u <= 0) return 0;
      if (l && l.currency === 'SYP' && Number(l.amount_original || 0) > 0) {
        return Number(l.amount_original);
      }
      const rate = Math.max(1, Number(rateOverride || state.settings?.exchange_rate || 15000));
      return u * rate;
    }

    function fmtJeLineAmtHtml(l, usdVal, curr, rateOverride = null) {
      if (curr === 'SYP') return fmtSypHtml(Math.round(getJeLineSypAmount(l, usdVal, rateOverride)), 0);
      return fmtUsdHtml(Number(usdVal || 0), 3);
    }

    function fmtJeLineAmtText(l, usdVal, curr, rateOverride = null) {
      if (curr === 'SYP') return fmtSypText(Math.round(getJeLineSypAmount(l, usdVal, rateOverride)), 0);
      const v = Number(usdVal || 0);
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
      syncJournalSourcePillsUI();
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
          sumDrSyp += getJeLineSypAmount(l, d, er);
          sumCrSyp += getJeLineSypAmount(l, c, er);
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
          const valHtml = fmtJeLineAmtHtml(l, usdAmt, curr, er);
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
                  <span class="je-acc-link" title="اضغط لفتح كشف حركة هذا الحساب (الأستاذ)" onclick="event.stopPropagation();openAccountStatementPanel(${Number(l.account_id || (state.accounts || []).find(a => a.code === l.account_code)?.id || 0)})">${escapeHtmlText(l.account_name)}</span>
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
        const entryDrSyp = drLines.reduce((s, l) => s + getJeLineSypAmount(l, l.debit_usd, er), 0);
        const entryTotalHtml = curr === 'SYP'
          ? fmtSypHtml(Math.round(entryDrSyp), 0)
          : fmtJeAmt(je.total_usd, curr, er);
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
                <span class="je-total-amt">${entryTotalHtml}</span>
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
          totDrSyp += getJeLineSypAmount(l, dUsd, er);
          totCrSyp += getJeLineSypAmount(l, cUsd, er);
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
              <td class="num bold" style="color:#991b1b;">${dUsd > 0 ? escapeHtmlText(fmtJeLineAmtText(l, dUsd, curr, er)) : '—'}</td>
              <td class="num bold" style="color:#166534;">${cUsd > 0 ? escapeHtmlText(fmtJeLineAmtText(l, cUsd, curr, er)) : '—'}</td>
            </tr>`);
        });
      });

      const totDrDisp = curr === 'SYP' ? fmtSypText(Math.round(totDrSyp), 0) : `$${fmt(totDrUsd, 3)}`;
      const totCrDisp = curr === 'SYP' ? fmtSypText(Math.round(totCrSyp), 0) : `$${fmt(totCrUsd, 3)}`;
      const isBalanced = Math.abs(totDrUsd - totCrUsd) < 0.01;

      rows.push(`
        <tr class="ed-total-row">
          <td colspan="3" style="text-align:right;">إجمالي دفتر اليومية (${fmt(list.length, 0)} قيد)</td>
          <td class="num" style="color:#991b1b;">${escapeHtmlText(totDrDisp)}</td>
          <td class="num" style="color:#166534;">${escapeHtmlText(totCrDisp)}</td>
        </tr>`);

      openStyledPrintPdf({
        reportTitle: 'دفتر اليومية العام',
        editorial: true,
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

      let totDrUsd = 0, totCrUsd = 0, totDrSyp = 0, totCrSyp = 0;
      const rowsHtml = ordered.map((l, idx) => {
        const isDr = Number(l.debit_usd || 0) > 0;
        const dUsd = Number(l.debit_usd || 0);
        const cUsd = Number(l.credit_usd || 0);
        totDrUsd += dUsd;
        totCrUsd += cUsd;
        totDrSyp += getJeLineSypAmount(l, dUsd, er);
        totCrSyp += getJeLineSypAmount(l, cUsd, er);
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
            <td class="num bold" style="color:#991b1b;">${dUsd > 0 ? escapeHtmlText(fmtJeLineAmtText(l, dUsd, curr, er)) : '—'}</td>
            <td class="num bold" style="color:#166534;">${cUsd > 0 ? escapeHtmlText(fmtJeLineAmtText(l, cUsd, curr, er)) : '—'}</td>
          </tr>`;
      }).join('') + `
        <tr class="ed-total-row">
          <td colspan="5" style="text-align:right;">إجمالي سند القيد</td>
          <td class="num" style="color:#991b1b;">${escapeHtmlText(curr === 'SYP' ? fmtSypText(Math.round(totDrSyp), 0) : fmtJeAmtText(totDrUsd, curr, er))}</td>
          <td class="num" style="color:#166534;">${escapeHtmlText(curr === 'SYP' ? fmtSypText(Math.round(totCrSyp), 0) : fmtJeAmtText(totCrUsd, curr, er))}</td>
        </tr>`;

      openStyledPrintPdf({
        reportTitle: `سند قيد محاسبي — ${je.doc_no}`,
        editorial: true,
        metaItems: [
          { label: 'رقم القيد', value: je.doc_no },
          { label: 'تاريخ القيد', value: je.entry_date || '-' },
          { label: 'نوع المصدر', value: meta.label },
          { label: 'الحالة', value: je.status === 'reversed' ? 'معكوس (ملغى)' : 'مرحّل ومعتمد' },
          { label: 'سعر الصرف', value: fmtSypText(er, 0) },
          { label: 'عملة العرض', value: curr === 'SYP' ? 'ليرة سورية' : 'دولار ($)' }
        ],
        summaryBoxes: [
          { label: 'إجمالي المدين', value: curr === 'SYP' ? fmtSypText(Math.round(totDrSyp), 0) : fmtJeAmtText(totDrUsd, curr, er), num: curr === 'USD' },
          { label: 'إجمالي الدائن', value: curr === 'SYP' ? fmtSypText(Math.round(totCrSyp), 0) : fmtJeAmtText(totCrUsd, curr, er), num: curr === 'USD' },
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
    // =========================================================================
    // v185: PARTNERS & PROFIT DISTRIBUTION ENGINE (Phase 3 — Dual Currency + Mobile + Editorial A4)
    // =========================================================================
    var prtDisplayCurr = 'USD'; // 'USD' | 'SYP'
    var prtTxStatusFilter = 'all'; // 'all' | 'posted' | 'reversed'

    function getPartnersRate() {
      return Math.max(1, Number(cachedPartnersData?.exchange_rate || state.settings?.exchange_rate || 15000));
    }

    function fmtPrtMoney(usdVal, signed = false) {
      const n = Number(usdVal || 0);
      const r = getPartnersRate();
      if (prtDisplayCurr === 'SYP') {
        const s = roundSyp(n * r);
        if (signed && s > 0) return `+${fmt(s, 0)} ل.س`;
        return `${s < 0 ? '−' : ''}${fmt(Math.abs(s), 0)} ل.س`;
      }
      if (signed && n > 0.0005) return `+$${fmt(n, 3)}`;
      return `${n < -0.0005 ? '−' : ''}$${fmt(Math.abs(n), 3)}`;
    }

    function setPartnersDisplayCurrency(curr) {
      prtDisplayCurr = curr === 'SYP' ? 'SYP' : 'USD';
      document.querySelectorAll('#prt-display-curr-bar [data-prt-curr]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.prtCurr === prtDisplayCurr);
      });
      if (cachedPartnersData) renderPartnersDashboard();
    }

    function toggleAddPartnerCard(forceShow = null) {
      const card = document.getElementById('prt-add-partner-card');
      if (!card) return;
      card.dataset.userToggled = '1';
      const show = forceShow === null ? card.classList.contains('hidden') : Boolean(forceShow);
      card.classList.toggle('hidden', !show);
      if (show) {
        try { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch {}
        setTimeout(() => document.getElementById('prt-new-name')?.focus(), 120);
      }
    }

    function openPartnerQuickTx(partnerId, txType = 'draw_current') {
      const pill = document.getElementById('pill-prt-tx');
      switchPartnerTab('prt-tab-tx', pill);
      const sel = document.getElementById('prt-tx-partner');
      if (sel && partnerId && [...sel.options].some(o => o.value === String(partnerId))) {
        sel.value = String(partnerId);
      }
      setPartnerTxTypeTap(txType);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setPartnerTxTypeTap(txType) {
      const el = document.getElementById('prt-tx-type');
      if (el) el.value = txType;
      document.querySelectorAll('#prt-tx-type-tabs [data-ptx]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.ptx === txType);
      });
      updatePartnerTxPreview();
    }

    function setPartnerDistTypeTap(dtype) {
      const el = document.getElementById('prt-dist-type');
      if (el) el.value = dtype;
      document.querySelectorAll('#prt-dist-type-tabs [data-dtype]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.dtype === dtype);
      });
      onPartnerDistTypeChange();
    }

    function setPartnerTxStatusFilter(st) {
      prtTxStatusFilter = ['all', 'posted', 'reversed'].includes(st) ? st : 'all';
      renderPartnerTxHistoryUI();
    }

    function switchPartnerTab(tabId, btn) {
      document.querySelectorAll('#sec-partners .sub-pill').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('#sec-partners .prt-sub-tab').forEach(t => t.classList.add('hidden'));
      if (btn) btn.classList.add('active');
      document.getElementById(tabId)?.classList.remove('hidden');
      if (tabId === 'prt-tab-dist') {
        syncPartnerDistTabsUI();
        onPartnerDistTypeChange();
      }
      if (tabId === 'prt-tab-tx') {
        syncAcctFormCurrencyTabs('prt-tx-currency', 'prt-tx-curr-tabs');
        const curType = document.getElementById('prt-tx-type')?.value || 'draw_current';
        document.querySelectorAll('#prt-tx-type-tabs [data-ptx]').forEach(b => b.classList.toggle('is-active', b.dataset.ptx === curType));
        updatePartnerTxPreview();
        renderPartnerTxHistoryUI();
      }
    }

    function syncPartnerDistTabsUI() {
      const curD = document.getElementById('prt-dist-type')?.value || 'profit_distribution';
      document.querySelectorAll('#prt-dist-type-tabs [data-dtype]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.dtype === curD);
      });
    }

    async function fetchPartnersDashboard() {
      if (userProfile?.role !== 'admin') return;
      const { data, error } = await sb.rpc('rpc_get_partners_dashboard');
      if (error) { toast('خطأ في تحميل بيانات الشركاء: ' + error.message, 'error'); return; }
      cachedPartnersData = data;
      renderPartnersDashboard();
    }

    function renderPartnerTxHistoryUI() {
      const tbody = document.getElementById('prt-txs-history-body');
      const mobEl = document.getElementById('prt-txs-mobile-feed');
      const pillsEl = document.getElementById('prt-tx-status-pills');
      if (!cachedPartnersData) return;
      const allTxs = Array.isArray(cachedPartnersData.partner_txs) ? cachedPartnersData.partner_txs : [];
      const q = (document.getElementById('prt-tx-search')?.value || '').trim().toLowerCase();

      if (pillsEl) {
        const cPosted = allTxs.filter(t => t.status !== 'reversed').length;
        const cRev = allTxs.length - cPosted;
        const mk = (k, lbl, cnt, tone = '') => `<button type="button" class="sq-pill ${tone} ${prtTxStatusFilter === k ? 'is-active' : ''}" onclick="setPartnerTxStatusFilter('${k}')"><span>${lbl}</span><span class="sq-pill-cnt">(${fmt(cnt, 0)})</span></button>`;
        pillsEl.innerHTML = mk('all', 'الكل', allTxs.length) + mk('posted', 'مرحّل', cPosted) + (cRev > 0 ? mk('reversed', 'ملغى عكسياً', cRev, 'tone-red') : '');
      }

      const filtered = allTxs.filter(t => {
        const isRev = t.status === 'reversed';
        if (prtTxStatusFilter === 'posted' && isRev) return false;
        if (prtTxStatusFilter === 'reversed' && !isRev) return false;
        if (!q) return true;
        return String(t.doc_no || '').toLowerCase().includes(q)
          || String(t.description || '').toLowerCase().includes(q)
          || String(t.entry_date || '').toLowerCase().includes(q);
      });

      if (tbody) {
        tbody.innerHTML = filtered.map(t => {
          const isRev = t.status === 'reversed';
          return `
            <tr style="${isRev ? 'opacity:0.6;' : ''}">
              <td class="num font-bold">${escapeHtmlText(t.doc_no)}</td>
              <td class="num text-xs">${escapeHtmlText(t.entry_date)}</td>
              <td class="text-xs">${escapeHtmlText(t.description)}</td>
              <td class="num font-bold">${fmtPrtMoney(t.amount_usd)}</td>
              <td>${isRev ? '<span class="badge badge-danger">ملغى عكسياً</span>' : '<span class="badge badge-success">مرحّل</span>'}</td>
              <td>${isRev ? '—' : `<button type="button" class="btn-danger btn-sm" onclick="reversePartnerTx(${t.entry_id}, '${escapeHtmlText(t.doc_no)}', '${escapeHtmlText(t.entry_date)}')">${uiIcon('undo')} إلغاء عكسي</button>`}</td>
            </tr>`;
        }).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حركات مطابقة</td></tr>`;
      }

      if (mobEl) {
        mobEl.innerHTML = filtered.length ? filtered.map(t => {
          const isRev = t.status === 'reversed';
          return `<div class="sq-card ${isRev ? 'accent-red' : 'accent-green'}" style="cursor:default;${isRev ? 'opacity:0.72;' : ''}">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(t.description || t.doc_no)}</div>
                <div class="sq-card-cat num">${escapeHtmlText(t.doc_no)} • ${escapeHtmlText(t.entry_date)}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val">${sqBdi(fmtPrtMoney(t.amount_usd))}</div>
                <div class="text-xs">${isRev ? '<span class="badge badge-danger">ملغى</span>' : '<span class="badge badge-success">مرحّل</span>'}</div>
              </div>
            </div>
            ${!isRev ? `<div class="sq-card-row2">
              <div class="acc-card-acts">
                <button type="button" class="btn-danger btn-sm" onclick="reversePartnerTx(${t.entry_id}, '${escapeHtmlText(t.doc_no)}', '${escapeHtmlText(t.entry_date)}')">${uiIcon('undo')} إلغاء عكسي</button>
              </div>
            </div>` : ''}
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حركات مطابقة</div>`;
      }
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
      const activeCnt = partners.filter(p => p.is_active).length;

      document.querySelectorAll('#prt-display-curr-bar [data-prt-curr]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.prtCurr === prtDisplayCurr);
      });

      const heroCard = document.getElementById('prt-hero-card');
      if (heroCard) heroCard.classList.toggle('is-loss', ret33 < -0.0005);
      document.getElementById('prt-sum-31000').textContent = fmtPrtMoney(cap31);
      const el33 = document.getElementById('prt-sum-33000');
      el33.textContent = fmtPrtMoney(ret33);
      const elUnc = document.getElementById('prt-sum-unclosed');
      elUnc.textContent = fmtPrtMoney(unclosed);
      document.getElementById('prt-sum-cash').textContent = fmtPrtMoney(cashUsd);
      const heroSub = document.getElementById('prt-hero-sub');
      if (heroSub) {
        heroSub.textContent = `${fmt(activeCnt, 0)} شركاء فعالين (${fmt(shareSum, 1)}%) • صرف: ${fmt(getPartnersRate(), 0)} ل.س`;
      }

      // Pending FXR warning
      const fxAlert = document.getElementById('prt-fx-alert');
      if (Math.abs(pendFx) >= 0.05) {
        fxAlert.classList.remove('hidden');
        document.getElementById('prt-fx-alert-text').innerHTML = `⚠️ يوجد فرق إعادة تقييم غير مرحّل على أرصدة الليرة السورية (<strong class="num">${fmtPrtMoney(pendFx, true)}</strong>) — يُنصح بتشغيل إعادة التقييم قبل إقفال الفترة وتوزيع الأرباح.`;
      } else {
        fxAlert.classList.add('hidden');
      }

      // Share sum badge
      const badge = document.getElementById('prt-share-sum-badge');
      const isSumOk = partners.length > 0 && Math.abs(shareSum - 100) <= 0.001;
      badge.textContent = `مجموع النسب الفعّالة: ${fmt(shareSum, 2)}% ${isSumOk ? '✓' : '⚠️'}`;
      badge.className = isSumOk ? 'badge badge-success' : 'badge badge-danger';

      // Auto-collapse Add Partner form once partners exist (still openable with 1 tap)
      const addCard = document.getElementById('prt-add-partner-card');
      if (addCard && partners.length > 0 && !addCard.dataset.userToggled) {
        addCard.classList.add('hidden');
      }

      const totCap = partners.reduce((s, p) => s + Number(p.capital_usd || 0), 0);
      const totCur = partners.reduce((s, p) => s + Number(p.current_usd || 0), 0);
      const totEq = partners.reduce((s, p) => s + Number(p.total_equity_usd || 0), 0);
      const totOpen = partners.filter(p => p.is_active).reduce((s, p) => s + Number(p.est_unclosed_share_usd || 0), 0);

      // Partners Mobile Cards
      const mobPrt = document.getElementById('prt-mobile-feed');
      if (mobPrt) {
        if (partners.length) {
          mobPrt.innerHTML = partners.map(p => {
            const curUsd = Number(p.current_usd || 0);
            const curLbl = Math.abs(curUsd) < 0.01 ? 'متوازن' : (curUsd > 0 ? 'له' : 'عليه');
            const eqUsd = Number(p.total_equity_usd || 0);
            const openSh = Number(p.est_unclosed_share_usd || 0);
            const pctBar = Math.max(0, Math.min(100, Number(p.share_pct || 0)));
            return `<div class="sq-card ${p.is_active ? (eqUsd < 0 ? 'accent-red' : 'accent-green') : ''}" style="cursor:default;${p.is_active ? '' : 'opacity:0.62;'}">
              <div class="sq-card-row1">
                <div>
                  <div class="sq-card-title">${escapeHtmlText(p.name)} ${p.is_active ? '' : '<span class="badge badge-gray">موقوف</span>'}</div>
                  <div class="sq-card-cat">النسبة: <strong class="num">${fmt(p.share_pct, 2)}%</strong>${p.phone ? ` • ${escapeHtmlText(p.phone)}` : ''}</div>
                </div>
                <div class="sq-card-primary">
                  <div class="sq-card-val" style="color:${eqUsd < 0 ? '#b91c1c' : '#0f5250'};">${sqBdi(fmtPrtMoney(eqUsd))}</div>
                  <div class="text-xs text-muted">إجمالي الحقوق</div>
                </div>
              </div>
              <div class="prt-share-bar"><div class="prt-share-fill" style="width:${pctBar}%;"></div></div>
              <div class="sq-card-row2" style="margin-top:7px;">
                <div class="sq-metric-chips">
                  <span class="sq-mchip">رأس المال: ${sqBdi(fmtPrtMoney(p.capital_usd))}</span>
                  <span class="sq-mchip ${curUsd >= 0 ? 'is-green' : 'is-red'}">الجاري: ${sqBdi(fmtPrtMoney(Math.abs(curUsd)))} (${curLbl})</span>
                  ${p.is_active ? `<span class="sq-mchip is-sky">نصيبه المفتوح: ${sqBdi(fmtPrtMoney(openSh))}</span>` : ''}
                </div>
                <div class="acc-card-acts">
                  <button type="button" class="btn-outline btn-sm" onclick="openPartnerAccountLedger(${p.current_account_id})">${uiIcon('book')} الجاري</button>
                  <button type="button" class="btn-outline btn-sm" onclick="openPartnerAccountLedger(${p.capital_account_id})">${uiIcon('landmark')} رأس المال</button>
                  ${p.is_active ? `<button type="button" class="btn-secondary btn-sm" onclick="openPartnerQuickTx(${p.id}, 'draw_current')">سحب / إيداع</button>` : ''}
                </div>
              </div>
            </div>`;
          }).join('');
        } else {
          mobPrt.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا يوجد شركاء مسجّلون بعد — افتح بطاقة كل شريك من النموذج أدناه</div>`;
        }
      }

      // Partners Desktop Table
      document.getElementById('prt-list-body').innerHTML = partners.map(p => {
        const curUsd = Number(p.current_usd || 0);
        const curLbl = Math.abs(curUsd) < 0.01 ? 'متوازن' : (curUsd > 0 ? 'له (مستحق)' : 'عليه (مسحوبات)');
        const curColor = curUsd >= 0 ? '#15803d' : '#b91c1c';
        const stBadge = p.is_active ? '' : ' <span class="badge badge-gray">موقوف</span>';
        return `
          <tr style="${p.is_active ? '' : 'opacity:0.6;'}">
            <td><div class="td-stack"><div class="font-bold td-stack-inline">${escapeHtmlText(p.name)}${stBadge}</div>${p.phone ? `<div class="td-phone-line">📞 ${escapeHtmlText(p.phone)}</div>` : ''}</div></td>
            <td class="num font-bold">${fmt(p.share_pct, 2)}%</td>
            <td class="num font-bold"><div class="td-stack"><span>${fmtPrtMoney(p.capital_usd)}</span><span class="text-xs text-muted">[${p.capital_code}]</span></div></td>
            <td class="num font-bold" style="color:${curColor};"><div class="td-stack"><span>${fmtPrtMoney(Math.abs(curUsd))}</span><span class="text-xs text-muted" style="direction:rtl;">[${p.current_code}] ${curLbl}</span></div></td>
            <td class="num font-bold" style="color:${Number(p.total_equity_usd) < 0 ? '#b91c1c' : 'var(--primary-dark)'};">${fmtPrtMoney(p.total_equity_usd)}</td>
            <td class="num">${p.is_active ? fmtPrtMoney(p.est_unclosed_share_usd) : '—'}</td>
            <td>
              <div class="flex gap-1 flex-wrap">
                <button type="button" class="btn-outline btn-sm" onclick="openPartnerAccountLedger(${p.current_account_id})">${uiIcon('book')} الجاري</button>
                <button type="button" class="btn-outline btn-sm" onclick="openPartnerAccountLedger(${p.capital_account_id})">${uiIcon('landmark')} رأس المال</button>
                ${p.is_active ? `<button type="button" class="btn-secondary btn-sm" onclick="openPartnerQuickTx(${p.id}, 'draw_current')">سحب / إيداع</button>` : ''}
              </div>
            </td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا يوجد شركاء مسجّلون بعد — أضف بطاقة كل شريك من النموذج أدناه</td></tr>`;

      const footEl = document.getElementById('prt-list-foot');
      if (footEl) {
        footEl.innerHTML = partners.length ? `
          <tr class="an-total-row">
            <td>الإجمالي (${fmt(partners.length, 0)})</td>
            <td class="num">${fmt(shareSum, 2)}%</td>
            <td class="num">${fmtPrtMoney(totCap)}</td>
            <td class="num" style="color:${totCur >= 0 ? '#14532d' : '#b91c1c'};">${fmtPrtMoney(totCur)}</td>
            <td class="num">${fmtPrtMoney(totEq)}</td>
            <td class="num">${fmtPrtMoney(totOpen)}</td>
            <td>—</td>
          </tr>` : '';
      }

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

      // Render Partner Cash Transactions History (Mobile + Desktop)
      renderPartnerTxHistoryUI();

      // Render Distributions History (Mobile + Desktop + Individual PDF)
      const distLabels = {
        profit_distribution: '<span class="badge badge-success">توزيع أرباح</span>',
        loss_allocation: '<span class="badge badge-danger">توزيع خسائر</span>',
        capital_allocation: '<span class="badge badge-info">توزيع رأس مال</span>'
      };
      const distList = d.distributions || [];
      document.getElementById('prt-dists-history-body').innerHTML = distList.map(x => {
        const isRev = x.status === 'reversed';
        const allocText = (x.allocations || []).map(a => `${escapeHtmlText(a.name)}: <strong>${fmtPrtMoney(a.amount_usd)}</strong> (${fmt(a.share_pct, 2)}%)`).join(' • ');
        return `
          <tr style="${isRev ? 'opacity:0.6;' : ''}">
            <td class="num font-bold">${escapeHtmlText(x.doc_no)}</td>
            <td class="num text-xs">${x.dist_date}</td>
            <td>${distLabels[x.dist_type] || x.dist_type}</td>
            <td class="num font-bold">${fmtPrtMoney(x.total_amount_usd)}</td>
            <td class="text-xs">${allocText}${x.notes ? `<div class="text-muted">${escapeHtmlText(x.notes)}</div>` : ''}</td>
            <td>${isRev ? `<span class="badge badge-danger">ملغى عكسياً</span>` : `<span class="badge badge-success">مرحّل</span>`}</td>
            <td>
              <div class="flex items-center gap-1 flex-wrap">
                <button type="button" class="btn-outline btn-sm" onclick="exportSinglePartnerDistPdf(${x.id})">${uiIcon('pdf')} PDF</button>
                ${isRev ? '' : `<button type="button" class="btn-danger btn-sm" onclick="reversePartnerDistribution(${x.id}, '${escapeHtmlText(x.doc_no)}', '${escapeHtmlText(x.dist_date)}')">${uiIcon('undo')} عكس</button>`}
              </div>
            </td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد توزيعات مسجّلة بعد</td></tr>`;

      const mobDists = document.getElementById('prt-dists-mobile-feed');
      if (mobDists) {
        mobDists.innerHTML = distList.length ? distList.map(x => {
          const isRev = x.status === 'reversed';
          const chips = (x.allocations || []).map(a => `<span class="sq-mchip">${escapeHtmlText(a.name)}: ${sqBdi(fmtPrtMoney(a.amount_usd))} (${fmt(a.share_pct, 1)}%)</span>`).join('');
          return `<div class="sq-card ${isRev ? 'accent-red' : 'accent-green'}" style="cursor:default;${isRev ? 'opacity:0.72;' : ''}">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(x.doc_no)} ${distLabels[x.dist_type] || ''}</div>
                <div class="sq-card-cat num">${escapeHtmlText(x.dist_date)}${x.notes ? ' • ' + escapeHtmlText(x.notes) : ''}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val">${sqBdi(fmtPrtMoney(x.total_amount_usd))}</div>
                <div class="text-xs">${isRev ? '<span class="badge badge-danger">ملغى</span>' : '<span class="badge badge-success">مرحّل</span>'}</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">${chips}</div>
              <div class="acc-card-acts">
                <button type="button" class="btn-outline btn-sm" onclick="exportSinglePartnerDistPdf(${x.id})">${uiIcon('pdf')} سند التوزيع PDF</button>
                ${isRev ? '' : `<button type="button" class="btn-danger btn-sm" onclick="reversePartnerDistribution(${x.id}, '${escapeHtmlText(x.doc_no)}', '${escapeHtmlText(x.dist_date)}')">${uiIcon('undo')} إلغاء عكسي</button>`}
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد توزيعات مسجّلة بعد</div>`;
      }

      // Render Share Change History (Mobile + Desktop)
      const fmtSnap = (arr) => (arr || []).map(s => `${escapeHtmlText(s.name)} (${fmt(s.share_pct, 2)}%${s.is_active ? '' : ' موقوف'})`).join(' • ') || '—';
      const shList = d.share_history || [];
      document.getElementById('prt-share-history-body').innerHTML = shList.map(h => `
        <tr>
          <td class="num text-xs">${formatStmtDateTime(h.changed_at)}</td>
          <td class="text-xs">${fmtSnap(h.old_snapshot)}</td>
          <td class="text-xs font-bold">${fmtSnap(h.new_snapshot)}</td>
          <td class="text-xs">${escapeHtmlText(h.reason || '—')}</td>
        </tr>`).join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لم يتم تعديل نسب الشراكة بعد</td></tr>`;

      const mobSh = document.getElementById('prt-share-history-mobile');
      if (mobSh) {
        mobSh.innerHTML = shList.length ? shList.map(h => `
          <div class="sq-card accent-sky" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(h.reason || 'تعديل نسب الشراكة')}</div>
                <div class="sq-card-cat num">${formatStmtDateTime(h.changed_at)}</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="text-xs text-muted">السابق: ${fmtSnap(h.old_snapshot)}</div>
              <div class="text-xs font-bold" style="color:var(--primary-dark);margin-top:2px;">الجديد: ${fmtSnap(h.new_snapshot)}</div>
            </div>
          </div>`).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:14px;">لم يتم تعديل نسب الشراكة بعد</div>`;
      }

      syncPartnerDistTabsUI();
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

      // Live partner balance hint
      const pid = Number(document.getElementById('prt-tx-partner')?.value || 0);
      const pObj = (cachedPartnersData?.partners || []).find(p => Number(p.id) === pid);
      const pBalEl = document.getElementById('prt-tx-partner-bal');
      if (pBalEl) {
        if (pObj) {
          const c = Number(pObj.current_usd || 0);
          const dir = Math.abs(c) < 0.01 ? 'خالص' : (c > 0 ? 'له' : 'عليه');
          pBalEl.innerHTML = `الجاري: ${sqBdi(fmtPrtMoney(Math.abs(c)))} (${dir}) • رأس المال: ${sqBdi(fmtPrtMoney(pObj.capital_usd))}`;
        } else {
          pBalEl.textContent = 'اختر شريكاً';
        }
      }

      // Live selected cashbox balance hint
      const brId = Number(document.getElementById('prt-tx-branch')?.value || 0);
      const cbBalEl = document.getElementById('prt-tx-cashbox-bal');
      if (cbBalEl) {
        if (brId) {
          const b = getCashboxBalancesForBranch(brId);
          cbBalEl.innerHTML = `${sqBdi(fmt(b.syp, 0))} ل.س &nbsp;•&nbsp; ${sqBdi('$' + fmt(b.usd, 3))}`;
        } else {
          cbBalEl.textContent = 'اختر الصندوق';
        }
      }
    }

    async function submitPartnerTransaction() {
      if (submitLocks.partnerTx) return;
      const pid = Number(document.getElementById('prt-tx-partner').value || 0);
      const brId = Number(document.getElementById('prt-tx-branch').value || 0);
      const amt = parseFormattedNum(document.getElementById('prt-tx-amount').value);
      if (!pid || !brId || amt <= 0) { toast('اختر الشريك والصندوق وأدخل مبلغاً صحيحاً', 'error'); return; }
      const prtPayload = {
        p_partner_id: pid,
        p_tx_type: document.getElementById('prt-tx-type').value,
        p_branch_id: brId,
        p_currency: document.getElementById('prt-tx-currency').value,
        p_amount: amt,
        p_notes: document.getElementById('prt-tx-notes').value.trim() || null,
        p_tx_date: document.getElementById('prt-tx-date').value || getLocalIsoDate(new Date().toISOString())
      };
      const btn = document.getElementById('btn-post-prt-tx');
      submitLocks.partnerTx = true;
      btn.disabled = true;
      let guard = null;
      try {
        guard = await guardAccountingPost('partner_tx', prtPayload, 'حركة الشريك');
        if (!guard) return;
        const { data, error } = await sb.rpc('rpc_post_partner_transaction', prtPayload);
        if (error) { guard.handleError(error); toast('خطأ: ' + error.message, 'error'); return; }
        guard.clear();
        toast(`تم ترحيل قيد حركة الشريك (${data.journal_doc_no} — $${fmt(data.amount_usd, 3)}) بنجاح!`, 'success');
        document.getElementById('prt-tx-amount').value = '';
        document.getElementById('prt-tx-notes').value = '';
        updatePartnerTxPreview();
        await refreshPartialData({ cash: true }, { branchId: brId, ledger: true });
        fetchPartnersDashboard();
      } catch (err) {
        if (guard) guard.handleError(err);
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        submitLocks.partnerTx = false;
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
      valEl.textContent = fmtPrtMoney(avail);
      valEl.style.color = avail >= 0 ? '#14532d' : '#b91c1c';
      document.getElementById('prt-dist-cash-val').textContent = fmtPrtMoney(cashUsd);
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
      const tfoot = document.getElementById('prt-dist-preview-foot');
      const mobEl = document.getElementById('prt-dist-preview-mobile');
      const warnBox = document.getElementById('prt-dist-liq-warn');
      if (!tbody || !cachedPartnersData) return;
      const dtype = document.getElementById('prt-dist-type').value;
      const amt = parseFormattedNum(document.getElementById('prt-dist-amount').value);
      const activePartners = (cachedPartnersData.partners || []).filter(p => p.is_active && Number(p.share_pct) > 0);
      const cashUsd = Number(cachedPartnersData.total_cash_usd || 0);
      const ret33 = Number(cachedPartnersData.retained_earnings_33000_usd || 0);

      if (dtype === 'profit_distribution' && ret33 > 0 && amt > cashUsd + 0.01) {
        warnBox.textContent = `💡 تنبيه السيولة (المحذور الرابع): المبلغ المُراد توزيعه (${fmtPrtMoney(amt)}) يتجاوز السيولة النقدية الجاهزة حالياً (${fmtPrtMoney(cashUsd)}). يُمكن ترحيله في «جاري الشركاء» الآن، ولكن يُنصح بعدم سحبه نقداً بالكامل حتى لا تتأثر سيولة المشتريات.`;
        warnBox.classList.remove('hidden');
      } else {
        warnBox.classList.add('hidden');
      }

      if (!activePartners.length || amt <= 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-muted" style="text-align:center;">أدخل مبلغاً لمعاينة حصة كل شريك</td></tr>`;
        if (tfoot) tfoot.innerHTML = '';
        if (mobEl) mobEl.innerHTML = `<div class="card text-muted text-sm" style="text-align:center;padding:12px;">أدخل مبلغاً لمعاينة حصة كل شريك</div>`;
        return;
      }

      let allocated = 0;
      const rowsData = activePartners.map((p, idx) => {
        const pAmt = idx === activePartners.length - 1
          ? Number((amt - allocated).toFixed(4))
          : Number((amt * (Number(p.share_pct) / 100)).toFixed(4));
        if (idx < activePartners.length - 1) allocated = Number((allocated + pAmt).toFixed(4));
        const targetLbl = dtype === 'capital_allocation' ? `[${p.capital_code}] رأس مال الشريك` : `[${p.current_code}] جاري الشريك`;
        return { p, pAmt, targetLbl };
      });

      tbody.innerHTML = rowsData.map(({ p, pAmt, targetLbl }) => `
        <tr>
          <td class="font-bold">${escapeHtmlText(p.name)}</td>
          <td class="num font-bold">${fmt(p.share_pct, 2)}%</td>
          <td class="text-xs">${targetLbl}</td>
          <td class="num font-bold" style="color:var(--primary-dark);">${fmtPrtMoney(pAmt)}</td>
        </tr>`).join('');

      if (tfoot) {
        const pctSum = activePartners.reduce((s, p) => s + Number(p.share_pct || 0), 0);
        tfoot.innerHTML = `<tr class="an-total-row">
          <td>الإجمالي (${fmt(activePartners.length, 0)})</td>
          <td class="num">${fmt(pctSum, 2)}%</td>
          <td>—</td>
          <td class="num">${fmtPrtMoney(amt)}</td>
        </tr>`;
      }

      if (mobEl) {
        mobEl.innerHTML = rowsData.map(({ p, pAmt, targetLbl }) => `
          <div class="sq-card accent-green" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(p.name)}</div>
                <div class="sq-card-cat">${escapeHtmlText(targetLbl)}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:#0f5250;">${sqBdi(fmtPrtMoney(pAmt))}</div>
                <div class="text-xs text-muted num">${fmt(p.share_pct, 2)}%</div>
              </div>
            </div>
          </div>`).join('');
      }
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
      const partners = d.partners || [];
      const isSyp = prtDisplayCurr === 'SYP';
      const currUnit = isSyp ? 'ل.س' : '$';
      const totCap = partners.reduce((s, p) => s + Number(p.capital_usd || 0), 0);
      const totCur = partners.reduce((s, p) => s + Number(p.current_usd || 0), 0);
      const totEq = partners.reduce((s, p) => s + Number(p.total_equity_usd || 0), 0);
      const totOpen = partners.filter(p => p.is_active).reduce((s, p) => s + Number(p.est_unclosed_share_usd || 0), 0);

      const rowsHtml = partners.map((p, i) => {
        const curUsd = Number(p.current_usd || 0);
        const curLbl = Math.abs(curUsd) < 0.01 ? 'متوازن' : (curUsd > 0 ? 'له' : 'عليه');
        return `<tr>
          <td class="center num">${i + 1}</td>
          <td class="bold" style="text-align:right;">${escapeHtmlText(p.name)}${p.is_active ? '' : ' (موقوف)'}</td>
          <td class="center num bold">${fmt(p.share_pct, 2)}%</td>
          <td class="center num">${fmtPrtMoney(p.capital_usd)}</td>
          <td class="center num bold" style="color:${curUsd >= 0 ? '#15803d' : '#b91c1c'};">${fmtPrtMoney(Math.abs(curUsd))} (${curLbl})</td>
          <td class="center num bold">${fmtPrtMoney(p.total_equity_usd)}</td>
          <td class="center num">${p.is_active ? fmtPrtMoney(p.est_unclosed_share_usd) : '—'}</td>
        </tr>`;
      }).join('');

      const tableFootHtml = `<tr class="ed-total-row">
        <td colspan="2" style="text-align:right;">الإجمالي (${fmt(partners.length, 0)})</td>
        <td class="center num">${fmt(d.active_share_sum_pct || 0, 2)}%</td>
        <td class="center num">${fmtPrtMoney(totCap)}</td>
        <td class="center num">${fmtPrtMoney(totCur)}</td>
        <td class="center num">${fmtPrtMoney(totEq)}</td>
        <td class="center num">${fmtPrtMoney(totOpen)}</td>
      </tr>`;

      openStyledPrintPdf({
        reportTitle: `تقرير حصص وأرصدة الشركاء (${currUnit})`,
        metaItems: [
          { label: 'مجموع النسب الفعّالة', value: `${fmt(d.active_share_sum_pct, 2)}%` },
          { label: 'عملة التقرير', value: isSyp ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)' },
          { label: 'سعر الصرف', value: `${fmt(getPartnersRate(), 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: 'الأرباح المدوّرة [33000]', value: fmtPrtMoney(d.retained_earnings_33000_usd), num: !isSyp },
          { label: 'الأرباح المفتوحة', value: fmtPrtMoney(d.unclosed_profit_usd), num: !isSyp },
          { label: 'إجمالي حقوق الشركاء', value: fmtPrtMoney(totEq), num: !isSyp, accent: true },
          { label: 'السيولة المتوفرة', value: fmtPrtMoney(d.total_cash_usd), num: !isSyp }
        ],
        headers: ['#', 'الشريك', 'النسبة', `رأس المال (${currUnit})`, `الجاري (${currUnit})`, `إجمالي الحقوق (${currUnit})`, `النصيب المفتوح (${currUnit})`],
        rowsHtml,
        tableFootHtml,
        editorial: true,
        signatureLabels: ['إعداد المحاسب الرئيسي', 'اعتماد الشركاء / الإدارة'],
        footerNote: 'تقرير حصص الشركاء مطابق لدفتر الأستاذ — ' + getCompanyName()
      });
    }

    function exportPartnerTxsPdf() {
      const list = cachedPartnersData?.partner_txs || [];
      if (!list.length) { toast('لا توجد حركات شركاء للتصدير', 'info'); return; }
      const isSyp = prtDisplayCurr === 'SYP';
      const currUnit = isSyp ? 'ل.س' : '$';
      const postedTxs = list.filter(t => t.status !== 'reversed');
      const totAmt = postedTxs.reduce((s, t) => s + Number(t.amount_usd || 0), 0);
      const rowsHtml = list.map((t, i) => {
        const isRev = t.status === 'reversed';
        return `<tr ${isRev ? 'style="opacity:0.6;"' : ''}>
          <td class="center num">${i + 1}</td>
          <td class="num bold">${escapeHtmlText(t.doc_no)}</td>
          <td class="num">${escapeHtmlText(t.entry_date)}</td>
          <td style="text-align:right;">${escapeHtmlText(t.description)}</td>
          <td class="center num bold">${fmtPrtMoney(t.amount_usd)}</td>
          <td class="center">${isRev ? 'ملغى عكسياً' : 'مرحّل'}</td>
        </tr>`;
      }).join('');
      const tableFootHtml = `<tr class="ed-total-row">
        <td colspan="4" style="text-align:right;">إجمالي الحركات المرحّلة (${fmt(postedTxs.length, 0)} حركة)</td>
        <td class="center num">${fmtPrtMoney(totAmt)}</td>
        <td>—</td>
      </tr>`;
      openStyledPrintPdf({
        reportTitle: `سجل حركات الشركاء (${currUnit})`,
        metaItems: [
          { label: 'عدد الحركات', value: fmt(list.length, 0) },
          { label: 'العملة', value: isSyp ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)' },
          { label: 'سعر الصرف', value: `${fmt(getPartnersRate(), 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: 'الحركات المرحّلة', value: fmt(postedTxs.length, 0), num: true },
          { label: 'إجمالي المبالغ المرحّلة', value: fmtPrtMoney(totAmt), num: !isSyp, accent: true }
        ],
        headers: ['#', 'رقم القيد', 'التاريخ', 'البيان', `المبلغ (${currUnit})`, 'الحالة'],
        rowsHtml,
        tableFootHtml,
        editorial: true,
        signatureLabels: ['إعداد المحاسب الرئيسي', 'اعتماد الشركاء / الإدارة'],
        footerNote: 'سجل السحوبات والإيداعات وحركات رأس المال للشركاء — ' + getCompanyName()
      });
    }

    function exportSinglePartnerDistPdf(distId) {
      const dist = (cachedPartnersData?.distributions || []).find(x => Number(x.id) === Number(distId));
      if (!dist) { toast('تعذر العثور على بيانات التوزيع', 'error'); return; }
      const isSyp = prtDisplayCurr === 'SYP';
      const currUnit = isSyp ? 'ل.س' : '$';
      const typeArMap = {
        profit_distribution: 'سند توزيع أرباح على الشركاء',
        loss_allocation: 'سند توزيع خسائر على الشركاء',
        capital_allocation: 'سند توزيع رأس المال الافتتاحي'
      };
      const allocs = Array.isArray(dist.allocations) ? dist.allocations : [];
      const pctSum = allocs.reduce((s, a) => s + Number(a.share_pct || 0), 0);
      const rowsHtml = allocs.map((a, i) => `
        <tr>
          <td class="center num">${i + 1}</td>
          <td class="bold" style="text-align:right;">${escapeHtmlText(a.name)}</td>
          <td class="center num bold">${fmt(a.share_pct, 2)}%</td>
          <td class="center num bold">${fmtPrtMoney(a.amount_usd)}</td>
        </tr>`).join('');
      const tableFootHtml = `<tr class="ed-total-row">
        <td colspan="2" style="text-align:right;">الإجمالي الموزّع (${fmt(allocs.length, 0)} شركاء)</td>
        <td class="center num">${fmt(pctSum, 2)}%</td>
        <td class="center num">${fmtPrtMoney(dist.total_amount_usd)}</td>
      </tr>`;
      openStyledPrintPdf({
        reportTitle: `${typeArMap[dist.dist_type] || 'سند توزيع شركاء'} — ${dist.doc_no}`,
        metaItems: [
          { label: 'رقم التوزيع', value: dist.doc_no },
          { label: 'التاريخ', value: dist.dist_date || '' },
          { label: 'الحالة', value: dist.status === 'reversed' ? 'ملغى عكسياً' : 'مرحّل ومعتمد' },
          { label: 'سعر الصرف', value: `${fmt(getPartnersRate(), 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: 'إجمالي المبلغ الموزّع', value: fmtPrtMoney(dist.total_amount_usd), num: !isSyp, accent: true },
          { label: 'عدد الشركاء', value: fmt(allocs.length, 0), num: true },
          { label: 'مجموع النسب التاريخية', value: `${fmt(pctSum, 2)}%`, num: true }
        ],
        headers: ['#', 'اسم الشريك', 'النسبة التاريخية المعتمدة', `الحصة الموزّعة (${currUnit})`],
        rowsHtml,
        tableFootHtml,
        editorial: true,
        preferFooterNote: Boolean(dist.notes),
        footerNote: dist.notes ? `البيان: ${dist.notes}` : ('سند توزيع شركاء معتمد — ' + getCompanyName()),
        signatureLabels: ['إعداد المحاسب الرئيسي', 'توقيع واعتماد الشركاء']
      });
    }

    // PDF Exports for Summary, Income, Balance Sheet (T-Account), Expenses
    function exportAdminReportPdf(kind) {
      if (kind === 'summary' && cachedDashboardSummary) {
        const d = cachedDashboardSummary;
        const isSyp = repSharedCurrency === 'SYP';
        const rows = [
          { l: 'صافي المبيعات (ل.س)', v: `${fmt(d.net_sales_syp, 0)} ل.س` },
          { l: 'صافي المبيعات ($)', v: `$${fmt(d.net_sales_usd, 3)}` },
          { l: 'صافي المشتريات (ل.س)', v: `${fmt(d.net_purch_syp, 0)} ل.س` },
          { l: 'صافي المشتريات ($)', v: `$${fmt(d.net_purch_usd, 3)}` },
          { l: 'صافي الربح التشغيلي ($)', v: `$${fmt(d.net_profit_usd, 3)}` },
          { l: 'المعادل بالليرة السورية', v: `${fmt(d.net_profit_syp, 0)} ل.س` }
        ];
        openStyledPrintPdf({
          reportTitle: `ملخص الأرباح والحركة (${isSyp ? 'ل.س' : '$'})`,
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }],
          summaryBoxes: [
            { label: 'صافي الربح ($)', value: `$${fmt(d.net_profit_usd, 3)}`, num: true, accent: !isSyp },
            { label: 'المعادل بالليرة', value: `${fmt(d.net_profit_syp, 0)} ل.س`, num: false, accent: isSyp }
          ],
          headers: ['#', 'البند', 'القيمة'],
          rowsHtml: rows.map((r, i) => `<tr><td class="center num">${i + 1}</td><td class="bold" style="text-align:right;">${r.l}</td><td class="num bold">${r.v}</td></tr>`).join(''),
          editorial: true,
          footerNote: 'تقرير الأرباح والحركة — ' + getCompanyName()
        });
      } else if (kind === 'income' && cachedIncomeStmt) {
        const d = cachedIncomeStmt;
        const curr = document.getElementById('inc-currency')?.value || repSharedCurrency || 'USD';
        const r = d.exchange_rate || 15000;
        const fVal = (v) => fmtMoney(v, curr, r);
        const pct = (v) => d.net_sales_usd > 0 ? `${Number(((v / d.net_sales_usd) * 100).toFixed(1))}%` : '—';
        const rows = lastFinancialReportSnapshot?.incomeRows || [];
        const expBreak = d.exp_breakdown || [];
        const bodyRows = [];
        rows.forEach(x => {
          bodyRows.push(`<tr class="${x.style === 'final' ? 'ed-total-row' : (x.style === 'subtotal' ? 'row-opening' : '')}"><td class="center bold">${x.sign}</td><td class="bold" style="text-align:right;">${escapeHtmlText(x.label)}</td><td class="num bold">${fVal(x.usd)}</td><td class="num">${pct(x.usd)}</td></tr>`);
          if (x.expandable && expBreak.length) {
            expBreak.forEach(g => {
              bodyRows.push(`<tr style="color:#475569;"><td class="center">↳</td><td style="text-align:right;padding-right:18px;">[${escapeHtmlText(g.code)}] ${escapeHtmlText(g.name)} (${g.count})</td><td class="num">${fVal(g.amount_usd)}</td><td class="num">${pct(g.amount_usd)}</td></tr>`);
            });
          }
        });
        openStyledPrintPdf({
          reportTitle: `قائمة الدخل (${curr === 'SYP' ? 'ل.س' : '$'})`,
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: d.periodLabel }, { label: 'سعر الصرف', value: `${fmt(r, 0)} ل.س` }],
          summaryBoxes: [
            { label: 'صافي المبيعات', value: fVal(d.net_sales_usd), num: curr === 'USD' },
            { label: 'مجمل الربح', value: `${fVal(d.gross_profit_usd)} (${pct(d.gross_profit_usd)})`, num: false },
            { label: d.net_profit_usd >= 0 ? 'صافي الربح' : 'صافي الخسارة', value: `${fVal(d.net_profit_usd)} (${pct(d.net_profit_usd)})`, num: false, accent: true }
          ],
          headers: ['الإشارة', 'البند المحاسبي', `المبلغ (${curr === 'SYP' ? 'ل.س' : '$'})`, '% من المبيعات'],
          rowsHtml: bodyRows.join(''),
          editorial: true,
          footerNote: 'قائمة الدخل الرسمية — ' + getCompanyName()
        });
      } else if (kind === 'balance' && lastFinancialReportSnapshot?.bs) {
        const s = lastFinancialReportSnapshot;
        const d = s.bs; const curr = s.bsCurr || repSharedCurrency || 'USD'; const r = d.exchange_rate || 15000;
        const fVal = (v) => fmtMoney(v, curr, r);
        const buildCol = (sections, title, footLbl, cls = '') => `
          <div class="pdf-t-col ${cls}">
            <table><thead><tr><th style="text-align:right;">${title}</th><th style="text-align:left;">القيمة (${curr === 'SYP' ? 'ل.س' : '$'})</th></tr></thead>
            <tbody>${sections.map(sec => `<tr class="pdf-t-sec"><td>${escapeHtmlText(sec.title)}</td><td class="num">${fVal(sec.total)}</td></tr>` + sec.rows.map(row => `<tr><td>${escapeHtmlText(row.label)}</td><td class="num bold">${fVal(row.value)}</td></tr>`).join('')).join('')}</tbody></table>
            <div class="pdf-t-foot"><span>${footLbl}</span><span class="num">${s.bsTotalFormatted}</span></div>
          </div>`;
        openStyledPrintPdf({
          reportTitle: `الميزانية العمومية التاريخية حتى ${d.as_of_date} (${curr === 'SYP' ? 'ل.س' : '$'})`,
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'حتى تاريخ', value: d.as_of_date }, { label: 'سعر الصرف', value: `${fmt(r, 0)} ل.س` }],
          summaryBoxes: [
            { label: 'إجمالي الأصول', value: fVal(d.totals.total_assets_usd), num: curr === 'USD' },
            { label: 'الالتزامات', value: fVal(d.totals.total_liabilities_usd), num: curr === 'USD' },
            { label: 'حقوق الملكية', value: fVal(d.totals.total_equity_usd), num: curr === 'USD', accent: true }
          ],
          customBodyHtml: `<div class="pdf-t-grid">${buildCol(s.bsAssetsSections, 'الموجودات (الأصول)', 'إجمالي الأصول')}${buildCol(s.bsLiabSections, 'الالتزامات وحقوق الملكية', 'إجمالي الالتزامات والملكية', 'liab')}</div>`,
          editorial: true,
          footerNote: 'قائمة المركز المالي الحقيقية (بصيغة حرف T) — ' + getCompanyName()
        });
      } else if (kind === 'cashflow' && cachedCashFlow) {
        const d = cachedCashFlow;
        const curr = document.getElementById('cf-currency')?.value || repSharedCurrency || 'USD';
        const r = Number(d.exchange_rate || state.settings?.exchange_rate || 15000);
        const t = d.totals || {};
        const nat = d.native_cash || {};
        const fVal = (v) => fmtMoney(v || 0, curr, r);
        const fSigned = (v) => {
          const n = Number(v || 0);
          if (Math.abs(n) < 0.0001) return fVal(0);
          return (n > 0 ? '+' : '-') + fmtMoney(Math.abs(n), curr, r);
        };
        const fmtRowNat = (row) => {
          const p = [];
          const s = Number(row.amount_syp_native || 0);
          const u = Number(row.amount_usd_native || 0);
          if (Math.abs(s) >= 1) p.push(`${s > 0 ? '+' : '-'}${fmt(Math.abs(s), 0)} ل.س`);
          if (Math.abs(u) >= 0.001) p.push(`${u > 0 ? '+' : '-'}$${fmt(Math.abs(u), 3)}`);
          return p.join(' • ') || '—';
        };
        const buildSecRows = (secTitle, rows, subLbl, subVal) => {
          const out = [`<tr style="background:#e9f6f2;font-weight:800;"><td colspan="3" class="bold" style="text-align:right;">${escapeHtmlText(secTitle)}</td></tr>`];
          const list = Array.isArray(rows) ? rows : [];
          if (!list.length) {
            out.push(`<tr><td style="text-align:right;color:#64748b;">لا توجد حركات خلال الفترة</td><td class="num">—</td><td class="num">—</td></tr>`);
          } else {
            list.forEach(row => {
              out.push(`<tr><td style="text-align:right;">${escapeHtmlText(row.label)}</td><td class="num" style="font-size:10px;color:#475569;">${escapeHtmlText(fmtRowNat(row))}</td><td class="num bold">${fSigned(row.amount_usd)}</td></tr>`);
            });
          }
          out.push(`<tr class="row-opening"><td colspan="2" class="bold" style="text-align:right;">${escapeHtmlText(subLbl)}</td><td class="num bold">${fSigned(subVal)}</td></tr>`);
          return out.join('');
        };
        const fxList = Array.isArray(d.fx_rows) ? d.fx_rows : [];
        const rowsHtml = [
          buildSecRows('1) التدفقات النقدية من الأنشطة التشغيلية', d.operating_rows, 'صافي التدفق النقدي التشغيلي', t.operating_usd || 0),
          buildSecRows('2) التدفقات النقدية من الأنشطة الاستثمارية', d.investing_rows, 'صافي التدفق النقدي الاستثماري', t.investing_usd || 0),
          buildSecRows('3) التدفقات النقدية من الأنشطة التمويلية', d.financing_rows, 'صافي التدفق النقدي التمويلي', t.financing_usd || 0),
          ...((fxList.length || Math.abs(Number(t.fx_effect_usd || 0)) >= 0.001)
            ? [buildSecRows('4) أثر سعر الصرف وتصريف العملات', fxList, 'صافي أثر الصرف', t.fx_effect_usd || 0)]
            : []),
          `<tr><td colspan="2" class="bold" style="text-align:right;">(+) رصيد النقدية أول الفترة</td><td class="num bold">${fVal(t.opening_cash_usd || 0)}</td></tr>`,
          `<tr class="ed-total-row"><td colspan="2" style="text-align:right;">(=) رصيد النقدية آخر الفترة ${t.is_reconciled ? '(مطابق للميزانية 100% ✓)' : ''}</td><td class="num">${fVal(t.ending_cash_usd || 0)}</td></tr>`
        ].join('');

        openStyledPrintPdf({
          reportTitle: `قائمة التدفقات النقدية (${curr === 'SYP' ? 'ل.س' : '$'})`,
          metaItems: [
            { label: 'النطاق', value: d.scopeLabel || 'كافة الفروع' },
            { label: 'الفترة', value: d.periodLabel || '' },
            { label: 'سعر الصرف', value: `${fmt(r, 0)} ل.س` }
          ],
          summaryBoxes: [
            { label: 'النقدية أول الفترة', value: fVal(t.opening_cash_usd || 0), num: curr === 'USD' },
            { label: 'صافي التغير النقدي', value: fSigned(t.net_change_usd || 0), num: curr === 'USD' },
            { label: 'النقدية آخر الفترة', value: fVal(t.ending_cash_usd || 0), num: curr === 'USD', accent: true },
            { label: 'الرصيد الفعلي بالعملتين', value: `${fmt(nat.ending_syp || 0, 0)} ل.س • $${fmt(nat.ending_usd || 0, 3)}`, num: false }
          ],
          headers: ['بند التدفق النقدي', 'الحركة الفعلية (ل.س / $)', `صافي التدفق (${curr === 'SYP' ? 'ل.س' : '$'})`],
          rowsHtml,
          editorial: true,
          footerNote: 'قائمة التدفقات النقدية (الطريقة المباشرة IAS 7) — ' + getCompanyName()
        });
      } else if (kind === 'analytics' && cachedFinancialAnalytics) {
        const d = cachedFinancialAnalytics;
        const curr = document.getElementById('an-currency')?.value || repSharedCurrency || 'USD';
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
          reportTitle: `تقرير التحليل المالي والمؤشرات (${curr === 'SYP' ? 'ل.س' : '$'})`,
          metaItems: [{ label: 'النطاق', value: d.scopeLabel }, { label: 'الفترة', value: `${d.periodLabel} (${d.period_days} يوم)` }, { label: 'سعر الصرف', value: `${fmt(r, 0)} ل.س` }],
          summaryBoxes: [
            { label: 'صافي المبيعات', value: fVal(tot.net_sales_usd), num: curr === 'USD' },
            { label: 'صافي الربح', value: fVal(tot.net_profit_usd), num: curr === 'USD' },
            { label: 'رأس المال العامل', value: fVal(liq.working_capital_usd), num: curr === 'USD', accent: true }
          ],
          headers: ['#', 'المحور', 'المؤشر المالي', 'القيمة'],
          rowsHtml: rows.map((row, i) => `<tr><td class="center num">${i + 1}</td><td>${escapeHtmlText(row[0])}</td><td class="bold" style="text-align:right;">${escapeHtmlText(row[1])}</td><td class="num bold">${escapeHtmlText(row[2])}</td></tr>`).join(''),
          editorial: true,
          footerNote: 'تقرير التحليل المالي والمؤشرات — ' + getCompanyName()
        });
      }
    }


// -------------------------------------------------------------------------
// PART 3: OWNER FINANCIAL COCKPIT & BRANCHES COMPARISON
// -------------------------------------------------------------------------
    // =========================================================================
    // v177: OWNER SUITE UI HELPERS (Odoo Filter Drawers + Commercial Profit)
    // =========================================================================
    var ownerExecPreset = 'today';
    var ownerExecDisplayCurr = 'USD'; // 'USD' | 'SYP'

    function setOwnerCockpitCurrency(curr) {
      ownerExecDisplayCurr = curr === 'SYP' ? 'SYP' : 'USD';
      document.querySelectorAll('#own-exec-curr-bar [data-ownexec-curr]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.ownexecCurr === ownerExecDisplayCurr);
      });
      syncOwnerExecFilterChips();
      if (cachedOwnerCockpit) renderOwnerFinancialCockpitUI();
    }
    var ownerBrPreset = 'today';
    var ownerAudPreset = 'month';
    var ownerDistActiveView = 'all';

    function toggleOwnerFilterDrawer(scope, forceState = null) {
      const dr = document.getElementById(`own-${scope}-filter-drawer`);
      const btn = document.getElementById(`own-${scope}-chip-drawer`);
      if (!dr) return;
      const open = forceState === null ? dr.classList.contains('hidden') : Boolean(forceState);
      dr.classList.toggle('hidden', !open);
      if (btn) {
        btn.classList.toggle('is-active', open);
        const lbl = scope === 'br' ? (open ? 'تغيير الفترة ▴' : 'تغيير الفترة ▾') : (open ? 'تصفية ▴' : 'تصفية ▾');
        btn.innerHTML = `<span>${lbl}</span>`;
      }
    }

    function formatOwnerPeriodChipText(preset, fromVal, toVal) {
      const map = { today: 'اليوم', week: 'آخر 7 أيام', month: 'هذا الشهر', year: 'هذه السنة', all: 'الكل' };
      if (preset && preset !== 'custom' && map[preset]) return map[preset];
      if (!fromVal && !toVal) return 'الكل';
      if (fromVal && toVal && fromVal === toVal) return fromVal;
      return `${fromVal ? fromVal.slice(5) : '...'} ← ${toVal ? toVal.slice(5) : '...'}`;
    }

    function syncOwnerExecFilterChips() {
      const fromVal = (document.getElementById('own-exec-from')?.value || '').trim();
      const toVal = (document.getElementById('own-exec-to')?.value || '').trim();
      const pTxt = formatOwnerPeriodChipText(ownerExecPreset, fromVal, toVal);
      const pLbl = document.getElementById('own-exec-chip-period-lbl');
      if (pLbl) pLbl.textContent = pTxt;
      document.querySelectorAll('#own-exec-filter-drawer [data-ownek-preset]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.ownekPreset === ownerExecPreset);
      });
      const brSel = document.getElementById('own-exec-branch');
      const brLbl = document.getElementById('own-exec-chip-br-lbl');
      const brName = brSel?.options[brSel.selectedIndex]?.textContent || 'كافة الفروع';
      if (brLbl) brLbl.textContent = brName;
      const currTag = ownerExecDisplayCurr === 'SYP' ? 'بالليرة (ل.س)' : 'بالدولار ($)';
      const subEl = document.getElementById('own-exec-scope-sub');
      if (subEl) subEl.textContent = `${brName} • ${pTxt} • ${currTag}`;
      document.querySelectorAll('#own-exec-curr-bar [data-ownexec-curr]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.ownexecCurr === ownerExecDisplayCurr);
      });
    }

    function onOwnerExecFilterChange() {
      syncOwnerExecFilterChips();
      fetchOwnerFinancialCockpit();
    }

    function onOwnerExecDateManual() {
      ownerExecPreset = 'custom';
      syncOwnerExecFilterChips();
      fetchOwnerFinancialCockpit();
    }

    function syncOwnerBrFilterChips() {
      const fromVal = (document.getElementById('own-br-from')?.value || '').trim();
      const toVal = (document.getElementById('own-br-to')?.value || '').trim();
      const pLbl = document.getElementById('own-br-chip-period-lbl');
      if (pLbl) pLbl.textContent = formatOwnerPeriodChipText(ownerBrPreset, fromVal, toVal);
      document.querySelectorAll('#own-br-filter-drawer [data-ownbr-preset]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.ownbrPreset === ownerBrPreset);
      });
    }

    function onOwnerBrDateManual() {
      ownerBrPreset = 'custom';
      syncOwnerBrFilterChips();
      fetchOwnerBranchesComparison();
    }

    function syncOwnerAudFilterChips() {
      const fromVal = (document.getElementById('own-aud-from')?.value || '').trim();
      const toVal = (document.getElementById('own-aud-to')?.value || '').trim();
      const pLbl = document.getElementById('own-aud-chip-period-lbl');
      if (pLbl) pLbl.textContent = formatOwnerPeriodChipText(ownerAudPreset, fromVal, toVal);
      document.querySelectorAll('#own-aud-filter-drawer [data-ownaud-preset]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.ownaudPreset === ownerAudPreset);
      });
      const brSel = document.getElementById('own-aud-branch');
      const brLbl = document.getElementById('own-aud-chip-br-lbl');
      if (brSel && brLbl) {
        brLbl.textContent = brSel.options[brSel.selectedIndex]?.textContent || 'كافة الفروع';
      }
    }

    function onOwnerAudDateManual() {
      ownerAudPreset = 'custom';
      syncOwnerAudFilterChips();
      refreshActiveAuditPanel();
    }

    function onOwnerAudFilterChange() {
      syncOwnerAudFilterChips();
      refreshActiveAuditPanel();
    }

    function setOwnerDistView(view) {
      ownerDistActiveView = ['all', 'cash', 'branches', 'parties'].includes(view) ? view : 'all';
      document.querySelectorAll('#own-dist-view-pills [data-odist-view]').forEach(b => {
        b.classList.toggle('is-active', b.dataset.odistView === ownerDistActiveView);
      });
      const p = userProfile?.role === 'owner' ? getOwnerPermissions() : DEFAULT_OWNER_PERMS;
      document.getElementById('own-dist-cash-sec')?.classList.toggle('hidden', !p.liquidity || (ownerDistActiveView !== 'all' && ownerDistActiveView !== 'cash'));
      document.getElementById('own-dist-branches-sec')?.classList.toggle('hidden', !p.exec_summary || (ownerDistActiveView !== 'all' && ownerDistActiveView !== 'branches'));
      document.getElementById('own-dist-parties-sec')?.classList.toggle('hidden', !p.liquidity || (ownerDistActiveView !== 'all' && ownerDistActiveView !== 'parties'));
    }

    // --- 1) Owner Financial Cockpit (الموقف المالي التنفيذي + بطاقة ربح البضاعة للمالك) ---
    function setOwnerCockpitRange(mode) {
      ownerExecPreset = mode || 'today';
      const now = new Date();
      const today = getLocalIsoDate(now.toISOString());
      const fromEl = document.getElementById('own-exec-from');
      const toEl = document.getElementById('own-exec-to');
      if (mode === 'year') { fromEl.value = today.slice(0, 5) + '01-01'; toEl.value = today; }
      else { const r = getDateRangePreset(mode); fromEl.value = r.from; toEl.value = r.to; }
      syncOwnerExecFilterChips();
      fetchOwnerFinancialCockpit();
    }

    async function fetchOwnerFinancialCockpit() {
      const dateFrom = (document.getElementById('own-exec-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('own-exec-to')?.value || '').trim() || null;
      const brVal = document.getElementById('own-exec-branch')?.value || 'all';
      const pBr = brVal === 'all' ? null : Number(brVal);

      const { data, error } = await sb.rpc('rpc_get_owner_financial_cockpit', {
        p_date_from: dateFrom, p_date_to: dateTo, p_branch_id: pBr
      });
      if (error) {
        toast('خطأ في جلب الموقف المالي: ' + error.message, 'error');
        return;
      }
      cachedOwnerCockpit = { ...data, scopeName: brVal === 'all' ? 'كافة الفروع (إجمالي الشركة)' : getBranchName(pBr), dateFrom, dateTo };
      renderOwnerFinancialCockpitUI();
    }

    function renderOwnerFinancialCockpitUI() {
      const d = cachedOwnerCockpit;
      if (!d) return;
      const rate = Math.max(1, Number(d.exchange_rate || state.settings.exchange_rate || 15000));
      const today = getLocalIsoDate(new Date().toISOString());
      const isBranchScope = d.branch_id !== null && d.branch_id !== undefined;
      const scopeShort = isBranchScope ? getBranchName(Number(d.branch_id)) : 'إجمالي الشركة';

      // Sync Owner top header strip when viewing full company & liquidity is allowed
      if (userProfile?.role === 'owner' && !isBranchScope && d.show_liquidity !== false) {
        document.getElementById('hdr-cash-syp').innerHTML = fmtSypHtml(d.cash_syp, 0);
        document.getElementById('hdr-cash-usd').innerHTML = fmtUsdHtml(d.cash_usd, 3);
      }

      // Section 1 Divider Subtitle
      document.getElementById('own-ck-cum-scope').textContent = `${scopeShort} • لا تتأثر بفلتر التاريخ`;

      // Card 1: Basic Capital (Always Company Total)
      const capUsd = Number(d.basic_capital_usd || 0);
      const capSyp = Number(d.basic_capital_syp || roundSyp(capUsd * rate));
      document.getElementById('ck-cap-usd').innerHTML = fmtUsdHtml(capUsd, 3);
      document.getElementById('ck-cap-syp').textContent = `${capSyp < 0 ? '-' : ''}${fmt(Math.abs(capSyp), 0)}`;
      document.getElementById('ck-cap-rate').innerHTML = `صرف: ${fmtSypHtml(rate, 0)}`;

      const dispCurr = ownerExecDisplayCurr === 'SYP' ? 'SYP' : 'USD';
      const isSypMode = dispCurr === 'SYP';
      const fmtEqHtml = (usdVal) => isSypMode ? fmtSypHtml(roundSyp(Number(usdVal || 0) * rate), 0) : fmtUsdHtml(Number(usdVal || 0), 3);
      const eqFootLbl = isSypMode ? 'الإجمالي المعادل (ل.س)' : 'الإجمالي المعادل ($)';
      document.querySelectorAll('#own-panel-exec [data-ck-curr]').forEach(box => {
        box.classList.toggle('is-curr-focus', box.dataset.ckCurr === dispCurr);
      });

      // Cards 2, 3, 4: Liquidity & Balances
      const showLiq = d.show_liquidity !== false;
      document.getElementById('ck-card-cash')?.classList.toggle('hidden', !showLiq);
      document.getElementById('ck-card-cust')?.classList.toggle('hidden', !showLiq);
      document.getElementById('ck-card-supp')?.classList.toggle('hidden', !showLiq);
      if (showLiq) {
        document.getElementById('ck-cb-cnt').textContent = fmt(d.cashboxes_count || 0, 0);
        document.getElementById('ck-cash-syp').textContent = fmt(d.cash_syp || 0, 0);
        document.getElementById('ck-cash-usd').innerHTML = fmtUsdHtml(d.cash_usd || 0, 3);
        const cashEqLbl = document.getElementById('ck-cash-eq-lbl'); if (cashEqLbl) cashEqLbl.textContent = eqFootLbl;
        document.getElementById('ck-cash-eq').innerHTML = fmtEqHtml(d.cash_usd_equiv || 0);

        document.getElementById('ck-cust-cnt').textContent = fmt(d.customers_count || 0, 0);
        document.getElementById('ck-cust-syp').textContent = fmt(d.customers_syp || 0, 0);
        document.getElementById('ck-cust-usd').innerHTML = fmtUsdHtml(d.customers_usd || 0, 3);
        const custEqLbl = document.getElementById('ck-cust-eq-lbl'); if (custEqLbl) custEqLbl.textContent = eqFootLbl;
        document.getElementById('ck-cust-eq').innerHTML = fmtEqHtml(d.customers_usd_equiv || 0);

        document.getElementById('ck-supp-cnt').textContent = fmt(d.suppliers_count || 0, 0);
        document.getElementById('ck-supp-syp').textContent = fmt(d.suppliers_syp || 0, 0);
        document.getElementById('ck-supp-usd').innerHTML = fmtUsdHtml(d.suppliers_usd || 0, 3);
        const suppEqLbl = document.getElementById('ck-supp-eq-lbl'); if (suppEqLbl) suppEqLbl.textContent = eqFootLbl;
        document.getElementById('ck-supp-eq').innerHTML = fmtEqHtml(d.suppliers_usd_equiv || 0);
      }

      // Card 5: Inventory Value at Cost
      const invUsd = Number(d.inventory_usd || 0);
      const invSyp = Number(d.inventory_syp || roundSyp(invUsd * rate));
      document.getElementById('ck-inv-cnt').textContent = fmt(d.inventory_items_count || 0, 0);
      document.getElementById('ck-inv-usd').innerHTML = fmtUsdHtml(invUsd, 3);
      document.getElementById('ck-inv-syp').textContent = fmt(invSyp, 0);
      document.getElementById('ck-inv-scope').textContent = isBranchScope ? scopeShort : 'كافة المستودعات';

      // Section 2: Period Activity (Filtered by Date & Branch)
      const showPeriod = d.show_period !== false;
      document.getElementById('own-ck-period-wrap')?.classList.toggle('hidden', !showPeriod);
      if (!showPeriod) return;

      let periodLabel = 'كافة الفترات';
      if (d.dateFrom && d.dateTo) {
        periodLabel = (d.dateFrom === today && d.dateTo === today)
          ? `اليوم (${today})`
          : (d.dateFrom === d.dateTo ? d.dateFrom : `${d.dateFrom} ← ${d.dateTo}`);
      } else if (d.dateFrom) periodLabel = `من ${d.dateFrom}`;
      else if (d.dateTo) periodLabel = `حتى ${d.dateTo}`;
      document.getElementById('own-ck-period-lbl').textContent = `${periodLabel} • ${scopeShort}`;

      // Card 6: Net Sales
      document.getElementById('ck-sales-cnt').textContent = fmt(d.sale_count || 0, 0);
      document.getElementById('ck-sales-syp').textContent = fmt(d.net_sales_syp || 0, 0);
      document.getElementById('ck-sales-usd').innerHTML = fmtUsdHtml(d.net_sales_usd || 0, 3);
      const salesEqLbl = document.getElementById('ck-sales-eq-lbl'); if (salesEqLbl) salesEqLbl.textContent = eqFootLbl;
      document.getElementById('ck-sales-eq').innerHTML = fmtEqHtml(d.net_sales_all_usd || 0);

      // Card 7: Net Purchases
      const showPurch = d.show_purchases !== false && d.net_purch_all_usd !== null;
      document.getElementById('ck-card-purch')?.classList.toggle('hidden', !showPurch);
      if (showPurch) {
        document.getElementById('ck-purch-pill').textContent = isBranchScope ? scopeShort : 'إجمالي الشركة';
        document.getElementById('ck-purch-syp').textContent = fmt(d.net_purch_syp || 0, 0);
        document.getElementById('ck-purch-usd').innerHTML = fmtUsdHtml(d.net_purch_usd || 0, 3);
        const purchEqLbl = document.getElementById('ck-purch-eq-lbl'); if (purchEqLbl) purchEqLbl.textContent = eqFootLbl;
        document.getElementById('ck-purch-eq').innerHTML = fmtEqHtml(d.net_purch_all_usd || 0);
      }

      syncOwnerExecFilterChips();

      // Commercial Profit Breakdown Card (Supports both USD & SYP Display Modes)
      const showProf = d.show_profit !== false && d.net_profit_usd !== null;
      const profCard = document.getElementById('ck-card-profit');
      profCard?.classList.toggle('hidden', !showProf);
      if (showProf && profCard) {
        const salesUsd = Number(d.net_sales_all_usd || 0);
        const gp = Number(d.gross_profit_usd || 0);
        const np = Number(d.net_profit_usd || 0);
        const cogsUsd = Number((salesUsd - gp).toFixed(4));
        const otherNetImpact = Number((np - gp).toFixed(4));
        const gpSyp = roundSyp(gp * rate);
        const npSyp = roundSyp(np * rate);
        const isLoss = np < -0.0005;
        const pctOf = (v) => salesUsd > 0.001 ? `${fmt((v / salesUsd) * 100, 1)}%` : '—';
        const fmtUsdSigned = (v) => `${v < -0.0005 ? '-' : ''}$${fmt(Math.abs(v), 3)}`;
        const fmtSypSigned = (v) => {
          const s = roundSyp(v * rate);
          return `${s < 0 ? '-' : ''}${fmt(Math.abs(s), 0)} ل.س`;
        };
        const fmtDispSigned = (v) => isSypMode ? fmtSypSigned(v) : fmtUsdSigned(v);
        const fmtDispAbs = (v) => isSypMode ? `${fmt(Math.abs(roundSyp(v * rate)), 0)} ل.س` : `$${fmt(Math.abs(v), 3)}`;

        const setEl = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
        setEl('ck-prof-title', 'ملخص ربح البضاعة والعمل');
        setEl('ck-prof-margin-pill', `${scopeShort} • ${isSypMode ? 'بالليرة (ل.س)' : 'بالدولار ($)'} / %`);
        setEl('ck-prof-sales-sub', `${fmt(d.sale_count || 0, 0)} فاتورة خلال الفترة`);
        setEl('ck-prof-sales-usd', fmtDispSigned(salesUsd));
        setEl('ck-prof-sales-pct', salesUsd > 0.001 ? '100%' : '—');

        setEl('ck-prof-cogs-usd', fmtDispSigned(cogsUsd));
        setEl('ck-prof-cogs-pct', pctOf(cogsUsd));

        setEl('ck-gprof-sub', fmtDispSigned(gp));
        const gmPct = (d.gross_margin_pct !== null && d.gross_margin_pct !== undefined) ? `${fmt(d.gross_margin_pct, 1)}%` : pctOf(gp);
        setEl('ck-gprof-pct', gmPct);
        setEl('ck-gprof-syp-sub', isSypMode
          ? `قبل خصم المصاريف • ≈ ${fmtUsdSigned(gp)}`
          : `قبل خصم المصاريف • ≈ ${gpSyp < 0 ? '-' : ''}${fmt(Math.abs(gpSyp), 0)} ل.س`);

        const expRow = document.getElementById('ck-prof-exp-row');
        const expSign = document.getElementById('ck-prof-exp-sign');
        const isExpGain = otherNetImpact > 0.0005;
        if (expRow) expRow.classList.toggle('is-minus-row', !isExpGain);
        if (expSign) {
          expSign.textContent = isExpGain ? '+' : '−';
          expSign.className = `own-profit-sign ${isExpGain ? 'is-plus' : 'is-minus'}`;
        }
        setEl('ck-prof-exp-lbl', isExpGain ? 'صافي إيرادات وفروقات صرف إضافية' : 'المصاريف وفروقات الصرف');
        setEl('ck-prof-exp-usd', isExpGain ? `+${fmtDispAbs(otherNetImpact)}` : fmtDispAbs(otherNetImpact));
        setEl('ck-prof-exp-pct', pctOf(Math.abs(otherNetImpact)));

        const netRow = document.getElementById('ck-prof-net-row');
        const netSign = document.getElementById('ck-prof-net-sign');
        if (netRow) {
          netRow.classList.toggle('is-net-loss', isLoss);
          netRow.classList.toggle('is-net-profit', !isLoss);
        }
        if (netSign) netSign.className = `own-profit-sign ${isLoss ? 'is-loss' : 'is-eq'}`;
        setEl('ck-prof-net-lbl', isLoss ? 'صافي خسارة الفترة (بعد المصاريف)' : 'صافي ربح الفترة (بعد المصاريف)');
        setEl('ck-prof-usd', fmtDispSigned(np));
        const altSub = document.getElementById('ck-prof-alt-sub');
        if (altSub) {
          altSub.innerHTML = isSypMode
            ? `المعادل بالدولار: <span id="ck-prof-syp" class="num font-bold">${escapeHtmlText(fmtUsdSigned(np))}</span>`
            : `المعادل بالليرة: <span id="ck-prof-syp" class="num font-bold">${npSyp < 0 ? '-' : ''}${fmt(Math.abs(npSyp), 0)}</span> ل.س`;
        }
        const nmPct = (d.net_margin_pct !== null && d.net_margin_pct !== undefined) ? `${fmt(d.net_margin_pct, 1)}%` : pctOf(np);
        setEl('ck-prof-net-pct', nmPct);
      }
    }

    function exportOwnerCockpitPdf() {
      const d = cachedOwnerCockpit;
      if (!d) { toast('لا توجد بيانات للتصدير', 'info'); return; }
      const rate = Math.max(1, Number(d.exchange_rate || state.settings.exchange_rate || 15000));
      const isSypMode = ownerExecDisplayCurr === 'SYP';
      const fmtEqCell = (usdVal) => {
        const v = Number(usdVal || 0);
        if (isSypMode) {
          const s = roundSyp(v * rate);
          return `${s < 0 ? '-' : ''}${fmt(Math.abs(s), 0)} ل.س`;
        }
        return `${v < -0.0005 ? '-' : ''}$${fmt(Math.abs(v), 3)}`;
      };
      const rows = [];

      rows.push({ sec: true, title: 'القسم الأول: الأرصدة الحالية (لا تتأثر بفلتر التاريخ)' });
      rows.push({
        name: 'رأس المال الأساسي (إجمالي الشركة)',
        syp: `${fmt(d.basic_capital_syp, 0)} ل.س`,
        usd: `$${fmt(d.basic_capital_usd, 3)}`,
        eq: fmtEqCell(d.basic_capital_usd)
      });
      if (d.show_liquidity !== false) {
        rows.push({
          name: `النقدية بالصناديق (${d.cashboxes_count || 0} صندوق)`,
          syp: `${fmt(d.cash_syp, 0)} ل.س`,
          usd: `$${fmt(d.cash_usd, 3)}`,
          eq: fmtEqCell(d.cash_usd_equiv)
        });
        rows.push({
          name: `لنا عند الزبائن (${d.customers_count || 0} زبون)`,
          syp: `${fmt(d.customers_syp, 0)} ل.س`,
          usd: `$${fmt(d.customers_usd, 3)}`,
          eq: fmtEqCell(d.customers_usd_equiv)
        });
        rows.push({
          name: `علينا للموردين (${d.suppliers_count || 0} مورد — الشركة)`,
          syp: `${fmt(d.suppliers_syp, 0)} ل.س`,
          usd: `$${fmt(d.suppliers_usd, 3)}`,
          eq: fmtEqCell(d.suppliers_usd_equiv)
        });
      }
      rows.push({
        name: `قيمة البضاعة بالمستودع (${d.inventory_items_count || 0} مادة)`,
        syp: `${fmt(d.inventory_syp, 0)} ل.س`,
        usd: `$${fmt(d.inventory_usd, 3)}`,
        eq: fmtEqCell(d.inventory_usd)
      });

      if (d.show_period !== false) {
        rows.push({ sec: true, title: `القسم الثاني: حركة وأرباح الفترة (${d.dateFrom || 'البداية'} ← ${d.dateTo || 'اليوم'})` });
        rows.push({
          name: `صافي المبيعات (${d.sale_count || 0} فاتورة)`,
          syp: `${fmt(d.net_sales_syp, 0)} ل.س`,
          usd: `$${fmt(d.net_sales_usd, 3)}`,
          eq: fmtEqCell(d.net_sales_all_usd)
        });
        if (d.show_purchases !== false && d.net_purch_all_usd !== null) {
          rows.push({
            name: 'صافي المشتريات',
            syp: `${fmt(d.net_purch_syp, 0)} ل.س`,
            usd: `$${fmt(d.net_purch_usd, 3)}`,
            eq: fmtEqCell(d.net_purch_all_usd)
          });
        }
        if (d.show_profit !== false && d.net_profit_usd !== null) {
          const salesUsd = Number(d.net_sales_all_usd || 0);
          const gp = Number(d.gross_profit_usd || 0);
          const np = Number(d.net_profit_usd || 0);
          const cogsUsd = Number((salesUsd - gp).toFixed(4));
          const otherImpact = Number((np - gp).toFixed(4));
          const cogsSyp = roundSyp(cogsUsd * rate);
          const gpSyp = roundSyp(gp * rate);
          const othSyp = roundSyp(Math.abs(otherImpact) * rate);
          const npSyp = roundSyp(np * rate);
          rows.push({
            name: '(-) تكلفة البضاعة المباعة',
            syp: `${fmt(Math.abs(cogsSyp), 0)} ل.س`,
            usd: `$${fmt(Math.abs(cogsUsd), 3)}`,
            eq: fmtEqCell(Math.abs(cogsUsd))
          });
          rows.push({
            name: `(=) ربح البضاعة (الربح الإجمالي${d.gross_margin_pct != null ? ' — ' + fmt(d.gross_margin_pct, 1) + '%' : ''})`,
            syp: `${gpSyp < 0 ? '-' : ''}${fmt(Math.abs(gpSyp), 0)} ل.س`,
            usd: `${gp < 0 ? '-' : ''}$${fmt(Math.abs(gp), 3)}`,
            eq: fmtEqCell(gp)
          });
          rows.push({
            name: otherImpact > 0.0005 ? '(+) صافي إيرادات وفروقات صرف' : '(-) المصاريف وفروقات الصرف',
            syp: `${fmt(othSyp, 0)} ل.س`,
            usd: `$${fmt(Math.abs(otherImpact), 3)}`,
            eq: fmtEqCell(Math.abs(otherImpact))
          });
          rows.push({
            name: np < 0 ? '(=) صافي خسارة الفترة (بعد المصاريف)' : '(=) صافي ربح الفترة (بعد المصاريف)',
            syp: `${npSyp < 0 ? '-' : ''}${fmt(Math.abs(npSyp), 0)} ل.س`,
            usd: `${np < 0 ? '-' : ''}$${fmt(Math.abs(np), 3)}`,
            eq: fmtEqCell(np)
          });
        }
      }

      const rowsHtml = rows.map(r => r.sec
        ? `<tr style="background:#d5ebe4;font-weight:800;"><td colspan="4" class="bold">${escapeHtmlText(r.title)}</td></tr>`
        : `<tr><td class="bold">${escapeHtmlText(r.name)}</td><td class="num bold">${r.syp}</td><td class="num bold">${r.usd}</td><td class="num bold">${r.eq}</td></tr>`
      ).join('');

      const eqColTitle = isSypMode ? 'الإجمالي المعادل (ل.س)' : 'الإجمالي المعادل ($)';
      const boxCurrUnit = isSypMode ? '(ل.س)' : '($)';
      openStyledPrintPdf({
        reportTitle: `تقرير الموقف المالي التنفيذي ${boxCurrUnit}`,
        metaItems: [
          { label: 'النطاق', value: d.scopeName || 'كافة الفروع' },
          { label: 'فترة الحركة', value: `${d.dateFrom || 'البداية'} ← ${d.dateTo || 'اليوم'}` },
          { label: 'عملة العرض', value: isSypMode ? 'الليرة السورية (ل.س)' : 'الدولار الأمريكي ($)' },
          { label: 'سعر الصرف', value: `${fmt(rate, 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: `رأس المال الأساسي ${boxCurrUnit}`, value: fmtEqCell(d.basic_capital_usd), num: !isSypMode },
          ...(d.show_liquidity !== false ? [{ label: `إجمالي النقدية ${boxCurrUnit}`, value: fmtEqCell(d.cash_usd_equiv), num: !isSypMode, accent: true }] : []),
          { label: `قيمة البضاعة ${boxCurrUnit}`, value: fmtEqCell(d.inventory_usd), num: !isSypMode },
          ...(d.show_period !== false ? [{ label: `صافي المبيعات ${boxCurrUnit}`, value: fmtEqCell(d.net_sales_all_usd), num: !isSypMode, accent: true }] : [])
        ],
        headers: ['البند', 'بالليرة السورية (ل.س)', 'بالدولار ($ USD)', eqColTitle],
        rowsHtml,
        editorial: true,
        footerNote: 'تقرير الموقف المالي صادر عن ' + getCompanyName()
      });
    }

    // --- 1B) Branches Performance Comparison inside «توزيع الصناديق والفروع» ---
    function setOwnerBranchesRange(mode) {
      ownerBrPreset = mode || 'today';
      const now = new Date();
      const today = getLocalIsoDate(now.toISOString());
      const fromEl = document.getElementById('own-br-from');
      const toEl = document.getElementById('own-br-to');
      if (mode === 'year') { fromEl.value = today.slice(0, 5) + '01-01'; toEl.value = today; }
      else { const r = getDateRangePreset(mode); fromEl.value = r.from; toEl.value = r.to; }
      syncOwnerBrFilterChips();
      fetchOwnerBranchesComparison();
    }

    async function fetchOwnerBranchesComparison() {
      const tbody = document.getElementById('own-exec-branches-body');
      if (!tbody) return;
      if (userProfile?.role === 'owner' && !getOwnerPermissions().exec_summary) {
        document.getElementById('own-dist-branches-sec')?.classList.add('hidden');
        return;
      }
      document.getElementById('own-dist-branches-sec')?.classList.remove('hidden');
      const dateFrom = (document.getElementById('own-br-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('own-br-to')?.value || '').trim() || null;

      tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">جاري مقارنة أداء الفروع...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_get_owner_exec_summary', {
        p_date_from: dateFrom, p_date_to: dateTo, p_branch_id: null
      });
      if (error) {
        toast('خطأ في جلب مقارنة الفروع: ' + error.message, 'error');
        tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">تعذر التحميل</td></tr>`;
        return;
      }
      cachedOwnerExecSummary = data;
      renderOwnerBranchesComparisonUI();
    }

    var ownerOverheadMode = 'direct'; // 'direct' | 'sales' | 'equal'
    function setOwnerOverheadMode(mode) {
      ownerOverheadMode = ['direct', 'sales', 'equal'].includes(mode) ? mode : 'direct';
      renderOwnerBranchesComparisonUI();
    }

    function renderOwnerBranchesComparisonUI() {
      const d = cachedOwnerExecSummary;
      if (!d) return;
      const showProf = d.show_profit !== false && d.net_profit_usd !== null;
      document.getElementById('own-exec-count-lbl').textContent = `${fmt(d.sale_count || 0, 0)} فاتورة بيع`;

      const sharedTotal = Number(d.shared_overhead_usd || 0);
      const ohBar = document.getElementById('own-overhead-mode-bar');
      if (ohBar) {
        const showBar = showProf && sharedTotal > 0.001;
        ohBar.classList.toggle('hidden', !showBar);
        if (showBar) {
          const sumTxt = document.getElementById('own-overhead-summary-txt');
          if (sumTxt) {
            sumTxt.textContent = `🌐 المصاريف المشتركة للفترة: $${fmt(sharedTotal, 3)} (مشتريات $${fmt(d.shared_purchasing_exp_usd || 0, 3)} + إدارة $${fmt(d.shared_hq_exp_usd || 0, 3)})`;
          }
          ['direct', 'sales', 'equal'].forEach(m => {
            const btn = document.getElementById(`btn-own-oh-${m}`);
            if (btn) btn.className = ownerOverheadMode === m ? 'btn-primary btn-sm' : 'btn-outline btn-sm';
          });
        } else {
          ownerOverheadMode = 'direct';
        }
      }
      const npTh = document.getElementById('own-br-net-profit-th');
      if (npTh) {
        npTh.textContent = ownerOverheadMode === 'sales'
          ? 'صافي الربح بعد المشترك ($)'
          : (ownerOverheadMode === 'equal' ? 'صافي الربح (مشترك بالتساوي $)' : 'صافي الربح المباشر ($)');
      }

      const branches = d.branches || [];
      document.getElementById('own-exec-branches-body').innerHTML = branches.map(b => {
        const ovBadge = Number(b.override_count || 0) > 0
          ? `<span class="badge ${Number(b.price_diff_usd) < 0 ? 'badge-danger' : 'badge-warning'}">${b.override_count} تعديل (${Number(b.price_diff_usd) >= 0 ? '+' : '-'}$${fmt(Math.abs(b.price_diff_usd), 3)})</span>`
          : '<span class="badge badge-success">مطابق ✓</span>';
        const gp = Number(b.gross_profit_usd || 0);
        const npDirect = Number(b.net_profit_usd || 0);
        const np = ownerOverheadMode === 'sales'
          ? Number(b.net_profit_after_sales_alloc_usd ?? npDirect)
          : (ownerOverheadMode === 'equal' ? Number(b.net_profit_after_equal_alloc_usd ?? npDirect) : npDirect);
        const ohShare = ownerOverheadMode === 'sales'
          ? Number(b.shared_overhead_sales_usd || 0)
          : (ownerOverheadMode === 'equal' ? Number(b.shared_overhead_equal_usd || 0) : 0);
        const ohSubHtml = (showProf && ownerOverheadMode !== 'direct' && ohShare > 0.001)
          ? `<div class="text-xs text-muted" style="font-weight:500;">حصة مشترك: −$${fmt(ohShare, 3)}${ownerOverheadMode === 'sales' ? ` (${fmt(b.sales_share_pct || 0, 1)}%)` : ''}</div>`
          : '';
        return `
          <tr class="tr-br-accent ${getBranchColorClass(b.branch_id, b.branch_name)}">
            <td class="font-bold">${renderBranchBadge(b.branch_id, b.branch_name)}</td>
            <td class="num">${fmt(b.sale_count, 0)}</td>
            <td class="font-bold"><span class="num">${fmt(b.net_sales_syp, 0)}</span> ل.س</td>
            <td class="num font-bold">$${fmt(b.net_sales_all_usd, 3)}</td>
            <td class="num own-prof-col">${showProf ? `${gp < 0 ? '-' : ''}$${fmt(Math.abs(gp), 3)}` : '—'}</td>
            <td class="num font-bold own-prof-col" style="color:${np < 0 ? '#b91c1c' : '#15803d'};">${showProf ? `${np < 0 ? '-' : ''}$${fmt(Math.abs(np), 3)}${ohSubHtml}` : '—'}</td>
            <td>${ovBadge}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد مبيعات في هذه الفترة</td></tr>`;

      const mobBrEl = document.getElementById('own-exec-branches-mobile-feed');
      if (mobBrEl) {
        mobBrEl.innerHTML = branches.length ? branches.map(b => {
          const gp = Number(b.gross_profit_usd || 0);
          const npDirect = Number(b.net_profit_usd || 0);
          const np = ownerOverheadMode === 'sales'
            ? Number(b.net_profit_after_sales_alloc_usd ?? npDirect)
            : (ownerOverheadMode === 'equal' ? Number(b.net_profit_after_equal_alloc_usd ?? npDirect) : npDirect);
          const ovCnt = Number(b.override_count || 0);
          const acc = !showProf ? 'accent-sky' : (np < 0 ? 'accent-red' : 'accent-green');
          return `<div class="sq-card ${acc}" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(b.branch_name || getBranchName(b.branch_id))}</div>
                <div class="sq-card-cat">${fmt(b.sale_count || 0, 0)} فاتورة • ${fmt(b.net_sales_syp || 0, 0)} ل.س</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val">${sqBdi('$' + fmt(b.net_sales_all_usd || 0, 3))}</div>
                <div class="text-xs text-muted">المبيعات</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                ${showProf ? `<span class="sq-mchip is-green">ربح البضاعة: ${sqBdi((gp < 0 ? '-' : '') + '$' + fmt(Math.abs(gp), 3))}</span>` : ''}
                ${showProf ? `<span class="sq-mchip ${np < 0 ? 'is-red' : 'is-sky'}">صافي: ${sqBdi((np < 0 ? '-' : '') + '$' + fmt(Math.abs(np), 3))}</span>` : ''}
                <span class="sq-mchip ${ovCnt > 0 ? 'is-amber' : ''}">${ovCnt > 0 ? ovCnt + ' تعديل سعر' : 'أسعار مطابقة ✓'}</span>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد مبيعات في هذه الفترة</div>`;
      }
      syncOwnerBrFilterChips();
      document.querySelectorAll('#own-panel-liquidity .own-prof-col').forEach(el => el.classList.toggle('hidden', !showProf));
    }


// -------------------------------------------------------------------------
// PART 4: AUDIT HUB & OWNER LIQUIDITY
// -------------------------------------------------------------------------
    // --- 4) Audit Hub (3 Dedicated Sub-Panels: Price Overrides • Settlement Discounts • Approved Bad Debts) ---
    var activeAuditSubPanel = 'aud-sub-prices';
    var cachedOwnerDiscBd = null;

    function backToAuditHubMenu(silent = false) {
      document.getElementById('aud-detail-wrap')?.classList.add('hidden');
      document.getElementById('aud-hub-menu')?.classList.remove('hidden');
      document.querySelectorAll('#own-panel-price-audit .aud-sub-panel').forEach(el => el.classList.add('hidden'));
      document.getElementById('sub-screen-title').textContent = 'رقابة الأسعار والحسومات';
      if (!silent) window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openAuditSubPanel(subId, titleText, skipPush = false) {
      activeAuditSubPanel = subId;
      document.getElementById('aud-hub-menu')?.classList.add('hidden');
      document.getElementById('aud-detail-wrap')?.classList.remove('hidden');
      document.querySelectorAll('#own-panel-price-audit .aud-sub-panel').forEach(el => el.classList.add('hidden'));
      document.getElementById(subId)?.classList.remove('hidden');
      document.getElementById('own-aud-mode-wrap')?.classList.toggle('hidden', subId !== 'aud-sub-prices');
      document.getElementById('sub-screen-title').textContent = titleText;

      const sInp = document.getElementById('own-aud-search');
      if (sInp) {
        sInp.value = '';
        sInp.placeholder = subId === 'aud-sub-prices'
          ? '🔍 ابحث بالمادة أو رقم الفاتورة أو الزبون...'
          : (subId === 'aud-sub-inv-discounts'
            ? '🔍 ابحث برقم الفاتورة أو الزبون أو الفرع أو الملاحظات...'
            : (subId === 'aud-sub-discounts'
              ? '🔍 ابحث باسم الزبون أو المورد أو رقم السند أو الفرع...'
              : (subId === 'aud-sub-cancelled'
                ? '🔍 ابحث برقم السند أو التصنيع أو الفرع أو السبب أو المستخدم...'
                : '🔍 ابحث باسم الزبون أو رقم الدين المعدوم أو الفرع...')));
      }

      syncOwnerAudFilterChips();
      refreshActiveAuditPanel();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(subId);
    }

    var cachedSalesInvoiceDiscounts = null;

    function refreshActiveAuditPanel() {
      if (activeAuditSubPanel === 'aud-sub-prices') {
        fetchSalesPriceAudit();
      } else if (activeAuditSubPanel === 'aud-sub-inv-discounts') {
        fetchSalesInvoiceDiscounts();
      } else if (activeAuditSubPanel === 'aud-sub-cancelled') {
        fetchCancelledAudit();
      } else {
        fetchOwnerDiscountsAndBadDebts();
      }
    }

    function renderActiveAuditSearch() {
      if (activeAuditSubPanel === 'aud-sub-prices') renderSalesPriceAuditTable();
      else if (activeAuditSubPanel === 'aud-sub-inv-discounts') renderSalesInvoiceDiscountsUI();
      else if (activeAuditSubPanel === 'aud-sub-cancelled') renderCancelledAuditTables();
      else renderOwnerDiscountsAndBadDebts();
    }

    async function fetchSalesInvoiceDiscounts() {
      const brBody = document.getElementById('aud-inv-disc-branch-body');
      const rowsBody = document.getElementById('aud-inv-disc-rows-body');
      if (!brBody || !rowsBody) return;
      const dateFrom = (document.getElementById('own-aud-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('own-aud-to')?.value || '').trim() || null;
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const pBr = brVal === 'all' ? null : Number(brVal);

      rowsBody.innerHTML = `<tr><td colspan="10" class="text-muted" style="text-align:center;">جاري تحميل حسومات فواتير البيع...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_get_sales_invoice_discounts', {
        p_date_from: dateFrom, p_date_to: dateTo, p_branch_id: pBr
      });
      if (error) {
        toast('خطأ في جلب حسومات الفواتير: ' + error.message, 'error');
        brBody.innerHTML = `<tr><td colspan="6" class="text-muted" style="text-align:center;">تعذر التحميل</td></tr>`;
        rowsBody.innerHTML = `<tr><td colspan="10" class="text-muted" style="text-align:center;">تعذر تحميل حسومات فواتير البيع</td></tr>`;
        return;
      }
      cachedSalesInvoiceDiscounts = data;
      renderSalesInvoiceDiscountsUI();
    }

    function renderSalesInvoiceDiscountsUI() {
      const d = cachedSalesInvoiceDiscounts;
      if (!d) return;
      const s = d.summary || {};
      const q = (document.getElementById('own-aud-search')?.value || '').trim().toLowerCase();

      document.getElementById('aud-idisc-cnt').textContent = fmt(s.count || 0, 0);
      document.getElementById('aud-idisc-syp').innerHTML = fmtSypHtml(s.total_disc_syp || 0, 0);
      document.getElementById('aud-idisc-usd').textContent = `$${fmt(s.total_disc_all_usd || 0, 3)}`;
      document.getElementById('aud-idisc-pct').textContent = `${fmt(s.disc_pct_of_sales || 0, 2)}%`;

      document.getElementById('aud-inv-disc-branch-body').innerHTML = (d.by_branch || []).map(b => `
        <tr class="tr-br-accent ${getBranchColorClass(b.branch_id, b.branch_name)}">
          <td class="font-bold">${renderBranchBadge(b.branch_id, b.branch_name)}</td>
          <td class="num font-bold"><span>${fmt(b.disc_count, 0)} <span class="text-xs text-muted">/ ${fmt(b.total_inv_count, 0)}</span></span></td>
          <td class="num font-bold" style="color:#b45309;">${fmt(b.disc_syp, 0)} ل.س</td>
          <td class="num">$${fmt(b.disc_usd, 3)}</td>
          <td class="num font-bold" style="color:#b91c1c;">$${fmt(b.disc_all_usd, 3)}</td>
          <td class="num font-bold" style="color:${Number(b.disc_pct_of_sales) >= 5 ? '#b91c1c' : '#b45309'};">${fmt(b.disc_pct_of_sales, 2)}%</td>
        </tr>`).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد حسومات فواتير في هذه الفترة ✓</td></tr>`;

      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const showBrCol = brVal === 'all';
      document.getElementById('aud-idisc-th-br')?.classList.toggle('hidden', !showBrCol);

      const rows = (d.rows || []).filter(r => !q
        || (r.doc_no || '').toLowerCase().includes(q)
        || (r.party_name || '').toLowerCase().includes(q)
        || (r.branch_name || '').toLowerCase().includes(q)
        || (r.notes || '').toLowerCase().includes(q));

      const mobInvDiscEl = document.getElementById('aud-inv-disc-mobile-feed');
      if (mobInvDiscEl) {
        mobInvDiscEl.innerHTML = rows.length ? rows.slice(0, 60).map(r => {
          const dec = r.currency === 'SYP' ? 0 : 3;
          const highDisc = Number(r.discount_pct || 0) >= 5;
          return `<div class="sq-card ${highDisc ? 'accent-red' : 'accent-amber'}" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(r.party_name || 'زبون نقدي')}</div>
                <div class="sq-card-cat">${escapeHtmlText(r.doc_no || '-')} • ${escapeHtmlText(r.branch_name || '')} • ${formatDocDateTime(r.invoice_date, r.created_at)}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:#b91c1c;">−${sqBdi(fmt(r.discount_amount, dec))} ${fmtFriendlyCurr(r.currency)}</div>
                <div class="text-xs text-muted">${fmt(r.discount_pct, 2)}%</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                <span class="sq-mchip">صافي: ${sqBdi(fmt(r.net_total, dec))}</span>
                <span class="sq-mchip is-amber">≈ ${sqBdi('$' + fmt(r.discount_usd, 3))}</span>
                <span class="sq-mchip">${r.price_tier === 'wholesale' ? 'جملة' : 'مفرق'}</span>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد فواتير بيع محسومة في هذه الفترة ✓</div>`;
      }

      renderCappedTableRows({
        tbodyId: 'aud-inv-disc-rows-body',
        rows,
        colspan: 10,
        emptyText: 'لا توجد فواتير بيع محسومة في هذه الفترة ✓',
        expandKey: 'inv_discounts_audit',
        newestFirst: true,
        renderRow: r => {
          const dec = r.currency === 'SYP' ? 0 : 3;
          const tierBadge = r.price_tier === 'wholesale'
            ? '<span class="badge badge-warning">جملة</span>'
            : '<span class="badge badge-gray">مفرق</span>';
          const highDisc = Number(r.discount_pct || 0) >= 5;
          return `
            <tr class="${showBrCol ? 'tr-br-accent ' + getBranchColorClass(r.branch_id, r.branch_name) : ''}" style="${highDisc ? 'background:#fffbeb;' : ''}">
              <td class="text-xs num">${formatDocDateTime(r.invoice_date, r.created_at)}</td>
              <td class="num font-bold">${escapeHtmlText(r.doc_no || '-')}</td>
              <td class="${showBrCol ? '' : 'hidden'}">${renderBranchBadge(r.branch_id, r.branch_name)}</td>
              <td class="font-bold">${escapeHtmlText(r.party_name || 'نقدي')}</td>
              <td>${tierBadge}</td>
              <td class="num">${fmt(r.subtotal, dec)} ${r.currency}</td>
              <td class="num font-bold" style="color:#b91c1c;"><span>${fmt(r.discount_amount, dec)} ${r.currency} <span class="text-xs text-muted">($${fmt(r.discount_usd, 3)})</span></span></td>
              <td class="num font-bold" style="color:${highDisc ? '#b91c1c' : '#b45309'};">${fmt(r.discount_pct, 2)}%</td>
              <td class="num font-bold">${fmt(r.net_total, dec)} ${r.currency}</td>
              <td class="text-xs text-muted">${escapeHtmlText(r.notes || '—')}</td>
            </tr>`;
        }
      });
    }

    function exportSalesInvoiceDiscountsPdf() {
      const d = cachedSalesInvoiceDiscounts;
      const list = d?.rows || [];
      if (!list.length) { toast('لا توجد حسومات فواتير للتصدير في هذه الفترة', 'info'); return; }
      const s = d.summary || {};
      const dateFrom = document.getElementById('own-aud-from')?.value || 'البداية';
      const dateTo = document.getElementById('own-aud-to')?.value || 'اليوم';
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const scopeName = brVal === 'all' ? 'كافة الفروع' : getBranchName(Number(brVal));
      const showBrCol = brVal === 'all';

      const rowsHtml = list.map((r, i) => {
        const dec = r.currency === 'SYP' ? 0 : 3;
        const tierTxt = r.price_tier === 'wholesale' ? 'جملة' : 'مفرق';
        return `<tr>
          <td class="center num">${i + 1}</td>
          <td class="num">${escapeHtmlText(formatDocDateTime(r.invoice_date, r.created_at, { html: false }))}</td>
          <td class="num bold">${escapeHtmlText(r.doc_no || '-')}</td>
          ${showBrCol ? `<td>${escapeHtmlText(r.branch_name || '')}</td>` : ''}
          <td class="bold">${escapeHtmlText(r.party_name || 'نقدي')}</td>
          <td>${tierTxt}</td>
          <td class="num">${fmt(r.subtotal, dec)} ${r.currency}</td>
          <td class="num bold text-danger">${fmt(r.discount_amount, dec)} ${r.currency}</td>
          <td class="num bold">${fmt(r.discount_pct, 2)}%</td>
          <td class="num bold">${fmt(r.net_total, dec)} ${r.currency}</td>
        </tr>`;
      }).join('');

      const headers = showBrCol
        ? ['#', 'التاريخ والوقت', 'الفاتورة', 'الفرع', 'الزبون', 'الفئة', 'الفرعي', 'الحسم', 'النسبة', 'الصافي']
        : ['#', 'التاريخ والوقت', 'الفاتورة', 'الزبون', 'الفئة', 'الفرعي', 'الحسم', 'النسبة', 'الصافي'];

      openStyledPrintPdf({
        reportTitle: 'تقرير رقابة حسومات فواتير البيع',
        metaItems: [{ label: 'الفترة', value: `${dateFrom} ← ${dateTo}` }, { label: 'النطاق', value: scopeName }],
        summaryBoxes: [
          { label: 'عدد الفواتير المحسومة', value: fmt(s.count || 0, 0), num: true },
          { label: 'إجمالي الحسم (ل.س)', value: `${fmt(s.total_disc_syp || 0, 0)} ل.س`, num: true },
          { label: 'المعادل الإجمالي ($)', value: `$${fmt(s.total_disc_all_usd || 0, 3)} (${fmt(s.disc_pct_of_sales || 0, 2)}%)`, num: true, accent: true }
        ],
        headers,
        rowsHtml,
        editorial: true,
        footerNote: 'تقرير حسومات فواتير البيع صادر عن ' + getCompanyName()
      });
    }

    async function fetchCancelledAudit() {
      if (userProfile?.role !== 'admin') return;
      const vBody = document.getElementById('aud-canc-vch-body');
      const mBody = document.getElementById('aud-canc-mfg-body');
      const eBody = document.getElementById('aud-canc-emp-body');
      if (!vBody || !mBody) return;
      const dateFrom = (document.getElementById('own-aud-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('own-aud-to')?.value || '').trim() || null;
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const pBr = brVal === 'all' ? null : Number(brVal);

      vBody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">جاري تحميل السندات الملغاة...</td></tr>`;
      mBody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">جاري تحميل التصنيع الملغى...</td></tr>`;
      if (eBody) eBody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">جاري تحميل حركات العمال الملغاة...</td></tr>`;

      const { data, error } = await sb.rpc('rpc_admin_get_cancelled_audit', {
        p_date_from: dateFrom, p_date_to: dateTo, p_branch_id: pBr
      });
      if (error) {
        toast('خطأ في جلب سجل الملغيات: ' + error.message, 'error');
        vBody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">تعذر تحميل السندات الملغاة</td></tr>`;
        mBody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">تعذر تحميل التصنيع الملغى</td></tr>`;
        if (eBody) eBody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">تعذر تحميل حركات العمال الملغاة</td></tr>`;
        return;
      }
      cachedCancelledAudit = data;
      renderCancelledAuditTables();
    }

    function renderCancelledAuditTables() {
      const d = cachedCancelledAudit;
      if (!d) return;
      const s = d.summary || {};
      const q = (document.getElementById('own-aud-search')?.value || '').trim().toLowerCase();
      const totalCnt = Number(s.cancelled_vouchers_count || 0) + Number(s.voided_mfg_count || 0) + Number(s.cancelled_emp_tx_count || 0);
      const badgeEl = document.getElementById('aud-canc-badge');
      if (badgeEl) badgeEl.textContent = `${fmt(totalCnt, 0)} ملغيات`;
      document.getElementById('aud-canc-vch-cnt').textContent = fmt(s.cancelled_vouchers_count || 0, 0);
      document.getElementById('aud-canc-vch-syp').innerHTML = fmtSypHtml(s.cancelled_vouchers_syp || 0, 0);
      document.getElementById('aud-canc-vch-usd').textContent = `$${fmt(s.cancelled_vouchers_usd || 0, 3)}`;
      document.getElementById('aud-canc-mfg-sum').textContent = `${fmt(s.voided_mfg_count || 0, 0)} • $${fmt(s.voided_mfg_cost_usd || 0, 3)}`;
      const empSumEl = document.getElementById('aud-canc-emp-sum');
      if (empSumEl) empSumEl.innerHTML = `${fmt(s.cancelled_emp_tx_count || 0, 0)} • ${fmtSypHtml(s.cancelled_emp_tx_syp || 0, 0)}`;

      const vTypeMap = {
        receipt_customer: 'قبض زبون', payment_customer: 'دفع عن زبون', payment_supplier: 'دفع مورد',
        expense: 'مصروف', revenue: 'إيراد', fx_exchange: 'تصريف عملة',
        asset_buy: 'شراء أصل', asset_sell: 'بيع أصل',
        liability_pay: 'سداد التزام', liability_in: 'التزام وارد',
        drawings_out: 'مسحوبات', capital_in: 'إيداع رأسمال'
      };

      const vRows = (d.vouchers || []).filter(r => !q
        || (r.doc_no || '').toLowerCase().includes(q)
        || (r.branch_name || '').toLowerCase().includes(q)
        || (r.target_name || '').toLowerCase().includes(q)
        || (r.void_reason || '').toLowerCase().includes(q)
        || (r.reversed_by_name || '').toLowerCase().includes(q)
        || (r.created_by_name || '').toLowerCase().includes(q));

      document.getElementById('aud-canc-vch-body').innerHTML = vRows.map(r => {
        const dec = r.currency === 'SYP' ? 0 : 3;
        const amtHtml = r.currency === 'SYP' ? fmtSypHtml(r.amount, 0) : `<span class="num">$${fmt(r.amount, dec)}</span>`;
        const dtTxt = r.reversal_date ? `${r.reversal_date} <div class="text-xs text-muted">الأصل: ${r.voucher_date}</div>` : (r.voucher_date || '—');
        return `<tr style="background:#fffafa;">
          <td class="text-xs num">${dtTxt}</td>
          <td class="num font-bold">${escapeHtmlText(r.doc_no || '-')}</td>
          <td>${escapeHtmlText(r.branch_name || '-')}</td>
          <td><span class="badge badge-danger">${escapeHtmlText(vTypeMap[r.voucher_type] || r.voucher_type)}</span></td>
          <td class="font-bold">${escapeHtmlText(r.target_name || '-')}</td>
          <td class="font-bold" style="color:#991b1b;">${amtHtml}</td>
          <td class="text-xs"><div>أُنشئ: ${escapeHtmlText(r.created_by_name)}</div><div style="color:#b91c1c;font-weight:700;">أُلغي: ${escapeHtmlText(r.reversed_by_name)}</div></td>
          <td class="text-xs" style="color:#7f1d1d;">${escapeHtmlText(r.void_reason || '—')}</td>
        </tr>`;
      }).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد سندات ملغاة في هذه الفترة ✓</td></tr>`;

      const mRows = (d.manufacturing || []).filter(r => !q
        || (r.doc_no || '').toLowerCase().includes(q)
        || (r.branch_name || '').toLowerCase().includes(q)
        || (r.output_item_name || '').toLowerCase().includes(q)
        || (r.void_reason || '').toLowerCase().includes(q)
        || (r.reversed_by_name || '').toLowerCase().includes(q)
        || (r.created_by_name || '').toLowerCase().includes(q));

      document.getElementById('aud-canc-mfg-body').innerHTML = mRows.map(r => {
        const dtTxt = r.reversal_date ? `${r.reversal_date} <div class="text-xs text-muted">الأصل: ${r.doc_date}</div>` : (r.doc_date || '—');
        return `<tr style="background:#fffdf5;">
          <td class="text-xs num">${dtTxt}</td>
          <td class="num font-bold">${escapeHtmlText(r.doc_no || '-')}</td>
          <td>${escapeHtmlText(r.branch_name || '-')}</td>
          <td class="font-bold">${escapeHtmlText(r.output_item_name || '-')}</td>
          <td class="num font-bold">${fmt(r.output_qty, 3)}</td>
          <td class="num font-bold" style="color:#92400e;">$${fmt(r.total_cost_usd, 3)}</td>
          <td class="text-xs"><div>أُنشئ: ${escapeHtmlText(r.created_by_name)}</div><div style="color:#b91c1c;font-weight:700;">أُلغي: ${escapeHtmlText(r.reversed_by_name)}</div></td>
          <td class="text-xs" style="color:#7f1d1d;">${escapeHtmlText(r.void_reason || '—')}</td>
        </tr>`;
      }).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد أوامر تصنيع ملغاة في هذه الفترة ✓</td></tr>`;

      const eTypeMap = {
        wage_accrual: 'إغلاق فترة', payment: 'دفعة للعامل', absence: 'غياب',
        bonus: 'مكافأة / إضافي', deduction: 'خصم', advance_return: 'استرداد مبلغ'
      };
      const eBodyEl = document.getElementById('aud-canc-emp-body');
      if (eBodyEl) {
        const eRows = (d.employee_transactions || []).filter(r => !q
          || (r.doc_no || '').toLowerCase().includes(q)
          || (r.branch_name || '').toLowerCase().includes(q)
          || (r.employee_name || '').toLowerCase().includes(q)
          || (r.void_reason || '').toLowerCase().includes(q)
          || (r.reversed_by_name || '').toLowerCase().includes(q)
          || (r.created_by_name || '').toLowerCase().includes(q));
        eBodyEl.innerHTML = eRows.map(r => {
          const dtTxt = r.reversal_date ? `${r.reversal_date} <div class="text-xs text-muted">الأصل: ${r.tx_date}</div>` : (r.tx_date || '—');
          return `<tr style="background:#f0fdfa;">
            <td class="text-xs num">${dtTxt}</td>
            <td class="num font-bold">${escapeHtmlText(r.doc_no || '-')}</td>
            <td>${escapeHtmlText(r.branch_name || '-')}</td>
            <td class="font-bold">${escapeHtmlText(r.employee_name || '-')}</td>
            <td><span class="badge badge-info">${escapeHtmlText(eTypeMap[r.tx_type] || r.tx_type)}</span></td>
            <td class="font-bold" style="color:#0f766e;">${fmtSypHtml(r.amount_syp || 0, 0)}</td>
            <td class="text-xs"><div>أُنشئ: ${escapeHtmlText(r.created_by_name)}</div><div style="color:#b91c1c;font-weight:700;">أُلغي: ${escapeHtmlText(r.reversed_by_name)}</div></td>
            <td class="text-xs" style="color:#7f1d1d;">${escapeHtmlText(r.void_reason || '—')}</td>
          </tr>`;
        }).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد حركات عمال ملغاة في هذه الفترة ✓</td></tr>`;
      }
    }

    function exportCancelledAuditPdf() {
      if (!cachedCancelledAudit) { toast('لا توجد بيانات لتصديرها', 'info'); return; }
      const d = cachedCancelledAudit;
      const s = d.summary || {};
      const fFrom = document.getElementById('own-aud-from')?.value || 'البداية';
      const fTo = document.getElementById('own-aud-to')?.value || 'اليوم';
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const brName = brVal === 'all' ? 'كافة الفروع' : getBranchName(Number(brVal));

      const vRows = (d.vouchers || []).map((r, i) => `
        <tr>
          <td class="center num">${i + 1}</td>
          <td class="num">${escapeHtmlText(r.reversal_date || r.voucher_date)}</td>
          <td class="num bold">${escapeHtmlText(r.doc_no)}</td>
          <td>${escapeHtmlText(r.branch_name)}</td>
          <td class="bold">${escapeHtmlText(r.target_name)}</td>
          <td class="num bold">${r.currency === 'SYP' ? fmtSypText(r.amount, 0) : '$' + fmt(r.amount, 3)}</td>
          <td>${escapeHtmlText(r.reversed_by_name)}</td>
          <td>${escapeHtmlText(r.void_reason || '—')}</td>
        </tr>`).join('');

      const mRows = (d.manufacturing || []).map((r, i) => `
        <tr style="background:#fffbeb;">
          <td class="center num">${(d.vouchers || []).length + i + 1}</td>
          <td class="num">${escapeHtmlText(r.reversal_date || r.doc_date)}</td>
          <td class="num bold">${escapeHtmlText(r.doc_no)}</td>
          <td>${escapeHtmlText(r.branch_name)}</td>
          <td class="bold">تصنيع: ${escapeHtmlText(r.output_item_name)} (${fmt(r.output_qty, 3)})</td>
          <td class="num bold">$${fmt(r.total_cost_usd, 3)}</td>
          <td>${escapeHtmlText(r.reversed_by_name)}</td>
          <td>${escapeHtmlText(r.void_reason || '—')}</td>
        </tr>`).join('');

      const eTypeMapPdf = {
        wage_accrual: 'إغلاق فترة', payment: 'دفعة للعامل', absence: 'غياب',
        bonus: 'مكافأة / إضافي', deduction: 'خصم', advance_return: 'استرداد مبلغ'
      };
      const baseOff = (d.vouchers || []).length + (d.manufacturing || []).length;
      const eRows = (d.employee_transactions || []).map((r, i) => `
        <tr style="background:#f0fdfa;">
          <td class="center num">${baseOff + i + 1}</td>
          <td class="num">${escapeHtmlText(r.reversal_date || r.tx_date)}</td>
          <td class="num bold">${escapeHtmlText(r.doc_no)}</td>
          <td>${escapeHtmlText(r.branch_name)}</td>
          <td class="bold">عامل: ${escapeHtmlText(r.employee_name)} (${escapeHtmlText(eTypeMapPdf[r.tx_type] || r.tx_type)})</td>
          <td class="num bold">${fmtSypText(r.amount_syp || 0, 0)}</td>
          <td>${escapeHtmlText(r.reversed_by_name)}</td>
          <td>${escapeHtmlText(r.void_reason || '—')}</td>
        </tr>`).join('');

      openStyledPrintPdf({
        reportTitle: 'تقرير رقابة السندات والتصنيع وحركات العمال الملغاة',
        metaItems: [
          { label: 'الفترة', value: `${fFrom} ← ${fTo}` },
          { label: 'النطاق', value: brName }
        ],
        summaryBoxes: [
          { label: 'السندات الملغاة', value: `${fmt(s.cancelled_vouchers_count || 0, 0)} سند`, num: false },
          { label: 'إجمالي السندات (ل.س)', value: fmtSypText(s.cancelled_vouchers_syp || 0, 0), num: false },
          { label: 'التصنيع الملغى', value: `${fmt(s.voided_mfg_count || 0, 0)} • $${fmt(s.voided_mfg_cost_usd || 0, 3)}`, num: false },
          { label: 'حركات عمال ملغاة', value: `${fmt(s.cancelled_emp_tx_count || 0, 0)} • ${fmtSypText(s.cancelled_emp_tx_syp || 0, 0)}`, num: false, accent: true }
        ],
        headers: ['#', 'تاريخ الإلغاء', 'الرقم', 'الفرع', 'الجهة / المنتج / العامل', 'القيمة', 'أُلغي بواسطة', 'سبب الإلغاء'],
        rowsHtml: (vRows + mRows + eRows) || '<tr><td colspan="8" class="center">لا توجد مستندات ملغاة في هذه الفترة ✓</td></tr>',
        editorial: true,
        footerNote: 'تقرير رقابي سري — المحاسب الرئيسي فقط'
      });
    }

    function setPriceAuditRange(mode) {
      ownerAudPreset = mode || 'month';
      const r = getDateRangePreset(mode);
      document.getElementById('own-aud-from').value = r.from;
      document.getElementById('own-aud-to').value = r.to;
      syncOwnerAudFilterChips();
      refreshActiveAuditPanel();
    }

    async function fetchSalesPriceAudit() {
      const tbody = document.getElementById('aud-lines-body');
      if (!tbody) return;
      const dateFrom = (document.getElementById('own-aud-from')?.value || '').trim() || null;
      const dateTo = (document.getElementById('own-aud-to')?.value || '').trim() || null;
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const pBr = brVal === 'all' ? null : Number(brVal);
      const onlyOv = (document.getElementById('own-aud-mode')?.value || 'overrides') === 'overrides';

      tbody.innerHTML = `<tr><td colspan="10" class="text-muted" style="text-align:center;">جاري تدقيق أسعار المبيعات...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_get_sales_price_audit', {
        p_date_from: dateFrom, p_date_to: dateTo, p_branch_id: pBr, p_only_overrides: onlyOv
      });
      if (error) {
        toast('خطأ في جلب تقرير الرقابة: ' + error.message, 'error');
        tbody.innerHTML = `<tr><td colspan="10" class="text-muted" style="text-align:center;">تعذر تحميل التقرير</td></tr>`;
        return;
      }
      cachedSalesPriceAudit = data;
      renderSalesPriceAuditTable();
    }

    async function fetchOwnerDiscountsAndBadDebts(dateFromArg = undefined, dateToArg = undefined, pBrArg = undefined) {
      const dBody = document.getElementById('aud-discounts-body');
      const bBody = document.getElementById('aud-bad-debts-body');
      if (!dBody || !bBody) return;
      const dateFrom = dateFromArg !== undefined ? dateFromArg : ((document.getElementById('own-aud-from')?.value || '').trim() || null);
      const dateTo = dateToArg !== undefined ? dateToArg : ((document.getElementById('own-aud-to')?.value || '').trim() || null);
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const pBr = pBrArg !== undefined ? pBrArg : (brVal === 'all' ? null : Number(brVal));

      if (activeAuditSubPanel === 'aud-sub-discounts') {
        dBody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">جاري تحميل حسومات السداد...</td></tr>`;
      } else if (activeAuditSubPanel === 'aud-sub-bad-debts') {
        bBody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">جاري تحميل سجل الديون المعدومة...</td></tr>`;
      }

      const { data, error } = await sb.rpc('rpc_get_owner_discounts_and_bad_debts', {
        p_date_from: dateFrom, p_date_to: dateTo, p_branch_id: pBr
      });
      if (error) {
        toast('خطأ في جلب البيانات: ' + error.message, 'error');
        dBody.innerHTML = `<tr><td colspan="9" class="text-muted" style="text-align:center;">تعذر تحميل الحسومات</td></tr>`;
        bBody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">تعذر تحميل الديون المعدومة</td></tr>`;
        return;
      }
      cachedOwnerDiscBd = data;
      renderOwnerDiscountsAndBadDebts();
    }

    function renderOwnerDiscountsAndBadDebts() {
      const d = cachedOwnerDiscBd;
      if (!d) return;
      const s = d.summary || {};
      const q = (document.getElementById('own-aud-search')?.value || '').trim().toLowerCase();

      document.getElementById('aud-cdisc-cnt').textContent = fmt(s.cust_disc_count || 0, 0);
      document.getElementById('aud-cdisc-usd').textContent = `$${fmt(s.cust_disc_all_usd || 0, 3)}`;
      document.getElementById('aud-sdisc-cnt').textContent = fmt(s.supp_disc_count || 0, 0);
      document.getElementById('aud-sdisc-usd').textContent = `$${fmt(s.supp_disc_all_usd || 0, 3)}`;

      const discRows = (d.discount_rows || []).filter(r => !q
        || (r.party_name || '').toLowerCase().includes(q)
        || (r.doc_no || '').toLowerCase().includes(q)
        || (r.branch_name || '').toLowerCase().includes(q));

      document.getElementById('aud-discounts-body').innerHTML = discRows.map(r => {
        const isCust = r.voucher_type === 'receipt_customer';
        const dec = r.currency === 'SYP' ? 0 : 3;
        const cashParts = [];
        if (Number(r.paid_syp || 0) > 0) cashParts.push(`${fmt(r.paid_syp, 0)} ل.س`);
        if (Number(r.paid_usd || 0) > 0) cashParts.push(`$${fmt(r.paid_usd, 3)}`);
        return `
          <tr class="tr-br-accent ${getBranchColorClass(r.branch_id, r.branch_name)}" style="${isCust ? 'background:#fffbeb;' : 'background:#f0fdf4;'}">
            <td class="text-xs num">${formatDocDateTime(r.voucher_date, r.created_at)}</td>
            <td class="num font-bold">${escapeHtmlText(r.doc_no || '-')}</td>
            <td>${isCust ? '<span class="badge badge-warning">حسم لزبون</span>' : '<span class="badge badge-success">حسم من مورد</span>'}</td>
            <td>${renderBranchBadge(r.branch_id, r.branch_name)}</td>
            <td class="font-bold">${escapeHtmlText(r.party_name)}</td>
            <td class="text-xs">${cashParts.join(' + ') || '—'}</td>
            <td class="num font-bold" style="color:${isCust ? '#b45309' : '#15803d'};"><span>${fmt(r.discount_amount, dec)} ${r.currency} <span class="text-xs text-muted">($${fmt(r.discount_usd, 3)})</span></span></td>
            <td class="num font-bold">${fmt(r.settled_amount, dec)} ${r.currency}</td>
            <td class="text-xs text-muted">${escapeHtmlText(r.notes || '—')}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="9" class="text-muted" style="text-align:center;">لا توجد حسومات سداد في هذه الفترة ✓</td></tr>`;

      const bdRows = (d.bad_debt_rows || []).filter(r => !q
        || (r.party_name || '').toLowerCase().includes(q)
        || (r.doc_no || '').toLowerCase().includes(q)
        || (r.branch_name || '').toLowerCase().includes(q));

      document.getElementById('aud-bd-count-badge').textContent = `${fmt(s.bad_debt_count || 0, 0)} ديون معدومة`;
      document.getElementById('aud-bd-syp').innerHTML = fmtSypHtml(s.bad_debt_syp || 0, 0);
      document.getElementById('aud-bd-usd').textContent = `$${fmt(s.bad_debt_usd || 0, 3)}`;
      document.getElementById('aud-bd-all-usd').textContent = `$${fmt(s.bad_debt_all_usd || 0, 3)}`;

      const mobDiscEl = document.getElementById('aud-discounts-mobile-feed');
      if (mobDiscEl) {
        mobDiscEl.innerHTML = discRows.length ? discRows.map(r => {
          const isCust = r.voucher_type === 'receipt_customer';
          const dec = r.currency === 'SYP' ? 0 : 3;
          return `<div class="sq-card ${isCust ? 'accent-amber' : 'accent-green'}" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(r.party_name)}</div>
                <div class="sq-card-cat">${escapeHtmlText(r.doc_no || '-')} • ${escapeHtmlText(r.branch_name || '')} • ${formatDocDateTime(r.voucher_date, r.created_at)}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:${isCust ? '#b45309' : '#15803d'};">${sqBdi(fmt(r.discount_amount, dec))} ${fmtFriendlyCurr(r.currency)}</div>
                <div class="text-xs text-muted">≈ ${sqBdi('$' + fmt(r.discount_usd, 3))}</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                <span class="sq-mchip ${isCust ? 'is-amber' : 'is-green'}">${isCust ? 'حسم لزبون' : 'حسم من مورد'}</span>
                <span class="sq-mchip">المنزّل: ${sqBdi(fmt(r.settled_amount, dec))}</span>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد حسومات سداد في هذه الفترة ✓</div>`;
      }

      const mobBdEl = document.getElementById('aud-bad-debts-mobile-feed');
      if (mobBdEl) {
        mobBdEl.innerHTML = bdRows.length ? bdRows.map(r => {
          const dec = r.currency === 'SYP' ? 0 : 3;
          return `<div class="sq-card accent-red" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(r.party_name)}</div>
                <div class="sq-card-cat">${escapeHtmlText(r.doc_no || '-')} • ${escapeHtmlText(r.branch_name || '')} • ${formatDocDateTime(r.writeoff_date, r.requested_at || r.created_at)}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:#b91c1c;">${sqBdi(fmt(r.amount, dec))} ${fmtFriendlyCurr(r.currency)}</div>
                <div class="text-xs text-muted">≈ ${sqBdi('$' + fmt(r.amount_usd, 3))}</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <span class="text-xs text-muted">${escapeHtmlText(r.reason || '—')}</span>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد ديون معدومة معتمدة في هذه الفترة ✓</div>`;
      }

      document.getElementById('aud-bad-debts-body').innerHTML = bdRows.map(r => {
        const dec = r.currency === 'SYP' ? 0 : 3;
        return `
          <tr class="tr-br-accent ${getBranchColorClass(r.branch_id, r.branch_name)}" style="background:#fef2f2;">
            <td class="text-xs num">${formatDocDateTime(r.writeoff_date, r.requested_at || r.created_at)}</td>
            <td class="num font-bold">${escapeHtmlText(r.doc_no || '-')}</td>
            <td>${renderBranchBadge(r.branch_id, r.branch_name)}</td>
            <td class="font-bold">${escapeHtmlText(r.party_name)}</td>
            <td class="num font-bold" style="color:#b91c1c;">${fmt(r.amount, dec)} ${r.currency}</td>
            <td class="num font-bold" style="color:#991b1b;">$${fmt(r.amount_usd, 3)}</td>
            <td class="text-xs">${escapeHtmlText(r.reason || '-')}${r.review_notes ? ` — ${escapeHtmlText(r.review_notes)}` : ''}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد ديون معدومة معتمدة في هذه الفترة ✓</td></tr>`;
    }

    function exportDiscountsAndBadDebtsPdf(scope = 'all') {
      const d = cachedOwnerDiscBd;
      const dateFrom = document.getElementById('own-aud-from')?.value || 'البداية';
      const dateTo = document.getElementById('own-aud-to')?.value || 'اليوم';
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const scopeName = brVal === 'all' ? 'كافة الفروع' : getBranchName(Number(brVal));
      const s = d?.summary || {};

      if (scope === 'discounts') {
        const list = d?.discount_rows || [];
        if (!list.length) { toast('لا توجد حسومات سداد للتصدير في هذه الفترة', 'info'); return; }
        const rowsHtml = list.map((r, i) => {
          const dec = r.currency === 'SYP' ? 0 : 3;
          const isCust = r.voucher_type === 'receipt_customer';
          return `<tr>
            <td class="center num">${i + 1}</td>
            <td class="num">${escapeHtmlText(r.voucher_date)}</td>
            <td class="num bold">${escapeHtmlText(r.doc_no)}</td>
            <td class="bold">${isCust ? 'حسم سداد لزبون' : 'حسم مكتسب من مورد'}</td>
            <td>${escapeHtmlText(r.branch_name)}</td>
            <td class="bold">${escapeHtmlText(r.party_name)}</td>
            <td class="num bold">${fmt(r.discount_amount, dec)} ${r.currency}</td>
            <td class="num bold">$${fmt(r.discount_usd, 3)}</td>
            <td>${escapeHtmlText(r.notes || '-')}</td>
          </tr>`;
        }).join('');
        openStyledPrintPdf({
          reportTitle: 'تقرير رقابة حسومات السداد (الزبائن والموردون)',
          metaItems: [{ label: 'الفترة', value: `${dateFrom} ← ${dateTo}` }, { label: 'النطاق', value: scopeName }],
          summaryBoxes: [
            { label: 'حسومات للزبائن ($)', value: `$${fmt(s.cust_disc_all_usd || 0, 3)} (${s.cust_disc_count || 0})`, num: true },
            { label: 'حسومات من الموردين ($)', value: `$${fmt(s.supp_disc_all_usd || 0, 3)} (${s.supp_disc_count || 0})`, num: true, accent: true }
          ],
          headers: ['#', 'التاريخ', 'السند', 'النوع', 'الفرع', 'الطرف', 'قيمة الحسم', 'المعادل ($)', 'الملاحظات'],
          rowsHtml,
          editorial: true,
          footerNote: 'تقرير حسومات السداد صادر عن ' + getCompanyName()
        });
        return;
      }

      if (scope === 'bad_debts') {
        const list = d?.bad_debt_rows || [];
        if (!list.length) { toast('لا توجد ديون معدومة معتمدة للتصدير في هذه الفترة', 'info'); return; }
        const rowsHtml = list.map((r, i) => {
          const dec = r.currency === 'SYP' ? 0 : 3;
          return `<tr class="row-return">
            <td class="center num">${i + 1}</td>
            <td class="num">${escapeHtmlText(r.writeoff_date)}</td>
            <td class="num bold">${escapeHtmlText(r.doc_no)}</td>
            <td>${escapeHtmlText(r.branch_name)}</td>
            <td class="bold">${escapeHtmlText(r.party_name)}</td>
            <td class="num bold">${fmt(r.amount, dec)} ${r.currency}</td>
            <td class="num bold">$${fmt(r.amount_usd, 3)}</td>
            <td>${escapeHtmlText(r.reason || '-')}${r.review_notes ? ' — ' + escapeHtmlText(r.review_notes) : ''}</td>
          </tr>`;
        }).join('');
        openStyledPrintPdf({
          reportTitle: 'تقرير سجل الديون المعدومة المعتمدة',
          metaItems: [{ label: 'الفترة', value: `${dateFrom} ← ${dateTo}` }, { label: 'النطاق', value: scopeName }],
          summaryBoxes: [
            { label: 'عدد الديون المعدومة', value: fmt(s.bad_debt_count || 0, 0), num: true },
            { label: 'بالليرة السورية', value: `${fmt(s.bad_debt_syp || 0, 0)} ل.س`, num: true },
            { label: 'الإجمالي المعادل ($)', value: `$${fmt(s.bad_debt_all_usd || 0, 3)}`, num: true, accent: true }
          ],
          headers: ['#', 'التاريخ', 'الرقم', 'الفرع', 'الزبون', 'المبلغ المعدوم', 'المعادل ($)', 'السبب والملاحظات'],
          rowsHtml,
          editorial: true,
          footerNote: 'سجل الديون المعدومة صادر عن ' + getCompanyName()
        });
        return;
      }

      if (!d || (!(d.discount_rows || []).length && !(d.bad_debt_rows || []).length)) {
        toast('لا توجد حسومات سداد أو ديون معدومة للتصدير في هذه الفترة', 'info');
        return;
      }
      const combinedRows = [
        ...(d.discount_rows || []).map(r => ({
          date: r.voucher_date, doc: r.doc_no,
          kind: r.voucher_type === 'receipt_customer' ? 'حسم سداد لزبون' : 'حسم مكتسب من مورد',
          branch: r.branch_name, party: r.party_name,
          amt: `${fmt(r.discount_amount, r.currency === 'SYP' ? 0 : 3)} ${r.currency}`,
          usd: `$${fmt(r.discount_usd, 3)}`, note: r.notes || '-', cls: ''
        })),
        ...(d.bad_debt_rows || []).map(r => ({
          date: r.writeoff_date, doc: r.doc_no, kind: 'دين معدوم معتمد',
          branch: r.branch_name, party: r.party_name,
          amt: `${fmt(r.amount, r.currency === 'SYP' ? 0 : 3)} ${r.currency}`,
          usd: `$${fmt(r.amount_usd, 3)}`, note: r.reason || '-', cls: 'class="row-return"'
        }))
      ].sort((a, b) => String(b.date).localeCompare(String(a.date)));
      const rowsHtml = combinedRows.map((r, i) => `<tr ${r.cls}>
        <td class="center num">${i + 1}</td><td class="num">${escapeHtmlText(r.date)}</td>
        <td class="num bold">${escapeHtmlText(r.doc)}</td><td class="bold">${escapeHtmlText(r.kind)}</td>
        <td>${escapeHtmlText(r.branch)}</td><td class="bold">${escapeHtmlText(r.party)}</td>
        <td class="num bold">${r.amt}</td><td class="num bold">${r.usd}</td><td>${escapeHtmlText(r.note)}</td>
      </tr>`).join('');
      openStyledPrintPdf({
        reportTitle: 'تقرير رقابة حسومات السداد والديون المعدومة',
        metaItems: [{ label: 'الفترة', value: `${dateFrom} ← ${dateTo}` }, { label: 'النطاق', value: scopeName }],
        summaryBoxes: [
          { label: 'حسومات للزبائن ($)', value: `$${fmt(s.cust_disc_all_usd || 0, 3)} (${s.cust_disc_count || 0})`, num: true },
          { label: 'حسومات من الموردين ($)', value: `$${fmt(s.supp_disc_all_usd || 0, 3)} (${s.supp_disc_count || 0})`, num: true },
          { label: 'الديون المعدومة ($)', value: `$${fmt(s.bad_debt_all_usd || 0, 3)} (${s.bad_debt_count || 0})`, num: true, accent: true }
        ],
        headers: ['#', 'التاريخ', 'السند', 'النوع', 'الفرع', 'الطرف', 'المبلغ', 'المعادل ($)', 'السبب / الملاحظات'],
        rowsHtml,
        editorial: true,
        footerNote: 'تقرير حسومات السداد والديون المعدومة صادر عن ' + getCompanyName()
      });
    }

    function renderSalesPriceAuditTable() {
      const d = cachedSalesPriceAudit;
      if (!d) return;
      const s = d.summary || {};
      const diffAll = Number(s.total_diff_all_usd || 0);
      document.getElementById('aud-kpi-total').textContent = fmt(s.total_lines || 0, 0);
      document.getElementById('aud-kpi-ov').textContent = fmt(s.override_lines || 0, 0);
      document.getElementById('aud-kpi-lower').textContent = fmt(s.lower_count || 0, 0);
      const diffEl = document.getElementById('aud-kpi-diff');
      diffEl.textContent = `${diffAll > 0 ? '+' : (diffAll < 0 ? '-' : '')}$${fmt(Math.abs(diffAll), 3)}`;
      diffEl.style.color = diffAll < 0 ? '#b91c1c' : '#14532d';

      document.getElementById('aud-branch-sum-body').innerHTML = (d.by_branch || []).map(b => {
        const bd = Number(b.diff_all_usd || 0);
        return `
          <tr class="tr-br-accent ${getBranchColorClass(b.branch_id, b.branch_name)}">
            <td class="font-bold">${renderBranchBadge(b.branch_id, b.branch_name)}</td>
            <td class="num">${fmt(b.total_lines, 0)}</td>
            <td class="num font-bold">${fmt(b.override_count, 0)}</td>
            <td class="num font-bold" style="color:${Number(b.lower_count) > 0 ? '#b91c1c' : '#15803d'};">${fmt(b.lower_count, 0)}</td>
            <td class="num" style="color:#0369a1;">${fmt(b.higher_count, 0)}</td>
            <td class="num font-bold" style="color:${bd < 0 ? '#b91c1c' : '#15803d'};">${bd > 0 ? '+' : (bd < 0 ? '-' : '')}$${fmt(Math.abs(bd), 3)}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد مبيعات في هذه الفترة</td></tr>`;

      const q = (document.getElementById('own-aud-search')?.value || '').trim().toLowerCase();
      const rows = (d.rows || []).filter(r => {
        if (!q) return true;
        return (r.item_name || '').toLowerCase().includes(q)
          || (r.doc_no || '').toLowerCase().includes(q)
          || (r.branch_name || '').toLowerCase().includes(q)
          || (r.party_name || '').toLowerCase().includes(q);
      });
      lastFilteredPriceAuditRows = rows;
      const audBrVal = document.getElementById('own-aud-branch')?.value || 'all';
      const showAudBrCol = audBrVal === 'all';
      document.getElementById('aud-th-br')?.classList.toggle('hidden', !showAudBrCol);

      const mobPriceEl = document.getElementById('aud-lines-mobile-feed');
      if (mobPriceEl) {
        mobPriceEl.innerHTML = rows.length ? rows.slice(0, 60).map(r => {
          const dec = r.currency === 'SYP' ? 0 : 3;
          const ld = Number(r.line_diff || 0);
          const isLower = r.override_dir === 'lower';
          const isHigher = r.override_dir === 'higher';
          const acc = isLower ? 'accent-red' : (isHigher ? 'accent-sky' : 'accent-green');
          return `<div class="sq-card ${acc}" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(r.item_name)}</div>
                <div class="sq-card-cat">${escapeHtmlText(r.doc_no)} • ${escapeHtmlText(r.branch_name || '')} • ${formatDocDateTime(r.invoice_date, r.created_at)}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val" style="color:${ld < 0 ? '#b91c1c' : (ld > 0 ? '#15803d' : 'inherit')};">${sqBdi((ld > 0 ? '+' : (ld < 0 ? '-' : '')) + fmt(Math.abs(ld), dec))} ${fmtFriendlyCurr(r.currency)}</div>
                <div class="text-xs text-muted">${isLower ? 'أقل من الرسمي' : (isHigher ? 'أعلى من الرسمي' : 'مطابق')}</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                <span class="sq-mchip">كمية: ${sqBdi(fmt(r.qty, 3))}</span>
                <span class="sq-mchip">رسمي: ${sqBdi(fmt(r.catalog_price, dec))}</span>
                <span class="sq-mchip ${isLower ? 'is-red' : 'is-sky'}">فعلي: ${sqBdi(fmt(r.actual_price, dec))}</span>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد بنود مطابقة للفلتر الحالي ✓</div>`;
      }

      renderCappedTableRows({
        tbodyId: 'aud-lines-body',
        rows,
        colspan: 10,
        emptyText: 'لا توجد بنود مطابقة للفلتر الحالي ✓',
        expandKey: 'price_audit',
        newestFirst: true,
        renderRow: r => {
          const dec = r.currency === 'SYP' ? 0 : 3;
          const ld = Number(r.line_diff || 0);
          const isLower = r.override_dir === 'lower';
          const isHigher = r.override_dir === 'higher';
          const badge = isLower
            ? '<span class="badge badge-danger">أقل من الرسمي ⬇️</span>'
            : (isHigher ? '<span class="badge badge-info">أعلى من الرسمي ⬆️</span>' : '<span class="badge badge-success">مطابق ✓</span>');
          const mixedHint = r.is_mixed_tier ? (r.price_tier === 'wholesale' ? ' <span class="badge badge-info" title="بند جملة ضمن فاتورة مفرق">ضمن مفرق</span>' : ' <span class="badge badge-info" title="بند مفرق ضمن فاتورة جملة">ضمن جملة</span>') : '';
          const tierBadge = (r.price_tier === 'wholesale' ? '<span class="badge badge-warning">جملة</span>' : '<span class="badge badge-gray">مفرق</span>') + mixedHint;
          return `
            <tr class="${showAudBrCol ? 'tr-br-accent ' + getBranchColorClass(r.branch_id, r.branch_name) : ''}" style="${isLower ? 'background:#fef2f2;' : ''}">
              <td class="text-xs num">${formatDocDateTime(r.invoice_date, r.created_at)}</td>
              <td class="num font-bold">${escapeHtmlText(r.doc_no)}</td>
              <td class="${showAudBrCol ? '' : 'hidden'}">${renderBranchBadge(r.branch_id, r.branch_name)}</td>
              <td class="font-bold">${escapeHtmlText(r.item_name)}</td>
              <td>${tierBadge}</td>
              <td class="num">${fmt(r.qty, 3)}</td>
              <td class="num">${fmt(r.catalog_price, dec)} ${r.currency}</td>
              <td class="num font-bold" style="color:${isLower ? '#b91c1c' : (isHigher ? '#0369a1' : 'inherit')};">${fmt(r.actual_price, dec)} ${r.currency}</td>
              <td class="num font-bold" style="color:${ld < 0 ? '#b91c1c' : (ld > 0 ? '#15803d' : 'var(--muted)')};">${ld > 0 ? '+' : (ld < 0 ? '-' : '')}${fmt(Math.abs(ld), dec)} ${r.currency}</td>
              <td>${badge}</td>
            </tr>`;
        }
      });
    }

    function exportSalesPriceAuditPdf() {
      const rows = lastFilteredPriceAuditRows || [];
      if (!rows.length) { toast('لا توجد بيانات في الجدول للتصدير', 'info'); return; }
      const s = cachedSalesPriceAudit?.summary || {};
      const dateFrom = document.getElementById('own-aud-from')?.value || 'البداية';
      const dateTo = document.getElementById('own-aud-to')?.value || 'اليوم';
      const brVal = document.getElementById('own-aud-branch')?.value || 'all';
      const scopeName = brVal === 'all' ? 'كافة الفروع' : getBranchName(Number(brVal));
      const diffAll = Number(s.total_diff_all_usd || 0);

      const showBranchCol = brVal === 'all';
      const rowsHtml = rows.map((r, i) => {
        const dec = r.currency === 'SYP' ? 0 : 3;
        const ld = Number(r.line_diff || 0);
        const isLower = r.override_dir === 'lower';
        const stTxt = isLower ? 'أقل من الرسمي' : (r.override_dir === 'higher' ? 'أعلى من الرسمي' : 'مطابق');
        return `<tr ${isLower ? 'class="row-return"' : ''}>
          <td class="center num">${i + 1}</td>
          <td class="num">${escapeHtmlText(r.invoice_date)}</td>
          <td class="num bold">${escapeHtmlText(r.doc_no)}</td>
          ${showBranchCol ? `<td>${escapeHtmlText(r.branch_name)}</td>` : ''}
          <td class="bold">${escapeHtmlText(r.item_name)}</td>
          <td class="num">${fmt(r.qty, 3)}</td>
          <td class="num">${fmt(r.catalog_price, dec)} ${r.currency}</td>
          <td class="num bold">${fmt(r.actual_price, dec)} ${r.currency}</td>
          <td class="num bold">${ld > 0 ? '+' : (ld < 0 ? '-' : '')}${fmt(Math.abs(ld), dec)}</td>
          <td class="bold">${stTxt}</td>
        </tr>`;
      }).join('');

      const audHeaders = showBranchCol
        ? ['#', 'التاريخ', 'الفاتورة', 'الفرع', 'المادة', 'الكمية', 'الرسمي', 'الفعلي', 'الفرق', 'الحالة']
        : ['#', 'التاريخ', 'الفاتورة', 'المادة', 'الكمية', 'الرسمي', 'الفعلي', 'الفرق', 'الحالة'];

      openStyledPrintPdf({
        reportTitle: 'تقرير رقابة مبيعات الفروع وتعديلات الأسعار',
        metaItems: [
          { label: 'الفترة', value: `${dateFrom} ← ${dateTo}` },
          { label: 'النطاق', value: scopeName }
        ],
        summaryBoxes: [
          { label: 'بنود معدّلة السعر', value: fmt(s.override_lines || 0, 0), num: true },
          { label: 'بيع بأقل من الرسمي', value: fmt(s.lower_count || 0, 0), num: true },
          { label: 'صافي أثر الفروقات ($)', value: `${diffAll > 0 ? '+' : (diffAll < 0 ? '-' : '')}$${fmt(Math.abs(diffAll), 3)}`, num: true, accent: true }
        ],
        headers: audHeaders,
        rowsHtml,
        editorial: true,
        footerNote: 'تقرير رقابة أسعار البيع صادر عن ' + getCompanyName()
      });
    }

    // --- 5) Owner Liquidity & Receivables/Payables ---
    async function fetchOwnerDistAndBranches() {
      const p = userProfile?.role === 'owner' ? getOwnerPermissions() : DEFAULT_OWNER_PERMS;
      setOwnerDistView(ownerDistActiveView);

      const tasks = [];
      if (p.liquidity) tasks.push(fetchOwnerLiquidity());
      if (p.exec_summary) tasks.push(fetchOwnerBranchesComparison());
      await Promise.all(tasks);
    }

    async function fetchOwnerLiquidity() {
      const cbBody = document.getElementById('liq-cashboxes-body');
      if (!cbBody) return;
      cbBody.innerHTML = `<tr><td colspan="4" class="text-muted" style="text-align:center;">جاري تحديث أرصدة الصناديق والذمم...</td></tr>`;
      const { data, error } = await sb.rpc('rpc_get_owner_liquidity');
      if (error) {
        toast('خطأ في جلب توزيع الصناديق والذمم: ' + error.message, 'error');
        cbBody.innerHTML = `<tr><td colspan="4" class="text-muted" style="text-align:center;">تعذر التحميل</td></tr>`;
        return;
      }
      cachedOwnerLiquidity = data;
      renderOwnerLiquidityUI();
    }

    function renderOwnerLiquidityUI() {
      const d = cachedOwnerLiquidity;
      if (!d) return;
      const cb = getFilteredOwnerCashboxes(d);

      // Update Owner top header strip in sync with non-HQ cashboxes
      if (userProfile?.role === 'owner') {
        document.getElementById('hdr-cash-syp').innerHTML = fmtSypHtml(cb.totalSyp, 0);
        document.getElementById('hdr-cash-usd').innerHTML = fmtUsdHtml(cb.totalUsd, 3);
      }

      const totLbl = document.getElementById('own-dist-cb-tot-lbl');
      if (totLbl) {
        totLbl.innerHTML = `الإجمالي: <span class="num">${fmt(cb.totalSyp, 0)}</span> ل.س • <span class="num">$${fmt(cb.totalUsd, 3)}</span> (<span class="num">$${fmt(cb.totalUsdEquiv, 3)}</span>)`;
      }

      document.getElementById('liq-cashboxes-body').innerHTML = (cb.list.map(c => {
        const tag = c.branch_type === 'hq' ? ' <span class="badge badge-info">الإدارة</span>' : (c.branch_type === 'purchasing' ? ' <span class="badge badge-warning">مشتريات</span>' : '');
        return `
          <tr class="tr-br-accent ${getBranchColorClass(c.branch_id, c.branch_name)}">
            <td class="font-bold">${renderBranchBadge(c.branch_id, c.branch_name)}${tag}</td>
            <td class="font-bold"><span class="num">${fmt(c.syp_balance, 0)}</span> ل.س</td>
            <td class="num font-bold">$${fmt(c.usd_balance, 3)}</td>
            <td class="num font-bold" style="color:var(--primary-dark);">$${fmt(c.total_usd_equiv, 3)}</td>
          </tr>`;
      }).join('') + (cb.list.length ? `
          <tr style="background:#dcfce7;font-weight:800;">
            <td class="font-bold" style="color:#14532d;">الإجمالي الفعلي للصناديق (${cb.list.length})</td>
            <td class="font-bold" style="color:#14532d;"><span class="num">${fmt(cb.totalSyp, 0)}</span> ل.س</td>
            <td class="num font-bold" style="color:#14532d;">$${fmt(cb.totalUsd, 3)}</td>
            <td class="num font-bold" style="color:#14532d;">$${fmt(cb.totalUsdEquiv, 3)}</td>
          </tr>` : '')) || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لا توجد صناديق</td></tr>`;

      const renderPartyMini = (arr, emptyMsg) => (arr || []).map(p => {
        const dec = p.currency === 'SYP' ? 0 : 3;
        const valCell = p.currency === 'SYP'
          ? `<span class="num">${fmt(p.balance_native, 0)}</span> ل.س`
          : `<span class="num">$${fmt(p.balance_native, dec)}</span>`;
        return `
          <tr>
            <td class="font-bold">${escapeHtmlText(p.name)}${p.phone ? `<div class="text-xs text-muted num">${escapeHtmlText(p.phone)}</div>` : ''}</td>
            <td class="font-bold">${valCell}</td>
            <td class="num">$${fmt(p.balance_usd_equiv, 3)}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="3" class="text-muted" style="text-align:center;">${emptyMsg}</td></tr>`;

      document.getElementById('liq-top-cust-body').innerHTML = renderPartyMini(d.top_customers, 'لا توجد ذمم على الزبائن ✓');
      document.getElementById('liq-top-supp-body').innerHTML = renderPartyMini(d.top_suppliers, 'لا توجد ذمم للموردين ✓');

      // Hero Cash Totals + Mobile 2-Line Cards
      const hEq = document.getElementById('own-dist-cb-hero-eq');
      const hSyp = document.getElementById('own-dist-cb-hero-syp');
      const hUsd = document.getElementById('own-dist-cb-hero-usd');
      if (hEq) hEq.innerHTML = sqBdi('$' + fmt(cb.totalUsdEquiv, 3));
      if (hSyp) hSyp.innerHTML = `${sqBdi(fmt(cb.totalSyp, 0))} ل.س`;
      if (hUsd) hUsd.innerHTML = sqBdi('$' + fmt(cb.totalUsd, 3));

      const mobCb = document.getElementById('liq-cashboxes-mobile-feed');
      if (mobCb) {
        mobCb.innerHTML = cb.list.length ? cb.list.map(c => {
          const tag = c.branch_type === 'purchasing' ? 'مشتريات' : (c.branch_type === 'hq' ? 'الإدارة' : 'فرع');
          return `<div class="sq-card accent-green" style="cursor:default;">
            <div class="sq-card-row1">
              <div>
                <div class="sq-card-title">${escapeHtmlText(c.branch_name)}</div>
                <div class="sq-card-cat">${tag}</div>
              </div>
              <div class="sq-card-primary">
                <div class="sq-card-val">${sqBdi('$' + fmt(c.total_usd_equiv, 3))}</div>
                <div class="text-xs text-muted">المعادل</div>
              </div>
            </div>
            <div class="sq-card-row2">
              <div class="sq-metric-chips">
                <span class="sq-mchip">ل.س: ${sqBdi(fmt(c.syp_balance, 0))}</span>
                <span class="sq-mchip is-sky">$: ${sqBdi('$' + fmt(c.usd_balance, 3))}</span>
              </div>
            </div>
          </div>`;
        }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:16px;">لا توجد صناديق</div>`;
      }

      const renderPartyMob = (arr, emptyMsg, acc) => (arr || []).length ? (arr || []).map(p => {
        const dec = p.currency === 'SYP' ? 0 : 3;
        const valHtml = p.currency === 'SYP' ? `${sqBdi(fmt(p.balance_native, 0))} ل.س` : sqBdi('$' + fmt(p.balance_native, dec));
        return `<div class="sq-card ${acc}" style="cursor:default;">
          <div class="sq-card-row1">
            <div>
              <div class="sq-card-title">${escapeHtmlText(p.name)}</div>
              <div class="sq-card-cat">${p.phone ? escapeHtmlText(p.phone) : fmtFriendlyCurr(p.currency)}</div>
            </div>
            <div class="sq-card-primary">
              <div class="sq-card-val">${valHtml}</div>
              <div class="text-xs text-muted">≈ ${sqBdi('$' + fmt(p.balance_usd_equiv, 3))}</div>
            </div>
          </div>
        </div>`;
      }).join('') : `<div class="card text-muted text-sm" style="text-align:center;padding:14px;">${emptyMsg}</div>`;

      const mobCust = document.getElementById('liq-top-cust-mobile-feed');
      const mobSupp = document.getElementById('liq-top-supp-mobile-feed');
      if (mobCust) mobCust.innerHTML = renderPartyMob(d.top_customers, 'لا توجد ذمم على الزبائن ✓', 'accent-sky');
      if (mobSupp) mobSupp.innerHTML = renderPartyMob(d.top_suppliers, 'لا توجد ذمم للموردين ✓', 'accent-amber');
    }

    function exportOwnerLiquidityPdf() {
      const d = cachedOwnerLiquidity;
      if (!d) { toast('لا توجد بيانات للتصدير', 'info'); return; }
      const cb = getFilteredOwnerCashboxes(d);
      const rowsHtml = cb.list.map((c, i) => `
        <tr>
          <td class="center num">${i + 1}</td>
          <td class="bold">${escapeHtmlText(c.branch_name)}${c.branch_type === 'purchasing' ? ' (مشتريات)' : ''}</td>
          <td class="bold">${fmtSypHtml(c.syp_balance, 0)}</td>
          <td class="num bold">$${fmt(c.usd_balance, 3)}</td>
          <td class="num bold">$${fmt(c.total_usd_equiv, 3)}</td>
        </tr>`).join('') + `
        <tr style="background:#dcfce7;font-weight:800;">
          <td colspan="2" class="bold">الإجمالي الفعلي للصناديق</td>
          <td class="bold">${fmtSypHtml(cb.totalSyp, 0)}</td>
          <td class="num bold">$${fmt(cb.totalUsd, 3)}</td>
          <td class="num bold">$${fmt(cb.totalUsdEquiv, 3)}</td>
        </tr>`;

      openStyledPrintPdf({
        reportTitle: 'تقرير توزيع النقدية على الصناديق والذمم',
        metaItems: [
          { label: 'التاريخ', value: getLocalIsoDate(new Date().toISOString()) },
          { label: 'سعر الصرف', value: `${fmt(cb.rate, 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: 'فعلي بالليرة (ل.س)', value: `${fmt(cb.totalSyp, 0)} ل.س`, num: false },
          { label: 'فعلي بالدولار ($)', value: `$${fmt(cb.totalUsd, 3)}`, num: true },
          { label: 'إجمالي النقدية المعادل ($)', value: `$${fmt(cb.totalUsdEquiv, 3)}`, num: true, accent: true },
          { label: 'لنا عند الزبائن ($)', value: `$${fmt(d.customers_total_usd_equiv, 3)}`, num: true },
          { label: 'علينا للموردين ($)', value: `$${fmt(d.suppliers_total_usd_equiv, 3)}`, num: true }
        ],
        headers: ['#', 'الصندوق / الفرع', 'رصيد الليرة (ل.س)', 'رصيد الدولار ($)', 'الإجمالي المعادل ($)'],
        rowsHtml,
        editorial: true,
        footerNote: 'تقرير توزيع الصناديق والذمم صادر عن ' + getCompanyName()
      });
    }


// Signal readiness and exact version to Core loader (ensureReportsModuleLoaded)
window.__posSmartReportsVersion = 192;
window.__posSmartReportsReady = true;
