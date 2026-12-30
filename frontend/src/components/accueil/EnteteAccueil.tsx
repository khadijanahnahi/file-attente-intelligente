import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LogoComplet } from '../LogoComplet';
import { changerLangue, type Langue } from '../../i18n';

/** Barre du haut de l'accueil : collante, vitrée, avec liens d'ancre et sélecteur de langue en deux segments. */
export default function EnteteAccueil() {
  const { t, i18n } = useTranslation();
  const langue = i18n.language === 'ar' ? 'ar' : 'fr';

  const segment = (l: Langue, texte: string) => (
    <button
      type="button"
      lang={l}
      onClick={() => changerLangue(l)}
      aria-pressed={langue === l}
      aria-label={l === 'ar' ? 'العربية' : 'Français'}
      className={`min-h-9 min-w-11 rounded-full px-3 text-sm font-bold transition-colors ${
        langue === l ? 'bg-majorelle text-white shadow-sm' : 'text-ink hover:bg-ink/5'
      }`}
    >
      {texte}
    </button>
  );

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 py-5">
      <Link to="/" className="group flex min-w-0 items-center gap-3 text-ink">
        <LogoComplet className="h-16 w-auto sm:h-20" alt="" />
        <span className="text-xl font-extrabold sm:text-2xl">{t('app.nom')}</span>
      </Link>

      <div className="flex shrink-0 items-center gap-2">
        <Link
          to="/agent"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-majorelle"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <span className="hidden sm:inline">{t('connexion.espaceAgent')}</span>
        </Link>
        <div role="group" aria-label={t('langue.changer')} className="flex items-center gap-0.5 rounded-full border border-line bg-white p-1">
          {segment('fr', 'FR')}
          {segment('ar', 'عربي')}
        </div>
      </div>
    </header>
  );
}
