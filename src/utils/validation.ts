// 결과 중심 표현 감지 함수
const resultOrientedPatterns = [
  /올리기$/,
  /높이기$/,
  /되기$/,
  /해지기$/,
  /만들기$/,
  /얻기$/,
  /받기$/,
  /성공$/,
  /달성$/,
  /완성$/,
  /향상$/,
  /개선$/,
  /성적.*올/,
  /건강.*해지/,
  /부자.*되/,
  /합격/,
  /1등/,
  /100점/,
]

export const isResultOriented = (text: string): boolean => {
  const trimmed = text.trim()
  if (!trimmed) return false

  return resultOrientedPatterns.some(pattern => pattern.test(trimmed))
}

export const getActionSuggestion = (text: string): string => {
  if (text.includes('성적') || text.includes('점수')) {
    return '예: "매일 수학 문제 5개 풀기"'
  }
  if (text.includes('건강')) {
    return '예: "매일 30분 걷기"'
  }
  if (text.includes('영어') || text.includes('단어')) {
    return '예: "매일 영어 단어 10개 암기하기"'
  }
  return '예: "매일 책 10페이지 읽기"'
}
