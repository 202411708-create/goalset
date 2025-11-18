import { useState } from 'react'
import { useGoalStore } from '../store/useGoalStore'
import { isResultOriented } from '../utils/validation'

const days = ['월', '화', '수', '목', '금', '토', '일']
const timeSlots = [
  { value: 'morning', label: '아침' },
  { value: 'afternoon', label: '점심' },
  { value: 'evening', label: '저녁' },
]

export default function WeeklyPlan() {
  const { weeklyPlan, updateDayPlan, setCurrentScreen } = useGoalStore()
  const [warnings, setWarnings] = useState<Record<number, string>>({})

  const handleActionChange = (index: number, value: string) => {
    updateDayPlan(index, 'action', value)

    if (isResultOriented(value)) {
      setWarnings(prev => ({
        ...prev,
        [index]: '행동 중심으로 작성해주세요'
      }))
    } else {
      setWarnings(prev => {
        const newWarnings = { ...prev }
        delete newWarnings[index]
        return newWarnings
      })
    }
  }

  const hasAnyPlan = weeklyPlan.some(day => day.action.trim())
  const hasWarnings = Object.keys(warnings).length > 0

  const handleNext = () => {
    if (hasAnyPlan && !hasWarnings) {
      setCurrentScreen(3)
    }
  }

  return (
    <div className="min-h-screen bg-muji-bg p-6">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => setCurrentScreen(1)}
          className="text-sm text-muji-gray mb-6 hover:text-muji-text"
        >
          ← 이전
        </button>

        <div className="text-center mb-8">
          <h2 className="text-xl font-normal text-muji-text mb-2">1주 계획</h2>
          <p className="text-sm text-muji-gray">각 날짜에 1가지 행동만 기입하세요</p>
        </div>

        <div className="bg-muji-card border border-muji-border overflow-hidden mb-6">
          <table className="w-full">
            <thead>
              <tr>
                {days.map((day) => (
                  <th key={day} className="py-3 text-xs font-normal text-muji-gray border-b border-muji-border">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {weeklyPlan.map((plan, index) => (
                  <td key={index} className="p-2 border-r border-muji-border last:border-r-0 align-top">
                    <textarea
                      value={plan.action}
                      onChange={(e) => handleActionChange(index, e.target.value)}
                      placeholder="행동"
                      rows={3}
                      className="w-full bg-transparent text-xs text-muji-text placeholder-muji-gray/50 focus:outline-none resize-none"
                    />
                    {warnings[index] && (
                      <p className="text-[10px] text-red-500 mt-1">{warnings[index]}</p>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                {weeklyPlan.map((plan, index) => (
                  <td key={index} className="p-2 border-t border-r border-muji-border last:border-r-0">
                    <div className="flex flex-col gap-1">
                      {timeSlots.map((slot) => (
                        <label key={slot.value} className="flex items-center gap-1 cursor-pointer">
                          <input
                            type="radio"
                            name={`time-${index}`}
                            value={slot.value}
                            checked={plan.timeSlot === slot.value}
                            onChange={(e) => updateDayPlan(index, 'timeSlot', e.target.value)}
                            className="w-2 h-2"
                          />
                          <span className="text-[10px] text-muji-gray">{slot.label}</span>
                        </label>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {hasAnyPlan && (
          <div className="bg-muji-light border border-muji-border p-4 mb-6">
            <p className="text-xs text-muji-gray mb-2">이번 주 계획 요약</p>
            <div className="text-sm text-muji-text">
              {weeklyPlan.map((plan, index) => (
                plan.action.trim() && (
                  <p key={index} className="mb-1">
                    <span className="text-muji-gray">{days[index]}:</span> {plan.action}
                    {plan.timeSlot && (
                      <span className="text-muji-gray text-xs ml-1">
                        ({timeSlots.find(t => t.value === plan.timeSlot)?.label})
                      </span>
                    )}
                  </p>
                )
              ))}
            </div>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={!hasAnyPlan || hasWarnings}
          className={`w-full py-3 border text-sm transition-all ${
            hasAnyPlan && !hasWarnings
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
