// 백엔드 PasswordValidator와 같은 규칙이다(leviathan-core).
const SPECIALS = "!@#$%^&*()-_=+[]{};:'\",.<>/?`~";
const escaped = SPECIALS.replace(/[\]\\^-]/g, '\\$&');
const allowed = new RegExp(`^[A-Za-z\\d${escaped}]*$`);
const special = new RegExp(`[${escaped}]`);

export const PASSWORD_RULES = [
  { id: 'length', label: '8자 이상 16자 이하', test: (pw) => pw.length >= 8 && pw.length <= 16 },
  { id: 'mix', label: '영문, 숫자, 특수문자 중 두 가지 이상', test: (pw) => [/[A-Za-z]/, /\d/, special].filter((r) => r.test(pw)).length >= 2 },
  { id: 'repeat', label: '같은 글자를 세 번 연속 쓰지 않기', test: (pw) => pw.length > 0 && !/(.)\1\1/.test(pw) },
  { id: 'chars', label: '공백이나 한글 없이', test: (pw) => pw.length > 0 && allowed.test(pw) },
];

export function passwordValid(pw) {
  return PASSWORD_RULES.every((rule) => rule.test(pw));
}
