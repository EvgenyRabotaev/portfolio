import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ConceptDock, ConceptId } from './components/ConceptDock';
import { OrbitConcept } from './concepts/OrbitConcept';
import { StudioConcept } from './concepts/StudioConcept';
import { BentoConcept } from './concepts/BentoConcept';

const getInitialConcept = (): ConceptId => {
  const params = new URLSearchParams(window.location.search);
  const c = params.get('concept');
  if (c === 'orbit' || c === 'studio' || c === 'bento') return c;
  return 'orbit';
};

export const App: React.FC = () => {
  const [concept, setConcept] = useState<ConceptId>(getInitialConcept);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const url = new URL(window.location.href);
    url.searchParams.set('concept', concept);
    window.history.replaceState({}, '', url.toString());
  }, [concept]);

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
          {concept === 'orbit' && <OrbitConcept />}
          {concept === 'studio' && <StudioConcept />}
          {concept === 'bento' && <BentoConcept />}
        </motion.main>
      </AnimatePresence>

      <ConceptDock active={concept} onChange={setConcept} />
    </>
  );
};

export default App;
