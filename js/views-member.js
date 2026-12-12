/* ==========================================================================
   SONEAR FIT · 索耐尔 24H 智能健身 — Role 1: C端会员全视图 (v3 Flagship Editorial)
   Magazine Cover Hero + Dual Mall + 5-Tab Sport(Gongji) + Profile & Subpages
   ========================================================================== */

import { IC } from './icons.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderMemberView(state, ui, store) {
  if (ui.subPage) {
    if (ui.subPage.type === 'venueDetail') return renderVenueDetail(state, ui, store);
    if (ui.subPage.type === 'orders') return renderOrdersSubpage(state, ui);
    if (ui.subPage.type === 'points') return renderPointsSubpage(state, store);
    if (ui.subPage.type === 'settings') return renderSettingsSubpage();
  }

  const tab = ui.memberTab || 'home';
  if (tab === 'home') return renderHomeTab(state, ui, store);
  if (tab === 'mall') return renderMallTab(state, ui, store);
  if (tab === 'sport') return renderSportTab(state, ui, store);
  return renderMeTab(state, ui, store);
}

/* --------------------------------------------------------------------------
   TAB 1: 首页 (Luxury Editorial Athlete Hero + 7 Stores + Retina Architecture)
   -------------------------------------------------------------------------- */
function renderHomeTab(state, ui, store) {
  const m = store.getMember('m_shen');
  const curStore = store.getStore();

  return `
    <div>
      <!-- Magazine Cover Hero + Smoked-Glass Pills + Retina Vector Brand Lockup -->
      <section class="home-hero">
        <div class="home-top-pills">
          <button class="top-pill-outline" data-action="open-checkin-modal">
            <span class="ico" style="color:var(--sn-yellow);">${IC.calendar}</span>
            <span>${m.checkedInToday ? `已签 ${m.streakDays}天` : '签到'}</span>
          </button>
          <button class="top-pill-yellow" data-action="open-gate-modal">
            <span class="ico">${IC.qr}</span>
            <span>扫码开门</span>
          </button>
        </div>

        <img class="home-hero-img" src="./assets/v3/hero-athlete.jpg" alt="SONEAR FIT" />
        <div class="home-hero-scrim"></div>

        <div class="hero-brand-overlay">
          <div class="hero-wordmark-row">
            <span class="ico" style="width:27px;height:27px;color:var(--sn-yellow);">${IC.hexLogo}</span>
            <div class="hero-wordmark">SONEAR <em>FIT</em></div>
          </div>
          <div class="hero-tagline">SO NEAR · SO FIT</div>
          <button class="hero-live-strip" data-action="open-venue-detail" data-store-id="${esc(curStore.id)}">
            <span class="pulse-dot"></span>
            <span>${esc(curStore.name)} · 距您 ${esc(curStore.distance)} · 实时 <strong class="num" style="color:#FFF;">${curStore.crowdCount}</strong> 人畅练</span>
            <span class="ico ico-sm" style="color:var(--sn-yellow);">${IC.chevronRight}</span>
          </button>
        </div>
      </section>

      <!-- Section 1: ACTIVITY / 活动 -->
      <div class="ed-header">
        <div class="ed-watermark">ACTIVITY</div>
        <div class="ed-cn">活动</div>
      </div>
      <div class="h-carousel">
        ${state.activities.map((act) => `
          <article class="poster-card" data-action="open-activity-sheet" data-act-id="${esc(act.id)}">
            <img src="${esc(act.photo)}" alt="${esc(act.title)}" />
            <div class="poster-tag"><span class="poster-tag-dot"></span><span>社群活动 · ${act.joined ? '已报名' : '报名中'}</span></div>
            <div class="poster-tray">
              <div class="poster-title">${esc(act.title)}</div>
              <div class="poster-desc">${esc(act.subtitle)}</div>
            </div>
            <span class="poster-arrow-orb">${IC.arrowUpRight}</span>
          </article>
        `).join('')}
      </div>

      <!-- Section 2: SHOP / 场馆 (All 7 Real Chongqing Stores) -->
      <div class="ed-header">
        <div class="ed-watermark">SHOP</div>
        <div class="ed-cn">场馆</div>
      </div>
      <div class="h-carousel">
        ${state.stores.map((st) => `
          <article class="poster-card" data-action="open-venue-detail" data-store-id="${esc(st.id)}">
            <img src="${esc(st.photo)}" alt="${esc(st.name)}" />
            <div class="poster-tag">
              <span class="poster-tag-dot"></span>
              <span>${esc(st.area)} · 距您 ${esc(st.distance)} · 在场 ${st.crowdCount}人</span>
            </div>
            <div class="poster-tray">
              <div class="poster-title">${esc(st.name)}</div>
              <div class="poster-desc">${esc(st.desc)}</div>
            </div>
            <span class="poster-arrow-orb">${IC.arrowUpRight}</span>
          </article>
        `).join('')}
      </div>

      <!-- Retina Architectural Feature Break: POWER ZONE -->
      <section class="arch-feature" style="cursor:pointer;" data-action="open-venue-detail" data-store-id="${esc(curStore.id)}">
        <img src="./assets/v3/power-zone.jpg" alt="SONEAR POWER ZONE" />
        <div class="arch-feature-scrim">
          <div class="hazard-strip"></div>
          <div>
            <div style="font-family:var(--sn-font-watermark);font-size:31px;font-weight:700;letter-spacing:0.10em;color:var(--sn-yellow);line-height:1;">
              POWER ZONE
            </div>
            <div style="font-family:var(--sn-font-display);font-size:10.5px;font-weight:700;letter-spacing:0.18em;color:rgba(255,255,255,0.82);margin-top:5px;">
              24H FREE WEIGHT · COMBAT CAGE · ZERO SALES
            </div>
            <div style="margin-top:11px;display:inline-flex;align-items:center;gap:6px;padding:4.5px 11px;border-radius:999px;background:rgba(10,11,14,0.76);backdrop-filter:blur(10px);border:1px solid rgba(246,229,0,0.42);font-size:11px;color:#F3F4F6;">
              <span class="pulse-dot"></span>
              <span>${esc(curStore.name)} · 深蹲架空闲 <strong class="num" style="color:var(--sn-yellow);">${curStore.racksFree}/${curStore.racksTotal}</strong> 台</span>
            </div>
          </div>
          <div class="hazard-strip"></div>
        </div>
      </section>

      <!-- Section 3: COURSE / 课程 -->
      <div class="ed-header">
        <div class="ed-watermark">COURSE</div>
        <div class="ed-cn">课程</div>
      </div>
      <div class="h-carousel">
        ${state.courses.map((c) => `
          <article class="poster-card" data-action="open-course-sheet" data-course-id="${esc(c.id)}">
            <img src="${esc(c.photo)}" alt="${esc(c.title)}" />
            <div class="poster-tag"><span class="poster-tag-dot"></span><span>${esc(c.en)} · ${c.joined ? '已预约' : `余${c.spotsLeft}席`}</span></div>
            <div class="poster-tray">
              <div class="poster-title">${esc(c.title)}</div>
              <div class="poster-desc">${esc(c.desc)}</div>
            </div>
            <span class="poster-arrow-orb">${IC.arrowUpRight}</span>
          </article>
        `).join('')}
      </div>

      <!-- Retina Vector Manifesto Footer: THIS SMART GYM IS DIFFERENT -->
      <section class="manifesto-card">
        <div style="display:flex;gap:13px;align-items:stretch;min-width:0;">
          <span style="width:3px;border-radius:3px;background:var(--sn-yellow);flex-shrink:0;"></span>
          <div>
            <div style="font-family:var(--sn-font-watermark);font-size:24px;font-weight:700;letter-spacing:0.06em;line-height:1.08;color:#FFFFFF;">
              THIS <span style="color:var(--sn-yellow);">SMART GYM</span><br/>IS DIFFERENT.
            </div>
            <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:7px;line-height:1.45;">
              重庆七店 24H 自助刷码通行 · 全程零推销打扰 · 共纪真实带训存证
            </div>
          </div>
        </div>
        <div style="width:46px;height:46px;border-radius:50%;background:rgba(246,229,0,0.10);border:1px solid rgba(246,229,0,0.38);display:flex;align-items:center;justify-content:center;color:var(--sn-yellow);flex-shrink:0;">
          <span class="ico" style="width:25px;height:25px;">${IC.hexLogo}</span>
        </div>
      </section>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   SUBPAGE: < 场馆详情 (4K Architectural Gallery + Real Distance + 24H Unlock)
   -------------------------------------------------------------------------- */
function renderVenueDetail(state, ui, store) {
  const st = store.getStore(ui.subPage.storeId);
  const storeCoaches = state.coaches.slice(0, 3);

  return `
    <div>
      <div class="back-nav-bar">
        <button class="back-btn" data-action="close-subpage" aria-label="返回"><span class="ico">${IC.chevronLeft}</span></button>
        <span class="nav-center-yellow">场馆详情</span>
        <span style="width:32px;"></span>
      </div>

      <div style="position:relative;width:100%;height:236px;overflow:hidden;">
        <img src="${esc(st.photo)}" alt="${esc(st.name)}" style="width:100%;height:100%;object-fit:cover;display:block;" />
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(0,0,0,0.92) 100%);"></div>
        <div style="position:absolute;left:16px;right:16px;bottom:12px;" class="row-between">
          <span class="sn-tag sn-tag-outline num">${esc(st.area)} 24H 智能铁馆</span>
          <span class="sn-tag sn-tag-yellow num">实时在场 ${st.crowdCount}/${st.capacity}人</span>
        </div>
      </div>

      <div class="pad-x stack-md" style="padding-top:14px;">
        <div>
          <h1 style="font-size:21px;font-weight:700;letter-spacing:-0.01em;">${esc(st.name)}</h1>
          <p style="font-size:12.5px;color:var(--sn-text-muted);line-height:1.62;margin-top:6px;">
            ${esc(st.desc)}
          </p>
        </div>

        <div class="sn-box-inset row-between">
          <div style="padding-right:8px;">
            <div style="font-size:12.5px;color:#ECEEF2;line-height:1.45;">${esc(st.address)}</div>
            <div style="font-size:11.5px;color:var(--sn-yellow);margin-top:5px;display:flex;align-items:center;gap:4px;">
              <span class="ico ico-sm">${IC.pin}</span>
              <span>距您 ${esc(st.distance)} · 深蹲架空闲 ${st.racksFree}/${st.racksTotal} 台</span>
            </div>
          </div>
          <div style="display:flex;gap:7px;flex-shrink:0;">
            <button class="sn-btn-dark" style="padding:0 11px;min-height:34px;" data-action="venue-nav-toast" data-name="${esc(st.name)}">
              <span class="ico ico-sm">${IC.pin}</span><span>导航</span>
            </button>
            <button class="sn-btn-yellow" style="padding:0 12px;min-height:34px;font-size:12px;" data-action="open-gate-modal">
              <span class="ico ico-sm">${IC.qr}</span><span>开门</span>
            </button>
          </div>
        </div>

        <!-- 3-Column Studio Coach Portrait Cards -->
        <div>
          <div class="row-between" style="margin-bottom:10px;">
            <h2 style="font-size:16.5px;font-weight:700;">驻场认证教练</h2>
            <span style="font-size:11.5px;color:var(--sn-text-faint);">点击查看排期预约</span>
          </div>
          <div class="coach-grid-3">
            ${storeCoaches.map((c) => `
              <button class="snr-coach-card" data-action="open-coach-sheet" data-coach-id="${esc(c.id)}">
                <img class="snr-coach-photo" src="${esc(c.photo)}" alt="${esc(c.name)}" />
                <div class="snr-coach-meta" style="text-align:center;padding:8px 6px 9px;">
                  <div style="font-size:13px;font-weight:700;color:#FFF;">${esc(c.name)}</div>
                  <div style="font-size:10.5px;color:var(--sn-text-muted);margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
                    ${esc(c.specialty)}
                  </div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- High-Res Architectural Space Gallery -->
        <div class="sn-box stack-sm" style="padding:13px;">
          <h2 style="font-size:16.5px;font-weight:700;">空间实景分区</h2>
          <div style="position:relative;border-radius:12px;overflow:hidden;">
            <img src="./assets/v3/store-duplex.jpg" alt="双层挑空有氧与功能草坪区" style="width:100%;height:164px;object-fit:cover;display:block;" />
            <span style="position:absolute;left:10px;bottom:8px;font-size:11px;font-weight:600;padding:3px 9px;border-radius:99px;background:rgba(0,0,0,0.72);color:#FFF;">双层挑空有氧与功能草坪区</span>
          </div>
          <div style="position:relative;border-radius:12px;overflow:hidden;">
            <img src="./assets/v3/power-zone.jpg" alt="自由力量与重型搏击区" style="width:100%;height:164px;object-fit:cover;display:block;" />
            <span style="position:absolute;left:10px;bottom:8px;font-size:11px;font-weight:600;padding:3px 9px;border-radius:99px;background:rgba(0,0,0,0.72);color:#FFF;">自由力量与重型沙袋搏击区</span>
          </div>
          <div style="position:relative;border-radius:12px;overflow:hidden;">
            <img src="./assets/v3/store-arena.jpg" alt="标准深蹲架阵列与冲刺跑道" style="width:100%;height:164px;object-fit:cover;display:block;" />
            <span style="position:absolute;left:10px;bottom:8px;font-size:11px;font-weight:600;padding:3px 9px;border-radius:99px;background:rgba(0,0,0,0.72);color:#FFF;">标准深蹲架阵列与体能跑道</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   TAB 2: 服务商城 | 积分商城 (Crisp Studio Thumbnails + Vector Search & Cart)
   -------------------------------------------------------------------------- */
function renderMallTab(state, ui, store) {
  const mallMode = ui.mallMode || 'service'; // 'service' | 'points'
  const activeCat = ui.mallCat || 'recommend';
  const searchKw = (ui.mallSearch || '').trim().toLowerCase();
  const curStore = store.getStore();
  const m = store.getMember('m_shen');
  const cartQty = state.cart.reduce((s, x) => s + x.qty, 0);

  const cats = [
    { id: 'recommend', name: '店长推荐', desc: '店长严选高频口碑卡课' },
    { id: 'hot', name: '热销榜单', desc: '门店高频复购人气王' },
    { id: 'card', name: '会员卡', desc: '24H全天候自助畅练卡项' },
    { id: 'course', name: '健身课', desc: '共纪存证私教包与体验课' },
    { id: 'gear', name: '运动周边', desc: 'SNR大黄蜂定制运动装备' }
  ];

  const list = state.mallProducts.filter((p) => {
    if (p.mall !== mallMode) return false;
    if (searchKw) return p.title.toLowerCase().includes(searchKw) || p.subtitle.toLowerCase().includes(searchKw);
    return p.cats.includes(activeCat);
  });

  const curCatObj = cats.find((c) => c.id === activeCat) || cats[0];

  return `
    <div>
      <div class="sub-topbar">
        <button class="mall-tab ${mallMode === 'service' ? 'is-active' : ''}" data-action="set-mall-mode" data-mode="service">服务商城</button>
        <button class="mall-tab ${mallMode === 'points' ? 'is-active' : ''}" data-action="set-mall-mode" data-mode="points">积分商城</button>
      </div>

      <div class="pad-x stack-sm">
        <div class="row-between" style="gap:10px;">
          <button style="text-align:left;flex-shrink:0;" data-action="open-address-sheet">
            <div style="font-size:12.5px;color:#FFFFFF;font-weight:700;display:flex;align-items:center;gap:4px;">
              <span class="ico ico-sm" style="color:var(--sn-yellow);">${IC.pin}</span>
              <span>${esc(curStore.name)}</span>
            </div>
            <div style="font-size:11px;color:var(--sn-text-muted);padding-left:17px;">距您 ${esc(curStore.distance)} · 切换 ›</div>
          </button>
          <div class="search-wrap">
            <span class="ico ico-sm">${IC.search}</span>
            <input id="mall-search-input" class="search-pill" type="text" placeholder="搜索卡项、课程或装备" value="${esc(ui.mallSearch || '')}" />
          </div>
        </div>

        <div style="background:#14161B;border:1px solid rgba(255,255,255,0.06);border-radius:10px;padding:7px 11px;display:flex;align-items:center;gap:7px;font-size:11.5px;color:var(--sn-text-muted);">
          <span class="ico ico-sm" style="color:var(--sn-yellow);">${IC.spark}</span>
          <span>${mallMode === 'points' ? `当前 SNR 健康账户可用积分：${m.points} 分（到店签到 +20 分/次）` : '全城七店 24H 通用开卡，购卡后即刻激活扫码与刷脸门禁'}</span>
        </div>
      </div>

      <div class="mall-body">
        <nav class="mall-cats">
          ${cats.map((cat) => `
            <button class="mall-cat-btn ${activeCat === cat.id ? 'is-active' : ''}" data-action="set-mall-cat" data-cat="${cat.id}">
              ${esc(cat.name)}
            </button>
          `).join('')}
        </nav>

        <section class="mall-panel">
          <div style="font-size:14.5px;font-weight:700;">${esc(curCatObj.name)}</div>
          <div style="font-size:11px;color:var(--sn-text-faint);margin-bottom:8px;">${esc(curCatObj.desc)}</div>

          ${list.length === 0 ? `
            <div style="padding:28px 10px;text-align:center;font-size:12px;color:var(--sn-text-faint);">未找到匹配商品，请尝试其他关键词</div>
          ` : list.map((item) => `
            <div class="mall-item">
              <div class="mall-thumb-wrap">
                <img src="${esc(item.thumb)}" alt="${esc(item.title)}" />
                ${item.badge ? `<span class="mall-thumb-badge">${esc(item.badge)}</span>` : ''}
              </div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:13.5px;font-weight:700;color:#FFF;line-height:1.3;">${esc(item.title)}</div>
                <div style="font-size:11px;color:var(--sn-text-muted);margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
                  ${esc(item.subtitle)}
                </div>
                <div class="num" style="font-size:16.5px;font-weight:700;color:var(--sn-yellow);margin-top:5px;display:flex;align-items:center;gap:4px;">
                  ${item.mall === 'points'
                    ? `<span class="ico ico-sm">${IC.diamond}</span><span>${item.points} 积分</span>`
                    : `<span>¥${item.price.toFixed(2)}</span>`}
                </div>
                ${item.origPrice ? `<div class="num" style="font-size:10.5px;color:var(--sn-text-faint);text-decoration:line-through;">门店原价 ¥${item.origPrice.toFixed(2)}</div>` : ''}
              </div>
              <button class="mall-plus-btn" data-action="mall-add-cart" data-prod-id="${esc(item.id)}" aria-label="加入清单">+</button>
            </div>
          `).join('')}
        </section>
      </div>

      <button class="cart-fab" data-action="open-cart-sheet" aria-label="查看购物清单">
        <span class="ico ico-lg">${IC.bag}</span>
        ${cartQty > 0 ? `<span class="dock-dot" style="top:-3px;right:-3px;">${cartQty}</span>` : ''}
      </button>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   TAB 3: 运动 | 课程 | 场馆 | 教练 | 活动 (Seamless Black-Yellow Gongji Space)
   -------------------------------------------------------------------------- */
function renderSportTab(state, ui, store) {
  const sub = ui.sportSub || 'gongji'; // 'gongji' | 'course' | 'venue' | 'coach' | 'activity'

  return `
    <div>
      <nav class="sport-nav">
        <button class="sport-nav-item ${sub === 'gongji' ? 'is-active' : ''}" data-action="set-sport-sub" data-sub="gongji">运动</button>
        <button class="sport-nav-item ${sub === 'course' ? 'is-active' : ''}" data-action="set-sport-sub" data-sub="course">课程</button>
        <button class="sport-nav-item ${sub === 'venue' ? 'is-active' : ''}" data-action="set-sport-sub" data-sub="venue">场馆</button>
        <button class="sport-nav-item ${sub === 'coach' ? 'is-active' : ''}" data-action="set-sport-sub" data-sub="coach">教练</button>
        <button class="sport-nav-item ${sub === 'activity' ? 'is-active' : ''}" data-action="set-sport-sub" data-sub="activity">活动</button>
      </nav>

      <div class="pad-x stack-md" style="padding-top:6px;">
        ${sub === 'gongji' ? renderSportGongjiModule(state, ui, store) : ''}
        ${sub === 'course' ? renderSportCourseList(state) : ''}
        ${sub === 'venue' ? renderSportVenueList(state) : ''}
        ${sub === 'coach' ? renderSportCoachGrid(state, ui) : ''}
        ${sub === 'activity' ? renderSportActivityList(state) : ''}
      </div>
    </div>
  `;
}

function renderSportGongjiModule(state, ui, store) {
  const m = store.getMember('m_shen');
  const gView = ui.gongjiView || 'calendar'; // 'calendar' | 'diet' | 'body' | 'letter'
  const selDate = ui.selectedCalDate || '2026-12-12';
  const progressPct = Math.min(100, Math.round((m.usedLessons / Math.max(1, m.totalLessons)) * 100));

  return `
    <div class="stack-md">
      <!-- SONEAR Black-Yellow Gongji Service Relationship Card -->
      <section class="sn-box-yellow stack-sm">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:11px;">
            <img src="./assets/v3/coach-luo.jpg" alt="罗红" style="width:46px;height:46px;border-radius:12px;object-fit:cover;border:1.5px solid var(--sn-yellow);" />
            <div>
              <div style="font-size:14.5px;font-weight:700;">共纪训练档案 · 罗红带训</div>
              <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:2px;">
                小课包剩余 <strong class="num" style="color:var(--sn-yellow);font-size:14px;">${m.remainingLessons}</strong>/${m.totalLessons} 节 · 本月到店 <strong class="num" style="color:#FFF;">${m.monthlyCheckins}</strong> 次
              </div>
            </div>
          </div>
          <button class="sn-btn-ghost-yellow" data-action="open-gate-modal">
            <span class="ico ico-sm">${IC.qr}</span><span>开门码</span>
          </button>
        </div>

        <div style="height:5px;border-radius:99px;background:rgba(255,255,255,0.09);overflow:hidden;">
          <div style="height:100%;width:${progressPct}%;background:var(--sn-yellow);border-radius:99px;"></div>
        </div>

        <div class="pill-tabs">
          <button class="pill-tab ${gView === 'calendar' ? 'is-active' : ''}" data-action="set-gongji-view" data-view="calendar">训练月历</button>
          <button class="pill-tab ${gView === 'diet' ? 'is-active' : ''}" data-action="set-gongji-view" data-view="diet">语音饮食</button>
          <button class="pill-tab ${gView === 'body' ? 'is-active' : ''}" data-action="set-gongji-view" data-view="body">身体睡眠</button>
          <button class="pill-tab ${gView === 'letter' ? 'is-active' : ''}" data-action="set-gongji-view" data-view="letter">成长信 · ${m.growthLetters.length}</button>
        </div>
      </section>

      ${gView === 'calendar' ? renderBlackYellowCalendar(m, selDate, false) : ''}
      ${gView === 'diet' ? renderBlackYellowDiet(m) : ''}
      ${gView === 'body' ? renderBlackYellowBody(m) : ''}
      ${gView === 'letter' ? renderBlackYellowLetters(m) : ''}
    </div>
  `;
}

export function renderBlackYellowCalendar(member, selDate, isCoach = false) {
  const weekdays = ['一', '二', '三', '四', '五', '六', '日'];
  const cells = [{ muted: true, label: '30' }];
  for (let d = 1; d <= 31; d++) {
    const iso = `2026-12-${String(d).padStart(2, '0')}`;
    cells.push({
      muted: false,
      day: d,
      iso,
      acts: member.calendarActivities[iso] || [],
      isToday: iso === '2026-12-12',
      isSelected: iso === selDate
    });
  }
  while (cells.length % 7 !== 0) cells.push({ muted: true, label: String(cells.length - 31) });

  const dayActs = member.calendarActivities[selDate] || [];

  return `
    <section class="sn-box stack-sm">
      <div class="row-between">
        <div>
          <span class="num" style="font-size:15px;font-weight:700;">2026年12月</span>
          <span style="font-size:11px;color:var(--sn-text-muted);margin-left:6px;">空心=待上 · 实心=已完成</span>
        </div>
        <button class="sn-btn-ghost-yellow" data-action="open-self-workout-sheet" data-date="${esc(selDate)}">＋记24H自练</button>
      </div>

      <div style="display:flex;gap:13px;font-size:11px;color:var(--sn-text-muted);">
        <span style="display:inline-flex;align-items:center;gap:5px;"><i class="g-ring pt done"></i>教练私教</span>
        <span style="display:inline-flex;align-items:center;gap:5px;"><i class="g-ring self done"></i>24H自主力量</span>
        <span style="display:inline-flex;align-items:center;gap:5px;"><i class="g-ring cardio done"></i>独立有氧</span>
      </div>

      <div class="cal-grid-7">
        ${weekdays.map((w) => `<div class="cal-head-cell">${w}</div>`).join('')}
      </div>
      <div class="cal-grid-7">
        ${cells.map((c) => {
          if (c.muted) return `<div class="cal-day-btn is-muted"><span>${c.label}</span><div class="ring-row"></div></div>`;
          const pt = c.acts.find((a) => a.type === 'pt');
          const sf = c.acts.find((a) => a.type === 'self');
          const ca = c.acts.find((a) => a.type === 'cardio');
          return `
            <button class="cal-day-btn ${c.isToday ? 'is-today' : ''} ${c.isSelected ? 'is-selected' : ''}" data-action="pick-cal-date" data-date="${c.iso}">
              <span>${c.day}</span>
              <div class="ring-row">
                ${pt ? `<i class="g-ring pt ${pt.status === 'done' ? 'done' : 'open'}"></i>` : ''}
                ${sf ? `<i class="g-ring self ${sf.status === 'done' ? 'done' : 'open'}"></i>` : ''}
                ${ca ? `<i class="g-ring cardio ${ca.status === 'done' ? 'done' : 'open'}"></i>` : ''}
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </section>

    <section class="sn-box stack-sm">
      <div class="row-between">
        <span class="num" style="font-size:14px;font-weight:700;">${esc(selDate)} 训练处方与课后反馈</span>
        ${isCoach ? `<button class="sn-btn-yellow" style="min-height:31px;padding:0 12px;font-size:12px;" data-action="open-voice-course-sheet" data-date="${esc(selDate)}"><span class="ico ico-sm">${IC.mic}</span><span>语音记课</span></button>` : ''}
      </div>

      ${dayActs.length === 0 ? `
        <div class="sn-box-inset" style="font-size:12px;color:var(--sn-text-muted);text-align:center;padding:18px 14px;">
          当日暂无记录，点右上角「＋记24H自练」可记录场馆自主训练（不扣私教课时）。
        </div>
      ` : dayActs.map((act) => `
        <div class="sn-box-inset stack-sm">
          <div class="row-between">
            <span style="font-size:13.5px;font-weight:700;">${esc(act.title)}</span>
            <span class="sn-tag ${act.status === 'done' ? 'sn-tag-yellow' : 'sn-tag-outline'}">${act.status === 'done' ? '已完成' : '待上课'}</span>
          </div>
          ${act.kcalRange ? `<div style="font-size:11px;color:var(--sn-text-muted);">${esc(act.time || '')} · 消耗参考 ${esc(act.kcalRange)}</div>` : ''}
          ${act.exercises?.length ? `
            <div class="stack-sm" style="gap:5px;">
              ${act.exercises.map((ex) => `<div style="font-size:12px;padding:6px 9px;background:#111317;border:1px solid rgba(255,255,255,0.04);border-radius:7px;">• ${esc(ex)}</div>`).join('')}
            </div>
          ` : ''}
          ${act.feedback ? `
            <div style="padding:10px 11px;border-radius:9px;background:#111317;border-left:3px solid var(--sn-yellow);" class="stack-sm">
              <div class="row-between">
                <span style="font-size:12px;font-weight:700;color:var(--sn-yellow);">教练课后正式反馈</span>
                <span class="num" style="font-size:10.5px;color:var(--sn-text-faint);">${esc(act.feedback.sentAt)}</span>
              </div>
              <div style="font-size:12px;color:#FFF;line-height:1.55;">${esc(act.feedback.summary)}</div>
              <div style="font-size:11px;color:var(--sn-text-muted);">
                亮点：${esc(act.feedback.progress)} ｜ 下节重点：${esc(act.feedback.nextFocus)}
              </div>
            </div>
          ` : ''}
        </div>
      `).join('')}
    </section>
  `;
}

function renderBlackYellowDiet(m) {
  const kcal = m.meals.reduce((s, x) => s + x.kcal, 0);
  const p = m.meals.reduce((s, x) => s + x.protein, 0).toFixed(1);
  const c = m.meals.reduce((s, x) => s + x.carbs, 0).toFixed(1);
  const f = m.meals.reduce((s, x) => s + x.fat, 0).toFixed(1);
  const pct = Math.min(100, Math.round((kcal / m.targetKcal) * 100));

  return `
    <section class="sn-box stack-sm">
      <div class="row-between">
        <div>
          <div style="font-size:11.5px;color:var(--sn-text-muted);">今日摄入 / 教练建议参考</div>
          <div class="num" style="font-size:21px;font-weight:700;color:var(--sn-yellow);">${kcal} <span style="font-size:12px;color:var(--sn-text-muted);">/ ${m.targetKcal} kcal</span></div>
        </div>
        <button class="sn-btn-yellow" style="min-height:34px;padding:0 13px;font-size:12px;" data-action="open-voice-diet-sheet">
          <span class="ico ico-sm">${IC.mic}</span><span>语音记饮食</span>
        </button>
      </div>
      <div style="height:7px;border-radius:99px;background:#22252C;overflow:hidden;">
        <div style="height:100%;width:${pct}%;background:var(--sn-yellow);border-radius:99px;"></div>
      </div>
      <div class="grid-3">
        <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">蛋白质</div><div class="num" style="font-size:15px;font-weight:700;">${p}g</div></div>
        <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">碳水</div><div class="num" style="font-size:15px;font-weight:700;">${c}g</div></div>
        <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">脂肪</div><div class="num" style="font-size:15px;font-weight:700;">${f}g</div></div>
      </div>
      <div class="sn-box-inset row-between">
        <span style="font-size:12px;">今日饮水总量（目标 ${m.waterTargetMl}ml）</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <input id="water-ml-input" type="number" class="sn-input num" style="width:84px;padding:5px 8px;text-align:right;" value="${m.waterMl}" />
          <button class="sn-btn-dark" style="min-height:30px;padding:0 11px;" data-action="save-water">保存</button>
        </div>
      </div>
      ${m.meals.map((ml) => `
        <div class="sn-box-inset row-between">
          <div style="padding-right:8px;">
            <div class="num" style="font-size:11px;color:var(--sn-yellow);">${esc(ml.time)}</div>
            <div style="font-size:12.5px;font-weight:600;margin-top:1px;">${esc(ml.items)}</div>
          </div>
          <span class="num" style="font-size:13px;font-weight:700;flex-shrink:0;">${ml.kcal} kcal</span>
        </div>
      `).join('')}
    </section>
  `;
}

function renderBlackYellowBody(m) {
  const logs = m.bodyLogs;
  const latest = logs[logs.length - 1];
  const first = logs[0];
  const minW = Math.min(...logs.map((x) => x.weight)) - 0.5;
  const maxW = Math.max(...logs.map((x) => x.weight)) + 0.5;
  const pts = logs.map((l, i) => {
    const x = 24 + (i / Math.max(1, logs.length - 1)) * 272;
    const y = 86 - ((l.weight - minW) / Math.max(0.5, maxW - minW)) * 60;
    return { x, y, ...l };
  });
  const polyPoints = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `M ${pts[0].x.toFixed(1)},94 L ${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')} L ${pts[pts.length - 1].x.toFixed(1)},94 Z`;

  return `
    <section class="sn-box stack-sm">
      <div class="row-between">
        <span style="font-size:14px;font-weight:700;">近28天实测身体与睡眠趋势</span>
        <span class="sn-tag sn-tag-yellow num">腰围 ${(latest.waist - first.waist).toFixed(1)}cm</span>
      </div>
      <div class="sn-box-inset" style="padding:10px 8px 6px;">
        <svg viewBox="0 0 320 114" width="100%" height="114">
          <defs>
            <linearGradient id="snAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#F6E500" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#F6E500" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          <path d="${areaPath}" fill="url(#snAreaGrad)" />
          <polyline fill="none" stroke="#F6E500" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${polyPoints}" />
          ${pts.map((p) => `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="#0D0F13" stroke="#F6E500" stroke-width="2.2"/>
            <text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700">${p.weight}</text>
            <text x="${p.x.toFixed(1)}" y="108" text-anchor="middle" fill="#8E94A0" font-size="9.5">${p.date}</text>
          `).join('')}
        </svg>
      </div>
      <div class="grid-3">
        <div><label style="font-size:11px;color:var(--sn-text-muted);">体重(kg)</label><input id="bd-w" type="number" step="0.1" class="sn-input num" value="${latest.weight}" /></div>
        <div><label style="font-size:11px;color:var(--sn-text-muted);">腰围(cm)</label><input id="bd-waist" type="number" step="0.1" class="sn-input num" value="${latest.waist}" /></div>
        <div><label style="font-size:11px;color:var(--sn-text-muted);">昨晚睡眠(h)</label><input id="bd-sleep" type="number" step="0.1" class="sn-input num" value="${latest.sleep}" /></div>
      </div>
      <input id="bd-mental" type="text" class="sn-input" value="${esc(m.mentalState)}" placeholder="今日精神状态与体感" />
      <button class="sn-btn-yellow" style="width:100%;" data-action="save-body">保存今日指标（同步绑定教练）</button>
    </section>
  `;
}

function renderBlackYellowLetters(m) {
  return `
    <div class="stack-sm">
      ${m.growthLetters.map((gl) => `
        <article class="sn-box-yellow stack-sm">
          <div class="row-between">
            <span class="sn-tag sn-tag-yellow"><span class="ico ico-sm">${IC.mail}</span><span>共纪阶段成长信</span></span>
            <span class="num" style="font-size:11px;color:var(--sn-text-muted);">${esc(gl.sentAt)}</span>
          </div>
          <div style="font-size:15.5px;font-weight:700;line-height:1.35;">${esc(gl.stageTitle)}</div>
          <div class="sn-box-inset" style="font-size:11.5px;color:var(--sn-yellow);line-height:1.55;">${esc(gl.verifiedMetrics)}</div>
          <div style="white-space:pre-line;font-size:13px;line-height:1.72;color:#ECEEF2;">${esc(gl.content)}</div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderSportCourseList(state) {
  const booked = state.courses.filter((c) => c.joined);
  return `
    <div class="stack-md">
      <div>
        <div style="font-size:15px;font-weight:700;margin-bottom:8px;">我的课程</div>
        <button class="sn-btn-yellow" style="width:100%;" data-action="open-my-courses-sheet">
          <span class="ico">${IC.receipt}</span>
          <span>已购课程（私教剩 3 节 · 已约团课 ${booked.length} 节）</span>
        </button>
      </div>

      <div style="font-size:15px;font-weight:700;">精品团体课</div>
      ${state.courses.map((c) => `
        <article class="poster-card is-full" data-action="open-course-sheet" data-course-id="${esc(c.id)}">
          <img src="${esc(c.photo)}" alt="${esc(c.title)}" />
          <div class="poster-tag"><span class="poster-tag-dot"></span><span>${esc(c.en)} · ${c.joined ? '已预约' : `余${c.spotsLeft}席`}</span></div>
          <div class="poster-tray">
            <div class="poster-title">${esc(c.title)}</div>
            <div class="poster-desc">${esc(c.desc)}</div>
          </div>
          <span class="poster-arrow-orb">${IC.arrowUpRight}</span>
        </article>
      `).join('')}
    </div>
  `;
}

function renderSportVenueList(state) {
  return `
    <div class="stack-md">
      <div style="font-size:15px;font-weight:700;">重庆七店 24H 全城通用</div>
      ${state.stores.map((st) => `
        <article class="poster-card is-full" data-action="open-venue-detail" data-store-id="${esc(st.id)}">
          <img src="${esc(st.photo)}" alt="${esc(st.name)}" />
          <div class="poster-tag"><span class="poster-tag-dot"></span><span>${esc(st.area)} · 距您 ${esc(st.distance)} · 在场 ${st.crowdCount}人</span></div>
          <div class="poster-tray">
            <div class="poster-title">${esc(st.name)}</div>
            <div class="poster-desc">${esc(st.desc)}</div>
          </div>
          <span class="poster-arrow-orb">${IC.arrowUpRight}</span>
        </article>
      `).join('')}
    </div>
  `;
}

function renderSportCoachGrid(state, ui) {
  const kw = (ui.coachSearch || '').trim().toLowerCase();
  const list = state.coaches.filter((c) => !kw || c.name.toLowerCase().includes(kw) || c.specialty.toLowerCase().includes(kw));

  return `
    <div class="stack-md">
      <div class="search-wrap">
        <span class="ico ico-sm">${IC.search}</span>
        <input id="coach-search-input" class="search-pill" type="text" placeholder="搜索教练姓名或擅长方向" value="${esc(ui.coachSearch || '')}" />
      </div>
      <div class="coach-grid-2">
        ${list.map((c) => `
          <button class="snr-coach-card" data-action="open-coach-sheet" data-coach-id="${esc(c.id)}">
            <img class="snr-coach-photo" src="${esc(c.photo)}" alt="${esc(c.name)}" />
            <div class="snr-coach-meta">
              <div style="font-size:14.5px;font-weight:700;color:#FFF;">
                ${esc(c.name)}
                ${c.isGold ? `<span class="gold-coach-tag">金牌认证</span>` : ''}
              </div>
              <div class="num" style="font-size:11.5px;color:#D0D4DC;margin-top:4px;">
                <span style="color:var(--sn-yellow);font-weight:700;">${c.gender === '♀' ? '女' : '男'}</span> ·
                ${c.age}岁 · ${esc(c.height)} · ${esc(c.weight)}
              </div>
              <div style="font-size:10.5px;color:var(--sn-yellow);margin-top:4px;display:flex;align-items:center;justify-content:space-between;">
                <span>共纪存证 ${c.evidenceTraces} 次</span>
                <span>预约 ›</span>
              </div>
            </div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSportActivityList(state) {
  return `
    <div class="stack-md">
      <div style="font-size:15px;font-weight:700;">会员社群活动</div>
      ${state.activities.map((act) => `
        <article class="poster-card is-full" data-action="open-activity-sheet" data-act-id="${esc(act.id)}">
          <img src="${esc(act.photo)}" alt="${esc(act.title)}" />
          <div class="poster-tag"><span class="poster-tag-dot"></span><span>${act.joined ? '已报名参与' : '进行中'}</span></div>
          <div class="poster-tray">
            <div class="poster-title">${esc(act.title)}</div>
            <div class="poster-desc">${esc(act.subtitle)}</div>
          </div>
          <span class="poster-arrow-orb">${IC.arrowUpRight}</span>
        </article>
      `).join('')}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   TAB 4: 我的 + 订单/积分/设置子页 + 共纪教练与老板经营工作台原生黑黄切换
   -------------------------------------------------------------------------- */
function renderMeTab(state, ui, store) {
  const m = store.getMember('m_shen');

  return `
    <div>
      <section class="profile-hero">
        <button style="position:absolute;top:52px;right:18px;font-size:12px;color:var(--sn-text-muted);display:inline-flex;align-items:center;gap:4px;" data-action="open-profile-edit">
          <span class="ico ico-sm">${IC.edit}</span><span>编辑</span>
        </button>
        <div class="hex-avatar">
          <span class="ico" style="width:40px;height:40px;color:var(--sn-yellow);">${IC.hexLogo}</span>
        </div>
        <div style="font-size:16px;font-weight:700;">${esc(m.name)} <span class="num" style="font-size:13px;color:var(--sn-text-muted);font-weight:500;">179****${esc(m.phoneTail)}</span></div>
        <div class="num" style="font-size:13px;color:#E5E7EB;margin-top:5px;">
          ${m.age}岁 · ${esc(m.gender)} · ${m.height}cm · ${m.weight}kg
        </div>
        <div style="font-size:12px;color:var(--sn-text-muted);margin-top:5px;">已加入索耐尔 <strong class="num" style="color:#FFF;">${m.joinedDays}</strong> 天 · ${esc(m.cardName)}剩 <strong class="num" style="color:var(--sn-yellow);">${m.cardDaysLeft}</strong> 天</div>
      </section>

      <section class="menu-list">
        <button class="menu-row" data-action="jump-renew-card">
          <span class="menu-row-left"><span class="ico" style="color:var(--sn-yellow);">${IC.card}</span><span>续购会员卡</span></span>
          <span class="ico ico-sm" style="color:var(--sn-text-faint);">${IC.chevronRight}</span>
        </button>
        <button class="menu-row" data-action="open-subpage" data-sub="orders">
          <span class="menu-row-left"><span class="ico" style="color:var(--sn-yellow);">${IC.receipt}</span><span>我的订单</span></span>
          <span class="num" style="color:var(--sn-text-muted);font-size:13px;display:inline-flex;align-items:center;gap:4px;">${state.orders.length} 笔 <span class="ico ico-sm">${IC.chevronRight}</span></span>
        </button>
        <button class="menu-row" data-action="open-subpage" data-sub="points">
          <span class="menu-row-left"><span class="ico" style="color:var(--sn-yellow);">${IC.diamond}</span><span>SNR 健康账户</span></span>
          <span class="num" style="color:var(--sn-yellow);font-weight:700;display:inline-flex;align-items:center;gap:4px;">${m.points} 积分 <span class="ico ico-sm">${IC.chevronRight}</span></span>
        </button>
        <button class="menu-row" data-action="open-subpage" data-sub="settings">
          <span class="menu-row-left"><span class="ico" style="color:var(--sn-yellow);">${IC.sliders}</span><span>系统设置</span></span>
          <span class="ico ico-sm" style="color:var(--sn-text-faint);">${IC.chevronRight}</span>
        </button>
      </section>

      <!-- Cohesive Black-Yellow Role Portal for Coach (Gongji) & Boss (Operations Cockpit) -->
      <section class="pad-x" style="margin-top:20px;">
        <div class="sn-box-yellow stack-sm">
          <div class="row-between">
            <span style="font-size:13px;font-weight:700;color:var(--sn-yellow);">SONEAR 内部带训与经营管理台</span>
            <span class="sn-tag sn-tag-outline">同源黑黄系统</span>
          </div>
          <div class="grid-2">
            <button class="sn-btn-dark" data-action="switch-role" data-role="coach">
              <span class="ico">${IC.mic}</span><span>共纪教练端</span>
            </button>
            <button class="sn-btn-yellow" style="min-height:38px;font-size:12.5px;" data-action="switch-role" data-role="boss">
              <span class="ico">${IC.chart}</span><span>老板经营端</span>
            </button>
          </div>
        </div>
      </section>

      <footer style="text-align:center;padding:28px 16px 16px;color:var(--sn-text-faint);font-size:11.5px;line-height:1.75;">
        <div style="font-family:var(--sn-font-display);font-size:13px;font-weight:700;color:#5A5F6B;letter-spacing:0.12em;">SONEAR FIT · SO NEAR SO FIT</div>
        <div>客服热线: 177 2317 5204</div>
        <div>电子邮箱: 1614333567@qq.com</div>
        <div>Copyright 2024–2026 Sonear-Sports.Com.Cn All Rights Reserved.</div>
      </footer>
    </div>
  `;
}

function renderOrdersSubpage(state, ui) {
  const stFilter = ui.orderStatus || '全部';
  const catFilter = ui.orderCat || '全部';
  const list = state.orders.filter((o) => {
    if (stFilter !== '全部' && o.status !== stFilter) return false;
    if (catFilter !== '全部' && o.cat !== catFilter) return false;
    return true;
  });

  return `
    <div>
      <div class="back-nav-bar">
        <button class="back-btn" data-action="close-subpage" aria-label="返回"><span class="ico">${IC.chevronLeft}</span></button>
        <span class="nav-center-yellow">我的订单</span>
        <span style="width:32px;"></span>
      </div>
      <div class="pad-x stack-md">
        <div class="pill-tabs">
          ${['全部', '待付款', '待核销', '已完成'].map((s) => `
            <button class="pill-tab ${stFilter === s ? 'is-active' : ''}" data-action="set-order-status" data-val="${s}">${s}</button>
          `).join('')}
        </div>
        <div class="pill-tabs">
          ${['全部', '会员卡', '健身课', '健身器材'].map((c) => `
            <button class="pill-tab ${catFilter === c ? 'is-active' : ''}" data-action="set-order-cat" data-val="${c}">${c}</button>
          `).join('')}
        </div>

        ${list.length === 0 ? `
          <div class="sn-box" style="text-align:center;color:var(--sn-text-muted);padding:32px 16px;">该筛选下暂无订单记录</div>
        ` : list.map((o) => `
          <div class="sn-box stack-sm">
            <div class="row-between">
              <span class="num" style="font-size:11.5px;color:var(--sn-text-muted);">单号 ${esc(o.id)} · ${esc(o.storeName)}</span>
              <span class="sn-tag sn-tag-yellow">${esc(o.status)}</span>
            </div>
            <div style="font-size:14.5px;font-weight:700;">${esc(o.title)}</div>
            <div class="row-between">
              <span class="num" style="font-size:11.5px;color:var(--sn-text-faint);">${esc(o.date)}</span>
              <span class="num" style="font-size:15px;font-weight:700;color:var(--sn-yellow);">${esc(o.amount)}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderPointsSubpage(state, store) {
  const m = store.getMember('m_shen');
  return `
    <div>
      <div class="back-nav-bar">
        <button class="back-btn" data-action="close-subpage" aria-label="返回"><span class="ico">${IC.chevronLeft}</span></button>
        <span class="nav-center-yellow">积分记录</span>
        <span style="width:32px;"></span>
      </div>
      <div class="pad-x stack-md">
        <div class="sn-box-yellow row-between">
          <div>
            <div style="font-size:12px;color:var(--sn-text-muted);">SNR 健康账户可用积分</div>
            <div class="num" style="font-size:28px;font-weight:700;color:var(--sn-yellow);">${m.points}</div>
          </div>
          <button class="sn-btn-yellow" style="min-height:34px;font-size:12px;" data-action="jump-points-mall">去积分商城兑换</button>
        </div>
        ${m.pointsHistory.map((p) => `
          <div class="sn-box row-between">
            <div>
              <div style="font-size:13.5px;font-weight:600;">${esc(p.title)}</div>
              <div class="num" style="font-size:11px;color:var(--sn-text-faint);margin-top:2px;">${esc(p.time)}</div>
            </div>
            <span class="num" style="font-size:16px;font-weight:700;color:${p.delta.startsWith('+') ? 'var(--sn-yellow)' : '#FF6B7A'};">${esc(p.delta)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSettingsSubpage() {
  return `
    <div>
      <div class="back-nav-bar">
        <button class="back-btn" data-action="close-subpage" aria-label="返回"><span class="ico">${IC.chevronLeft}</span></button>
        <span class="nav-center-yellow">系统设置</span>
        <span style="width:32px;"></span>
      </div>
      <div class="pad-x stack-md">
        <div class="sn-box stack-sm" style="line-height:1.68;font-size:12.5px;color:var(--sn-text-muted);">
          <div style="font-size:15px;font-weight:700;color:#FFF;">索耐尔健身小程序服务与隐私说明</div>
          <p>1. 24H智能门禁与定位授权：仅用于匹配最近门店距离、生成防截图动态通行二维码及签到积分发放，未授权不影响基础场馆浏览。</p>
          <p>2. 共纪训练与健康档案主权：您在服务关系内记录的体重、围度、睡眠、饮食及教练发送的课后反馈与《阶段成长信》均归您本人所有；更换教练或停卡不会删除既有历史档案。</p>
        </div>
      </div>
    </div>
  `;
}
