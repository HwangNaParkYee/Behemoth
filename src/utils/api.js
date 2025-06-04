// API 통신 유틸리티
const API_BASE = import.meta.env.VITE_API_BASE_URL;

/**
 * 기본 fetch 래퍼 함수 - 인증 쿠키를 자동으로 포함
 * @param {string} url - API 엔드포인트 경로
 * @param {Object} options - fetch 옵션
 * @returns {Promise} fetch 응답
 */
export const apiFetch = async (url, options = {}) => {
  // 기본 옵션 설정
  const defaultOptions = {
    credentials: 'include', // 항상 쿠키 포함
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  // 옵션 병합
  const fetchOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE}${url}`, fetchOptions);
    
    // 401 에러 처리 (인증 실패)
    if (response.status === 401) {
      console.warn('인증이 필요합니다.');
      return {
        ok: false,
        status: 401,
        json: async () => ({ error: '인증이 필요합니다.' }),
        text: async () => '인증이 필요합니다.',
      };
    }
    
    return response;
  } catch (error) {
    console.error('API 요청 오류:', error);
    throw error;
  }
};

/**
 * GET 요청 헬퍼 함수
 * @param {string} url - API 엔드포인트 경로
 * @param {Object} options - 추가 fetch 옵션
 * @returns {Promise} fetch 응답
 */
export const apiGet = (url, options = {}) => {
  return apiFetch(url, {
    method: 'GET',
    ...options,
  });
};

/**
 * POST 요청 헬퍼 함수
 * @param {string} url - API 엔드포인트 경로
 * @param {Object} data - POST 요청 바디 데이터
 * @param {Object} options - 추가 fetch 옵션
 * @returns {Promise} fetch 응답
 */
export const apiPost = (url, data, options = {}) => {
  return apiFetch(url, {
    method: 'POST',
    body: JSON.stringify(data),
    ...options,
  });
};

/**
 * PUT 요청 헬퍼 함수
 * @param {string} url - API 엔드포인트 경로
 * @param {Object} data - PUT 요청 바디 데이터
 * @param {Object} options - 추가 fetch 옵션
 * @returns {Promise} fetch 응답
 */
export const apiPut = (url, data, options = {}) => {
  return apiFetch(url, {
    method: 'PUT',
    body: JSON.stringify(data),
    ...options,
  });
};

/**
 * DELETE 요청 헬퍼 함수
 * @param {string} url - API 엔드포인트 경로
 * @param {Object} options - 추가 fetch 옵션
 * @returns {Promise} fetch 응답
 */
export const apiDelete = (url, options = {}) => {
  return apiFetch(url, {
    method: 'DELETE',
    ...options,
  });
};

/**
 * 인증 확인 함수
 * @returns {Promise<boolean>} 인증 여부
 */
export const checkAuth = async () => {
  try {
    const response = await apiGet('/me');
    return response.ok;
  } catch (_error) {
    return false;
  }
};

/**
 * 사용자 정보 가져오기 함수
 * @returns {Promise<Object|null>} 사용자 정보 또는 null
 */
export const getUserInfo = async () => {
  try {
    const response = await apiGet('/me');
    if (!response.ok) return null;
    return await response.json();
  } catch (_error) {
    return null;
  }
};

/**
 * LLM을 사용하여 문제를 생성하는 함수
 * @param {number} level - 문제 난이도 (1-5)
 * @param {string} prompt - 문제 생성을 위한 프롬프트
 * @returns {Promise<Object>} 생성된 문제 데이터
 */
export const generateProblem = async (level, prompt) => {
  try {
    const response = await apiPost('/savePromptProblem', {
      level: level,
      prompt: prompt
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || '문제 생성에 실패했습니다.');
    }
    
    return await response.json();
  } catch (error) {
    console.error('문제 생성 API 오류:', error);
    throw error;
  }
};