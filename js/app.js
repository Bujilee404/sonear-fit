/* ==========================================================================
   SONEAR FIT · 索耐尔 24H 智能健身 — Main App Controller (v3 Luxury Editorial)
   Smoked-Glass 4-Icon Floating Capsule Dock + Ambient Curtain + Multi-Role Sync
   ========================================================================== */

import { IC } from './icons.js';
import { store } from './store.js';
import { renderMemberView } from './views-member.js';
import { renderCoachView } from './views-coach.js';
import { renderBossView } from './views-boss.js';
import { renderSheetOrModal } from './sheets.js';

const params = new URLSearchParams(window.location.search);

const ui = {
  role: params.get('role') || 'member', // 'member' | 'coach' | 'boss'
  memberTab: params.get('tab') || 'home', // 'home' | 'mall' | 'sport' | 'me'
  subPage: null,
  mallMode: 'service',
  mallCat: 'recommend',
  mallSearch: '',
  sportSub: 'gongji',
  gongjiView: 'calendar',
  coachSearch: '',
  selectedCalDate: '2026-12-12',
  orderStatus: '全部',
  orderCat: '全部',

  coachTab: 'desk', // 'desk' | 'members' | 'letter' | 'kpi'
  coachDetailSub: 'overview',
  letterTitle: '',
  letterBody: '',
  voiceRec: false,

  bossTab: 'overview', // 'overview' | 'kpi' | 'strategy' | 'iot'

  sheet: null,
  tempStoreId: '',
  gateToken: 'SNR-24H-8826',
  ptDate: '2026-12-13',
  ptSlot: '',
  ptNightOpen: false,

  toast: '',
  toastTimer: null,
  lastViewKey: ''
};

function showToast(msg) {
  if (!msg) return;
  ui.toast = msg;
  if (ui.toastTimer) clearTimeout(ui.toastTimer);
  render();
  ui.toastTimer = setTimeout(() => {
    ui.toast = '';
    render();
  }, 3200);
}

/* Precision Vector 4-Icon Floating Capsule Dock Definitions */
const DOCK_ITEMS = {
  member: [
    { id: 'home', pureIcon: true, label: '首页', svg: IC.hexLogo },
    { id: 'mall', pureIcon: true, label: '商城', svg: IC.cartDock },
    { id: 'sport', pureIcon: true, label: '运动与共纪', svg: IC.runnerDock },
    { id: 'me', pureIcon: true, label: '我的', svg: IC.user }
  ],
  coach: [
    { id: 'desk', label: '带训台', svg: IC.mic },
    { id: 'members', label: '会员', svg: IC.users },
    { id: 'letter', label: '成长信', svg: IC.mail },
    { id: 'kpi', label: '绩效', svg: IC.chart }
  ],
  boss: [
    { id: 'overview', label: '七店营收', svg: IC.grid },
    { id: 'kpi', label: '双轨KPI', svg: IC.shield },
    { id: 'strategy', label: '经营参谋', svg: IC.spark },
    { id: 'iot', label: '24H智控', svg: IC.iot }
  ]
};

