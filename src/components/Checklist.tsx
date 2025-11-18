import { useGoalStore } from '../store/useGoalStore'

const checklistItems = [
  { key: 'when' as const, label: '언제 할 것인가' },
  { key: 'where' as const, label: '어디서 할 것인가' },
  { key: 'materials' as const, label: '필요한 준비물' },
  { key: 'obstacles' as const, label: '방해 요인 대처법' },
]

export default function Checklist() {
  const { checklist, toggleChecklist, setCurrentScreen } = useGoalStore()

  return (
    <div className="min-h-screen bg-muji-bg p-6">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => setCurrentScreen(2)}
          className="text-sm text-muji-gray mb-6 hover:text-muji-text"
        >
          ← 이전
        </button>

        <div className="text-center mb-8">
          <h2 className="text-xl font-normal text-muji-text mb-2">실행 조건 체크</h2>
          <p className="text-sm text-muji-gray">실행 가능성을 높이는 체크리스트</p>
        </div>

        <div className="bg-muji-card border border-muji-border p-6 mb-6">
          <div className="space-y-4">
            {checklistItems.map((item) => (
              <label
                key={item.key}
                className="flex items-center gap-4 cursor-pointer group"
              >
                <div
                  className={`w-5 h-5 border flex items-center justify-center transition-all ${
                    checklist[item.key]
                      ? 'border-muji-text'
                      : 'border-muji-border group-hover:border-muji-gray'
                  }`}
                >
                  {checklist[item.key] && (
                    <svg className="w-3 h-3 text-muji-text" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={checklist[item.key]}
                  onChange={() => toggleChecklist(item.key)}
                  className="sr-only"
                />
                <span className={`text-sm transition-all ${
                  checklist[item.key] ? 'text-muji-text' : 'text-muji-gray'
                }`}>
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <p className="text-xs text-muji-gray text-center mb-6">
          체크한 항목은 최종 요약에 반영됩니다
        </p>

        <button
          onClick={() => setCurrentScreen(4)}
          className="w-full py-3 border border-muji-text text-sm text-muji-text hover:bg-muji-light transition-all"
        >
          최종 요약 보기
        </button>
      </div>
    </div>
  )
}
