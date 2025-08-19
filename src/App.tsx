import { Dashboard } from './components/Dashboard';
import { ThemeProvider as Theme } from './hooks/useTheme';
import './App.css';

function App() {
  return (
    <Theme>
      <Dashboard />
    </Theme>
  );
}

export default App;
