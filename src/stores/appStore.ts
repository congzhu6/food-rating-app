import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AnalysisResult, ScanHistoryItem, UserSettings } from '../types';

interface AppState {
  // 用户设置
  settings: UserSettings;
  setSettings: (settings: Partial<UserSettings>) => void;
  
  // 扫描历史
  history: ScanHistoryItem[];
  addToHistory: (result: AnalysisResult) => void;
  removeFromHistory: (id: string) => void;
  toggleFavorite: (id: string) => void;
  clearHistory: () => void;
  
  // 当前分析结果
  currentResult: AnalysisResult | null;
  setCurrentResult: (result: AnalysisResult | null) => void;
  
  // 加载状态
  isAnalyzing: boolean;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  
  // 错误信息
  error: string | null;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // 初始设置
      settings: {
        hasAcceptedTerms: false,
        useCloudAnalysis: false,
      },
      setSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
      
      // 历史记录
      history: [],
      addToHistory: (result) =>
        set((state) => ({
          history: [
            { id: result.id, result, isFavorite: false },
            ...state.history.filter((item) => item.id !== result.id),
          ].slice(0, 100), // 最多保存100条
        })),
      removeFromHistory: (id) =>
        set((state) => ({
          history: state.history.filter((item) => item.id !== id),
        })),
      toggleFavorite: (id) =>
        set((state) => ({
          history: state.history.map((item) =>
            item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
          ),
        })),
      clearHistory: () => set({ history: [] }),
      
      // 当前结果
      currentResult: null,
      setCurrentResult: (result) => set({ currentResult: result }),
      
      // 加载状态
      isAnalyzing: false,
      setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
      
      // 错误处理
      error: null,
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'food-rating-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        settings: state.settings,
        history: state.history,
      }),
    }
  )
);
