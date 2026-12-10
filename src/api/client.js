import { clearSession, getAccessToken, reissue } from './session';

const BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const TOKEN_ERRORS = new Set(['A-401201', 'A-401202']);
const NETWORK_MESSAGE = '서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.';

export class ApiError extends Error {
  constructor({ status, code, message }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export function errorMessage(error, fallback = '오류가 생겼어요. 잠시 후 다시 시도해 주세요.') {
  if (!error?.message) return fallback;
  if (error.code?.startsWith('FAIL-') || error.code?.startsWith('HTTP-')) return fallback;
  return error.message;
}

async function send(path, { method, body, auth, credentials, signal, keepalive }) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = auth ? getAccessToken() : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials,
      signal,
      keepalive,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError({ status: 0, code: 'NETWORK', message: NETWORK_MESSAGE });
  }

  const payload = await res.json().catch(() => null);
  if (res.ok && payload?.code === 'SUCCESS') return { ok: true, data: payload.data };
  return {
    ok: false,
    token,
    error: new ApiError({
      status: res.status,
      code: payload?.code ?? `HTTP-${res.status}`,
      message: payload?.message ?? NETWORK_MESSAGE,
    }),
  };
}

export async function request(path, { method = 'GET', body, auth = true, credentials = 'same-origin', signal, keepalive } = {}) {
  const options = { method, body, auth, credentials, signal, keepalive };
  let result = await send(path, options);

  if (!result.ok && auth && TOKEN_ERRORS.has(result.error.code)) {
    // 이 요청이 나간 뒤 다른 요청이 이미 새 토큰을 받아 왔다면 재발급 없이 그 토큰으로 다시 보낸다.
    const current = getAccessToken();
    const token = current && current !== result.token ? current : await reissue();
    if (token) {
      result = await send(path, options);
    } else {
      clearSession({ broadcast: false, reason: 'expired' });
    }
  }

  if (!result.ok && auth && result.error.code === 'M-40401') {
    clearSession({ reason: 'expired' });
  }

  if (!result.ok) throw result.error;
  return result.data;
}

export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
};
