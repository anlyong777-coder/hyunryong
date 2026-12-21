/* ============================================================================
 * 현룡 카카오톡 상담 공통 설정 (이 파일 한 곳만 수정하면 전 페이지에 즉시 반영됩니다)
 * ----------------------------------------------------------------------------
 * [사용 방법]
 * 1) 카카오톡 채널 채팅 링크 또는 오픈채팅 링크가 있으시면 url 에 입력하세요.
 *    예: url: 'https://pf.kakao.com/_xxxxx/chat'
 *    예: url: 'https://open.kakao.com/o/xxxxxxxx'
 * 2) 링크 없이 카카오톡 아이디만 있으시면 id 에 입력하세요.
 *    예: id: 'hyunryong123'
 * 3) 둘 다 비어 있으면 '카카오톡 상담 연결 준비 중' 안내 창과 문자/전화 상담 대안이 뜹니다.
 * ============================================================================ */

window.HR_NORMALIZE_KAKAO_URL = function (rawUrl, rawChannelId) {
  var u = String(rawUrl || '').trim();
  var cid = String(rawChannelId || '').trim().replace(/^@/, '');
  if (u) {
    var m = u.match(/^https?:\/\/pf\.kakao\.com\/([^\/\?#]+)\/?$/i);
    if (m) return 'https://pf.kakao.com/' + m[1] + '/chat';
    return u;
  }
  if (cid) return 'https://pf.kakao.com/' + cid + '/chat';
  return '';
};

window.HYUNRYONG_KAKAO = {
  url: 'https://pf.kakao.com/_uxkNDX/chat',   // 공식 채널 1:1 채팅 바로가기 (2026-12-21 확정)
  channelId: '_uxkNDX',
  channelName: '현룡건물종합관리',
  searchId: '@hrcom777',
  homeUrl: 'https://pf.kakao.com/_uxkNDX',
  friendUrl: 'https://pf.kakao.com/_uxkNDX/friend',
  id: '',
  label: '현룡건물종합관리 카카오톡 1:1 상담',
  phone: '1600-3161',
  sms: '01097318000',
  smsDisplay: '010-9731-8000'
};

(function () {
  if (window.__hrKakaoInit) return;
  window.__hrKakaoInit = true;

  var style = document.createElement('style');
  style.textContent = [
    '.hr-kk-bg{position:fixed;inset:0;background:rgba(15,15,18,.62);z-index:9999;display:none;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(2px)}',
    '.hr-kk-bg.on{display:flex}',
    '.hr-kk-box{width:100%;max-width:420px;background:#fff;border-radius:18px;padding:24px 22px 20px;box-shadow:0 24px 60px rgba(0,0,0,.28);color:#222;position:relative;font-family:inherit;line-height:1.55}',
    '.hr-kk-close{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;border:0;background:#f3f1ed;color:#444;font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.hr-kk-badge{display:inline-flex;align-items:center;gap:6px;background:#FEE500;color:#191919;font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;margin-bottom:10px}',
    '.hr-kk-box h3{font-size:19px;font-weight:800;margin:0 0 8px;color:#191919;letter-spacing:-.4px}',
    '.hr-kk-box p{font-size:14px;color:#4b4b4b;margin:0 0 12px;word-break:keep-all}',
    '.hr-kk-copied{background:#edf7f0;border:1px solid #b9e2c5;color:#1d5e34;font-size:13px;font-weight:700;padding:10px 12px;border-radius:10px;margin:0 0 12px}',
    '.hr-kk-idbox{background:#faf8f4;border:1px solid #e6e0d4;border-radius:12px;padding:12px 14px;margin:0 0 14px;display:flex;align-items:center;justify-content:space-between;gap:10px}',
    '.hr-kk-idbox b{font-size:16px;color:#191919;letter-spacing:.2px;word-break:break-all}',
    '.hr-kk-idbox button{flex:0 0 auto;border:0;background:#FEE500;color:#191919;font-weight:800;font-size:13px;padding:8px 12px;border-radius:8px;cursor:pointer}',
    '.hr-kk-tip{font-size:12.5px;color:#666;background:#f7f6f3;border-radius:10px;padding:10px 12px;margin:0 0 14px;word-break:keep-all}',
    '.hr-kk-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.hr-kk-acts a,.hr-kk-acts button{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;border-radius:10px;font-size:14px;font-weight:800;text-decoration:none;border:0;cursor:pointer}',
    '.hr-kk-sms{background:#222;color:#fff}',
    '.hr-kk-tel{background:#9E1B1E;color:#fff}',
    '.hr-kk-recopy{grid-column:1/-1;background:#f3f0ea;color:#222;height:40px!important;font-size:13px!important}',
    '.hr-kk-toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%) translateY(16px);background:#191919;color:#FEE500;font-size:13.5px;font-weight:800;padding:10px 16px;border-radius:999px;box-shadow:0 10px 28px rgba(0,0,0,.28);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:10000;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis}',
    '.hr-kk-toast.on{opacity:1;transform:translateX(-50%) translateY(0)}'
  ].join('');
  document.head.appendChild(style);

  function showToast(msg) {
    var t = document.getElementById('hrKkToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'hrKkToast';
      t.className = 'hr-kk-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  function copyText(text, okMsg) {
    if (!text) return Promise.resolve(false);
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        if (okMsg) showToast(okMsg);
        return true;
      }, function () {
        return fallbackCopy(text, okMsg);
      });
    }
    return Promise.resolve(fallbackCopy(text, okMsg));
  }

  function fallbackCopy(text, okMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    if (ok && okMsg) showToast(okMsg);
    return ok;
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ensureModal() {
    var bg = document.getElementById('hrKkModal');
    if (bg) return bg;
    bg = document.createElement('div');
    bg.id = 'hrKkModal';
    bg.className = 'hr-kk-bg';
    bg.setAttribute('role', 'dialog');
    bg.setAttribute('aria-modal', 'true');
    bg.innerHTML = '<div class="hr-kk-box"><button type="button" class="hr-kk-close" aria-label="닫기">×</button><div id="hrKkBody"></div></div>';
    bg.addEventListener('click', function (e) {
      if (e.target === bg || e.target.closest('.hr-kk-close')) bg.classList.remove('on');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') bg.classList.remove('on');
    });
    document.body.appendChild(bg);
    return bg;
  }

  function buildSmsHref(cfg, memo) {
    var num = (cfg.sms || '01097318000').replace(/[^0-9]/g, '');
    if (!memo) return 'sms:' + num;
    var ios = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);
    return 'sms:' + num + (ios ? '&' : '?') + 'body=' + encodeURIComponent(memo);
  }

  window.hrOpenKakao = function (memoText) {
    var cfg = window.HYUNRYONG_KAKAO || {};
    var url = window.HR_NORMALIZE_KAKAO_URL(cfg.url, cfg.channelId);
    var id = (cfg.id || '').trim();
    var memo = (memoText || '').trim();
    var isQuote = memo.indexOf('타사 견적') !== -1;
    var isPerk = memo.indexOf('선택 특전') !== -1;
    var label = isPerk ? '선택 특전 상담 요청 문구' : (isQuote ? '타사 견적 재협의 요청 문구' : '6문항 셀프 체크 내용');

    if (url) {
      if (memo) {
        copyText(memo, label + '를 복사했습니다. 카톡 창에 붙여 넣어 보내 주세요!');
      }
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    if (memo) {
      copyText(memo, label + '이 복사되었습니다.');
    }

    var bg = ensureModal();
    var body = document.getElementById('hrKkBody');
    var smsHref = buildSmsHref(cfg, memo);
    var phoneNum = (cfg.phone || '1600-3161').replace(/[^0-9]/g, '');
    var copiedHtml = memo
      ? '<div class="hr-kk-copied">✓ ' + label + '이 클립보드에 자동 복사되었습니다.</div>'
      : '';

    if (id) {
      body.innerHTML =
        '<span class="hr-kk-badge">💬 KAKAO TALK 상담</span>' +
        '<h3>카카오톡 ID로 바로 상담하세요</h3>' +
        copiedHtml +
        '<p>아래 카카오톡 ID를 복사해 친구 추가 후 메시지를 보내 주시면 확인 즉시 안내해 드립니다.</p>' +
        '<div class="hr-kk-idbox"><b>' + esc(id) + '</b><button type="button" id="hrKkCopyId">ID 복사</button></div>' +
        '<div class="hr-kk-tip"><b>연결 방법:</b> 카카오톡 열기 → 친구 탭 → 친구 추가 → ID로 추가 → 붙여넣기<br>주소와 위반 부분 사진(선택)을 함께 보내 주시면 더 빠르게 확인됩니다.</div>' +
        '<div class="hr-kk-acts">' +
          '<a class="hr-kk-sms" href="' + smsHref + '">문자 상담</a>' +
          '<a class="hr-kk-tel" href="tel:' + phoneNum + '">전화 ' + esc(cfg.phone || '1600-3161') + '</a>' +
          (memo ? '<button type="button" class="hr-kk-recopy" id="hrKkReCopy">체크 내용 다시 복사하기</button>' : '') +
        '</div>';
      document.getElementById('hrKkCopyId').addEventListener('click', function () {
        copyText(id, '카카오톡 ID(' + id + ')가 복사되었습니다.');
      });
    } else {
      body.innerHTML =
        '<span class="hr-kk-badge">💬 KAKAO TALK · 연결 준비 중</span>' +
        '<h3>카카오톡 상담 연결 준비 중입니다</h3>' +
        copiedHtml +
        '<p>대표님 카카오톡 아이디(또는 채널 링크) 등록이 끝나면 이 버튼에서 바로 카카오톡 상담으로 연결됩니다.</p>' +
        '<div class="hr-kk-tip">지금 바로 상담이 필요하시면 아래 <b>문자 상담</b> 또는 <b>전화 상담</b>을 이용해 주세요.' +
        (memo ? ' 복사된 ' + label + '를 문자로 바로 보내실 수 있습니다.' : '') + '</div>' +
        '<div class="hr-kk-acts">' +
          '<a class="hr-kk-sms" href="' + smsHref + '">' + (memo ? ((isQuote || isPerk) ? '요청 문구 문자로 보내기' : '체크 내용 문자로 보내기') : '문자 상담') + '</a>' +
          '<a class="hr-kk-tel" href="tel:' + phoneNum + '">전화 ' + esc(cfg.phone || '1600-3161') + '</a>' +
          (memo ? '<button type="button" class="hr-kk-recopy" id="hrKkReCopy">' + label + ' 다시 복사하기</button>' : '') +
        '</div>';
    }

    var recopyBtn = document.getElementById('hrKkReCopy');
    if (recopyBtn && memo) {
      recopyBtn.addEventListener('click', function () {
        copyText(memo, label + '를 다시 복사했습니다.');
      });
    }

    bg.classList.add('on');
  };

  function fillSmsMemo() {
    var cfg = window.HYUNRYONG_KAKAO || {};
    var links = document.querySelectorAll('a[data-sms-memo]');
    for (var i = 0; i < links.length; i++) links[i].setAttribute('href', buildSmsHref(cfg, links[i].getAttribute('data-sms-memo') || ''));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fillSmsMemo); else fillSmsMemo();

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-kakao-btn]');
    if (!btn) return;
    e.preventDefault();
    var memoAttr = btn.getAttribute('data-kakao-memo') || '';
    if (!memoAttr && btn.id === 'hzKakao') {
      var mEl = document.getElementById('hzMemo');
      if (mEl) memoAttr = mEl.textContent || '';
    }
    window.hrOpenKakao(memoAttr);
  });
})();
