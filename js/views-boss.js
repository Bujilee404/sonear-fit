/* ==========================================================================
   SONEAR FIT × 共纪 — Role 3: 老板 / 店长经营中枢 (v3 · 纯黑亮黄全矢量精工版)
   覆盖重庆 7 店实时营收、盈亏线、双轨课提矩阵、流失续费参谋与 24H 门禁智控
   ========================================================================== */

import { IC } from './icons.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderBossView(state, ui, store) {
  const tab = ui.bossTab || 'overview';
  const curStore = store.getStore();

  const topBar = `
    <div class="back-nav-bar">
      <button class="top-pill-outline" style="height:29px;padding:0 10px;font-size:11.5px;" data-action="switch-role" data-role="member">
        <span class="ico ico-sm">${IC.chevronLeft}</span><span>会员端</span>
      </button>
      <span class="nav-center-yellow">经营中枢 · ${esc(curStore.name.slice(0, 5))}</span>
      <span style="width:16px;"></span>
    </div>
  `;

  if (tab === 'overview') return topBar + renderBossOverview(state, store);
  if (tab === 'kpi') return topBar + renderBossKpi(state, store);
  if (tab === 'strategy') return topBar + renderBossStrategy(state, store);
  return topBar + renderBossIoT(state, store);
}

function renderBossOverview(state, store) {
  const fin = store.getStoreFin();
  const all7Total = state.stores.reduce((s, x) => s + x.membershipRev + x.ptRev + x.otherRev, 0);
  const pct = Math.min(100, Math.round((fin.totalActual / fin.targetRevenue) * 100));
  const bePct = Math.min(100, Math.round((fin.breakevenLine / fin.targetRevenue) * 100));
  const rows = store.computeKpiRows();
  const anomalies = rows.filter((r) => r.isAnomaly).length;

  return `
    <div class="pad-x stack-md">
      <!-- All 7 Chongqing Stores Switcher -->
      <div class="pill-tabs">
        ${state.stores.map((st) => `
          <button class="pill-tab ${st.id === state.currentStoreId ? 'is-active' : ''}" data-action="boss-pick-store" data-store-id="${esc(st.id)}">
            ${esc(st.name.replace('旗舰店', '').replace('游乐场店', '店'))}
          </button>
        `).join('')}
      </div>

      <!-- Store Revenue & Breakeven Hero -->
      <section class="sn-box-yellow stack-sm">
        <div class="row-between">
          <div>
            <div style="font-size:11.5px;color:var(--sn-text-muted);">${esc(fin.name)} · 本月实时总业绩</div>
            <div class="num" style="font-size:28px;font-weight:700;color:var(--sn-yellow);line-height:1.18;">¥${fin.totalActual.toLocaleString()}</div>
          </div>
          <span class="sn-tag ${fin.aboveBreakeven ? 'sn-tag-green' : 'sn-tag-red'} num">
            ${fin.aboveBreakeven ? `过盈亏线 +¥${fin.breakevenDiff.toLocaleString()}` : `距盈亏差 ¥${Math.abs(fin.breakevenDiff).toLocaleString()}`}
          </span>
        </div>

        <div>
          <div class="row-between" style="font-size:11px;color:var(--sn-text-muted);margin-bottom:5px;">
            <span>达成率 <strong class="num" style="color:#FFF;">${fin.ratePct}%</strong></span>
            <span class="num">盈亏线 ¥${(fin.breakevenLine / 1000).toFixed(0)}k ｜ 目标 ¥${(fin.targetRevenue / 1000).toFixed(0)}k</span>
          </div>
          <div style="height:9px;border-radius:99px;background:#22252D;position:relative;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:${fin.aboveBreakeven ? 'var(--sn-yellow)' : 'var(--sn-danger)'};border-radius:99px;"></div>
            <div style="position:absolute;top:0;bottom:0;left:${bePct}%;width:2px;background:#FF4D5E;" title="盈亏平衡线"></div>
          </div>
        </div>

        <div class="grid-3">
          <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">会籍卡项</div><div class="num" style="font-size:14px;font-weight:700;">¥${fin.membershipRev.toLocaleString()}</div></div>
          <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">共纪私教</div><div class="num" style="font-size:14px;font-weight:700;">¥${fin.ptRev.toLocaleString()}</div></div>
          <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">团课/商城</div><div class="num" style="font-size:14px;font-weight:700;">¥${fin.otherRev.toLocaleString()}</div></div>
        </div>
      </section>

      <!-- Chain 7-Store Overview & Priority Alerts -->
      <div class="ed-header" style="padding:8px 0 2px;">
        <div class="ed-watermark" style="font-size:28px;">7 STORES</div>
        <div class="ed-cn">全城七店总控（累计 ¥${(all7Total / 10000).toFixed(1)}万）</div>
      </div>

      <section class="sn-box stack-sm">
        <div class="row-between">
          <span style="font-size:12.5px;">异常优先审计：<strong style="color:#FF6B7A;">${anomalies} 位教练待督办</strong></span>
          <button class="sn-btn-ghost-yellow" data-action="set-boss-tab" data-tab="kpi">查看双轨KPI ›</button>
        </div>
        ${state.stores.map((st) => {
          const sf = store.getStoreFin(st.id);
          const isCur = st.id === state.currentStoreId;
          return `
            <div class="sn-box-inset row-between" style="cursor:pointer;border-color:${isCur ? 'rgba(246,229,0,0.45)' : 'rgba(255,255,255,0.05)'};" data-action="boss-pick-store" data-store-id="${esc(st.id)}">
              <div>
                <div style="font-size:13px;font-weight:700;">${esc(st.name)} <span style="font-size:11px;color:var(--sn-text-muted);font-weight:400;">· 在场 ${st.crowdCount}人</span></div>
                <div class="num" style="font-size:11px;color:var(--sn-text-muted);margin-top:2px;">¥${sf.totalActual.toLocaleString()} / 目标 ¥${st.targetRevenue.toLocaleString()} (${sf.ratePct}%)</div>
              </div>
              <span class="sn-tag ${sf.aboveBreakeven ? 'sn-tag-outline' : 'sn-tag-red'}">${sf.hitTarget ? '已超目标' : '过盈亏线'}</span>
            </div>
          `;
        }).join('')}
      </section>
    </div>
  `;
}