function render() {
  const state = store.state;
  const root = document.getElementById('mp-root');
  if (!root) return;

  const prevMain = root.querySelector('.mp-main');
  const prevScroll = prevMain ? prevMain.scrollTop : 0;

  const curTab = ui.role === 'member' ? ui.memberTab : ui.role === 'coach' ? ui.coachTab : ui.bossTab;
  const viewKey = `${ui.role}:${curTab}:${ui.subPage ? ui.subPage.type : ''}:${ui.sportSub}`;
  const animateView = viewKey !== ui.lastViewKey;
  ui.lastViewKey = viewKey;

  let content = '';
  if (ui.role === 'member') content = renderMemberView(state, ui, store);
  else if (ui.role === 'coach') content = renderCoachView(state, ui, store);
  else content = renderBossView(state, ui, store);

  const dockItems = DOCK_ITEMS[ui.role];
  const coachUnread = state.coachTasks.filter((t) => !t.done).length;
  const bossAnom = store.computeKpiRows().filter((r) => r.isAnomaly).length;

  root.innerHTML = `
    <div class="mp-shell">
      <!-- Native WeChat Smoked-Glass Top-Right Capsule -->
      <div class="wx-capsule" aria-label="微信小程序胶囊">
        <button class="wx-capsule-btn" data-action="cycle-role-quick" title="快速切换视角" aria-label="切换三端视角">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/></svg>
        </button>
        <span class="wx-capsule-div"></span>
        <button class="wx-capsule-btn" data-action="open-gate-modal" title="24H通行码" aria-label="24H通行码">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>
        </button>
      </div>

      <main class="mp-main" id="mp-scroll">
        <div class="${animateView ? 'page-fade' : ''}">${content}</div>
      </main>

      <!-- Bottom Ambient Fade Curtain + Smoked-Glass 4-Icon Floating Capsule Dock -->
      <div class="dock-curtain"></div>
      <nav class="floating-dock" aria-label="底部主导航">
        ${dockItems.map((it) => {
          const active = !ui.subPage && it.id === curTab;
          let badge = 0;
          if (ui.role === 'coach' && it.id === 'desk') badge = coachUnread;
          if (ui.role === 'boss' && it.id === 'kpi') badge = bossAnom;
          return `
            <button class="dock-btn ${active ? 'is-active' : ''}" data-action="dock-switch" data-tab="${it.id}" aria-label="${it.label || it.id}">
              ${it.svg}
              ${it.pureIcon ? '' : `<span class="dock-label-sub">${it.label}</span>`}
              ${badge > 0 ? `<span class="dock-dot">${badge}</span>` : ''}
            </button>
          `;
        }).join('')}
      </nav>

      ${ui.toast ? `<div class="sn-toast"><span class="ico" style="color:var(--sn-yellow);">${IC.bolt}</span><span>${ui.toast}</span></div>` : ''}
      ${renderSheetOrModal(state, ui, store)}
    </div>
  `;

  const nextMain = root.querySelector('.mp-main');
  if (nextMain) nextMain.scrollTop = prevScroll;

  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: 'SONEAR_V2_STATE', role: ui.role, tab: curTab }, '*');
  }
}

function readVoiceCourseInputs() {
  const d = store.state.courseDraft;
  const exercises = d.exercises.map((ex, i) => {
    const n = document.querySelector(`.vc-n[data-i="${i}"]`)?.value || ex.name;
    const s = document.querySelector(`.vc-s[data-i="${i}"]`)?.value || `${ex.sets}×${ex.reps}`;
    const w = document.querySelector(`.vc-w[data-i="${i}"]`)?.value || ex.weight;
    const r = document.querySelector(`.vc-r[data-i="${i}"]`)?.value || ex.rpe;
    const parts = s.split('×');
    return {
      name: n,
      sets: Number(parts[0]) || ex.sets,
      reps: parts[1] || ex.reps,
      weight: w,
      rpe: String(r).replace(/RPE\s*/i, '')
    };
  });
  return {
    title: document.getElementById('vc-title')?.value || d.title,
    summary: document.getElementById('vc-sum')?.value || d.summary,
    privateNote: document.getElementById('vc-priv')?.value || d.privateNote,
    exercises
  };
}

document.addEventListener('input', (ev) => {
  if (ev.target.id === 'mall-search-input') {
    ui.mallSearch = ev.target.value;
    render();
    const el = document.getElementById('mall-search-input');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  } else if (ev.target.id === 'coach-search-input') {
    ui.coachSearch = ev.target.value;
    render();
    const el = document.getElementById('coach-search-input');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }
});

