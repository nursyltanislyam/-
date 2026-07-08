const navItems = [
  "Главная",
  "Карта РК",
  "Проекты",
  "Оборудование",
  "Склады",
  "Логистика",
  "Закупки",
  "GPON Dashboard",
  "BI Аналитика",
  "Центр рисков",
  "AI Помощник",
  "Календарь",
  "Документооборот",
  "Импорт данных",
  "Экспорт данных",
  "Уведомления",
  "Пользователи",
];

const projects = [
  {
    name: "FTTH Астана Север",
    region: "Астана",
    type: "FTTH",
    progress: 76,
    due: "15.08.2026",
    status: "В работе",
  },
  {
    name: "GPON Алматы Восток",
    region: "Алматы",
    type: "GPON",
    progress: 64,
    due: "30.09.2026",
    status: "Риск",
  },
  {
    name: "SWAP Шымкент Core",
    region: "Шымкент",
    type: "SWAP",
    progress: 91,
    due: "22.07.2026",
    status: "В работе",
  },
  {
    name: "FTTH Караганда MDU",
    region: "Караганда",
    type: "FTTH",
    progress: 100,
    due: "01.07.2026",
    status: "Завершён",
  },
  {
    name: "GPON Актобе Access",
    region: "Актобе",
    type: "GPON",
    progress: 48,
    due: "14.10.2026",
    status: "Риск",
  },
];

const regions = [
  { name: "Астана", progress: 76, objects: 128 },
  { name: "Алматы", progress: 64, objects: 214 },
  { name: "Шымкент", progress: 91, objects: 94 },
  { name: "Караганда", progress: 82, objects: 116 },
  { name: "Актобе", progress: 48, objects: 73 },
  { name: "Павлодар", progress: 69, objects: 58 },
  { name: "Костанай", progress: 57, objects: 42 },
  { name: "Атырау", progress: 71, objects: 67 },
];

const risks = [
  {
    title: "Дефицит OLT-портов",
    text: "Алматы и Актобе: нехватка 1 240 портов для планового ввода.",
    level: "Критический",
  },
  {
    title: "Просрочка поставки сплиттеров",
    text: "Партия S-082 задерживается на 9 дней, затронуты 3 региона.",
    level: "Высокий",
  },
  {
    title: "Риск SWAP-окна",
    text: "Шымкент: требуется согласование ночного окна с эксплуатацией.",
    level: "Средний",
  },
];

const inventory = [
  { name: "OLT шасси", value: "42 шт.", note: "Закуплено 68%, дефицит 11 шт." },
  { name: "GPON ONT", value: "18 420 шт.", note: "Остаток покрывает 23 дня работ." },
  { name: "Оптический кабель", value: "312 км", note: "Поставлено 74% от плана месяца." },
  { name: "Сплиттеры", value: "6 870 шт.", note: "Просрочка по двум поставщикам." },
];

const colorsByProgress = (value) => {
  if (value >= 85) return "#0f9f6e";
  if (value >= 60) return "#2563eb";
  if (value >= 50) return "#d97706";
  return "#dc2626";
};

const getFilteredProjects = () => {
  const region = document.querySelector("#regionFilter").value;
  const type = document.querySelector("#typeFilter").value;
  const status = document.querySelector("#statusFilter").value;

  return projects.filter((project) => {
    const byRegion = region === "all" || project.region === region;
    const byType = type === "all" || project.type === type;
    const byStatus = status === "all" || project.status === status;
    return byRegion && byType && byStatus;
  });
};

const renderNav = () => {
  const navList = document.querySelector("#navList");
  navList.innerHTML = navItems
    .map(
      (item, index) => `
        <button class="nav-item ${index === 0 ? "active" : ""}" type="button" data-title="${item}">
          <span>${item}</span>
          <small>›</small>
        </button>
      `,
    )
    .join("");

  navList.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      navList.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      document.querySelector("#pageTitle").textContent = button.dataset.title;
    });
  });
};

