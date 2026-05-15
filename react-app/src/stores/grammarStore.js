import { create } from 'zustand'

const useGrammarStore = create((set) => ({
  grammars: [
    {
      id: 1,
      name: 'Arithmetic Expressions',
      rules: 'E -> E + T | T\nT -> T * F | F\nF -> ( E ) | id',
      cnf: null,
      stats: { rules: 6, terminals: 4, nonTerminals: 3 },
    },
  ],
  currentGrammar: null,
  setCurrentGrammar: (grammar) => set({ currentGrammar: grammar }),
  addGrammar: (grammar) => set((state) => ({ grammars: [...state.grammars, grammar] })),
  updateGrammar: (id, updates) => set((state) => ({
    grammars: state.grammars.map(g => g.id === id ? { ...g, ...updates } : g)
  })),
}))

export default useGrammarStore