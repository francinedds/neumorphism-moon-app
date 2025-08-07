import { ThemeProvider } from './context/ThemeContext';
import Card from './components/Card';

function App() {
  return (
    <ThemeProvider>
      <main>
        <Card />
      </main>
    </ThemeProvider>
  );
}

export default App;
