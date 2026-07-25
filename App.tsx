import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { WorkspacePage } from './pages/WorkspacePage';
import { HistoryPage } from './pages/HistoryPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-body transition-colors relative overflow-x-hidden">
        {/* Ambient Frosted Glass Background Orbs */}
        <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-indigo-400/15 dark:bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none -z-0" />
        <div className="fixed top-1/2 -right-20 w-[450px] h-[450px] bg-purple-400/10 dark:bg-purple-600/15 rounded-full blur-[100px] pointer-events-none -z-0" />
        <div className="fixed -bottom-20 left-10 w-[400px] h-[400px] bg-sky-400/10 dark:bg-sky-600/10 rounded-full blur-[110px] pointer-events-none -z-0" />

        <Navbar />
        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/workspace" element={<WorkspacePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
