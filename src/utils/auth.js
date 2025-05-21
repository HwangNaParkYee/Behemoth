// 로그인 상태 확인 유틸리티
const API_BASE = import.meta.env.VITE_API_BASE_URL;

// 사용자 로그인 확인 함수
export const isAuthenticated = async () => {
  try {
    const response = await fetch(`${API_BASE}/me`, {
      method: 'GET',
      credentials: 'include', // HTTP-only 쿠키를 포함하여 요청
    });
    
    return response.ok;
  } catch (error) {
    console.error('인증 확인 오류:', error);
    return false;
  }
};

// 사용자 정보 가져오기
export const getUserInfo = async () => {
  try {
    const response = await fetch(`${API_BASE}/me`, {
      method: 'GET',
      credentials: 'include', // HTTP-only 쿠키를 포함하여 요청
    });
    
    if (!response.ok) {
      throw new Error('사용자 정보를 가져올 수 없습니다');
    }
    
    return await response.json();
  } catch (error) {
    console.error('사용자 정보 가져오기 오류:', error);
    return null;
  }
};

// 로그아웃 함수
export const logout = async () => {
  try {
    const response = await fetch(`${API_BASE}/logout`, {
      method: 'POST',
      credentials: 'include', // HTTP-only 쿠키를 포함하여 요청
    });
    
    return response.ok;
  } catch (error) {
    console.error('로그아웃 오류:', error);
    return false;
  }
};