document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-action]');
  if (!btn) return;
  const act = btn.dataset.action;

  switch (act) {
    case 'dock-switch': {
      ui.subPage = null;
      if (ui.role === 'member') ui.memberTab = btn.dataset.tab;
      else if (ui.role === 'coach') ui.coachTab = btn.dataset.tab;
      else ui.bossTab = btn.dataset.tab;
      render();
      const sc = document.getElementById('mp-scroll');
      if (sc) sc.scrollTop = 0;
      break;
    }

    case 'switch-role':
      ui.role = btn.dataset.role;
      ui.subPage = null;
      ui.sheet = null;
      render();
      break;

    case 'cycle-role-quick': {
      const order = ['member', 'coach', 'boss'];
      ui.role = order[(order.indexOf(ui.role) + 1) % 3];
      ui.subPage = null;
      ui.sheet = null;
      const names = { member: '会员端（索耐尔 24H）', coach: '教练端（共纪工作台）', boss: '老板端（七店经营中枢）' };
      showToast(`已切换至：${names[ui.role]}`);
      break;
    }

    case 'open-checkin-modal':
      ui.sheet = { type: 'checkin' };
      render();
      break;

    case 'do-checkin-today': {
      const msg = store.checkInToday();
      showToast(msg);
      break;
    }

    case 'open-gate-modal':
      ui.gateToken = 'SNR-24H-' + Math.floor(1000 + Math.random() * 9000);
      ui.sheet = { type: 'gatePass' };
      render();
      break;

    case 'refresh-gate-qr':
      ui.gateToken = 'SNR-24H-' + Math.floor(1000 + Math.random() * 9000);
      showToast('24H 动态通行码已刷新');
      break;

    case 'open-locker-toast':
      showToast(`更衣柜 ${store.getMember('m_shen').lockerNo} 已远程弹开`);
      break;

    case 'simulate-gate-open': {
      const msg = store.unlockGate('24H动态码+蓝牙');
      ui.sheet = null;
      showToast(msg);
      break;
    }

    case 'open-venue-detail': {
      store.setStore(btn.dataset.storeId);
      ui.subPage = { type: 'venueDetail', storeId: btn.dataset.storeId };
      render();
      const ms = document.getElementById('mp-scroll');
      if (ms) ms.scrollTop = 0;
      break;
    }

    case 'close-subpage':
      ui.subPage = null;
      render();
      break;

    case 'venue-nav-toast':
      showToast(`已调起地图导航前往：${btn.dataset.name}`);
      break;

    case 'open-activity-sheet':
      ui.sheet = { type: 'activityDetail', actId: btn.dataset.actId };
      render();
      break;

    case 'toggle-act-join': {
      const msg = store.toggleActivityJoin(btn.dataset.actId);
      ui.sheet = null;
      showToast(msg);
      break;
    }

    case 'open-course-sheet':
      ui.sheet = { type: 'courseDetail', courseId: btn.dataset.courseId };
      render();
      break;

    case 'toggle-course-book': {
      const msg = store.toggleCourseBooking(btn.dataset.courseId);
      ui.sheet = null;
      showToast(msg);
      break;
    }

    case 'open-my-courses-sheet':
      ui.sheet = { type: 'myCourses' };
      render();
      break;

    /* Mall */
    case 'set-mall-mode':
      ui.mallMode = btn.dataset.mode;
      ui.mallCat = 'recommend';
      ui.mallSearch = '';
      render();
      break;

    case 'set-mall-cat':
      ui.mallCat = btn.dataset.cat;
      ui.mallSearch = '';
      render();
      break;

    case 'open-address-sheet':
      ui.tempStoreId = store.state.currentStoreId;
      ui.sheet = { type: 'addressPicker' };
      render();
      break;

    case 'temp-pick-store':
      ui.tempStoreId = btn.dataset.storeId;
      render();
      break;

    case 'confirm-pick-store':
      if (ui.tempStoreId) store.setStore(ui.tempStoreId);
      ui.sheet = null;
      showToast(`当前服务门店已切换为：${store.getStore().name}`);
      break;

    case 'mall-add-cart': {
      const msg = store.addToCart(btn.dataset.prodId);
      showToast(msg);
      break;
    }

    case 'open-cart-sheet':
      ui.sheet = { type: 'cart' };
      render();
      break;

    case 'clear-cart':
      store.state.cart = [];
      ui.sheet = null;
      showToast('已清空购物清单');
      break;

    case 'checkout-cart': {
      const msg = store.checkoutCart();
      ui.sheet = null;
      showToast(msg);
      break;
    }

    /* Sport & Gongji */
    case 'set-sport-sub':
      ui.sportSub = btn.dataset.sub;
      render();
      break;

    case 'set-gongji-view':
      ui.gongjiView = btn.dataset.view;
      render();
      break;

    case 'pick-cal-date':
      ui.selectedCalDate = btn.dataset.date;
      render();
      break;

    case 'open-self-workout-sheet':
      ui.sheet = { type: 'selfWorkout', date: btn.dataset.date || ui.selectedCalDate };
      render();
      break;

    case 'confirm-self-workout': {
      const tp = document.getElementById('sw-type')?.value || 'self';
      const tl = document.getElementById('sw-title')?.value || '24H 场馆自练打卡';
      store.addSelfWorkout({ date: btn.dataset.date, type: tp, title: tl });
      ui.sheet = null;
      showToast('已记录 24H 自主训练并点亮月历圆环（不扣私教课时）');
      break;
    }

    case 'open-voice-diet-sheet':
      ui.sheet = { type: 'voiceDiet' };
      render();
      break;

    case 'confirm-diet-add': {
      const items = document.getElementById('vd-items')?.value || '营养晚餐';
      const kcal = document.getElementById('vd-kcal')?.value || 448;
      const water = document.getElementById('vd-water')?.value || 350;
      store.addMeal({ items, kcal, protein: 31.2, carbs: 42.5, fat: 15.6, waterAdd: water });
      ui.sheet = null;
      showToast('已追加至今日饮食与饮水记录');
      break;
    }

    case 'save-water': {
      const v = document.getElementById('water-ml-input')?.value;
      store.saveWater(v);
      showToast(`今日饮水总量已保存为 ${v} ml`);
      break;
    }

    case 'save-body': {
      store.saveBodyAndProfile({
        weight: document.getElementById('bd-w')?.value,
        waist: document.getElementById('bd-waist')?.value,
        sleep: document.getElementById('bd-sleep')?.value,
        mentalState: document.getElementById('bd-mental')?.value
      });
      showToast('今日身体与睡眠记录已保存并同步给罗红教练');
      break;
    }

    case 'open-coach-sheet':
      ui.ptSlot = '';
      ui.ptNightOpen = false;
      ui.sheet = { type: 'coachDetail', coachId: btn.dataset.coachId };
      render();
      break;

    case 'pick-pt-date':
      ui.ptDate = btn.dataset.date;
      ui.ptSlot = '';
      render();
      break;

    case 'pick-pt-slot':
      ui.ptSlot = btn.dataset.slot;
      render();
      break;

    case 'toggle-pt-night':
      ui.ptNightOpen = !ui.ptNightOpen;
      render();
      break;

    case 'confirm-pt-book': {
      const msg = store.bookCoachSlot({
        coachId: btn.dataset.coachId,
        date: ui.ptDate,
        slot: ui.ptSlot,
        note: '定制私教课'
      });
      ui.selectedCalDate = ui.ptDate;
      ui.sheet = null;
      showToast(msg);
      break;
    }

    /* Profile & Subpages */
    case 'open-profile-edit':
      ui.sheet = { type: 'profileEdit' };
      render();
      break;

    case 'save-profile-edit':
      store.saveBodyAndProfile({
        age: document.getElementById('pe-age')?.value,
        height: document.getElementById('pe-h')?.value,
        weight: document.getElementById('pe-w')?.value
      });
      ui.sheet = null;
      showToast('个人身体档案已更新');
      break;

    case 'jump-renew-card':
      ui.subPage = null;
      ui.memberTab = 'mall';
      ui.mallMode = 'service';
      ui.mallCat = 'card';
      render();
      break;

    case 'jump-points-mall':
      ui.subPage = null;
      ui.memberTab = 'mall';
      ui.mallMode = 'points';
      ui.mallCat = 'recommend';
      render();
      break;

    case 'open-subpage':
      ui.subPage = { type: btn.dataset.sub };
      render();
      break;

    case 'set-order-status':
      ui.orderStatus = btn.dataset.val;
      render();
      break;

    case 'set-order-cat':
      ui.orderCat = btn.dataset.val;
      render();
      break;

    /* Coach Actions */
    case 'set-coach-tab':
      ui.coachTab = btn.dataset.tab;
      render();
      break;

    case 'coach-open-member':
      store.setActiveMember(btn.dataset.id);
      ui.coachTab = 'members';
      render();
      break;

    case 'select-active-member':
      store.setActiveMember(btn.dataset.id);
      render();
      break;

    case 'set-coach-detail-sub':
      ui.coachDetailSub = btn.dataset.sub;
      render();
      break;

    case 'toggle-coach-task': {
      const t = store.state.coachTasks.find((x) => x.id === btn.dataset.id);
      if (t) { t.done = !t.done; store._emit(true); }
      break;
    }

    case 'coach-add-week-plan':
      store.addSelfWorkout({ date: '2026-12-16', type: 'self', title: '教练排课 · 下肢臀腿自主巩固' });
      ui.selectedCalDate = '2026-12-16';
      showToast('已为会员排入 12-16 24H自主巩固计划（不扣课时）');
      break;

    case 'open-voice-course-sheet':
      if (btn.dataset.memberId) store.setActiveMember(btn.dataset.memberId);
      if (btn.dataset.date) store.state.courseDraft.date = btn.dataset.date;
      ui.sheet = { type: 'voiceCourse' };
      render();
      break;

    case 'sim-voice-course':
      ui.voiceRec = true;
      render();
      setTimeout(() => {
        ui.voiceRec = false;
        store.state.courseDraft.voiceTranscript =
          '“带知夏完成第8节上肢推拉协调，上斜哑铃推举4组12次9公斤RPE7.5，坐姿窄距划船4组12次27.5公斤RPE8，平板摸肩3组16次，左肩全程沉稳无代偿！”';
        store.state.courseDraft.exercises = [
          { name: '上斜哑铃推举', sets: 4, reps: '12', weight: '9kg×2 (+1kg)', rpe: '7.5' },
          { name: '坐姿窄距划船', sets: 4, reps: '12', weight: '27.5kg (+2.5kg)', rpe: '8.0' },
          { name: '平板支撑交替摸肩', sets: 3, reps: '16', weight: '自重稳控', rpe: '7.5' }
        ];
        store.state.courseDraft.summary = '今日上斜推举与窄距划船双双突破，全程左肩沉肩控制干净利落，零耸肩代偿！';
        showToast('语音口述已整理为结构化动作与课后反馈，请核对');
      }, 750);
      break;

    case 'save-draft-course': {
      const msg = store.saveDraftOnly(readVoiceCourseInputs());
      ui.sheet = null;
      showToast(msg);
      break;
    }

    case 'send-feedback-course': {
      const msg = store.sendCourseFeedback(readVoiceCourseInputs());
      ui.sheet = null;
      showToast(msg);
      break;
    }

    case 'refresh-letter-draft': {
      const m = store.getMember();
      ui.letterTitle = `致${m.name} · 第1阶段28天训练与睡眠节律成长信`;
      ui.letterBody = `${m.name}：\n\n回看这段时间你在索耐尔 24H 场馆完成的 ${m.usedLessons} 节私教与自主训练记录，除了身体围度的扎实收紧，更让人欣喜的是你的睡眠和精神状态越来越稳。\n\n接下来剩余 ${m.remainingLessons} 节课我们继续稳步做好独立训练动作衔接，今晚场馆见！`;
      showToast('已按最新实测记录更新成长信初稿');
      break;
    }

    case 'send-letter-now': {
      const msg = store.sendGrowthLetter({
        memberId: btn.dataset.memberId,
        stageTitle: document.getElementById('letter-title-in')?.value || '阶段成长信',
        content: document.getElementById('letter-body-in')?.value || ''
      });
      showToast(msg);
      break;
    }

    case 'coach-add-referral': {
      const name = document.getElementById('ref-member-in')?.value?.trim();
      const note = document.getElementById('ref-note-in')?.value?.trim();
      if (!name) { showToast('请输入转介绍会员姓名或称呼'); return; }
      showToast(store.addReferral({ memberRef: name, note }));
      break;
    }

    /* Boss Actions */
    case 'set-boss-tab':
      ui.bossTab = btn.dataset.tab;
      render();
      break;

    case 'boss-pick-store':
      store.setStore(btn.dataset.storeId);
      showToast(`已切换至：${store.getStore().name}`);
      break;

    case 'toggle-kpi-mode':
      store.state.kpiMetricMode = store.state.kpiMetricMode === 'value' ? 'count' : 'value';
      store._emit(true);
      showToast(`已切换考核口径：${store.state.kpiMetricMode === 'count' ? '消课节数' : '课耗产值'}`);
      break;

    case 'set-boss-scenario':
      store.state.bossScenario = btn.dataset.val;
      store._emit(true);
      showToast('双轨课提浮动矩阵已实时重算');
      break;

    case 'boss-dispatch-fix':
      showToast(store.dispatchTask({
        coachName: btn.dataset.coach,
        memberName: '许清禾等异常项',
        title: '【门店督办】请于今日内补齐 2 节逾期共纪课后反馈，并对 11 天未到店会员发送温和拉伸关怀。'
      }));
      break;

    case 'boss-dispatch-renewal':
      showToast(store.dispatchTask({
        coachName: '罗红',
        memberName: '沈知夏（剩3节）',
        title: '【续课窗口协同】沈知夏阶段围度与睡眠双改善，请结合《阶段成长信》温和沟通下阶段进阶方案。'
      }));
      break;

    case 'boss-dispatch-care':
      showToast(store.dispatchTask({
        coachName: '唐恒',
        memberName: '许清禾（11天未到店）',
        title: '【防流失关怀】会员年底封账繁忙，请发送15分钟居家肩颈呼吸放松建议，不硬性催课。'
      }));
      break;

    case 'boss-quick-q':
      store.askBoss(btn.dataset.q);
      break;

    case 'boss-send-q': {
      const q = document.getElementById('boss-q-input')?.value?.trim();
      if (!q) { showToast('请输入问题'); return; }
      store.askBoss(q);
      break;
    }

    case 'boss-remote-open':
      showToast(store.unlockGate('店长端远程开闸'));
      break;

    case 'boss-toggle-iot': {
      const st = store.getStore();
      const k = btn.dataset.key;
      st[k] = !st[k];
      store._emit(true);
      showToast('场馆硬件控制指令已生效');
      break;
    }

    case 'close-sheet':
      ui.sheet = null;
      render();
      break;

    case 'mask-close':
      if (ev.target === btn) {
        ui.sheet = null;
        render();
      }
      break;
  }
});