function renderBossKpi(state, store) {
  const fin = store.getStoreFin();
  const rows = store.computeKpiRows();

  return `
    <div class="pad-x stack-md">
      <section class="sn-box stack-sm">
        <div class="row-between">
          <div>
            <div style="font-size:15px;font-weight:700;">${esc(fin.name)} · 双轨 KPI 一页汇总</div>
            <div style="font-size:11px;color:var(--sn-text-muted);">老板只看汇总与异常行 · 共纪存证免群内贴图核对</div>
          </div>
          <button class="sn-btn-dark" style="min-height:30px;padding:0 10px;font-size:11.5px;" data-action="toggle-kpi-mode">
            <span class="ico ico-sm" style="color:var(--sn-yellow);">${IC.refresh}</span>
            <span>口径：${state.kpiMetricMode === 'count' ? '消课节数' : '课耗产值'}</span>
          </button>
        </div>

        <div class="pill-tabs">
          <button class="pill-tab ${state.bossScenario === 'live' ? 'is-active' : ''}" data-action="set-boss-scenario" data-val="live">当前实况(${fin.ratePct}%)</button>
          <button class="pill-tab ${state.bossScenario === 'target_hit' ? 'is-active' : ''}" data-action="set-boss-scenario" data-val="target_hit">模拟过100%目标</button>
          <button class="pill-tab ${state.bossScenario === 'below_breakeven' ? 'is-active' : ''}" data-action="set-boss-scenario" data-val="below_breakeven">模拟未过盈亏线</button>
        </div>
      </section>

      ${rows.map((r) => `
        <section class="sn-box stack-sm" style="border-color:${r.isAnomaly ? '#FF4D5E' : 'rgba(255,255,255,0.08)'};background:${r.isAnomaly ? 'rgba(255,77,94,0.07)' : '#111317'};">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:10px;">
              <img src="${esc(r.photo)}" alt="${esc(r.name)}" style="width:40px;height:40px;border-radius:10px;object-fit:cover;border:1px solid rgba(246,229,0,0.35);" />
              <div>
                <div style="font-size:14.5px;font-weight:700;">${esc(r.name)} <span style="font-size:11px;color:var(--sn-text-muted);">${esc(r.rank)}牌</span></div>
                <div style="font-size:11px;color:var(--sn-text-muted);">续费 ${r.renewalRate}% · 转介绍 ${r.referrals.length}人 · 存证 ${r.evidenceTraces}条</div>
              </div>
            </div>
            <div style="text-align:right;">
              <span class="sn-tag ${r.floatText.startsWith('+') ? 'sn-tag-yellow' : r.floatText.startsWith('-') ? 'sn-tag-red' : 'sn-tag-muted'} num">课提 ${esc(r.floatText)}</span>
              <div class="num" style="font-size:11.5px;margin-top:3px;font-weight:700;">KPI ${r.kpiScore}分</div>
            </div>
          </div>

          <div class="row-between" style="font-size:12px;color:var(--sn-text-muted);border-top:1px solid rgba(255,255,255,0.06);padding-top:8px;">
            <span class="num">${r.unit === '节' ? `消课 ${r.actual} / 目标 ${r.target} 节` : `课耗 ¥${r.actual.toLocaleString()} / 目标 ¥${r.target.toLocaleString()}`}</span>
            ${r.isAnomaly
              ? `<button class="sn-btn-yellow" style="min-height:28px;padding:0 11px;font-size:11.5px;" data-action="boss-dispatch-fix" data-coach="${esc(r.name)}">一键督办</button>`
              : `<span style="color:#4ADE80;font-size:11.5px;display:inline-flex;align-items:center;gap:4px;"><span class="ico ico-sm">${IC.shield}</span><span>核验正常</span></span>`}
          </div>
          ${r.isAnomaly ? `<div style="font-size:11.5px;color:#FF6B7A;">异常项：${esc(r.anomalies.join('；'))}</div>` : ''}
        </section>
      `).join('')}
    </div>
  `;
}

