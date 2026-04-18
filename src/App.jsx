import { useTranslation } from 'react-i18next';
import { useAnalysis } from './hooks/useAnalysis';
import ArgumentForm from './components/ArgumentForm';
import ResultPanel from './components/ResultPanel';
import LoadingState from './components/LoadingState';
import ErrorBanner from './components/ErrorBanner';
import LanguageSwitcher from './components/LanguageSwitcher';

function App() {
  const { t } = useTranslation();
  const { state, submit } = useAnalysis();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-amber-400 tracking-tight">
              {t('app.title')}
            </h1>
            <p className="text-xs text-slate-500">{t('app.tagline')}</p>
          </div>
          <LanguageSwitcher />
        </div>
      </header>

      {/* Main */}
      <main className="px-6 py-10">
        <ArgumentForm
          onSubmit={submit}
          isLoading={state.status === 'loading'}
        />

        {state.status === 'loading' && <LoadingState />}
        {state.status === 'error'   && <ErrorBanner error={state.error} />}
        {state.status === 'success' && <ResultPanel result={state.result} />}
      </main>
    </div>
  );
}

export default App;
