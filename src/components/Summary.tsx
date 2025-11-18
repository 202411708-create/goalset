import { useGoalStore } from '../store/useGoalStore'

const days = ['월', '화', '수', '목', '금', '토', '일']
const timeSlotLabels: Record<string, string> = {
  morning: '아침',
  afternoon: '점심',
  evening: '저녁',
}

const checklistLabels = {
  when: '언제 할 것인가',
  where: '어디서 할 것인가',
  materials: '필요한 준비물',
  obstacles: '방해 요인 대처법',
}

export default function Summary() {
  const { bigGoal, category, steps, weeklyPlan, checklist, setCurrentScreen, resetAll } = useGoalStore()

  const categoryLabels: Record<string, string> = {
    study: '학업',
    family: '가족',
    joy: '즐거움',
    health: '건강',
    friend: '친구',
    hobby: '취미',
  }

  const checkedItems = Object.entries(checklist)
    .filter(([, value]) => value)
    .map(([key]) => checklistLabels[key as keyof typeof checklistLabels])

  const handleReset = () => {
    resetAll()
  }

  return (
    <div className="min-h-screen bg-muji-bg p-6">
      <div className="max-w-lg mx-auto">
        <button
          onClick={() => setCurrentScreen(3)}
          className="text-sm text-muji-gray mb-6 hover:text-muji-text"
        >
          ← 이전
        </button>

        <div className="text-center mb-8">
          <h2 className="text-xl font-normal text-muji-text mb-2">최종 요약</h2>
          <p className="text-sm text-muji-gray">나의 목표 계획</p>
        </div>

        <div className="bg-white border border-muji-border p-6 mb-6">
          {/* 큰 목표 */}
          <section className="mb-6 pb-6 border-b border-muji-border">
            <h3 className="text-xs text-muji-gray mb-2">큰 목표</h3>
            <p className="text-lg font-medium text-muji-text">{bigGoal}</p>
            {category && (
              <span className="inline-block mt-2 text-xs text-muji-gray border border-muji-border px-2 py-1">
                {categoryLabels[category]}
              </span>
            )}
          </section>

          {/* 작은 단계 */}
          <section className="mb-6 pb-6 border-b border-muji-border">
            <h3 className="text-xs text-muji-gray mb-3">작은 단계</h3>
            <div className="space-y-3">
              {steps.map((step, index) => (
                <div key={step.id} className="pl-4 border-l-2 border-muji-border">
                  <p className="text-sm font-medium text-muji-text">
                    {index + 1}. {step.title}
                  </p>
                  <p className="text-xs text-muji-gray mt-1">{step.action}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 1주 계획 */}
          <section className="mb-6 pb-6 border-b border-muji-border">
            <h3 className="text-xs text-muji-gray mb-3">1주 계획</h3>
            <div className="space-y-2">
              {weeklyPlan.map((plan, index) => (
                plan.action.trim() && (
                  <div key={index} className="flex gap-3 text-sm">
                    <span className="text-muji-gray w-6">{days[index]}</span>
                    <span className="text-muji-text flex-1">{plan.action}</span>
                    {plan.timeSlot && (
                      <span className="text-xs text-muji-gray">
                        {timeSlotLabels[plan.timeSlot]}
                      </span>
                    )}
                  </div>
                )
              ))}
            </div>
          </section>

          {/* 체크리스트 */}
          {checkedItems.length > 0 && (
            <section>
              <h3 className="text-xs text-muji-gray mb-3">실행 조건</h3>
              <div className="flex flex-wrap gap-2">
                {checkedItems.map((item) => (
                  <span
                    key={item}
                    className="text-xs text-muji-text border border-muji-border px-2 py-1"
                  >
                    ✓ {item}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleReset}
            className="flex-1 py-3 border border-muji-border text-sm text-muji-gray hover:border-muji-text hover:text-muji-text transition-all"
          >
            다시 작성하기
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 py-3 border border-muji-text text-sm text-muji-text hover:bg-muji-light transition-all"
          >
            계획 시작하기
          </button>
        </div>
      </div>
    </div>
  )
}