const renderFilters = () => {
  const regionFilter = document.querySelector("#regionFilter");
  regions.forEach((region) => {
    const option = document.createElement("option");
    option.value = region.name;
    option.textContent = region.name;
    regionFilter.append(option);
  });

  document.querySelectorAll(".filters select").forEach((select) => {
    select.addEventListener("change", renderDashboard);
  });
};

const renderKpis = (filteredProjects) => {
  const totalProgress = Math.round(
    filteredProjects.reduce((sum, project) => sum + project.progress, 0) / Math.max(filteredProjects.length, 1),
  );
  const gponPorts = 42850;
  const deficit = 1240;
  const criticalRisks = risks.filter((risk) => risk.level === "Критический").length;

  const kpis = [
    { title: "Общее выполнение по РК", value: `${totalProgress}%`, meta: "Среднее по выбранным проектам", progress: totalProgress },
    { title: "Введено GPON-портов", value: gponPorts.toLocaleString("ru-RU"), meta: "+8% к прошлой неделе", progress: 72 },
    { title: "Дефицит оборудования", value: deficit.toLocaleString("ru-RU"), meta: "OLT-порты и сплиттеры", progress: 38 },
    { title: "Критические риски", value: criticalRisks, meta: "Требуют решения сегодня", progress: 18 },
  ];

  document.querySelector("#kpiGrid").innerHTML = kpis
    .map(
      (kpi) => `
        <article class="kpi-card">
          <span class="kpi-title">${kpi.title}</span>
          <strong class="kpi-value">${kpi.value}</strong>
          <div class="progress" aria-hidden="true">
            <span style="width:${kpi.progress}%; background:${colorsByProgress(kpi.progress)}"></span>
          </div>
          <span class="kpi-meta">${kpi.meta}</span>
        </article>
      `,
    )
    .join("");
};

const renderMap = () => {
  document.querySelector("#regionMap").innerHTML = regions
    .map(
      (region) => `
        <button class="region-tile" type="button" data-region="${region.name}">
          <strong>${region.name}</strong>
          <div class="progress" aria-hidden="true">
            <span style="width:${region.progress}%; background:${colorsByProgress(region.progress)}"></span>
          </div>
          <div class="region-meta">
            <span>${region.progress}%</span>
            <span>${region.objects} объектов</span>
          </div>
        </button>
      `,
    )
    .join("");

  document.querySelectorAll(".region-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      document.querySelector("#regionFilter").value = tile.dataset.region;
      renderDashboard();
    });
  });
};

const renderRisks = () => {
  document.querySelector("#riskList").innerHTML = risks
    .map(
      (risk) => `
        <div class="risk-item">
          <span class="risk-level">${risk.level}</span>
          <strong>${risk.title}</strong>
          <p>${risk.text}</p>
        </div>
      `,
    )
    .join("");
};

const renderProjects = (filteredProjects) => {
  const empty = `
    <tr>
      <td colspan="6">По выбранным фильтрам проектов нет.</td>
    </tr>
  `;

  document.querySelector("#projectRows").innerHTML =
    filteredProjects
      .map((project) => {
        const statusClass = project.status === "Риск" ? "risk" : project.status === "Завершён" ? "done" : "";
        return `
          <tr>
            <td><strong>${project.name}</strong></td>
            <td>${project.region}</td>
            <td>${project.type}</td>
            <td>
              <div class="progress" aria-label="${project.progress}%">
                <span style="width:${project.progress}%; background:${colorsByProgress(project.progress)}"></span>
              </div>
            </td>
            <td>${project.due}</td>
            <td><span class="status ${statusClass}">${project.status}</span></td>
          </tr>
        `;
      })
      .join("") || empty;
};

const renderInventory = () => {
  document.querySelector("#inventoryList").innerHTML = inventory
    .map(
      (item) => `
        <div class="inventory-item">
          <strong>${item.name}: ${item.value}</strong>
          <p>${item.note}</p>
        </div>
      `,
    )
    .join("");
};

const renderDashboard = () => {
  const filteredProjects = getFilteredProjects();
  renderKpis(filteredProjects);
  renderProjects(filteredProjects);
};

renderNav();
renderFilters();
renderMap();
renderRisks();
renderInventory();
renderDashboard();
