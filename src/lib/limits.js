// 백엔드 엔티티의 문자열 컬럼은 길이를 따로 정하지 않아 VARCHAR(255)로 만들어졌을 가능성이 높다.
// 넘기면 서버가 500으로 실패하므로 입력창에 글자 수를 보여 준다. 운영 DB가 다르면 여기만 고치면 된다.
export const TEXT_LIMIT = 255;
export const PROMPT_LIMIT = 500;
export const SESSION_MINUTES = 30;
