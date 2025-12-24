"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/ui/Navigation";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={ opacity: 0, y: 20 }
          animate={ opacity: 1, y: 0 }
        >
          <h1 className="text-4xl font-bold mb-8">About Recipe Sharing Platform</h1>
          
          <div className="glass rounded-xl p-8 mb-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Research Overview</h2>
            <p className="text-gray-700 mb-6">
              This application was built using autonomous AI-driven research and development. 
              Our analysis covers multiple aspects including current trends, best practices, and future opportunities.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">Research Areas</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Core Concepts & Fundamentals</li>
                  <li>• Current Trends & Developments</li>
                  <li>• Best Practices & Standards</li>
                  <li>• Real-World Examples</li>
                  <li>• Market Landscape</li>
                  <li>• Future Opportunities</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">Technology Stack</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Next.js 14 with App Router</li>
                  <li>• NextAuth.js for Authentication</li>
                  <li>• Supabase & PostgreSQL</li>
                  <li>• Tailwind CSS & Framer Motion</li>
                  <li>• TypeScript for Type Safety</li>
                  <li>• Deployed on Vercel</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="glass rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Secure authentication with email/password and optional OAuth providers</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Protected routes and middleware for secure access control</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Database integration with Supabase for reliable data storage</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Premium UI with glassmorphism effects and smooth animations</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Fully responsive design optimized for all devices</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Automatic deployment to Vercel with environment variables</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </main>
    </div>
  );
}