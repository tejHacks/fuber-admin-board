import React, { useState } from 'react';
import { XCircle } from 'lucide-react';

interface AddNewCategoryProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: CategoryData) => void;
}

export interface CategoryData {
    name: string;
    baseFare: string;
    costPerKm: string;
    description: string;
    icon?: File | null;
}

export default function AddNewCategoryModal({
    isOpen,
    onClose,
    onSave,
}: AddNewCategoryProps) {
    const [formData, setFormData] = useState<CategoryData>({
        name: '',
        baseFare: '',
        costPerKm: '',
        description: '',
        icon: null,
    });

    const handleInputChange = (field: keyof CategoryData, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
            ...prev,
            icon: e.target.files?.[0] || null,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        setFormData({
            name: '',
            baseFare: '',
            costPerKm: '',
            description: '',
            icon: null,
        });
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
                    <h2 className="text-lg font-semibold text-gray-900">Add New Vehicle Category</h2>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
                    {/* Category Name */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Category
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            placeholder="Enter Category name"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder:text-gray-400 text-sm"
                        />
                    </div>

                    {/* Base Fare */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Base Fare
                        </label>
                        <input
                            type="text"
                            value={formData.baseFare}
                            onChange={(e) => handleInputChange('baseFare', e.target.value)}
                            placeholder="Enter category base fare"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder:text-gray-400 text-sm"
                        />
                    </div>

                    {/* Cost per Km */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Cost per Km
                        </label>
                        <input
                            type="text"
                            value={formData.costPerKm}
                            onChange={(e) => handleInputChange('costPerKm', e.target.value)}
                            placeholder="Enter cost per km"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder:text-gray-400 text-sm"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Description
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                            placeholder="Enter ride description"
                            rows={3}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder:text-gray-400 text-sm resize-none"
                        ></textarea>
                    </div>

                    {/* Category Icon */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Category Icon
                        </label>
                        <div className="relative w-full border border-gray-300 rounded-lg overflow-hidden flex">
                            <label 
                                htmlFor="icon-upload" 
                                className="bg-[#1a2942] text-white px-6 py-2.5 cursor-pointer hover:bg-[#0d1f38] transition-colors text-sm font-medium flex-shrink-0"
                            >
                                Choose File
                            </label>
                            <div className="flex-1 px-4 py-2.5 bg-white text-gray-400 text-sm flex items-center">
                                {formData.icon ? formData.icon.name : 'No file chosen'}
                            </div>
                            <input
                                id="icon-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-[#1a2942] text-white py-3 rounded-lg hover:bg-[#0d1f38] transition-colors font-medium text-sm mt-2"
                    >
                        Add Category
                    </button>
                </form>
            </div>
        </div>
    );
}