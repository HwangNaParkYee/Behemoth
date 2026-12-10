const STORAGE_KEY = 'cq.access';
const SIGNED_IN_KEY = 'cq.signed-in';
const LOCK_NAME = 'leviathan-reissue';
const BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

let accessToken = readStored();
let inflight = null;
const listeners = new Set();
const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('cq-auth');

function readStored() {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStored(token) {
  try {
    if (token) sessionStorage.setItem(STORAGE_KEY, token);
    else sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // 저장소를 못 쓰는 환경(사생활 보호 모드 등)에서는 메모리에만 둔다.
  }
}

function setSignedIn(value) {
  try {
    if (value) localStorage.setItem(SIGNED_IN_KEY, '1');
    else localStorage.removeItem(SIGNED_IN_KEY);
  } catch {
    // 저장소를 쓸 수 없으면 매번 reissue로 확인한다.
  }
}

export function maybeSignedIn() {
  try {
    return localStorage.getItem(SIGNED_IN_KEY) !== null || Boolean(accessToken);
  } catch {
    return true;
  }
}

function emit(event) {
  listeners.forEach((listener) => listener(event));
}

export function getAccessToken() {
  return accessToken;
}

export function setAccessToken(token) {
  accessToken = token;
  writeStored(token);
  if (token) setSignedIn(true);
}

export function clearSession({ broadcast = true, reason = 'logout' } = {}) {
  const hadToken = Boolean(accessToken);
  setAccessToken(null);
  setSignedIn(false);
  if (broadcast) channel?.postMessage({ type: 'logout' });
  emit({ type: 'cleared', reason, hadToken });
}

export function onSessionChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

channel?.addEventListener('message', (event) => {
  if (event.data?.type === 'logout') clearSession({ broadcast: false, reason: 'logout-elsewhere' });
});

async function callReissue() {
  const res = await fetch(`${BASE}/reissue`, {
    method: 'POST',
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });
  const body = await res.json().catch(() => null);
  const token = res.ok && body?.code === 'SUCCESS' ? body.data?.accessToken : null;
  if (!token) {
    setSignedIn(false);
    return null;
  }
  setAccessToken(token);
  return token;
}

// 서버는 계정마다 리프레시 토큰을 하나만 보관하고, 이미 교체된 토큰이 다시 오면 세션을 끊는다.
// 그래서 같은 탭 안에서는 요청을 하나로 묶고, 탭끼리는 Web Locks로 순서를 맞춘다.
export function reissue() {
  if (inflight) return inflight;
  const run = () => callReissue().catch(() => null);
  inflight = (navigator.locks ? navigator.locks.request(LOCK_NAME, run) : run()).finally(() => {
    inflight = null;
  });
  return inflight;
}
