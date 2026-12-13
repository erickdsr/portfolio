import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home';

const ProjectDetails = lazy(() => import('../pages/ProjectDetails'));

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={
          <Suspense fallback={<main className="section route-loading" role="status">Carregando projeto…</main>}>
            <ProjectDetails />
          </Suspense>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default AppRouter;
