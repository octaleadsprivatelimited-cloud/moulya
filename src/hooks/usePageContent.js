import { useEffect, useState } from 'react';
import { DEFAULT_PAGES_CONTENT, getPagesContent } from '../services/firestoreService';

export function usePageContent(pageKey) {
  const [content, setContent] = useState(DEFAULT_PAGES_CONTENT[pageKey] || {});

  useEffect(() => {
    let active = true;
    getPagesContent()
      .then((all) => {
        if (active && all[pageKey]) {
          setContent(all[pageKey]);
        }
      })
      .catch(() => {
        // fallback to default
      });
    return () => {
      active = false;
    };
  }, [pageKey]);

  return content;
}
