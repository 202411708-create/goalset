import { useGoalStore } from './store/useGoalStore'
import GoalInput from './components/GoalInput'
import StepList from './components/StepList'
import WeeklyPlan from './components/WeeklyPlan'
import Checklist from './components/Checklist'
import Summary from './components/Summary'

function App() {
  const { currentScreen } = useGoalStore()

  const screens = [
    <GoalInput key="goal" />,
    <StepList key="steps" />,
    <WeeklyPlan key="weekly" />,
    <Checklist key="checklist" />,
    <Summary key="summary" />,
  ]

  return screens[currentScreen] || <GoalInput />
}

export default App
