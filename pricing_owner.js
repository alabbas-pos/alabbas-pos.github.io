// =========================================================================
// POS SMART ERP v129 — MODULE 3: Catalog, Pricing Workbench, Owner & Sync
// =========================================================================
    // =========================================================================
    // 7. RENDER TABLES & MOBILE TABLE OBSERVER
    // =========================================================================
    function getFilteredCardsItemsCatalog() {
      const catVal = document.getElementById('cards-items-category')?.value || 'all';
      const sortVal = document.getElementById('cards-items-sort')?.value || 'name_asc';
      const q = (document.getElementById('cards-items-search')?.value || '').trim().toLowerCase();
      const catMap = new Map(state.categories.map(c => [Number(c.id), c.name]));
      const unitMap = new Map(state.units.map(u => [Number(u.id), u.name]));

      const list = state.items
        .map(it => ({
          ...it,
          _catName: catMap.get(Number(it.category_id)) || 'بدون صنف',
          _unitName: unitMap.get(Number(it.unit_id)) || '-'
        }))
        .filter(it => {
          if (catVal !== 'all' && String(it.category_id) !== String(catVal)) return false;
          if (q) {
            const hay = `${it.name || ''} ${it._catName} ${it._unitName}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

      if (sortVal === 'name_desc') {
        list.sort((a, b) => (b.name || '').localeCompare(a.name || '', 'ar') || Number(b.id) - Number(a.id));
      } else if (sortVal === 'cat_name') {
        list.sort((a, b) => a._catName.localeCompare(b._catName, 'ar') || (a.name || '').localeCompare(b.name || '', 'ar') || Number(a.id) - Number(b.id));
      } else if (sortVal === 'newest') {
        list.sort((a, b) => Number(b.id) - Number(a.id));
      } else {
        list.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar') || Number(a.id) - Number(b.id));
      }

      return { list, catVal, sortVal, q };
    }

    function renderCardsItemsCatalog() {
      const tbody = document.getElementById('cards-items-body'); if (!tbody) return;
      const { list, catVal, sortVal } = getFilteredCardsItemsCatalog();
      const badge = document.getElementById('cards-items-count-badge');
      if (badge) badge.textContent = `${fmt(list.length, 0)} مادة`;

      const typeBadges = {
        commercial: '<span class="badge badge-info">تجارية</span>',
        raw: '<span class="badge badge-warning">أولية</span>',
        manufactured: '<span class="badge badge-success">مُصنّع</span>'
      };

      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة للتصفية</td></tr>`;
        return;
      }

      const groupByCat = (sortVal === 'cat_name' && catVal === 'all');
      let lastCat = null;
      const rowsHtml = [];

      list.forEach(it => {
        if (groupByCat && it._catName !== lastCat) {
          lastCat = it._catName;
          const catCnt = list.filter(x => x._catName === lastCat).length;
          rowsHtml.push(`<tr class="pl-cat-row"><td colspan="8">🗂️ ${escapeHtmlText(lastCat)} <span class="text-xs" style="opacity:0.85;">(${fmt(catCnt, 0)})</span></td></tr>`);
        }
        const pRet = getItemEffectivePrices(it, 'retail');
        const pWh = getItemEffectivePrices(it, 'wholesale');
        const retCell = it.item_type === 'raw' ? '—' : `<div class="font-bold">${fmtSypHtml(pRet.syp, 0)}</div><div class="text-xs text-muted num">$${fmt(pRet.usd, 3)}</div>`;
        const whCell = it.item_type === 'raw' ? '—' : `<div class="font-bold" style="color:#b45309;">${fmtSypHtml(pWh.syp, 0)}</div><div class="text-xs text-muted num">$${fmt(pWh.usd, 3)}</div>`;
        const ppu = getItemPiecesPerUnit(it);
        const unitCell = ppu > 0
          ? `${escapeHtmlText(it._unitName)}<div class="text-xs" style="color:#0369a1;font-weight:700;">🧩 ${fmt(ppu, 0)} قطعة</div>`
          : escapeHtmlText(it._unitName);
        const inactiveTag = it.is_active === false ? ' <span class="badge badge-danger" style="font-size:10.5px;">موقوفة</span>' : '';
        rowsHtml.push(`<tr><td class="item-name-cell"><span class="item-name-pill">${escapeHtmlText(it.name)}${inactiveTag}</span></td><td>${typeBadges[it.item_type] || escapeHtmlText(it.item_type)}</td><td>${escapeHtmlText(it._catName)}</td><td>${unitCell}</td><td>${it.item_type === 'raw' ? '—' : (it.price_currency === 'SYP' ? '<span class="badge badge-warning">🔒 ل.س ثابت</span>' : '<span class="badge badge-info">💲 جملة $ / مفرق ل.س</span>')}</td><td>${retCell}</td><td>${whCell}</td><td><button type="button" class="btn-outline btn-sm" onclick="editItem(${it.id})">تعديل</button></td></tr>`);
      });

      tbody.innerHTML = rowsHtml.join('');
    }



    // =========================================================================
    // MANUAL SYP PRICING WORKBENCH — INDEPENDENT SESSION + DUAL COST (v43)
    // =========================================================================
    const pricingUnsavedMap = new Map();     // itemId -> { origRetSyp, origWhSyp, retSyp, whSyp, ... }
    const pricingSessionSaved = new Map();   // itemId -> { itemId, name, catName, unitName, oldRetSyp, newRetSyp, oldWhSyp, newWhSyp, retChanged, whChanged }
    let lastPurchaseCostLoading = false;
    let pricingSessionHydratedUid = null;
    const PRICING_SESSION_TTL_MS = 48 * 60 * 60 * 1000;

    function getPricingSessionStorageKey() {
      const uid = userProfile?.id || currentUser?.id || '';
      return uid ? `pos_smart_pricing_session_v1:${uid}` : '';
    }

    function persistPricingSessionToStorage() {
      const key = getPricingSessionStorageKey();
      if (!key) return;
      try {
        if (pricingUnsavedMap.size === 0 && pricingSessionSaved.size === 0) {
          localStorage.removeItem(key);
          return;
        }
        const payload = {
          v: 1,
          updatedAt: Date.now(),
          savedRate: getCurrentPricingRate(),
          unsaved: Array.from(pricingUnsavedMap.entries()),
          saved: Array.from(pricingSessionSaved.entries())
        };
        localStorage.setItem(key, JSON.stringify(payload));
      } catch (e) {}
    }

    function markStalePricingDrafts(savedRate = null) {
      const liveRate = getCurrentPricingRate();
      const rateShifted = savedRate && Math.abs(liveRate - Number(savedRate)) / Math.max(1, Number(savedRate)) > 0.005;
      const sellableMap = new Map(getSellableItemsForPricing().map(it => [Number(it.id), it]));
      let pruned = false;
      for (const [id, u] of Array.from(pricingUnsavedMap.entries())) {
        const it = sellableMap.get(Number(id));
        if (!it) {
          pricingUnsavedMap.delete(id);
          pruned = true;
          continue;
        }
        const cur = getItemCurrentSypPair(it);
        const liveCurr = it.price_currency === 'SYP' ? 'SYP' : 'USD';
        const liveWhUsd = liveCurr === 'USD'
          ? Number(it.wholesale_price_usd || 0)
          : (cur.whSyp > 0 ? Number((cur.whSyp / liveRate).toFixed(3)) : 0);
        const origChanged = (
          Math.round(cur.retSyp) !== Math.round(u.origRetSyp) ||
          liveCurr !== u.origCurr ||
          (liveCurr === 'USD'
            ? Math.abs(liveWhUsd - Number(u.origWhUsd || 0)) > 0.0005
            : Math.round(cur.whSyp) !== Math.round(u.origWhSyp))
        );
        u._stale = Boolean(rateShifted || origChanged);
      }
      for (const [id] of Array.from(pricingSessionSaved.entries())) {
        if (!sellableMap.has(Number(id))) {
          pricingSessionSaved.delete(id);
          pruned = true;
        }
      }
      if (pruned) persistPricingSessionToStorage();
    }

    function restorePricingSessionFromStorage() {
      const uid = userProfile?.id || currentUser?.id || '';
      if (!uid || pricingSessionHydratedUid === uid) return;
      pricingSessionHydratedUid = uid;
      const key = getPricingSessionStorageKey();
      if (!key) return;
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return;
        pricingUnsavedMap.clear();
        pricingSessionSaved.clear();
        if (Array.isArray(parsed.unsaved)) {
          parsed.unsaved.forEach(([k, v]) => {
            const id = Number(k);
            if (Number.isFinite(id) && v && typeof v === 'object') pricingUnsavedMap.set(id, v);
          });
        }
        if (Array.isArray(parsed.saved)) {
          parsed.saved.forEach(([k, v]) => {
            const id = Number(k);
            if (Number.isFinite(id) && v && typeof v === 'object') pricingSessionSaved.set(id, v);
          });
        }
        markStalePricingDrafts(parsed.savedRate || null);
        const uCnt = pricingUnsavedMap.size;
        const sCnt = pricingSessionSaved.size;
        if (uCnt === 0 && sCnt === 0) {
          localStorage.removeItem(key);
          return;
        }
        const ageMs = parsed.updatedAt ? (Date.now() - Number(parsed.updatedAt)) : 0;
        const banner = document.getElementById('pr-restored-banner');
        const bannerTxt = document.getElementById('pr-restored-banner-txt');
        if (ageMs > PRICING_SESSION_TTL_MS && banner && bannerTxt) {
          const hrs = Math.round(ageMs / 3600000);
          bannerTxt.textContent = `⏰ تم استعادة جلسة تسعير منذ ${fmt(hrs, 0)} ساعة (${fmt(uCnt, 0)} غير محفوظة • ${fmt(sCnt, 0)} جاهزة للـ PDF) — راجع الأسعار قبل الحفظ أو صفّر الجلسة.`;
          banner.classList.remove('hidden');
        } else {
          const parts = [];
          if (uCnt > 0) parts.push(`${fmt(uCnt, 0)} غير محفوظة`);
          if (sCnt > 0) parts.push(`${fmt(sCnt, 0)} جاهزة للـ PDF`);
          toast(`💾 تم استعادة جلسة التسعير السابقة (${parts.join(' • ')})`, 'info');
        }
      } catch (e) {}
    }

    function dismissPricingRestoredBanner() {
      document.getElementById('pr-restored-banner')?.classList.add('hidden');
    }

    function getCurrentPricingRate() {
      return Math.max(1, Number(state.settings?.exchange_rate || 15000));
    }

    function getSellableItemsForPricing() {
      return (state.items || [])
        .filter(it => it.item_type !== 'raw' && it.is_active !== false)
        .map(it => ({
          ...it,
          _catName: state.categories.find(c => Number(c.id) === Number(it.category_id))?.name || 'غير مصنف',
          _unitName: getUnitName(it.unit_id) || '—'
        }))
        .sort((a, b) => arAlphaCompare(a._catName, b._catName) || arAlphaCompare(a.name, b.name));
    }

    function getItemCurrentSypPair(it) {
      const pRet = getItemEffectivePrices(it, 'retail');
      const hasDistinctWh = it.price_currency === 'SYP'
        ? Number(it.wholesale_price_syp || 0) > 0
        : Number(it.wholesale_price_usd || 0) > 0;
      const pWh = hasDistinctWh ? getItemEffectivePrices(it, 'wholesale') : { syp: 0, usd: 0 };
      return {
        retSyp: Math.round(Number(pRet.syp || 0)),
        whSyp: Math.round(Number(pWh.syp || 0))
      };
    }

    async function fetchLastPurchaseCosts(force = false) {
      if (!sb || !userProfile) return;
      if (userProfile.role !== 'admin' && userProfile.role !== 'purchasing') return;
      if (!force && lastPurchaseCostFetchedAt && (Date.now() - lastPurchaseCostFetchedAt) < 60000) return;
      if (lastPurchaseCostLoading) return;
      lastPurchaseCostLoading = true;
      try {
        const { data: invs, error: invErr } = await sb
          .from('invoices')
          .select('id, invoice_date, currency, exchange_rate, subtotal, discount_amount, purchase_expense_usd_total, expense_alloc_method')
          .eq('invoice_type', 'purchase')
          .eq('status', 'posted')
          .order('invoice_date', { ascending: false })
          .order('id', { ascending: false })
          .limit(250);
        if (invErr || !Array.isArray(invs) || !invs.length) {
          lastPurchaseCostFetchedAt = Date.now();
          return;
        }
        const invIds = invs.map(x => x.id);
        const linesByInv = new Map();
        const chunkSize = 60;
        for (let i = 0; i < invIds.length; i += chunkSize) {
          const chunk = invIds.slice(i, i + chunkSize);
          const { data: rows, error: rErr } = await sb
            .from('invoice_items')
            .select('id, invoice_id, item_id, qty, unit_price, line_total')
            .in('invoice_id', chunk);
          if (rErr || !Array.isArray(rows)) continue;
          rows.forEach(li => {
            const k = Number(li.invoice_id);
            if (!linesByInv.has(k)) linesByInv.set(k, []);
            linesByInv.get(k).push(li);
          });
        }

        lastPurchaseCostMap.clear();
        for (const inv of invs) {
          const lines = linesByInv.get(Number(inv.id));
          if (!lines || !lines.length) continue;
          const rate = Math.max(1, Number(inv.exchange_rate || state.settings?.exchange_rate || 15000));
          const subtotal = Number(inv.subtotal || 0);
          const discAmt = Number(inv.discount_amount || 0);
          const discFactor = (subtotal > 0 && discAmt > 0 && discAmt < subtotal) ? ((subtotal - discAmt) / subtotal) : 1;
          const expUsdTotal = Number(inv.purchase_expense_usd_total || 0);
          const totalQty = lines.reduce((s, l) => s + Math.max(0, Number(l.qty || 0)), 0);
          const totalLineVal = lines.reduce((s, l) => s + Math.max(0, Number(l.line_total || (Number(l.qty || 0) * Number(l.unit_price || 0)))), 0);

          for (let idx = lines.length - 1; idx >= 0; idx--) {
            const li = lines[idx];
            const itemId = Number(li.item_id);
            if (!itemId || lastPurchaseCostMap.has(itemId)) continue;
            const qty = Number(li.qty || 0);
            const rawUnit = Number(li.unit_price || 0);
            if (rawUnit <= 0) continue;
            let unitUsd = (inv.currency === 'USD' ? rawUnit : (rawUnit / rate)) * discFactor;
            if (expUsdTotal > 0 && qty > 0) {
              if (inv.expense_alloc_method === 'qty' && totalQty > 0) {
                unitUsd += (expUsdTotal / totalQty);
              } else if (totalLineVal > 0) {
                const lineVal = Math.max(0, Number(li.line_total || (qty * rawUnit)));
                unitUsd += (expUsdTotal * (lineVal / totalLineVal)) / qty;
              }
            }
            if (unitUsd > 0) {
              lastPurchaseCostMap.set(itemId, { costUsd: unitUsd, date: inv.invoice_date || '' });
            }
          }
        }
        lastPurchaseCostFetchedAt = Date.now();
      } catch (e) {
        console.warn('Last purchase cost fetch skipped:', e);
      } finally {
        lastPurchaseCostLoading = false;
        if (!document.getElementById('card-sub-pricing')?.classList.contains('hidden')) {
          renderPricingReviewList();
        }
      }
    }

    function parseNullableMarginVal(v) {
      if (v === null || v === undefined || v === '') return null;
      const norm = String(v)
        .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
        .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/[٫,]/g, '.')
        .replace(/[%٪\s]/g, '')
        .trim();
      if (!norm) return null;
      const n = Number(norm);
      return Number.isFinite(n) && n >= 0 ? Math.min(999.99, Number(n.toFixed(2))) : null;
    }

    function classifySingleMarginTier(actualPct, targetPct, isWholesale) {
      if (actualPct === null || !Number.isFinite(actualPct)) return { level: 'none', rank: 0, delta: null };
      if (actualPct < 0) return { level: 'danger', rank: 4, delta: targetPct !== null ? (actualPct - targetPct) : null, isLoss: true };
      if (targetPct !== null) {
        const delta = actualPct - targetPct;
        if (isWholesale) {
          // حدود الجملة المضيّقة والحسّاسة لحماية الهامش الضيّق
          if (delta < -1.5) return { level: 'danger', rank: 4, delta, isLoss: false };
          if (delta < -0.5) return { level: 'warn', rank: 3, delta, isLoss: false };
          if (delta <= 1.5) return { level: 'ok', rank: 1, delta, isLoss: false };
          return { level: 'high', rank: 2, delta, isLoss: false };
        }
        // حدود المفرق المريحة للفروع
        if (delta < -3.0) return { level: 'danger', rank: 4, delta, isLoss: false };
        if (delta < -1.0) return { level: 'warn', rank: 3, delta, isLoss: false };
        if (delta <= 2.5) return { level: 'ok', rank: 1, delta, isLoss: false };
        return { level: 'high', rank: 2, delta, isLoss: false };
      }
      if (actualPct < (isWholesale ? 2 : 5)) return { level: 'warn', rank: 3, delta: null, isLoss: false };
      return { level: 'ok', rank: 1, delta: null, isLoss: false };
    }

    function fmtCleanUsdInput(val) {
      const n = Number(val || 0);
      if (!Number.isFinite(n) || n <= 0) return '';
      return String(Number(n.toFixed(4)));
    }

    function parseDecimalUsdInput(raw) {
      if (raw === null || raw === undefined) return 0;
      const norm = String(raw)
        .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
        .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/[٫,]/g, '.')
        .replace(/[^\d.]/g, '');
      const n = Number(norm);
      return Number.isFinite(n) && n >= 0 ? n : 0;
    }

    function evaluatePricingMarginStatus(it, retSyp, whSyp, evalRate, overrideTargetRet = undefined, overrideTargetWh = undefined, overridePriceCurr = undefined, overrideWhUsd = undefined) {
      const avgCostUsd = Number(it.avg_cost_usd || 0);
      const lastRec = lastPurchaseCostMap.get(Number(it.id));
      const lastPurchUsd = Number(lastRec?.costUsd || 0);
      const refCostUsd = Math.max(avgCostUsd, lastPurchUsd);
      const targetRet = overrideTargetRet !== undefined ? parseNullableMarginVal(overrideTargetRet) : parseNullableMarginVal(it.target_retail_margin_pct);
      const targetWh = overrideTargetWh !== undefined ? parseNullableMarginVal(overrideTargetWh) : parseNullableMarginVal(it.target_wholesale_margin_pct);
      const priceCurr = overridePriceCurr !== undefined ? (overridePriceCurr === 'SYP' ? 'SYP' : 'USD') : (it.price_currency === 'SYP' ? 'SYP' : 'USD');
      const whUsdVal = overrideWhUsd !== undefined ? Number(overrideWhUsd || 0) : Number(it.wholesale_price_usd || 0);

      const ppu = getItemPiecesPerUnit(it);
      if (refCostUsd <= 0) {
        return {
          level: 'none', badgeHtml: `<span class="badge badge-gray">بلا تكلفة مرجعية</span>`,
          marginRetPct: null, marginWhPct: null, targetRet, targetWh,
          refCostUsd: 0, refCostSyp: 0, retRefCostSyp: 0, higherSource: 'none',
          suggestedRetSyp: 0, suggestedWhSyp: 0, suggestedWhUsd: 0, isLoss: false
        };
      }

      const higherSource = (lastPurchUsd > avgCostUsd * 1.005) ? 'last' : 'avg';
      const refCostSyp = refCostUsd * evalRate;
      const retRefCostSyp = ppu > 0 ? (refCostSyp / ppu) : refCostSyp;

      // المفرق دائماً ثابت بالليرة السورية ← يُقاس ليرة مقابل ليرة (وللقطعة عند تفعيل كغ/قطعة)
      const marginRetPct = retSyp > 0 ? ((retSyp - retRefCostSyp) / retRefCostSyp) * 100 : -100;
      const cRet = classifySingleMarginTier(marginRetPct, targetRet, false);

      // الجملة: إذا بطاقة $ يُقاس دولار مقابل دولار بلا تشويش تقريب، مع حارس أمان لخسارة التقريب بالليرة
      const isUsdWh = priceCurr === 'USD' && whUsdVal > 0;
      let marginWhPct = -100;
      let cWh;
      let roundedWhSypForGuard = whSyp > 0 ? whSyp : (isUsdWh ? roundSypByTier(whUsdVal * evalRate, 'wholesale') : (ppu > 0 ? retSyp * ppu : retSyp));
      if (isUsdWh) {
        marginWhPct = ((whUsdVal - refCostUsd) / refCostUsd) * 100;
        cWh = classifySingleMarginTier(marginWhPct, targetWh, true);
        if (roundedWhSypForGuard > 0 && roundedWhSypForGuard < refCostSyp && !cWh.isLoss) {
          cWh = { level: 'danger', rank: 4, delta: cWh.delta, isLoss: true, isRoundingLoss: true };
        }
      } else {
        const effWhSyp = whSyp > 0 ? whSyp : (ppu > 0 ? retSyp * ppu : retSyp);
        marginWhPct = effWhSyp > 0 ? ((effWhSyp - refCostSyp) / refCostSyp) * 100 : -100;
        cWh = classifySingleMarginTier(marginWhPct, targetWh, true);
      }

      // اختيار الحالة الأشد حساسية (الأولوية للجملة عند التعادل)
      const pickWh = cWh.rank >= cRet.rank;
      const chosen = pickWh ? cWh : cRet;
      const tierLabel = pickWh ? (isUsdWh ? 'جملة $' : 'جملة') : 'مفرق';
      const chosenActual = pickWh ? marginWhPct : marginRetPct;
      const chosenTarget = pickWh ? targetWh : targetRet;
      const srcNote = higherSource === 'last' ? ' • آخر شراء' : '';
      const targetNote = chosenTarget !== null ? ` / هدف ${fmt(chosenTarget, 1)}%` : '';

      let badgeHtml = '';
      if (chosen.level === 'danger') {
        if (chosen.isRoundingLoss) {
          badgeHtml = `<span class="badge badge-danger">🔴 خسارة تقريب ل.س (جملة: ${fmt(roundedWhSypForGuard, 0)} &lt; كلفة ${fmt(Math.round(refCostSyp), 0)})</span>`;
        } else {
          badgeHtml = chosen.isLoss
            ? `<span class="badge badge-danger">🔴 خسارة (${tierLabel}: ${fmt(chosenActual, 1)}%${srcNote})</span>`
            : `<span class="badge badge-danger">🔴 خطر (${tierLabel}: ${fmt(chosenActual, 1)}%${targetNote}${srcNote})</span>`;
        }
      } else if (chosen.level === 'warn') {
        badgeHtml = `<span class="badge badge-warning">🟠 متوسط (${tierLabel}: ${fmt(chosenActual, 1)}%${targetNote}${srcNote})</span>`;
      } else if (chosen.level === 'high') {
        badgeHtml = `<span class="badge badge-info">🔵 فوق الحد (${tierLabel}: ${fmt(chosenActual, 1)}%${targetNote})</span>`;
      } else {
        badgeHtml = `<span class="badge badge-success">🟢 طبيعي (${tierLabel}: ${fmt(chosenActual, 1)}%${targetNote})</span>`;
      }

      const suggestedRetSyp = targetRet !== null ? roundSypByTier(retRefCostSyp * (1 + targetRet / 100), 'retail') : 0;
      const suggestedWhSyp = targetWh !== null ? roundSypByTier(refCostSyp * (1 + targetWh / 100), 'wholesale') : 0;
      const suggestedWhUsd = targetWh !== null ? Number((refCostUsd * (1 + targetWh / 100)).toFixed(3)) : 0;

      return {
        level: chosen.level,
        isLoss: Boolean(cWh.isLoss || cRet.isLoss),
        badgeHtml,
        marginRetPct,
        marginWhPct,
        targetRet,
        targetWh,
        refCostUsd,
        refCostSyp,
        retRefCostSyp,
        higherSource,
        suggestedRetSyp,
        suggestedWhSyp,
        suggestedWhUsd
      };
    }

    function getPricingEffectiveDraft(it) {
      const id = Number(it.id);
      const evalRate = getCurrentPricingRate();
      const cur = getItemCurrentSypPair(it);
      const origCurr = it.price_currency === 'SYP' ? 'SYP' : 'USD';
      const origWhUsd = origCurr === 'USD'
        ? Number(it.wholesale_price_usd || 0)
        : (cur.whSyp > 0 ? Number((cur.whSyp / evalRate).toFixed(3)) : 0);
      const origTargetRet = parseNullableMarginVal(it.target_retail_margin_pct);
      const origTargetWh = parseNullableMarginVal(it.target_wholesale_margin_pct);
      const u = pricingUnsavedMap.get(id);
      if (u) return u;
      return {
        origRetSyp: cur.retSyp,
        origWhSyp: cur.whSyp,
        origWhUsd,
        origCurr,
        origTargetRet,
        origTargetWh,
        retSyp: cur.retSyp,
        whSyp: cur.whSyp,
        whUsd: origWhUsd,
        priceCurrency: origCurr,
        targetRet: origTargetRet,
        targetWh: origTargetWh
      };
    }

    function isPricingDraftModified(entry) {
      if (!entry) return false;
      const retChg = Math.round(entry.retSyp) !== Math.round(entry.origRetSyp);
      const currChg = entry.priceCurrency !== entry.origCurr;
      const whChg = entry.priceCurrency === 'USD'
        ? Math.abs(Number(entry.whUsd || 0) - Number(entry.origWhUsd || 0)) > 0.00005
        : Math.round(entry.whSyp) !== Math.round(entry.origWhSyp);
      const tRetChg = entry.targetRet !== entry.origTargetRet;
      const tWhChg = entry.targetWh !== entry.origTargetWh;
      return retChg || whChg || currChg || tRetChg || tWhChg;
    }

    function setPricingTierFilter(tier) {
      const inp = document.getElementById('pr-status-filter');
      if (inp) inp.value = tier || 'all';
      document.querySelectorAll('#pr-tier-pills .pr-tier-pill').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tier === (tier || 'all'));
      });
      renderPricingReviewList();
    }

    function openPricingReviewWorkbench() {
      restorePricingSessionFromStorage();
      renderPricingReviewList();
      fetchLastPurchaseCosts(false);
    }

    async function refreshPricingWorkbenchData() {
      await refreshPartialData({ items: true, settings: true });
      await fetchLastPurchaseCosts(true);
      markStalePricingDrafts();
      renderPricingReviewList();
      toast('تم تحديث الأسعار والمتوسط المرجّح وآخر سعر شراء ✓ (تعديلاتك محفوظة)', 'success');
    }

    function getSessionPricingCounts() {
      const branchIds = new Set();
      const whIds = new Set();
      let unsavedCount = 0;

      for (const [id, rec] of pricingSessionSaved.entries()) {
        if (rec.retChanged || rec.whChanged) branchIds.add(id);
        if (rec.whChanged) whIds.add(id);
      }
      for (const [id, u] of pricingUnsavedMap.entries()) {
        if (isPricingDraftModified(u)) {
          unsavedCount++;
          const retChg = Math.round(u.retSyp) !== Math.round(u.origRetSyp);
          const whChg = u.priceCurrency === 'USD'
            ? (Math.abs(Number(u.whUsd || 0) - Number(u.origWhUsd || 0)) > 0.00005 || Math.round(u.whSyp) !== Math.round(u.origWhSyp))
            : Math.round(u.whSyp) !== Math.round(u.origWhSyp);
          if (retChg || whChg) branchIds.add(id);
          if (whChg) whIds.add(id);
        }
      }
      let savedBranchCount = 0;
      let savedWhCount = 0;
      for (const rec of pricingSessionSaved.values()) {
        if (rec.retChanged || rec.whChanged) savedBranchCount++;
        if (rec.whChanged) savedWhCount++;
      }
      return {
        unsavedCount,
        savedCount: pricingSessionSaved.size,
        savedBranchCount,
        savedWhCount,
        totalSessionModified: branchIds.size,
        totalWhModified: whIds.size
      };
    }

    function getFilteredPricingItems() {
      const evalRate = getCurrentPricingRate();
      const catVal = document.getElementById('pr-category')?.value || 'all';
      const stVal = document.getElementById('pr-status-filter')?.value || 'all';
      const q = normalizeSelectSearchText(document.getElementById('pr-search')?.value || '');
      return getSellableItemsForPricing().filter(it => {
        if (pricingInvoiceFilterIds && !pricingInvoiceFilterIds.has(Number(it.id))) return false;
        if (catVal !== 'all' && String(it.category_id) !== String(catVal)) return false;
        if (q) {
          const hay = normalizeSelectSearchText(`${it.name} ${it._catName} ${it._unitName}`);
          if (!hay.includes(q)) return false;
        }
        const id = Number(it.id);
        const eff = getPricingEffectiveDraft(it);
        const isMod = pricingUnsavedMap.has(id) || pricingSessionSaved.has(id);
        if (stVal === 'modified') return isMod;
        if (['danger', 'warn', 'ok', 'high'].includes(stVal)) {
          const m = evaluatePricingMarginStatus(it, eff.retSyp, eff.whSyp, evalRate, eff.targetRet, eff.targetWh, eff.priceCurrency, eff.whUsd);
          return m.level === stVal;
        }
        return true;
      });
    }

    function updatePricingWorkbenchBars() {
      const all = getSellableItemsForPricing();
      const visible = getFilteredPricingItems();
      const evalRate = getCurrentPricingRate();
      const counts = getSessionPricingCounts();

      let dangerCnt = 0, warnCnt = 0, okCnt = 0, highCnt = 0, modCnt = 0, sypFixedCnt = 0;
      const catVal = document.getElementById('pr-category')?.value || 'all';
      const q = normalizeSelectSearchText(document.getElementById('pr-search')?.value || '');
      let scopedAllCnt = 0;

      all.forEach(it => {
        if ((it.price_currency || 'USD') === 'SYP') sypFixedCnt++;
        if (pricingInvoiceFilterIds && !pricingInvoiceFilterIds.has(Number(it.id))) return;
        if (catVal !== 'all' && String(it.category_id) !== String(catVal)) return;
        if (q) {
          const hay = normalizeSelectSearchText(`${it.name} ${it._catName} ${it._unitName}`);
          if (!hay.includes(q)) return;
        }
        scopedAllCnt++;
        const id = Number(it.id);
        const eff = getPricingEffectiveDraft(it);
        if (pricingUnsavedMap.has(id) || pricingSessionSaved.has(id)) modCnt++;
        const m = evaluatePricingMarginStatus(it, eff.retSyp, eff.whSyp, evalRate, eff.targetRet, eff.targetWh, eff.priceCurrency, eff.whUsd);
        if (m.level === 'danger') dangerCnt++;
        else if (m.level === 'warn') warnCnt++;
        else if (m.level === 'ok') okCnt++;
        else if (m.level === 'high') highCnt++;
      });

      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt('pr-cnt-all', fmt(scopedAllCnt, 0));
      setTxt('pr-cnt-danger', fmt(dangerCnt, 0));
      setTxt('pr-cnt-warn', fmt(warnCnt, 0));
      setTxt('pr-cnt-ok', fmt(okCnt, 0));
      setTxt('pr-cnt-high', fmt(highCnt, 0));
      setTxt('pr-cnt-mod', fmt(modCnt, 0));
      setTxt('pr-kpi-total', fmt(visible.length, 0));
      setTxt('pr-kpi-rate', `${fmt(evalRate, 0)} ل.س`);

      const modeMap = { nearest: 'للأقرب', up: 'جبر للأعلى ⬆️', down: 'حذف للأدنى ⬇️' };
      const whStep = Number(state.settings?.wholesale_rounding_step || state.settings?.rounding_step || 100);
      const retStep = Number(state.settings?.rounding_step || 100);
      const modeLbl = modeMap[state.settings?.rounding_mode || 'nearest'] || 'للأقرب';
      setTxt('pr-rounding-summary', `تقريب الجملة: ${fmt(whStep, 0)} • المفرق: ${fmt(retStep, 0)} (${modeLbl})`);

      const invBar = document.getElementById('pr-inv-filter-bar');
      const invTxt = document.getElementById('pr-inv-filter-txt');
      if (invBar) invBar.classList.toggle('hidden', !pricingInvoiceFilterIds);
      if (invTxt && pricingInvoiceFilterIds) {
        invTxt.textContent = `🔎 عرض مواد فاتورة الشراء ${pricingInvoiceFilterLabel || ''} فقط (${fmt(pricingInvoiceFilterIds.size, 0)} مادة)`;
      }

      const bulkBar = document.getElementById('pr-bulk-usd-banner');
      setTxt('pr-syp-fixed-count', fmt(sypFixedCnt, 0));
      if (bulkBar) bulkBar.classList.toggle('hidden', sypFixedCnt === 0);

      const sessBar = document.getElementById('pr-session-bar');
      const sessTxt = document.getElementById('pr-session-summary-txt');
      const btnPdfBrTop = document.getElementById('btn-pr-pdf-branch-top');
      const btnPdfWhTop = document.getElementById('btn-pr-pdf-wh-top');
      if (sessBar) sessBar.classList.toggle('hidden', counts.savedCount === 0);
      if (sessTxt) {
        sessTxt.textContent = `✅ تم حفظ تعديلات هذه الجلسة: ${fmt(counts.savedBranchCount, 0)} مادة للفروع • ${fmt(counts.savedWhCount, 0)} مادة للجملة`;
      }
      if (btnPdfBrTop) {
        btnPdfBrTop.disabled = counts.savedBranchCount === 0;
        btnPdfBrTop.innerHTML = `${uiIcon('pdf')} PDF تعديلات الفروع (${fmt(counts.savedBranchCount, 0)})`;
      }
      if (btnPdfWhTop) {
        btnPdfWhTop.disabled = counts.savedWhCount === 0;
        btnPdfWhTop.innerHTML = `${uiIcon('pdf')} PDF تعديلات الجملة (${fmt(counts.savedWhCount, 0)})`;
      }

      const saveBtn = document.getElementById('btn-pr-save');
      const discAllBtn = document.getElementById('btn-pr-discard-all');
      const brBtn = document.getElementById('btn-pr-pdf-branch');
      const whBtn = document.getElementById('btn-pr-pdf-wh');
      if (saveBtn) {
        saveBtn.disabled = counts.unsavedCount === 0;
        saveBtn.innerHTML = counts.unsavedCount > 0
          ? `${uiIcon('save')} حفظ التعديلات (${fmt(counts.unsavedCount, 0)})`
          : `${uiIcon('check')} لا توجد تعديلات غير محفوظة`;
      }
      if (discAllBtn) {
        discAllBtn.classList.toggle('hidden', counts.unsavedCount === 0);
      }
      if (brBtn) {
        brBtn.classList.toggle('hidden', counts.savedBranchCount === 0);
        brBtn.innerHTML = `${uiIcon('pdf')} الفروع (${fmt(counts.savedBranchCount, 0)})`;
      }
      if (whBtn) {
        whBtn.classList.toggle('hidden', counts.savedWhCount === 0);
        whBtn.innerHTML = `${uiIcon('pdf')} الجملة (${fmt(counts.savedWhCount, 0)})`;
      }
    }

    function buildPricingFieldHint(newVal, baseOldVal, evalRate, refCostSyp = 0, suggestOpts = null) {
      const usdEq = newVal > 0 ? `$${fmt(newVal / evalRate, 3)}` : '$0';
      let diffLine = '';
      if (Math.round(newVal) !== Math.round(baseOldVal)) {
        const diff = newVal - baseOldVal;
        const pctStr = baseOldVal > 0 ? ` (${diff > 0 ? '+' : ''}${fmt((diff / baseOldVal) * 100, 1)}%)` : '';
        const col = diff > 0 ? '#b45309' : '#15803d';
        const arrow = diff > 0 ? '⬆️' : '⬇️';
        diffLine = `<div class="pr-hint-line" style="color:${col};"><span>${arrow} كان <strong class="num">${fmt(baseOldVal, 0)}</strong></span><span class="num">${pctStr}</span></div>`;
      }
      let profitLine = '';
      if (refCostSyp > 0 && newVal > 0) {
        const profitSyp = Math.round(newVal - refCostSyp);
        const pct = ((newVal - refCostSyp) / refCostSyp) * 100;
        const pCol = profitSyp < 0 ? '#b91c1c' : '#15803d';
        profitLine = `<div class="pr-hint-line" style="color:${pCol};"><span>ربح: <strong class="num">${profitSyp >= 0 ? '+' : '-'}${fmt(Math.abs(profitSyp), 0)}</strong></span><span class="num">(${fmt(pct, 1)}%)</span></div>`;
      }
      let suggestBtn = '';
      if (suggestOpts && suggestOpts.suggestedSyp > 0 && Math.abs(Math.round(suggestOpts.suggestedSyp) - Math.round(newVal)) >= 1) {
        suggestBtn = `<button type="button" class="pr-suggest-pill" onclick="snapPricingItemToTarget(${suggestOpts.itemId}, '${suggestOpts.kind}')" title="اضغط لاعتماد السعر المقترح بناءً على النسبة المستهدفة والتقريب">⚡ المقترح: <span class="num">${fmt(suggestOpts.suggestedSyp, 0)}</span></button>`;
      }
      return `<div class="pr-hint-line"><span>معادل:</span><strong class="num">${usdEq}</strong></div>${diffLine}${profitLine}${suggestBtn}`;
    }

    function buildPricingWholesaleUsdHint(newUsd, baseOldUsd, whSypRounded, refCostUsd = 0, suggestOpts = null) {
      const sypLine = `<div class="pr-hint-line"><span>بالليرة:</span><strong>${fmtSypHtml(whSypRounded, 0)}</strong></div>`;
      let diffLine = '';
      if (Math.abs(Number(newUsd || 0) - Number(baseOldUsd || 0)) > 0.00005) {
        const diff = newUsd - baseOldUsd;
        const pctStr = baseOldUsd > 0 ? ` (${diff > 0 ? '+' : ''}${fmt((diff / baseOldUsd) * 100, 1)}%)` : '';
        const col = diff > 0 ? '#b45309' : '#15803d';
        const arrow = diff > 0 ? '⬆️' : '⬇️';
        diffLine = `<div class="pr-hint-line" style="color:${col};"><span>${arrow} كان <strong class="num">$${fmt(baseOldUsd, 3)}</strong></span><span class="num">${pctStr}</span></div>`;
      }
      let profitLine = '';
      if (refCostUsd > 0 && newUsd > 0) {
        const profitUsd = newUsd - refCostUsd;
        const pct = (profitUsd / refCostUsd) * 100;
        const pCol = profitUsd < 0 ? '#b91c1c' : '#15803d';
        profitLine = `<div class="pr-hint-line" style="color:${pCol};"><span>ربح: <strong class="num">${profitUsd >= 0 ? '+' : '-'}$${fmt(Math.abs(profitUsd), 3)}</strong></span><span class="num">(${fmt(pct, 1)}%)</span></div>`;
      }
      let suggestBtn = '';
      if (suggestOpts && suggestOpts.suggestedUsd > 0 && Math.abs(suggestOpts.suggestedUsd - Number(newUsd || 0)) >= 0.0005) {
        suggestBtn = `<button type="button" class="pr-suggest-pill" onclick="snapPricingItemToTarget(${suggestOpts.itemId}, 'wh')" title="اضغط لاعتماد سعر الجملة المقترح بالدولار (3 خانات)">⚡ المقترح: <span class="num">$${fmt(suggestOpts.suggestedUsd, 3)}</span></button>`;
      }
      return `${sypLine}${diffLine}${profitLine}${suggestBtn}`;
    }

    function renderPricingReviewList() {
      const box = document.getElementById('pr-list-body');
      if (!box) return;
      const evalRate = getCurrentPricingRate();
      const list = getFilteredPricingItems();
      updatePricingWorkbenchBars();
      if (!list.length) {
        box.innerHTML = `<div class="text-muted font-bold" style="text-align:center;padding:24px 10px;">لا توجد مواد مطابقة لهذه الطبقة أو التصفية ✓</div>`;
        return;
      }

      let lastCat = null;
      const chunks = [];
      list.forEach(it => {
        const id = Number(it.id);
        if (it._catName !== lastCat) {
          lastCat = it._catName;
          const cnt = list.filter(x => x._catName === lastCat).length;
          chunks.push(`<div class="pr-cat-hdr"><span>🗂️ ${escapeHtmlText(lastCat)}</span><span class="num">${fmt(cnt, 0)} مادة</span></div>`);
        }
        const cur = getItemCurrentSypPair(it);
        const eff = getPricingEffectiveDraft(it);
        const isUnsaved = pricingUnsavedMap.has(id);
        const saved = pricingSessionSaved.get(id);
        const baseOldRet = saved ? saved.oldRetSyp : cur.retSyp;
        const baseOldWh = saved ? saved.oldWhSyp : cur.whSyp;
        const baseOldWhUsd = (saved && saved.oldWhUsd !== undefined) ? saved.oldWhUsd : eff.origWhUsd;

        const margin = evaluatePricingMarginStatus(it, eff.retSyp, eff.whSyp, evalRate, eff.targetRet, eff.targetWh, eff.priceCurrency, eff.whUsd);
        const avgCostUsd = Number(it.avg_cost_usd || 0);
        const lastRec = lastPurchaseCostMap.get(id);
        const lastPurchUsd = Number(lastRec?.costUsd || 0);
        const lastHigher = lastPurchUsd > avgCostUsd * 1.005;
        const avgHigher = avgCostUsd > lastPurchUsd * 1.005 && lastPurchUsd > 0;

        const cardCls = [
          'pr-card',
          isUnsaved ? 'is-checked' : (saved ? 'is-saved-session' : ''),
          margin.level === 'danger' ? 'is-loss' : (margin.level === 'warn' ? 'is-thin' : (margin.level === 'high' ? 'is-high' : ''))
        ].filter(Boolean).join(' ');

        const staleTag = (isUnsaved && eff._stale)
          ? `<span class="badge badge-danger" title="تغيّر السعر الأصلي أو سعر الصرف منذ حفظ المسودة — راجع قبل الحفظ">⚠️ راجع الأصل</span>`
          : '';
        const stateBadge = isUnsaved
          ? `<span class="badge badge-warning">✏️ معدّل</span>${staleTag}<button type="button" class="pr-undo-btn" onclick="undoSinglePricingEdit(${id})">↺ تراجع</button>`
          : (saved
              ? `<span class="badge badge-success">✅ بالجلسة</span><button type="button" class="pr-undo-btn is-muted" onclick="removeItemFromPricingSessionPdf(${id})" title="إزالة هذه المادة من قائمة PDF الجلسة فقط دون تغيير سعرها المحفوظ">✕ من النشرة</button>`
              : '');

        const currBtnCls = eff.priceCurrency === 'SYP' ? 'pr-curr-toggle-btn is-syp' : 'pr-curr-toggle-btn';
        const currBtnTxt = eff.priceCurrency === 'SYP' ? '🔒 ل.س ثابت' : '💲 جملة $';

        const avgCostHtml = avgCostUsd > 0
          ? `<span class="num">$${fmt(avgCostUsd, 3)}</span><span class="text-xs text-muted">(${fmtSypHtml(Math.round(avgCostUsd * evalRate), 0)})</span>`
          : `<span class="text-muted">—</span>`;
        const lastPurchHtml = lastPurchUsd > 0
          ? `<span class="num">$${fmt(lastPurchUsd, 3)}</span><span class="text-xs text-muted">(${fmtSypHtml(Math.round(lastPurchUsd * evalRate), 0)})</span>`
          : `<span class="text-muted">${lastPurchaseCostLoading ? 'جاري الجلب...' : 'لا توجد فاتورة'}</span>`;
        const shortLastDate = lastRec?.date
          ? String(lastRec.date).replace(/^(\d{4})-(\d{2})-(\d{2})$/, (_, y, m, d) => `${d}/${m}/${y.slice(2)}`)
          : '';
        const lastDateTag = shortLastDate ? `<span class="pr-cost-date num" title="${escapeHtmlText(lastRec.date)}">${escapeHtmlText(shortLastDate)}</span>` : '';

        const canSnap = margin.refCostSyp > 0 && (eff.targetWh !== null || eff.targetRet !== null);
        const snapBtnHtml = canSnap
          ? `<button type="button" class="pr-snap-btn" onclick="snapPricingItemToTarget(${id})" title="ضبط سعر الجملة والمفرق تلقائياً على النسبة المستهدفة مع التقريب">⚡ ضبط للمستهدف</button>`
          : '';

        chunks.push(`
          <div class="${cardCls}" id="pr-card-${id}">
            <div class="pr-card-top">
              <div class="pr-card-head-row">
                <div class="pr-card-name">${escapeHtmlText(it.name)} <span class="text-xs text-muted">(${escapeHtmlText(it._unitName)})</span>${getItemPiecesPerUnit(it) > 0 ? ` <span class="pr-dual-pill">🧩 ${fmt(getItemPiecesPerUnit(it), 0)} قطعة/${escapeHtmlText(it._unitName)}</span>` : ''}</div>
                <button type="button" id="pr-curr-btn-${id}" class="${currBtnCls}" onclick="togglePricingItemCurrency(${id})" title="اضغط للتبديل بين تسعير الجملة بالدولار والليرة الثابتة">${currBtnTxt}</button>
              </div>
              <div class="pr-card-status-row">
                <span id="pr-margin-${id}">${margin.badgeHtml}</span>
                <span id="pr-state-${id}" class="flex items-center gap-1">${stateBadge}</span>
              </div>
            </div>
            <div class="pr-cost-grid">
              <div class="pr-cost-pill ${avgHigher ? 'is-higher' : ''}">
                <div class="pr-cost-lbl"><span>📊 المتوسط المرجّح</span></div>
                <div class="pr-cost-val">${avgCostHtml}</div>
              </div>
              <div class="pr-cost-pill ${lastHigher ? 'is-higher' : ''}">
                <div class="pr-cost-lbl"><span>🧾 آخر شراء</span>${lastDateTag}</div>
                <div class="pr-cost-val">${lastPurchHtml}</div>
              </div>
            </div>
            <div class="pr-inputs-grid">
              <div class="pr-inp-box">
                <label><span id="pr-wh-lbl-${id}">${eff.priceCurrency === 'USD' ? (isDualPieceItem(it) ? 'جملة للكيلو ($)' : 'سعر الجملة ($)') : (isDualPieceItem(it) ? 'جملة للكيلو (ل.س)' : 'سعر الجملة (ل.س)')}</span></label>
                <input type="text" id="pr-wh-${id}" inputmode="decimal" dir="ltr" value="${eff.priceCurrency === 'USD' ? fmtCleanUsdInput(eff.whUsd) : (eff.whSyp > 0 ? fmt(eff.whSyp, 0) : '')}" placeholder="${eff.priceCurrency === 'USD' ? '0.000' : (eff.retSyp > 0 ? 'نفس المفرق (' + fmt(eff.retSyp, 0) + ')' : '0')}" oninput="onPricingInputEdit(${id}, 'wh', this)" />
                <div class="pr-inp-hint" id="pr-wh-hint-${id}">${eff.priceCurrency === 'USD' ? buildPricingWholesaleUsdHint(eff.whUsd, baseOldWhUsd, eff.whSyp, margin.refCostUsd, { itemId: id, suggestedUsd: margin.suggestedWhUsd }) : buildPricingFieldHint(eff.whSyp, baseOldWh, evalRate, margin.refCostSyp, { itemId: id, kind: 'wh', suggestedSyp: margin.suggestedWhSyp })}</div>
              </div>
              <div class="pr-inp-box">
                <label><span>${isDualPieceItem(it) ? 'مفرق للقطعة (ل.س)' : 'سعر المفرق (ل.س)'}</span></label>
                <input type="text" id="pr-ret-${id}" inputmode="decimal" dir="ltr" value="${eff.retSyp > 0 ? fmt(eff.retSyp, 0) : ''}" placeholder="0" oninput="onPricingInputEdit(${id}, 'ret', this)" />
                <div class="pr-inp-hint" id="pr-ret-hint-${id}">${buildPricingFieldHint(eff.retSyp, baseOldRet, evalRate, margin.retRefCostSyp, { itemId: id, kind: 'ret', suggestedSyp: margin.suggestedRetSyp })}</div>
              </div>
            </div>
            <div class="pr-target-mini-row">
              <div class="pr-target-inputs">
                <label class="pr-target-chip" style="margin:0;">
                  <span>🎯 هدف الجملة %</span>
                  <input type="number" id="pr-twh-${id}" step="0.1" min="0" max="999" dir="ltr" value="${eff.targetWh !== null ? eff.targetWh : ''}" placeholder="—" oninput="onPricingTargetEdit(${id}, 'wh', this)" />
                </label>
                <label class="pr-target-chip" style="margin:0;">
                  <span>🎯 هدف المفرق %</span>
                  <input type="number" id="pr-tret-${id}" step="0.1" min="0" max="999" dir="ltr" value="${eff.targetRet !== null ? eff.targetRet : ''}" placeholder="—" oninput="onPricingTargetEdit(${id}, 'ret', this)" />
                </label>
              </div>
              <div id="pr-snap-wrap-${id}">${snapBtnHtml}</div>
            </div>
          </div>`);
      });
      box.innerHTML = chunks.join('');
    }

    function syncSinglePricingCardDOM(id, it, entry) {
      const evalRate = getCurrentPricingRate();
      const cur = getItemCurrentSypPair(it);
      const saved = pricingSessionSaved.get(id);
      const isModifiedNow = isPricingDraftModified(entry);
      if (isModifiedNow) {
        entry._stale = false;
        pricingUnsavedMap.set(id, entry);
      } else {
        pricingUnsavedMap.delete(id);
      }
      persistPricingSessionToStorage();

      const baseOldRet = saved ? saved.oldRetSyp : cur.retSyp;
      const baseOldWh = saved ? saved.oldWhSyp : cur.whSyp;
      const baseOldWhUsd = (saved && saved.oldWhUsd !== undefined) ? saved.oldWhUsd : entry.origWhUsd;
      const margin = evaluatePricingMarginStatus(it, entry.retSyp, entry.whSyp, evalRate, entry.targetRet, entry.targetWh, entry.priceCurrency, entry.whUsd);

      const card = document.getElementById(`pr-card-${id}`);
      if (card) {
        card.classList.toggle('is-checked', isModifiedNow);
        card.classList.toggle('is-saved-session', !isModifiedNow && Boolean(saved));
        card.classList.toggle('is-loss', margin.level === 'danger');
        card.classList.toggle('is-thin', margin.level === 'warn');
        card.classList.toggle('is-high', margin.level === 'high');
      }
      const cBtn = document.getElementById(`pr-curr-btn-${id}`);
      if (cBtn) {
        cBtn.className = entry.priceCurrency === 'SYP' ? 'pr-curr-toggle-btn is-syp' : 'pr-curr-toggle-btn';
        cBtn.textContent = entry.priceCurrency === 'SYP' ? '🔒 ل.س ثابت' : '💲 جملة $';
      }
      const whLblEl = document.getElementById(`pr-wh-lbl-${id}`);
      if (whLblEl) whLblEl.textContent = entry.priceCurrency === 'USD' ? (isDualPieceItem(it) ? 'جملة للكيلو ($)' : 'سعر الجملة ($)') : (isDualPieceItem(it) ? 'جملة للكيلو (ل.س)' : 'سعر الجملة (ل.س)');
      const stEl = document.getElementById(`pr-state-${id}`);
      if (stEl) {
        if (isModifiedNow) {
          stEl.innerHTML = `<span class="badge badge-warning">✏️ معدّل</span><button type="button" class="pr-undo-btn" onclick="undoSinglePricingEdit(${id})">↺ تراجع</button>`;
        } else if (saved) {
          stEl.innerHTML = `<span class="badge badge-success">✅ بالجلسة</span><button type="button" class="pr-undo-btn is-muted" onclick="removeItemFromPricingSessionPdf(${id})" title="إزالة هذه المادة من قائمة PDF الجلسة فقط دون تغيير سعرها المحفوظ">✕ من النشرة</button>`;
        } else {
          stEl.innerHTML = '';
        }
      }
      const mEl = document.getElementById(`pr-margin-${id}`);
      if (mEl) mEl.innerHTML = margin.badgeHtml;
      const rhEl = document.getElementById(`pr-ret-hint-${id}`);
      if (rhEl) rhEl.innerHTML = buildPricingFieldHint(entry.retSyp, baseOldRet, evalRate, margin.retRefCostSyp, { itemId: id, kind: 'ret', suggestedSyp: margin.suggestedRetSyp });
      const whEl = document.getElementById(`pr-wh-hint-${id}`);
      if (whEl) {
        whEl.innerHTML = entry.priceCurrency === 'USD'
          ? buildPricingWholesaleUsdHint(entry.whUsd, baseOldWhUsd, entry.whSyp, margin.refCostUsd, { itemId: id, suggestedUsd: margin.suggestedWhUsd })
          : buildPricingFieldHint(entry.whSyp, baseOldWh, evalRate, margin.refCostSyp, { itemId: id, kind: 'wh', suggestedSyp: margin.suggestedWhSyp });
      }
      const snapWrap = document.getElementById(`pr-snap-wrap-${id}`);
      if (snapWrap) {
        const canSnap = margin.refCostSyp > 0 && (entry.targetWh !== null || entry.targetRet !== null);
        snapWrap.innerHTML = canSnap
          ? `<button type="button" class="pr-snap-btn" onclick="snapPricingItemToTarget(${id})" title="ضبط سعر الجملة والمفرق تلقائياً على النسبة المستهدفة مع التقريب">⚡ ضبط للمستهدف</button>`
          : '';
      }
      updatePricingWorkbenchBars();
    }

    function onPricingInputEdit(itemId, kind, inputEl) {
      const id = Number(itemId);
      const it = state.items.find(x => Number(x.id) === id);
      if (!it) return;
      const evalRate = getCurrentPricingRate();
      const entry = { ...getPricingEffectiveDraft(it) };
      if (kind === 'ret') {
        formatLiveCommaInput(inputEl);
        entry.retSyp = Math.max(0, Math.round(parseFormattedNum(inputEl.value)));
      } else if (entry.priceCurrency === 'USD') {
        const usdVal = parseDecimalUsdInput(inputEl.value);
        entry.whUsd = Math.max(0, Number(usdVal.toFixed(4)));
        entry.whSyp = entry.whUsd > 0 ? roundSypByTier(entry.whUsd * evalRate, 'wholesale') : 0;
      } else {
        formatLiveCommaInput(inputEl);
        entry.whSyp = Math.max(0, Math.round(parseFormattedNum(inputEl.value)));
        entry.whUsd = entry.whSyp > 0 ? Number((entry.whSyp / evalRate).toFixed(3)) : 0;
      }
      syncSinglePricingCardDOM(id, it, entry);
    }

    function onPricingTargetEdit(itemId, kind, inputEl) {
      const id = Number(itemId);
      const it = state.items.find(x => Number(x.id) === id);
      if (!it) return;
      const entry = { ...getPricingEffectiveDraft(it) };
      const val = parseNullableMarginVal(inputEl.value);
      if (kind === 'ret') entry.targetRet = val;
      else entry.targetWh = val;
      syncSinglePricingCardDOM(id, it, entry);
    }

    function togglePricingItemCurrency(itemId) {
      const id = Number(itemId);
      const it = state.items.find(x => Number(x.id) === id);
      if (!it) return;
      const evalRate = getCurrentPricingRate();
      const entry = { ...getPricingEffectiveDraft(it) };
      if (entry.priceCurrency === 'SYP') {
        entry.priceCurrency = 'USD';
        entry.whUsd = entry.whSyp > 0 ? Number((entry.whSyp / evalRate).toFixed(3)) : Number(it.wholesale_price_usd || 0);
        entry.whSyp = entry.whUsd > 0 ? roundSypByTier(entry.whUsd * evalRate, 'wholesale') : 0;
      } else {
        entry.priceCurrency = 'SYP';
        entry.whSyp = entry.whUsd > 0 ? roundSypByTier(entry.whUsd * evalRate, 'wholesale') : entry.whSyp;
      }
      const whEl = document.getElementById(`pr-wh-${id}`);
      if (whEl) {
        whEl.value = entry.priceCurrency === 'USD' ? fmtCleanUsdInput(entry.whUsd) : (entry.whSyp > 0 ? fmt(entry.whSyp, 0) : '');
        whEl.placeholder = entry.priceCurrency === 'USD' ? '0.000' : (entry.retSyp > 0 ? 'نفس المفرق (' + fmt(entry.retSyp, 0) + ')' : '0');
      }
      syncSinglePricingCardDOM(id, it, entry);
    }

    function snapPricingItemToTarget(itemId, onlyKind = 'both') {
      const id = Number(itemId);
      const it = state.items.find(x => Number(x.id) === id);
      if (!it) return;
      const evalRate = getCurrentPricingRate();
      const entry = { ...getPricingEffectiveDraft(it) };
      const m = evaluatePricingMarginStatus(it, entry.retSyp, entry.whSyp, evalRate, entry.targetRet, entry.targetWh, entry.priceCurrency, entry.whUsd);
      if (m.refCostSyp <= 0) {
        toast('لا توجد تكلفة مرجعية لهذه المادة لحساب السعر المستهدف', 'info');
        return;
      }
      if (onlyKind === 'both' || onlyKind === 'wh') {
        if (entry.priceCurrency === 'USD' && m.suggestedWhUsd > 0) {
          entry.whUsd = m.suggestedWhUsd;
          entry.whSyp = roundSypByTier(entry.whUsd * evalRate, 'wholesale');
        } else if (entry.priceCurrency === 'SYP' && m.suggestedWhSyp > 0) {
          entry.whSyp = m.suggestedWhSyp;
          entry.whUsd = Number((entry.whSyp / evalRate).toFixed(3));
        }
      }
      if ((onlyKind === 'both' || onlyKind === 'ret') && m.suggestedRetSyp > 0) entry.retSyp = m.suggestedRetSyp;
      const whEl = document.getElementById(`pr-wh-${id}`);
      const retEl = document.getElementById(`pr-ret-${id}`);
      if (whEl) whEl.value = entry.priceCurrency === 'USD' ? fmtCleanUsdInput(entry.whUsd) : (entry.whSyp > 0 ? fmt(entry.whSyp, 0) : '');
      if (retEl) retEl.value = entry.retSyp > 0 ? fmt(entry.retSyp, 0) : '';
      syncSinglePricingCardDOM(id, it, entry);
    }

    function undoSinglePricingEdit(itemId) {
      pricingUnsavedMap.delete(Number(itemId));
      persistPricingSessionToStorage();
      renderPricingReviewList();
      toast('تم التراجع عن تعديل المادة وإعادتها لسعرها الأصلي', 'info');
    }

    async function discardAllUnsavedPricingEdits() {
      const counts = getSessionPricingCounts();
      if (counts.unsavedCount === 0) return;
      const ok = await uiConfirm(
        `سيتم إلغاء جميع التعديلات غير المحفوظة (${fmt(counts.unsavedCount, 0)} مادة) وإعادتها لأسعارها الحالية في النظام (المواد المحفوظة مسبقاً بالجلسة لن تتأثر).`,
        'تراجع عن كافة التعديلات غير المحفوظة',
        '↺ تراجع عن الكل'
      );
      if (!ok) return;
      pricingUnsavedMap.clear();
      persistPricingSessionToStorage();
      if (document.getElementById('pr-status-filter')?.value === 'modified' && pricingSessionSaved.size === 0) {
        setPricingTierFilter('all');
      } else {
        renderPricingReviewList();
      }
      toast('تم إلغاء جميع التعديلات غير المحفوظة ✓', 'info');
    }

    function removeItemFromPricingSessionPdf(itemId) {
      const id = Number(itemId);
      const rec = pricingSessionSaved.get(id);
      if (!rec) return;
      pricingSessionSaved.delete(id);
      persistPricingSessionToStorage();
      if (document.getElementById('pr-status-filter')?.value === 'modified' && pricingSessionSaved.size === 0 && pricingUnsavedMap.size === 0) {
        setPricingTierFilter('all');
      } else {
        renderPricingReviewList();
      }
      toast(`تمت إزالة «${rec.name}» من قائمة PDF الجلسة فقط (سعرها المحفوظ بالنظام لم يتغير)`, 'info');
    }

    async function convertAllSypItemsToUsd() {
      const evalRate = getCurrentPricingRate();
      const all = getSellableItemsForPricing();
      const targets = all.filter(it => (it.price_currency || 'USD') === 'SYP');
      if (!targets.length) {
        toast('جميع بطاقات المواد مرتبطة بالدولار بالفعل ✓', 'info');
        return;
      }
      const ok = await uiConfirm(
        `سيتم ربط سعر الجملة لعدد (${targets.length}) مادة بالدولار ($ متغير) على أساس سعر الصرف الحالي (${fmt(evalRate, 0)} ل.س) حتى يتحدث ويُقرّب تلقائياً مع تغيّر الصرف، بينما يبقى سعر المفرق ثابتاً بالليرة السورية تحت مراقبة الطبقات الأربع.`,
        'ربط الجملة بالدولار ($)',
        '💲 ربط جملة الكل الآن'
      );
      if (!ok) return;

      const btn = document.getElementById('btn-pr-link-all-usd');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري التحويل...'; }
      let done = 0;
      let failed = 0;
      try {
        const chunkSize = 8;
        for (let i = 0; i < targets.length; i += chunkSize) {
          const slice = targets.slice(i, i + chunkSize);
          const resList = await Promise.all(slice.map(async (it) => {
            const cur = getItemCurrentSypPair(it);
            const { error } = await sb.from('items').update({
              price_currency: 'USD',
              sale_price_usd: cur.retSyp > 0 ? Number((cur.retSyp / evalRate).toFixed(4)) : 0,
              wholesale_price_usd: cur.whSyp > 0 ? Number((cur.whSyp / evalRate).toFixed(3)) : 0,
              sale_price_syp: cur.retSyp,
              wholesale_price_syp: cur.whSyp
            }).eq('id', Number(it.id));
            return error;
          }));
          resList.forEach(err => { if (err) failed++; else done++; });
          if (btn) btn.textContent = `جاري التحويل (${done + failed}/${targets.length})...`;
        }
        await refreshPartialData({ items: true });
        if (failed > 0) toast(`تم ربط ${done} مادة وفشل ${failed} مادة`, 'error');
        else toast(`تم ربط جميع البطاقات (${done} مادة) بالدولار بنجاح ✓`, 'success');
        renderPricingReviewList();
      } catch (err) {
        toast('حدث خطأ أثناء التحويل: ' + (err?.message || err), 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '💲 ربط جملة الكل بالدولار'; }
      }
    }

    async function savePricingSessionEdits() {
      const evalRate = getCurrentPricingRate();
      const allMap = new Map(getSellableItemsForPricing().map(it => [Number(it.id), it]));
      const targets = [];
      for (const [id, u] of pricingUnsavedMap.entries()) {
        const it = allMap.get(id);
        if (!it) continue;
        if (isPricingDraftModified(u)) {
          const retChg = Math.round(u.retSyp) !== Math.round(u.origRetSyp);
          const whChg = Math.round(u.whSyp) !== Math.round(u.origWhSyp);
          targets.push({ it, u, retChg, whChg });
        }
      }
      if (!targets.length) {
        toast('لم تقم بتعديل أي سعر أو إعداد بعد', 'info');
        return;
      }

      const lossCnt = targets.filter(({ it, u }) => evaluatePricingMarginStatus(it, u.retSyp, u.whSyp, evalRate, u.targetRet, u.targetWh, u.priceCurrency, u.whUsd).isLoss).length;
      const warnLine = lossCnt > 0 ? `

⚠️ تنبيه: يوجد ${lossCnt} مادة سعرها الجديد أقل من التكلفة الحالية!` : '';
      const ok = await uiConfirm(
        `سيتم حفظ التعديلات لعدد (${targets.length}) مادة (مع تحديث المعادل بالدولار ونسب الربح المستهدفة تلقائياً).${warnLine}`,
        'تأكيد حفظ تعديلات الجلسة',
        '💾 حفظ الآن'
      );
      if (!ok) return;

      const btn = document.getElementById('btn-pr-save');
      if (btn) btn.disabled = true;
      let done = 0;
      let failed = 0;
      try {
        await ensurePriceListBaselinesBeforeEdit(targets.map(t => Number(t.it.id)));
        const chunkSize = 8;
        for (let i = 0; i < targets.length; i += chunkSize) {
          const slice = targets.slice(i, i + chunkSize);
          const resList = await Promise.all(slice.map(async ({ it, u }) => {
            const newRetSyp = Math.max(0, Math.round(u.retSyp));
            const pCurr = u.priceCurrency === 'SYP' ? 'SYP' : 'USD';
            let newWhUsd = 0;
            let newWhSyp = 0;
            if (pCurr === 'USD') {
              // مصدر الحقيقة للجملة هو الدولار حرفياً — لا يُقسّم أبداً من الليرة المقرّبة
              newWhUsd = Math.max(0, Number(Number(u.whUsd || 0).toFixed(4)));
              newWhSyp = newWhUsd > 0 ? roundSypByTier(newWhUsd * evalRate, 'wholesale') : 0;
            } else {
              newWhSyp = Math.max(0, Math.round(u.whSyp));
              newWhUsd = newWhSyp > 0 ? Number((newWhSyp / evalRate).toFixed(4)) : 0;
            }
            const payload = {
              price_currency: pCurr,
              sale_price_syp: newRetSyp,
              wholesale_price_syp: newWhSyp,
              sale_price_usd: newRetSyp > 0 ? Number((newRetSyp / evalRate).toFixed(4)) : 0,
              wholesale_price_usd: newWhUsd,
              target_retail_margin_pct: u.targetRet,
              target_wholesale_margin_pct: u.targetWh
            };
            const { error } = await sb.from('items').update(payload).eq('id', Number(it.id));
            return { error, it, u, pCurr, newRetSyp, newWhSyp, newWhUsd };
          }));

          resList.forEach(({ error, it, u, pCurr, newRetSyp, newWhSyp, newWhUsd }) => {
            if (error) { failed++; return; }
            done++;
            const id = Number(it.id);
            const prevRec = pricingSessionSaved.get(id);
            const oldRetSyp = prevRec ? prevRec.oldRetSyp : Math.round(u.origRetSyp);
            const oldWhSyp = prevRec ? prevRec.oldWhSyp : Math.round(u.origWhSyp);
            const oldWhUsd = (prevRec && prevRec.oldWhUsd !== undefined) ? prevRec.oldWhUsd : Number(u.origWhUsd || 0);
            const retChanged = newRetSyp !== oldRetSyp;
            const whChanged = pCurr === 'USD'
              ? (Math.abs(newWhUsd - oldWhUsd) > 0.00005 || newWhSyp !== oldWhSyp)
              : (newWhSyp !== oldWhSyp);
            if (retChanged || whChanged) {
              pricingSessionSaved.set(id, {
                itemId: id,
                name: it.name,
                catName: it._catName,
                unitName: it._unitName,
                oldRetSyp,
                newRetSyp,
                oldWhSyp,
                newWhSyp,
                oldWhUsd,
                newWhUsd,
                retChanged,
                whChanged
              });
            }
            pricingUnsavedMap.delete(id);
          });
          if (btn) btn.textContent = `جاري الحفظ (${done + failed}/${targets.length})...`;
        }
        persistPricingSessionToStorage();
        dismissPricingRestoredBanner();
        await refreshPartialData({ items: true });
        if (failed > 0) toast(`تم حفظ ${done} مادة وفشل ${failed} مادة — تحقق من الاتصال`, 'error');
        else toast(`تم حفظ ${done} مادة ✓ يمكنك الآن تصدير PDF تعديلات الفروع أو الجملة`, 'success');
        renderPricingReviewList();
      } catch (err) {
        toast('حدث خطأ أثناء الحفظ: ' + (err?.message || err), 'error');
      } finally {
        if (btn) btn.disabled = false;
        updatePricingWorkbenchBars();
      }
    }

    async function resetPricingSession() {
      const counts = getSessionPricingCounts();
      if (counts.savedCount === 0 && counts.unsavedCount === 0) return;
      const ok = await uiConfirm(
        'سيتم تصفير قائمة تعديلات هذه الجلسة للبدء بجلسة تعديل جديدة مستقلة (الأسعار المحفوظة في النظام لن تتأثر).',
        'بدء جلسة تعديل جديدة',
        '✨ بدء جلسة جديدة'
      );
      if (!ok) return;
      pricingUnsavedMap.clear();
      pricingSessionSaved.clear();
      persistPricingSessionToStorage();
      dismissPricingRestoredBanner();
      if (document.getElementById('pr-status-filter')?.value === 'modified') {
        setPricingTierFilter('all');
      } else {
        renderPricingReviewList();
      }
      toast('تم تصفير قائمة الجلسة — يمكنك البدء بجلسة تعديل جديدة', 'info');
    }

    function clearPricingInvoiceFilter() {
      pricingInvoiceFilterIds = null;
      pricingInvoiceFilterLabel = '';
      renderPricingReviewList();
    }

    function openPricingReviewForInvoice(itemIds, docNo = '') {
      pricingInvoiceFilterIds = new Set((itemIds || []).map(Number).filter(Boolean));
      pricingInvoiceFilterLabel = docNo ? `(${docNo})` : '';
      const catEl = document.getElementById('pr-category');
      const srEl = document.getElementById('pr-search');
      if (catEl) catEl.value = 'all';
      if (srEl) srEl.value = '';
      setPricingTierFilter('all');
      openPricingQuickPanel(false, true);
    }

    async function checkPostPurchasePricingImpact({ lines, prevAvgByItem, currency, subtotal, discountAmt, rate, expUsdTotal, expAlloc, invoiceDate, docNo }) {
      const discFactor = (subtotal > 0 && discountAmt > 0 && discountAmt < subtotal) ? ((subtotal - discountAmt) / subtotal) : 1;
      const totalQty = lines.reduce((s, l) => s + Math.max(0, Number(l.qty || 0)), 0);
      const totalVal = lines.reduce((s, l) => s + Math.max(0, Number(l.qty || 0) * Number(l.unit_price || 0)), 0);

      const sellableIds = new Set();
      let dangerCount = 0;
      let warnCount = 0;
      let roseCount = 0;
      const seen = new Set();

      lines.forEach(l => {
        const id = Number(l.item_id);
        const it = state.items.find(x => Number(x.id) === id);
        if (!it || it.item_type === 'raw' || it.is_active === false) return;
        let unitUsd = (currency === 'USD' ? l.unit_price : (l.unit_price / rate)) * discFactor;
        if (expUsdTotal > 0 && l.qty > 0) {
          if (expAlloc === 'qty' && totalQty > 0) unitUsd += (expUsdTotal / totalQty);
          else if (totalVal > 0) unitUsd += (expUsdTotal * ((l.qty * l.unit_price) / totalVal)) / l.qty;
        }
        if (unitUsd > 0) {
          lastPurchaseCostMap.set(id, { costUsd: unitUsd, date: invoiceDate || getLocalIsoDate(new Date().toISOString()) });
        }
        sellableIds.add(id);
        if (seen.has(id)) return;
        seen.add(id);

        const cur = getItemCurrentSypPair(it);
        const m = evaluatePricingMarginStatus(it, cur.retSyp, cur.whSyp, rate);
        if (m.level === 'danger') dangerCount++;
        else if (m.level === 'warn') warnCount++;
        const prevAvg = Number(prevAvgByItem.get(id) || 0);
        if (prevAvg > 0 && unitUsd > prevAvg * 1.01) roseCount++;
      });

      if (!sellableIds.size || (dangerCount === 0 && warnCount === 0 && roseCount === 0)) return;

      const reasons = [];
      if (dangerCount > 0) reasons.push(`🔴 ${dangerCount} مادة في طبقة الخطر`);
      if (warnCount > 0) reasons.push(`🟠 ${warnCount} مادة في الطبقة المتوسطة`);
      if (roseCount > 0) reasons.push(`⬆️ ${roseCount} مادة ارتفعت كلفة شرائها`);

      const dispDoc = formatFriendlyDocNo(docNo, 'invoice', '', { invoiceType: 'purchase' });
      const goReview = await uiConfirm(
        `تنبيه تسعير لمواد فاتورة الشراء ${dispDoc}:
${reasons.join(' • ')}

هل تريد فتح شاشة «التسعير الذكي» لمراجعة وتعديل أسعار مواد هذه الفاتورة الآن؟`,
        'مراجعة الأسعار بعد الشراء',
        '🏷️ مراجعة الأسعار الآن'
      );
      if (goReview) {
        openPricingReviewForInvoice(Array.from(sellableIds), dispDoc);
      }
    }

    function exportPricingSessionPdf(targetType = 'branch') {
      const counts = getSessionPricingCounts();
      if (counts.unsavedCount > 0) {
        toast(`لديك (${counts.unsavedCount}) تعديل غير محفوظ — اضغط «حفظ التعديلات» أولاً ثم صدّر PDF`, 'info');
        return;
      }
      const isWh = targetType === 'wholesale';
      const rawRows = Array.from(pricingSessionSaved.values())
        .filter(r => isWh ? r.whChanged : (r.retChanged || r.whChanged));

      if (!rawRows.length) {
        toast(isWh ? 'لا توجد مواد تغيّر سعر جملتها في هذه الجلسة' : 'لا توجد تعديلات محفوظة في هذه الجلسة للتصدير', 'info');
        return;
      }

      const pinRank = typeof getPriceListPinnedRankMap === 'function' ? getPriceListPinnedRankMap() : new Map();
      const pinnedRows = rawRows.filter(r => pinRank.has(Number(r.itemId)))
        .sort((a, b) => pinRank.get(Number(a.itemId)) - pinRank.get(Number(b.itemId)));
      const restRows = rawRows.filter(r => !pinRank.has(Number(r.itemId)))
        .sort((a, b) => arAlphaCompare(a.catName, b.catName) || arAlphaCompare(a.name, b.name));
      const rows = [...pinnedRows, ...restRows];

      const groups = [];
      if (pinnedRows.length > 0) {
        groups.push({ category: '📌 المواد الأكثر حركة (الترتيب المعتمد)', items: pinnedRows, isPinnedGroup: true });
      }
      const grpMap = new Map();
      restRows.forEach(r => {
        if (!grpMap.has(r.catName)) {
          const g = { category: r.catName, items: [], isPinnedGroup: false };
          grpMap.set(r.catName, g);
          groups.push(g);
        }
        grpMap.get(r.catName).items.push(r);
      });

      const todayStr = getLocalIsoDate(new Date().toISOString());
      if (isWh) {
        const headers = ['#', 'المادة', 'الوحدة', 'سعر الجملة المعتمد (ل.س)'];
        let seq = 0;
        const rowsHtml = groups.map(g => {
          const grpHdr = `<tr class="pdf-t-sec"><td colspan="4" style="text-align:right;background:#e6f4ef;font-weight:800;color:#115e59;">${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`;
          const itemRows = g.items.map(r => {
            seq += 1;
            const effOldWh = r.oldWhSyp > 0 ? r.oldWhSyp : r.oldRetSyp;
            const effNewWh = r.newWhSyp > 0 ? r.newWhSyp : r.newRetSyp;
            const dir = comparePriceDirection(effNewWh, effOldWh);
            return `<tr>
              <td class="center num">${seq}</td>
              <td class="bold" style="text-align:right;">${escapeHtmlText(r.name)}</td>
              <td>${escapeHtmlText(r.unitName)}</td>
              ${renderApprovedPricePdfTd(effNewWh, dir, true)}
            </tr>`;
          }).join('');
          return grpHdr + itemRows;
        }).join('');

        openStyledPrintPdf({
          reportTitle: 'نشرة تحديث أسعار الجملة المعتمدة (ل.س)',
          metaItems: [
            { label: 'التاريخ', value: todayStr },
            { label: 'عدد المواد المحدّثة', value: `${fmt(rows.length, 0)} مادة` },
            { label: 'دليل الأسهم', value: '▲ أخضر: ارتفع • ▼ أحمر: انخفض' }
          ],
          summaryBoxes: [],
          headers,
          rowsHtml,
          footerNote: 'نشرة أسعار الجملة المعتمدة — ' + getCompanyName(),
          showSignatures: false
        });
      } else {
        const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
        const headers = ['#', 'المادة', 'الوحدة', 'سعر الجملة المعتمد', 'سعر المفرق المعتمد (ل.س)'];
        let seq = 0;
        const rowsHtml = groups.map(g => {
          const bgStyle = g.isPinnedGroup ? 'background:#fef3c7;color:#92400e;' : 'background:#e6f4ef;color:#115e59;';
          const grpHdr = `<tr class="pdf-t-sec"><td colspan="5" style="text-align:right;${bgStyle}font-weight:800;">${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`;
          const itemRows = g.items.map(r => {
            seq += 1;
            const effOldWh = r.oldWhSyp > 0 ? r.oldWhSyp : r.oldRetSyp;
            const effNewWh = r.newWhSyp > 0 ? r.newWhSyp : r.newRetSyp;
            const retDir = r.retChanged ? comparePriceDirection(r.newRetSyp, r.oldRetSyp) : 'same';
            const whDir = r.whChanged ? comparePriceDirection(effNewWh, effOldWh) : 'same';
            return `<tr>
              <td class="center num">${seq}</td>
              <td class="bold" style="text-align:right;">${escapeHtmlText(r.name)}</td>
              <td>${escapeHtmlText(r.unitName)}</td>
              ${renderApprovedPricePdfTd(effNewWh, whDir, false, rate)}
              ${renderApprovedPricePdfTd(r.newRetSyp, retDir, false, null)}
            </tr>`;
          }).join('');
          return grpHdr + itemRows;
        }).join('');

        openStyledPrintPdf({
          reportTitle: 'نشرة تعديل أسعار البيع المعتمدة لنقاط البيع',
          metaItems: [
            { label: 'التاريخ', value: todayStr },
            { label: 'سعر الصرف', value: `${fmt(rate, 0)} ل.س` },
            { label: 'عدد المواد المعدّلة', value: `${fmt(rows.length, 0)} مادة` },
            { label: 'دليل الأسهم', value: '▲ أخضر: ارتفع • ▼ أحمر: انخفض' }
          ],
          summaryBoxes: [],
          headers,
          rowsHtml,
          footerNote: 'تعميم أسعار معتمد لنقاط البيع — ' + getCompanyName(),
          showSignatures: false
        });
      }
    }


    function exportCardsItemsCatalogPdf() {
      const { list, catVal, sortVal, q } = getFilteredCardsItemsCatalog();
      if (!list.length) { toast('لا توجد مواد في القائمة للتصدير', 'info'); return; }

      const catName = catVal === 'all'
        ? 'كافة الأصناف'
        : (state.categories.find(c => String(c.id) === String(catVal))?.name || 'غير محدد');
      const sortLabels = {
        name_asc: 'حسب الاسم (أ ← ي)',
        name_desc: 'حسب الاسم (ي ← أ)',
        cat_name: 'حسب الصنف ثم الاسم (أ ← ي)',
        newest: 'الأحدث إضافة'
      };
      const typeNames = { commercial: 'تجارية', raw: 'أولية', manufactured: 'مُصنّع' };

      const headers = ['#', 'المادة', 'النوع', 'الصنف', 'الوحدة', 'التسعير', 'سعر المفرق', 'سعر الجملة'];
      const groupByCat = (sortVal === 'cat_name' && catVal === 'all');
      let lastCat = null;
      let seq = 0;
      const rowsParts = [];

      list.forEach(it => {
        if (groupByCat && it._catName !== lastCat) {
          lastCat = it._catName;
          const catCnt = list.filter(x => x._catName === lastCat).length;
          rowsParts.push(`<tr class="pdf-t-sec"><td colspan="8" style="text-align:right;background:#e6f4ef;font-weight:800;color:#115e59;">${escapeHtmlText(lastCat)} (${fmt(catCnt, 0)})</td></tr>`);
        }
        seq += 1;
        const pRet = getItemEffectivePrices(it, 'retail');
        const pWh = getItemEffectivePrices(it, 'wholesale');
        const pricingLbl = it.item_type === 'raw' ? '—' : (it.price_currency === 'SYP' ? 'ل.س ثابت' : 'جملة $ / مفرق ل.س');
        const retCell = it.item_type === 'raw'
          ? '—'
          : `<div class="bold">${fmtSypHtml(pRet.syp, 0)}</div><div class="num" style="font-size:10.5px;color:#475569;">$${fmt(pRet.usd, 3)}</div>`;
        const whCell = it.item_type === 'raw'
          ? '—'
          : `<div class="bold" style="color:#b45309;">${fmtSypHtml(pWh.syp, 0)}</div><div class="num" style="font-size:10.5px;color:#475569;">$${fmt(pWh.usd, 3)}</div>`;
        const inactiveNote = it.is_active === false ? ' <span class="text-danger" style="font-size:10.5px;">(موقوفة)</span>' : '';
        rowsParts.push(`<tr>
          <td class="center num">${seq}</td>
          <td class="bold" style="text-align:right;">${escapeHtmlText(it.name)}${inactiveNote}</td>
          <td>${escapeHtmlText(typeNames[it.item_type] || it.item_type)}</td>
          <td>${escapeHtmlText(it._catName)}</td>
          <td>${escapeHtmlText(it._unitName)}</td>
          <td>${pricingLbl}</td>
          <td>${retCell}</td>
          <td>${whCell}</td>
        </tr>`);
      });

      const commCnt = list.filter(x => x.item_type === 'commercial').length;
      const mfgCnt = list.filter(x => x.item_type === 'manufactured').length;
      const rawCnt = list.filter(x => x.item_type === 'raw').length;

      const metaItems = [
        { label: 'التاريخ', value: getLocalIsoDate(new Date().toISOString()) },
        { label: 'الصنف', value: catName },
        { label: 'الترتيب', value: sortLabels[sortVal] || sortLabels.name_asc },
        { label: 'سعر الصرف', value: `${fmt(state.settings.exchange_rate, 0)} ل.س` },
        ...(q ? [{ label: 'كلمة البحث', value: q }] : [])
      ];

      const summaryBoxes = [
        { label: 'إجمالي المواد', value: fmt(list.length, 0), num: true, accent: true },
        { label: 'تجارية', value: fmt(commCnt, 0), num: true },
        { label: 'مُصنّعة', value: fmt(mfgCnt, 0), num: true },
        { label: 'أولية / تغليف', value: fmt(rawCnt, 0), num: true }
      ];

      openStyledPrintPdf({
        reportTitle: `دليل بطاقات المواد المسجلة — ${catName}`,
        metaItems,
        summaryBoxes,
        headers,
        rowsHtml: rowsParts.join(''),
        footerNote: 'دليل بطاقات المواد المسجلة صادر عن ' + getCompanyName(),
        showSignatures: false
      });
    }

    function isPanelVisible(id) {
      const el = document.getElementById(id);
      return Boolean(el && !el.classList.contains('hidden'));
    }

    function renderMfgOrdersTable() {
      const tbody = document.getElementById('mfg-orders-body');
      if (!tbody) return;
      const isAdmin = userProfile.role === 'admin';
      tbody.innerHTML = (state.mfgOrders || []).map(o => {
        const canVoid = o.status === 'posted' && (isAdmin || o.branch_id === userProfile.branch_id);
        return `<tr class="${isAdmin ? 'tr-br-accent ' + getBranchColorClass(o.branch_id) : ''}"><td class="${isAdmin ? 'num font-bold' : 'font-bold text-xs'}">${escapeHtmlText(formatFriendlyDocNo(o.doc_no, 'manufacturing', ''))}</td><td class="text-xs num">${formatDocDateTime(o.doc_date, o.created_at)}</td><td class="${isAdmin ? '' : 'hidden'}">${renderBranchBadge(o.branch_id)}</td><td class="font-bold">${escapeHtmlText(getItemName(o.output_item_id))}</td><td class="num">${fmt(o.output_qty, 3)}</td><td class="num ${isAdmin ? '' : 'hidden'}">$${fmt(o.unit_cost_usd, 4)}</td><td class="num font-bold ${isAdmin ? '' : 'hidden'}">$${fmt(o.total_cost_usd, 4)}</td><td>${o.status === 'posted' ? '<span class="badge badge-success">مرحّل</span>' : '<span class="badge badge-danger">ملغى</span>'}</td><td><div class="flex gap-1 flex-wrap"><button type="button" class="btn-secondary btn-sm" onclick="openMfgOrderPdfDirect(${o.id})" title="سند التصنيع PDF / واتساب">${uiIcon('file')} PDF</button>${canVoid ? `<button type="button" class="btn-danger btn-sm" data-doc="${escapeHtmlText(o.doc_no)}" onclick="voidManufacturingOrder(${o.id}, this.dataset.doc)">${isAdmin ? 'إلغاء عكسي' : 'إلغاء'}</button>` : ''}</div></td></tr>`;
      }).join('') || `<tr><td colspan="9" class="text-muted" style="text-align:center;">لا توجد سندات تصنيع</td></tr>`;
    }

    function renderTransfersTables() {
      const isAdmin = userProfile.role === 'admin';
      const hiddenSet = getHiddenRejectedTrfSet();

      const renderTrf = (list, isCash) => list.map(t => {
        const isPending = t.status === 'in_transit';
        const isRejected = t.status === 'rejected';
        const isHiddenRow = isRejected && hiddenSet.has(Number(t.id));
        const myBrId = Number(userProfile?.branch_id || 0);
        const canResolve = isPending && (isAdmin || Number(t.to_branch_id) === myBrId);
        const isUnackedRejMine = isRejected && !t.sender_ack_at && Number(t.from_branch_id) === myBrId;
        const canEditRejected = !isCash && isRejected && (isAdmin || Number(t.from_branch_id) === myBrId);
        const detail = isCash ? `${fmt(t.amount, t.currency === 'SYP' ? 0 : 3)} ${t.currency}` : `${(t.transfer_items || []).length} أصناف`;
        const rejNoteHtml = (isRejected && t.reject_reason)
          ? `<div class="text-xs" style="color:#b91c1c;margin-top:3px;white-space:normal;max-width:210px;line-height:1.35;">السبب: ${escapeHtmlText(t.reject_reason)}</div>`
          : '';
        const stBadge = (isPending
          ? '<span class="badge badge-warning">بالطريق</span>'
          : (t.status === 'received'
            ? '<span class="badge badge-success">مستلم</span>'
            : `<span class="badge badge-danger">مرفوض</span>${isHiddenRow ? ' <span class="badge badge-gray" style="font-size:10.5px;">مخفي</span>' : ''}`)) + rejNoteHtml;

        let actions = '—';
        if (canResolve) {
          actions = `<div class="flex gap-1"><button type="button" class="btn-success btn-sm" onclick="event.stopPropagation();resolveTransfer(${t.id},'receive')">استلام</button><button type="button" class="btn-danger btn-sm" onclick="event.stopPropagation();resolveTransfer(${t.id},'reject')">رفض</button></div>`;
        } else if (isCash && isUnackedRejMine) {
          actions = `<button type="button" class="btn-warning btn-sm" onclick="event.stopPropagation();ackRejectedAlert('transfer', ${t.id})">✓ تم الاطلاع</button>`;
        } else if (canEditRejected) {
          const ackBtn = isUnackedRejMine
            ? `<button type="button" class="btn-success btn-sm" onclick="event.stopPropagation();ackRejectedAlert('transfer', ${t.id})" title="تأكيد الاطلاع وإخفاء التنبيه">✓ تم الاطلاع</button>`
            : '';
          const hideBtn = isHiddenRow
            ? `<button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();unhideRejectedTransfer(${t.id})" title="إعادة إظهار في القائمة">${uiIcon('undo')} إظهار</button>`
            : `<button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();hideRejectedTransfer(${t.id})" title="إخفاء من قائمتك دون حذف القيد">${uiIcon('eye-off')} إخفاء</button>`;
          actions = `<div class="flex gap-1 flex-wrap">${ackBtn}<button type="button" class="btn-warning btn-sm" onclick="event.stopPropagation();loadRejectedTransferForEdit(${t.id})">${uiIcon('edit')} تعديل وإعادة إرسال</button>${hideBtn}</div>`;
        }

        const trfTimeHtml = `<div class="text-xs text-muted num" style="font-weight:600;margin-top:2px;">${formatDocDateTime(t.transfer_date, t.sent_at || t.created_at)}</div>`;
        if (isCash) {
          const cashPdfBtn = `<button type="button" class="btn-secondary btn-sm" onclick="event.stopPropagation();openCashTransferPdfDirect(${t.id})" title="إيصال التحويل PDF / واتساب">${uiIcon('file')} PDF</button>`;
          const cashActHtml = actions === '—' ? cashPdfBtn : `<div class="flex gap-1 flex-wrap">${cashPdfBtn}${actions}</div>`;
          return `<tr class="tr-br-accent ${getBranchColorClass(t.from_branch_id)}"><td><div class="num font-bold">${escapeHtmlText(t.doc_no)}</div>${trfTimeHtml}</td><td>${renderBranchBadge(t.from_branch_id)}</td><td>${renderBranchBadge(t.to_branch_id)}</td><td class="font-bold">${detail}</td><td>${stBadge}</td><td>${cashActHtml}</td></tr>`;
        }
        return `<tr class="tr-br-accent ${getBranchColorClass(t.from_branch_id)}" style="cursor:pointer;${isHiddenRow ? 'opacity:0.62;' : ''}" onclick="openTransferPdfDirect(${t.id})"><td><div class="num font-bold">${escapeHtmlText(t.doc_no)}</div>${trfTimeHtml}</td><td>${renderBranchBadge(t.from_branch_id)}</td><td>${renderBranchBadge(t.to_branch_id)}</td><td class="font-bold">${detail}</td><td>${stBadge}</td><td><button type="button" class="btn-secondary btn-sm" onclick="event.stopPropagation();openTransferPdfDirect(${t.id})" title="معاينة الإرسالية أو إرسال عبر واتساب">${uiIcon('file')} معاينة / PDF</button></td><td>${actions}</td></tr>`;
      }).join('') || `<tr><td colspan="${isCash ? 6 : 7}" class="text-muted" style="text-align:center;">لا توجد تحويلات</td></tr>`;

      const myBr = Number(userProfile?.branch_id || 0);
      const allTrfs = state.transfers || [];
      if (typeof applyActionAlerts === 'function' && lazyLoaded.transfers) {
        applyActionAlerts({
          in_cash_transfers: allTrfs.filter(t => t.transfer_type === 'cash' && t.status === 'in_transit' && (isAdmin || Number(t.to_branch_id) === myBr)).length,
          rej_cash_transfers: allTrfs.filter(t => t.transfer_type === 'cash' && t.status === 'rejected' && !t.sender_ack_at && Number(t.from_branch_id) === myBr).length,
          in_stock_transfers: allTrfs.filter(t => t.transfer_type === 'stock' && t.status === 'in_transit' && (isAdmin || Number(t.to_branch_id) === myBr)).length,
          rej_stock_transfers: allTrfs.filter(t => t.transfer_type === 'stock' && t.status === 'rejected' && !t.sender_ack_at && Number(t.from_branch_id) === myBr).length
        });
      }
      const cbTrfBody = document.getElementById('cash-transfers-body');
      if (cbTrfBody) {
        const pendingCash = allTrfs.filter(t =>
          t.transfer_type === 'cash' && (
            t.status === 'in_transit' ||
            (t.status === 'rejected' && !t.sender_ack_at && Number(t.from_branch_id) === myBr)
          )
        );
        cbTrfBody.innerHTML = pendingCash.length ? renderTrf(pendingCash, true) : `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد تحويلات نقدية بالطريق</td></tr>`;
      }
      const stTrfBody = document.getElementById('stock-transfers-body');
      if (stTrfBody) {
        const allStock = (state.transfers || []).filter(t => t.transfer_type === 'stock');
        const hiddenCnt = allStock.filter(t => t.status === 'rejected' && hiddenSet.has(Number(t.id))).length;
        const toggleBtn = document.getElementById('btn-toggle-hidden-trf');
        if (toggleBtn) {
          toggleBtn.classList.toggle('hidden', hiddenCnt === 0);
          toggleBtn.innerHTML = showHiddenRejectedTransfers
            ? `${uiIcon('eye-off')} إخفاء المرفوضات المؤرشفة (${hiddenCnt})`
            : `${uiIcon('eye')} المرفوضات المخفية (${hiddenCnt})`;
        }
        const visibleStock = showHiddenRejectedTransfers
          ? allStock
          : allStock.filter(t => !(t.status === 'rejected' && hiddenSet.has(Number(t.id))));
        stTrfBody.innerHTML = renderTrf(visibleStock, false);
      }
    }

    function renderBranchesAndUsersTables() {
      const renderBrRow = (b) => {
        const syp = state.cashboxes.find(c => c.branch_id === b.id && c.currency === 'SYP')?.balance || 0;
        const usd = state.cashboxes.find(c => c.branch_id === b.id && c.currency === 'USD')?.balance || 0;
        const prof = state.profiles.find(p => p.branch_id === b.id && (p.role === 'branch' || p.role === 'purchasing'));
        const isAct = (b.is_active !== false) && (prof ? (prof.is_active !== false) : true);
        const pwdPendingBadge = prof?.must_change_password === true ? ' <span class="badge badge-warning">⏳ رمز مؤقت</span>' : '';
        const userBadge = prof
          ? `<div class="td-stack-inline"><span class="num text-xs" style="font-weight:700;">${escapeHtmlText(prof.username)}</span>${isAct ? '<span class="badge badge-success">فعّال</span>' : '<span class="badge badge-danger">موقوف</span>'}${pwdPendingBadge}</div>`
          : (b.branch_type === 'hq' ? 'المحاسب الرئيسي' : '—');
        const resetPassBtn = prof
          ? `<button type="button" class="btn-warning btn-sm" data-label="${escapeHtmlText(b.name)}" data-user="${escapeHtmlText(prof.username || '')}" onclick="adminResetUserPassword('${prof.id}', this.dataset.label, this.dataset.user)" title="إعادة تعيين كلمة المرور برمز مؤقت">${uiIcon('key')} تعيين</button>`
          : '';
        const toggleBtn = prof
          ? `<button type="button" class="${isAct ? 'btn-danger' : 'btn-success'} btn-sm" data-label="${escapeHtmlText(b.name)}" onclick="quickToggleUserActive('${prof.id}', ${!isAct}, this.dataset.label)">${isAct ? `${uiIcon('pause')} إيقاف` : `${uiIcon('play')} تفعيل`}</button>`
          : '';
        const phoneSub = (b.phone || '').trim() ? `<div class="td-phone-line">📞 ${escapeHtmlText(b.phone)}</div>` : '';
        const mainWhBadge = (b.branch_type === 'branch' && b.can_view_all_stock === true) ? '<span class="badge badge-info">👁️ مستودع رئيسي</span>' : '';
        const brCellHtml = `<div class="td-stack"><div class="td-stack-inline">${renderBranchBadge(b.id, b.name)}${b.branch_type === 'hq' ? '<span class="badge badge-info">مركزي</span>' : ''}${mainWhBadge}</div>${phoneSub}</div>`;
        return `<tr class="tr-br-accent ${getBranchColorClass(b.id)}" style="${!isAct ? 'background:#fef2f2;opacity:0.88;' : ''}"><td class="num text-xs text-muted">${b.code}</td><td class="font-bold">${brCellHtml}</td><td>${userBadge}</td><td class="num font-bold">${fmt(syp, 0)} SYP</td><td class="num font-bold">$${fmt(usd, 3)} USD</td><td class="tbl-actions-cell"><div class="tbl-actions-row"><button type="button" class="btn-outline btn-sm" onclick="openEditBranch(${b.id})">${uiIcon('edit')} تعديل</button>${resetPassBtn}${toggleBtn}</div></td></tr>`;
      };
      const hqBr = state.branches.find(b => b.branch_type === 'hq');
      if (hqBr) {
        const hqSyp = state.cashboxes.find(c => c.branch_id === hqBr.id && c.currency === 'SYP')?.balance || 0;
        const hqUsd = state.cashboxes.find(c => c.branch_id === hqBr.id && c.currency === 'USD')?.balance || 0;
        const elS = document.getElementById('hq-sum-syp'); if (elS) elS.textContent = `${fmt(hqSyp, 0)} SYP`;
        const elU = document.getElementById('hq-sum-usd'); if (elU) elU.textContent = `$${fmt(hqUsd, 3)} USD`;
      }
      const brBody = document.getElementById('branches-list-body');
      if (brBody) brBody.innerHTML = state.branches.filter(b => b.branch_type === 'branch').map(renderBrRow).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا توجد فروع مسجّلة</td></tr>`;
      const purBody = document.getElementById('purchasing-list-body');
      if (purBody) purBody.innerHTML = state.branches.filter(b => b.branch_type === 'purchasing').map(renderBrRow).join('') || `<tr><td colspan="6" class="text-muted" style="text-align:center;">لا يوجد مستخدمو مشتريات</td></tr>`;
      const ownBody = document.getElementById('owners-list-body');
      if (ownBody) {
        const owners = (state.profiles || []).filter(p => p.role === 'owner');
        ownBody.innerHTML = owners.map(p => `
          <tr>
            <td class="font-bold">👑 ${escapeHtmlText(p.full_name || p.username)}</td>
            <td><div class="td-stack-inline"><span class="num text-xs" style="font-weight:700;">${escapeHtmlText(p.username)}</span>${p.must_change_password === true ? '<span class="badge badge-warning">⏳ رمز مؤقت</span>' : ''}</div></td>
            <td>${p.is_active ? '<span class="badge badge-success">فعّال</span>' : '<span class="badge badge-danger">موقوف</span>'}</td>
            <td class="tbl-actions-cell"><div class="tbl-actions-row"><button type="button" class="btn-outline btn-sm" onclick="openEditOwner('${p.id}')">${uiIcon('edit')} تعديل</button><button type="button" class="btn-warning btn-sm" data-label="${escapeHtmlText(p.full_name || p.username)}" data-user="${escapeHtmlText(p.username || '')}" onclick="adminResetUserPassword('${p.id}', this.dataset.label, this.dataset.user)" title="إعادة تعيين كلمة المرور برمز مؤقت">${uiIcon('key')} تعيين</button><button type="button" class="${p.is_active ? 'btn-danger' : 'btn-success'} btn-sm" data-label="${escapeHtmlText(p.full_name || p.username)}" onclick="quickToggleUserActive('${p.id}', ${!p.is_active}, this.dataset.label)">${p.is_active ? `${uiIcon('pause')} إيقاف` : `${uiIcon('play')} تفعيل`}</button></div></td>
          </tr>`).join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لا يوجد حسابات لصاحب العمل بعد</td></tr>`;
      }
    }

    function renderCategoriesAndUnitsTables() {
      const catCounts = new Map();
      const unitCounts = new Map();
      for (const it of (state.items || [])) {
        if (it.category_id) catCounts.set(Number(it.category_id), (catCounts.get(Number(it.category_id)) || 0) + 1);
        if (it.unit_id) unitCounts.set(Number(it.unit_id), (unitCounts.get(Number(it.unit_id)) || 0) + 1);
        if (it.major_unit_id && Number(it.major_unit_id) !== Number(it.unit_id)) unitCounts.set(Number(it.major_unit_id), (unitCounts.get(Number(it.major_unit_id)) || 0) + 1);
      }
      const catBody = document.getElementById('categories-table-body');
      if (catBody) {
        catBody.innerHTML = state.categories.map((c, i) => {
          const usedCnt = catCounts.get(Number(c.id)) || 0;
          const delBtn = usedCnt === 0 ? `<button type="button" class="btn-danger btn-sm" onclick="deleteCategory(${c.id})">${uiIcon('trash')} حذف</button>` : '';
          return `<tr>
            <td class="num font-bold">${i + 1}</td>
            <td class="font-bold">${escapeHtmlText(c.name)}</td>
            <td><span class="badge ${usedCnt > 0 ? 'badge-info' : 'badge-gray'} num">${usedCnt} مادة</span></td>
            <td><div class="flex gap-1 flex-wrap"><button type="button" class="btn-outline btn-sm" onclick="editCategory(${c.id})">${uiIcon('edit')} تعديل</button>${delBtn}</div></td>
          </tr>`;
        }).join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لا توجد أصناف</td></tr>`;
      }
      const unitBody = document.getElementById('units-table-body');
      if (unitBody) {
        unitBody.innerHTML = state.units.map((u, i) => {
          const usedCnt = unitCounts.get(Number(u.id)) || 0;
          const delBtn = usedCnt === 0 ? `<button type="button" class="btn-danger btn-sm" onclick="deleteUnit(${u.id})">${uiIcon('trash')} حذف</button>` : '';
          return `<tr>
            <td class="num font-bold">${i + 1}</td>
            <td class="font-bold">${escapeHtmlText(u.name)}</td>
            <td><span class="badge ${usedCnt > 0 ? 'badge-info' : 'badge-gray'} num">${usedCnt} مادة</span></td>
            <td><div class="flex gap-1 flex-wrap"><button type="button" class="btn-outline btn-sm" onclick="editUnit(${u.id})">${uiIcon('edit')} تعديل</button>${delBtn}</div></td>
          </tr>`;
        }).join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لا توجد وحدات</td></tr>`;
      }
    }

    let activePreviewStockAdjId = null;

    function renderStockAdjustmentPdfDoc(adjObj, lines, opts = {}) {
      const isLoading = opts.loading === true;
      const isDraft = opts.isDraft === true;
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const impactLabels = {
        capital: 'رأس المال (رصيد افتتاحي أول المدة)',
        expense: 'مصاريف / فروقات جرد',
        revenue: 'إيرادات / زيادات جرد'
      };
      const adjTypeLbl = adjObj.adj_type === 'in' ? 'إدخال / زيادة مخزنية (+)' : 'إخراج / عجز مخزني (-)';
      const impactLbl = impactLabels[adjObj.impact_target] || (adjObj.impact_target || '—');
      const showAdjStatus = isDraft || adjObj.status !== 'posted';
      const statusLbl = isDraft ? 'مسودة (قبل الترحيل)' : 'ملغاة عكسياً';
      const branchName = getBranchName(adjObj.branch_id);
      const docNo = adjObj.doc_no || (isDraft ? 'مسودة' : `#${adjObj.id}`);

      const totalQty = (lines || []).reduce((s, r) => s + Number(r.qty || 0), 0);
      const linesTotalUsd = (lines || []).reduce((s, r) => s + Number(r.total_cost_usd || (Number(r.qty || 0) * Number(r.unit_cost_usd || 0))), 0);
      const totalUsd = Number(adjObj.total_cost_usd || linesTotalUsd || 0);
      const eqSyp = roundSyp(totalUsd * rate);

      const rowsHtml = isLoading
        ? `<tr><td colspan="7" class="center" style="padding:18px;color:#4b6b66;font-weight:700;">جاري تحميل بنود التسوية المخزنية...</td></tr>`
        : ((lines || []).map((r, idx) => {
            const it = state.items.find(x => Number(x.id) === Number(r.item_id));
            const name = r.name || it?.name || getItemName(r.item_id);
            const catName = it ? (getCategoryNameById(it.category_id) || '—') : '—';
            const unitName = it ? (getUnitName(it.unit_id) || '—') : '—';
            const qty = Number(r.qty || 0);
            const unitCost = Number(r.unit_cost_usd || 0);
            const rowTot = Number(r.total_cost_usd != null ? r.total_cost_usd : (qty * unitCost));
            return `
              <tr>
                <td class="center num">${idx + 1}</td>
                <td class="bold" style="text-align:right;">${escapeHtmlText(name)}</td>
                <td>${escapeHtmlText(catName)}</td>
                <td>${escapeHtmlText(unitName)}</td>
                <td class="num">${fmt(qty, 4)}</td>
                <td class="num">$${fmt(unitCost, 4)}</td>
                <td class="num bold">$${fmt(rowTot, 3)}</td>
              </tr>`;
          }).join('') || `<tr><td colspan="7" class="center">لا توجد بنود مسجّلة لهذه التسوية</td></tr>`);

      const metaItems = [
        { label: 'رقم المستند', value: docNo },
        { label: 'التاريخ والوقت', value: formatDocDateTime(adjObj.doc_date || getLocalIsoDate(new Date().toISOString()), adjObj.created_at, { html: false }) },
        { label: 'المستودع', value: branchName },
        { label: 'نوع الحركة', value: adjTypeLbl },
        { label: 'الحساب المقابل', value: impactLbl },
        ...(showAdjStatus ? [{ label: 'الحالة', value: statusLbl }] : [])
      ];

      const summaryBoxes = [
        { label: 'عدد المواد', value: isLoading ? '...' : fmt((lines || []).length, 0), isNum: true },
        { label: 'إجمالي الكميات', value: isLoading ? '...' : fmt(totalQty, 3), isNum: true },
        { label: 'إجمالي القيمة ($ USD)', value: `$${fmt(totalUsd, 3)}`, isNum: true, accent: true },
        { label: `المعادل بالليرة (${fmt(rate, 0)})`, value: fmtSypText(eqSyp, 0) }
      ];

      const footerParts = [];
      if (adjObj.reason) footerParts.push(`السبب / البيان: ${adjObj.reason}`);
      if (adjObj.void_reason) footerParts.push(`سبب الإلغاء العكسي: ${adjObj.void_reason}`);

      openStyledPrintPdf({
        reportTitle: adjObj.impact_target === 'capital'
          ? `سند رصيد افتتاحي مخزني — ${docNo}`
          : `سند تسوية مخزنية — ${docNo}`,
        branchId: adjObj.branch_id ? Number(adjObj.branch_id) : null,
        metaItems,
        summaryBoxes,
        headers: ['#', 'المادة', 'الصنف', 'الوحدة', 'الكمية', 'تكلفة الوحدة ($)', 'الإجمالي ($)'],
        rowsHtml,
        footerNote: footerParts.join(' • '),
        showSignatures: true,
        skipPush: opts.skipPush === true,
        skipWarmCapture: isLoading
      });
    }

    async function previewDraftStockAdjustmentPdf() {
      if (!adjLines.length && Number(document.getElementById('adj-qty')?.value || 0) > 0) {
        const added = await addAdjustmentLine();
        if (!added) return;
      }
      if (!adjLines.length) {
        toast('أضف مادة واحدة على الأقل لمعاينة التسوية', 'error');
        return;
      }
      const branchId = Number(document.getElementById('adj-branch')?.value || 0);
      const adjObj = {
        doc_no: 'مسودة تسوية',
        doc_date: (document.getElementById('adj-date')?.value || '').trim() || getLocalIsoDate(new Date().toISOString()),
        branch_id: branchId,
        adj_type: document.getElementById('adj-type')?.value || 'in',
        impact_target: document.getElementById('adj-impact')?.value || 'capital',
        reason: (document.getElementById('adj-reason')?.value || '').trim() || 'معاينة قبل الترحيل',
        status: 'draft',
        total_cost_usd: adjLines.reduce((s, l) => s + (Number(l.qty || 0) * Number(l.cost_usd || 0)), 0)
      };
      const lines = adjLines.map(l => ({
        item_id: l.item_id,
        name: l.name,
        qty: Number(l.qty || 0),
        unit_cost_usd: Number(l.cost_usd || 0),
        total_cost_usd: Number(l.qty || 0) * Number(l.cost_usd || 0)
      }));
      activePreviewStockAdjId = null;
      renderStockAdjustmentPdfDoc(adjObj, lines, { isDraft: true });
    }

    async function openStockAdjustmentPreview(adjId) {
      const adj = (state.stockAdjustments || []).find(x => Number(x.id) === Number(adjId));
      if (!adj) return;
      activePreviewStockAdjId = Number(adj.id);
      renderStockAdjustmentPdfDoc(adj, [], { loading: true });

      const { data, error } = await sb
        .from('stock_adjustment_items')
        .select('id, adjustment_id, item_id, qty, unit_cost_usd, total_cost_usd')
        .eq('adjustment_id', adj.id)
        .order('id');

      if (activePreviewStockAdjId !== Number(adj.id)) return;
      if (error) {
        toast('خطأ في تحميل بنود التسوية: ' + error.message, 'error');
        renderStockAdjustmentPdfDoc(adj, [], { loading: false, skipPush: true });
        return;
      }
      renderStockAdjustmentPdfDoc(adj, data || [], { loading: false, skipPush: true });
    }

    function renderStockAdjustmentsTable() {
      const adjBody = document.getElementById('stock-adj-list-body');
      if (!adjBody) return;
      const isAdmin = userProfile.role === 'admin';
      adjBody.innerHTML = (state.stockAdjustments || []).map(a => {
        const canRev = isAdmin && a.status === 'posted';
        return `
          <tr class="tr-br-accent ${getBranchColorClass(a.branch_id)}" style="cursor:pointer;${a.status !== 'posted' ? 'opacity:0.68;' : ''}" onclick="openStockAdjustmentPreview(${a.id})">
            <td class="num font-bold">${escapeHtmlText(a.doc_no)}</td>
            <td class="text-xs num">${formatDocDateTime(a.doc_date, a.created_at)}</td>
            <td>${renderBranchBadge(a.branch_id)}</td>
            <td>${a.adj_type === 'in' ? '<span class="badge badge-success">إدخال (+)</span>' : '<span class="badge badge-danger">إخراج (-)</span>'}</td>
            <td class="num font-bold">$${fmt(a.total_cost_usd, 3)}</td>
            <td class="text-xs">${escapeHtmlText(a.reason)}${a.void_reason ? ' (إلغاء: ' + escapeHtmlText(a.void_reason) + ')' : ''}</td>
            <td>${a.status === 'posted' ? '<span class="badge badge-success">مرحّلة</span>' : '<span class="badge badge-danger">ملغاة عكسياً</span>'}</td>
            <td>
              <div class="flex items-center gap-1 flex-wrap" style="justify-content:flex-end;">
                <button type="button" class="btn-outline btn-sm" onclick="event.stopPropagation();openStockAdjustmentPreview(${a.id})">${uiIcon('eye')} معاينة</button>
                ${canRev ? `<button type="button" class="btn-danger btn-sm" onclick="event.stopPropagation();reverseStockAdjustment(${a.id}, '${escapeHtmlText(a.doc_no)}')">${uiIcon('undo')} إلغاء عكسي</button>` : ''}
              </div>
            </td>
          </tr>`;
      }).join('') || `<tr><td colspan="8" class="text-muted" style="text-align:center;">لا توجد تسويات مخزنية مسجلة</td></tr>`;
    }

    function renderAllTables(forceAll = false) {
      if (forceAll || (isPanelVisible('sec-warehouse') && isPanelVisible('wh-mfg'))) renderMfgOrdersTable();
      if (forceAll || (isPanelVisible('sec-cashbox') && isPanelVisible('cb-transfers')) || (isPanelVisible('sec-warehouse') && isPanelVisible('wh-transfer'))) renderTransfersTables();
      if (forceAll || (isPanelVisible('sec-cards') && isPanelVisible('card-sub-items-list'))) renderCardsItemsCatalog();
      if (forceAll || (isPanelVisible('sec-cards') && (isPanelVisible('card-sub-categories') || isPanelVisible('card-sub-units')))) renderCategoriesAndUnitsTables();
      if (forceAll || (isPanelVisible('sec-parties') && isPanelVisible('parties-list-panel'))) renderPartiesTable();
      if (forceAll || isPanelVisible('sec-branches')) renderBranchesAndUsersTables();
      if (forceAll || (isPanelVisible('sec-warehouse') && isPanelVisible('wh-adjust'))) renderStockAdjustmentsTable();
      if (forceAll || (isPanelVisible('sec-reports') && isPanelVisible('rep-panel-accounts'))) renderAccountsTreeTable();
    }

    document.addEventListener('focusin', (e) => {
      const el = e.target;
      if (!el || el.tagName !== 'INPUT' || el.readOnly) return;
      if ((el.type === 'number' || el.inputMode === 'decimal') && ['0', '0.00', '0.0000'].includes(String(el.value || '').trim())) el.value = '';
    });

    // =========================================================================
    // OWNER ROLE: PERMISSIONS, MANAGEMENT, EXECUTIVE REPORTS & PRICE LISTS
    // =========================================================================

    function getOwnerPermissions() {
      const raw = state.settings?.owner_permissions;
      if (!raw || typeof raw !== 'object') return { ...DEFAULT_OWNER_PERMS };
      return {
        exec_summary: raw.exec_summary !== false,
        show_profit: raw.show_profit !== false,
        show_purchases: raw.show_purchases !== false,
        wholesale_list: raw.wholesale_list !== false,
        branch_prices: raw.branch_prices !== false,
        price_audit: raw.price_audit !== false,
        liquidity: raw.liquidity !== false,
        low_stock: raw.low_stock !== false
      };
    }

    function populateOwnerPermissionCheckboxes() {
      const p = getOwnerPermissions();
      Object.keys(DEFAULT_OWNER_PERMS).forEach(k => {
        const el = document.getElementById('operm-' + k);
        if (el) el.checked = p[k] !== false;
      });
    }

    function applyOwnerPermissionsUI() {
      if (userProfile?.role !== 'owner') return;
      const p = getOwnerPermissions();
      const canFin = p.exec_summary || p.liquidity;
      document.getElementById('own-tile-exec')?.classList.toggle('hidden', !canFin);
      document.getElementById('own-tile-liquidity')?.classList.toggle('hidden', !canFin);
      document.getElementById('own-tile-price-audit')?.classList.toggle('hidden', !p.price_audit);
      document.getElementById('own-tile-low-stock')?.classList.toggle('hidden', !p.low_stock);

      document.getElementById('bnav-own-exec')?.classList.toggle('hidden', !canFin);
      document.getElementById('bnav-own-liquidity')?.classList.toggle('hidden', !canFin);
      document.getElementById('bnav-own-audit')?.classList.toggle('hidden', !p.price_audit);
      document.getElementById('bnav-own-low')?.classList.toggle('hidden', !p.low_stock);

      // Hide cashbox totals in top header if liquidity report is disabled
      document.getElementById('hdr-card-syp')?.classList.toggle('hidden', !p.liquidity);
      document.getElementById('hdr-card-usd')?.classList.toggle('hidden', !p.liquidity);
      const strip = document.getElementById('hdr-stats-strip');
      if (strip) strip.style.gridTemplateColumns = p.liquidity ? 'repeat(3, 1fr)' : '1fr';
    }

    function getFilteredOwnerCashboxes(d) {
      const raw = Array.isArray(d?.cashboxes) ? d.cashboxes : [];
      const isOwner = userProfile?.role === 'owner';
      const list = isOwner ? raw.filter(c => c.branch_type !== 'hq') : raw;
      const rate = Math.max(1, Number(d?.exchange_rate || state.settings?.exchange_rate || 15000));
      const totalSyp = list.reduce((s, c) => s + Number(c.syp_balance || 0), 0);
      const totalUsd = list.reduce((s, c) => s + Number(c.usd_balance || 0), 0);
      const totalUsdEquiv = totalUsd + (totalSyp / rate);
      return { list, totalSyp, totalUsd, totalUsdEquiv, rate };
    }

    async function refreshOwnerHeaderCash() {
      if (userProfile?.role !== 'owner') return;
      const p = getOwnerPermissions();
      if (!p.liquidity) return;
      const { data, error } = await sb.rpc('rpc_get_owner_liquidity');
      if (!error && data) {
        cachedOwnerLiquidity = data;
        const cb = getFilteredOwnerCashboxes(data);
        document.getElementById('hdr-cash-syp').innerHTML = fmtSypHtml(cb.totalSyp, 0);
        document.getElementById('hdr-cash-usd').innerHTML = fmtUsdHtml(cb.totalUsd, 3);
      }
    }

    function openOwnerReport(panelId, titleText, skipPush = false) {
      const isOwner = userProfile?.role === 'owner';
      const isAdmin = userProfile?.role === 'admin';
      const isPurch = userProfile?.role === 'purchasing';
      const isPriceListPanel = (panelId === 'own-panel-wholesale' || panelId === 'own-panel-branch-prices' || panelId === 'own-panel-major-units');
      if (isPriceListPanel && !isAdmin && !isPurch) return;
      if (!isPriceListPanel && !isOwner && !isAdmin) return;
      if (isOwner) {
        const p = getOwnerPermissions();
        const permMap = {
          'own-panel-exec': (p.exec_summary || p.liquidity),
          'own-panel-price-audit': p.price_audit,
          'own-panel-liquidity': (p.liquidity || p.exec_summary)
        };
        if (permMap[panelId] === false) {
          toast('هذا التقرير غير مفعّل لحسابك حالياً — راجع المحاسب الرئيسي', 'error');
          return;
        }
      }

      document.getElementById('home-dashboard').classList.add('hidden');
      document.querySelectorAll('.sec-panel').forEach(el => el.classList.add('hidden'));
      document.getElementById('sub-screen-bar').classList.remove('hidden');
      document.getElementById('sub-screen-title').textContent = titleText;
      document.getElementById('sec-owner').classList.remove('hidden');
      document.querySelectorAll('#sec-owner .own-sub-panel').forEach(el => el.classList.add('hidden'));
      document.getElementById(panelId)?.classList.remove('hidden');

      if (isAdmin) {
        if (isPriceListPanel) {
          setSubScreenParent('التسعير والنشرات', () => openSection('sec-pricing-hub', 'التسعير والنشرات', true));
          setActiveBottomNav('warehouses');
        } else if (panelId === 'own-panel-price-audit') {
          setSubScreenParent('التقارير', () => openAdminReportsCategoryDirect('reports', true));
          setActiveBottomNav('reports');
        } else {
          setSubScreenParent(null, null);
        }
      } else if (isPurch) {
        setSubScreenParent('التسعير والنشرات', () => openSection('sec-pricing-hub', 'التسعير والنشرات', true));
        setActiveBottomNav('pricing');
      } else {
        setSubScreenParent(null, null);
        const navMap = {
          'own-panel-exec': 'exec',
          'own-panel-liquidity': 'liquidity',
          'own-panel-price-audit': 'audit'
        };
        setActiveBottomNav(navMap[panelId] || 'home');
      }

      if (panelId === 'own-panel-exec') fetchOwnerFinancialCockpit();
      else if (panelId === 'own-panel-wholesale') renderWholesalePriceList();
      else if (panelId === 'own-panel-branch-prices') renderBranchPriceList();
      else if (panelId === 'own-panel-major-units') renderMajorUnitPriceList();
      else if (panelId === 'own-panel-price-audit') backToAuditHubMenu(true);
      else if (panelId === 'own-panel-liquidity') fetchOwnerDistAndBranches();

      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(panelId);
    }

    function openOwnerLowStock() {
      if (userProfile?.role === 'owner' && !getOwnerPermissions().low_stock) {
        toast('تقرير المواد المنخفضة غير مفعّل لحسابك حالياً', 'error');
        return;
      }
      openSection('sec-warehouse', 'النواقص والمواد المنخفضة', true);
      openWarehouseSubPanel('wh-low-stock', 'تقرير المواد المنخفضة');
      if (userProfile?.role === 'owner') setActiveBottomNav('low');
    }

    // --- Admin Owner Account Management ---
    async function createOwnerUser() {
      const fullName = document.getElementById('owner-fullname').value.trim();
      const username = document.getElementById('owner-username').value.trim();
      const password = document.getElementById('owner-password').value.trim();
      if (!fullName || !username || password.length < 6) {
        toast('أدخل اسم صاحب العمل واسم المستخدم وكلمة مرور (6 أحرف على الأقل)', 'error');
        return;
      }
      const btn = document.getElementById('btn-create-owner-user');
      btn.disabled = true; btn.textContent = 'جاري إنشاء الحساب...';
      try {
        const { error } = await sb.rpc('rpc_create_owner_user', {
          p_full_name: fullName, p_username: username, p_password: password
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast(`تم إنشاء حساب صاحب العمل "${fullName}" بنجاح (قراءة وتقارير فقط)!`, 'success');
        ['owner-fullname', 'owner-username', 'owner-password'].forEach(id => { document.getElementById(id).value = ''; });
        await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false; btn.innerHTML = `${uiIcon('crown')} إنشاء حساب صاحب العمل (قراءة فقط)`;
      }
    }

    function openEditOwner(userId) {
      const p = (state.profiles || []).find(x => x.id === userId && x.role === 'owner');
      if (!p) return;
      document.getElementById('edit-owner-id').value = p.id;
      document.getElementById('edit-owner-fullname').value = p.full_name || '';
      document.getElementById('edit-owner-username').value = p.username || '';
      document.getElementById('edit-owner-active').value = p.is_active ? 'true' : 'false';
      document.getElementById('edit-owner-card').classList.remove('hidden');
      document.getElementById('edit-owner-card').scrollIntoView({ behavior: 'smooth' });
    }
    function closeEditOwner() { document.getElementById('edit-owner-card')?.classList.add('hidden'); }

    async function submitEditOwner() {
      const id = document.getElementById('edit-owner-id').value;
      const fullName = document.getElementById('edit-owner-fullname').value.trim();
      const username = document.getElementById('edit-owner-username').value.trim();
      const isActive = document.getElementById('edit-owner-active').value === 'true';
      if (!id || !fullName || !username) { toast('أدخل الاسم واسم المستخدم', 'error'); return; }
      const btn = document.getElementById('btn-update-owner');
      btn.disabled = true;
      try {
        const { error } = await sb.rpc('rpc_admin_update_owner_user', {
          p_user_id: id, p_full_name: fullName, p_username: username,
          p_password: null, p_is_active: isActive
        });
        if (error) { toast('خطأ: ' + error.message, 'error'); return; }
        toast('تم تحديث حساب صاحب العمل بنجاح!', 'success');
        closeEditOwner();
        await refreshAllData();
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    async function saveOwnerPermissions() {
      const perms = {};
      Object.keys(DEFAULT_OWNER_PERMS).forEach(k => {
        const el = document.getElementById('operm-' + k);
        perms[k] = el ? el.checked : false;
      });
      const btn = document.getElementById('btn-save-owner-perms');
      btn.disabled = true;
      perms.hide_usd_stmt_branding = isHideUsdStmtBrandingEnabled();
      try {
        const { data, error } = await sb.rpc('rpc_update_owner_permissions', { p_permissions: perms });
        if (error) { toast('خطأ في حفظ الصلاحيات: ' + error.message, 'error'); return; }
        if (state.settings) state.settings.owner_permissions = data || perms;
        toast('تم حفظ صلاحيات تقارير صاحب العمل بنجاح ✓', 'success');
      } catch (err) {
        toast('حدث خطأ في الاتصال: ' + (err?.message || err), 'error');
      } finally {
        btn.disabled = false;
      }
    }

    // --- 1) Owner Financial Cockpit (الموقف المالي — 8 Tone-on-Tone Cards in 2 Sections) ---
    function setOwnerCockpitRange(mode) {
      const now = new Date();
      const today = getLocalIsoDate(now.toISOString());
      const fromEl = document.getElementById('own-exec-from');
      const toEl = document.getElementById('own-exec-to');
      if (mode === 'year') { fromEl.value = today.slice(0, 5) + '01-01'; toEl.value = today; }
      else { const r = getDateRangePreset(mode); fromEl.value = r.from; toEl.value = r.to; }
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

      // Cards 2, 3, 4: Liquidity & Balances
      const showLiq = d.show_liquidity !== false;
      document.getElementById('ck-card-cash')?.classList.toggle('hidden', !showLiq);
      document.getElementById('ck-card-cust')?.classList.toggle('hidden', !showLiq);
      document.getElementById('ck-card-supp')?.classList.toggle('hidden', !showLiq);
      if (showLiq) {
        document.getElementById('ck-cb-cnt').textContent = fmt(d.cashboxes_count || 0, 0);
        document.getElementById('ck-cash-syp').textContent = fmt(d.cash_syp || 0, 0);
        document.getElementById('ck-cash-usd').innerHTML = fmtUsdHtml(d.cash_usd || 0, 3);
        document.getElementById('ck-cash-eq').innerHTML = fmtUsdHtml(d.cash_usd_equiv || 0, 3);

        document.getElementById('ck-cust-cnt').textContent = fmt(d.customers_count || 0, 0);
        document.getElementById('ck-cust-syp').textContent = fmt(d.customers_syp || 0, 0);
        document.getElementById('ck-cust-usd').innerHTML = fmtUsdHtml(d.customers_usd || 0, 3);
        document.getElementById('ck-cust-eq').innerHTML = fmtUsdHtml(d.customers_usd_equiv || 0, 3);

        document.getElementById('ck-supp-cnt').textContent = fmt(d.suppliers_count || 0, 0);
        document.getElementById('ck-supp-syp').textContent = fmt(d.suppliers_syp || 0, 0);
        document.getElementById('ck-supp-usd').innerHTML = fmtUsdHtml(d.suppliers_usd || 0, 3);
        document.getElementById('ck-supp-eq').innerHTML = fmtUsdHtml(d.suppliers_usd_equiv || 0, 3);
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
      document.getElementById('ck-sales-eq').innerHTML = fmtUsdHtml(d.net_sales_all_usd || 0, 3);

      // Card 7: Net Purchases
      const showPurch = d.show_purchases !== false && d.net_purch_all_usd !== null;
      document.getElementById('ck-card-purch')?.classList.toggle('hidden', !showPurch);
      if (showPurch) {
        document.getElementById('ck-purch-pill').textContent = isBranchScope ? scopeShort : 'إجمالي الشركة';
        document.getElementById('ck-purch-syp').textContent = fmt(d.net_purch_syp || 0, 0);
        document.getElementById('ck-purch-usd').innerHTML = fmtUsdHtml(d.net_purch_usd || 0, 3);
        document.getElementById('ck-purch-eq').innerHTML = fmtUsdHtml(d.net_purch_all_usd || 0, 3);
      }

      // Card 8: Net Profit / Loss (Dynamic green vs rose styling)
      const showProf = d.show_profit !== false && d.net_profit_usd !== null;
      const profCard = document.getElementById('ck-card-profit');
      profCard?.classList.toggle('hidden', !showProf);
      if (showProf && profCard) {
        const np = Number(d.net_profit_usd || 0);
        const gp = Number(d.gross_profit_usd || 0);
        const npSyp = roundSyp(np * rate);
        const isLoss = np < -0.0005;
        profCard.classList.toggle('liq-loss', isLoss);
        profCard.classList.toggle('liq-cash', !isLoss);
        document.getElementById('ck-prof-title').textContent = isLoss ? '📉 صافي الخسارة' : '📊 صافي الربح';
        document.getElementById('ck-prof-margin-pill').textContent = d.net_margin_pct !== null && d.net_margin_pct !== undefined
          ? `هامش صافي: ${fmt(d.net_margin_pct, 1)}%`
          : '—';
        document.getElementById('ck-prof-usd').innerHTML = fmtUsdHtml(np, 3);
        document.getElementById('ck-prof-syp').textContent = `${npSyp < 0 ? '-' : ''}${fmt(Math.abs(npSyp), 0)}`;
        const gmTxt = d.gross_margin_pct !== null && d.gross_margin_pct !== undefined ? ` (${fmt(d.gross_margin_pct, 1)}%)` : '';
        document.getElementById('ck-gprof-sub').innerHTML = `${fmtUsdHtml(gp, 3)}${gmTxt ? `<span class="curr-u">${escapeHtmlText(gmTxt)}</span>` : ''}`;
      }
    }

    function exportOwnerCockpitPdf() {
      const d = cachedOwnerCockpit;
      if (!d) { toast('لا توجد بيانات للتصدير', 'info'); return; }
      const rate = Math.max(1, Number(d.exchange_rate || state.settings.exchange_rate || 15000));
      const rows = [];

      rows.push({ sec: true, title: 'القسم الأول: الأرصدة التراكمية الآن (لا تتأثر بفلتر التاريخ)' });
      rows.push({
        name: 'رأس المال الأساسي [31xxx] (إجمالي الشركة)',
        syp: `${fmt(d.basic_capital_syp, 0)} ل.س`,
        usd: `$${fmt(d.basic_capital_usd, 3)}`,
        eq: `$${fmt(d.basic_capital_usd, 3)}`
      });
      if (d.show_liquidity !== false) {
        rows.push({
          name: `النقدية بالصناديق (${d.cashboxes_count || 0} صندوق)`,
          syp: `${fmt(d.cash_syp, 0)} ل.س`,
          usd: `$${fmt(d.cash_usd, 3)}`,
          eq: `$${fmt(d.cash_usd_equiv, 3)}`
        });
        rows.push({
          name: `لنا عند الزبائن (${d.customers_count || 0} زبون)`,
          syp: `${fmt(d.customers_syp, 0)} ل.س`,
          usd: `$${fmt(d.customers_usd, 3)}`,
          eq: `$${fmt(d.customers_usd_equiv, 3)}`
        });
        rows.push({
          name: `علينا للموردين (${d.suppliers_count || 0} مورد — الشركة)`,
          syp: `${fmt(d.suppliers_syp, 0)} ل.س`,
          usd: `$${fmt(d.suppliers_usd, 3)}`,
          eq: `$${fmt(d.suppliers_usd_equiv, 3)}`
        });
      }
      rows.push({
        name: `قيمة المخزون بالتكلفة (${d.inventory_items_count || 0} مادة)`,
        syp: `${fmt(d.inventory_syp, 0)} ل.س`,
        usd: `$${fmt(d.inventory_usd, 3)}`,
        eq: `$${fmt(d.inventory_usd, 3)}`
      });

      if (d.show_period !== false) {
        rows.push({ sec: true, title: `القسم الثاني: حركة وأداء الفترة (${d.dateFrom || 'البداية'} ← ${d.dateTo || 'اليوم'})` });
        rows.push({
          name: `صافي المبيعات (${d.sale_count || 0} فاتورة)`,
          syp: `${fmt(d.net_sales_syp, 0)} ل.س`,
          usd: `$${fmt(d.net_sales_usd, 3)}`,
          eq: `$${fmt(d.net_sales_all_usd, 3)}`
        });
        if (d.show_purchases !== false && d.net_purch_all_usd !== null) {
          rows.push({
            name: 'صافي المشتريات',
            syp: `${fmt(d.net_purch_syp, 0)} ل.س`,
            usd: `$${fmt(d.net_purch_usd, 3)}`,
            eq: `$${fmt(d.net_purch_all_usd, 3)}`
          });
        }
        if (d.show_profit !== false && d.net_profit_usd !== null) {
          const np = Number(d.net_profit_usd || 0);
          const npSyp = roundSyp(np * rate);
          rows.push({
            name: np < 0 ? 'صافي الخسارة' : 'صافي الربح',
            syp: `${npSyp < 0 ? '-' : ''}${fmt(Math.abs(npSyp), 0)} ل.س`,
            usd: `${np < 0 ? '-' : ''}$${fmt(Math.abs(np), 3)}`,
            eq: `${np < 0 ? '-' : ''}$${fmt(Math.abs(np), 3)}`
          });
        }
      }

      const rowsHtml = rows.map(r => r.sec
        ? `<tr style="background:#d5ebe4;font-weight:800;"><td colspan="4" class="bold">${escapeHtmlText(r.title)}</td></tr>`
        : `<tr><td class="bold">${escapeHtmlText(r.name)}</td><td class="num bold">${r.syp}</td><td class="num bold">${r.usd}</td><td class="num bold">${r.eq}</td></tr>`
      ).join('');

      openStyledPrintPdf({
        reportTitle: 'تقرير الموقف المالي التنفيذي',
        metaItems: [
          { label: 'النطاق', value: d.scopeName || 'كافة الفروع' },
          { label: 'فترة الحركة', value: `${d.dateFrom || 'البداية'} ← ${d.dateTo || 'اليوم'}` },
          { label: 'سعر الصرف', value: `${fmt(rate, 0)} ل.س` }
        ],
        summaryBoxes: [
          { label: 'رأس المال الأساسي ($)', value: `$${fmt(d.basic_capital_usd, 3)}`, num: true },
          ...(d.show_liquidity !== false ? [{ label: 'إجمالي النقدية ($)', value: `$${fmt(d.cash_usd_equiv, 3)}`, num: true, accent: true }] : []),
          { label: 'قيمة المخزون ($)', value: `$${fmt(d.inventory_usd, 3)}`, num: true },
          ...(d.show_period !== false ? [{ label: 'صافي المبيعات ($)', value: `$${fmt(d.net_sales_all_usd, 3)}`, num: true, accent: true }] : [])
        ],
        headers: ['البند المالي', 'بالليرة السورية (ل.س)', 'بالدولار ($ USD)', 'الإجمالي المعادل ($)'],
        rowsHtml,
        footerNote: 'تقرير الموقف المالي صادر عن ' + getCompanyName()
      });
    }

    // --- 1B) Branches Performance Comparison inside «توزيع الصناديق والفروع» ---
    function setOwnerBranchesRange(mode) {
      const now = new Date();
      const today = getLocalIsoDate(now.toISOString());
      const fromEl = document.getElementById('own-br-from');
      const toEl = document.getElementById('own-br-to');
      if (mode === 'year') { fromEl.value = today.slice(0, 5) + '01-01'; toEl.value = today; }
      else { const r = getDateRangePreset(mode); fromEl.value = r.from; toEl.value = r.to; }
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

    function renderOwnerBranchesComparisonUI() {
      const d = cachedOwnerExecSummary;
      if (!d) return;
      const showProf = d.show_profit !== false && d.net_profit_usd !== null;
      document.getElementById('own-exec-count-lbl').textContent = `${fmt(d.sale_count || 0, 0)} فاتورة بيع`;

      const branches = d.branches || [];
      document.getElementById('own-exec-branches-body').innerHTML = branches.map(b => {
        const ovBadge = Number(b.override_count || 0) > 0
          ? `<span class="badge ${Number(b.price_diff_usd) < 0 ? 'badge-danger' : 'badge-warning'}">${b.override_count} تعديل (${Number(b.price_diff_usd) >= 0 ? '+' : '-'}$${fmt(Math.abs(b.price_diff_usd), 3)})</span>`
          : '<span class="badge badge-success">مطابق ✓</span>';
        const gp = Number(b.gross_profit_usd || 0);
        const np = Number(b.net_profit_usd || 0);
        return `
          <tr class="tr-br-accent ${getBranchColorClass(b.branch_id, b.branch_name)}">
            <td class="font-bold">${renderBranchBadge(b.branch_id, b.branch_name)}</td>
            <td class="num">${fmt(b.sale_count, 0)}</td>
            <td class="font-bold"><span class="num">${fmt(b.net_sales_syp, 0)}</span> ل.س</td>
            <td class="num font-bold">$${fmt(b.net_sales_all_usd, 3)}</td>
            <td class="num own-prof-col">${showProf ? `${gp < 0 ? '-' : ''}$${fmt(Math.abs(gp), 3)}` : '—'}</td>
            <td class="num font-bold own-prof-col" style="color:${np < 0 ? '#b91c1c' : '#15803d'};">${showProf ? `${np < 0 ? '-' : ''}$${fmt(Math.abs(np), 3)}` : '—'}</td>
            <td>${ovBadge}</td>
          </tr>`;
      }).join('') || `<tr><td colspan="7" class="text-muted" style="text-align:center;">لا توجد مبيعات في هذه الفترة</td></tr>`;

      document.querySelectorAll('#own-panel-liquidity .own-prof-col').forEach(el => el.classList.toggle('hidden', !showProf));
    }

    // --- 2 & 3) Clean Full Price Lists (Wholesale & Branch — SYP Only, Grouped by Category & Alphabetical v44) ---
    // =========================================================================
    // v120: CUSTOM PINNED ORDER ENGINE FOR ALL PRICE LISTS (Cloud-Synced)
    // =========================================================================
    let plOrderDraftIds = [];

    function getPriceListPinnedIds() {
      const snap = state.priceListSnapshots?.pinned_order?.snapshot;
      const rawArr = Array.isArray(snap?.item_ids) ? snap.item_ids : [];
      const activeSellable = new Set(
        (state.items || [])
          .filter(it => it.is_active && it.item_type !== 'raw')
          .map(it => Number(it.id))
      );
      const seen = new Set();
      const out = [];
      for (const v of rawArr) {
        const id = Number(v);
        if (!Number.isFinite(id) || id <= 0 || seen.has(id)) continue;
        if (activeSellable.size > 0 && !activeSellable.has(id)) continue;
        seen.add(id);
        out.push(id);
      }
      return out;
    }

    function getPriceListPinnedRankMap() {
      const ids = getPriceListPinnedIds();
      const m = new Map();
      ids.forEach((id, idx) => m.set(id, idx));
      return m;
    }

    function syncPriceListPinnedUI() {
      const cnt = getPriceListPinnedIds().length;
      document.querySelectorAll('.pl-pinned-cnt').forEach(el => {
        el.textContent = fmt(cnt, 0);
      });
      document.querySelectorAll('.pl-order-open-btn').forEach(btn => {
        btn.textContent = cnt > 0 ? `📌 ترتيب النشرة (${cnt})` : '📌 ترتيب النشرة';
      });
      ['own-wh-only-pinned', 'own-bp-only-pinned', 'own-mu-only-pinned'].forEach(chkId => {
        const el = document.getElementById(chkId);
        if (!el) return;
        const lbl = el.closest('.pl-only-pinned-lbl');
        if (cnt === 0 && el.checked) el.checked = false;
        el.disabled = cnt === 0;
        if (lbl) lbl.style.opacity = cnt === 0 ? '0.52' : '1';
      });
    }

    function openPriceListOrderModal() {
      if (!['admin', 'purchasing'].includes(userProfile?.role)) return;
      plOrderDraftIds = getPriceListPinnedIds().slice();
      const catSel = document.getElementById('plo-cat-filter');
      if (catSel) {
        const sortedCats = [...(state.categories || [])].sort((a, b) => arAlphaCompare(a.name, b.name));
        catSel.innerHTML = `<option value="all">كافة الأصناف</option>` +
          sortedCats.map(c => `<option value="${c.id}">${escapeHtmlText(c.name)}</option>`).join('');
      }
      const searchEl = document.getElementById('plo-search');
      if (searchEl) searchEl.value = '';
      renderPriceListOrderModal();
      document.getElementById('pl-order-modal')?.classList.remove('hidden');
      pushNavHistory('pl-order-modal');
    }

    function closePriceListOrderModal() {
      document.getElementById('pl-order-modal')?.classList.add('hidden');
    }

    function renderPriceListOrderAddCandidates() {
      const box = document.getElementById('plo-add-list');
      if (!box) return;
      const q = normalizeSelectSearchText(document.getElementById('plo-search')?.value || '');
      const catVal = document.getElementById('plo-cat-filter')?.value || 'all';
      const catMap = new Map((state.categories || []).map(c => [Number(c.id), c.name]));
      const pinnedSet = new Set(plOrderDraftIds.map(Number));

      const candidates = (state.items || [])
        .filter(it => {
          if (!it.is_active || it.item_type === 'raw') return false;
          if (pinnedSet.has(Number(it.id))) return false;
          if (catVal !== 'all' && String(it.category_id) !== String(catVal)) return false;
          if (q) {
            const catName = catMap.get(Number(it.category_id)) || '';
            if (!normalizeSelectSearchText(`${it.name} ${catName}`).includes(q)) return false;
          }
          return true;
        })
        .sort((a, b) => arAlphaCompare(a.name, b.name));

      if (!candidates.length) {
        box.innerHTML = `<div class="text-xs text-muted" style="text-align:center;padding:12px;">${q ? 'لا توجد مواد غير مثبّتة مطابقة للبحث' : 'جميع المواد في هذا التصنيف مثبّتة بالفعل ✓'}</div>`;
        return;
      }

      const cap = 40;
      const rowsHtml = candidates.slice(0, cap).map(it => {
        const catName = catMap.get(Number(it.category_id)) || 'عام';
        return `<div class="plo-add-row" onclick="addItemToPriceListOrder(${Number(it.id)})">
          <div style="min-width:0;flex:1;">
            <div class="font-bold text-xs" style="color:var(--secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtmlText(it.name)}</div>
            <div style="font-size:11px;color:var(--muted);">${escapeHtmlText(catName)}</div>
          </div>
          <span class="badge badge-success" style="font-size:11px;flex-shrink:0;">+ تثبيت</span>
        </div>`;
      }).join('');
      const more = candidates.length > cap
        ? `<div class="text-xs text-muted" style="text-align:center;padding:6px;">يُعرض أول ${cap} مادة — اكتب في البحث للتضييق</div>`
        : '';
      box.innerHTML = rowsHtml + more;
    }

    function renderPriceListOrderModal() {
      const listEl = document.getElementById('plo-pinned-list');
      const cntBadge = document.getElementById('plo-count-badge');
      const clrBtn = document.getElementById('btn-plo-clear');
      if (cntBadge) cntBadge.textContent = `${fmt(plOrderDraftIds.length, 0)} مادة`;
      if (clrBtn) clrBtn.classList.toggle('hidden', plOrderDraftIds.length === 0);

      renderPriceListOrderAddCandidates();
      if (!listEl) return;

      if (!plOrderDraftIds.length) {
        listEl.innerHTML = `<div class="text-xs text-muted" style="text-align:center;padding:20px 12px;border:1.5px dashed #b7dcd0;border-radius:10px;line-height:1.7;">
          لم تُثبّت أي مادة بعد.<br />اختر موادك الأكثر حركة من القائمة أعلاه وستظهر هنا بالترتيب الذي تحدده في صدارة جميع نشرات الأسعار.
        </div>`;
        return;
      }

      const itemMap = new Map((state.items || []).map(it => [Number(it.id), it]));
      const catMap = new Map((state.categories || []).map(c => [Number(c.id), c.name]));
      const total = plOrderDraftIds.length;

      listEl.innerHTML = plOrderDraftIds.map((id, idx) => {
        const it = itemMap.get(Number(id));
        if (!it) return '';
        const catName = catMap.get(Number(it.category_id)) || 'عام';
        return `<div class="plo-pin-row">
          <button type="button" class="plo-rank-btn num" onclick="jumpPriceListOrderItem(${idx})" title="اضغط لنقل المادة لرقم ترتيب محدد">${idx + 1}</button>
          <div class="plo-pin-info">
            <div class="plo-pin-name">${escapeHtmlText(it.name)}</div>
            <div class="plo-pin-cat">${escapeHtmlText(catName)}</div>
          </div>
          <div class="plo-act-grp">
            <button type="button" class="plo-mv-btn" ${idx === 0 ? 'disabled' : ''} onclick="movePriceListOrderItem(${idx}, -1)" title="رفع للأعلى" aria-label="رفع">▲</button>
            <button type="button" class="plo-mv-btn" ${idx === total - 1 ? 'disabled' : ''} onclick="movePriceListOrderItem(${idx}, 1)" title="إنزال للأسفل" aria-label="إنزال">▼</button>
            <button type="button" class="plo-mv-btn is-del" onclick="removePriceListOrderItem(${idx})" title="إزالة من القائمة المثبّتة" aria-label="حذف">✕</button>
          </div>
        </div>`;
      }).join('');
    }

    function addItemToPriceListOrder(itemId) {
      const id = Number(itemId);
      if (!Number.isFinite(id) || id <= 0 || plOrderDraftIds.includes(id)) return;
      plOrderDraftIds.push(id);
      renderPriceListOrderModal();
      const listEl = document.getElementById('plo-pinned-list');
      if (listEl) listEl.scrollTop = listEl.scrollHeight;
    }

    function movePriceListOrderItem(idx, delta) {
      const target = idx + delta;
      if (idx < 0 || idx >= plOrderDraftIds.length || target < 0 || target >= plOrderDraftIds.length) return;
      const tmp = plOrderDraftIds[idx];
      plOrderDraftIds[idx] = plOrderDraftIds[target];
      plOrderDraftIds[target] = tmp;
      renderPriceListOrderModal();
    }

    async function jumpPriceListOrderItem(idx) {
      if (idx < 0 || idx >= plOrderDraftIds.length) return;
      const it = (state.items || []).find(x => Number(x.id) === Number(plOrderDraftIds[idx]));
      const total = plOrderDraftIds.length;
      const val = await openAppDialog({
        title: 'نقل سريع لترتيب المادة',
        message: `أدخل رقم الترتيب الجديد للمادة «${it?.name || ''}» (من 1 إلى ${total}):`,
        requireInput: true,
        placeholder: `1 - ${total}`,
        okText: 'نقل الآن',
        okClass: 'btn-primary'
      });
      if (!val) return;
      const pos = Math.round(parseFormattedNum(val));
      if (!Number.isFinite(pos) || pos < 1 || pos > total) {
        toast(`يرجى إدخال رقم صحيح بين 1 و ${total}`, 'error');
        return;
      }
      const [item] = plOrderDraftIds.splice(idx, 1);
      plOrderDraftIds.splice(pos - 1, 0, item);
      renderPriceListOrderModal();
    }

    function removePriceListOrderItem(idx) {
      if (idx < 0 || idx >= plOrderDraftIds.length) return;
      plOrderDraftIds.splice(idx, 1);
      renderPriceListOrderModal();
    }

    async function clearPriceListOrderDraft() {
      if (!plOrderDraftIds.length) return;
      const ok = await uiConfirm('هل تريد تفريغ قائمة المواد المثبّتة والعودة للترتيب الأبجدي الكامل؟', 'تفريغ الترتيب المخصّص', 'تفريغ');
      if (!ok) return;
      plOrderDraftIds = [];
      renderPriceListOrderModal();
    }

    async function savePriceListOrderModal() {
      const btn = document.getElementById('btn-save-plo');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري الحفظ...'; }
      try {
        const cleanIds = [];
        const seen = new Set();
        for (const v of plOrderDraftIds) {
          const id = Number(v);
          if (Number.isFinite(id) && id > 0 && !seen.has(id)) {
            seen.add(id);
            cleanIds.push(id);
          }
        }
        const payload = { item_ids: cleanIds };
        const synced = await persistPriceListSnapshot('pinned_order', payload, true);
        syncPriceListPinnedUI();
        closePriceListOrderModal();
        if (!document.getElementById('own-panel-wholesale')?.classList.contains('hidden')) renderWholesalePriceList();
        if (!document.getElementById('own-panel-branch-prices')?.classList.contains('hidden')) renderBranchPriceList();
        if (!document.getElementById('own-panel-major-units')?.classList.contains('hidden')) renderMajorUnitPriceList();
        if (synced) {
          toast(cleanIds.length
            ? `تم حفظ ترتيب (${cleanIds.length}) مادة وتعميمه سحابياً على جميع نشرات الأسعار ✓`
            : 'تم مسح الترتيب المخصّص والعودة للترتيب الأبجدي في جميع النشرات ✓', 'success');
        } else {
          toast('تم الحفظ محلياً على جهازك — نفّذ ملف SQL v120 لمزامنة الترتيب مع كافة الأجهزة', 'info');
        }
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = '💾 حفظ الترتيب لجميع النشرات'; }
      }
    }

    function getGroupedSellableItems(catFilter, searchQ, hideZero, tierForZeroCheck, onlyPinned = false) {
      const catMap = new Map(state.categories.map(c => [Number(c.id), c.name]));
      const unitMap = new Map(state.units.map(u => [Number(u.id), u.name]));
      const q = normalizeSelectSearchText(searchQ || '');
      const pinRank = getPriceListPinnedRankMap();

      const rows = (state.items || []).filter(it => {
        if (!it.is_active || it.item_type === 'raw') return false;
        if (onlyPinned && !pinRank.has(Number(it.id))) return false;
        if (catFilter !== 'all' && String(it.category_id) !== String(catFilter)) return false;
        const catName = catMap.get(Number(it.category_id)) || 'أصناف عامة';
        if (q) {
          const hay = normalizeSelectSearchText(`${it.name} ${catName}`);
          if (!hay.includes(q)) return false;
        }
        const pRet = getItemEffectivePrices(it, 'retail');
        const pWh = getItemEffectivePrices(it, 'wholesale');
        if (hideZero) {
          if (tierForZeroCheck === 'wholesale' && pWh.syp <= 0) return false;
          if (tierForZeroCheck === 'both' && pRet.syp <= 0 && pWh.syp <= 0) return false;
        }
        return true;
      }).map(it => {
        const pRet = getItemEffectivePrices(it, 'retail');
        const pWh = getItemEffectivePrices(it, 'wholesale');
        const ppu = getItemPiecesPerUnit(it);
        const baseU = unitMap.get(Number(it.unit_id)) || '-';
        return {
          id: it.id,
          name: it.name,
          category_name: catMap.get(Number(it.category_id)) || 'أصناف عامة',
          unit_name: ppu > 0 ? `${baseU} / قطعة` : baseU,
          pieces_per_unit: ppu,
          ret_syp: Math.round(Number(pRet.syp || 0)),
          wh_syp: Math.round(Number(pWh.syp || 0))
        };
      });

      const pinnedRows = rows
        .filter(r => pinRank.has(Number(r.id)))
        .sort((a, b) => pinRank.get(Number(a.id)) - pinRank.get(Number(b.id)));
      const restRows = onlyPinned
        ? []
        : rows
            .filter(r => !pinRank.has(Number(r.id)))
            .sort((a, b) => arAlphaCompare(a.category_name, b.category_name) || arAlphaCompare(a.name, b.name));

      const groups = [];
      if (pinnedRows.length > 0) {
        groups.push({ category: '📌 المواد الأكثر حركة (الترتيب المعتمد)', items: pinnedRows, isPinnedGroup: true });
      }
      let curCat = null;
      let curArr = null;
      for (const r of restRows) {
        if (r.category_name !== curCat) {
          curCat = r.category_name;
          curArr = [];
          groups.push({ category: curCat, items: curArr, isPinnedGroup: false });
        }
        curArr.push(r);
      }
      return { totalCount: pinnedRows.length + restRows.length, pinnedCount: pinnedRows.length, groups };
    }

    const PL_SNAP_LOCAL_KEY = 'pos_smart_price_list_snapshots_v60';

    function loadLocalPriceListSnapshotCache() {
      try {
        const raw = localStorage.getItem(PL_SNAP_LOCAL_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        return (parsed && typeof parsed === 'object') ? parsed : {};
      } catch { return {}; }
    }

    function saveLocalPriceListSnapshotCache(mapObj) {
      try { localStorage.setItem(PL_SNAP_LOCAL_KEY, JSON.stringify(mapObj || {})); } catch {}
    }

    function clearLocalPriceListSnapshotCache() {
      try { localStorage.removeItem(PL_SNAP_LOCAL_KEY); } catch {}
      state.priceListSnapshots = {};
    }

    function applyLoadedPriceListSnapshots(resPlSnap) {
      const next = {};
      if (!resPlSnap?.error && Array.isArray(resPlSnap?.data)) {
        resPlSnap.data.forEach(row => {
          if (row && row.list_type) next[row.list_type] = row;
        });
        state.priceListSnapshots = next;
        saveLocalPriceListSnapshotCache(next);
      } else {
        state.priceListSnapshots = loadLocalPriceListSnapshotCache();
      }
      if (typeof syncPriceListPinnedUI === 'function') syncPriceListPinnedUI();
    }

    function comparePriceDirection(curSyp, baseSyp) {
      const c = Math.round(Number(curSyp || 0));
      const b = Math.round(Number(baseSyp || 0));
      if (b <= 0 || c <= 0 || c === b) return 'same';
      return c > b ? 'up' : 'down';
    }

    function parsePriceListSnapEntryRaw(raw) {
      if (raw === undefined || raw === null) return null;
      if (typeof raw === 'number') return { ret: Math.round(raw), wh: Math.round(raw) };
      if (typeof raw === 'object') {
        const ret = Math.round(Number(raw.ret ?? raw.ret_syp ?? raw.sale_syp ?? 0));
        const wh = Math.round(Number(raw.wh ?? raw.wh_syp ?? raw.wholesale_syp ?? ret));
        return { ret, wh };
      }
      return null;
    }

    function getUnifiedPriceListSnapshotOrder() {
      const brRow = state.priceListSnapshots?.branch;
      const whRow = state.priceListSnapshots?.wholesale;
      const brTs = brRow?.saved_at ? new Date(brRow.saved_at).getTime() : 0;
      const whTs = whRow?.saved_at ? new Date(whRow.saved_at).getTime() : 0;
      const brHas = Boolean(brRow?.snapshot && Object.keys(brRow.snapshot).length > 0);
      const whHas = Boolean(whRow?.snapshot && Object.keys(whRow.snapshot).length > 0);
      if (brHas && whHas) {
        return whTs >= brTs ? [whRow, brRow] : [brRow, whRow];
      }
      if (whHas) return [whRow];
      if (brHas) return [brRow];
      return [];
    }

    function getPriceListBaselineEntry(listType, itemId) {
      const key = String(itemId);
      const brEntry = parsePriceListSnapEntryRaw(state.priceListSnapshots?.branch?.snapshot?.[key]);
      const ordered = getUnifiedPriceListSnapshotOrder();
      let unifiedWh = 0;
      for (const row of ordered) {
        const parsed = parsePriceListSnapEntryRaw(row?.snapshot?.[key]);
        if (parsed && parsed.wh > 0) {
          unifiedWh = parsed.wh;
          break;
        }
      }
      const ret = brEntry?.ret || 0;
      const wh = unifiedWh || brEntry?.wh || 0;
      if (ret <= 0 && wh <= 0) return null;
      return { ret, wh };
    }

    function buildCurrentPriceListSnapshotObj(listType) {
      const snap = {};
      (state.items || []).forEach(it => {
        if (!it.is_active || it.item_type === 'raw') return;
        const pRet = Math.round(Number(getItemEffectivePrices(it, 'retail').syp || 0));
        const pWh = Math.round(Number(getItemEffectivePrices(it, 'wholesale').syp || 0));
        snap[String(it.id)] = listType === 'wholesale'
          ? { wh: pWh }
          : { ret: pRet, wh: pWh };
      });
      return snap;
    }

    async function persistPriceListSnapshot(listType, snapshotObj, silent = false) {
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      const savedAt = new Date().toISOString();
      const localRow = { list_type: listType, snapshot: snapshotObj, exchange_rate: rate, saved_at: savedAt };
      state.priceListSnapshots = { ...(state.priceListSnapshots || {}), [listType]: localRow };
      saveLocalPriceListSnapshotCache(state.priceListSnapshots);

      let rpcErr = null;
      try {
        const { data, error } = await sb.rpc('rpc_save_price_list_snapshot', {
          p_list_type: listType,
          p_snapshot: snapshotObj,
          p_exchange_rate: rate
        });
        if (!error) {
          if (data?.saved_at) {
            state.priceListSnapshots[listType].saved_at = data.saved_at;
            saveLocalPriceListSnapshotCache(state.priceListSnapshots);
          }
          return true;
        }
        rpcErr = error;
      } catch (e) { rpcErr = e; }

      try {
        const { error: upErr } = await sb.from('price_list_snapshots').upsert({
          list_type: listType,
          snapshot: snapshotObj,
          exchange_rate: rate,
          saved_at: savedAt,
          saved_by: currentUser?.id || null
        }, { onConflict: 'list_type' });
        if (!upErr) return true;
        if (!silent) toast('تم حفظ المرجع محلياً — يرجى تنفيذ تحديث SQL v60 لمزامنته مع السيرفر والنسخ الاحتياطي', 'info');
      } catch {
        if (!silent && rpcErr) toast('تم حفظ المرجع محلياً فقط', 'info');
      }
      return false;
    }

    async function ensurePriceListBaselinesBeforeEdit(editedItemIds = []) {
      const ids = Array.isArray(editedItemIds) ? editedItemIds.map(Number).filter(Boolean) : [];
      for (const listType of ['branch', 'wholesale']) {
        const curSnap = state.priceListSnapshots?.[listType]?.snapshot;
        const hasSnap = curSnap && typeof curSnap === 'object' && Object.keys(curSnap).length > 0;
        if (!hasSnap) {
          const fresh = buildCurrentPriceListSnapshotObj(listType);
          if (Object.keys(fresh).length > 0) {
            await persistPriceListSnapshot(listType, fresh, true);
          }
        } else if (ids.length > 0) {
          let dirty = false;
          const merged = { ...curSnap };
          for (const id of ids) {
            const key = String(id);
            if (merged[key] !== undefined && merged[key] !== null) continue;
            const it = (state.items || []).find(x => Number(x.id) === id);
            if (!it || it.item_type === 'raw') continue;
            const pRet = Math.round(Number(getItemEffectivePrices(it, 'retail').syp || 0));
            const pWh = Math.round(Number(getItemEffectivePrices(it, 'wholesale').syp || 0));
            merged[key] = listType === 'wholesale' ? { wh: pWh } : { ret: pRet, wh: pWh };
            dirty = true;
          }
          if (dirty) await persistPriceListSnapshot(listType, merged, true);
        }
      }
    }

    async function approvePriceListBaseline(listType) {
      const ok = await uiConfirm(
        'سيتم اعتماد الأسعار الحالية كمرجع موحّد لنشرة الجملة ونشرة نقاط البيع معاً وتصفير الأسهم الحالية، لضمان تطابق النشرتين 100% عند التعديلات القادمة.',
        'اعتماد مرجع موحّد للنشرتين',
        '📌 اعتماد الآن'
      );
      if (!ok) return;
      const btnWh = document.getElementById('btn-wh-approve-snap');
      const btnBp = document.getElementById('btn-bp-approve-snap');
      if (btnWh) btnWh.disabled = true;
      if (btnBp) btnBp.disabled = true;
      try {
        const snapBranch = buildCurrentPriceListSnapshotObj('branch');
        const snapWh = buildCurrentPriceListSnapshotObj('wholesale');
        const [s1, s2] = await Promise.all([
          persistPriceListSnapshot('branch', snapBranch, false),
          persistPriceListSnapshot('wholesale', snapWh, true)
        ]);
        if (s1 && s2) toast('تم اعتماد المرجع الموحّد لنشرة الجملة ونشرة نقاط البيع بنجاح ✓', 'success');
        renderWholesalePriceList();
        renderBranchPriceList();
      } finally {
        if (btnWh) btnWh.disabled = false;
        if (btnBp) btnBp.disabled = false;
      }
    }

    function formatPriceListUsdSub(priceSyp, usdRate) {
      const val = Number(priceSyp || 0);
      const r = Number(usdRate || 0);
      if (val <= 0 || r <= 0) return '';
      const usd = val / r;
      const dec = usd < 0.1 ? 3 : 2;
      return `$${fmt(usd, dec)}`;
    }

    function renderApprovedPriceAppHtml(priceSyp, dir, defaultColor = 'var(--primary-dark)', usdRate = null) {
      const val = Math.round(Number(priceSyp || 0));
      if (val <= 0) return `<span class="text-muted">—</span>`;
      let mainHtml = `<span class="font-bold" style="color:${defaultColor};">${fmtSypHtml(val, 0)}</span>`;
      if (dir === 'up') {
        mainHtml = `<span class="pl-price-badge pl-price-up">${fmtSypHtml(val, 0)} <span class="pl-arrow-up" aria-label="أعلى">▲</span></span>`;
      } else if (dir === 'down') {
        mainHtml = `<span class="pl-price-badge pl-price-down">${fmtSypHtml(val, 0)} <span class="pl-arrow-down" aria-label="أدنى">▼</span></span>`;
      }
      const usdTxt = formatPriceListUsdSub(val, usdRate);
      if (!usdTxt) return mainHtml;
      return `<div class="td-stack">${mainHtml}<span class="pl-usd-sub num">≈ ${usdTxt}</span></div>`;
    }

    function renderApprovedPricePdfTd(priceSyp, dir, showUnit = false, usdRate = null) {
      const val = Math.round(Number(priceSyp || 0));
      if (val <= 0) return `<td class="num" style="color:#64748b;">—</td>`;
      const unitStr = showUnit ? ' ل.س' : '';
      const usdTxt = formatPriceListUsdSub(val, usdRate);
      const subHtml = usdTxt ? `<span class="pl-pdf-usd-sub"><span class="num">${usdTxt}</span></span>` : '';
      if (dir === 'up') {
        return `<td class="pl-td-up" style="direction:rtl;white-space:nowrap;"><span class="pl-pdf-main"><span class="num">${fmt(val, 0)}</span>${unitStr}<span class="pl-arr-up">▲</span></span>${subHtml}</td>`;
      }
      if (dir === 'down') {
        return `<td class="pl-td-down" style="direction:rtl;white-space:nowrap;"><span class="pl-pdf-main"><span class="num">${fmt(val, 0)}</span>${unitStr}<span class="pl-arr-down">▼</span></span>${subHtml}</td>`;
      }
      return `<td class="bold" style="direction:rtl;white-space:nowrap;color:#0f2926;"><span class="pl-pdf-main"><span class="num">${fmt(val, 0)}</span>${unitStr}</span>${subHtml}</td>`;
    }

    function updatePriceListSnapBarUI(listType, upCount, downCount) {
      const infoEl = document.getElementById(listType === 'wholesale' ? 'own-wh-snap-info' : 'own-bp-snap-info');
      if (!infoEl) return;
      const ordered = getUnifiedPriceListSnapshotOrder();
      const snapRow = ordered[0] || state.priceListSnapshots?.[listType];
      const hasSnap = Boolean(snapRow?.snapshot && Object.keys(snapRow.snapshot).length > 0);
      const dateStr = snapRow?.saved_at ? formatDocDateTime(getLocalIsoDate(snapRow.saved_at), snapRow.saved_at, { html: false }) : '';
      const parts = [];
      if (hasSnap) {
        parts.push(`<span class="text-xs font-bold" style="color:var(--secondary);">📌 مرجع المقارنة: <span class="num">${escapeHtmlText(dateStr || 'محفوظ')}</span></span>`);
        if (upCount > 0) parts.push(`<span class="badge badge-success">▲ ارتفع: ${fmt(upCount, 0)}</span>`);
        if (downCount > 0) parts.push(`<span class="badge badge-danger">▼ انخفض: ${fmt(downCount, 0)}</span>`);
        if (upCount === 0 && downCount === 0) parts.push(`<span class="badge badge-gray">لا توجد تغييرات عن المرجع</span>`);
      } else {
        parts.push(`<span class="text-xs font-bold text-muted">📌 لا يوجد مرجع محفوظ بعد — ستظهر الأسهم تلقائياً فور أول تعديل سعر أو بعد الاعتماد</span>`);
      }
      infoEl.innerHTML = parts.join('');
    }

    function enrichPriceListGroups(groups, listType, onlyChanged = false) {
      let upCount = 0;
      let downCount = 0;
      let totalShown = 0;
      const outGroups = [];
      for (const g of groups) {
        const items = [];
        for (const r of g.items) {
          const base = getPriceListBaselineEntry(listType, r.id);
          const retDir = base ? comparePriceDirection(r.ret_syp, base.ret) : 'same';
          const whDir = base ? comparePriceDirection(r.wh_syp, base.wh) : 'same';
          const isUp = listType === 'wholesale' ? (whDir === 'up') : (retDir === 'up' || whDir === 'up');
          const isDown = listType === 'wholesale' ? (whDir === 'down') : (retDir === 'down' || whDir === 'down');
          if (isUp) upCount++;
          if (isDown) downCount++;
          if (onlyChanged && !isUp && !isDown) continue;
          items.push({ ...r, retDir, whDir });
        }
        if (items.length > 0) {
          totalShown += items.length;
          outGroups.push({ category: g.category, items, isPinnedGroup: Boolean(g.isPinnedGroup) });
        }
      }
      return { totalShown, upCount, downCount, groups: outGroups };
    }

    function renderWholesalePriceList() {
      syncPriceListPinnedUI();
      const tbody = document.getElementById('own-wh-list-body');
      if (!tbody) return;
      const catVal = document.getElementById('own-wh-cat')?.value || 'all';
      const q = document.getElementById('own-wh-search')?.value || '';
      const hideZero = document.getElementById('own-wh-hide-zero')?.checked === true;
      const onlyChanged = document.getElementById('own-wh-only-changed')?.checked === true;
      const onlyPinned = document.getElementById('own-wh-only-pinned')?.checked === true;

      const raw = getGroupedSellableItems(catVal, q, hideZero, 'wholesale', onlyPinned);
      const { totalShown, upCount, downCount, groups } = enrichPriceListGroups(raw.groups, 'wholesale', onlyChanged);
      updatePriceListSnapBarUI('wholesale', upCount, downCount);
      const badge = document.getElementById('own-wh-count-badge');
      if (badge) badge.textContent = `${fmt(totalShown, 0)} مادة`;

      let seq = 0;
      const htmlRows = [];
      for (const g of groups) {
        const rowCls = g.isPinnedGroup ? 'pl-cat-row is-pinned-grp' : 'pl-cat-row';
        const rowPrefix = g.isPinnedGroup ? '' : '📂 ';
        htmlRows.push(`<tr class="${rowCls}"><td colspan="4">${rowPrefix}${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`);
        for (const r of g.items) {
          seq += 1;
          htmlRows.push(`
            <tr>
              <td class="num font-bold" style="text-align:center;">${seq}</td>
              <td class="font-bold">${escapeHtmlText(r.name)}</td>
              <td>${escapeHtmlText(r.unit_name)}</td>
              <td>${renderApprovedPriceAppHtml(r.wh_syp, r.whDir, 'var(--primary-dark)')}</td>
            </tr>`);
        }
      }
      tbody.innerHTML = htmlRows.join('') || `<tr><td colspan="4" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة</td></tr>`;
    }

    function exportWholesalePriceListPdf() {
      const catVal = document.getElementById('own-wh-cat')?.value || 'all';
      const q = document.getElementById('own-wh-search')?.value || '';
      const hideZero = document.getElementById('own-wh-hide-zero')?.checked === true;
      const onlyChanged = document.getElementById('own-wh-only-changed')?.checked === true;
      const onlyPinned = document.getElementById('own-wh-only-pinned')?.checked === true;

      const raw = getGroupedSellableItems(catVal, q, hideZero, 'wholesale', onlyPinned);
      const { totalShown, upCount, downCount, groups } = enrichPriceListGroups(raw.groups, 'wholesale', onlyChanged);
      if (!totalShown) { toast('لا توجد مواد في النشرة للتصدير', 'info'); return; }
      const catName = catVal === 'all' ? (onlyPinned ? 'المواد المثبّتة (الأكثر حركة)' : 'كافة الأصناف') : (state.categories.find(c => String(c.id) === String(catVal))?.name || '');

      const headers = ['#', 'المادة', 'الوحدة', 'سعر الجملة المعتمد (ل.س)'];
      let seq = 0;
      const hideSinglePinnedHdr = onlyPinned && groups.length === 1 && groups[0].isPinnedGroup;
      const rowsHtml = groups.map(g => {
        const bgStyle = g.isPinnedGroup ? 'background:#fef3c7;color:#92400e;' : 'background:#e6f4ef;color:#115e59;';
        const grpHdr = hideSinglePinnedHdr ? '' : `<tr class="pdf-t-sec"><td colspan="4" style="text-align:right;${bgStyle}font-weight:800;">${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`;
        const itemRows = g.items.map(r => {
          seq += 1;
          return `<tr>
            <td class="center num">${seq}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(r.name)}</td>
            <td>${escapeHtmlText(r.unit_name)}</td>
            ${renderApprovedPricePdfTd(r.wh_syp, r.whDir, true)}
          </tr>`;
        }).join('');
        return grpHdr + itemRows;
      }).join('');

      const metaItems = [
        { label: 'التاريخ', value: getLocalIsoDate(new Date().toISOString()) },
        { label: 'النطاق', value: catName },
        { label: 'عدد المواد', value: `${fmt(totalShown, 0)} مادة` }
      ];
      if (upCount > 0 || downCount > 0) {
        metaItems.push({ label: 'دليل الأسهم', value: '▲ أخضر: ارتفع • ▼ أحمر: انخفض' });
      }

      const whTitle = onlyChanged
        ? 'نشرة تعديلات أسعار الجملة المعتمدة (ل.س)'
        : (onlyPinned ? 'نشرة أسعار الجملة المختصرة — الأكثر حركة (ل.س)' : 'نشرة أسعار الجملة المعتمدة (ل.س)');

      openStyledPrintPdf({
        reportTitle: whTitle,
        metaItems,
        summaryBoxes: [],
        headers,
        rowsHtml,
        footerNote: 'نشرة أسعار الجملة المعتمدة — ' + getCompanyName(),
        showSignatures: false
      });
    }

    function renderBranchPriceList() {
      syncPriceListPinnedUI();
      const tbody = document.getElementById('own-bp-list-body');
      if (!tbody) return;
      const catVal = document.getElementById('own-bp-cat')?.value || 'all';
      const q = document.getElementById('own-bp-search')?.value || '';
      const hideZero = document.getElementById('own-bp-hide-zero')?.checked === true;
      const onlyChanged = document.getElementById('own-bp-only-changed')?.checked === true;
      const onlyPinned = document.getElementById('own-bp-only-pinned')?.checked === true;

      const raw = getGroupedSellableItems(catVal, q, hideZero, 'both', onlyPinned);
      const { totalShown, upCount, downCount, groups } = enrichPriceListGroups(raw.groups, 'branch', onlyChanged);
      updatePriceListSnapBarUI('branch', upCount, downCount);
      const badge = document.getElementById('own-bp-count-badge');
      if (badge) badge.textContent = `${fmt(totalShown, 0)} مادة`;

      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      let seq = 0;
      const htmlRows = [];
      for (const g of groups) {
        const rowCls = g.isPinnedGroup ? 'pl-cat-row is-pinned-grp' : 'pl-cat-row';
        const rowPrefix = g.isPinnedGroup ? '' : '📂 ';
        htmlRows.push(`<tr class="${rowCls}"><td colspan="5">${rowPrefix}${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`);
        for (const r of g.items) {
          seq += 1;
          htmlRows.push(`
            <tr>
              <td class="num font-bold" style="text-align:center;">${seq}</td>
              <td class="font-bold">${escapeHtmlText(r.name)}</td>
              <td>${escapeHtmlText(r.unit_name)}</td>
              <td>${renderApprovedPriceAppHtml(r.wh_syp, r.whDir, '#b45309', rate)}${r.pieces_per_unit > 0 ? '<div class="pl-usd-sub">للكيلو</div>' : ''}</td>
              <td>${renderApprovedPriceAppHtml(r.ret_syp, r.retDir, 'var(--primary-dark)', null)}${r.pieces_per_unit > 0 ? '<div class="pl-usd-sub">للقطعة</div>' : ''}</td>
            </tr>`);
        }
      }
      tbody.innerHTML = htmlRows.join('') || `<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة</td></tr>`;
    }

    function exportBranchPriceListPdf() {
      const catVal = document.getElementById('own-bp-cat')?.value || 'all';
      const q = document.getElementById('own-bp-search')?.value || '';
      const hideZero = document.getElementById('own-bp-hide-zero')?.checked === true;
      const onlyChanged = document.getElementById('own-bp-only-changed')?.checked === true;
      const onlyPinned = document.getElementById('own-bp-only-pinned')?.checked === true;

      const raw = getGroupedSellableItems(catVal, q, hideZero, 'both', onlyPinned);
      const { totalShown, upCount, downCount, groups } = enrichPriceListGroups(raw.groups, 'branch', onlyChanged);
      if (!totalShown) { toast('لا توجد مواد في النشرة للتصدير', 'info'); return; }
      const catName = catVal === 'all' ? (onlyPinned ? 'المواد المثبّتة (الأكثر حركة)' : 'كافة الأصناف') : (state.categories.find(c => String(c.id) === String(catVal))?.name || '');
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));

      const headers = ['#', 'المادة', 'الوحدة', 'سعر الجملة المعتمد', 'سعر المفرق المعتمد (ل.س)'];
      let seq = 0;
      const hideSinglePinnedHdr = onlyPinned && groups.length === 1 && groups[0].isPinnedGroup;
      const rowsHtml = groups.map(g => {
        const bgStyle = g.isPinnedGroup ? 'background:#fef3c7;color:#92400e;' : 'background:#e6f4ef;color:#115e59;';
        const grpHdr = hideSinglePinnedHdr ? '' : `<tr class="pdf-t-sec"><td colspan="5" style="text-align:right;${bgStyle}font-weight:800;">${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`;
        const itemRows = g.items.map(r => {
          seq += 1;
          return `<tr>
            <td class="center num">${seq}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(r.name)}${r.pieces_per_unit > 0 ? ' <span style="font-size:10px;color:#075985;font-weight:700;">(جملة: كغ • مفرق: قطعة)</span>' : ''}</td>
            <td>${escapeHtmlText(r.unit_name)}</td>
            ${renderApprovedPricePdfTd(r.wh_syp, r.whDir, false, rate)}
            ${renderApprovedPricePdfTd(r.ret_syp, r.retDir, false, null)}
          </tr>`;
        }).join('');
        return grpHdr + itemRows;
      }).join('');

      const metaItems = [
        { label: 'التاريخ', value: getLocalIsoDate(new Date().toISOString()) },
        { label: 'سعر الصرف', value: `${fmt(rate, 0)} ل.س` },
        { label: 'النطاق', value: catName },
        { label: 'عدد المواد', value: `${fmt(totalShown, 0)} مادة` }
      ];
      if (upCount > 0 || downCount > 0) {
        metaItems.push({ label: 'دليل الأسهم', value: '▲ أخضر: ارتفع • ▼ أحمر: انخفض' });
      }

      const bpTitle = onlyChanged
        ? 'نشرة تعديلات أسعار البيع المعتمدة لنقاط البيع'
        : (onlyPinned ? 'نشرة أسعار البيع المختصرة لنقاط البيع — الأكثر حركة (جملة ومفرق)' : 'نشرة أسعار البيع المعتمدة لنقاط البيع (جملة ومفرق)');

      openStyledPrintPdf({
        reportTitle: bpTitle,
        metaItems,
        summaryBoxes: [],
        headers,
        rowsHtml,
        footerNote: 'تعميم أسعار معتمد لنقاط البيع — ' + getCompanyName(),
        showSignatures: false
      });
    }

    // --- 3B) Major Units Display-Only USD Price List (v68 — Purely Visual, Zero Impact on DB/Stock/Invoices) ---
    const MU_OVERRIDE_STORAGE_KEY = 'pos_smart_major_unit_overrides_v1';

    function loadMajorUnitOverrides() {
      try {
        const raw = localStorage.getItem(MU_OVERRIDE_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return (parsed && typeof parsed === 'object') ? parsed : {};
      } catch {
        return {};
      }
    }

    function saveMajorUnitOverrides(mapObj) {
      try { localStorage.setItem(MU_OVERRIDE_STORAGE_KEY, JSON.stringify(mapObj || {})); } catch {}
    }

    function getMajorUnitOverrideKey(itemId, tier) {
      return `${Number(itemId)}_${tier === 'retail' ? 'ret' : 'wh'}`;
    }

    function applyMajorUnitDisplayRound(valUsd, roundMode) {
      const v = Number(valUsd || 0);
      if (v <= 0) return 0;
      if (roundMode === '0.5') return Math.round(v * 2) / 2;
      if (roundMode === '1') return Math.round(v);
      if (roundMode === '5') return Math.round(v / 5) * 5;
      return Number(v.toFixed(3));
    }

    function getMajorUnitAutoUsd(it, tier = 'wholesale', roundMode = 'none') {
      const factor = Number(it.major_unit_factor || 0);
      if (factor <= 0) return 0;
      const rate = Math.max(1, Number(state.settings?.exchange_rate || 15000));
      let smallUsd = 0;
      if (tier === 'wholesale') {
        if (it.price_currency !== 'SYP' && Number(it.wholesale_price_usd || 0) > 0) {
          smallUsd = Number(it.wholesale_price_usd);
        } else {
          const whSyp = Number(it.wholesale_price_syp || 0) > 0 ? Number(it.wholesale_price_syp) : Number(it.sale_price_syp || 0);
          smallUsd = whSyp > 0 ? (whSyp / rate) : Number(it.wholesale_price_usd || it.sale_price_usd || 0);
        }
      } else {
        const retSyp = Number(it.sale_price_syp || 0);
        smallUsd = retSyp > 0 ? (retSyp / rate) : Number(it.sale_price_usd || 0);
      }
      if (smallUsd <= 0) return 0;
      return applyMajorUnitDisplayRound(smallUsd * factor, roundMode);
    }

    function getGroupedMajorUnitItems() {
      const catVal = document.getElementById('own-mu-cat')?.value || 'all';
      const tier = document.getElementById('own-mu-tier')?.value || 'wholesale';
      const roundMode = document.getElementById('own-mu-round')?.value || 'none';
      const q = normalizeSelectSearchText(document.getElementById('own-mu-search')?.value || '');
      const hideZero = document.getElementById('own-mu-hide-zero')?.checked === true;
      const onlyPinned = document.getElementById('own-mu-only-pinned')?.checked === true;
      const pinRank = getPriceListPinnedRankMap();
      const overrides = loadMajorUnitOverrides();
      const catMap = new Map((state.categories || []).map(c => [Number(c.id), c.name]));
      const unitMap = new Map((state.units || []).map(u => [Number(u.id), u.name]));

      const rows = (state.items || []).filter(it => {
        if (!it.is_active || it.item_type === 'raw') return false;
        if (!it.major_unit_id || Number(it.major_unit_factor || 0) <= 0) return false;
        if (onlyPinned && !pinRank.has(Number(it.id))) return false;
        if (catVal !== 'all' && String(it.category_id) !== String(catVal)) return false;
        const catName = catMap.get(Number(it.category_id)) || 'أصناف عامة';
        const majorName = unitMap.get(Number(it.major_unit_id)) || 'وحدة كبرى';
        const smallName = unitMap.get(Number(it.unit_id)) || 'وحدة';
        if (q) {
          const hay = normalizeSelectSearchText(`${it.name} ${catName} ${majorName} ${smallName}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      }).map(it => {
        const id = Number(it.id);
        const autoUsd = getMajorUnitAutoUsd(it, tier, roundMode);
        const oKey = getMajorUnitOverrideKey(id, tier);
        const hasManual = Object.prototype.hasOwnProperty.call(overrides, oKey) && Number.isFinite(Number(overrides[oKey]));
        const dispUsd = hasManual ? Number(overrides[oKey]) : autoUsd;
        return {
          id,
          name: it.name,
          category_name: catMap.get(Number(it.category_id)) || 'أصناف عامة',
          major_unit_name: unitMap.get(Number(it.major_unit_id)) || 'وحدة كبرى',
          small_unit_name: unitMap.get(Number(it.unit_id)) || 'وحدة',
          factor: Number(it.major_unit_factor || 0),
          autoUsd,
          dispUsd,
          hasManual
        };
      }).filter(r => !hideZero || r.dispUsd > 0);

      const pinnedRows = rows
        .filter(r => pinRank.has(Number(r.id)))
        .sort((a, b) => pinRank.get(Number(a.id)) - pinRank.get(Number(b.id)));
      const restRows = onlyPinned
        ? []
        : rows
            .filter(r => !pinRank.has(Number(r.id)))
            .sort((a, b) => arAlphaCompare(a.category_name, b.category_name) || arAlphaCompare(a.name, b.name));

      const groups = [];
      if (pinnedRows.length > 0) {
        groups.push({ category: '📌 المواد الأكثر حركة (الترتيب المعتمد)', items: pinnedRows, isPinnedGroup: true });
      }
      let curCat = null;
      let curArr = null;
      for (const r of restRows) {
        if (r.category_name !== curCat) {
          curCat = r.category_name;
          curArr = [];
          groups.push({ category: curCat, items: curArr, isPinnedGroup: false });
        }
        curArr.push(r);
      }
      const manualCount = rows.filter(r => r.hasManual).length;
      return { totalShown: pinnedRows.length + restRows.length, manualCount, tier, roundMode, onlyPinned, groups };
    }

    function updateMajorUnitResetAllButton(manualCount) {
      const btn = document.getElementById('btn-mu-reset-all');
      if (!btn) return;
      btn.classList.toggle('hidden', manualCount <= 0);
      btn.textContent = `↺ تصفير التعديلات (${fmt(manualCount, 0)})`;
    }

    function renderMajorUnitPriceList() {
      syncPriceListPinnedUI();
      const tbody = document.getElementById('own-mu-list-body');
      if (!tbody) return;
      const { totalShown, manualCount, groups } = getGroupedMajorUnitItems();
      const badge = document.getElementById('own-mu-count-badge');
      if (badge) badge.textContent = `${fmt(totalShown, 0)} مادة`;
      updateMajorUnitResetAllButton(manualCount);

      if (!totalShown) {
        const hasAnyMajor = (state.items || []).some(it => it.is_active && it.item_type !== 'raw' && it.major_unit_id && Number(it.major_unit_factor || 0) > 0);
        tbody.innerHTML = hasAnyMajor
          ? `<tr><td colspan="5" class="text-muted" style="text-align:center;">لا توجد مواد مطابقة للبحث أو الصنف المختار</td></tr>`
          : `<tr><td colspan="5" class="text-muted" style="text-align:center;padding:18px 10px;line-height:1.7;">لم يتم تحديد <strong>الوحدة الكبرى ومعامل التحويل</strong> لأي مادة بعد.<br />افتح <strong>بطاقات التأسيس ← دليل المواد</strong> وعدّل أي مادة لإضافة وحدتها الكبرى (مثل: طن = 1000 أو علبة = 5) لتظهر هنا فوراً.</td></tr>`;
        return;
      }

      let seq = 0;
      const htmlRows = [];
      for (const g of groups) {
        const rowCls = g.isPinnedGroup ? 'pl-cat-row is-pinned-grp' : 'pl-cat-row';
        const rowPrefix = g.isPinnedGroup ? '' : '📂 ';
        htmlRows.push(`<tr class="${rowCls}"><td colspan="5">${rowPrefix}${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`);
        for (const r of g.items) {
          seq += 1;
          const valStr = r.dispUsd > 0 ? String(Number(r.dispUsd.toFixed(3))) : '';
          const autoHint = r.hasManual
            ? `<div class="mu-auto-sub">المحسوب تلقائياً: <span class="num">$${fmt(r.autoUsd, 2)}</span></div>`
            : '';
          const resetBtn = r.hasManual
            ? `<button type="button" class="mu-reset-btn" onclick="resetSingleMajorUnitOverride(${r.id})" title="العودة للسعر المحسوب تلقائياً">↺</button>`
            : '';
          htmlRows.push(`
            <tr>
              <td class="num font-bold" style="text-align:center;">${seq}</td>
              <td class="font-bold">${escapeHtmlText(r.name)}</td>
              <td><span class="badge badge-info">${escapeHtmlText(r.major_unit_name)}</span></td>
              <td class="text-xs font-bold text-muted"><span class="num">${fmt(r.factor, 4)}</span> ${escapeHtmlText(r.small_unit_name)}</td>
              <td>
                <div class="td-stack">
                  <div class="mu-edit-cell">
                    <span class="font-bold num" style="color:var(--primary-dark);">$</span>
                    <input type="text" inputmode="decimal" dir="ltr" class="mu-price-inp ${r.hasManual ? 'is-manual' : ''}" id="mu-inp-${r.id}" value="${escapeHtmlText(valStr)}" placeholder="0" oninput="onMajorUnitPriceManualInput(${r.id}, this)" />
                    <span id="mu-rst-${r.id}">${resetBtn}</span>
                  </div>
                  <div id="mu-sub-${r.id}">${autoHint}</div>
                </div>
              </td>
            </tr>`);
        }
      }
      tbody.innerHTML = htmlRows.join('');
    }

    function onMajorUnitPriceManualInput(itemId, inputEl) {
      const id = Number(itemId);
      const tier = document.getElementById('own-mu-tier')?.value || 'wholesale';
      const roundMode = document.getElementById('own-mu-round')?.value || 'none';
      const it = (state.items || []).find(x => Number(x.id) === id);
      if (!it) return;
      const norm = String(inputEl.value || '')
        .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
        .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/[٫,]/g, '.')
        .replace(/[^0-9.]/g, '');
      const autoUsd = getMajorUnitAutoUsd(it, tier, roundMode);
      const overrides = loadMajorUnitOverrides();
      const oKey = getMajorUnitOverrideKey(id, tier);

      const numVal = norm === '' ? NaN : Number(norm);
      let isManual = false;
      if (Number.isFinite(numVal) && numVal >= 0 && Math.abs(numVal - autoUsd) > 0.0005) {
        overrides[oKey] = Number(numVal.toFixed(3));
        isManual = true;
      } else {
        delete overrides[oKey];
      }
      saveMajorUnitOverrides(overrides);

      inputEl.classList.toggle('is-manual', isManual);
      const rstWrap = document.getElementById(`mu-rst-${id}`);
      if (rstWrap) {
        rstWrap.innerHTML = isManual
          ? `<button type="button" class="mu-reset-btn" onclick="resetSingleMajorUnitOverride(${id})" title="العودة للسعر المحسوب تلقائياً">↺</button>`
          : '';
      }
      const subWrap = document.getElementById(`mu-sub-${id}`);
      if (subWrap) {
        subWrap.innerHTML = isManual
          ? `<div class="mu-auto-sub">المحسوب تلقائياً: <span class="num">$${fmt(autoUsd, 2)}</span></div>`
          : '';
      }
      const { manualCount } = getGroupedMajorUnitItems();
      updateMajorUnitResetAllButton(manualCount);
    }

    function resetSingleMajorUnitOverride(itemId) {
      const tier = document.getElementById('own-mu-tier')?.value || 'wholesale';
      const overrides = loadMajorUnitOverrides();
      delete overrides[getMajorUnitOverrideKey(itemId, tier)];
      saveMajorUnitOverrides(overrides);
      renderMajorUnitPriceList();
    }

    function clearAllMajorUnitOverrides() {
      const tier = document.getElementById('own-mu-tier')?.value || 'wholesale';
      const suffix = tier === 'retail' ? '_ret' : '_wh';
      const overrides = loadMajorUnitOverrides();
      Object.keys(overrides).forEach(k => { if (k.endsWith(suffix)) delete overrides[k]; });
      saveMajorUnitOverrides(overrides);
      renderMajorUnitPriceList();
      toast('تم تصفير التعديلات اليدوية للعرض والعودة للأسعار المحسوبة تلقائياً ✓', 'info');
    }

    function openCardsItemsToSetupMajorUnits() {
      openSection('sec-cards', 'بطاقات التأسيس', true);
      openCardSubPanel('card-sub-items-list', 'دليل المواد');
    }

    function exportMajorUnitPriceListPdf() {
      const { totalShown, tier, onlyPinned, groups } = getGroupedMajorUnitItems();
      if (!totalShown) { toast('لا توجد مواد بوحدات كبرى في الكشف للتصدير', 'info'); return; }
      const catVal = document.getElementById('own-mu-cat')?.value || 'all';
      const catName = catVal === 'all' ? (onlyPinned ? 'المواد المثبّتة (الأكثر حركة)' : 'كافة الأصناف') : (state.categories.find(c => String(c.id) === String(catVal))?.name || '');
      const tierTitle = tier === 'retail' ? 'مفرق' : 'جملة';

      const headers = ['#', 'المادة', 'الوحدة الكبرى', 'التعبئة', 'السعر ($ USD)'];
      let seq = 0;
      const hideSinglePinnedHdr = onlyPinned && groups.length === 1 && groups[0].isPinnedGroup;
      const rowsHtml = groups.map(g => {
        const bgStyle = g.isPinnedGroup ? 'background:#fef3c7;color:#92400e;' : 'background:#e6f4ef;color:#115e59;';
        const grpHdr = hideSinglePinnedHdr ? '' : `<tr class="pdf-t-sec"><td colspan="5" style="text-align:right;${bgStyle}font-weight:800;">${escapeHtmlText(g.category)} (${g.items.length})</td></tr>`;
        const itemRows = g.items.map(r => {
          seq += 1;
          const dec = (r.dispUsd > 0 && r.dispUsd < 10) ? 3 : 2;
          const priceCell = r.dispUsd > 0
            ? `<td class="num bold" style="color:#0f4c46;">$${fmt(r.dispUsd, dec)}</td>`
            : `<td class="num" style="color:#64748b;">—</td>`;
          return `<tr>
            <td class="center num">${seq}</td>
            <td class="bold" style="text-align:right;">${escapeHtmlText(r.name)}</td>
            <td class="bold">${escapeHtmlText(r.major_unit_name)}</td>
            <td><span class="num">${fmt(r.factor, 4)}</span> ${escapeHtmlText(r.small_unit_name)}</td>
            ${priceCell}
          </tr>`;
        }).join('');
        return grpHdr + itemRows;
      }).join('');

      openStyledPrintPdf({
        reportTitle: onlyPinned
          ? `نشرة أسعار الوحدات الكبرى المختصرة — ${tierTitle} ($ USD)`
          : `نشرة أسعار الوحدات الكبرى — ${tierTitle} ($ USD)`,
        metaItems: [
          { label: 'التاريخ', value: getLocalIsoDate(new Date().toISOString()) },
          { label: 'النطاق', value: catName },
          { label: 'العملة', value: 'دولار أمريكي ($ USD)' },
          { label: 'عدد المواد', value: `${fmt(totalShown, 0)} مادة` }
        ],
        summaryBoxes: [],
        headers,
        rowsHtml,
        footerNote: 'نشرة أسعار الوحدات الكبرى ($ USD) — ' + getCompanyName(),
        showSignatures: false
      });
    }

    // --- 4) Audit Hub (3 Dedicated Sub-Panels: Price Overrides • Settlement Discounts • Approved Bad Debts) ---
    let activeAuditSubPanel = 'aud-sub-prices';
    let cachedOwnerDiscBd = null;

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

      refreshActiveAuditPanel();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!skipPush) pushNavHistory(subId);
    }

    let cachedSalesInvoiceDiscounts = null;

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
        reportTitle: 'تقرير رقابة حسومات فواتير البيع [41300]',
        metaItems: [{ label: 'الفترة', value: `${dateFrom} ← ${dateTo}` }, { label: 'النطاق', value: scopeName }],
        summaryBoxes: [
          { label: 'عدد الفواتير المحسومة', value: fmt(s.count || 0, 0), num: true },
          { label: 'إجمالي الحسم (ل.س)', value: `${fmt(s.total_disc_syp || 0, 0)} ل.س`, num: true },
          { label: 'المعادل الإجمالي ($)', value: `$${fmt(s.total_disc_all_usd || 0, 3)} (${fmt(s.disc_pct_of_sales || 0, 2)}%)`, num: true, accent: true }
        ],
        headers,
        rowsHtml,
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
        footerNote: 'تقرير رقابي سري — المحاسب الرئيسي فقط'
      });
    }

    function setPriceAuditRange(mode) {
      const r = getDateRangePreset(mode);
      document.getElementById('own-aud-from').value = r.from;
      document.getElementById('own-aud-to').value = r.to;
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
        footerNote: 'تقرير رقابة أسعار البيع صادر عن ' + getCompanyName()
      });
    }

    // --- 5) Owner Liquidity & Receivables/Payables ---
    async function fetchOwnerDistAndBranches() {
      const p = userProfile?.role === 'owner' ? getOwnerPermissions() : DEFAULT_OWNER_PERMS;
      document.getElementById('own-dist-cash-sec')?.classList.toggle('hidden', !p.liquidity);
      document.getElementById('own-dist-parties-sec')?.classList.toggle('hidden', !p.liquidity);
      document.getElementById('own-dist-branches-sec')?.classList.toggle('hidden', !p.exec_summary);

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
        footerNote: 'تقرير توزيع الصناديق والذمم صادر عن ' + getCompanyName()
      });
    }

    function applyMobileTableLabels(root = document) {
      const tables = root.tagName === 'TABLE' ? [root] : root.querySelectorAll('table');
      tables.forEach(tbl => {
        const headers = Array.from(tbl.querySelectorAll('thead th')).map(th => th.textContent.trim());
        if (!headers.length) return;
        tbl.querySelectorAll('tbody tr').forEach(tr => {
          Array.from(tr.children).forEach((td, i) => {
            if (td.tagName === 'TD' && !td.hasAttribute('colspan') && headers[i]) td.setAttribute('data-label', headers[i]);
          });
        });
      });
    }
    function initMobileTableObserver() {
      applyMobileTableLabels(document);
      new MutationObserver((muts) => {
        const set = new Set();
        muts.forEach(m => { const t = m.target?.closest?.('table'); if (t) set.add(t); });
        set.forEach(t => applyMobileTableLabels(t));
      }).observe(document.body, { childList: true, subtree: true });
    }

    function canRunSilentSync() {
      if (silentSyncInProgress || !sb || !userProfile) return false;
      if (!navigator.onLine || document.visibilityState !== 'visible') return false;
      const app = document.getElementById('app-screen');
      const home = document.getElementById('home-dashboard');
      if (!app || app.classList.contains('hidden')) return false;
      if (!home || home.classList.contains('hidden')) return false;
      const blockers = ['item-picker-sheet-backdrop', 'select-sheet-backdrop', 'custom-modal-backdrop', 'inv-detail-modal', 'trf-detail-modal', 'system-lock-overlay'];
      for (const id of blockers) {
        const el = document.getElementById(id);
        if (el && !el.classList.contains('hidden')) return false;
      }
      return true;
    }

    async function runSilentBackgroundSync(minGapMs = 45000) {
      if (!canRunSilentSync()) return;
      if ((Date.now() - lastDataSyncAt) < minGapMs) return;
      silentSyncInProgress = true;
      try {
        const { data: hb, error: hbErr } = await sb.rpc('rpc_get_heartbeat');
        if (!hbErr && hb) {
          userProfile.is_active = hb.is_active !== false;
          if (hb.exchange_rate) state.settings.exchange_rate = hb.exchange_rate;
          if (hb.rounding_step) state.settings.rounding_step = hb.rounding_step;
          if (hb.wholesale_rounding_step) state.settings.wholesale_rounding_step = hb.wholesale_rounding_step;
          if (hb.rounding_mode) state.settings.rounding_mode = hb.rounding_mode;
          state.settings.lock_date = hb.lock_date ?? state.settings.lock_date;
          state.settings.maintenance_mode = hb.maintenance_mode === true;
          state.settings.maintenance_message = hb.maintenance_message || state.settings.maintenance_message;
          state.settings.min_app_version = Number(hb.min_app_version || 1);
          if (hb.owner_permissions) {
            state.settings.owner_permissions = hb.owner_permissions;
            const hideUsdCb = document.getElementById('set-hide-usd-stmt-branding');
            if (hideUsdCb && document.activeElement !== hideUsdCb) hideUsdCb.checked = isHideUsdStmtBrandingEnabled();
          }
          if (Array.isArray(hb.cashboxes) && userProfile.role !== 'owner') {
            state.cashboxes = hb.cashboxes;
            updateHeaderCashBalances();
          }
          if (hb.alerts && typeof applyActionAlerts === 'function') {
            applyActionAlerts(hb.alerts, { announce: true });
          } else if (userProfile.role === 'admin' || userProfile.role === 'branch') {
            updateBadDebtAlertBadges(Number(hb.pending_bad_debts || 0));
            if (typeof updateStockRequestAlertBadges === 'function') {
              updateStockRequestAlertBadges(Number(hb.pending_stock_requests || 0));
            }
          }
          if (typeof hb.allow_branch_price_edit === 'boolean') {
            state.settings.allow_branch_price_edit = hb.allow_branch_price_edit === true;
            state.settings.branch_max_discount_pct = Number(hb.branch_max_discount_pct || 0);
            if (typeof syncBranchPriceLockUI === 'function') syncBranchPriceLockUI();
          }
          applySystemLockState(hb);
          lastDataSyncAt = Date.now();
          updateConnBadge(true);
        } else {
          await refreshAllData(true);
        }
      } catch (e) {
        console.warn('Silent heartbeat skipped:', e);
      } finally {
        silentSyncInProgress = false;
      }
    }

    function initSilentBackgroundSync() {
      setInterval(() => runSilentBackgroundSync(45000), 60000);
      document.addEventListener('visibilitychange', async () => {
        if (document.visibilityState === 'visible') {
          try {
            if (sb?.auth && typeof sb.auth.startAutoRefresh === 'function') sb.auth.startAutoRefresh();
            if (navigator.onLine && userProfile && !sessionExpiredLocked) {
              await ensureFreshSession(false);
            }
          } catch {}
          runSilentBackgroundSync(30000);
        }
      });
    }

