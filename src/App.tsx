// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import Resume from './pages/Resume';
import Work from './pages/Work';

function App() {
    return (
        <div className="min-h-screen bg-dark-900 text-white">
            <Navbar />
            <main className="relative z-10">
                <AnimatePresence mode="wait">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/resume" element={<Resume />} />
                        <Route path="/work" element={<Work />} />
                    </Routes>
                </AnimatePresence>
            </main>
        </div>
    );
}

export default App;