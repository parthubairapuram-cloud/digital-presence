import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, ArrowLeft, Home } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const NotFound = () => {
  return (
    <div className="relative z-10 w-full min-h-screen flex items-center justify-center pt-28 pb-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 px-6">
      {/* Visual background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-gradient-to-tr from-primary-500/20 to-secondary-500/20 rounded-full blur-[80px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-md w-full text-center"
      >
        <GlassCard className="p-8 md:p-10 bg-white/70 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 shadow-2xl flex flex-col items-center">
          {/* Animated lost-direction icon wrapper */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 rounded-2xl bg-primary-500/10 text-primary-500 border border-primary-500/20 flex items-center justify-center mb-6 shadow-glow-primary shrink-0"
          >
            <Compass size={32} />
          </motion.div>

          <h1 className="text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">404</h1>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-3 font-outfit">Page Not Found</h2>
          
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-3 leading-relaxed max-w-xs">
            The resource you are looking for has either been moved, updated, or does not exist on this digital pipeline.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-8 w-full">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 btn-primary py-2.5 px-4 text-xs font-semibold shadow-glow-primary w-full"
            >
              <Home size={14} /> Back Home
            </Link>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all active:scale-98 w-full"
            >
              <ArrowLeft size={14} /> Contact Support
            </Link>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default NotFound;
