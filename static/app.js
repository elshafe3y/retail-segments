/* Retail Segments — single-page front end (no dependencies)
   Visual language follows the Segmenta reference: Inter + Noto Sans Arabic,
   indigo accent, soft canvas, rounded panels, 3D donut, dark mode, EN/AR. */
(() => {
  "use strict";

  const MAX_SPENDING = 300000;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nf0 = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
  const nf2 = new Intl.NumberFormat("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const gbp = (n) => "£" + nf2.format(n);
  const gbp0 = (n) => "£" + nf0.format(n);

  /* ---------------- language ---------------- */
  const DICT = {
    en: {
      "nav.home": "Home", "nav.how": "How it works", "nav.results": "Results", "nav.cta": "Analyze",
      "doc.home": "Retail Segments — Customer segmentation", "doc.analyze": "Analyze · Retail Segments", "doc.results": "Results · Retail Segments",
      "hero.eyebrow": "Customer segmentation",
      "hero.t1": "Know your", "hero.t2": "customers",
      "hero.lead": "Turn a year of online retail invoices into clear customer segments. See who spends, who returns, and what to send them next.",
      "hero.cta1": "Start analysis", "hero.cta2": "See the results",
      "hero.privacy": "Real model, real data. Nothing mocked.",
      "kpi.customers": "Customers", "kpi.customersSub": "one row per customer",
      "kpi.segments": "Segments", "kpi.segmentsSub": "chosen by silhouette",
      "kpi.silhouette": "Silhouette (test)", "kpi.silhouetteSub": "on unseen customers",
      "kpi.rows": "Clean rows", "kpi.rowsSub": "from the raw invoice lines",
      "how.eyebrow": "How it works", "how.title": "From invoices to segments.",
      "how.lead": "Three steps, the same ones the notebook runs. Every number on this site comes from the trained model.",
      "how.s1t": "Clean the data", "how.s1p": "Remove missing customer IDs, cancellations, returns and duplicates.",
      "how.s2t": "Build customer features", "how.s2p": "Turn invoice lines into one row per customer, then log-transform and scale every feature.",
      "how.s3t": "Cluster and name", "how.s3p": "Run K-Means, compare it with a baseline, name each segment and pick an action.",
      "clusters.eyebrow": "The result", "clusters.title": "Who is actually buying.",
      "clusters.chart": "Customers by orders and spending",
      "clusters.note": "{shown} of {total} customers",
      "co.pct": "of customers", "co.rev": "of revenue", "co.spent": "avg spent", "co.orders": "avg orders", "co.action": "next action",
      "axis.x": "Number of orders (log)", "axis.y": "Total spending (log)",
      "an.eyebrow": "Analyze", "an.title": "Segment a customer.",
      "an.lead": "Enter the behaviour numbers for one customer. The trained model returns their segment, why, and the action to take.",
      "an.formTitle": "Customer details", "an.required": "All fields are required.",
      "an.spent": "Total spending (£)", "an.qty": "Total quantity (items)", "an.orders": "Number of orders",
      "an.aov": "Average order value (£)", "an.auto": "auto",
      "an.spentHint": "Sum of everything the customer has paid.",
      "an.qtyHint": "Items bought across all orders.",
      "an.ordersHint": "Whole number of distinct invoices.",
      "an.aovHint": "Total spending ÷ number of orders, so it can never disagree.",
      "an.submit": "Find segment", "an.loading": "Finding segment…", "an.reset": "Reset",
      "si.title": "What you need",
      "si.1": "Numbers for one customer over the same year.",
      "si.2": "Spending in pounds (£), quantity and orders as whole numbers.",
      "si.3": "Average order value is calculated for you.",
      "si.example": "Example: £2,500 · 1,400 items · 6 orders",
      "sr.title": "Validation rules",
      "sr.1": "<strong>Required:</strong> every field must be filled.",
      "sr.2": "<strong>Numbers only:</strong> letters and symbols are rejected.",
      "sr.3": "<strong>Spending:</strong> more than £0, at most {max}.",
      "sr.4": "<strong>Quantity, orders:</strong> whole numbers, at least 1.",
      "sr.5": "<strong>Orders ≤ quantity:</strong> each order has at least one item.",
      "sr.6": "Errors show under the field, and the button stays enabled so you see them all at once.",
      "se.title": "We couldn't reach the model",
      "se.p": "Your numbers are kept. Check your connection and try again. If it keeps happening, the model service may be restarting.",
      "se.retry": "Try again", "se.back": "Back to the form",
      "sm.title": "No result yet",
      "sm.p": "Fill the form and press <strong>Find segment</strong>. The segment, the reason and a marketing action appear here.",
      "r.eyebrow": "Result", "r.why": "Why?", "r.thisC": "This customer", "r.segAvg": "Segment average",
      "r.spent": "Total spending", "r.qty": "Total quantity", "r.orders": "Orders", "r.aov": "Avg order value",
      "r.rev": "of all revenue", "r.revPer": "revenue per customer", "r.returned": "of purchases returned",
      "r.rec": "What to do", "r.actions": "Suggested marketing action",
      "r.again": "Check another customer", "r.all": "See all segments",
      "r.meta": "{pct}% of customers · {count} people",
      "v.required": "{field} is required.", "v.number": "{field} must be a number.",
      "v.spentMin": "Spending must be more than £0.", "v.spentMax": "Spending can be at most {max}.",
      "v.whole": "{field} must be a whole number (no decimals).", "v.min1": "{field} must be at least 1.",
      "v.ordersQty": "Orders cannot be more than the number of items.",
      "v.fix": "Please fix {n} field before we can segment this customer.",
      "v.fixPlural": "Please fix {n} fields before we can segment this customer.",
      "f.spent": "Spending", "f.qty": "Quantity", "f.orders": "Number of orders",
      "re.eyebrow": "Results", "re.title": "How good is it?",
      "re.lead": "How the model was built, and how it does on customers it never saw.",
      "re.intro": "Trained on {train} customers, tested on {test} unseen customers.",
      "re.kTitle": "Choosing K: silhouette score", "re.bTitle": "Model vs baseline",
      "re.bNote": "Silhouette score: higher means customers sit closer to their own segment than to the other one.",
      "re.valueTitle": "Business value", "re.shareLead": "Share of customers vs share of revenue",
      "re.tableTitle": "Segments",
      "re.thSegment": "Segment", "re.thCustomers": "Customers", "re.thSpent": "Avg spent",
      "re.thOrders": "Avg orders", "re.thAov": "Avg order value", "re.thAction": "Action",
      "re.kNote": "Highest at K = {k}, so the customers split into {k} segments.",
      "re.base1": "Baseline: median split of spending", "re.base2": "K-Means (K = {k})",
      "re.ret": "{a}% vs {b}%", "re.retSub": "value returned (High vs Low) · keep returns easy for High-Value",
      "re.whatIf": "+{pct}% revenue", "re.whatIfSub": "if 10% of Low-Value customers grow into High-Value (≈ {money})",
      "rk.clean": "Clean rows", "rk.cleanSub": "of {raw}", "rk.customers": "Customers", "rk.customersSub": "80% train · 20% test",
      "rk.sil": "Silhouette (test)", "rk.silSub": "baseline {b}", "rk.tree": "Decision Tree accuracy", "rk.treeSub": "baseline {b}",
      "err.chart": "The chart could not be loaded. Refresh the page to try again.",
      "err.results": "The results could not be loaded. Refresh the page to try again.",
      "foot.left": "Built on the UCI Online Retail dataset · K-Means customer segmentation",
      "foot.right": "Segment a customer →"
    },
    ar: {
      "nav.home": "الرئيسية", "nav.how": "إزاي بيشتغل", "nav.results": "النتائج", "nav.cta": "تحليل",
      "doc.home": "ريتيل سيجمنتس — تقسيم العملاء", "doc.analyze": "تحليل · ريتيل سيجمنتس", "doc.results": "النتائج · ريتيل سيجمنتس",
      "hero.eyebrow": "تقسيم العملاء",
      "hero.t1": "اعرف", "hero.t2": "عملاءك",
      "hero.lead": "حوّل فواتير سنة كاملة من متجر أونلاين لقطاعات واضحة. شوف مين بيصرف، ومين بيرجع يشتري، وإيه اللي تبعتهوله بعد كده.",
      "hero.cta1": "ابدأ التحليل", "hero.cta2": "شوف النتائج",
      "hero.privacy": "موديل حقيقي وداتا حقيقية. مفيش أرقام وهمية.",
      "kpi.customers": "العملاء", "kpi.customersSub": "صف لكل عميل",
      "kpi.segments": "القطاعات", "kpi.segmentsSub": "اتحددت بمعامل السيليت",
      "kpi.silhouette": "السيليت (اختبار)", "kpi.silhouetteSub": "على عملاء ما شافهومش",
      "kpi.rows": "الصفوف النضيفة", "kpi.rowsSub": "من صفوف الفواتير الخام",
      "how.eyebrow": "إزاي بيشتغل", "how.title": "من الفواتير للقطاعات.",
      "how.lead": "تلات خطوات، نفس اللي في النوتبوك. كل رقم في الموقع جاي من الموديل المتدرب.",
      "how.s1t": "نضّف الداتا", "how.s1p": "شيل العملاء من غير كود، والإلغاءات، والمرتجعات، والتكرار.",
      "how.s2t": "ابنِ صفات العميل", "how.s2p": "حوّل صفوف الفواتير لصف واحد لكل عميل، وبعدها log و scale لكل صفة.",
      "how.s3t": "جمّع وسمّي", "how.s3p": "شغّل K-Means، قارنه بخط أساس، سمّي كل قطاع واختار الإجراء.",
      "clusters.eyebrow": "النتيجة", "clusters.title": "مين فعلاً بيشتري.",
      "clusters.chart": "العملاء حسب عدد الطلبات والإنفاق",
      "clusters.note": "{shown} من {total} عميل",
      "co.pct": "من العملاء", "co.rev": "من الإيراد", "co.spent": "متوسط الإنفاق", "co.orders": "متوسط الطلبات", "co.action": "الإجراء الجاي",
      "axis.x": "عدد الطلبات (log)", "axis.y": "إجمالي الإنفاق (log)",
      "an.eyebrow": "تحليل", "an.title": "صنّف عميل.",
      "an.lead": "ادخل أرقام سلوك عميل واحد. الموديل بيرجّع القطاع، والسبب، والإجراء اللي تاخده.",
      "an.formTitle": "بيانات العميل", "an.required": "كل الحقول مطلوبة.",
      "an.spent": "إجمالي الإنفاق (£)", "an.qty": "إجمالي الكمية (قطعة)", "an.orders": "عدد الطلبات",
      "an.aov": "متوسط قيمة الطلب (£)", "an.auto": "تلقائي",
      "an.spentHint": "مجموع كل اللي دفعه العميل.",
      "an.qtyHint": "القطع اللي اشتراها في كل الطلبات.",
      "an.ordersHint": "عدد الفواتير المختلفة كرقم صحيح.",
      "an.aovHint": "إجمالي الإنفاق ÷ عدد الطلبات، فمستحيل يتناقض.",
      "an.submit": "اعرف القطاع", "an.loading": "بيحدد القطاع…", "an.reset": "مسح",
      "si.title": "اللي محتاجه",
      "si.1": "أرقام عميل واحد على نفس السنة.",
      "si.2": "الإنفاق بالجنيه الإسترليني، والكمية والطلبات أرقام صحيحة.",
      "si.3": "متوسط قيمة الطلب بيتحسب لوحده.",
      "si.example": "مثال: £2,500 · 1,400 قطعة · 6 طلبات",
      "sr.title": "قواعد التحقق",
      "sr.1": "<strong>مطلوب:</strong> كل الحقول لازم تتملى.",
      "sr.2": "<strong>أرقام بس:</strong> الحروف والرموز مرفوضة.",
      "sr.3": "<strong>الإنفاق:</strong> أكبر من £0، وأقصى حاجة {max}.",
      "sr.4": "<strong>الكمية والطلبات:</strong> أرقام صحيحة، 1 على الأقل.",
      "sr.5": "<strong>الطلبات ≤ الكمية:</strong> كل طلب فيه قطعة على الأقل.",
      "sr.6": "الأخطاء بتظهر تحت الحقل، والزرار بيفضل شغال عشان تشوفها كلها مرة واحدة.",
      "se.title": "مش قادرين نوصل للموديل",
      "se.p": "أرقامك محفوظة. اتأكد من الاتصال وجرّب تاني. لو استمرت المشكلة، ممكن خدمة الموديل بتعيد التشغيل.",
      "se.retry": "جرّب تاني", "se.back": "رجوع للفورم",
      "sm.title": "مفيش نتيجة لسه",
      "sm.p": "املا الفورم واضغط <strong>اعرف القطاع</strong>. القطاع والسبب والإجراء التسويقي هيظهروا هنا.",
      "r.eyebrow": "النتيجة", "r.why": "ليه؟", "r.thisC": "العميل ده", "r.segAvg": "متوسط القطاع",
      "r.spent": "إجمالي الإنفاق", "r.qty": "إجمالي الكمية", "r.orders": "الطلبات", "r.aov": "متوسط قيمة الطلب",
      "r.rev": "من كل الإيراد", "r.revPer": "إيراد لكل عميل", "r.returned": "من المشتريات اترجعت",
      "r.rec": "تعمل إيه", "r.actions": "الإجراء التسويقي المقترح",
      "r.again": "عميل تاني", "r.all": "شوف كل القطاعات",
      "r.meta": "{pct}% من العملاء · {count} عميل",
      "v.required": "{field} مطلوب.", "v.number": "{field} لازم يكون رقم.",
      "v.spentMin": "الإنفاق لازم يكون أكبر من £0.", "v.spentMax": "الإنفاق أقصى حاجة {max}.",
      "v.whole": "{field} لازم يكون رقم صحيح (من غير كسور).", "v.min1": "{field} لازم يكون 1 على الأقل.",
      "v.ordersQty": "الطلبات متقدرش تكون أكتر من عدد القطع.",
      "v.fix": "صلّح حقل واحد عشان نكمل.", "v.fixPlural": "صلّح {n} حقول عشان نكمل.",
      "f.spent": "الإنفاق", "f.qty": "الكمية", "f.orders": "عدد الطلبات",
      "re.eyebrow": "النتائج", "re.title": "الموديل أداءه إيه؟",
      "re.lead": "الموديل اتبنى إزاي، وأداءه على عملاء ما شافهومش.",
      "re.intro": "اتدرّب على {train} عميل، واتختبر على {test} عميل ما شافهومش.",
      "re.kTitle": "اختيار K: معامل السيليت", "re.bTitle": "الموديل مقابل خط الأساس",
      "re.bNote": "معامل السيليت: كل ما زاد، العملاء أقرب لقطاعهم عن القطاع التاني.",
      "re.valueTitle": "القيمة التجارية", "re.shareLead": "نسبة العملاء مقابل نسبة الإيراد",
      "re.tableTitle": "القطاعات",
      "re.thSegment": "القطاع", "re.thCustomers": "العملاء", "re.thSpent": "متوسط الإنفاق",
      "re.thOrders": "متوسط الطلبات", "re.thAov": "متوسط قيمة الطلب", "re.thAction": "الإجراء",
      "re.kNote": "أعلى قيمة عند K = {k}، فالعملاء بينقسموا لـ {k} قطاعات.",
      "re.base1": "خط الأساس: تقسيم الإنفاق عند الوسيط", "re.base2": "K-Means (K = {k})",
      "re.ret": "{a}% مقابل {b}%", "re.retSub": "من القيمة اترجعت (عالي مقابل منخفض) · سهّل المرتجعات للقيمة العالية",
      "re.whatIf": "+{pct}% إيراد", "re.whatIfSub": "لو 10% من عملاء القيمة المنخفضة بقوا قيمة عالية (≈ {money})",
      "rk.clean": "صفوف نضيفة", "rk.cleanSub": "من {raw}", "rk.customers": "العملاء", "rk.customersSub": "80% تدريب · 20% اختبار",
      "rk.sil": "السيليت (اختبار)", "rk.silSub": "خط الأساس {b}", "rk.tree": "دقة شجرة القرار", "rk.treeSub": "خط الأساس {b}",
      "err.chart": "الرسم مش اتحمّل. اعمل ريفريش وجرّب تاني.",
      "err.results": "النتائج مش اتحمّلت. اعمل ريفريش وجرّب تاني.",
      "foot.left": "مبني على داتا UCI Online Retail · تقسيم العملاء بـ K-Means",
      "foot.right": "صنّف عميل ←"
    }
  };

  let lang = document.documentElement.lang === "ar" ? "ar" : "en";
  const t = (key, vars) => {
    const raw = (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
    return vars ? raw.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : raw;
  };

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#lang-label").textContent = lang === "ar" ? "EN" : "العربية";
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (DICT.en[key] !== undefined) el.innerHTML = t(key);
    });
    const path = (location.hash.replace(/^#/, "") || "/").split("?")[0];
    document.title = t("doc." + (routes[path] || "home"));
  }

  /* ---------------- theme ---------------- */
  const themeBtn = $("#theme");
  function currentTheme() { return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function setTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    try { localStorage.setItem("rs-theme", mode); } catch (_) { /* ignore */ }
  }
  themeBtn.addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark"));

  /* ---------------- API ---------------- */
  async function api(path, options = {}) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(path, {
        ...options,
        signal: ctrl.signal,
        headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      });
      let body = null;
      try { body = await res.json(); } catch (_) { /* non-JSON body */ }
      return { ok: res.ok, status: res.status, body };
    } finally {
      clearTimeout(timer);
    }
  }

  /* ---------------- router ---------------- */
  const routes = { "/": "home", "/analyze": "analyze", "/results": "results" };
  const loaded = {};

  function route() {
    const path = (location.hash.replace(/^#/, "") || "/").split("?")[0];
    const name = routes[path] || "home";
    $$(".page").forEach((p) => (p.hidden = p.id !== "page-" + name));
    $$(".nav a").forEach((a) => {
      const active = a.dataset.route === name;
      a.classList.toggle("is-active", active);
      active ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    document.title = t("doc." + name);
    closeMenu();
    if (name === "home") loadHome();
    if (name === "results") loadResults();
    if (name === "analyze" && !$("#side").children.length) renderSide("info");
  }

  const burger = $("#burger"), nav = $("#nav");
  function closeMenu() { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $("#nav-how").addEventListener("click", () => {
    if (routes[(location.hash.replace(/^#/, "") || "/").split("?")[0]] !== "home") {
      location.hash = "#/";
      setTimeout(() => $("#how").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } else {
      $("#how").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ---------------- HOME ---------------- */
  async function loadHome() {
    if (loaded.home) return;
    try {
      const [ov, rs] = await Promise.all([api("/api/overview"), api("/api/results")]);
      if (!ov.ok) throw new Error("overview");
      loaded.home = true;
      const cells = $$("#home-totals strong");
      [nf0.format(ov.body.customers), ov.body.segments, ov.body.silhouetteTest.toFixed(2), nf0.format(ov.body.rowsClean)]
        .forEach((v, i) => { if (cells[i]) { cells[i].textContent = v; cells[i].classList.remove("skeleton"); } });
      $("#step1-text").textContent =
        `${t("how.s1p")} ${nf0.format(ov.body.rowsRaw)} → ${nf0.format(ov.body.rowsClean)}.`;
      $("#scatter-note").textContent = t("clusters.note", { shown: nf0.format(ov.body.scatter.length), total: nf0.format(ov.body.scatterTotal) });
      drawScatter(ov.body.scatter, ov.body.segmentNames);
      if (rs.ok) {
        drawDonut(rs.body.segments, ov.body.customers);
        renderCohorts(rs.body.segments);
      }
    } catch (_) {
      $$("#home-totals strong").forEach((d) => { d.textContent = "—"; d.classList.remove("skeleton"); });
      $("#scatter").innerHTML = `<p class="note">${esc(t("err.chart"))}</p>`;
    }
  }

  /* 3D donut, drawn from the real segment shares */
  function drawDonut(segments, totalCustomers) {
    const CX = 320, CY = 246, RX = 196, RY = 116, rX = 100, rY = 60, DEPTH = 40;
    const D2R = Math.PI / 180;
    const spanOf = (s) => (s.customersPct / 100) * 360;
    const slices = [];
    let cursor = 210 - spanOf(segments[0]) / 2; // first slice centred upper-left
    segments.forEach((s, i) => {
      const span = spanOf(s);
      slices.push({
        seg: s,
        a0: cursor * D2R,
        a1: (cursor + span) * D2R,
        mid: (cursor + span / 2) * D2R,
        top: i === 0 ? "#5f55dd" : "#e89340",
        wall: i === 0 ? "#2b2380" : "#a35b07",
        id: "cap" + i,
      });
      cursor += span;
    });
    const px = (rx, ry, a) => [CX + rx * Math.cos(a), CY + ry * Math.sin(a)];
    const path = (g, dy = 0) => {
      const [x0, y0] = px(RX, RY, g.a0), [x1, y1] = px(RX, RY, g.a1);
      const [u1, v1] = px(rX, rY, g.a1), [u0, v0] = px(rX, rY, g.a0);
      const large = g.a1 - g.a0 > Math.PI ? 1 : 0;
      return `M${x0.toFixed(1)} ${(y0 + dy).toFixed(1)} A${RX} ${RY} 0 ${large} 1 ${x1.toFixed(1)} ${(y1 + dy).toFixed(1)} `
        + `L${u1.toFixed(1)} ${(v1 + dy).toFixed(1)} A${rX} ${rY} 0 ${large} 0 ${u0.toFixed(1)} ${(v0 + dy).toFixed(1)} Z`;
    };
    const defs = slices.map((g) => `
      <linearGradient id="${g.id}" x2=".6" y2="1">
        <stop stop-color="${g.top}" stop-opacity="1"></stop><stop offset="1" stop-color="${g.wall}"></stop>
      </linearGradient>`).join("");
    const walls = slices.map((g) => `<path d="${path(g, DEPTH)}" fill="${g.wall}" opacity=".92"></path>`).join("");
    const faces = slices.map((g) => `<path d="${path(g)}" fill="url(#${g.id})" stroke="rgba(255,255,255,.5)" stroke-width="1.4"></path>`).join("");
    const dots = slices.map((g) => {
      const [dx, dy] = px((RX + rX) / 2, (RY + rY) / 2, g.mid);
      const anchor = g.mid > Math.PI * 0.55 && g.mid < Math.PI * 1.45 ? [196, 96] : [452, 424];
      return `<line x1="${anchor[0]}" y1="${anchor[1]}" x2="${dx.toFixed(1)}" y2="${dy.toFixed(1)}" stroke="currentColor" stroke-width="1.2" opacity=".45"></line>
        <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="5.5" fill="var(--card)" stroke="currentColor" stroke-width="1.4" opacity=".9"></circle>`;
    }).join("");
    $("#donut").innerHTML = `
      <svg viewBox="0 0 640 510" role="img" aria-label="${esc(segments.map((s) => s.short + " " + s.customersPct + "%").join(", "))}">
        <defs>${defs}<filter id="soft" x="-40%" y="-60%" width="180%" height="240%"><feGaussianBlur stdDeviation="16"></feGaussianBlur></filter></defs>
        <g stroke="var(--line)" fill="none" opacity=".7">
          <ellipse cx="320" cy="272" rx="285" ry="196" stroke-dasharray="4 7"></ellipse>
          <ellipse cx="320" cy="272" rx="262" ry="178"></ellipse>
        </g>
        <ellipse cx="322" cy="${CY + DEPTH + 30}" rx="206" ry="118" fill="#382336" opacity=".2" filter="url(#soft)"></ellipse>
        <g>${walls}</g>
        <ellipse cx="320" cy="${CY + DEPTH * 0.82}" rx="${rX}" ry="${rY}" fill="var(--bg)"></ellipse>
        <g>${faces}</g>
        <g color="var(--mute)">${dots}</g>
        <text x="320" y="${CY - 4}" text-anchor="middle" font-size="34" font-weight="700" fill="var(--ink)" letter-spacing="-1">${nf0.format(totalCustomers)}</text>
        <text x="320" y="${CY + 18}" text-anchor="middle" font-size="13" fill="var(--mute)">${esc(t("kpi.customers"))}</text>
      </svg>`;

    const chips = segments.map((s, i) => {
      const low = s.key === "low";
      const icon = low
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5V12l3 2"></path></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"></path></svg>';
      return `<div class="chip ${low ? "chip--low" : "chip--high"}" dir="ltr">${icon}<span>${esc(s.short)}</span> <b>${s.customersPct}%</b></div>`;
    }).join("");
    $("#donut-chips").innerHTML = chips;
  }

  function renderCohorts(segments) {
    $("#home-cohorts").innerHTML = segments.map((s) => {
      const low = s.key === "low";
      return `<article class="panel cohort">
        <div class="row">
          <h3 dir="auto"><span class="dot ${low ? "dot--low" : ""}" aria-hidden="true"></span>${esc(s.short)}<span>${s.customersPct}%</span></h3>
        </div>
        <p dir="auto">${esc(s.action)}</p>
        <div class="numbers">
          <div><small>${esc(t("co.spent"))}</small><strong>${gbp0(s.avgSpent)}</strong></div>
          <div><small>${esc(t("co.orders"))}</small><strong>${s.avgOrders.toFixed(2)}</strong></div>
          <div><small>${esc(t("co.rev"))}</small><strong>${s.revenuePct}%</strong></div>
        </div>
      </article>`;
    }).join("");
  }

  function drawScatter(points, segNames) {
    const W = 520, H = 330, L = 44, R = 14, T = 14, B = 40;
    const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
    const [x0, x1] = [Math.min(...xs) - 0.1, Math.max(...xs) + 0.1];
    const [y0, y1] = [Math.min(...ys) - 0.3, Math.max(...ys) + 0.3];
    const sx = (v) => L + ((v - x0) / (x1 - x0)) * (W - L - R);
    const sy = (v) => H - B - ((v - y0) / (y1 - y0)) * (H - T - B);
    const isLow = (seg) => (segNames[seg] || {}).key === "low";
    let g = `<line class="grid-line" x1="${L}" y1="${T}" x2="${L}" y2="${H - B}"></line>
             <line class="grid-line" x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}"></line>`;
    [...points].sort((a) => (isLow(a.segment) ? -1 : 1)).forEach((p) => {
      const cx = sx(p.x), cy = sy(p.y);
      g += isLow(p.segment)
        ? `<path d="M${cx} ${cy - 4.2} L${cx + 4} ${cy + 3.2} L${cx - 4} ${cy + 3.2}Z" fill="var(--seg-low)" opacity=".8"></path>`
        : `<circle cx="${cx}" cy="${cy}" r="3.3" fill="var(--seg-high)" opacity=".72"></circle>`;
    });
    g += `<text class="axis-label" x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle">${esc(t("axis.x"))}</text>`;
    g += `<text class="axis-label" transform="translate(13 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">${esc(t("axis.y"))}</text>`;
    $("#scatter").innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
    const names = Object.entries(segNames).sort((a, b) => (a[1].key === "high" ? -1 : 1));
    $("#scatter-legend").innerHTML = names.map(([, v]) => v.key === "low"
      ? `<li><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1L11 10H1Z" fill="var(--seg-low)"></path></svg>${esc(v.short)}</li>`
      : `<li><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="var(--seg-high)"></circle></svg>${esc(v.short)}</li>`).join("");
  }

  /* ---------------- ANALYZE ---------------- */
  const form = $("#form"), side = $("#side"), grid = $("#analyze-grid");
  const fieldNames = ["totalSpent", "totalQuantity", "totalOrders"];
  const fieldKey = { totalSpent: "f.spent", totalQuantity: "f.qty", totalOrders: "f.orders" };
  let lastPayload = null;
  let sideState = { kind: "info", data: null };

  const parseNum = (text) => {
    const t2 = String(text).replace(/[,\s]/g, "");
    if (t2 === "") return null;
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t2)) return NaN;
    return Number(t2);
  };

  function validate() {
    const errors = {}, values = {};
    for (const f of fieldNames) {
      const raw = $("#" + f).value.trim();
      const label = t(fieldKey[f]);
      if (!raw) { errors[f] = t("v.required", { field: label }); continue; }
      const n = parseNum(raw);
      if (Number.isNaN(n)) { errors[f] = t("v.number", { field: label }); continue; }
      values[f] = n;
    }
    if ("totalSpent" in values) {
      if (values.totalSpent <= 0) errors.totalSpent = t("v.spentMin");
      else if (values.totalSpent > MAX_SPENDING) errors.totalSpent = t("v.spentMax", { max: "£" + nf0.format(MAX_SPENDING) });
    }
    for (const f of ["totalQuantity", "totalOrders"]) {
      if (f in values && !(f in errors)) {
        const label = t(fieldKey[f]);
        if (!Number.isInteger(values[f])) errors[f] = t("v.whole", { field: label });
        else if (values[f] < 1) errors[f] = t("v.min1", { field: label });
      }
    }
    if (!errors.totalQuantity && !errors.totalOrders && "totalQuantity" in values && "totalOrders" in values
        && values.totalOrders > values.totalQuantity) {
      errors.totalOrders = t("v.ordersQty");
    }
    return { values, errors };
  }

  function showErrors(errors) {
    const keys = Object.keys(errors);
    fieldNames.forEach((f) => {
      const box = $(`[data-field="${f}"]`), msg = $("#err-" + f), input = $("#" + f);
      const has = f in errors;
      box.classList.toggle("has-error", has);
      msg.hidden = !has;
      msg.textContent = has ? errors[f] : "";
      input.setAttribute("aria-invalid", has ? "true" : "false");
    });
    const alert = $("#form-alert");
    if (keys.length) {
      alert.hidden = false;
      alert.textContent = keys.length === 1 ? t("v.fix", { n: keys.length }) : t("v.fixPlural", { n: keys.length });
    } else {
      alert.hidden = true;
    }
  }

  function updateAov() {
    const s = parseNum($("#totalSpent").value), o = parseNum($("#totalOrders").value);
    const out = $("#avgOrderValue");
    out.value = s > 0 && Number.isInteger(o) && o >= 1 ? nf2.format(s / o) : "";
  }

  // friendly formatting: 2500 -> 2,500.00 on blur, plain number on focus
  function formatOnBlur(id, decimals) {
    const el = $("#" + id);
    el.addEventListener("focus", () => { el.value = el.value.replace(/,/g, ""); });
    el.addEventListener("blur", () => {
      const n = parseNum(el.value);
      if (n !== null && !Number.isNaN(n) && (decimals || Number.isInteger(n))) {
        el.value = decimals ? nf2.format(n) : nf0.format(n);
      }
      updateAov();
    });
  }
  formatOnBlur("totalSpent", true);
  formatOnBlur("totalQuantity", false);
  formatOnBlur("totalOrders", false);
  fieldNames.forEach((f) => $("#" + f).addEventListener("input", () => {
    updateAov();
    const box = $(`[data-field="${f}"]`);
    if (box.classList.contains("has-error")) {      // clear the error as soon as the user edits
      box.classList.remove("has-error"); $("#err-" + f).hidden = true;
    }
  }));

  function setLoading(on) {
    const btn = $("#btn-submit");
    btn.disabled = on;
    btn.classList.toggle("is-loading", on);
    $(".btn__label", btn).textContent = on ? t("an.loading") : t("an.submit");
    btn.setAttribute("aria-busy", String(on));
  }

  async function submit(payload) {
    setLoading(true);
    try {
      const { ok, status, body } = await api("/api/segment", { method: "POST", body: JSON.stringify(payload) });
      if (ok) { showErrors({}); renderSide("result", body); return; }
      if (status === 422 && body && body.fields) {       // server-side validation
        showErrors(body.fields); renderSide("rules"); return;
      }
      renderSide("error");
    } catch (_) {
      renderSide("error");
    } finally {
      setLoading(false);
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if ($("#btn-submit").disabled) return;
    const { values, errors } = validate();
    if (Object.keys(errors).length) {
      showErrors(errors); renderSide("rules");
      const first = fieldNames.find((f) => f in errors); if (first) $("#" + first).focus();
      return;
    }
    showErrors({});
    lastPayload = { totalSpent: values.totalSpent, totalQuantity: values.totalQuantity, totalOrders: values.totalOrders };
    submit(lastPayload);
  });

  function resetForm(focus = true) {
    form.reset(); showErrors({}); updateAov(); lastPayload = null;
    renderSide("empty");
    if (focus) $("#totalSpent").focus();
  }
  $("#btn-reset").addEventListener("click", () => resetForm());

  /* right-hand column */
  function renderSide(kind, data) {
    sideState = { kind, data: data || null };
    grid.classList.toggle("has-result", kind === "result");
    let html = "";
    if (kind === "info") {
      html = `<div class="panel"><h3>${t("si.title")}</h3><ul>
        <li>${t("si.1")}</li><li>${t("si.2")}</li><li>${t("si.3")}</li></ul>
        <p class="example">${t("si.example")}</p></div>`;
    } else if (kind === "rules") {
      html = `<div class="panel"><h3>${t("sr.title")}</h3><ul>
        <li>${t("sr.1")}</li><li>${t("sr.2")}</li>
        <li>${t("sr.3", { max: "£" + nf0.format(MAX_SPENDING) })}</li>
        <li>${t("sr.4")}</li><li>${t("sr.5")}</li><li>${t("sr.6")}</li></ul></div>`;
    } else if (kind === "error") {
      html = `<div class="panel state state--error" role="alert"><div class="state__icon">!</div>
        <h3>${t("se.title")}</h3><p>${t("se.p")}</p>
        <div class="actions" style="justify-content:center">
          <button class="primary" id="retry" type="button">${t("se.retry")}</button>
          <button class="secondary" id="back" type="button">${t("se.back")}</button>
        </div></div>`;
    } else if (kind === "empty") {
      html = `<div class="panel state state--empty"><div class="state__icon">?</div>
        <h3>${t("sm.title")}</h3><p>${t("sm.p")}</p></div>`;
    } else if (kind === "result") {
      html = resultCard(data);
    }
    side.innerHTML = html;
    const retry = $("#retry"), back = $("#back"), again = $("#again");
    if (retry) retry.addEventListener("click", () => lastPayload && submit(lastPayload));
    if (back) back.addEventListener("click", () => { renderSide("info"); $("#totalSpent").focus(); });
    if (again) again.addEventListener("click", () => resetForm());
    if (kind === "result" && window.matchMedia("(max-width: 1000px)").matches) {
      side.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resultCard(r) {
    const low = r.segmentKey === "low";
    const row = (label, mine, avg) => `<tr><td>${label}</td><td>${mine}</td><td>${avg}</td></tr>`;
    return `<article class="panel result ${low ? "result--low" : ""}">
      <p class="eyebrow"><i></i>${t("r.eyebrow")}</p>
      <h2 class="result__name" dir="auto"><span class="dot"></span>${esc(r.segment)}</h2>
      <div class="result__meta">${t("r.meta", { pct: r.customersPct, count: nf0.format(r.customersCount) })}</div>
      <p dir="auto">${esc(r.description)}</p>
      <div class="why"><strong>${t("r.why")}</strong> <span dir="auto">${esc(r.why)}</span></div>
      <table class="cmp"><thead><tr><th></th><th>${t("r.thisC")}</th><th>${t("r.segAvg")}</th></tr></thead><tbody>
        ${row(t("r.spent"), gbp(r.customer.totalSpent), gbp(r.segmentAverage.totalSpent))}
        ${row(t("r.qty"), nf0.format(r.customer.totalQuantity), nf0.format(r.segmentAverage.totalQuantity))}
        ${row(t("r.orders"), nf0.format(r.customer.totalOrders), r.segmentAverage.totalOrders)}
        ${row(t("r.aov"), gbp(r.customer.avgOrderValue), gbp(r.segmentAverage.avgOrderValue))}
      </tbody></table>
      <div class="tiles">
        <div class="tile-stat"><b>${r.tiles.revenuePct}%</b><span>${t("r.rev")}</span></div>
        <div class="tile-stat"><b>${gbp0(r.tiles.revenuePerCustomer)}</b><span>${t("r.revPer")}</span></div>
        <div class="tile-stat"><b>${r.tiles.returnedPct}%</b><span>${t("r.returned")}</span></div>
      </div>
      <h4 dir="auto">${esc(r.recommendTitle)}</h4>
      <div class="chips">${r.recommend.map((p) => `<span dir="auto">${esc(p)}</span>`).join("")}</div>
      <h4>${t("r.actions")}</h4>
      <ul>${r.actions.map((a) => `<li><span dir="auto">${esc(a)}</span></li>`).join("")}</ul>
      <div class="actions">
        <button class="primary" id="again" type="button">${t("r.again")}</button>
        <a class="secondary" href="#/results">${t("r.all")}</a>
      </div></article>`;
  }

  /* ---------------- RESULTS ---------------- */
  async function loadResults() {
    if (loaded.results) return;
    try {
      const { ok, body } = await api("/api/results");
      if (!ok) throw new Error("results");
      loaded.results = true;
      renderResults(body);
    } catch (_) {
      $("#results-intro").textContent = t("err.results");
    }
  }

  function renderResults(d) {
    $("#results-intro").textContent = t("re.intro", { train: nf0.format(d.train), test: nf0.format(d.test) });

    $("#kpis").innerHTML = [
      [t("rk.clean"), nf0.format(d.rowsClean), t("rk.cleanSub", { raw: nf0.format(d.rowsRaw) })],
      [t("rk.customers"), nf0.format(d.customers), t("rk.customersSub")],
      [t("rk.sil"), d.silhouetteTest.toFixed(3), t("rk.silSub", { b: d.baselineSilhouette.toFixed(3) })],
      [t("rk.tree"), d.treeAccuracy.toFixed(1) + "%", t("rk.treeSub", { b: d.treeBaselineAccuracy.toFixed(1) + "%" })],
    ].map(([a, b, c]) => `<div><small>${a}</small><strong>${b}</strong><span>${c}</span></div>`).join("");

    const max = Math.max(...d.kTable.map((r) => r.silhouette));
    $("#k-bars").innerHTML = d.kTable.map((r) => {
      const best = r.k === d.optimalK;
      return `<div class="bar ${best ? "bar--best" : ""}"><span class="bar__val">${r.silhouette.toFixed(2)}</span>
        <div class="bar__col" style="height:${Math.round((r.silhouette / max) * 140)}px"></div><span>K=${r.k}</span></div>`;
    }).join("");
    $("#k-note").textContent = t("re.kNote", { k: d.optimalK });

    const top = Math.max(d.silhouetteTest, d.baselineSilhouette) * 1.05;
    $("#baseline-bars").innerHTML = [
      [t("re.base1"), d.baselineSilhouette, "fill--grey"],
      [t("re.base2", { k: d.optimalK }), d.silhouetteTest, ""],
    ].map(([n, v, cls]) => `<div class="hbar"><span>${n}</span><div class="track"><div class="fill ${cls}" style="width:${(v / top) * 100}%"></div></div><b>${v.toFixed(3)}</b></div>`).join("");

    $("#share-bars").innerHTML = d.segments.map((s) => `
      <div class="share ${s.key === "low" ? "share--low" : ""}">
        <div class="share__name" dir="auto">${esc(s.short)}</div>
        <div class="share__row"><div class="track"><div class="fill fill--light" style="width:${s.customersPct}%"></div></div><b>${s.customersPct}% ${t("co.pct")}</b></div>
        <div class="share__row"><div class="track"><div class="fill" style="width:${s.revenuePct}%"></div></div><b>${s.revenuePct}% ${t("co.rev")}</b></div>
      </div>`).join("");

    const hi = d.segments.find((s) => s.key === "high"), lo = d.segments.find((s) => s.key === "low");
    let callouts = "";
    if (hi && lo) {
      callouts += `<div class="callout"><b>${t("re.ret", { a: hi.returnedPct, b: lo.returnedPct })}</b><span>${t("re.retSub")}</span></div>`;
    }
    if (d.whatIf) {
      callouts += `<div class="callout"><b>${t("re.whatIf", { pct: Math.round(d.whatIf.increase_pct) })}</b>
        <span>${t("re.whatIfSub", { money: "£" + nf0.format(Math.round(d.whatIf.extra_revenue / 1000)) + "k" })}</span></div>`;
    }
    $("#callouts").innerHTML = callouts;

    $("#segments-table tbody").innerHTML = d.segments.map((s) => `<tr>
      <td><span class="seg-chip ${s.key === "low" ? "seg-chip--low" : ""}" dir="auto">${esc(s.short)}</span></td>
      <td>${nf0.format(s.customers)} (${s.customersPct}%)</td><td>${gbp(s.avgSpent)}</td>
      <td>${s.avgOrders.toFixed(2)}</td><td>${gbp(s.avgOrderValue)}</td><td dir="auto">${esc(s.action)}</td></tr>`).join("");
  }

  /* ---------------- language switch ---------------- */
  $("#lang").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("rs-lang", lang); } catch (_) { /* ignore */ }
    applyLanguage();
    loaded.home = false;
    loaded.results = false;
    route();
    if (sideState.kind !== "info" || $("#side").children.length) renderSide(sideState.kind, sideState.data);
  });

  /* ---------------- boot ---------------- */
  applyLanguage();
  window.addEventListener("hashchange", route);
  route();
})();
