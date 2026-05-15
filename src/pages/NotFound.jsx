import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <section className="min-h-[100svh] flex items-center justify-center pt-24 pb-12 px-6 md:px-12 relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
            {/* Background subtle gradient */}
            <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-gradient-to-br from-gray-100 dark:from-gray-900 to-transparent rounded-full blur-[100px] opacity-70 pointer-events-none transition-colors duration-300 will-change-transform" />
            
            <div className="max-w-2xl w-full flex flex-col items-center text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <motion.h1 
                        className="text-[8rem] md:text-[12rem] font-bold tracking-tighter leading-none text-gray-900 dark:text-white mb-4"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
                    >
                        404
                    </motion.h1>
                    
                    {/* Decorative elements around 404 */}
                    <motion.div 
                        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="absolute top-10 -left-12 w-16 h-16 bg-gray-100 dark:bg-gray-900 rounded-full blur-xl opacity-60 z-[-1]"
                    />
                    <motion.div 
                        animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-10 -right-12 w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full blur-2xl opacity-50 z-[-1]"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col items-center gap-6"
                >
                    <div className="inline-flex py-1.5 px-3 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-300 tracking-wide uppercase">
                        Page Not Found
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Oops! You seem to be lost.
                    </h2>
                    
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md font-light">
                        The page you're looking for doesn't exist or has been moved to another universe.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
                        <button 
                            onClick={() => navigate(-1)}
                            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white dark:bg-gray-950 text-gray-900 dark:text-white border-2 border-gray-100 dark:border-gray-800 rounded-full font-medium hover:border-gray-200 dark:hover:border-gray-700 transition-all hover:bg-gray-50 dark:hover:bg-gray-900 w-full sm:w-auto"
                        >
                            <ArrowLeft size={18} />
                            Go Back
                        </button>
                        
                        <NavLink 
                            to="/" 
                            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium hover:bg-black dark:hover:bg-gray-200 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto"
                        >
                            <Home size={18} />
                            Back to Home
                        </NavLink>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}