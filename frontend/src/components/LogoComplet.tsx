import { useTranslation } from 'react-i18next';

export function LogoComplet({ className = 'w-64', alt }: { className?: string; alt?: string }) {
  const { t } = useTranslation();

  return <img src="/logo-marque.png" alt={alt ?? t('app.nom')} className={className} />
}