function renderBossStrategy(state) {
  return `
    <div class="pad-x stack-md">
      <section class="sn-box-yellow stack-sm">
        <div class="row-between">
          <span style="font-size:14.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
            <span class="ico" style="color:var(--sn-yellow);">${IC.spark}</span>
            <span>自然续费与沉默防流失雷达</span>
          </span>
          <span class="sn-tag sn-tag-yellow num">预计 +¥10,400</span>
        </div>
        <div class="sn-box-inset stack-sm">
          <div style="font-size:12.5px;line-height:1.55;"><strong>1. 高信任续课窗口（沈知夏等4人）：</strong>10节小课包剩 ≤3 节，出勤率 >85%，腰围与睡眠实测改善明显。</div>
          <button class="sn-btn-ghost-yellow" style="width:100%;" data-action="boss-dispatch-renewal">推送《阶段成长信》续课协同至罗红工作台</button>
        </div>
        <div class="sn-box-inset stack-sm">
          <div style="font-size:12.5px;line-height:1.55;"><strong>2. 11天未到店预警（许清禾等）：</strong>年底封账期断签，建议下发免推销肩颈拉伸关怀，保住长期留存。</div>
          <button class="sn-btn-dark" style="width:100%;min-height:32px;" data-action="boss-dispatch-care">推送温和关怀任务至唐恒工作台</button>
        </div>
      </section>

      <section class="sn-box stack-sm">
        <div style="font-size:14.5px;font-weight:700;">门店经营数据实时问答</div>
        <div class="pill-tabs">
          <button class="pill-tab" data-action="boss-quick-q" data-q="听蓝湾店离100%目标差多少？怎么冲？">离目标差多少？</button>
          <button class="pill-tab" data-action="boss-quick-q" data-q="哪位教练有异常？免截图如何核验？">教练异常与存证</button>
          <button class="pill-tab" data-action="boss-quick-q" data-q="全城七店本月总营收与夜间省电情况">七店总营收与省电</button>
        </div>
        <div class="stack-sm">
          ${state.bossChat.map((m) => `
            <div class="sn-box-inset" style="border-color:${m.role === 'user' ? 'rgba(246,229,0,0.45)' : 'rgba(255,255,255,0.05)'};font-size:12px;line-height:1.62;">
              <div style="font-weight:700;color:${m.role === 'user' ? 'var(--sn-yellow)' : '#FFF'};margin-bottom:2px;">${m.role === 'user' ? '老板提问' : '经营数据诊断'}</div>
              <div>${esc(m.text)}</div>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;">
          <input id="boss-q-input" class="sn-input" type="text" placeholder="输入门店经营问题…" />
          <button class="sn-btn-yellow" style="min-height:38px;padding:0 15px;" data-action="boss-send-q">发送</button>
        </div>
      </section>
    </div>
  `;
}

function renderBossIoT(state, store) {
  const st = store.getStore();
  return `
    <div class="pad-x stack-md">
      <section class="sn-box-yellow stack-sm">
        <div class="row-between">
          <div>
            <div style="font-size:15.5px;font-weight:700;">${esc(st.name)} · 24H 无人硬件智控</div>
            <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:2px;">实时在场 ${st.crowdCount}/${st.capacity} 人 · 深蹲架空闲 ${st.racksFree}/${st.racksTotal}</div>
          </div>
          <button class="sn-btn-yellow" style="min-height:34px;padding:0 12px;font-size:12px;" data-action="boss-remote-open">
            <span class="ico ico-sm">${IC.unlock}</span><span>远程开闸</span>
          </button>
        </div>

        <div class="grid-2">
          <div class="sn-box-inset stack-sm">
            <div class="row-between">
              <span style="font-size:12.5px;font-weight:700;">夜间感应节能灯</span>
              <span class="sn-tag ${st.ecoLightMode ? 'sn-tag-green' : 'sn-tag-muted'}">${st.ecoLightMode ? '开启' : '关闭'}</span>
            </div>
            <button class="sn-btn-dark" style="min-height:30px;font-size:11.5px;" data-action="boss-toggle-iot" data-key="ecoLightMode">切换状态</button>
          </div>
          <div class="sn-box-inset stack-sm">
            <div class="row-between">
              <span style="font-size:12.5px;font-weight:700;">富氧新风喷氧</span>
              <span class="sn-tag ${st.oxygenOn ? 'sn-tag-yellow' : 'sn-tag-muted'}">${st.oxygenOn ? '运行' : '待机'}</span>
            </div>
            <button class="sn-btn-dark" style="min-height:30px;font-size:11.5px;" data-action="boss-toggle-iot" data-key="oxygenOn">切换状态</button>
          </div>
        </div>
      </section>

      <section class="sn-box stack-sm">
        <div style="font-size:14.5px;font-weight:700;">门禁刷脸扫码与防尾随日志</div>
        ${state.iotLogs.slice(0, 6).map((l) => `
          <div class="sn-box-inset stack-sm">
            <div class="row-between">
              <span class="sn-tag sn-tag-outline">${esc(l.store)} · ${esc(l.tag)}</span>
              <span class="num" style="font-size:11px;color:var(--sn-text-faint);">${esc(l.time)}</span>
            </div>
            <div style="font-size:12px;line-height:1.5;">${esc(l.text)}</div>
          </div>
        `).join('')}
      </section>
    </div>
  `;
}