/* Parent Desktop Stage Bridge */
window.addEventListener('message', (ev) => {
  const d = ev.data;
  if (!d || typeof d !== 'object') return;
  if (d.type === 'SET_ROLE') {
    ui.role = d.role;
    ui.subPage = null;
    ui.sheet = null;
    if (d.tab) {
      if (ui.role === 'member') ui.memberTab = d.tab;
      if (ui.role === 'coach') ui.coachTab = d.tab;
      if (ui.role === 'boss') ui.bossTab = d.tab;
    }
    if (d.sportSub) ui.sportSub = d.sportSub;
    render();
  } else if (d.type === 'RUN_SCENARIO') {
    ui.subPage = null;
    if (d.scenario === 'home_poster') {
      ui.role = 'member';
      ui.memberTab = 'home';
      ui.sheet = null;
    } else if (d.scenario === 'gate') {
      ui.role = 'member';
      ui.memberTab = 'home';
      ui.sheet = { type: 'gatePass' };
    } else if (d.scenario === 'mall') {
      ui.role = 'member';
      ui.memberTab = 'mall';
      ui.mallMode = 'service';
      ui.mallCat = 'card';
      ui.sheet = null;
    } else if (d.scenario === 'gongji_member') {
      ui.role = 'member';
      ui.memberTab = 'sport';
      ui.sportSub = 'gongji';
      ui.sheet = null;
    } else if (d.scenario === 'voice_course') {
      ui.role = 'coach';
      ui.coachTab = 'desk';
      ui.sheet = { type: 'voiceCourse' };
    } else if (d.scenario === 'boss_kpi') {
      ui.role = 'boss';
      ui.bossTab = 'kpi';
      ui.sheet = null;
    }
    render();
  }
});

store.subscribe(() => render());
render();
