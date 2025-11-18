import { useState } from 'react'
import { useGoalStore } from '../store/useGoalStore'
import { isResultOriented, getActionSuggestion } from '../utils/validation'

export default function StepList() {
  const { bigGoal, steps, addStep, updateStep, removeStep, setCurrentScreen } = useGoalStore()
  const [warnings, setWarnings] = useState<Record<string, string>>({})

  const handleActionChange = (id: string, value: string) => {
    updateStep(id, 'action', value)

    if (isResultOriented(value)) {
      setWarnings(prev => ({
        ...prev,
        [id]: `결과가 아닌 '행동'을 입력하세요. ${getActionSuggestion(value)}`
      }))
    } else {
      setWarnings(prev => {
        const newWarnings = { ...prev }
        delete newWarnings[id]
        return newWarnings
      })
    }
  }

  const canProceed = steps.every(step => step.title.trim() && step.action.trim()) &&
                    Object.keys(warnings).length === 0

  const handleNext = () => {
    if (canProceed) {
      setCurrentScreen(2)
    }
  }

  return (
    <div className="min-h-screen bg-muji-bg p-6">
      <div className="max-w-lg mx-auto">
        <button
          onClick={() => setCurrentScreen(0)}
          className="text-sm text-muji-gray mb-6 hover:text-muji-text"
        >
          ← 이전
        </button>

        <div className="text-center mb-8">
          <h2 className="text-xl font-normal text-muji-text mb-2">단계 나누기</h2>
          <p className="text-sm text-muji-gray">"{bigGoal}"</p>
        </div>

        <p className="text-sm text-muji-gray mb-6">
          큰 목표를 3~5개의 작은 단계로 나눠보세요.
        </p>

        <div className="space-y-4 mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="bg-muji-card border border-muji-border p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muji-gray">단계 {index + 1}</span>
                {steps.length > 3 && (
                  <button
                    onClick={() => removeStep(step.id)}
                    className="text-xs text-muji-gray hover:text-muji-text"
                  >
                    삭제
                  </button>
                )}
              </div>

              <input
                type="text"
                value={step.title}
                onChange={(e) => updateStep(step.id, 'title', e.target.value)}
                placeholder="단계 제목"
                className="w-full border-b border-muji-border bg-transparent py-2 text-sm text-muji-text placeholder-muji-gray/50 focus:outline-none focus:border-muji-text mb-4"
              />

              <textarea
                value={step.action}
                onChange={(e) => handleActionChange(step.id, e.target.value)}
                placeholder="구체적인 행동을 적어주세요"
                rows={2}
                className="w-full border border-muji-border bg-transparent p-3 text-sm text-muji-text placeholder-muji-gray/50 focus:outline-none focus:border-muji-text resize-none"
              />

              {warnings[step.id] && (
                <p className="mt-2 text-xs text-red-500">{warnings[step.id]}</p>
              )}
            </div>
          ))}
        </div>

        {steps.length < 5 && (
          <button
            onClick={addStep}
            className="w-full py-3 border border-dashed border-muji-border text-sm text-muji-gray hover:border-muji-text hover:text-muji-text transition-colors mb-6"
          >
            + 단계 추가
          </button>
        )}

        <button
          onClick={handleNext}
          disabled={!canProceed}
          className={`w-full py-3 border text-sm transition-all ${
            canProceed
              ? 'border-muji-text text-muji-text hover:bg-muji-light'
              : 'border-muji-border text-muji-gray cursor-not-allowed'
          }`}
        >
          다음 단계로
        </button>
      </div>
    </div>
  )
}
