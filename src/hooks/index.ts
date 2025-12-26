// // src/hooks/index.ts
// import { useDispatch, useSelector, useStore } from 'react-redux';
// import type { TypedUseSelectorHook } from 'react-redux';
// import type { RootState, AppDispatch } from '../main'; // Import der Typen aus main.tsx

// // Nutze die typisierten Hooks in deiner gesamten App anstelle von plain 'useDispatch' und 'useSelector'
// export const useAppDispatch: () => AppDispatch = useDispatch;
// export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
// export const useAppStore = useStore.withTypes<RootState>();