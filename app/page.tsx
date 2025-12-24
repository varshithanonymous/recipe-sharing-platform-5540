"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import Navigation from "@/components/ui/Navigation";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={ opacity: 0, y: 20 }
          animate={ opacity: 1, y: 0 }
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-bold mb-6 gradient-text">
            Recipe Sharing Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A high-end full-stack application with authentication, database integration, and premium UI/UX
          </p>
          
          {!session && (
            <div className="flex gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition shadow-lg"
              >
                Get Started
              </Link>
              <Link
                href="/login"
                className="bg-white text-gray-800 px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-100 transition shadow-lg"
              >
                Sign In
              </Link>
            </div>
          )}
          
          {session && (
            <Link
              href="/dashboard"
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition shadow-lg"
            >
              Go to Dashboard
            </Link>
          )}
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={ opacity: 0, y: 20 }
            animate={ opacity: 1, y: 0 }
            transition={ delay: 0.1 }
            className="glass rounded-2xl p-8 shadow-xl"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mb-4 text-white text-2xl">
              🔒
            </div>
            <h3 className="text-2xl font-semibold mb-3">Secure Authentication</h3>
            <p className="text-gray-600">
              Built-in authentication with NextAuth.js, supporting multiple providers and secure session management
            </p>
          </motion.div>
          
          <motion.div
            initial={ opacity: 0, y: 20 }
            animate={ opacity: 1, y: 0 }
            transition={ delay: 0.2 }
            className="glass rounded-2xl p-8 shadow-xl"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 text-white text-2xl">
              🗄️
            </div>
            <h3 className="text-2xl font-semibold mb-3">Database Integration</h3>
            <p className="text-gray-600">
              Powered by Supabase with PostgreSQL for reliable, scalable data storage and real-time capabilities
            </p>
          </motion.div>
          
          <motion.div
            initial={ opacity: 0, y: 20 }
            animate={ opacity: 1, y: 0 }
            transition={ delay: 0.3 }
            className="glass rounded-2xl p-8 shadow-xl"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center mb-4 text-white text-2xl">
              ✨
            </div>
            <h3 className="text-2xl font-semibold mb-3">Premium UI/UX</h3>
            <p className="text-gray-600">
              Modern design with glassmorphism, smooth animations, and responsive layouts for the best user experience
            </p>
          </motion.div>
        </div>
        
        <motion.div
          initial={ opacity: 0 }
          animate={ opacity: 1 }
          transition={ delay: 0.4 }
          className="glass rounded-2xl p-12 shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Research-Driven Development</h2>
          <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto">
            This application was built using autonomous AI-driven research and development, 
            combining the latest best practices in web development with insights specific to recipe sharing platform.
          </p>
        </motion.div>
      </main>
    </div>
  );
}