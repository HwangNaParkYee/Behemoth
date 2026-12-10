// 서버에는 "내 진행 중인 생성 요청"을 찾는 API가 없어서 taskId를 이 브라우저에 적어 둔다.
// 계정마다 따로 두어 같은 브라우저에서 다른 아이디로 로그인해도 섞이지 않게 한다.
const PREFIX = 'cq.generation.';

export function taskKey(username) {
  return `${PREFIX}${username}`;
}

function sanitize(raw) {
  if (!raw || typeof raw.taskId !== 'string' || !raw.taskId) return null;
  const level = Number(raw.level);
  return {
    taskId: raw.taskId,
    prompt: typeof raw.prompt === 'string' ? raw.prompt : '',
    level: level >= 1 && level <= 5 ? level : null,
    requestedAt: Number.isFinite(raw.requestedAt) ? raw.requestedAt : Date.now(),
    status: typeof raw.status === 'string' ? raw.status : 'PENDING',
  };
}

export function readTask(username) {
  try {
    const raw = localStorage.getItem(taskKey(username));
    return raw ? sanitize(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function writeTask(username, task) {
  try {
    if (task) localStorage.setItem(taskKey(username), JSON.stringify(task));
    else localStorage.removeItem(taskKey(username));
  } catch {
    // 저장소를 못 쓰는 환경에서는 이 탭에서만 이어 본다.
  }
}
