(() => {
  'use strict';

  const STORAGE_KEY = 'guihong-sdu-visit-v1';
  const icons = {
    dashboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    students: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6m3-3h-6"/></svg>',
    preps: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8M8 11h6"/></svg>',
    plans: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    summaries: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>'
  };

  const NAV = [
    { id: 'dashboard', label: '回访总览', eyebrow: '工作台', title: '回访总览' },
    { id: 'students', label: '学生登记', eyebrow: '生源联络', title: '学生信息登记' },
    { id: 'preps', label: '备课备案', eyebrow: '内容准备', title: '备课备案' },
    { id: 'plans', label: '回访计划', eyebrow: '行程安排', title: '回访计划' },
    { id: 'calendar', label: '回访台历', eyebrow: '时间安排', title: '回访台历' },
    { id: 'summaries', label: '回访总结', eyebrow: '复盘归档', title: '回访总结' }
  ];

  const schemas = {
    students: {
      singular: '学生',
      title: '登记学生信息',
      fields: [
        { key: 'name', label: '学生姓名', type: 'text', required: true, placeholder: '请输入姓名' },
        { key: 'school', label: '所在中学', type: 'text', required: true, placeholder: '例：山东省实验中学' },
        { key: 'grade', label: '年级', type: 'select', options: ['高一', '高二', '高三', '其他'] },
        { key: 'className', label: '班级', type: 'text', placeholder: '例：高三（2）班' },
        { key: 'contact', label: '联系方式', type: 'tel', placeholder: '手机号 / 微信 / QQ' },
        { key: 'intent', label: '咨询意向', type: 'select', options: ['招生政策', '专业选择', '大学生活', '志愿填报', '其他'] },
        { key: 'status', label: '跟进状态', type: 'select', options: ['待跟进', '已联系', '重点关注', '已结束'] },
        { key: 'notes', label: '备注', type: 'textarea', placeholder: '记录学生关注的问题、后续联络事项等', full: true }
      ]
    },
    preps: {
      singular: '备课备案',
      title: '新建备课备案',
      fields: [
        { key: 'title', label: '备课主题', type: 'text', required: true, placeholder: '例：山大招生政策与优势学科宣讲' },
        { key: 'school', label: '适用学校', type: 'text', placeholder: '可填写多所学校' },
        { key: 'owner', label: '主讲人', type: 'text', required: true, placeholder: '姓名 / 团队' },
        { key: 'date', label: '计划使用日期', type: 'date' },
        { key: 'audience', label: '面向对象', type: 'select', options: ['高三学生', '高一高二学生', '学生与家长', '中学教师', '综合场'] },
        { key: 'status', label: '备案状态', type: 'select', options: ['草稿', '已备案', '已试讲', '已完成'] },
        { key: 'objective', label: '教学目标', type: 'textarea', placeholder: '希望学生听完后了解什么、解决哪些问题？', full: true },
        { key: 'outline', label: '内容提纲', type: 'textarea', placeholder: '一、学校概况\n二、招生政策\n三、优势学科\n四、互动答疑', full: true },
        { key: 'materials', label: '所需物料', type: 'textarea', short: true, placeholder: 'PPT、宣传册、纪念品、登记二维码等', full: true }
      ]
    },
    plans: {
      singular: '回访计划',
      title: '新建回访计划',
      fields: [
        { key: 'title', label: '计划名称', type: 'text', required: true, placeholder: '例：山东省实验中学母校回访' },
        { key: 'school', label: '回访学校', type: 'text', required: true, placeholder: '请输入中学名称' },
        { key: 'date', label: '回访日期', type: 'date', required: true },
        { key: 'time', label: '集合 / 开始时间', type: 'time' },
        { key: 'owner', label: '负责人', type: 'text', required: true, placeholder: '姓名' },
        { key: 'contact', label: '校方联系人', type: 'text', placeholder: '姓名及联系方式' },
        { key: 'status', label: '计划状态', type: 'select', options: ['待确认', '待准备', '已确认', '已完成', '已取消'] },
        { key: 'audience', label: '预计对象', type: 'select', options: ['高三学生', '高一高二学生', '学生与家长', '中学教师', '综合场'] },
        { key: 'focus', label: '宣讲重点', type: 'textarea', short: true, placeholder: '本次回访重点介绍的内容', full: true },
        { key: 'notes', label: '出行与联络备注', type: 'textarea', short: true, placeholder: '集合地点、交通方式、校方要求等', full: true }
      ]
    },
    summaries: {
      singular: '回访总结',
      title: '新建回访总结',
      fields: [
        { key: 'title', label: '总结标题', type: 'text', required: true, placeholder: '例：山东省实验中学回访总结' },
        { key: 'school', label: '回访学校', type: 'text', required: true, placeholder: '请输入中学名称' },
        { key: 'date', label: '回访日期', type: 'date', required: true },
        { key: 'owner', label: '负责人 / 撰稿人', type: 'text', required: true, placeholder: '姓名' },
        { key: 'participants', label: '团队成员', type: 'text', placeholder: '多位成员用顿号分隔' },
        { key: 'audienceCount', label: '服务人数', type: 'number', min: 0, placeholder: '预计触达学生 / 家长人数' },
        { key: 'highlights', label: '开展情况与亮点', type: 'textarea', placeholder: '活动流程、现场氛围、学生反馈与亮点', full: true },
        { key: 'experience', label: '经验与不足', type: 'textarea', placeholder: '有效做法、遇到的问题及原因', full: true },
        { key: 'suggestions', label: '后续建议', type: 'textarea', short: true, placeholder: '对后续宣讲、联络或组织工作的建议', full: true }
      ]
    }
  };

  let data = loadData();
  let ui = {
    section: 'dashboard',
    listQuery: {},
    listFilter: {},
    calendarCursor: startOfMonth(new Date()),
    selectedDate: localISO(new Date()),
    selectedSummary: null
  };
  let installPrompt = null;
  let lastFocus = null;

  function uid() {
    if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  }

  function defaultData() {
    return {
      version: 1,
      students: [],
      preps: [],
      plans: [],
      summaries: [],
      settings: { teamName: '山东大学母校回访团队', defaultOwner: '' },
      updatedAt: new Date().toISOString()
    };
  }

  function loadData() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!stored || typeof stored !== 'object') return defaultData();
      return {
        ...defaultData(),
        ...stored,
        students: Array.isArray(stored.students) ? stored.students : [],
        preps: Array.isArray(stored.preps) ? stored.preps : [],
        plans: Array.isArray(stored.plans) ? stored.plans : [],
        summaries: Array.isArray(stored.summaries) ? stored.summaries : [],
        settings: { ...defaultData().settings, ...(stored.settings || {}) }
      };
    } catch (error) {
      console.warn('读取本地数据失败', error);
      return defaultData();
    }
  }

  function saveData(message = '已保存到本机') {
    data.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      if (message) toast(message, 'success');
      return true;
    } catch (error) {
      console.error(error);
      toast('保存失败：本地存储空间可能已满', 'error');
      return false;
    }
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[char]);
  }

  function localISO(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseLocalDate(iso) {
    if (!iso) return null;
    const [year, month, day] = iso.split('-').map(Number);
    if (!year || !month || !day) return null;
    return new Date(year, month - 1, day);
  }

  function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }

  function addDays(date, amount) {
    const d = new Date(date);
    d.setDate(d.getDate() + amount);
    return d;
  }

  function displayDate(iso, withYear = true) {
    const date = parseLocalDate(iso);
    if (!date) return '未定日期';
    return new Intl.DateTimeFormat('zh-CN', {
      year: withYear ? 'numeric' : undefined,
      month: 'long',
      day: 'numeric'
    }).format(date);
  }

  function weekName(iso) {
    const date = parseLocalDate(iso);
    return date ? `周${'日一二三四五六'[date.getDay()]}` : '';
  }

  function todayISO() {
    return localISO(new Date());
  }

  function statusTone(status) {
    if (['已完成', '已确认', '已备案', '已试讲', '重点关注', '已联系'].includes(status)) return 'green';
    if (['草稿', '待确认', '待跟进'].includes(status)) return 'gold';
    if (['待准备', '招生政策', '专业选择'].includes(status)) return 'blue';
    if (status === '已取消' || status === '已结束') return '';
    return 'red';
  }

  function fieldValue(...values) {
    return values.find((value) => value !== undefined && value !== null);
  }

  function currentNav() {
    return NAV.find((item) => item.id === ui.section) || NAV[0];
  }

  function renderNav() {
    const desktop = document.getElementById('desktop-nav');
    desktop.innerHTML = NAV.map((item) => {
      const count = navCount(item.id);
      return `<button class="nav-item ${ui.section === item.id ? 'active' : ''}" type="button" data-nav="${item.id}">
        ${icons[item.id]}<span>${item.label}</span>${count ? `<span class="nav-count">${count}</span>` : ''}
      </button>`;
    }).join('');

    const mobileItems = ['dashboard', 'students', 'plans', 'calendar'];
    const mobile = document.getElementById('mobile-nav');
    mobile.innerHTML = mobileItems.map((id) => {
      const item = NAV.find((entry) => entry.id === id);
      return `<button class="nav-item ${ui.section === id ? 'active' : ''}" type="button" data-nav="${id}">
        ${icons[id]}<span>${item.label.replace('回访', '')}</span>
      </button>`;
    }).join('') + `<button class="nav-item ${['preps', 'summaries'].includes(ui.section) ? 'active' : ''}" type="button" data-action="open-mobile-menu">
      ${icons.more}<span>更多</span>
    </button>`;
  }

  function navCount(id) {
    if (id === 'students') return data.students.length;
    if (id === 'plans') return data.plans.filter((item) => !['已完成', '已取消'].includes(item.status)).length;
    return 0;
  }

  function render() {
    renderNav();
    const nav = currentNav();
    document.getElementById('page-eyebrow').textContent = nav.eyebrow;
    document.getElementById('page-title').textContent = nav.title;
    document.title = `${nav.title} · 归鸿`;
    const main = document.getElementById('main-content');
    const renderers = {
      dashboard: renderDashboard,
      students: () => renderList('students'),
      preps: () => renderList('preps'),
      plans: () => renderList('plans'),
      calendar: renderCalendar,
      summaries: renderSummaries
    };
    main.innerHTML = `<div class="page-enter">${(renderers[ui.section] || renderers.dashboard)()}</div>`;
    main.scrollTop = 0;
  }

  function renderDashboard() {
    const today = todayISO();
    const nextPlan = data.plans
      .filter((item) => item.date >= today && !['已完成', '已取消'].includes(item.status))
      .sort((a, b) => `${a.date}${a.time || ''}`.localeCompare(`${b.date}${b.time || ''}`))[0];
    const upcoming = dashboardAgenda().slice(0, 4);
    const tasks = [
      ...data.plans.filter((item) => !['已完成', '已取消'].includes(item.status)).map((item) => ({
        kind: 'plan', kindLabel: '计划', title: item.title, meta: `${displayDate(item.date, false)} · ${item.owner || '未指定负责人'}`, date: item.date || '9999-12-31'
      })),
      ...data.preps.filter((item) => !['已完成'].includes(item.status)).map((item) => ({
        kind: 'prep', kindLabel: '备课', title: item.title, meta: `${displayDate(item.date, false)} · ${item.owner || '未指定主讲人'}`, date: item.date || '9999-12-31'
      }))
    ].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
    const date = new Date();
    const dateText = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 · ${weekName(today)}`;
    const name = data.settings.teamName || '回访团队';

    return `
      <section class="hero">
        <div class="hero-copy">
          <p class="hero-kicker">${esc(dateText)}</p>
          <h2>${nextPlan ? `下一站，${esc(nextPlan.school)}` : `${esc(name)}，把山大带回母校`}</h2>
          <p>${nextPlan
            ? `${displayDate(nextPlan.date)} ${esc(nextPlan.time || '')}，由 ${esc(nextPlan.owner || '团队')} 负责。建议提前核对宣讲材料与学生联络事项。`
            : '从一份计划、一堂好课和一次真诚交流开始，把招生政策、学科故事与山大温度带到每一位学弟学妹身边。'}</p>
          <div class="hero-actions">
            <button class="primary-button" type="button" data-action="new-plan">${nextPlan ? '查看回访计划' : '制定首份计划'}</button>
            <button class="ghost-button" type="button" data-nav="${nextPlan ? 'plans' : 'calendar'}">打开回访台历</button>
          </div>
        </div>
        <div class="hero-seal" aria-hidden="true">山<small>SHANDA</small></div>
      </section>

      <section class="stats-grid" aria-label="回访数据概览">
        ${statCard('students', data.students.length, '登记学生', '')}
        ${statCard('plans', data.plans.filter((item) => !['已完成', '已取消'].includes(item.status)).length, '待完成计划', 'blue')}
        ${statCard('preps', data.preps.filter((item) => item.status !== '已完成').length, '备课进行中', 'gold')}
        ${statCard('summaries', data.summaries.reduce((sum, item) => sum + (Number(item.audienceCount) || 0), 0), '累计服务人次', 'green')}
      </section>

      <div class="dashboard-grid">
        <section class="panel">
          <div class="panel-head">
            <h3>近期行程</h3>
            <span>计划 · 备课 · 总结</span>
          </div>
          ${upcoming.length ? `<div class="timeline">${upcoming.map(timelineItem).join('')}</div>` : compactEmpty('还没有近期行程', '新建回访计划后，会自动出现在这里。', '新建计划', 'new-plan')}
        </section>
        <section class="panel">
          <div class="panel-head">
            <h3>准备清单</h3>
            <span>${tasks.length ? `${tasks.length} 项待完成` : '全部就绪'}</span>
          </div>
          ${tasks.length ? `<div class="check-list">${tasks.map(taskRow).join('')}</div>` : compactEmpty('清单是空的', '新的计划与备课会集中显示在这里。', '', '')}
        </section>
      </div>

      <div class="section-head">
        <div><h3>工作模块</h3><p>回访前、中、后的完整记录都在这里</p></div>
      </div>
      <section class="module-grid">
        ${moduleCard(1, 'students', '学生信息登记', '登记咨询学生、跟进意向与联络情况')}
        ${moduleCard(2, 'preps', '备课备案', '沉淀宣讲主题、提纲、物料与试讲状态')}
        ${moduleCard(3, 'plans', '回访计划', '安排回访学校、负责人、时间与宣讲重点')}
        ${moduleCard(4, 'calendar', '回访台历', '将计划、备课和总结落实在每一天')}
        ${moduleCard(5, 'summaries', '回访总结', '记录活动亮点、经验不足和后续建议')}
        <button class="module-card" type="button" data-action="open-qr">
          <span class="module-num">06</span><span class="module-icon">${icons.more}</span>
          <h4>扫码与离线</h4><p>获取应用二维码、安装到桌面并检查离线状态</p>
        </button>
        <button class="module-card" type="button" data-action="open-data">
          <span class="module-num">07</span><span class="module-icon">${icons.summaries}</span>
          <h4>数据与设置</h4><p>修改团队名称、导出备份或从备份中恢复</p>
        </button>
      </section>`;
  }

  function statCard(kind, value, label, tone) {
    const iconMap = { students: icons.students, plans: icons.plans, preps: icons.preps, summaries: icons.summaries };
    return `<article class="stat-card">
      <span class="stat-icon ${tone}">${iconMap[kind]}</span>
      <span class="stat-info"><strong>${Number(value || 0).toLocaleString('zh-CN')}</strong><span>${label}</span></span>
    </article>`;
  }

  function dashboardAgenda() {
    const items = [
      ...data.plans.filter((item) => item.date && !['已取消'].includes(item.status)).map((item) => ({ ...item, kind: 'plan' })),
      ...data.preps.filter((item) => item.date).map((item) => ({ ...item, kind: 'prep' })),
      ...data.summaries.filter((item) => item.date).map((item) => ({ ...item, kind: 'summary' }))
    ];
    return items.sort((a, b) => a.date.localeCompare(b.date));
  }

  function timelineItem(item) {
    const date = parseLocalDate(item.date);
    const labels = { plan: '回访计划', prep: '备课备案', summary: '回访总结' };
    const detail = item.kind === 'plan'
      ? `${item.owner || '未指定负责人'}${item.time ? ` · ${item.time}` : ''} · ${item.focus || '待补充宣讲重点'}`
      : item.kind === 'prep'
        ? `${item.owner || '未指定主讲人'} · ${item.audience || item.school || '综合场'}`
        : `${item.owner || '未指定负责人'} · 服务 ${item.audienceCount || 0} 人次`;
    return `<div class="timeline-item">
      <div class="timeline-date"><strong>${date ? date.getDate() : '—'}</strong><span>${date ? `${date.getMonth() + 1}月` : '待定'}</span></div>
      <span class="timeline-dot"></span>
      <div class="timeline-body">
        <strong>${esc(item.title || item.school || labels[item.kind])}<span class="tag ${item.kind === 'summary' ? 'green' : item.kind === 'prep' ? 'blue' : 'red'}">${labels[item.kind]}</span></strong>
        <p>${esc(detail)}</p>
      </div>
    </div>`;
  }

  function taskRow(item) {
    return `<div class="check-row">
      <button class="check-box" type="button" title="标记为已完成" aria-label="将 ${esc(item.title)} 标记为已完成" data-action="complete-task" data-kind="${item.kind}" data-id="${esc(item.id)}">✓</button>
      <span class="check-main"><span class="check-title">${esc(item.title)}</span><span class="check-meta">${esc(item.meta)}</span></span>
      <span class="tag ${item.kind === 'prep' ? 'blue' : 'red'}">${item.kindLabel}</span>
    </div>`;
  }

  function compactEmpty(title, text, buttonText, action) {
    return `<div style="padding:24px 8px;text-align:center;color:var(--muted)">
      <strong style="display:block;margin-bottom:7px;font-family:var(--serif);color:var(--ink)">${title}</strong>
      <span style="font-size:12px">${text}</span>
      ${buttonText ? `<div style="margin-top:15px"><button class="secondary-button" type="button" data-action="${action}">${buttonText}</button></div>` : ''}
    </div>`;
  }

  function moduleCard(num, section, title, description) {
    return `<button class="module-card" type="button" data-nav="${section}">
      <span class="module-num">${String(num).padStart(2, '0')}</span>
      <span class="module-icon">${icons[section]}</span>
      <h4>${title}</h4><p>${description}</p>
    </button>`;
  }

  function renderList(type) {
    const schema = schemas[type];
    const query = ui.listQuery[type] || '';
    const filterValue = ui.listFilter[type] || '';
    const action = type === 'plans' ? 'new-plan' : type === 'preps' ? 'new-prep' : type === 'summaries' ? 'new-summary' : 'new-student';
    const singular = schema.singular;
    const button = type === 'preps' ? '新建备课' : `登记${singular.replace('信息', '')}`;
    return `
      <section>
        <div class="toolbar">
          <label class="search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
            <input type="search" data-list-search="${type}" value="${esc(query)}" placeholder="搜索${singular}、学校或关键词" aria-label="搜索${singular}">
          </label>
          ${schema.fields.some((field) => field.key === 'status') ? `<select class="filter-select" data-list-filter="${type}" aria-label="按状态筛选">
            <option value="">全部状态</option>
            ${schema.fields.find((field) => field.key === 'status').options.map((option) => `<option value="${esc(option)}" ${filterValue === option ? 'selected' : ''}>${esc(option)}</option>`).join('')}
          </select>` : ''}
          <button class="primary-button" type="button" data-action="${action}"><span>＋</span>${button}</button>
        </div>
        <div id="list-results">${listResults(type)}</div>
      </section>`;
  }

  function listResults(type) {
    const items = filterItems(type);
    if (!items.length) {
      const opening = Boolean(ui.listQuery[type] || ui.listFilter[type]);
      return `${opening ? `<p class="result-count">没有找到符合条件的记录</p>` : ''}
        <div class="empty-state">
          <div class="empty-illustration">${icons[type]}</div>
          <h3>${opening ? '暂时没有匹配记录' : `还没有${schemas[type].singular}记录`}</h3>
          <p>${opening ? '试试更换关键词或状态筛选条件。' : emptyHint(type)}</p>
          ${opening ? '' : `<button class="primary-button" type="button" data-action="${type === 'plans' ? 'new-plan' : type === 'preps' ? 'new-prep' : type === 'summaries' ? 'new-summary' : 'new-student'}">立即新建</button>`}
        </div>`;
    }
    return `<p class="result-count">共 ${items.length} 条${esc(schemas[type].singular)}记录</p>
      <div class="cards-grid">${items.map((item) => recordCard(type, item)).join('')}</div>`;
  }

  function emptyHint(type) {
    return {
      students: '把现场咨询或有报考意向的学弟学妹登记下来，方便持续跟进。',
      preps: '提前整理宣讲目标、内容提纲和物料，让每一次交流更有准备。',
      plans: '确定回访学校、日期和负责人，计划会自动同步到台历。',
      summaries: '回访结束后趁热记录亮点、经验与建议，形成可复用的团队资料。'
    }[type];
  }

  function filterItems(type) {
    const query = (ui.listQuery[type] || '').trim().toLowerCase();
    const filter = ui.listFilter[type] || '';
    return data[type]
      .filter((item) => !filter || item.status === filter)
      .filter((item) => !query || Object.values(item).some((value) => String(value ?? '').toLowerCase().includes(query)))
      .sort((a, b) => {
        if (type === 'students') return (b.createdAt || '').localeCompare(a.createdAt || '');
        if (type === 'summaries') return (b.date || '').localeCompare(a.date || '');
        return (a.date || '9999-12-31').localeCompare(b.date || '9999-12-31');
      });
  }

  function recordCard(type, item) {
    let title;
    let subtitle;
    let status;
    let details = [];
    if (type === 'students') {
      title = item.name;
      subtitle = item.school;
      status = item.status;
      details = [
        ['年级班级', [item.grade, item.className].filter(Boolean).join(' · ') || '未填写'],
        ['咨询意向', item.intent || '未填写'],
        ['联系方式', item.contact || '未填写']
      ];
    } else if (type === 'preps') {
      title = item.title;
      subtitle = item.school || item.audience || '综合备课';
      status = item.status;
      details = [
        ['面向对象', item.audience || '未填写'],
        ['主讲人', item.owner || '未填写'],
        ['使用日期', displayDate(item.date)]
      ];
    } else if (type === 'plans') {
      title = item.title;
      subtitle = item.school;
      status = item.status;
      details = [
        ['时间', `${displayDate(item.date)}${item.time ? ` ${item.time}` : ''}`],
        ['负责人', item.owner || '未填写'],
        ['宣讲重点', item.focus || '待补充']
      ];
    } else {
      title = item.title;
      subtitle = item.school;
      status = '已归档';
      details = [
        ['回访日期', displayDate(item.date)],
        ['负责人', item.owner || '未填写'],
        ['服务人数', `${item.audienceCount || 0} 人次`]
      ];
    }
    const detailIcons = [
      '<svg viewBox="0 0 24 24"><path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/></svg>',
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M4 5h16M4 12h16M4 19h10"/></svg>'
    ];
    return `<article class="record-card">
      <div class="record-top">
        <div><h3 class="record-title">${esc(title)}</h3><p class="record-sub">${esc(subtitle || '')}</p></div>
        <span class="tag ${statusTone(status)}">${esc(status || '未分类')}</span>
      </div>
      <div class="record-details">
        ${details.map((detail, index) => `<div class="detail-line">${detailIcons[index]}<span><strong>${detail[0]}：</strong>${esc(detail[1])}</span></div>`).join('')}
      </div>
      <div class="record-foot">
        <span class="record-date">${type === 'students' ? `登记于 ${displayDate((item.createdAt || '').slice(0, 10), false)}` : displayDate(item.date, false)}</span>
        <div class="row-actions">
          ${type === 'summaries' ? `<button class="mini-button" type="button" data-action="view-summary" data-id="${esc(item.id)}">查看</button>` : ''}
          <button class="mini-button" type="button" data-action="edit-record" data-type="${type}" data-id="${esc(item.id)}">编辑</button>
          <button class="mini-button delete" type="button" data-action="delete-record" data-type="${type}" data-id="${esc(item.id)}">删除</button>
        </div>
      </div>
    </article>`;
  }

  function openRecordForm(type, id = null, preset = {}) {
    const schema = schemas[type];
    const item = id ? data[type].find((entry) => entry.id === id) : null;
    if (id && !item) return toast('未找到这条记录', 'error');
    const values = item || {
      status: schema.fields.find((field) => field.key === 'status')?.options?.[0] || '',
      owner: data.settings.defaultOwner || '',
      ...preset
    };
    if (type === 'plans' && !item) {
      values.date = values.date || ui.selectedDate || todayISO();
      values.status = '待确认';
    }
    if (type === 'preps' && !item) values.status = '草稿';
    if (type === 'summaries' && !item) values.status = '已归档';

    const body = `
      ${type === 'preps' && !item ? `<div class="preset-row">
        <span style="font-size:11px;color:var(--muted);padding:6px 2px">快速套用：</span>
        <button class="preset-chip" type="button" data-preset="policy">招生政策宣讲</button>
        <button class="preset-chip" type="button" data-preset="major">优势学科介绍</button>
        <button class="preset-chip" type="button" data-preset="life">大学生活分享</button>
      </div>` : ''}
      <form id="record-form" data-type="${type}" data-id="${esc(id || '')}" novalidate>
        <div class="form-error hidden" id="form-error"></div>
        <div class="form-grid">
          ${schema.fields.map((field) => formField(field, values[field.key])).join('')}
        </div>
      </form>`;
    openModal({
      title: item ? `编辑${schema.singular}` : schema.title,
      body,
      footer: `<button class="ghost-button" type="button" data-close-modal>取消</button>
        <button class="primary-button" type="submit" form="record-form">${item ? '保存修改' : '保存记录'}</button>`
    });
  }

  function formField(field, value = '') {
    const required = field.required ? 'required' : '';
    const full = field.full ? ' full' : '';
    const id = `field-${field.key}`;
    let control;
    if (field.type === 'textarea') {
      control = `<textarea id="${id}" name="${field.key}" class="${field.short ? 'short' : ''}" placeholder="${esc(field.placeholder || '')}" ${required}>${esc(value || '')}</textarea>`;
    } else if (field.type === 'select') {
      control = `<select id="${id}" name="${field.key}" ${required}>${(field.options || []).map((option) => `<option value="${esc(option)}" ${String(value || '') === option ? 'selected' : ''}>${esc(option)}</option>`).join('')}</select>`;
    } else {
      const constraints = `${field.min !== undefined ? `min="${field.min}"` : ''} ${field.required ? 'required' : ''}`;
      control = `<input id="${id}" name="${field.key}" type="${field.type || 'text'}" value="${esc(value ?? '')}" placeholder="${esc(field.placeholder || '')}" ${constraints}>`;
    }
    return `<div class="field${full}">
      <label for="${id}">${field.label}${field.required ? '<span class="required"> *</span>' : ''}</label>
      ${control}
      ${field.hint ? `<span class="hint">${field.hint}</span>` : ''}
    </div>`;
  }

  function handleFormSubmit(form) {
    const type = form.dataset.type;
    const id = form.dataset.id;
    const schema = schemas[type];
    const formData = new FormData(form);
    const values = {};
    let missing = '';
    for (const field of schema.fields) {
      const value = String(formData.get(field.key) ?? '').trim();
      values[field.key] = value;
      if (field.required && !value) missing = field.label;
    }
    if (missing) {
      const error = document.getElementById('form-error');
      error.textContent = `请填写“${missing}”`;
      error.classList.remove('hidden');
      form.querySelector(`[name="${schema.fields.find((field) => field.label === missing).key}"]`)?.focus();
      return;
    }
    if (id) {
      const index = data[type].findIndex((entry) => entry.id === id);
      if (index !== -1) {
        data[type][index] = { ...data[type][index], ...values, updatedAt: new Date().toISOString() };
      }
    } else {
      data[type].unshift({ id: uid(), ...values, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    if (saveData(`${schemas[type].singular}已保存`)) {
      closeModal();
      render();
    }
  }

  function applyPrepPreset(name, form) {
    const presets = {
      policy: {
        title: '山东大学招生政策宣讲', audience: '高三学生',
        objective: '帮助学生了解山东大学的基本情况、招生类型、录取政策与报考注意事项。',
        outline: '一、山东大学历史与办学格局\n二、本科招生类型与政策要点\n三、近年录取情况与报考建议\n四、官方信息获取渠道\n五、现场答疑',
        materials: '招生政策 PPT、学校宣传册、咨询登记二维码、纪念品'
      },
      major: {
        title: '山东大学优势学科与专业介绍', audience: '学生与家长',
        objective: '围绕学生兴趣介绍优势学科、培养特色与专业选择方法。',
        outline: '一、学科版图与特色优势\n二、代表性专业培养方案\n三、跨学科与转专业机会\n四、专业选择建议\n五、互动问答',
        materials: '学科介绍 PPT、专业手册、线上查询入口'
      },
      life: {
        title: '我的山大生活与成长分享', audience: '高一高二学生',
        objective: '用真实校园经历帮助学生建立对大学生活的直观认识。',
        outline: '一、初到山大的印象\n二、课堂学习与科研体验\n三、社团、实践与同伴\n四、高中阶段的准备建议\n五、自由交流',
        materials: '校园生活照片、短视频、学习经验卡'
      }
    }[name];
    if (!presets) return;
    Object.entries(presets).forEach(([key, value]) => {
      const field = form.elements[key];
      if (field) field.value = value;
    });
    toast('已套用备课模板');
  }

  function renderCalendar() {
    const cursor = ui.calendarCursor;
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const mondayOffset = (first.getDay() + 6) % 7;
    const gridStart = addDays(first, -mondayOffset);
    const days = Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
    const events = calendarEvents();
    const today = todayISO();
    const selectedEvents = events.filter((item) => item.date === ui.selectedDate);

    return `
      <section class="calendar-layout">
        <div class="panel calendar-panel">
          <div class="calendar-toolbar">
            <div class="calendar-title-wrap">
              <h2 class="calendar-title">${cursor.getFullYear()}年 ${cursor.getMonth() + 1}月</h2>
              <div class="calendar-nav">
                <button type="button" data-calendar-move="-1" aria-label="上个月">‹</button>
                <button type="button" data-calendar-today aria-label="回到今天">今</button>
                <button type="button" data-calendar-move="1" aria-label="下个月">›</button>
              </div>
            </div>
            <div class="legend"><span><i></i>回访计划</span><span><i class="prep"></i>备课</span><span><i class="summary"></i>总结</span></div>
          </div>
          <div class="calendar-weekdays">${['一', '二', '三', '四', '五', '六', '日'].map((day) => `<span>周${day}</span>`).join('')}</div>
          <div class="calendar-grid">
            ${days.map((day) => calendarDay(day, cursor.getMonth(), events, today)).join('')}
          </div>
        </div>
        <aside class="calendar-side">
          <section class="panel">
            <p class="selected-date"><small>${weekName(ui.selectedDate)}</small>${displayDate(ui.selectedDate)}</p>
            ${selectedEvents.length ? `<div class="agenda-list">${selectedEvents.map(agendaItem).join('')}</div>` : compactEmpty('这天暂无安排', '为这一天添加一项回访计划或备课。', '添加计划', 'new-plan-on-day')}
          </section>
          <section class="panel">
            <div class="panel-head"><h3>本月概览</h3><span>${cursor.getFullYear()}年${cursor.getMonth() + 1}月</span></div>
            ${monthSummary(cursor, events)}
            <button class="secondary-button full-width" type="button" data-action="new-plan-on-day">＋ 为所选日期新建计划</button>
          </section>
        </aside>
      </section>`;
  }

  function calendarEvents() {
    return [
      ...data.plans.filter((item) => item.date && item.status !== '已取消').map((item) => ({ ...item, kind: 'plan', kindLabel: '回访计划' })),
      ...data.preps.filter((item) => item.date).map((item) => ({ ...item, kind: 'prep', kindLabel: '备课' })),
      ...data.summaries.filter((item) => item.date).map((item) => ({ ...item, kind: 'summary', kindLabel: '回访总结' }))
    ].sort((a, b) => `${a.date}`.localeCompare(`${b.date}`));
  }

  function calendarDay(day, currentMonth, events, today) {
    const iso = localISO(day);
    const dayEvents = events.filter((item) => item.date === iso);
    return `<button type="button" class="calendar-day ${day.getMonth() !== currentMonth ? 'other-month' : ''} ${iso === today ? 'today' : ''} ${iso === ui.selectedDate ? 'selected' : ''}" data-calendar-day="${iso}" aria-label="${displayDate(iso)}，${dayEvents.length} 项安排">
      <span class="day-number">${day.getDate()}</span>
      <span class="day-events">
        ${dayEvents.slice(0, 2).map((item) => `<span class="day-event ${item.kind}">${esc(item.title || item.school)}</span>`).join('')}
        ${dayEvents.length > 2 ? `<span class="day-more">另有 ${dayEvents.length - 2} 项</span>` : ''}
      </span>
    </button>`;
  }

  function agendaItem(item) {
    const relation = item.kind === 'summary' ? item.school : item.owner || '';
    return `<div class="agenda-item"><span class="agenda-bar ${item.kind}"></span><div>
      <strong>${esc(item.title || item.school)}</strong>
      <span>${item.time ? `${esc(item.time)} · ` : ''}${esc(relation)} · ${item.kindLabel}</span>
    </div></div>`;
  }

  function monthSummary(cursor, events) {
    const prefix = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}`;
    const inMonth = events.filter((item) => item.date.startsWith(prefix));
    const counts = {
      plan: inMonth.filter((item) => item.kind === 'plan').length,
      prep: inMonth.filter((item) => item.kind === 'prep').length,
      summary: inMonth.filter((item) => item.kind === 'summary').length
    };
    return `<div class="stats-grid" style="grid-template-columns:repeat(3,1fr);margin:0 0 18px">
      <div style="text-align:center"><strong style="display:block;font:700 25px/1.2 var(--serif);color:var(--red)">${counts.plan}</strong><span style="color:var(--muted);font-size:10px">次计划</span></div>
      <div style="text-align:center"><strong style="display:block;font:700 25px/1.2 var(--serif);color:var(--blue)">${counts.prep}</strong><span style="color:var(--muted);font-size:10px">份备课</span></div>
      <div style="text-align:center"><strong style="display:block;font:700 25px/1.2 var(--serif);color:var(--green)">${counts.summary}</strong><span style="color:var(--muted);font-size:10px">篇总结</span></div>
    </div>`;
  }

  function renderSummaries() {
    const summaries = [...data.summaries].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (!summaries.length) {
      return `<div class="empty-state">
        <div class="empty-illustration">${icons.summaries}</div>
        <h3>还没有回访总结</h3><p>回访结束后，记录开展情况、亮点、经验与建议。总结会保存为可打印的归档文稿。</p>
        <button class="primary-button" type="button" data-action="new-summary">新建第一篇总结</button>
      </div>`;
    }
    const selected = summaries.find((item) => item.id === ui.selectedSummary) || summaries[0];
    ui.selectedSummary = selected.id;
    return `<section class="summary-layout">
      <aside>
        <div class="toolbar" style="margin-bottom:12px">
          <button class="primary-button full-width" type="button" data-action="new-summary">＋ 新建回访总结</button>
        </div>
        <div class="summary-list">
          ${summaries.map((item) => `<button class="summary-card ${item.id === selected.id ? 'active' : ''}" type="button" data-action="view-summary" data-id="${esc(item.id)}">
            <h4>${esc(item.title)}</h4><p>${displayDate(item.date)} · ${esc(item.school)} · ${item.audienceCount || 0} 人次</p>
          </button>`).join('')}
        </div>
      </aside>
      <article class="panel summary-preview">
        ${summaryPaper(selected)}
      </article>
    </section>`;
  }

  function summaryPaper(item) {
    const section = (title, content) => content
      ? `<section class="paper-section"><h3>${title}</h3><p>${esc(content)}</p></section>`
      : '';
    return `<div class="summary-paper">
      <header class="paper-head">
        <span class="paper-kicker">山东大学母校回访 · 归档文稿</span>
        <h2>${esc(item.title)}</h2>
        <p>记录人：${esc(item.owner || '未填写')}　｜　归档时间：${displayDate((item.updatedAt || item.createdAt || '').slice(0, 10))}</p>
      </header>
      <div class="paper-meta">
        <div><span>回访学校</span><strong>${esc(item.school || '未填写')}</strong></div>
        <div><span>回访日期</span><strong>${displayDate(item.date)}</strong></div>
        <div><span>团队成员</span><strong>${esc(item.participants || '未填写')}</strong></div>
        <div><span>服务人数</span><strong>${esc(item.audienceCount || '0')} 人次</strong></div>
      </div>
      ${section('一、开展情况与亮点', item.highlights) || section('一、开展情况与亮点', '尚未填写，可点击下方“编辑”补充。')}
      ${section('二、经验与不足', item.experience)}
      ${section('三、后续建议', item.suggestions)}
      <footer class="paper-actions">
        <button class="secondary-button" type="button" data-action="edit-record" data-type="summaries" data-id="${esc(item.id)}">编辑内容</button>
        <button class="primary-button" type="button" data-action="print-summary" data-id="${esc(item.id)}">打印 / 存为 PDF</button>
      </footer>
    </div>`;
  }

  function openQuickAdd() {
    openModal({
      title: '新建记录',
      size: 'small',
      body: `<div class="quick-grid">
        ${quickAction('students', '＋', '登记学生', '记录咨询与意向')}
        ${quickAction('preps', '备', '新建备课', '整理宣讲提纲')}
        ${quickAction('plans', '计', '制定计划', '安排时间与负责人')}
        ${quickAction('summaries', '总', '撰写总结', '复盘亮点与建议')}
      </div>`
    });
  }

  function quickAction(type, symbol, title, sub) {
    const action = { students: 'new-student', preps: 'new-prep', plans: 'new-plan', summaries: 'new-summary' }[type];
    return `<button class="quick-action" type="button" data-action="${action}"><span>${symbol}</span><span><strong>${title}</strong><small>${sub}</small></span></button>`;
  }

  function openMobileMenu() {
    openModal({
      title: '更多模块',
      size: 'small',
      body: `<div class="quick-grid">
        <button class="quick-action" type="button" data-nav="preps"><span>${icons.preps}</span><span><strong>备课备案</strong><small>内容与物料准备</small></span></button>
        <button class="quick-action" type="button" data-nav="summaries"><span>${icons.summaries}</span><span><strong>回访总结</strong><small>归档活动复盘</small></span></button>
        <button class="quick-action" type="button" data-action="open-qr"><span>▦</span><span><strong>扫码与离线</strong><small>二维码与安装</small></span></button>
        <button class="quick-action" type="button" data-action="open-data"><span>⇄</span><span><strong>数据与设置</strong><small>备份、恢复与团队信息</small></span></button>
      </div>`
    });
  }

  function openSearch() {
    openModal({
      title: '搜索全部记录',
      body: `<div class="search-box"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
        <input id="global-search" type="search" placeholder="搜索学生、学校、计划、备课或总结" autocomplete="off"></div>
        <div id="global-results" class="search-results"></div>`,
      onOpen: () => {
        const input = document.getElementById('global-search');
        setTimeout(() => input?.focus(), 50);
        const renderResults = () => {
          const query = input.value.trim().toLowerCase();
          const results = [];
          for (const type of ['students', 'plans', 'preps', 'summaries']) {
            data[type].forEach((item) => {
              if (!query || Object.values(item).some((value) => String(value ?? '').toLowerCase().includes(query))) {
                results.push({ type, item, title: item.name || item.title || item.school, sub: item.school || item.owner || '' });
              }
            });
          }
          const typeNames = { students: '学生', plans: '计划', preps: '备课', summaries: '总结' };
          document.getElementById('global-results').innerHTML = results.length
            ? results.slice(0, 30).map(({ type, item, title, sub }) => `<button class="search-result" type="button" data-action="${type === 'summaries' ? 'view-summary' : 'edit-record'}" ${type === 'summaries' ? '' : `data-type="${type}"`} data-id="${esc(item.id)}">
              <span class="result-type">${typeNames[type]}</span><span><strong>${esc(title || '未命名')}</strong><small>${esc(sub)}${sub ? ' · ' : ''}${displayDate(item.date || (item.createdAt || '').slice(0, 10), false)}</small></span>
            </button>`).join('')
            : `<div style="padding:35px 10px;text-align:center;color:var(--muted);font-size:13px">${query ? '没有找到相关记录' : '输入关键词，搜索当前设备上的全部记录'}</div>`;
        };
        input.addEventListener('input', renderResults);
        renderResults();
      }
    });
  }

  function openQrModal() {
    const url = location.href.split('#')[0];
    const localOnly = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || location.protocol === 'file:';
    const insecureLan = location.protocol === 'http:' && !localOnly;
    const warning = location.protocol === 'file:'
      ? '当前是直接打开本地文件，生成的二维码只能指向本机路径，其他手机无法访问。请先将文件夹部署到 HTTPS 静态网站。'
      : localOnly
        ? '当前地址是本机测试地址，其他手机无法打开。正式使用前请部署到 HTTPS 网站；同一设备可先检查下方安装入口。'
        : insecureLan
          ? '当前为 HTTP 局域网地址。部分浏览器不允许在此地址注册离线缓存，建议改用 HTTPS 部署。'
          : '请使用手机相机或微信扫码。首次需联网打开并完成缓存，之后即使断网也能使用已缓存功能。';
    openModal({
      title: '扫码打开与安装',
      size: 'small',
      body: `<div class="qr-wrap">
        <div class="qr-warning">${warning}</div>
        <div class="qr-frame"><canvas id="qr-canvas" width="260" height="260" aria-label="应用入口二维码"></canvas></div>
        <p class="qr-url">${esc(url)}</p>
        <p class="qr-tip">离线说明：首次联网打开后，页面与功能会保存在本机。苹果手机可在 Safari 选择“添加到主屏幕”；安卓手机可在浏览器菜单选择“安装应用”。<br><br>数据不会自动跨设备同步。更换手机或清理浏览器数据前，请先导出 JSON 备份。</p>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:18px">
          <button class="secondary-button" type="button" data-action="download-qr">下载二维码</button>
          <button class="secondary-button ${installPrompt ? '' : 'hidden'}" id="install-button" type="button" data-action="install-app">安装到桌面</button>
        </div>
      </div>`,
      onOpen: () => {
        drawQr(url);
      }
    });
  }

  function qrMatrix(text) {
    if (typeof globalThis.qrcode !== 'function') return null;
    try {
      const qr = globalThis.qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      return qr;
    } catch (error) {
      console.error('二维码生成失败', error);
      return null;
    }
  }

  function drawQr(text) {
    const canvas = document.getElementById('qr-canvas');
    const qr = qrMatrix(text);
    if (!canvas) return;
    if (!qr) {
      canvas.replaceWith(Object.assign(document.createElement('div'), {
        textContent: '二维码组件未能加载，请检查离线缓存。',
        style: 'padding:30px;color:#8f2525;font-size:13px'
      }));
      return;
    }
    const context = canvas.getContext('2d');
    const count = qr.getModuleCount();
    const quiet = 4;
    const size = canvas.width;
    const cell = size / (count + quiet * 2);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, size, size);
    context.fillStyle = '#211b18';
    for (let row = 0; row < count; row += 1) {
      for (let col = 0; col < count; col += 1) {
        if (qr.isDark(row, col)) {
          context.fillRect((col + quiet) * cell, (row + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }

  function downloadQr() {
    const qr = qrMatrix(location.href.split('#')[0]);
    if (!qr) return toast('二维码生成失败', 'error');
    const count = qr.getModuleCount();
    const quiet = 4;
    const size = count + quiet * 2;
    let rects = '';
    for (let row = 0; row < count; row += 1) {
      for (let col = 0; col < count; col += 1) {
        if (qr.isDark(row, col)) rects += `<rect x="${col + quiet}" y="${row + quiet}" width="1" height="1"/>`;
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><g fill="#211b18">${rects}</g></svg>`;
    downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), '归鸿-扫码入口.svg');
  }

  function openDataModal() {
    openModal({
      title: '数据与设置',
      body: `<form id="settings-form"><div class="form-grid">
          <div class="field full"><label for="team-name">团队名称</label><input id="team-name" name="teamName" value="${esc(data.settings.teamName)}" placeholder="山东大学母校回访团队"></div>
          <div class="field full"><label for="default-owner">默认负责人</label><input id="default-owner" name="defaultOwner" value="${esc(data.settings.defaultOwner)}" placeholder="新建计划或备课时自动填入"><span class="hint">仅用于预填表单，之后仍可逐条修改。</span></div>
        </div></form>
        <div style="height:22px"></div>
        <section class="panel" style="padding:17px;box-shadow:none">
          <div class="panel-head" style="margin-bottom:12px"><h3>数据备份</h3><span>${data.students.length + data.preps.length + data.plans.length + data.summaries.length} 条记录</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="secondary-button" type="button" data-action="export-json">导出完整备份</button>
            <button class="secondary-button" type="button" data-action="export-students">导出学生 CSV</button>
            <button class="ghost-button" type="button" data-action="trigger-import">导入备份</button>
            <input id="import-file" class="hidden" type="file" accept=".json,application/json">
          </div>
          <p class="hint" style="margin:12px 0 0">备份文件包含当前设备的全部业务记录，请妥善保管。导入会替换当前数据。</p>
        </section>
        <div style="height:14px"></div>
        <section class="panel" style="padding:17px;box-shadow:none">
          <div class="panel-head" style="margin-bottom:10px"><h3>示例与清理</h3></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="ghost-button" type="button" data-action="load-sample">载入示例数据</button>
            <button class="danger-button" type="button" data-action="clear-data">清空本机数据</button>
          </div>
        </section>`,
      footer: `<button class="ghost-button" type="button" data-close-modal>关闭</button><button class="primary-button" type="submit" form="settings-form">保存设置</button>`
    });
  }

  function handleSettingsSubmit(form) {
    const formData = new FormData(form);
    data.settings.teamName = String(formData.get('teamName') || '').trim() || '山东大学母校回访团队';
    data.settings.defaultOwner = String(formData.get('defaultOwner') || '').trim();
    if (saveData('设置已保存')) {
      closeModal();
      render();
    }
  }

  function exportJson() {
    const payload = { ...data, exportedAt: new Date().toISOString(), app: '归鸿 · 山东大学母校回访' };
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), `归鸿-完整备份-${todayISO()}.json`);
    toast('完整备份已导出', 'success');
  }

  function csvCell(value) {
    const text = String(value ?? '');
    return `"${text.replace(/"/g, '""')}"`;
  }

  function exportStudentsCsv() {
    if (!data.students.length) return toast('还没有学生记录', 'error');
    const headers = [['name', '姓名'], ['school', '所在中学'], ['grade', '年级'], ['className', '班级'], ['contact', '联系方式'], ['intent', '咨询意向'], ['status', '跟进状态'], ['notes', '备注'], ['createdAt', '登记时间']];
    const rows = [
      headers.map(([, label]) => csvCell(label)).join(','),
      ...data.students.map((item) => headers.map(([key]) => csvCell(item[key])).join(','))
    ];
    downloadBlob(new Blob(['\ufeff' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' }), `学生登记-${todayISO()}.csv`);
    toast('学生信息表已导出', 'success');
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        const collections = ['students', 'preps', 'plans', 'summaries'];
        if (!imported || collections.some((key) => imported[key] !== undefined && !Array.isArray(imported[key]))) {
          throw new Error('文件格式不符合归鸿备份规范');
        }
        const normalized = {
          ...defaultData(),
          ...imported,
          ...Object.fromEntries(collections.map((key) => [key, Array.isArray(imported[key]) ? imported[key] : []])),
          settings: { ...defaultData().settings, ...(imported.settings || {}) }
        };
        openConfirm({
          title: '确认导入备份',
          text: `备份中有 ${normalized.students.length} 名学生、${normalized.preps.length} 份备课、${normalized.plans.length} 项计划和 ${normalized.summaries.length} 篇总结。导入后将替换当前设备上的数据。`,
          confirmText: '替换并导入',
          onConfirm: () => {
            data = normalized;
            if (saveData('备份已导入')) {
              closeModal();
              render();
            }
          }
        });
      } catch (error) {
        toast(`导入失败：${error.message || '文件内容无法解析'}`, 'error');
      }
    };
    reader.onerror = () => toast('读取备份文件失败', 'error');
    reader.readAsText(file);
  }

  function loadSampleData() {
    openConfirm({
      title: '载入示例数据',
      text: '示例数据会追加到当前记录中，便于体验计划、备课、台历和总结的联动效果。',
      confirmText: '追加示例',
      onConfirm: () => {
        const samples = buildSampleData();
        Object.keys(samples).forEach((key) => data[key].push(...samples[key]));
        if (saveData('示例数据已载入')) {
          closeModal();
          ui.section = 'dashboard';
          location.hash = '#dashboard';
          render();
        }
      }
    });
  }

  function buildSampleData() {
    const base = addDays(new Date(), 1);
    const d1 = localISO(addDays(base, 3));
    const d2 = localISO(addDays(base, 8));
    const past = localISO(addDays(new Date(), -5));
    const now = new Date().toISOString();
    return {
      plans: [
        { id: uid(), title: '山东省实验中学母校回访', school: '山东省实验中学', date: d2, time: '15:30', owner: data.settings.defaultOwner || '回访队员', contact: '张老师', status: '待准备', audience: '高三学生', focus: '招生政策、优势学科与大学生活分享', notes: '提前 20 分钟到校集合', createdAt: now, updatedAt: now },
        { id: uid(), title: '济南外国语学校宣讲', school: '济南外国语学校', date: d1, time: '18:00', owner: data.settings.defaultOwner || '回访队员', contact: '', status: '待确认', audience: '学生与家长', focus: '专业选择与多元培养', notes: '', createdAt: now, updatedAt: now }
      ],
      preps: [
        { id: uid(), title: '山东大学招生政策宣讲', school: '山东省实验中学', owner: data.settings.defaultOwner || '回访队员', date: d2, audience: '高三学生', status: '已备案', objective: '帮助学生了解山东大学招生类型、录取政策与报考注意事项。', outline: '一、学校概况\n二、招生类型与政策\n三、近年录取情况\n四、互动答疑', materials: '政策 PPT、宣传册、登记二维码、纪念品', createdAt: now, updatedAt: now }
      ],
      students: [
        { id: uid(), name: '李晓宁', school: '山东省实验中学', grade: '高三', className: '高三（2）班', contact: '请填写联系方式', intent: '专业选择', status: '重点关注', notes: '想进一步了解临床医学培养方案', createdAt: now, updatedAt: now },
        { id: uid(), name: '王一帆', school: '济南外国语学校', grade: '高二', className: '', contact: '', intent: '招生政策', status: '待跟进', notes: '关注综合评价招生', createdAt: now, updatedAt: now }
      ],
      summaries: [
        { id: uid(), title: '历城第二中学回访总结', school: '济南市历城第二中学', date: past, owner: data.settings.defaultOwner || '回访队员', participants: '山大回访队员', audienceCount: '120', highlights: '围绕学校历史、优势学科和招生政策进行了系统介绍。现场同学对专业选择和校园生活提问积极，互动氛围热烈。', experience: '分专业设置咨询小组的效果较好；不足之处是集中答疑时间偏短，部分问题未能展开。', suggestions: '建议提前收集学生关心的问题，并根据选科方向分组准备案例。', createdAt: now, updatedAt: now }
      ]
    };
  }

  function clearAllData() {
    openConfirm({
      title: '清空全部本机数据',
      text: '这会永久删除当前设备上的学生、备课、计划与总结。此操作无法撤销，建议先导出完整备份。',
      confirmText: '确认清空',
      danger: true,
      onConfirm: () => {
        data = defaultData();
        if (saveData('本机数据已清空')) {
          closeModal();
          ui.selectedSummary = null;
          render();
        }
      }
    });
  }

  function openConfirm({ title, text, confirmText, onConfirm, danger = false }) {
    openModal({
      title,
      size: 'small',
      body: `<p style="margin:0;color:#5f5650;line-height:1.8;font-size:14px">${esc(text)}</p>`,
      footer: `<button class="ghost-button" type="button" data-close-modal>取消</button>
        <button class="${danger ? 'danger-button' : 'primary-button'}" type="button" id="confirm-action">${esc(confirmText || '确认')}</button>`,
      onOpen: () => {
        document.getElementById('confirm-action').addEventListener('click', onConfirm, { once: true });
      }
    });
  }

  function deleteRecord(type, id) {
    const item = data[type].find((entry) => entry.id === id);
    if (!item) return;
    const name = item.name || item.title || item.school || schemas[type].singular;
    openConfirm({
      title: `删除${schemas[type].singular}`,
      text: `确定删除“${name}”吗？删除后无法恢复，但不会影响其他记录。`,
      confirmText: '确认删除',
      danger: true,
      onConfirm: () => {
        data[type] = data[type].filter((entry) => entry.id !== id);
        if (type === 'summaries' && ui.selectedSummary === id) ui.selectedSummary = null;
        if (saveData('记录已删除')) {
          closeModal();
          render();
        }
      }
    });
  }

  function openModal({ title, body, footer = '', size = '', onOpen = null }) {
    lastFocus = document.activeElement;
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop>
      <section class="modal ${size}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header class="modal-header"><h2 id="modal-title">${esc(title)}</h2><button class="modal-close" type="button" data-close-modal aria-label="关闭弹窗">×</button></header>
        <div class="modal-body">${body}</div>
        ${footer ? `<footer class="modal-footer">${footer}</footer>` : ''}
      </section>
    </div>`;
    document.body.style.overflow = 'hidden';
    onOpen?.();
    if (!onOpen) setTimeout(() => root.querySelector('input:not(.hidden), textarea, select, button')?.focus(), 30);
  }

  function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
    document.body.style.overflow = '';
    lastFocus?.focus?.({ preventScroll: true });
  }

  function toast(message, type = '') {
    const region = document.getElementById('toast-region');
    const item = document.createElement('div');
    item.className = `toast ${type}`;
    item.textContent = message;
    region.appendChild(item);
    setTimeout(() => item.remove(), 2800);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function printSummary(id) {
    ui.selectedSummary = id;
    const item = data.summaries.find((entry) => entry.id === id);
    if (!item) return;
    const wasSection = ui.section;
    ui.section = 'summaries';
    document.getElementById('main-content').innerHTML = `<div class="page-enter summary-preview panel">${summaryPaper(item)}</div>`;
    document.body.classList.add('printing-summary');
    const cleanup = () => {
      document.body.classList.remove('printing-summary');
      window.removeEventListener('afterprint', cleanup);
      ui.section = wasSection;
      render();
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => window.print(), 80);
  }

  function completeTask(kind, id) {
    const collection = kind === 'plan' ? 'plans' : 'preps';
    const item = data[collection].find((entry) => entry.id === id);
    if (!item) return;
    item.status = '已完成';
    item.updatedAt = new Date().toISOString();
    if (saveData('已标记为完成')) render();
  }

  function openInstall() {
    if (!installPrompt) return toast('请使用浏览器菜单中的“安装应用”或“添加到主屏幕”');
    installPrompt.prompt();
    installPrompt.userChoice.then((choice) => {
      if (choice.outcome === 'accepted') toast('已开始安装归鸿', 'success');
      installPrompt = null;
      document.getElementById('install-button')?.classList.add('hidden');
    });
  }

  function updateNetworkPill() {
    const pill = document.getElementById('offline-pill');
    const label = document.getElementById('network-label');
    const secure = location.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    if (!navigator.onLine) {
      pill.className = 'offline-pill ready';
      label.textContent = '当前离线 · 本机数据可用';
    } else if ('serviceWorker' in navigator && navigator.serviceWorker.controller && secure) {
      pill.className = 'offline-pill ready';
      label.textContent = '离线能力已就绪';
    } else if (!secure) {
      pill.className = 'offline-pill';
      label.textContent = '需 HTTPS 启用离线缓存';
    } else {
      pill.className = 'offline-pill working';
      label.textContent = '正在准备离线缓存';
    }
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#/, '') || 'dashboard';
    const [section, query = ''] = raw.split('?');
    if (!NAV.some((item) => item.id === section)) {
      ui.section = 'dashboard';
      return;
    }
    ui.section = section;
    const params = new URLSearchParams(query);
    if (params.get('new') === '1') {
      const type = { students: 'students', plans: 'plans', preps: 'preps', summaries: 'summaries' }[section];
      history.replaceState(null, '', `#${section}`);
      if (type) setTimeout(() => openRecordForm(type), 80);
    }
  }

  function navigate(section) {
    if (!NAV.some((item) => item.id === section)) return;
    closeModal();
    ui.section = section;
    if (location.hash !== `#${section}`) history.pushState(null, '', `#${section}`);
    render();
    document.getElementById('main-content').focus({ preventScroll: true });
  }

  document.addEventListener('click', (event) => {
    const navButton = event.target.closest('[data-nav]');
    if (navButton) {
      navigate(navButton.dataset.nav);
      return;
    }
    if (event.target.matches('[data-modal-backdrop]')) {
      closeModal();
      return;
    }
    const close = event.target.closest('[data-close-modal]');
    if (close) {
      closeModal();
      return;
    }
    const preset = event.target.closest('[data-preset]');
    if (preset) {
      applyPrepPreset(preset.dataset.preset, preset.closest('.modal').querySelector('#record-form'));
      return;
    }
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) {
      const dayButton = event.target.closest('[data-calendar-day]');
      if (dayButton) {
        ui.selectedDate = dayButton.dataset.calendarDay;
        const date = parseLocalDate(ui.selectedDate);
        if (date && date.getMonth() !== ui.calendarCursor.getMonth()) ui.calendarCursor = startOfMonth(date);
        render();
      }
      const move = event.target.closest('[data-calendar-move]');
      if (move) {
        ui.calendarCursor = new Date(ui.calendarCursor.getFullYear(), ui.calendarCursor.getMonth() + Number(move.dataset.calendarMove), 1);
        render();
      }
      if (event.target.closest('[data-calendar-today]')) {
        ui.calendarCursor = startOfMonth(new Date());
        ui.selectedDate = todayISO();
        render();
      }
      return;
    }
    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;
    const type = actionEl.dataset.type;
    const actions = {
      'quick-add': openQuickAdd,
      'open-mobile-menu': openMobileMenu,
      'open-search': openSearch,
      'open-qr': openQrModal,
      'open-data': openDataModal,
      'new-student': () => openRecordForm('students'),
      'new-prep': () => openRecordForm('preps'),
      'new-plan': () => openRecordForm('plans', null, { date: ui.selectedDate || todayISO() }),
      'new-plan-on-day': () => openRecordForm('plans', null, { date: ui.selectedDate || todayISO() }),
      'new-summary': () => openRecordForm('summaries'),
      'edit-record': () => openRecordForm(type, id),
      'view-summary': () => {
        ui.selectedSummary = id;
        closeModal();
        if (ui.section !== 'summaries') navigate('summaries');
        else render();
      },
      'delete-record': () => deleteRecord(type, id),
      'complete-task': () => completeTask(actionEl.dataset.kind, id),
      'export-json': exportJson,
      'export-students': exportStudentsCsv,
      'trigger-import': () => document.getElementById('import-file')?.click(),
      'load-sample': loadSampleData,
      'clear-data': clearAllData,
      'download-qr': downloadQr,
      'install-app': openInstall,
      'print-summary': () => printSummary(id)
    };
    actions[action]?.();
  });

  document.addEventListener('submit', (event) => {
    event.preventDefault();
    if (event.target.id === 'record-form') handleFormSubmit(event.target);
    if (event.target.id === 'settings-form') handleSettingsSubmit(event.target);
  });

  document.addEventListener('input', (event) => {
    const search = event.target.closest('[data-list-search]');
    if (search) {
      const type = search.dataset.listSearch;
      ui.listQuery[type] = search.value;
      document.getElementById('list-results').innerHTML = listResults(type);
    }
  });

  document.addEventListener('change', (event) => {
    const filter = event.target.closest('[data-list-filter]');
    if (filter) {
      const type = filter.dataset.listFilter;
      ui.listFilter[type] = filter.value;
      document.getElementById('list-results').innerHTML = listResults(type);
    }
    if (event.target.id === 'import-file') {
      importBackup(event.target.files?.[0]);
      event.target.value = '';
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.getElementById('modal-root').children.length) closeModal();
  });

  window.addEventListener('hashchange', () => {
    parseRoute();
    render();
  });
  window.addEventListener('online', updateNetworkPill);
  window.addEventListener('offline', updateNetworkPill);
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    document.getElementById('install-button')?.classList.remove('hidden');
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    toast('归鸿已安装到桌面', 'success');
  });

  parseRoute();
  render();
  updateNetworkPill();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((registration) => {
        if (registration.active) updateNetworkPill();
        registration.addEventListener('updatefound', () => {
          registration.installing?.addEventListener('statechange', updateNetworkPill);
        });
      }).catch((error) => {
        console.warn('离线服务注册失败', error);
        updateNetworkPill();
      });
      navigator.serviceWorker.ready.then(updateNetworkPill);
    });
  }
})();
