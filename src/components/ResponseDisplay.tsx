import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { orders } from '@/data/mockData';
import { useTheme } from "@/components/theme-provider";

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export const OrdersBySearchTypeChart: React.FC = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const tickColor = isDarkMode ? '#A1A1AA' : '#3F3F46'; // zinc-400 vs zinc-700

    const data = [
        { name: 'CRIM', value: orders.filter(o => o.search_type === 'CRIM').length },
        { name: 'EDU', value: orders.filter(o => o.search_type === 'EDU').length },
        { name: 'EMP', value: orders.filter(o => o.search_type === 'EMP').length },
        { name: 'MVR', value: orders.filter(o => o.search_type === 'MVR').length },
        { name: 'DHS', value: orders.filter(o => o.search_type === 'DHS').length },
    ];

    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label={{ fill: tickColor }}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{
                        backgroundColor: isDarkMode ? '#09090B' : '#FFFFFF', // zinc-950 vs white
                        borderColor: isDarkMode ? '#27272A' : '#E4E4E7', // zinc-800 vs zinc-200
                    }}
                />
                <Legend wrapperStyle={{ color: tickColor }} />
            </PieChart>
        </ResponsiveContainer>
    );
};

export const OrderStatusDistributionChart: React.FC = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const tickColor = isDarkMode ? '#A1A1AA' : '#3F3F46';
    const gridColor = isDarkMode ? '#27272A' : '#E4E4E7';

    const data = [
        { name: 'Draft', value: orders.filter(o => o.status === 'Draft').length },
        { name: 'Pending', value: orders.filter(o => o.status === 'Pending').length },
        { name: 'Completed', value: orders.filter(o => o.status === 'Completed').length },
        { name: 'Discrepancy Found', value: orders.filter(o => o.status === 'Discrepancy Found').length },
        { name: 'Dispute', value: orders.filter(o => o.status === 'Dispute').length },
    ];

    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" stroke={tickColor} />
                <YAxis stroke={tickColor} />
                <Tooltip
                     contentStyle={{
                        backgroundColor: isDarkMode ? '#09090B' : '#FFFFFF',
                        borderColor: isDarkMode ? '#27272A' : '#E4E4E7',
                    }}
                />
                <Legend wrapperStyle={{ color: tickColor }} />
                <Bar dataKey="value" fill="#8884d8">
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};
