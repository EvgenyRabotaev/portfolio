import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ConceptDock, ConceptId } from './components/ConceptDock';
import { OrbitConcept } from './concepts/OrbitConcept';
import { StudioConcept } from './concepts/StudioConcept';
import { BentoConcept } from './concepts/BentoConcept';
import { CaseId } from './cases/CaseHeader';
import { ClinicCase } from './cases/ClinicCase';
import { StoreCase } from './cases/StoreCase';
import { AiEngineCase } from './cases/AiEngineCase';

const getInitialConcept = (): ConceptId => {
  const params = new URLSearchParams(window.location.search);
  const c = params.get('concept');
  if (c === 'orbit' || c === 'studio' || c === 'bento') return c;
  return 'orbit';
};

const parseCaseFromHash = (): CaseId | null => {
  const hash = window.location.hash;
  if (hash === '#/case/clinic') return 'clinic';
  if (hash === '#/case/store') return 'store';
  if (hash === '#/case/ai') return 'ai';
  return null;
};

export const App: React.FC = () => {
  const [concept, setConcept] = useState<ConceptId>(getInitialConcept);
  const [activeCase, setActiveCase] = useState<CaseId | null>(parseCaseFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setActiveCase(parseCaseFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (activeCase) return;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const url = new URL(window.location.href);
    url.searchParams.set('concept', concept);
    window.history.replaceState({}, '', url.toString());
  }, [concept, activeCase]);

  const openCase = (id: CaseId) => {
    window.location.hash = '#/case/' + id;
    setActiveCase(id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const closeCase = () => {
    window.history.pushState('', document.title, window.location.pathname + window.location.search);
    setActiveCase(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (activeCase) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCase}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeCase === 'clinic' && <ClinicCase onBack={closeCase} onSelectCase={openCase} />}
          {activeCase === 'store' && <StoreCase onBack={closeCase} onSelectCase={openCase} />}
          {activeCase === 'ai' && <AiEngineCase onBack={closeCase} onSelectCase={openCase} />}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.main
          key={concept}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          {concept === 'orbit' && <OrbitConcept onOpenCase={openCase} />}
          {concept === 'studio' && <StudioConcept onOpenCase={openCase} />}
          {concept === 'bento' && <BentoConcept onOpenCase={openCase} />}
        </motion.main>
      </AnimatePresence>

      <ConceptDock active={concept} onChange={setConcept} />
    </>
  );
};

export default App;
