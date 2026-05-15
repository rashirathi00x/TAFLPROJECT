import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Layout } from './layouts/Layout'
import { Skeleton } from './components/ui/Skeleton'
import { pageVariants, pageTransition } from './utils/animations'

const Dashboard = lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })))

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={
          <motion.div
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="space-y-6"
          >
            <Skeleton className="h-12 w-64" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-64" />
              ))}
            </div>
          </motion.div>
        }>
          <Routes>
            <Route path="/" element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Dashboard />
              </motion.div>
            } />
            <Route path="/cnf" element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                className="space-y-6"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">📝</span>
                  <h1 className="text-3xl font-bold">CNF Converter</h1>
                </div>
                <div className="glass p-6 rounded-lg">
                  <p>CNF Converter interface coming soon...</p>
                </div>
              </motion.div>
            } />
            <Route path="/cyk" element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                className="space-y-6"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">🔍</span>
                  <h1 className="text-3xl font-bold">CYK Parser</h1>
                </div>
                <div className="glass p-6 rounded-lg">
                  <p>CYK Parser interface coming soon...</p>
                </div>
              </motion.div>
            } />
            <Route path="/stats" element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                className="space-y-6"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">📊</span>
                  <h1 className="text-3xl font-bold">Grammar Statistics</h1>
                </div>
                <div className="glass p-6 rounded-lg">
                  <p>Statistics dashboard coming soon...</p>
                </div>
              </motion.div>
            } />
            <Route path="/editor" element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                className="space-y-6"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">✏️</span>
                  <h1 className="text-3xl font-bold">Grammar Editor</h1>
                </div>
                <div className="glass p-6 rounded-lg">
                  <p>Grammar editor coming soon...</p>
                </div>
              </motion.div>
            } />
            <Route path="/visualizer" element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                className="space-y-6"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">🎨</span>
                  <h1 className="text-3xl font-bold">Parse Tree Visualizer</h1>
                </div>
                <div className="glass p-6 rounded-lg">
                  <p>Visualizer coming soon...</p>
                </div>
              </motion.div>
            } />
            <Route path="/settings" element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                className="space-y-6"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">⚙️</span>
                  <h1 className="text-3xl font-bold">Settings</h1>
                </div>
                <div className="glass p-6 rounded-lg">
                  <p>Settings panel coming soon...</p>
                </div>
              </motion.div>
            } />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  )
}

export default App