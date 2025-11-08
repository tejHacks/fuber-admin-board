import React, { useState } from 'react';
import { XCircle, X } from 'lucide-react';

interface AddNewRegionProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: RegionData) => void;
}

export interface RegionData {
    name: string;
    zones: string[];
    status: string;
}

export default function AddNewRegionModal({
    isOpen,
    onClose,
    onSave,
}: AddNewRegionProps) {
    const [formData, setFormData] = useState({
        region: '',
        zone: '',
        status: '',
    });
    
    const [selectedZones, setSelectedZones] = useState<string[]>([]);

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const addZone = (zoneName: string) => {
        if (zoneName && !selectedZones.includes(zoneName)) {
            setSelectedZones([...selectedZones, zoneName]);
        }
    };

    const removeZone = (zoneName: string) => {
        setSelectedZones(selectedZones.filter(z => z !== zoneName));
    };

    const handleSubmit = () => {
        onSave({
            name: formData.region,
            zones: selectedZones,
            status: formData.status,
        });
        setFormData({ region: '', zone: '', status: '' });
        setSelectedZones([]);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-900/50 flex items-start justify-center z-50 p-4 pt-12">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
                {/* Header */}
                <div className="flex items-center gap-3 px-6 pt-6 pb-4">
                    <button
                        onClick={onClose}
                        className="text-gray-700 hover:text-gray-900 transition-colors"
                    >
                        <XCircle size={24} />
                    </button>
                    <h2 className="text-lg font-semibold text-gray-900">Add New Region</h2>
                </div>

                {/* Form */}
                <div className="px-6 pb-6 space-y-4">
                    {/* Region */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Region
                        </label>
                        <div className="relative">
                            <select
                                value={formData.region}
                                onChange={(e) => handleInputChange('region', e.target.value)}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-gray-400 text-sm appearance-none bg-white"
                            >
                                <option value="">Select Region</option>
                                <option value="Lagos Mainland">Lagos Mainland</option>
                                <option value="Lagos Island">Lagos Island</option>
                                <option value="Abuja Metro">Abuja Metro</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                                    <path d="M1 1.5L6 6.5L11 1.5" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Select Zones covered */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Select Zones covered
                        </label>
                        <div className="relative">
                            <select
                                value={formData.zone}
                                onChange={(e) => {
                                    handleInputChange('zone', e.target.value);
                                    addZone(e.target.value);
                                    handleInputChange('zone', '');
                                }}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-gray-400 text-sm appearance-none bg-white"
                            >
                                <option value="">Select Zone</option>
                                <option value="Akure">Akure</option>
                                <option value="Owo">Owo</option>
                                <option value="Ondo">Ondo</option>
                                <option value="North Zone">North Zone</option>
                                <option value="Central Zone">Central Zone</option>
                                <option value="West Zone">West Zone</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                                    <path d="M1 1.5L6 6.5L11 1.5" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </div>
                        
                        {/* Selected Zones Pills */}
                        {selectedZones.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {selectedZones.map((zone) => (
                                    <div 
                                        key={zone}
                                        className="bg-[#1a2942] text-white px-4 py-1.5 rounded-full text-sm flex items-center gap-2"
                                    >
                                        {zone}
                                        <button
                                            onClick={() => removeZone(zone)}
                                            className="hover:bg-white/20 rounded-full p-0.5"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Status
                        </label>
                        <div className="relative">
                            <select
                                value={formData.status}
                                onChange={(e) => handleInputChange('status', e.target.value)}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-gray-400 text-sm appearance-none bg-white"
                            >
                                <option value="">Select Status</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                                    <path d="M1 1.5L6 6.5L11 1.5" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={handleSubmit}
                        className="w-full bg-[#1a2942] text-white py-3 rounded-lg hover:bg-[#0d1f38] transition-colors font-medium text-sm mt-2"
                    >
                        Save New Region
                    </button>
                </div>
            </div>
        </div>
    );
}