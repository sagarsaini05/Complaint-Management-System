"use client";

import React from "react";
import { useComplaints } from "@/lib/hooks/useComplaints";
import { useComplaintStore } from "@/lib/store/complaintStore";
import { StatsCard } from "./StatsCard";
import { 
  BarChart3, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  TrendingUp,
  Building,
  UserCheck
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CATEGORIES } from "@/lib/utils/constants";
import { motion } from "framer-motion";

export const DirectorDashboard = () => {
  const { complaints, isLoading } = useComplaintStore();
  const [isMounted, setIsMounted] = React.useState(false);
  
  useComplaints();

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Data Aggregation
  const dataByCategory = CATEGORIES.map(cat => ({
    name: cat,
    value: complaints.filter(c => c.category === cat).length
  })).filter(d => d.value > 0);

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === "pending").length,
    resolved: complaints.filter(c => c.status === "solved").length,
    highPriority: complaints.filter(c => c.priority === "high").length,
  };

  const COLORS = ['#1B3A6B', '#FFD700', '#00B4D8', '#2D6A4F', '#A4161A'];

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-heading text-dseu-primary">University Analytics</h1>
          <p className="text-gray-500 mt-1">Real-time overview of college grievances and resolution trends</p>
        </div>
        <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <Calendar size={18} className="text-dseu-primary" />
          <span className="text-sm font-bold text-dseu-primary">Academic Year 2024-25</span>
        </div>
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="All Grievances" value={stats.total} icon={BarChart3} color="bg-blue-500" />
        <StatsCard title="In Progress" value={stats.pending} icon={Clock} color="bg-yellow-500" delay={0.1} />
        <StatsCard title="Success Rate" value={stats.total > 0 ? Math.round((stats.resolved/stats.total)*100) : 0} icon={CheckCircle} color="bg-green-500" delay={0.2} />
        <StatsCard title="Critical (High)" value={stats.highPriority} icon={AlertCircle} color="bg-red-500" delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-bold text-dseu-primary">Complaints by Category</h3>
              <p className="text-gray-400 text-sm">Quantifying issues across departments</p>
            </div>
            <div className="p-3 bg-dseu-light rounded-2xl text-dseu-primary">
              <TrendingUp size={24} />
            </div>
          </div>

          <div className="h-[350px] w-full">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataByCategory}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }} 
                    dy={10}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                    {dataByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
            {!isMounted && (
              <div className="h-full w-full flex items-center justify-center bg-gray-50 rounded-2xl animate-pulse">
                <p className="text-gray-400 text-sm">Loading visual data...</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Info Cards */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-dseu-primary rounded-3xl p-8 text-white shadow-xl flex flex-col justify-between h-48"
          >
            <div className="flex justify-between items-start">
              <Building size={32} className="text-dseu-secondary" />
              <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold">Active</span>
            </div>
            <div>
              <h4 className="text-lg font-bold">Campus Coverage</h4>
              <p className="text-blue-100/70 text-sm mt-1">Monitoring across all 15 DSEU campuses in Delhi.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between h-48"
          >
            <div className="flex justify-between items-start">
              <UserCheck size={32} className="text-dseu-accent" />
              <span className="bg-dseu-light text-dseu-primary px-3 py-1 rounded-full text-xs font-bold">Updated</span>
            </div>
            <div>
              <h4 className="text-lg font-bold text-dseu-primary">Resolver Efficiency</h4>
              <p className="text-gray-500 text-sm mt-1">Average resolution time: 3.2 days (Target: 5 days)</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
