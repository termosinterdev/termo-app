import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { PageRoute } from './types';
import { STRAPI_URL } from './api';

const normalizeRoute = (rawRoute: string): string => {
  const clean = rawRoute.replace(/^#\/?/, '').replace(/^\//, '').trim();
  if (!clean || clean === 'home') return PageRoute.HOME;
  return `/${clean}`;
};

const getHashRoute = (): string => {
  if (typeof window === 'undefined') return PageRoute.HOME;
  return normalizeRoute(window.location.hash);
};

const pageTitles: Record<string, string> = {
  [PageRoute.HOME]: 'Termosinter | Metalurgia do Pó',
  [PageRoute.CATALOG]: 'Catálogo Técnico | Termosinter',
  [PageRoute.ABOUT]: 'A Empresa | Termosinter',
};

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>(getHashRoute);

  useEffect(() => {
    const handleHashChange = () => {
      const route = getHashRoute();
      if (route === PageRoute.ADMIN) {
        window.location.href = `${STRAPI_URL}/admin`;
        return;
      }
      setCurrentRoute(route);
    };

    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Atualizar título da aba conforme rota
  useEffect(() => {
    if (currentRoute.startsWith('/product/')) {
      document.title = 'Detalhe do Produto | Termosinter';
    } else {
      document.title = pageTitles[currentRoute] || 'Termosinter | Metalurgia do Pó';
    }
  }, [currentRoute]);

  const navigate = (route: string) => {
    const normalized = normalizeRoute(route);
    if (normalized === PageRoute.ADMIN) {
      window.location.href = `${STRAPI_URL}/admin`;
      return;
    }
    window.location.hash = normalized === PageRoute.HOME ? '/' : normalized;
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (currentRoute.startsWith('/product/')) {
      const productIdStr = currentRoute.slice('/product/'.length);
      if (productIdStr) {
        return <ProductDetail productId={productIdStr} navigate={navigate} />;
      }
    }

    if (currentRoute === PageRoute.CATALOG) {
      return <Catalog navigate={navigate} />;
    }
    if (currentRoute === PageRoute.ABOUT) {
      return <About navigate={navigate} />;
    }

    return <Home navigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-termo-dark bg-gray-50 selection:bg-termo-yellow selection:text-termo-dark">
      <Navbar currentRoute={currentRoute} navigate={navigate} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
};

export default App;
