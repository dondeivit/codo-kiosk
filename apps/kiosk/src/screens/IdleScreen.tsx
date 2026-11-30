import { Logo } from '../components/Logo';
import { PillButton } from '../components/PillButton';

export function IdleScreen() {
  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <img
        src="/slides/iced-latte.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/20" />
      <header className="absolute inset-x-0 top-0 flex items-center justify-between bg-ink/80 px-8 py-4 text-surface backdrop-blur-md">
        <Logo />
        <span>Formas de pago · Idioma</span>
      </header>

      <div className="absolute inset-x-0 bottom-20 flex justify-center">
        <PillButton variant="glass" onClick={() => console.log('iniciar')}>
          Iniciar
        </PillButton>
      </div>
    </main>
  );
}
