import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Filter, Search, MoreHorizontal, Download, Plus, X, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { CustomSelect } from './ui/Select';
import api from '../lib/axios';

export default function Patients() {
    const navigate = useNavigate();
    const [isAdmin] = useState(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        return user.role === 'admin';
    });

    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterRisk, setFilterRisk] = useState('All');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'Female',
        height: '',
        weight: '',
        ap_hi: '',
        ap_lo: '',
        risk_status: 'Healthy',
        prediction_class: 0
    });

    useEffect(() => {
        if (!isAdmin) {
            navigate('/dashboard');
            return;
        }
        fetchPatients();
    }, [isAdmin, navigate]);

    const fetchPatients = async () => {
        setLoading(true);
        try {
            const response = await api.get('/patients');
            setPatients(response.data);
        } catch (error) {
            console.error("Error fetching patients:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleExportCSV = () => {
        if (patients.length === 0) return;

        const headers = ["ID", "Name", "Age", "Gender", "BMI", "BP", "Last Scan", "Risk", "Prediction Class"];
        const csvRows = [
            headers.join(','), // Header row
            ...filteredPatients.map(pt =>
                [pt.id, `"${pt.name}"`, pt.age, pt.gender, pt.bmi, `"${pt.bp}"`, `"${pt.lastScan}"`, pt.risk, pt.prediction].join(',')
            )
        ];

        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', `patients_export_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRiskChange = (e) => {
        const val = e.target.value;
        setFormData(prev => ({
            ...prev,
            risk_status: val === '1' ? 'High' : 'Healthy',
            prediction_class: parseInt(val)
        }));
    };

    const handleAddPatient = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await api.post('/patients', formData);
            if (res.data.success || res.status === 201) {
                setPatients([res.data.patient, ...patients]);
                setIsModalOpen(false);
                setFormData({ name: '', age: '', gender: 'Female', height: '', weight: '', ap_hi: '', ap_lo: '', risk_status: 'Healthy', prediction_class: 0 });
            }
        } catch (error) {
            alert(error.response?.data?.error || "Error adding patient.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Filter Logic
    const filteredPatients = patients.filter(pt => {
        const matchesSearch = pt.name.toLowerCase().includes(searchQuery.toLowerCase()) || pt.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterRisk === 'All' ? true : (filterRisk === 'High' ? pt.prediction === 1 : pt.prediction === 0);
        return matchesSearch && matchesFilter;
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 relative"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight text-foreground">Patient Directory</h1>
                    <p className="text-muted-foreground mt-2 text-sm">Review real-time cardiovascular predictions across your repository.</p>
                </div>
                <div className="flex items-center space-x-3">
                    <Button variant="outline" onClick={handleExportCSV} className="bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors focus-visible:ring-primary/50">
                        <Download className="w-4 h-4 mr-2" /> Export CSV
                    </Button>
                    <Button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-primary text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-105">
                        <Plus className="w-4 h-4 mr-2" /> New Patient
                    </Button>
                </div>
            </div>

            <div className="glass-card rounded-2xl border border-white/10 dark:border-white/5 overflow-hidden shadow-xl dark:shadow-primary/5">

                {/* Table Toolbar */}
                <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-background/30 backdrop-blur-md">
                    <div className="relative w-full sm:w-72 group">
                        <Search className="w-4 h-4 absolute left-3 top-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                            className="pl-9 h-11 w-full"
                            placeholder="Search by name or PT-ID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="w-full sm:w-48">
                        <CustomSelect
                            name="filter"
                            value={filterRisk}
                            onChange={(e) => setFilterRisk(e.target.value)}
                            options={[
                                { label: "All Risks", value: "All" },
                                { label: "High Risk Only", value: "High" },
                                { label: "Low Risk Only", value: "Low" }
                            ]}
                        />
                    </div>
                </div>

                {/* Data Table */}
                <div className="overflow-x-auto min-h-[400px]">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
                            <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                            <p>Loading patient records...</p>
                        </div>
                    ) : filteredPatients.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
                            <Users className="w-12 h-12 mb-4 opacity-20" />
                            <p>No patients found matching your search.</p>
                        </div>
                    ) : (
                        <table className="w-full text-sm text-left whitespace-nowrap">
                            <thead className="bg-muted/30 text-muted-foreground text-xs uppercase tracking-wider font-heading">
                                <tr>
                                    <th className="px-6 py-4 font-bold text-foreground/80">Patient</th>
                                    <th className="px-6 py-4 font-bold text-foreground/80">Age / Bio</th>
                                    <th className="px-6 py-4 font-bold text-foreground/80 text-center">BP (Sys/Dia)</th>
                                    <th className="px-6 py-4 font-bold text-foreground/80 text-center">Last Scan</th>
                                    <th className="px-6 py-4 font-bold text-foreground/80 text-center">Prediction Risk</th>
                                    <th className="px-6 py-4 font-bold text-foreground/80 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/50">
                                {filteredPatients.map((pt, i) => (
                                    <motion.tr
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        key={pt.id}
                                        className="hover:bg-muted/20 transition-colors group"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-foreground">{pt.name}</div>
                                            <div className="text-xs font-mono text-muted-foreground mt-1 group-hover:text-primary/70 transition-colors">{pt.id}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-foreground font-medium">{pt.age} yrs • {pt.gender}</div>
                                            <div className="text-xs text-muted-foreground mt-1">BMI: <span className="font-mono">{pt.bmi}</span></div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="font-mono text-xs font-medium bg-background/80 px-2.5 py-1 rounded shadow-sm border border-border/50">{pt.bp}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center text-muted-foreground text-xs font-medium">
                                            {pt.lastScan}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wide
                                ${pt.prediction === 1 ? 'bg-destructive/10 text-destructive border-destructive/30 shadow-[0_0_10px_rgba(225,29,72,0.2)]' :
                                                    'bg-emerald-500/10 text-emerald-600 border-emerald-500/30 dark:text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]'}`}>
                                                {pt.prediction === 1 ? <div className="w-1.5 h-1.5 rounded-full bg-destructive mr-2 animate-pulse shadow-[0_0_5px_rgba(225,29,72,0.8)]"></div> : <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 shadow-[0_0_5px_rgba(16,185,129,0.8)]"></div>}
                                                {pt.risk}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </Button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Add Patient Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-lg max-h-[85vh] my-8 overflow-y-auto scrollbar-hide glass-card rounded-2xl border border-border bg-card shadow-2xl p-8 sm:p-10"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <h2 className="text-2xl font-heading font-bold mb-6 text-foreground flex items-center">
                                <Users className="w-5 h-5 mr-3 text-primary" />
                                Add New Patient
                            </h2>

                            <form onSubmit={handleAddPatient} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2 space-y-2">
                                        <label className="text-sm font-medium">Full Name</label>
                                        <Input required name="name" value={formData.name} onChange={handleFormChange} placeholder="e.g. John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Age</label>
                                        <Input required type="number" name="age" value={formData.age} onChange={handleFormChange} placeholder="Yrs" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Gender</label>
                                        <CustomSelect
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleFormChange}
                                            options={[
                                                { label: "Female", value: "Female" },
                                                { label: "Male", value: "Male" }
                                            ]}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Height (cm)</label>
                                        <Input type="number" name="height" value={formData.height} onChange={handleFormChange} placeholder="170" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Weight (kg)</label>
                                        <Input type="number" name="weight" value={formData.weight} onChange={handleFormChange} placeholder="70" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Systolic BP</label>
                                        <Input type="number" name="ap_hi" value={formData.ap_hi} onChange={handleFormChange} placeholder="120" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Diastolic BP</label>
                                        <Input type="number" name="ap_lo" value={formData.ap_lo} onChange={handleFormChange} placeholder="80" />
                                    </div>
                                    <div className="col-span-2 mt-4 space-y-2">
                                        <label className="text-sm font-medium text-primary">Override Model Risk Assessment</label>
                                        <CustomSelect
                                            name="risk_status"
                                            value={formData.prediction_class.toString()}
                                            onChange={handleRiskChange}
                                            options={[
                                                { label: "Healthy / Low Risk", value: "0" },
                                                { label: "High Cardiovascular Risk", value: "1" }
                                            ]}
                                        />
                                    </div>
                                </div>
                                <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-border/50">
                                    <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                    <Button type="submit" isLoading={isSubmitting} className="bg-primary hover:bg-primary-hover text-white">Save Record</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </motion.div>
    );
}
