/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { DemosSection } from './components/DemosSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InstagramPage } from './components/InstagramPage';
import { MobileFloatingBar } from './components/MobileFloatingBar';
import { MyRequestSection } from './components/MyRequestSection';
import { PackagesSection } from './components/PackagesSection';
import { StandaloneServicesSection } from './components/StandaloneServicesSection';
import {
  AGENCY_CONFIG,
  type DemoCategory,
  type PackageId,
  type StandaloneServiceId,
} from './config/agencyConfig';
import {
  INITIAL_CUSTOMER_FORM,
  INITIAL_SELECTION_STATE,
  clearSelection,
  removeSelectedItem,
  selectPackage,
  toggleStandaloneService,
  upgradeToPresencaLocal,
  type CustomerFormData,
  type SelectionState,
} from './utils/pricing';

const STORAGE_SELECTION_KEY = 'agencia-prumo-selection-v1';
const STORAGE_CUSTOMER_KEY = 'agencia-prumo-customer-v1';
const HOME_DOCUMENT_TITLE = 'Agência Prumo — Do Google ao WhatsApp para negócios locais';

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function loadSavedSelection(): SelectionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_SELECTION_KEY);
    if (!raw) return INITIAL_SELECTION_STATE;
    const parsed = JSON.parse(raw) as Partial<SelectionState>;
    const validPackageIds = new Set(AGENCY_CONFIG.packages.map((p) => p.id));
    const validServiceIds = new Set(AGENCY_CONFIG.standaloneServices.map((s) => s.id));

    const selectedPackageId =
      parsed.selectedPackageId && validPackageIds.has(parsed.selectedPackageId)
        ? parsed.selectedPackageId
        : null;

    const selectedServiceIds = Array.isArray(parsed.selectedServiceIds)
      ? Array.from(
          new Set(
            parsed.selectedServiceIds.filter((id): id is StandaloneServiceId =>
              validServiceIds.has(id)
            )
          )
        )
      : [];

    if (selectedPackageId) {
      return selectPackage(
        { selectedPackageId: null, selectedServiceIds },
        selectedPackageId
      ).state;
    }

    return { selectedPackageId, selectedServiceIds };
  } catch {
    return INITIAL_SELECTION_STATE;
  }
}

function loadSavedCustomer(): CustomerFormData {
  try {
    const raw = window.localStorage.getItem(STORAGE_CUSTOMER_KEY);
    if (!raw) return INITIAL_CUSTOMER_FORM;
    const parsed = JSON.parse(raw) as Partial<CustomerFormData>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      company: typeof parsed.company === 'string' ? parsed.company : '',
      industry: typeof parsed.industry === 'string' ? parsed.industry : '',
      city: typeof parsed.city === 'string' ? parsed.city : '',
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return INITIAL_CUSTOMER_FORM;
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [activeDemoTab, setActiveDemoTab] = useState<DemoCategory>('restaurante');
  const [demoSteps, setDemoSteps] = useState<Record<DemoCategory, 'form' | 'preview'>>({
    restaurante: 'form',
    hotel: 'form',
    'lava-jato': 'form',
    marcenaria: 'form',
  });
  const [selection, setSelection] = useState<SelectionState>(loadSavedSelection);
  const [customer, setCustomer] = useState<CustomerFormData>(loadSavedCustomer);
  const [notice, setNotice] = useState<string | null>(null);

  const isInstagramRoute = pathname === '/instagram';

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = isInstagramRoute
      ? AGENCY_CONFIG.instagramBio.pageTitle
      : HOME_DOCUMENT_TITLE;
  }, [isInstagramRoute]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SELECTION_KEY, JSON.stringify(selection));
    } catch {
      // Ignore storage quota errors
    }
  }, [selection]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage quota errors
    }
  }, [customer]);

  const navigate = (to: string) => {
    const [rawPath, rawHash] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const nextUrl = rawHash ? `${nextPath}#${rawHash}` : nextPath;

    window.history.pushState({}, '', nextUrl);
    setPathname(nextPath);

    requestAnimationFrame(() => {
      if (rawHash) {
        const el = document.getElementById(rawHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  if (isInstagramRoute) {
    return <InstagramPage onNavigate={navigate} />;
  }

  const scrollToDemos = () => {
    const el = document.getElementById('demonstracoes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenDemos = () => {
    scrollToDemos();
  };

  const handleSelectDemoShortcut = (category: DemoCategory) => {
    setActiveDemoTab(category);
    setDemoSteps((prev) => ({ ...prev, [category]: 'form' }));
    requestAnimationFrame(() => {
      scrollToDemos();
    });
  };

  const handleDemoStepChange = (category: DemoCategory, step: 'form' | 'preview') => {
    setDemoSteps((prev) => ({ ...prev, [category]: step }));
  };

  const handleSelectPackage = (packageId: PackageId) => {
    const result = selectPackage(selection, packageId);
    setSelection(result.state);
    if (result.notice) {
      setNotice(result.notice);
    }
  };

  const handleToggleService = (serviceId: StandaloneServiceId) => {
    const result = toggleStandaloneService(selection, serviceId);
    setSelection(result.state);
    if (result.notice) {
      setNotice(result.notice);
    }
  };

  const handleRemoveItem = (kind: 'package' | 'service', id: string) => {
    setSelection((prev) => removeSelectedItem(prev, kind, id));
  };

  const handleUpgrade = () => {
    setSelection((prev) => upgradeToPresencaLocal(prev));
    setNotice('Seleção atualizada para Presença Local com economia de R$ 90,00.');
  };

  const handleClear = () => {
    setSelection(clearSelection());
    setNotice(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <Header />
      <main className="flex-1">
        <Hero
          onOpenDemos={handleOpenDemos}
          onSelectDemoShortcut={handleSelectDemoShortcut}
        />
        <DemosSection
          activeTab={activeDemoTab}
          onTabChange={setActiveDemoTab}
          steps={demoSteps}
          onStepChange={handleDemoStepChange}
        />
        <PackagesSection
          selectedPackageId={selection.selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
        <StandaloneServicesSection
          selection={selection}
          onToggleService={handleToggleService}
        />
        <MyRequestSection
          selection={selection}
          customer={customer}
          notice={notice}
          onDismissNotice={() => setNotice(null)}
          onCustomerChange={setCustomer}
          onRemoveItem={handleRemoveItem}
          onUpgradeToPresencaLocal={handleUpgrade}
          onClearSelection={handleClear}
        />
        <FaqSection />
      </main>
      <Footer />
      <MobileFloatingBar selection={selection} />
    </div>
  );
}
