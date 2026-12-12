/* ==========================================================================
   SONEAR FIT × 共纪 — Role 2: 教练端工作台 (v3 · 纯黑亮黄全矢量精工版)
   ========================================================================== */

import { IC } from './icons.js';
import { renderBlackYellowCalendar } from './views-member.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCoachView(state, ui, store) {
  const tab = ui.coachTab || 'desk';
  const curStore = store.getStore();

  const topBar = `
    <div class="back-nav-bar">
      <button class="top-pill-outline" style="height:29px;padding:0 10px;font-size:11.5px;" data-action="switch-role" data-role="member">
        <span class="ico ico-sm">${IC.chevronLeft}</span><span>会员端</span>
      </button>
      <span class="nav-center-yellow">共纪工作台 · ${esc(curStore.name.slice(0, 5))}</span>
      <span style="width:16px;"></span>
    </div>
  `;

  if (tab === 'desk') return topBar + renderCoachDesk(state, ui, store);
  if (tab === 'members') return topBar + renderCoachMembers(state, ui, store);
  if (tab === 'letter') return topBar + renderCoachLetter(state, ui, store);
  return topBar + renderCoachKpi(state, ui, store);
}

function renderCoachDesk(state, ui, store) {
  const coach = state.coaches[0]; // 罗红
  const shen = store.getMember('m_shen');

  return `
    <div class="pad-x stack-md">
      <!-- Coach Identity Card in SONEAR Black-Yellow Style -->
      <section class="sn-box-yellow stack-sm">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="${esc(coach.photo)}" alt="${esc(coach.name)}" style="width:54px;height:54px;border-radius:13px;object-fit:cover;border:1.5px solid var(--sn-yellow);" />
            <div>
              <div style="font-size:16px;font-weight:700;">
                ${esc(coach.name)} <span class="gold-coach-tag">金牌认证</span>
              </div>
              <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:3px;">
                本月已归档 <strong class="num" style="color:var(--sn-yellow);">${coach.evidenceTraces}</strong> 条带训存证 · 免群内贴图
              </div>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <button class="sn-btn-yellow" data-action="open-voice-course-sheet" data-date="2026-12-12">
            <span class="ico">${IC.mic}</span><span>30秒语音记课</span>
          </button>
          <button class="sn-btn-dark" data-action="set-coach-tab" data-tab="letter">
            <span class="ico" style="color:var(--sn-yellow);">${IC.mail}</span><span>阶段成长信</span>
          </button>
        </div>
      </section>

      <!-- Store / Boss Collaborative Tasks -->
      ${state.coachTasks.length > 0 ? `
        <div class="ed-header" style="padding:10px 0 4px;">
          <div class="ed-watermark" style="font-size:28px;">FOLLOW UP</div>
          <div class="ed-cn">重点跟进</div>
        </div>
        ${state.coachTasks.map((t) => `
          <section class="sn-box stack-sm" style="${t.done ? 'opacity:0.48;' : ''}">
            <div class="row-between">
              <span class="sn-tag sn-tag-yellow">${esc(t.memberName)}</span>
              <span style="font-size:11px;color:var(--sn-text-faint);">${esc(t.time)}</span>
            </div>
            <div style="font-size:12.5px;line-height:1.56;">${esc(t.title)}</div>
            <div class="row-between">
              <button class="sn-btn-ghost-yellow" data-action="coach-open-member" data-id="m_shen">查看档案</button>
              <button class="sn-btn-dark" style="min-height:31px;padding:0 12px;" data-action="toggle-coach-task" data-id="${esc(t.id)}">${t.done ? '已完成跟进' : '标记已跟进'}</button>
            </div>
          </section>
        `).join('')}
      ` : ''}

      <!-- Today's PT Schedule -->
      <div class="ed-header" style="padding:10px 0 4px;">
        <div class="ed-watermark" style="font-size:28px;">SCHEDULE</div>
        <div class="ed-cn">今日带训</div>
      </div>

      <section class="sn-box stack-sm">
        <div class="row-between">
          <span style="font-size:15px;font-weight:700;"><span style="color:var(--sn-yellow);" class="num">19:30</span> · 沈知夏（第8节）</span>
          <span class="sn-tag sn-tag-outline num">剩 ${shen.remainingLessons}/${shen.totalLessons} 节</span>
        </div>
        <div style="font-size:12px;color:var(--sn-text-muted);">精神与睡眠：${esc(shen.mentalState)}</div>
        <div style="font-size:11.5px;color:#FF8592;">训练注意：${esc(shen.caution)}</div>
        <div class="row-between" style="padding-top:4px;">
          <button class="sn-btn-dark" style="min-height:34px;" data-action="coach-open-member" data-id="m_shen">四维档案</button>
          <button class="sn-btn-yellow" style="min-height:34px;font-size:12.5px;" data-action="open-voice-course-sheet" data-member-id="m_shen" data-date="2026-12-12">
            <span class="ico ico-sm">${IC.mic}</span><span>记课并发反馈</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

function renderCoachMembers(state, ui, store) {
  const m = store.getMember();
  const sub = ui.coachDetailSub || 'overview'; // 'overview' | 'plan' | 'course' | 'review'
  const logs = m.bodyLogs;
  const first = logs[0];
  const last = logs[logs.length - 1];

  return `
    <div class="pad-x stack-md">
      <!-- Member Quick Roster -->
      <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;">
        ${state.members.map((item) => {
          const act = item.id === m.id;
          return `
            <button class="sn-box-inset" style="min-width:130px;text-align:left;flex-shrink:0;border-color:${act ? 'var(--sn-yellow)' : 'rgba(255,255,255,0.07)'};background:${act ? 'rgba(246,229,0,0.11)' : '#181A20'};" data-action="select-active-member" data-id="${esc(item.id)}">
              <div class="row-between">
                <span style="font-size:13.5px;font-weight:700;">${esc(item.name)}</span>
                <span class="num" style="font-size:11px;color:var(--sn-yellow);">剩${item.remainingLessons}节</span>
              </div>
              <div style="font-size:10.5px;color:var(--sn-text-muted);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(item.tagText)}</div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Canonical Gongji 4-Tab Detail -->
      <div class="pill-tabs">
        <button class="pill-tab ${sub === 'overview' ? 'is-active' : ''}" data-action="set-coach-detail-sub" data-sub="overview">概览</button>
        <button class="pill-tab ${sub === 'plan' ? 'is-active' : ''}" data-action="set-coach-detail-sub" data-sub="plan">计划月历</button>
        <button class="pill-tab ${sub === 'course' ? 'is-active' : ''}" data-action="set-coach-detail-sub" data-sub="course">课程记录</button>
        <button class="pill-tab ${sub === 'review' ? 'is-active' : ''}" data-action="set-coach-detail-sub" data-sub="review">阶段复盘</button>
      </div>

      ${sub === 'overview' ? `
        <section class="sn-box stack-sm">
          <div class="row-between">
            <div>
              <div style="font-size:17px;font-weight:700;">${esc(m.name)} <span style="font-size:12px;color:var(--sn-text-muted);font-weight:400;">${esc(m.gender)} · ${m.age}岁 · ${m.height}cm</span></div>
              <div style="font-size:11.5px;color:var(--sn-yellow);margin-top:2px;">教练备注：${esc(m.coachNoteName)}</div>
            </div>
            <span class="sn-tag sn-tag-yellow">在训</span>
          </div>
          <div class="grid-3">
            <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">总课时</div><div class="num" style="font-size:17px;font-weight:700;">${m.totalLessons}节</div></div>
            <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">已发反馈核销</div><div class="num" style="font-size:17px;font-weight:700;">${m.usedLessons}节</div></div>
            <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">剩余课时</div><div class="num" style="font-size:17px;font-weight:700;color:var(--sn-yellow);">${m.remainingLessons}节</div></div>
          </div>
          <div class="sn-box-inset stack-sm" style="font-size:12px;line-height:1.55;">
            <div><strong>目标：</strong>${esc(m.goal)}</div>
            <div><strong>禁忌：</strong><span style="color:#FF8592;">${esc(m.caution)}</span></div>
            <div><strong>可练时段：</strong>${esc(m.availableTime)}</div>
            <div><strong>最近门禁：</strong>${esc(m.lastGateEntry)}</div>
          </div>
        </section>
      ` : ''}

      ${sub === 'plan' ? `
        <section class="sn-box stack-sm">
          <div class="row-between">
            <span style="font-size:14px;font-weight:700;">混排周计划（私教带训 + 24H自主巩固）</span>
            <button class="sn-btn-ghost-yellow" data-action="coach-add-week-plan">＋排下周自主课</button>
          </div>
        </section>
        ${renderBlackYellowCalendar(m, ui.selectedCalDate || '2026-12-12', true)}
      ` : ''}

      ${sub === 'course' ? `
        <section class="sn-box-yellow row-between">
          <div>
            <div style="font-size:14px;font-weight:700;">语音记课与反馈发送</div>
            <div style="font-size:11px;color:var(--sn-text-muted);">${state.courseDraft.savedAt ? `草稿已存 ${state.courseDraft.savedAt}` : '发送反馈与扣减 1 课时原子同步完成'}</div>
          </div>
          <button class="sn-btn-yellow" style="min-height:34px;font-size:12px;" data-action="open-voice-course-sheet" data-member-id="${esc(m.id)}" data-date="2026-12-12">
            <span class="ico ico-sm">${IC.mic}</span><span>记课</span>
          </button>
        </section>
        ${Object.entries(m.calendarActivities).reverse().map(([dt, acts]) =>
          acts.map((a) => `
            <div class="sn-box stack-sm">
              <div class="row-between">
                <span class="num" style="font-size:13px;font-weight:700;">${esc(dt)} · ${esc(a.title)}</span>
                <span class="sn-tag ${a.status === 'done' ? 'sn-tag-yellow' : 'sn-tag-outline'}">${a.status === 'done' ? '已发反馈' : '待上'}</span>
              </div>
              ${a.feedback ? `<div style="font-size:12px;color:var(--sn-text-muted);">${esc(a.feedback.summary)}</div>` : ''}
            </div>
          `).join('')
        ).join('')}
      ` : ''}

      ${sub === 'review' ? `
        <section class="sn-box stack-sm">
          <div class="row-between">
            <span style="font-size:14.5px;font-weight:700;">近28天证据复盘</span>
            <span class="sn-tag sn-tag-outline num">截至 12-12</span>
          </div>
          <div class="grid-3">
            <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">体重变化</div><div class="num" style="font-size:16px;font-weight:700;color:var(--sn-yellow);">${logs.length >= 2 ? (last.weight - first.weight).toFixed(1) + 'kg' : '—'}</div></div>
            <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">腰围变化</div><div class="num" style="font-size:16px;font-weight:700;color:var(--sn-yellow);">${logs.length >= 2 ? (last.waist - first.waist).toFixed(1) + 'cm' : '—'}</div></div>
            <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">最新睡眠</div><div class="num" style="font-size:16px;font-weight:700;">${last ? last.sleep + 'h' : '—'}</div></div>
          </div>
          <div class="sn-box-inset" style="font-size:12px;color:var(--sn-text-muted);line-height:1.62;">
            ${m.id === 'm_xu'
              ? '连续 11 天无门禁打卡记录，饮食与近期体重显示“未记录”（不作0计算）。会员年底结账繁忙，建议发居家肩颈舒缓指引，不催课。'
              : '非体重核心进展：睡眠由 6.1h 稳步提升至 7.4h，高位下拉由 20kg 推进至 27.5kg，伏案后背僵硬显著改善，进入高信任自然续课窗口。'}
          </div>
          <button class="sn-btn-yellow" style="width:100%;" data-action="set-coach-tab" data-tab="letter">
            <span class="ico">${IC.mail}</span><span>撰写 / 签发《阶段成长信》</span>
          </button>
        </section>
      ` : ''}
    </div>
  `;
}

function renderCoachLetter(state, ui, store) {
  const m = store.getMember();
  const titleVal = ui.letterTitle || `致${m.name}的阶段成长信 · 看见身体真实的改变`;
  const bodyVal = ui.letterBody || m.growthLetters[0]?.content || `${m.name}：\n\n整理这段时间你在索耐尔场馆完成的 ${m.usedLessons} 节私教与自主巩固记录，每一次认真出勤都留下了扎实的进步。\n\n接下来剩余 ${m.remainingLessons} 节课我们继续按你的节奏稳步推进，场馆见！`;

  return `
    <div class="pad-x stack-md">
      <section class="sn-box stack-sm">
        <div class="row-between">
          <span style="font-size:14.5px;font-weight:700;">本周备课部位建议 · ${esc(m.name)}</span>
          <span class="sn-tag sn-tag-outline">自然周统计</span>
        </div>
        <div style="font-size:12px;color:var(--sn-text-muted);line-height:1.58;">
          本周已主练：背部上肢拉（12-10）。今日推荐：<strong style="color:var(--sn-yellow);">上肢推拉协调 + 核心抗旋转</strong>（内部备注已自动隔离，不会进入下方成长信）。
        </div>
      </section>

      <section class="sn-box-yellow stack-sm">
        <div class="row-between">
          <span style="font-size:15px;font-weight:700;">《阶段成长信》编辑与签发</span>
          <button class="sn-btn-ghost-yellow" data-action="refresh-letter-draft">
            <span class="ico ico-sm">${IC.refresh}</span><span>重新整理初稿</span>
          </button>
        </div>
        <input id="letter-title-in" type="text" class="sn-input" value="${esc(titleVal)}" />
        <textarea id="letter-body-in" class="sn-textarea" style="min-height:185px;line-height:1.65;">${esc(bodyVal)}</textarea>
        <button class="sn-btn-yellow" style="width:100%;" data-action="send-letter-now" data-member-id="${esc(m.id)}">
          <span class="ico">${IC.mail}</span><span>确认签发并送达 ${esc(m.name)} 会员端</span>
        </button>
      </section>
    </div>
  `;
}

function renderCoachKpi(state, ui, store) {
  const row = store.computeKpiRows()[0]; // 罗红
  const fin = store.getStoreFin();

  return `
    <div class="pad-x stack-md">
      <section class="sn-box-yellow stack-sm">
        <div class="row-between">
          <div>
            <div style="font-size:15.5px;font-weight:700;">月度绩效与服务存证 · ${esc(row.name)}</div>
            <div style="font-size:11px;color:var(--sn-text-muted);">${esc(fin.name)} · 免微信群发饮食/场服截图</div>
          </div>
          <span class="sn-tag sn-tag-yellow num">课提浮动 ${esc(row.floatText)}</span>
        </div>
        <div class="grid-3">
          <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">本月实绩</div><div class="num" style="font-size:15px;font-weight:700;">${row.unit === '节' ? row.actual + '节' : '¥' + (row.actual / 1000).toFixed(1) + 'k'}</div></div>
          <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">共纪存证</div><div class="num" style="font-size:15px;font-weight:700;color:var(--sn-yellow);">${row.evidenceTraces}条</div></div>
          <div class="sn-box-inset"><div style="font-size:10.5px;color:var(--sn-text-muted);">KPI得分</div><div class="num" style="font-size:15px;font-weight:700;">${row.kpiScore}分</div></div>
        </div>
      </section>

      <section class="sn-box stack-sm">
        <div style="font-size:14.5px;font-weight:700;">转介绍在线登记（直通门店汇总表）</div>
        <div class="grid-2">
          <input id="ref-member-in" class="sn-input" type="text" placeholder="转介绍姓名/称呼" />
          <input id="ref-note-in" class="sn-input" type="text" placeholder="结果简述(如购月卡)" />
        </div>
        <button class="sn-btn-yellow" style="width:100%;min-height:38px;font-size:13px;" data-action="coach-add-referral">＋ 提交转介绍（本月已计 ${row.referrals.length} 人）</button>
        ${row.referrals.map((r, i) => `
          <div class="sn-box-inset row-between" style="font-size:12px;">
            <span><strong style="color:var(--sn-yellow);" class="num">#${i + 1}</strong> ${esc(r.memberRef)}</span>
            <span style="color:var(--sn-text-muted);">${esc(r.note)}</span>
          </div>
        `).join('')}
      </section>
    </div>
  `;
}
