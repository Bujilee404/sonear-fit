/* ==========================================================================
   SONEAR FIT · 索耐尔 24H 智能健身 — Modals & Bottom Sheets (v3 Vector Precision)
   Yellow-Framed Check-In Calendar + Address Picker + Gate + Gongji Sheets
   ========================================================================== */

import { IC } from './icons.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderSheetOrModal(state, ui, store) {
  if (!ui.sheet) return '';
  const type = ui.sheet.type;
  const curStore = store.getStore();
  const m = store.getMember('m_shen');

  /* 1. SONEAR Yellow-Framed Center Check-In Calendar Modal */
  if (type === 'checkin') {
    const days = [null, null]; // 2026-12-01 is Tuesday
    for (let d = 1; d <= 31; d++) days.push(d);

    return `
      <div class="modal-mask is-center" data-action="mask-close">
        <div class="center-card stack-md">
          <div style="text-align:center;">
            <div style="width:44px;height:44px;border-radius:50%;background:rgba(246,229,0,0.12);border:1px solid rgba(246,229,0,0.42);display:inline-flex;align-items:center;justify-content:center;color:var(--sn-yellow);">
              <span class="ico ico-lg">${IC.calendar}</span>
            </div>
            <div style="font-size:19px;font-weight:700;margin-top:8px;">
              已连续签到 <span class="num" style="color:var(--sn-yellow);">${m.streakDays}</span> 天
            </div>
            <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:4px;display:inline-flex;align-items:center;gap:4px;">
              <span class="ico ico-sm" style="color:var(--sn-yellow);">${IC.pin}</span>
              <span>${esc(curStore.name)}（距您 ${esc(curStore.distance)}）</span>
            </div>
          </div>

          <div style="background:#1D2027;border:1px solid rgba(255,255,255,0.06);border-radius:15px;padding:12px 10px;">
            <div class="row-between" style="font-size:12.5px;margin-bottom:10px;padding:0 4px;">
              <span class="num" style="color:#E5E7EB;font-weight:700;">2026年12月</span>
              <span style="font-size:11px;color:var(--sn-yellow);">每次签到 +20 健康积分</span>
            </div>
            <div class="cal-grid-7" style="margin-bottom:6px;">
              ${['日', '一', '二', '三', '四', '五', '六'].map((w) => `<div class="cal-head-cell" style="color:#B5BAC4;">${w}</div>`).join('')}
            </div>
            <div class="cal-grid-7" style="row-gap:8px;">
              ${days.map((d) => {
                if (!d) return `<div></div>`;
                const isToday = d === 12;
                const checked = m.checkedDaysDec.includes(d);
                return `
                  <div style="display:flex;flex-direction:column;align-items:center;gap:3px;">
                    <span class="num" style="font-size:10.5px;color:${isToday ? 'var(--sn-yellow)' : '#E5E7EB'};font-weight:${isToday ? '700' : '500'};">
                      ${isToday ? '今天' : String(d).padStart(2, '0')}
                    </span>
                    <span class="num" style="width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;background:${checked ? 'var(--sn-yellow)' : 'rgba(255,255,255,0.08)'};color:${checked ? '#000' : '#737882'};">
                      ${checked ? 'S' : '·'}
                    </span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="grid-2">
            <button class="sn-btn-dark" data-action="close-sheet">关闭</button>
            <button class="sn-btn-yellow" data-action="do-checkin-today">
              ${m.checkedInToday ? '今日已签到' : '立即签到 +20分'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* Bottom Sheets */
  let title = '';
  let body = '';
  let footer = '';

  if (type === 'gatePass') {
    const token = ui.gateToken || 'SNR-24H-8826';
    title = `24H 智能门禁通行码 · ${curStore.name}`;
    body = `
      <div class="stack-md" style="align-items:center;text-align:center;">
        <span class="sn-tag sn-tag-yellow num">动态防截图码 ${esc(token)} · 实时在场 ${curStore.crowdCount}/${curStore.capacity}人</span>
        <div style="width:184px;height:184px;padding:14px;border-radius:18px;background:#FFFFFF;border:2px solid var(--sn-yellow);box-shadow:0 0 28px rgba(246,229,0,0.18);display:flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 120 120" width="156" height="156">
            <rect width="120" height="120" fill="#FFFFFF"/>
            <rect x="6" y="6" width="32" height="32" rx="4" fill="none" stroke="#000" stroke-width="6"/>
            <rect x="16" y="16" width="12" height="12" fill="#000"/>
            <rect x="82" y="6" width="32" height="32" rx="4" fill="none" stroke="#000" stroke-width="6"/>
            <rect x="92" y="16" width="12" height="12" fill="#000"/>
            <rect x="6" y="82" width="32" height="32" rx="4" fill="none" stroke="#000" stroke-width="6"/>
            <rect x="16" y="92" width="12" height="12" fill="#000"/>
            <rect x="45" y="45" width="30" height="30" rx="6" fill="#000"/>
            <text x="60" y="64" text-anchor="middle" fill="#F6E500" font-size="11" font-weight="800">SNR</text>
            <g fill="#000">
              <rect x="48" y="12" width="10" height="10"/><rect x="64" y="12" width="8" height="18"/>
              <rect x="12" y="48" width="18" height="8"/><rect x="14" y="62" width="10" height="12"/>
              <rect x="86" y="48" width="12" height="12"/><rect x="102" y="48" width="10" height="22"/>
              <rect x="48" y="86" width="16" height="10"/><rect x="70" y="86" width="10" height="22"/>
              <rect x="88" y="88" width="22" height="10"/><rect x="90" y="102" width="18" height="8"/>
            </g>
          </svg>
        </div>
        <div style="font-size:12px;color:var(--sn-text-muted);">
          已绑定月卡（剩 ${m.cardDaysLeft} 天）· 智能更衣柜 <strong style="color:var(--sn-yellow);" class="num">${esc(m.lockerNo)}</strong>
        </div>
        <div class="grid-2" style="width:100%;">
          <button class="sn-btn-dark" data-action="refresh-gate-qr">
            <span class="ico ico-sm">${IC.refresh}</span><span>刷新通行码</span>
          </button>
          <button class="sn-btn-dark" data-action="open-locker-toast">
            <span class="ico ico-sm" style="color:var(--sn-yellow);">${IC.unlock}</span><span>开更衣柜 ${esc(m.lockerNo)}</span>
          </button>
        </div>
      </div>
    `;
    footer = `
      <button class="sn-btn-yellow" style="width:100%;" data-action="simulate-gate-open">
        <span class="ico">${IC.bolt}</span><span>模拟扫码 / 蓝牙一键开闸入场</span>
      </button>
    `;
  } else if (type === 'addressPicker') {
    const picked = ui.tempStoreId || state.currentStoreId;
    title = '选择服务门店';
    body = `
      <div class="stack-sm">
        ${state.stores.map((st) => {
          const on = st.id === picked;
          return `
            <button class="sn-box-inset" style="width:100%;text-align:left;display:flex;align-items:flex-start;gap:10px;border-color:${on ? 'var(--sn-yellow)' : 'rgba(255,255,255,0.06)'};background:${on ? 'rgba(246,229,0,0.08)' : '#181B21'};" data-action="temp-pick-store" data-store-id="${esc(st.id)}">
              <span style="width:18px;height:18px;border-radius:50%;margin-top:3px;border:2px solid ${on ? 'var(--sn-yellow)' : '#737882'};background:${on ? 'var(--sn-yellow)' : 'transparent'};color:#000;font-size:11px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">
                ${on ? '✓' : ''}
              </span>
              <div>
                <div style="font-size:14px;font-weight:700;color:#FFF;">
                  ${esc(st.name)} <span class="num" style="font-size:12px;color:var(--sn-text-faint);font-weight:400;">${esc(st.phone)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:2px;">${esc(st.address)}（距您 ${esc(st.distance)}）</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
    footer = `<button class="sn-btn-yellow" style="width:100%;" data-action="confirm-pick-store">确认切换门店</button>`;
  } else if (type === 'cart') {
    title = '已选服务与积分兑换清单';
    if (!state.cart.length) {
      body = `<div style="text-align:center;color:var(--sn-text-muted);padding:28px 12px;">清单为空，请点击商城商品右侧黄色 + 号添加</div>`;
    } else {
      body = `
        <div class="stack-sm">
          ${state.cart.map((item) => {
            const p = state.mallProducts.find((x) => x.id === item.prodId);
            if (!p) return '';
            return `
              <div class="sn-box-inset row-between">
                <div>
                  <div style="font-size:13.5px;font-weight:700;">${esc(p.title)}</div>
                  <div class="num" style="font-size:12px;color:var(--sn-yellow);margin-top:2px;">
                    ${p.mall === 'points' ? `${p.points} 积分` : `¥${p.price.toFixed(2)}`} × ${item.qty}
                  </div>
                </div>
                <button class="sn-btn-dark" style="min-height:28px;padding:0 10px;" data-action="clear-cart">清空</button>
              </div>
            `;
          }).join('')}
        </div>
      `;
      footer = `<button class="sn-btn-yellow" style="width:100%;" data-action="checkout-cart">立即结算 / 确认兑换</button>`;
    }
  } else if (type === 'courseDetail') {
    const c = state.courses.find((x) => x.id === ui.sheet.courseId) || state.courses[0];
    title = `${c.title} · ${c.en}`;
    body = `
      <div class="stack-md">
        <img src="${esc(c.photo)}" alt="${esc(c.title)}" style="width:100%;height:142px;object-fit:cover;border-radius:14px;border:1px solid rgba(246,229,0,0.38);" />
        <div style="font-size:13px;line-height:1.62;color:#E5E7EB;">${esc(c.desc)}</div>
        <div class="sn-box-inset stack-sm" style="font-size:12px;line-height:1.55;">
          <div><strong>近期排期：</strong>${esc(c.schedule)}</div>
          <div><strong>带训教练：</strong>${esc(c.coachName)} · 剩余名额 <strong class="num" style="color:var(--sn-yellow);">${c.spotsLeft}</strong> 席</div>
          <div><strong>费用说明：</strong>会员专享 <strong class="num" style="color:var(--sn-yellow);">¥${c.price}/节</strong>（免场地附加费，开课前2小时免费取消）</div>
        </div>
      </div>
    `;
    footer = `
      <button class="sn-btn-yellow" style="width:100%;" data-action="toggle-course-book" data-course-id="${esc(c.id)}">
        ${c.joined ? '已预约 · 点击取消预约' : `立即预约（¥${c.price} · 免场地费）`}
      </button>
    `;
  } else if (type === 'myCourses') {
    const booked = state.courses.filter((c) => c.joined);
    title = '已购私教与已约团课';
    body = `
      <div class="stack-sm">
        <div class="sn-box-yellow row-between">
          <div>
            <div style="font-size:14px;font-weight:700;">共纪认证 · 10节私教成长小课包</div>
            <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:2px;">主训：罗红教练 · 完课发反馈后扣1节</div>
          </div>
          <span class="sn-tag sn-tag-yellow num">剩 ${m.remainingLessons}/${m.totalLessons} 节</span>
        </div>
        ${booked.map((c) => `
          <div class="sn-box-inset row-between">
            <div>
              <div style="font-size:13.5px;font-weight:700;">团体课 · ${esc(c.title)}</div>
              <div style="font-size:11.5px;color:var(--sn-text-muted);">${esc(c.schedule)}</div>
            </div>
            <span class="sn-tag sn-tag-outline">待上课</span>
          </div>
        `).join('')}
      </div>
    `;
  } else if (type === 'activityDetail') {
    const a = state.activities.find((x) => x.id === ui.sheet.actId) || state.activities[0];
    title = a.title;
    body = `
      <div class="stack-md">
        <img src="${esc(a.photo)}" alt="${esc(a.title)}" style="width:100%;height:160px;object-fit:cover;border-radius:14px;border:1px solid rgba(246,229,0,0.38);" />
        <div style="font-size:11.5px;color:var(--sn-yellow);font-weight:600;">${esc(a.period)}</div>
        <div style="font-size:13px;line-height:1.68;color:#E5E7EB;">${esc(a.detail)}</div>
      </div>
    `;
    footer = `
      <button class="sn-btn-yellow" style="width:100%;" data-action="toggle-act-join" data-act-id="${esc(a.id)}">
        ${a.joined ? '已报名参与（点击取消）' : '立即免费报名参与'}
      </button>
    `;
  } else if (type === 'coachDetail') {
    const c = state.coaches.find((x) => x.id === ui.sheet.coachId) || state.coaches[0];
    const selDate = ui.ptDate || '2026-12-13';
    const selSlot = ui.ptSlot || ''; // Never auto-selects 00:00!
    const nightOpen = Boolean(ui.ptNightOpen);

    title = `预约私教 · ${c.name}`;
    body = `
      <div class="stack-md">
        <div style="display:flex;gap:12px;align-items:center;">
          <img src="${esc(c.photo)}" alt="${esc(c.name)}" style="width:66px;height:66px;border-radius:14px;object-fit:cover;border:1.5px solid var(--sn-yellow);" />
          <div>
            <div style="font-size:16px;font-weight:700;">${esc(c.name)} ${c.isGold ? `<span class="gold-coach-tag">金牌认证</span>` : ''}</div>
            <div style="font-size:11.5px;color:var(--sn-text-muted);margin-top:3px;line-height:1.45;">${esc(c.specialty)}</div>
            <div style="font-size:11px;color:var(--sn-yellow);margin-top:4px;">共纪带训存证 ${c.evidenceTraces} 次 · ¥${c.unitPrice}/节（会员免场地费）</div>
          </div>
        </div>

        <div>
          <div style="font-size:12px;color:var(--sn-text-muted);margin-bottom:6px;">1. 选择日期</div>
          <div class="grid-3">
            ${['2026-12-13', '2026-12-15', '2026-12-17'].map((dt) => `
              <button class="pill-tab ${selDate === dt ? 'is-active' : ''}" data-action="pick-pt-date" data-date="${dt}">${dt.slice(5)}</button>
            `).join('')}
          </div>
        </div>

        <div>
          <div style="font-size:12px;color:var(--sn-text-muted);margin-bottom:6px;">2. 选择时段（手动点选，不默认预选凌晨）</div>
          <div class="grid-3" style="margin-bottom:8px;">
            ${['10:00–11:00', '14:30–15:30', '16:00–17:00', '18:30–19:30', '19:45–20:45', '21:00–22:00'].map((sl) => `
              <button class="pill-tab num ${selSlot === sl ? 'is-active' : ''}" data-action="pick-pt-slot" data-slot="${sl}">${sl}</button>
            `).join('')}
          </div>
          <button class="sn-btn-dark" style="width:100%;min-height:32px;font-size:11.5px;" data-action="toggle-pt-night">
            <span class="ico ico-sm" style="color:var(--sn-yellow);">${IC.moon}</span>
            <span>${nightOpen ? '收起 24H 深夜错峰时段' : '展开 24H 深夜错峰时段（22:00–06:00）'}</span>
          </button>
          ${nightOpen ? `
            <div class="grid-2" style="margin-top:8px;">
              ${['22:15–23:15', '23:30–00:30'].map((sl) => `
                <button class="pill-tab num ${selSlot === sl ? 'is-active' : ''}" data-action="pick-pt-slot" data-slot="${sl}">${sl}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;
    footer = `
      <div class="stack-sm">
        <div class="row-between" style="font-size:11.5px;">
          <span style="color:var(--sn-text-muted);">课时与费用口径：</span>
          <span>${m.remainingLessons > 0 ? '完课发反馈后扣小课包 1 节 · 免场地费' : `合计：教练费 ¥${c.unitPrice}（免场地费）`}</span>
        </div>
        <button class="sn-btn-yellow" style="width:100%;" ${!selSlot ? 'disabled' : ''} data-action="confirm-pt-book" data-coach-id="${esc(c.id)}">
          ${selSlot ? `确认预约 ${selDate.slice(5)} ${selSlot}` : '请先选择开课时间'}
        </button>
      </div>
    `;
  } else if (type === 'voiceCourse') {
    const d = state.courseDraft;
    const targetM = store.getMember(d.memberId);
    title = `30秒语音记课 · ${targetM.name}（剩${targetM.remainingLessons}节）`;
    body = `
      <div class="stack-md">
        <div class="sn-box-inset row-between">
          <div style="padding-right:8px;">
            <div style="font-size:12.5px;font-weight:700;color:var(--sn-yellow);display:flex;align-items:center;gap:6px;">
              <span class="pulse-dot" style="background:${ui.voiceRec ? '#FF4D5E' : 'var(--sn-yellow)'};"></span>
              <span>${ui.voiceRec ? '正在识别教练口述并整理动作组次…' : '点击右侧麦克风口述本节动作与状态'}</span>
            </div>
            <div style="font-size:11px;color:var(--sn-text-muted);margin-top:3px;">
              ${d.voiceTranscript ? esc(d.voiceTranscript) : '自动拆解动作、重量、RPE 与课后反馈，免手敲表格'}
            </div>
          </div>
          <button class="sn-btn-yellow" style="width:44px;height:44px;padding:0;border-radius:50%;" data-action="sim-voice-course" aria-label="语音口述">
            <span class="ico ico-lg">${IC.mic}</span>
          </button>
        </div>

        <input id="vc-title" class="sn-input" type="text" value="${esc(d.title)}" />

        <div class="stack-sm">
          ${d.exercises.map((ex, i) => `
            <div style="display:grid;grid-template-columns:1.5fr 0.7fr 0.9fr 0.7fr;gap:6px;">
              <input class="sn-input vc-n" data-i="${i}" style="padding:6px 8px;font-size:12px;" value="${esc(ex.name)}" />
              <input class="sn-input num vc-s" data-i="${i}" style="padding:6px 8px;font-size:12px;" value="${ex.sets}×${esc(ex.reps)}" />
              <input class="sn-input num vc-w" data-i="${i}" style="padding:6px 8px;font-size:12px;" value="${esc(ex.weight)}" />
              <input class="sn-input num vc-r" data-i="${i}" style="padding:6px 8px;font-size:12px;" value="RPE ${esc(ex.rpe)}" />
            </div>
          `).join('')}
        </div>

        <textarea id="vc-sum" class="sn-textarea" style="min-height:64px;">${esc(d.summary)}</textarea>
        <input id="vc-priv" class="sn-input" type="text" value="${esc(d.privateNote)}" />
      </div>
    `;
    footer = `
      <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:8px;">
        <button class="sn-btn-dark" data-action="save-draft-course">仅存草稿(不扣课)</button>
        <button class="sn-btn-yellow" data-action="send-feedback-course">确认发送(核销1课时)</button>
      </div>
    `;
  } else if (type === 'voiceDiet') {
    title = '语音记饮食 · 克数核对';
    body = `
      <div class="stack-sm">
        <div class="sn-box-inset" style="font-size:12px;color:var(--sn-text-muted);line-height:1.55;">
          语音识别：“晚餐吃了香煎三文鱼 130 克，蒸紫薯 150 克，白灼秋葵 160 克，喝水 350 毫升”
        </div>
        <input id="vd-items" class="sn-input" type="text" value="香煎三文鱼 130g · 蒸紫薯 150g · 白灼秋葵 160g" />
        <div class="grid-2">
          <div><label style="font-size:11px;color:var(--sn-text-muted);">热量(kcal)</label><input id="vd-kcal" class="sn-input num" type="number" value="448" /></div>
          <div><label style="font-size:11px;color:var(--sn-text-muted);">顺带饮水(ml)</label><input id="vd-water" class="sn-input num" type="number" value="350" /></div>
        </div>
      </div>
    `;
    footer = `<button class="sn-btn-yellow" style="width:100%;" data-action="confirm-diet-add">确认追加至今日饮食</button>`;
  } else if (type === 'selfWorkout') {
    const dt = ui.sheet.date || '2026-12-12';
    title = `记录 24H 场馆自练 · ${dt}`;
    body = `
      <div class="stack-sm">
        <select id="sw-type" class="sn-select">
          <option value="self">24H 自主力量训练（点亮白色实心环 · 不扣私教课时）</option>
          <option value="cardio">独立有氧运动（点亮冰蓝实心环 · 不扣私教课时）</option>
        </select>
        <input id="sw-title" class="sn-input" type="text" value="24H自主力量 · 臀腿与核心巩固 45min" />
      </div>
    `;
    footer = `<button class="sn-btn-yellow" style="width:100%;" data-action="confirm-self-workout" data-date="${esc(dt)}">保存并点亮月历圆环</button>`;
  } else if (type === 'profileEdit') {
    title = '编辑个人身体资料';
    body = `
      <div class="grid-3">
        <div><label style="font-size:11px;color:var(--sn-text-muted);">年龄</label><input id="pe-age" class="sn-input num" type="number" value="${m.age}" /></div>
        <div><label style="font-size:11px;color:var(--sn-text-muted);">身高(cm)</label><input id="pe-h" class="sn-input num" type="number" value="${m.height}" /></div>
        <div><label style="font-size:11px;color:var(--sn-text-muted);">体重(kg)</label><input id="pe-w" class="sn-input num" type="number" step="0.1" value="${m.weight}" /></div>
      </div>
    `;
    footer = `<button class="sn-btn-yellow" style="width:100%;" data-action="save-profile-edit">保存资料</button>`;
  }

  return `
    <div class="modal-mask" data-action="mask-close">
      <div class="bottom-sheet">
        <div class="sheet-grabber"></div>
        <div class="sheet-header">
          <span style="font-size:15px;font-weight:700;color:var(--sn-yellow);">${esc(title)}</span>
          <button class="sn-btn-dark" style="min-height:28px;padding:0 11px;font-size:12px;" data-action="close-sheet">关闭</button>
        </div>
        <div class="sheet-scroll">${body}</div>
        ${footer ? `<div class="sheet-footer">${footer}</div>` : ''}
      </div>
    </div>
  `;
}
