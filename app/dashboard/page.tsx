"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { motion } from "framer-motion";
import Navigation from "@/components/ui/Navigation";

export default function Dashboard() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={ opacity: 0, y: 20 }
          animate={ opacity: 1, y: 0 }
        >
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {session.user?.name}!
          </h1>
          <p className="text-gray-600 mb-8">{session.user?.email}</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-2">Profile</h3>
              <p className="text-gray-600 text-sm">
                Manage your account settings and preferences
              </p>
            </div>
            
            <div className="glass rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-2">Activity</h3>
              <p className="text-gray-600 text-sm">
                View your recent activity and history
              </p>
            </div>
            
            <div className="glass rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-2">Settings</h3>
              <p className="text-gray-600 text-sm">
                Configure your application preferences
              </p>
            </div>
          </div>
          
          <div className="mt-8 glass rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-4">About Recipe Sharing Platform</h2>
            <p className="text-gray-700">
              This dashboard is part of a high-end full-stack application focused on recipe sharing platform. 
              The application features secure authentication, database integration, and a premium user experience.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}