// Controlador da interface, persistência em localStorage e exportação para PDF
(function () {
  const requestedDay = new URLSearchParams(location.search).get("dia");
  const intakeSection = document.getElementById("intake-section");
  const planSection = document.getElementById("plan-section");
  const headerActions = document.getElementById("header-actions");
  const form = document.getElementById("anamnese-form");
  const formError = document.getElementById("form-error");

  const btnEditProfile = document.getElementById("btn-edit-profile");
  const btnCancelProfile = document.getElementById("btn-cancel-profile");
  const btnExportPdf = document.getElementById("btn-export-pdf");
  const btnCopyShopping = document.getElementById("btn-copy-shopping");
  const btnClearChecks = document.getElementById("btn-clear-checks");

  const COMMON_FOODS = [
    {
      group: "Proteínas e Ovos",
      items: [
        { label: "Frango", value: "frango" },
        { label: "Carne bovina / Patinho", value: "patinho" },
        { label: "Peixe / Tilápia", value: "tilapia" },
        { label: "Ovo", value: "ovo" },
        { label: "Whey Protein (suplemento)", value: "whey" },
        { label: "Tofu", value: "tofu" },
        { label: "Grão-de-bico", value: "grao-de-bico" },
        { label: "Lentilha", value: "lentilha" }
      ]
    },
    {
      group: "Carboidratos e Grãos",
      items: [
        { label: "Arroz", value: "arroz" },
        { label: "Feijão carioca", value: "feijao carioca" },
        { label: "Feijão preto", value: "feijao preto" },
        { label: "Batata inglesa / Purê", value: "batata inglesa" },
        { label: "Batata-doce", value: "batata-doce" },
        { label: "Pão francês", value: "pao frances" },
        { label: "Pão integral", value: "pao de forma integral" },
        { label: "Tapioca", value: "tapioca" },
        { label: "Cuscuz / Flocão de milho", value: "cuscuz" },
        { label: "Aveia", value: "aveia" }
      ]
    },
    {
      group: "Frutas e Legumes",
      items: [
        { label: "Mamão", value: "mamao" },
        { label: "Banana", value: "banana" },
        { label: "Maçã", value: "maca" },
        { label: "Pera", value: "pera" },
        { label: "Abacaxi", value: "abacaxi" },
        { label: "Morango", value: "morango" },
        { label: "Abacate", value: "abacate" },
        { label: "Brócolis", value: "brocolis" },
        { label: "Abobrinha", value: "abobrinha" },
        { label: "Cenoura", value: "cenoura" },
        { label: "Vagem", value: "vagem" },
        { label: "Chuchu", value: "chuchu" },
        { label: "Abóbora", value: "abobora" },
        { label: "Tomate / Alface", value: "tomate/alface" }
      ]
    },
    {
      group: "Laticínios, Sementes e Outros",
      items: [
        { label: "Iogurte natural", value: "iogurte" },
        { label: "Queijo minas", value: "queijo minas" },
        { label: "Ricota", value: "ricota" },
        { label: "Requeijão", value: "requeijao" },
        { label: "Leite vegetal / Soja", value: "soja" },
        { label: "Pasta de amendoim", value: "pasta de amendoim" },
        { label: "Amendoim / Castanhas", value: "amendoim" },
        { label: "Chia", value: "chia" },
        { label: "Cacau", value: "cacau" }
      ]
    }
  ];

  let currentPlan = null;
  let activeDayIndex = /^[0-6]$/.test(requestedDay) ? Number(requestedDay) : (new Date().getDay() + 6) % 7;
  let checkedItems = readLocal(planKeys.checks) || {};
  let planSaved = true;
  let selectedDislikes = new Set();
  let foodSearchQuery = "";
  let customMealHours = {};

  function normalizeSearch(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function saveLocal(key, data) {
    try {
      writeLocal(key, data);
      return true;
    } catch {
      if (!document.getElementById("save-warning")) {
        const notice = document.createElement("p");
        notice.id = "save-warning";
        notice.className = "form-error no-print";
        notice.setAttribute("role", "alert");
        notice.textContent = "Não foi possível salvar as alterações neste dispositivo. Salve o plano em PDF antes de sair.";
        intakeSection.before(notice);
      }
      return false;
    }
  }

  function saveCheckedItems() {
    // Não grave a lista de um plano temporário sobre as compras do plano anterior.
    if (planSaved) saveLocal(planKeys.checks, checkedItems);
  }

  function savePlan(plan, newProfile) {
    const saveAll = newProfile || !planSaved;
    planSaved = saveLocal(planKeys.plan, plan);
    if (planSaved && saveAll) {
      saveLocal(planKeys.profile, plan.profile);
      saveCheckedItems();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fillFormFromProfile(profile) {
    if (!profile) return;
    form.nome.value = profile.nome || "";
    form.objetivo.value = profile.objetivo || "emagrecimento";
    form.sexo.value = profile.sexo || "F";
    form.idade.value = profile.idade || 45;
    form.peso.value = profile.peso || 72;
    form.altura.value = profile.altura || 168;
    form.atividade.value = profile.atividade || "leve";
    form.refeicoes.value = String(profile.refeicoes || 4);
    form.variacao.value = profile.variacao || "variada";
    if (form.habilidade) form.habilidade.value = profile.habilidade || "intermediaria";
    const chkTrabalha = document.getElementById("trabalha_atualmente");
    const worksCurrently =
      typeof profile.trabalha_atualmente === "boolean"
        ? profile.trabalha_atualmente
        : (profile.rotina_trabalho || "nao_trabalha") !== "nao_trabalha";
    if (chkTrabalha) chkTrabalha.checked = worksCurrently;
    if (form.rotina_trabalho) {
      form.rotina_trabalho.value = worksCurrently
        ? (profile.rotina_trabalho || "fora_dia_todo")
        : "nao_trabalha";
    }
    if (form.armazenamento_trabalho) {
      form.armazenamento_trabalho.value = worksCurrently
        ? (profile.armazenamento_trabalho || "geladeira_micro")
        : "em_casa";
    }
    const fmt = window.DietEngine && window.DietEngine.formatHour;
    const setTimePair = (rangeId, timeId, val) => {
      const rEl = document.getElementById(rangeId);
      const tEl = document.getElementById(timeId);
      if (rEl) rEl.value = String(val);
      if (tEl && fmt) tEl.value = fmt(val);
    };
    setTimePair("hora_acorda", "time_hora_acorda", profile.hora_acorda ?? 6);
    setTimePair("trabalho_inicio", "time_trabalho_inicio", profile.trabalho_inicio ?? 7);
    setTimePair("trabalho_fim", "time_trabalho_fim", profile.trabalho_fim ?? 17);
    setTimePair("hora_treino", "time_hora_treino", profile.hora_treino ?? 18);
    setTimePair("hora_dorme", "time_hora_dorme", profile.hora_dorme ?? 22.5);
    customMealHours = profile.customMealHours ? { ...profile.customMealHours } : {};
    form.aversoes.value = profile.aversoes || "";

    const restSet = new Set(profile.restricoes || []);
    form.querySelectorAll('input[name="restricoes"]').forEach((cb) => {
      cb.checked = restSet.has(cb.value);
    });

    const doencasSet = new Set(profile.doencas || []);
    form.querySelectorAll('input[name="doencas"]').forEach((cb) => {
      cb.checked = doencasSet.has(cb.value);
    });

    if (form.nivel_renal) {
      if (profile.nivel_renal && profile.nivel_renal !== "nenhuma") {
        form.nivel_renal.value = profile.nivel_renal;
        const chkRenal = document.getElementById("chk_renal_alerta");
        if (chkRenal) chkRenal.checked = true;
      } else if (doencasSet.has("renal_alerta")) {
        form.nivel_renal.value = "drc_conservador";
      } else {
        form.nivel_renal.value = "nenhuma";
      }
    }

    selectedDislikes = new Set(profile.aversoesSelecionadas || []);
    renderDislikesPicker();
    updateSchedulePreview();
  }

  function readProfileFromForm() {
    const restricoes = [];
    form.querySelectorAll('input[name="restricoes"]:checked').forEach((cb) => {
      restricoes.push(cb.value);
    });

    const doencas = [];
    form.querySelectorAll('input[name="doencas"]:checked').forEach((cb) => {
      doencas.push(cb.value);
    });

    const nivelRenal = form.nivel_renal ? form.nivel_renal.value : "nenhuma";
    if (nivelRenal !== "nenhuma" && !doencas.includes("renal_alerta")) {
      doencas.push("renal_alerta");
    }

    const chkTrabalha = document.getElementById("trabalha_atualmente");
    const trabalhaAtualmente = chkTrabalha ? chkTrabalha.checked : true;
    const rotinaTrabalho = !trabalhaAtualmente
      ? "nao_trabalha"
      : (form.rotina_trabalho ? form.rotina_trabalho.value : "casa");
    const armazenamentoTrabalho =
      !trabalhaAtualmente || rotinaTrabalho === "casa" || rotinaTrabalho === "nao_trabalha"
        ? "em_casa"
        : (form.armazenamento_trabalho ? form.armazenamento_trabalho.value : "geladeira_micro");

    const readExactHour = (timeId, rangeId, fallback) => {
      const tEl = document.getElementById(timeId);
      const parsed =
        tEl && window.DietEngine && window.DietEngine.parseTimeStr
          ? window.DietEngine.parseTimeStr(tEl.value)
          : null;
      if (parsed !== null) return parsed;
      const rEl = document.getElementById(rangeId);
      return rEl ? Number(rEl.value) : fallback;
    };

    return {
      nome: form.nome.value.trim(),
      objetivo: form.objetivo.value,
      sexo: form.sexo.value,
      idade: Number(form.idade.value),
      peso: Number(form.peso.value),
      altura: Number(form.altura.value),
      atividade: form.atividade.value,
      refeicoes: Number(form.refeicoes.value),
      variacao: form.variacao.value,
      habilidade: form.habilidade ? form.habilidade.value : "intermediaria",
      trabalha_atualmente: trabalhaAtualmente,
      rotina_trabalho: rotinaTrabalho,
      armazenamento_trabalho: armazenamentoTrabalho,
      hora_acorda: readExactHour("time_hora_acorda", "hora_acorda", 6),
      trabalho_inicio: readExactHour("time_trabalho_inicio", "trabalho_inicio", 7),
      trabalho_fim: readExactHour("time_trabalho_fim", "trabalho_fim", 17),
      hora_treino: readExactHour("time_hora_treino", "hora_treino", 18),
      hora_dorme: readExactHour("time_hora_dorme", "hora_dorme", 22.5),
      customMealHours: { ...customMealHours },
      restricoes,
      doencas,
      nivel_renal: nivelRenal,
      aversoesSelecionadas: Array.from(selectedDislikes),
      aversoes: form.aversoes.value.trim()
    };
  }

  function clearFormError() {
    const invalid = form.querySelector('[aria-invalid="true"]');
    if (invalid) {
      invalid.removeAttribute("aria-invalid");
      invalid.removeAttribute("aria-describedby");
    }
    formError.hidden = true;
  }

  function validateProfile(panel) {
    clearFormError();
    const messages = {
      nome: "Informe o seu nome.",
      idade: "Informe a idade em anos completos, entre 16 e 100.",
      peso: "Informe o peso entre 35 e 250 kg, com até uma casa decimal.",
      altura: "Informe a altura em centímetros inteiros, entre 130 e 220."
    };
    const bedtime = document.getElementById("time_hora_dorme");
    const wake = document.getElementById("time_hora_acorda");
    if (bedtime.value && bedtime.value === wake.value) {
      messages.time_hora_dorme = "Escolha horários diferentes para acordar e dormir.";
    }
    const invalid = [...panel.querySelectorAll("input:not([type=range]), select")].find(field =>
      !field.disabled && (!field.validity.valid || (field.required && !field.value.trim()) ||
        (field === bedtime && messages.time_hora_dorme))
    );
    if (!invalid) return true;
    switchIntakeTab(invalid.closest(".intake-panel").id);
    formError.textContent = messages[invalid.id] || invalid.validationMessage || "Confira este campo.";
    formError.hidden = false;
    invalid.setAttribute("aria-invalid", "true");
    invalid.setAttribute("aria-describedby", formError.id);
    invalid.focus();
    return false;
  }

  form.addEventListener("input", event => {
    if (event.target.hasAttribute("aria-invalid")) clearFormError();
  });

  function renderMetrics(plan) {
    const { targets, weeklyAvg } = plan;
    const clampRatio = (val, target) =>
      target > 0 ? Math.min(1, Math.max(0.08, Number((val / target).toFixed(2)))) : 1;

    const items = [
      {
        label: "Calorias por dia",
        value: `${weeklyAvg.kcal} kcal`,
        sub: `Meta calculada: ${targets.kcal} kcal (GET ${targets.get} kcal)`,
        ratio: clampRatio(weeklyAvg.kcal, targets.kcal)
      },
      {
        label: "Proteínas",
        value: `${weeklyAvg.protein} g`,
        sub: `Meta diária: ${targets.protein} g`,
        ratio: clampRatio(weeklyAvg.protein, targets.protein)
      },
      {
        label: "Carboidratos",
        value: `${weeklyAvg.carbs} g`,
        sub: `Meta diária: ${targets.carbs} g`,
        ratio: clampRatio(weeklyAvg.carbs, targets.carbs)
      },
      {
        label: "Gorduras",
        value: `${weeklyAvg.fat} g`,
        sub: `Meta diária: ${targets.fat} g`,
        ratio: clampRatio(weeklyAvg.fat, targets.fat)
      },
      {
        label: "Fibras",
        value: `${weeklyAvg.fiber} g`,
        sub: `Meta mínima: ${targets.fiber} g`,
        ratio: clampRatio(weeklyAvg.fiber, targets.fiber)
      },
      {
        label: "Hidratação",
        value: targets.waterDisplay || "2,5 L",
        sub: targets.waterSub || "Estimativa de ~35 ml/kg/dia",
        ratio: 1,
        isWarn: Boolean(targets.waterRestricted)
      }
    ];

    document.getElementById("metrics-grid").innerHTML = items
      .map(
        (m, i) => `
      <div class="metric-box${m.isWarn ? " is-warn" : ""}">
        <span class="metric-label">${vivaIcon(["fire","strength","leaf","water","chart","water"][i])}${escapeHtml(m.label)}</span>
        <span class="metric-value">${escapeHtml(m.value)}</span>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="--progress: ${m.ratio};"></div>
        </div>
        <span class="metric-sub">${escapeHtml(m.sub)}</span>
      </div>
    `
      )
      .join("");

    document.getElementById("transparency-note").textContent =
      "Base nutricional TACO/TBCA e USDA. Medidas caseiras convertidas (como fio de azeite, colher de chia e unidades de ovos/frutas) aparecem sinalizadas como estimativa.";

    const banner = document.getElementById("clinical-guidelines-banner");
    const guidelines = plan.appliedGuidelines || [];
    if (banner) {
      if (guidelines.length > 0) {
        banner.innerHTML = `
          <strong class="guidelines-title">Como seu plano foi adaptado</strong>
          <ul class="guidelines-list">
            ${guidelines.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}
          </ul>
        `;
        banner.hidden = false;
      } else {
        banner.innerHTML = "";
        banner.hidden = true;
      }
    }
  }

  function ingredientList(recipe) {
    return recipe.ingredients
      .map((ing) => {
        const estBadge = ing.estimated ? '<span class="badge-estimate">estimativa</span>' : "";
        const hint = ing.unitHint ? ` (${escapeHtml(ing.unitHint)})` : "";
        const kcalText = typeof ing.kcal === "number" ? ` <span class="ing-kcal">(${ing.kcal} kcal)</span>` : "";
        return `<li><strong>${escapeHtml(ing.grams)} g</strong> de ${escapeHtml(ing.name)}${hint}${kcalText}${estBadge}</li>`;
      })
      .join("");
  }

  function renderMeal(m, mealIdx, isPrint) {
    const r = m.recipe;
    const options = m.options || [r];
    const activeOptIdx = m.activeOptionIndex || 0;

    const ingList = ingredientList(r);

    const freezeTag = r.freezable
      ? '<span class="badge-freeze">Congelável em lote</span>'
      : "";

    const routineTag = m.routineBadge
      ? `<span class="badge-freeze">${escapeHtml(m.routineBadge)}</span>`
      : "";

    const optionalTag = m.isOptional
      ? '<span class="badge-optional">Opcional: fora da meta principal</span>'
      : "";

    const swapBtn = !isPrint && options.length > 1
      ? `<button type="button" class="btn btn-secondary btn-small btn-swap no-print" aria-label="Trocar ${escapeHtml(m.slotLabel)}" data-meal-idx="${mealIdx}">${vivaIcon("swap")} Trocar</button>`
      : "";

    const optionTabsHtml =
      !isPrint && options.length > 1
        ? `<div class="meal-option-pills no-print" role="group" aria-label="Opções de ${escapeHtml(m.slotLabel)}">
            ${options
              .map((opt, optIdx) => {
                const hasWhey = (opt.tags || []).includes("whey");
                const labelPrefix = hasWhey
                  ? `Opção ${optIdx + 1} com Whey`
                  : `Opção ${optIdx + 1}`;
                return `
              <button type="button" aria-pressed="${optIdx === activeOptIdx}" class="opt-pill ${optIdx === activeOptIdx ? "is-active" : ""}" data-meal-idx="${mealIdx}" data-opt-idx="${optIdx}">
                ${labelPrefix} <span>${escapeHtml(opt.macros.kcal)} kcal</span>
              </button>
            `;
              })
              .join("")}
          </div>`
        : "";

    const otherOptions = options
      .map((opt, idx) => ({ opt, idx }))
      .filter((entry) => entry.idx !== activeOptIdx);

    const alternativesHtml =
      otherOptions.length > 0
        ? isPrint
          ? `<p class="print-alt-line"><strong>Substituições equivalentes:</strong> ${otherOptions
              .map(({ opt, idx }) => `Opção ${idx + 1}: ${escapeHtml(opt.name)} (${escapeHtml(opt.macros.kcal)} kcal)`)
              .join(" | ")}</p>`
          : `<details class="meal-alternatives no-print">
              <summary class="alt-heading">Ver outras opções equivalentes (${otherOptions.length})</summary>
              <ul class="alt-list">
                ${otherOptions
                  .map(({ opt, idx }) => {
                    const hasWhey = (opt.tags || []).includes("whey");
                    const wheyTag = hasWhey ? " [Com Whey]" : "";
                    const shortIngs = opt.ingredients
                      .map((i) => `${escapeHtml(i.grams)}g ${escapeHtml(i.name)} (${escapeHtml(i.kcal || 0)} kcal)`)
                      .join(", ");
                    return `<li><strong>Opção ${idx + 1}${wheyTag}: ${escapeHtml(opt.name)}</strong> (${escapeHtml(opt.macros.kcal)} kcal | P ${escapeHtml(opt.macros.protein)}g | C ${escapeHtml(opt.macros.carbs)}g | G ${escapeHtml(opt.macros.fat)}g) <span class="alt-ings">${shortIngs}</span></li>`;
                  })
                  .join("")}
              </ul>
            </details>`
        : "";

    return `
      <article class="meal-card ${m.isOptional ? "meal-card-optional" : ""}">
        <div class="meal-card-top">
          <span class="meal-slot-label">${vivaIcon("clock")}${escapeHtml(m.slotLabel.replace(" | ", " · "))}</span>
          ${swapBtn}
        </div>
        ${optionTabsHtml}
        <h3>${escapeHtml(r.name)}</h3>
        <div class="meal-badges">${freezeTag}${routineTag}${optionalTag}</div>
        <p class="meal-macros"><strong>${escapeHtml(r.macros.kcal)} kcal</strong> · Proteína ${escapeHtml(r.macros.protein)} g · Carboidratos ${escapeHtml(r.macros.carbs)} g · Gordura ${escapeHtml(r.macros.fat)} g · Fibras ${escapeHtml(r.macros.fiber)} g</p>
        <ul class="meal-ingredients">${ingList}</ul>
        ${alternativesHtml}
      </article>
    `;
  }

  function renderDaySummary(day) {
    const totals = day.totals;
    return `
      <div class="day-header-bar">
        <h2>${escapeHtml(day.dayName)} <strong>${escapeHtml(totals.kcal)} kcal</strong></h2>
        <div class="day-nutrients" role="group" aria-label="Refeições principais">
          <span>Proteínas <b>${escapeHtml(totals.protein)} g</b></span>
          <span>Carboidratos <b>${escapeHtml(totals.carbs)} g</b></span>
          <span>Gorduras <b>${escapeHtml(totals.fat)} g</b></span>
          <span>Fibras <b>${escapeHtml(totals.fiber)} g</b></span>
          ${day.optionalCeiaKcal ? `<span class="ceia">Ceia opcional · +${escapeHtml(day.optionalCeiaKcal)} kcal</span>` : ""}
        </div>
      </div>
    `;
  }

  function renderDayDetail(day, isPrint) {
    return renderDaySummary(day) +
      `<div class="meals-list">${day.meals.map((m, idx) => renderMeal(m, idx, isPrint)).join("")}</div>`;
  }

  const daySelector = document.getElementById("day-selector");
  const dayDetail = document.getElementById("day-detail-container");
  const printDays = document.getElementById("print-all-days");

  function selectDay(idx) {
    activeDayIndex = idx;
    daySelector.querySelectorAll(".day-pill").forEach((btn, i) => setActiveTab(btn, i === idx));
    dayDetail.setAttribute("aria-labelledby", "day-tab-" + idx);
    dayDetail.innerHTML = renderDayDetail(currentPlan.days[idx], false);
  }

  function renderDays(plan) {
    daySelector.innerHTML = plan.days.map((d, idx) => `
      <button type="button" id="day-tab-${idx}" class="day-pill" data-day-index="${idx}" aria-label="${escapeHtml(d.dayName)}" role="tab" aria-controls="day-detail-container">
        <span class="day-name">${escapeHtml(d.dayName.split("-")[0])}</span><span class="day-short" aria-hidden="true">${escapeHtml(d.dayName.slice(0,3))}</span>
      </button>
    `).join("");
    dayDetail.setAttribute("role", "tabpanel");
    selectDay(activeDayIndex);
  }

  daySelector.addEventListener("click", event => {
    const btn = event.target.closest(".day-pill");
    if (btn && btn.getAttribute("aria-selected") !== "true") selectDay(Number(btn.dataset.dayIndex));
  });

  dayDetail.addEventListener("click", event => {
    const btn = event.target.closest(".opt-pill, .btn-swap");
    if (!btn || btn.getAttribute("aria-pressed") === "true") return;
    const {mealIdx, optIdx} = btn.dataset;
    const idx = Number(mealIdx);
    const day = currentPlan.days[activeDayIndex];
    const oldShopping = currentPlan.shopping;
    if (optIdx === undefined) {
      window.DietEngine.swapMealInPlan(currentPlan, activeDayIndex, idx);
    } else {
      window.DietEngine.selectMealOption(currentPlan, activeDayIndex, idx, Number(optIdx));
    }
    savePlan(currentPlan);
    reconcileChecks(oldShopping, currentPlan.shopping);
    renderMetrics(currentPlan);
    invalidatePanels();

    const card = btn.closest(".meal-card");
    const wasOpen = card.querySelector("details")?.open;
    card.outerHTML = renderMeal(day.meals[idx], idx, false);
    dayDetail.querySelector(".day-header-bar").outerHTML = renderDaySummary(day);
    const updated = dayDetail.querySelectorAll(".meal-card")[idx];
    if (wasOpen) updated.querySelector("details")?.setAttribute("open", "");
    const focus = optIdx === undefined ? ".btn-swap" : '[aria-pressed="true"]';
    updated.querySelector(focus)?.focus({preventScroll: true});
  });

  const recipeSearch = document.getElementById("recipe-search");
  const recipeCount = document.getElementById("recipe-count");

  function filterRecipes() {
    const query = normalizeSearch(recipeSearch.value);
    let matches = 0;
    const cards = document.querySelectorAll("#recipes-container .recipe-card");
    cards.forEach((card, idx) => {
      const {recipe} = currentPlan.uniqueRecipes[idx];
      card.hidden = !!query && !normalizeSearch(recipe.name).includes(query) &&
        !recipe.ingredients.some(ing => normalizeSearch(ing.name).includes(query));
      if (!card.hidden) matches++;
    });
    recipeCount.textContent = matches
      ? `${matches} de ${cards.length} receitas`
      : "Nenhuma receita encontrada. Tente outro nome ou ingrediente.";
  }

  recipeSearch.addEventListener("input", filterRecipes);

  function renderRecipes(plan) {
    const container = document.getElementById("recipes-container");
    container.innerHTML = plan.uniqueRecipes
      .map(({ recipe, count, minKcal, maxKcal, isOptional }) => {
        const ingList = ingredientList(recipe);

        const stepsList = recipe.steps
          .map((s) => `<li>${escapeHtml(s)}</li>`)
          .join("");

        const rangeNote =
          typeof minKcal === "number" && typeof maxKcal === "number" && minKcal !== maxKcal
            ? ` (varia de ${minKcal} a ${maxKcal} kcal entre as porções)`
            : "";

        return `
          <article class="recipe-card">
            <div>
              ${isOptional ? '<span class="badge-optional">Ceia opcional</span>' : ""}
              <h3>${vivaIcon("chef")}${escapeHtml(recipe.name)}</h3>
              <p class="meal-macros">Porção base: <strong>${escapeHtml(recipe.macros.kcal)} kcal</strong>${rangeNote} | P ${escapeHtml(recipe.macros.protein)}g | C ${escapeHtml(recipe.macros.carbs)}g | G ${escapeHtml(recipe.macros.fat)}g | Aparece ${escapeHtml(count)}x na semana</p>
            </div>
            <div>
              <strong>Ingredientes por porção:</strong>
              <ul class="meal-ingredients">${ingList}</ul>
            </div>
            <div>
              <strong>Modo de preparo (${escapeHtml(recipe.prepTime)}):</strong>
              <ol class="recipe-steps">${stepsList}</ol>
            </div>
            <p class="recipe-notes">${escapeHtml(recipe.notes)}</p>
          </article>
        `;
      })
      .join("");
    filterRecipes();
  }

  function renderFreezer(plan) {
    const container = document.getElementById("freezer-container");
    if (plan.freezerBatches.length === 0) {
      container.innerHTML =
        '<p class="section-sub">Os preparos selecionados para esta semana são de preparo fresco na hora.</p>';
      return;
    }

    container.innerHTML = plan.freezerBatches
      .map(
        ({ recipe, count }) => `
      <article class="freezer-card">
        <h3>${vivaIcon("chef")}${escapeHtml(recipe.name)}</h3>
        <p><strong>Porções na semana:</strong> ${escapeHtml(count)} porções</p>
        <p><strong>Como armazenar e descongelar:</strong> ${escapeHtml(recipe.thawNote)}</p>
      </article>
    `
      )
      .join("");
  }

  function updateShoppingProgress() {
    const allCheckboxes = document.querySelectorAll('#shopping-container input[type="checkbox"]');
    const total = allCheckboxes.length;
    const checkedCount = Array.from(allCheckboxes).filter((c) => c.checked).length;
    document.getElementById("shopping-progress").textContent = `${checkedCount} de ${total} marcados`;
    const bar = document.getElementById("shopping-progress-bar");
    if (bar) {
      const ratio = total > 0 ? Number((checkedCount / total).toFixed(3)) : 0;
      bar.style.setProperty("--progress", String(ratio));
    }
  }

  const shoppingTitles = {
    lote: "1. Compra de Lote e Congelamento",
    frescos: "2. Compra Fresca da Semana"
  };

  function reconcileChecks(previous, next) {
    if (!Object.keys(checkedItems).length) return;
    const keep = {};
    for (const [group, title] of Object.entries(shoppingTitles)) {
      const oldGrams = new Map(previous[group].flatMap(sec => sec.items.map(item => [item.id, item.totalGrams])));
      for (const sector of next[group]) {
        for (const item of sector.items) {
          const key = `${title}::${item.id}`;
          if (checkedItems[key] && item.totalGrams <= oldGrams.get(item.id)) keep[key] = true;
        }
      }
    }
    if (Object.keys(keep).length !== Object.keys(checkedItems).length) {
      checkedItems = keep;
      saveCheckedItems();
    }
  }

  function renderShoppingGroup(title, subtitle, sectors) {
    if (!sectors || sectors.length === 0) {
      return `
        <section class="shopping-group">
          <h3>${escapeHtml(title)}</h3>
          <p class="section-sub">${escapeHtml(subtitle)}</p>
          <p class="section-sub">Nenhum item nesta categoria.</p>
        </section>
      `;
    }

    const sectorsHtml = sectors
      .map((sec) => {
        const itemsHtml = sec.items
          .map((item) => {
            const checkKey = `${title}::${item.id}`;
            const isChecked = Boolean(checkedItems[checkKey]);
            const rawTag = item.hasRawAdjustment ? " (peso cru)" : "";
            return `
              <li class="shopping-item ${isChecked ? "is-checked" : ""}">
                <label>
                  <input type="checkbox" data-check-key="${escapeHtml(checkKey)}" ${isChecked ? "checked" : ""}>
                  <span>${escapeHtml(item.name)}${rawTag}</span>
                  <strong class="shopping-qty">${escapeHtml(item.displayQty)}</strong>
                </label>
              </li>
            `;
          })
          .join("");

        return `
          <div class="shopping-sector">
            <h4>${escapeHtml(sec.sector)}</h4>
            <ul class="shopping-items">${itemsHtml}</ul>
          </div>
        `;
      })
      .join("");

    return `
      <section class="shopping-group">
        <h3>${escapeHtml(title)}</h3>
        <p class="section-sub">${escapeHtml(subtitle)}</p>
        ${sectorsHtml}
      </section>
    `;
  }

  function renderShopping(plan) {
    const container = document.getElementById("shopping-container");
    container.innerHTML =
      renderShoppingGroup(
        shoppingTitles.lote,
        "Carnes, grãos e bases para cozinhar em lote e porcionar.",
        plan.shopping.lote
      ) +
      renderShoppingGroup(
        shoppingTitles.frescos,
        "Frutas, legumes, folhas, ovos, laticínios e itens do dia a dia.",
        plan.shopping.frescos
      );

    updateShoppingProgress();
  }

  document.getElementById("shopping-container").addEventListener("change", ({target: cb}) => {
    const key = cb.dataset.checkKey;
    if (!key) return;
    if (cb.checked) checkedItems[key] = true;
    else delete checkedItems[key];
    cb.closest(".shopping-item").classList.toggle("is-checked", cb.checked);
    saveCheckedItems();
    updateShoppingProgress();
  });

  const panelRenderers = {
    "tab-receitas": renderRecipes,
    "tab-congelados": renderFreezer,
    "tab-compras": renderShopping
  };
  const rendered = new Set();

  function invalidatePanels() {
    rendered.clear();
    printDays.replaceChildren();
    recipeSearch.value = "";
  }

  function ensurePanel(id) {
    if (rendered.has(id) || !panelRenderers[id]) return;
    panelRenderers[id](currentPlan);
    rendered.add(id);
  }

  function preparePrint() {
    if (!currentPlan || planSection.hidden) return;
    for (const id of Object.keys(panelRenderers)) ensurePanel(id);
    if (!printDays.hasChildNodes()) {
      printDays.innerHTML = currentPlan.days
        .map(d => `<div class="print-day-block">${renderDayDetail(d, true)}</div>`)
        .join("");
    }
  }

  window.addEventListener("beforeprint", preparePrint);
  window.addEventListener("afterprint", () => printDays.replaceChildren());

  function setActiveTab(btn, active) {
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
    btn.tabIndex = active ? 0 : -1;
  }

  function switchTab(targetId, buttons, key) {
    buttons.forEach(btn => {
      const panel = document.getElementById(btn.dataset[key]);
      const active = panel.id === targetId;
      setActiveTab(btn, active);
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  const planTabs = document.querySelectorAll("[data-tab]");
  const intakeTabs = document.querySelectorAll("[data-intake-tab]");

  function switchPlanTab(targetId) {
    ensurePanel(targetId);
    switchTab(targetId, planTabs, "tab");
  }

  const notes = document.getElementById("plan-notes");
  notes.addEventListener("click", () => {
    notes.setAttribute("aria-expanded", String(notes.getAttribute("aria-expanded") !== "true"));
  });
  document.getElementById("planner").addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo(0,0);
  });

  function showPlan(plan) {
    currentPlan = plan;
    const hasWarnings = plan.profile.doencas?.length || plan.profile.restricoes?.length ||
      plan.targets.waterRestricted || plan.appliedGuidelines?.some(text => text.startsWith("Aviso"));
    notes.setAttribute("aria-expanded", String(!!hasWarnings));
    showMetrics(!!hasWarnings || !window.matchMedia?.("(max-width: 740px)").matches);
    invalidatePanels();
    document.getElementById("plan-heading").textContent = `Plano semanal de ${plan.profile.nome}`;
    const variacaoText = plan.profile.variacao === "pratica" ? "Modo prático (lotes)" : "Modo variado";
    const actualMainMeals =
      plan.days && plan.days[0]
        ? plan.days[0].meals.filter((m) => !m.isOptional).length
        : plan.profile.refeicoes;
    const summaryText = `${plan.profile.objetivoLabel} · ${actualMainMeals} refeições principais + ceia opcional · ${variacaoText} · ${plan.profile.peso}\u00a0kg`;
    document.getElementById("plan-profile-summary").textContent = summaryText;
    document.getElementById("print-subtitle").textContent = `${plan.profile.nome} — ${summaryText}`;

    renderMetrics(plan);
    renderDays(plan);

    switchPlanTab("tab-cardapio");
    intakeSection.hidden = true;
    planSection.hidden = false;
    headerActions.hidden = false;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateDislikesBadge() {
    const count = selectedDislikes.size;
    const badge = document.getElementById("dislikes-badge");
    const summary = document.getElementById("food-selected-summary");
    badge.textContent = String(count);
    badge.hidden = count === 0;
    summary.textContent = count === 1 ? "1 selecionado" : `${escapeHtml(count)} selecionados`;
  }

  function renderDislikesPicker() {
    const container = document.getElementById("dislikes-picker");
    const query = normalizeSearch(foodSearchQuery);
    let totalMatches = 0;

    const groupsHtml = COMMON_FOODS.map((group) => {
      const filteredItems = group.items.filter((item) => {
        if (!query) return true;
        return (
          normalizeSearch(item.label).includes(query) ||
          normalizeSearch(item.value).includes(query)
        );
      });

      if (filteredItems.length === 0) return "";
      totalMatches += filteredItems.length;

      const pillsHtml = filteredItems
        .map((item) => {
          const isChecked = selectedDislikes.has(item.value);
          return `
            <label class="check-pill">
              <input type="checkbox" class="dislike-checkbox" value="${escapeHtml(item.value)}" ${isChecked ? "checked" : ""}>
              <span>${escapeHtml(item.label)}</span>
            </label>
          `;
        })
        .join("");

      return `
        <div class="dislike-group">
          <h3 class="dislike-group-title">${escapeHtml(group.group)}</h3>
          <div class="checkbox-grid">${pillsHtml}</div>
        </div>
      `;
    }).join("");

    container.innerHTML =
      totalMatches > 0
        ? groupsHtml
        : '<p class="dislike-empty">Nenhum alimento encontrado para essa busca. Você pode digitar no campo abaixo.</p>';

    updateDislikesBadge();
  }

  document.getElementById("dislikes-picker").addEventListener("change", ({target: cb}) => {
    if (cb.checked) selectedDislikes.add(cb.value);
    else selectedDislikes.delete(cb.value);
    updateDislikesBadge();
  });

  function switchIntakeTab(targetId) {
    clearFormError();
    switchTab(targetId, intakeTabs, "intakeTab");
  }

  const strip = document.getElementById("schedule-preview-strip");
  strip.innerHTML = `
    <span class="schedule-strip-title">Refeições · Toque no horário para ajustar</span>
    <button type="button" class="btn btn-secondary btn-small" hidden>Restaurar horários sugeridos</button>
  `;
  const restoreHours = strip.querySelector("button");
  restoreHours.addEventListener("click", () => {
    customMealHours = {};
    updateSchedulePreview();
    strip.querySelector("input")?.focus();
  });
  strip.addEventListener("change", ({target}) => {
    const key = target.dataset.slotKey;
    if (!key) return;
    const time = window.DietEngine.parseTimeStr(target.value);
    if (time === null) delete customMealHours[key];
    else customMealHours[key] = time;
    updateSchedulePreview();
  });

  function updateSchedulePreview() {
    if (!window.DietEngine || !window.DietEngine.formatHour) return;
    const fmt = window.DietEngine.formatHour;
    const profile = readProfileFromForm();

    const tAcorda = document.getElementById("time_hora_acorda");
    const tInicio = document.getElementById("time_trabalho_inicio");
    const tFim = document.getElementById("time_trabalho_fim");
    const tTreino = document.getElementById("time_hora_treino");
    const tDorme = document.getElementById("time_hora_dorme");

    if (tAcorda && document.activeElement !== tAcorda) tAcorda.value = fmt(profile.hora_acorda);
    if (tInicio && document.activeElement !== tInicio) tInicio.value = fmt(profile.trabalho_inicio);
    if (tFim && document.activeElement !== tFim) tFim.value = fmt(profile.trabalho_fim);
    if (tTreino && document.activeElement !== tTreino) tTreino.value = fmt(profile.hora_treino);
    if (tDorme && document.activeElement !== tDorme) tDorme.value = fmt(profile.hora_dorme);

    const chkTrabalha = document.getElementById("trabalha_atualmente");
    const works = chkTrabalha ? chkTrabalha.checked : true;
    const isFora =
      works &&
      (profile.rotina_trabalho === "fora_dia_todo" ||
        profile.rotina_trabalho === "fora_meio_periodo");

    const wrapRotina = document.getElementById("wrap_rotina_trabalho");
    const wrapInicio = document.getElementById("wrap_trabalho_inicio");
    const wrapFim = document.getElementById("wrap_trabalho_fim");
    const wrapArmazenamento = document.getElementById("wrap_armazenamento_trabalho");

    if (form.rotina_trabalho) form.rotina_trabalho.disabled = !works;
    if (form.armazenamento_trabalho) form.armazenamento_trabalho.disabled = !isFora;
    if (form.trabalho_inicio) form.trabalho_inicio.disabled = !isFora;
    if (form.trabalho_fim) form.trabalho_fim.disabled = !isFora;
    if (tInicio) tInicio.disabled = !isFora;
    if (tFim) tFim.disabled = !isFora;

    if (wrapRotina) wrapRotina.classList.toggle("is-dimmed", !works);
    if (wrapInicio) wrapInicio.classList.toggle("is-dimmed", !isFora);
    if (wrapFim) wrapFim.classList.toggle("is-dimmed", !isFora);
    if (wrapArmazenamento) wrapArmazenamento.classList.toggle("is-dimmed", !isFora);

    const hasWorkout = profile.atividade !== "sedentario";
    const wrapTreino = document.getElementById("wrap_hora_treino");
    if (wrapTreino) wrapTreino.classList.toggle("is-dimmed", !hasWorkout);
    form.hora_treino.disabled = tTreino.disabled = !hasWorkout;

    const wrapNivelRenal = document.getElementById("wrap_nivel_renal");
    if (wrapNivelRenal) {
      wrapNivelRenal.classList.toggle("is-active", profile.nivel_renal !== "nenhuma");
    }

    // Preserve o controle em foco enquanto se digitam horas e minutos.
    const slots = window.DietEngine.computeDailySchedule(profile, true);
    const pills = new Map([...strip.querySelectorAll("input")].map(input => [input.dataset.slotKey, input]));
    restoreHours.hidden = !Object.keys(customMealHours).length;
    let previous = restoreHours;
    slots.forEach(slot => {
      const name = slot.label.split("(")[0].trim();
      let input = pills.get(slot.key);
      if (!input) {
        input = document.createElement("input");
        input.type = "time";
        input.className = "meal-time-input";
        input.dataset.slotKey = slot.key;
        input.setAttribute("aria-label", "Horário de " + name);
        const label = document.createElement("label");
        label.className = "schedule-pill";
        label.append(input, document.createElement("span"));
      }
      pills.delete(slot.key);
      const label = input.parentElement;
      if (input.value !== slot.timeStr) input.value = slot.timeStr;
      label.classList.toggle("is-work", slot.atWork);
      const text = `${name} (${slot.locationLabel})`;
      if (label.lastChild.textContent !== text) label.lastChild.textContent = text;
      if (previous.nextElementSibling !== label) strip.insertBefore(label, previous.nextElementSibling);
      previous = label;
    });
    for (const input of pills.values()) input.parentElement.remove();
  }

  function setupTabs() {
    document.querySelectorAll('[role="tablist"]').forEach(list => {
      list.addEventListener("keydown", event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        const tabs = [...list.querySelectorAll('[role="tab"]')];
        const index = tabs.indexOf(event.target);
        if (index < 0) return;
        let next;
        switch (event.key) {
          case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
          case "ArrowRight": next = (index + 1) % tabs.length; break;
          case "Home": next = 0; break;
          case "End": next = tabs.length - 1; break;
          default: return;
        }
        event.preventDefault();
        tabs[next].click();
        tabs[next].focus();
      });
    });

    planTabs.forEach(btn => btn.addEventListener("click", () => {
      switchPlanTab(btn.dataset.tab);
      // A barra fixa também fica acessível no fim de uma lista longa.
      const section = document.getElementById(btn.dataset.tab);
      if (section.getBoundingClientRect().top < btn.parentElement.getBoundingClientRect().bottom) {
        section.scrollIntoView({block: "start"});
      }
    }));
    switchIntakeTab("intake-step-1");
    intakeTabs.forEach((btn) => {
      btn.addEventListener("click", () => switchIntakeTab(btn.dataset.intakeTab));
    });

    document.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("forward") && !validateProfile(btn.closest(".intake-panel"))) return;
        switchIntakeTab(btn.dataset.go);
        document.querySelector("[data-intake-tab].is-active").focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    });

    document.getElementById("food-search").addEventListener("keydown", event => {
      if (event.key === "Enter") event.preventDefault();
    });
    document.getElementById("food-search").addEventListener("input", (e) => {
      foodSearchQuery = e.target.value;
      renderDislikesPicker();
    });

    document.getElementById("btn-clear-dislikes").addEventListener("click", () => {
      selectedDislikes.clear();
      renderDislikesPicker();
    });

    for (const id of ["hora_acorda", "trabalho_inicio", "trabalho_fim", "hora_treino", "hora_dorme"]) {
      const range = document.getElementById(id);
      const time = document.getElementById("time_" + id);
      range.addEventListener("input", () => {
        time.value = window.DietEngine.formatHour(Number(range.value));
        updateSchedulePreview();
      });
      time.addEventListener("input", () => {
        const parsed = window.DietEngine.parseTimeStr(time.value);
        if (parsed !== null) {
          range.value = String(parsed);
          updateSchedulePreview();
        }
      });
      time.addEventListener("blur", () => {
        if (!time.value) time.value = window.DietEngine.formatHour(Number(range.value));
      });
    }

    const chkTrabalha = document.getElementById("trabalha_atualmente");
    if (chkTrabalha) {
      chkTrabalha.addEventListener("change", () => {
        if (chkTrabalha.checked) {
          if (form.rotina_trabalho && form.rotina_trabalho.value === "nao_trabalha") {
            form.rotina_trabalho.value = "fora_dia_todo";
          }
          if (form.armazenamento_trabalho && form.armazenamento_trabalho.value === "em_casa") {
            form.armazenamento_trabalho.value = "geladeira_micro";
          }
        } else {
          if (form.rotina_trabalho) form.rotina_trabalho.value = "nao_trabalha";
          if (form.armazenamento_trabalho) form.armazenamento_trabalho.value = "em_casa";
        }
        updateSchedulePreview();
      });
    }

    ["rotina_trabalho", "refeicoes", "atividade"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", () => {
          if (id === "rotina_trabalho" && form.armazenamento_trabalho) {
            const val = el.value;
            if (val === "nao_trabalha" && chkTrabalha) {
              chkTrabalha.checked = false;
            }
            if (val === "nao_trabalha" || val === "casa") {
              form.armazenamento_trabalho.value = "em_casa";
            } else if (form.armazenamento_trabalho.value === "em_casa") {
              form.armazenamento_trabalho.value = "geladeira_micro";
            }
            if (val === "fora_meio_periodo" && form.trabalho_inicio && form.trabalho_fim) {
              if (Number(form.trabalho_inicio.value) === 7 && Number(form.trabalho_fim.value) === 17) {
                form.trabalho_inicio.value = "8";
                form.trabalho_fim.value = "14";
                const tIni = document.getElementById("time_trabalho_inicio");
                const tFimEl = document.getElementById("time_trabalho_fim");
                if (tIni) tIni.value = "08:00";
                if (tFimEl) tFimEl.value = "14:00";
              }
            }
          }
          updateSchedulePreview();
        });
      }
    });

    const chkRenal = document.getElementById("chk_renal_alerta");
    const selNivelRenal = document.getElementById("nivel_renal");
    if (chkRenal && selNivelRenal) {
      chkRenal.addEventListener("change", () => {
        if (chkRenal.checked && selNivelRenal.value === "nenhuma") {
          selNivelRenal.value = "drc_conservador";
        } else if (!chkRenal.checked) {
          selNivelRenal.value = "nenhuma";
        }
        updateSchedulePreview();
      });

      selNivelRenal.addEventListener("change", () => {
        chkRenal.checked = selNivelRenal.value !== "nenhuma";
        updateSchedulePreview();
      });
    }

    updateSchedulePreview();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateProfile(form)) return;
    if (incomingPlan && !confirm("Substituir o plano recebido do outro aparelho pelo que você está editando?")) return;
    incomingPlan = editingProfile = false;
    const profile = readProfileFromForm();
    const plan = window.DietEngine.generatePlan(profile);
    checkedItems = {};
    savePlan(plan, true);
    showPlan(plan);
    focusHeading("plan-heading");
  });

  function focusHeading(id) {
    const heading = document.getElementById(id);
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
  }

  btnEditProfile.addEventListener("click", () => {
    btnCancelProfile.hidden = false;
    switchIntakeTab("intake-step-1");
    planSection.hidden = true;
    intakeSection.hidden = false;
    headerActions.hidden = true;
    focusHeading("intake-heading");
    window.scrollTo({ top: 0, behavior: "auto" });
  });

  btnCancelProfile.addEventListener("click", () => {
    if (incomingPlan) return location.reload();
    editingProfile = false;
    foodSearchQuery = document.getElementById("food-search").value = "";
    fillFormFromProfile(currentPlan.profile);
    intakeSection.hidden = true;
    planSection.hidden = false;
    headerActions.hidden = false;
    btnEditProfile.focus({preventScroll: true});
    window.scrollTo({ top: 0, behavior: "auto" });
  });

  btnExportPdf.addEventListener("click", () => {
    preparePrint();
    window.print();
  });

  function formatShoppingForWhatsApp(plan) {
    const lines = [`*Lista de Compras da Semana — ${plan.profile.nome}*`, "A ceia opcional não está incluída.", ""];
    const hasAnyChecked = Object.keys(checkedItems).length > 0;

    const appendGroup = (title, sectors) => {
      if (!sectors || sectors.length === 0) return;
      const groupLines = [];
      sectors.forEach((sec) => {
        const secItems = [];
        sec.items.forEach((item) => {
          const checkKey = `${title}::${item.id}`;
          const isChecked = Boolean(checkedItems[checkKey]);
          if (hasAnyChecked && isChecked) return;
          const rawTag = item.hasRawAdjustment ? " (peso cru)" : "";
          secItems.push(`- ${item.name}${rawTag}: *${item.displayQty}*`);
        });
        if (secItems.length > 0) {
          groupLines.push(`_${sec.sector}_`);
          groupLines.push(...secItems);
        }
      });
      if (groupLines.length > 0) {
        lines.push(`*${title}*`);
        lines.push(...groupLines, "");
      }
    };

    appendGroup(shoppingTitles.lote, plan.shopping.lote);
    appendGroup(shoppingTitles.frescos, plan.shopping.frescos);

    if (hasAnyChecked && lines.length === 3) {
      lines.push("Todos os itens da lista já foram marcados!");
    }
    return lines.join("\n").trim();
  }

  let copyTimer;
  btnCopyShopping.addEventListener("click", async () => {
    const text = formatShoppingForWhatsApp(currentPlan);
    const label = btnCopyShopping.querySelector("span");
    label.setAttribute("aria-live", "polite");
    clearTimeout(copyTimer);
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.readOnly = true;
      ta.style.cssText = "position:fixed;left:-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { copied = document.execCommand("copy"); } catch {}
      ta.remove();
      btnCopyShopping.focus({preventScroll: true});
    }
    label.textContent = copied ? "Copiado para WhatsApp!" : "Não foi possível copiar";
    copyTimer = setTimeout(() => { label.textContent = "Copiar para WhatsApp"; }, 2500);
  });

  btnClearChecks.addEventListener("click", () => {
    if (!window.confirm("Deseja desmarcar todos os itens da lista de compras?")) return;
    checkedItems = {};
    saveCheckedItems();
    if (currentPlan) renderShopping(currentPlan);
  });

  setupTabs();

  let editingProfile = false;
  let incomingPlan = false;
  form.addEventListener("input", event => { if (event.isTrusted) editingProfile = true; });
  window.addEventListener("vivachange", ({detail}) => {
    if (detail.includes(planKeys.checks)) {
      checkedItems = readLocal(planKeys.checks) || {};
      if (currentPlan && rendered.has("tab-compras")) renderShopping(currentPlan);
    }
    if (!detail.includes(planKeys.plan)) return;
    if (!intakeSection.hidden && editingProfile) {
      incomingPlan = true;
      document.getElementById("form-error").textContent = "Seu plano mudou em outro aparelho. Ao salvar, escolha se quer substituí-lo.";
      return;
    }
    const updated = readLocal(planKeys.plan);
    if (!updated) return;
    const tab = document.querySelector('[data-tab][aria-selected="true"]')?.dataset.tab;
    const y = window.scrollY;
    fillFormFromProfile(updated.profile);
    showPlan(updated);
    if (tab) switchPlanTab(tab);
    window.scrollTo(0,y);
  });

  const savedPlan = readLocal(planKeys.plan);
  const savedProfile = savedPlan?.profile || readLocal(planKeys.profile);
  if (!savedProfile) {
    renderDislikesPicker();
    const routine = readLocal("viva.prefs");
    if (routine) {
      for (const [id, time] of [["time_hora_acorda", routine.wake], ["time_hora_dorme", routine.bed]]) {
        if (!time) continue;
        const input = document.getElementById(id);
        input.value = time;
        input.dispatchEvent(new Event("input"));
      }
    }
  } else {
    fillFormFromProfile(savedProfile);
    if (savedPlan?.days?.length === 7 && savedPlan.profile && savedPlan.targets && savedPlan.poolsByCategory &&
      savedPlan.days.every(day => day?.meals?.length && day.meals.every(m => m?.recipe?.macros && m.recipe.ingredients?.length))) {
      // Planos legados não incluíam as ceias no índice de receitas.
      if (savedPlan.uniqueRecipes?.[0]?.isOptional === undefined) {
        window.DietEngine.recomputePlanAggregates(savedPlan);
      }
      showPlan(savedPlan);
    } else {
      const plan = window.DietEngine.generatePlan(savedProfile);
      savePlan(plan);
      showPlan(plan);
    }
  }
})();
