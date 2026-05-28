import { useEffect, useCallback } from 'react';
import { useProjectStore } from '@/stores/projectStore';

export const useAutoSave = (interval: number = 30000) => {
  const { project, isDirty, saveProject } = useProjectStore();

  const save = useCallback(() => {
    if (isDirty && project) {
      saveProject();
      console.log('项目已自动保存');
    }
  }, [isDirty, project, saveProject]);

  useEffect(() => {
    const timer = setInterval(save, interval);
    return () => clearInterval(timer);
  }, [save, interval]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  return { save };
};
