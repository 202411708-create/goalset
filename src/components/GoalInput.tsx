import { useGoalStore } from '../store/useGoalStore'

const categories = [
  { id: 'study', label: '학업', icon: '📚' },
  { id: 'family', label: '가족', icon: '🏠' },
  { id: 'joy', label: '즐거움', icon: '✨' },
  { id: 'health', label: '건강', icon: '💪' },
  { id: 'friend', label: '친구', icon: '👥' },
  { id: 'hobby', label: '취미', icon: '🎨' },
]

export default function GoalInput() {
  const { bigGoal, setBigGoal, category, setCategory, setCurrentScreen } = useGoalStore()

  const handleNext = () => {
    if (bigGoal.trim()) {
      setCurrentScreen(1)
    }
  }

  return (
    <div className="min-h-screen bg-muji-bg flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-2xl font-normal text-muji-text mb-2">목표 만들기</h1>
          <p className="text-sm text-muji-gray">나만의 목표를 세워보세요</p>
        </div>

        <div className="bg-muji-card border border-muji-border p-8 mb-6">
          <label className="block text-sm text-muji-gray mb-4">
            당신에게 중요한 큰 목표 1가지를 적어주세요.
          </label>
          <input
            type="text"
            value={bigGoal}
            onChange={(e) => setBigGoal(e.target.value)}
            placeholder="예: 영어 실력 향상하기"
            className="w-full border-b border-muji-border bg-transparent py-3 text-muji-text placeholder-muji-gray/50 focus:outline-none focus:border-muji-text transition-colors"
          />
        </div>

        <div className="mb-8">
          <p className="text-sm text-muji-gray mb-4">카테고리 선택 (선택사항)</p>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`p-3 border text-sm transition-all ${
                  category === cat.id
                    ? 'border-muji-text bg-muji-light'
                    : 'border-muji-border bg-muji-card hover:border-muji-gray'
                }`}
              >
                <span className="block text-lg mb-1">{cat.icon}</span>
                <span className="text-muji-text">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleNext}
          disabled={!bigGoal.trim()}
          className={`w-full py-3 border text-sm transition-all ${
            bigGoal.trim()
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
