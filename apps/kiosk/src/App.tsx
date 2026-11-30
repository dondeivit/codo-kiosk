import { Logo } from './components/Logo';

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface">
      <Logo />
      <h1 className="text-7xl text-ink">codo</h1>
      <p className="text-5xl text-accent">café & doughs</p>
    </main>
  );
}

export default App;
