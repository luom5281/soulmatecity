const STORAGE_KEY = 'soulmatecity:question-exposure:v1';
const MAX_AGE_MS = 60 * 24 * 60 * 60 * 1000;

interface ExposureItem {
  lastSeen: number;
  count: number;
}

type ExposureStore = Record<string, ExposureItem>;

function readStore(): ExposureStore {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}') as ExposureStore;
    if (!parsed || typeof parsed !== 'object') return {};
    const now = Date.now();
    return Object.fromEntries(Object.entries(parsed).filter(([, item]) => (
      item && Number.isFinite(item.lastSeen) && Number.isFinite(item.count) && now - item.lastSeen < MAX_AGE_MS
    )));
  } catch {
    return {};
  }
}

function writeStore(store: ExposureStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // 隐私模式或存储配额不可用时，重复题降权自动退化为仅当前回合生效。
  }
}

export function readRecentQuestionIds(): string[] {
  const items = Object.entries(readStore()).sort((a, b) => b[1].lastSeen - a[1].lastSeen);
  return items.flatMap(([id, item]) => Array.from({ length: Math.min(3, Math.max(1, Math.ceil(item.count / 2))) }, () => id));
}

export function rememberQuestionExposure(id: string): void {
  const store = readStore();
  const previous = store[id];
  store[id] = { lastSeen: Date.now(), count: Math.min(20, (previous?.count ?? 0) + 1) };
  const pruned = Object.fromEntries(Object.entries(store).sort((a, b) => b[1].lastSeen - a[1].lastSeen).slice(0, 320));
  writeStore(pruned);
}
