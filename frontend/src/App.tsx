import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AgentLayout from './components/AgentLayout';
import AccueilLayout from './components/AccueilLayout';
import CitoyenLayout from './components/CitoyenLayout';
import RequireRole, { ACCUEIL_ROLE } from './auth/RequireRole';
import { useSession } from './auth/useSession';
import AccueilCitoyen from './pages/citoyen/AccueilCitoyen';
import MonTicket from './pages/citoyen/MonTicket';
import Login from './pages/Login';
import Ecran from './pages/Ecran';
import NotFound from './pages/NotFound';

const Accueil = lazy(() => import('./pages/agent/Accueil'));
const Admin = lazy(() => import('./pages/agent/Admin'));
const Guichet = lazy(() => import('./pages/agent/Guichet'));
const Tableau = lazy(() => import('./pages/agent/Tableau'));

function RedirectionAgent() {
  const session = useSession();
  return <Navigate to={session ? ACCUEIL_ROLE[session.role] : '/connexion'} replace />;
}

function AgentPageLoading() {
  return (
    <div className="flex min-h-64 items-center justify-center" role="status" aria-live="polite">
      Chargement...
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<AgentPageLoading />}>
      <Routes>
        {/* Citoyen (public, mobile) */}
        <Route element={<AccueilLayout />}>
          <Route path="/" element={<AccueilCitoyen />} />
        </Route>
        <Route element={<CitoyenLayout />}>
          <Route path="/ticket/:id" element={<MonTicket />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Écran de la salle d'attente (public, plein écran) */}
        <Route path="/ecran" element={<Ecran />} />

        {/* Agents */}
        <Route path="/connexion" element={<Login />} />
        <Route path="/agent" element={<RedirectionAgent />} />
        <Route element={<AgentLayout />}>
          <Route element={<RequireRole roles={['GUICHET']} />}>
            <Route path="/agent/guichet" element={<Guichet />} />
          </Route>
          <Route element={<RequireRole roles={['ACCUEIL']} />}>
            <Route path="/agent/accueil" element={<Accueil />} />
          </Route>
          <Route element={<RequireRole roles={['RESPONSABLE']} />}>
            <Route path="/agent/tableau" element={<Tableau />} />
          </Route>
          <Route element={<RequireRole roles={['ADMIN']} />}>
            <Route path="/agent/admin" element={<Admin />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
