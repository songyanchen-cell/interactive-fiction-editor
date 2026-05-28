import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const formatDate = (timestamp: number): string => {
  return format(timestamp, 'yyyy-MM-dd HH:mm', { locale: zhCN });
};

export const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  
  if (diff < minute) {
    return '刚刚';
  } else if (diff < hour) {
    return `${Math.floor(diff / minute)}分钟前`;
  } else if (diff < day) {
    return `${Math.floor(diff / hour)}小时前`;
  } else {
    return format(timestamp, 'MM-dd', { locale: zhCN });
  }
};

export const downloadFile = (content: string, filename: string, type: string = 'text/plain'): void => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const readFileAsText = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = reject;
    reader.readAsText(file);
  });
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const generateId = (): string => {
  return `${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 9)}`;
};

export const debounce = <T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

export const throttle = <T extends (...args: unknown[]) => void>(
  fn: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const getNodeTypeColor = (type: string): string => {
  const colors: Record<string, string> = {
    start: '#10b981',
    scene: '#3b82f6',
    choice: '#f59e0b',
    condition: '#8b5cf6',
    end: '#ef4444',
  };
  return colors[type] || '#6b7280';
};

export const getNodeTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    start: '开始',
    scene: '场景',
    choice: '选择',
    condition: '条件',
    end: '结局',
  };
  return labels[type] || type;
};

export const getMaterialTypeIcon = (type: string): string => {
  const icons: Record<string, string> = {
    character: '👤',
    item: '📦',
    location: '📍',
    note: '📝',
  };
  return icons[type] || '📄';
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

export const countWords = (text: string): number => {
  return text.trim().split(/\s+/).filter(Boolean).length;
};

export const countChinese = (text: string): number => {
  const chinese = text.match(/[\u4e00-\u9fa5]/g);
  return chinese ? chinese.length : 0;
};
