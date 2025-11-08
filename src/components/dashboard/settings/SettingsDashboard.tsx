import React, { useState } from 'react';
import { Edit2, Plus, XCircle } from 'lucide-react';
import AddNewCategoryModal, { CategoryData } from './AddNewCategoryModal';
import Image from 'next/image';
import AddNewRegionModal, { RegionData } from './AddNewRegion';


// ===== ADD NEW PRICE MODAL =====
interface AddNewPriceProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: PriceData) => void;
}

interface PriceData {
  region: string;
  baseFare: string;
  timeCharge: string;
  costPerKm: string;
  minimumFare: string;
}

function AddNewPriceModal({ isOpen, onClose, onSave }: AddNewPriceProps) {
  const [formData, setFormData] = useState<PriceData>({
    region: '',
    baseFare: '',
    timeCharge: '',
    costPerKm: '',
    minimumFare: '',
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const regions = [
    'Lagos',
    'Abuja',
    'Oyo State',
    'Kano State',
    'Rivers State',
    'Ondo State',
    'Port Harcourt',
    'Enugu',
    'Kaduna',
  ];

  const handleInputChange = (field: keyof PriceData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSelectRegion = (region: string) => {
    setFormData(prev => ({ ...prev, region }));
    setIsDropdownOpen(false);
  };

  const handleSubmit = () => {
    onSave(formData);
    setFormData({
      region: '',
      baseFare: '',
      timeCharge: '',
      costPerKm: '',
      minimumFare: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 bg-gray-900/50 flex h-full items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl w-full  max-w-md shadow-xl">
                {/* Header */}
                <div className="flex items-center gap-3 px-6 pt-6 pb-4">
                    <button
                        onClick={onClose}
                        className="text-gray-700 hover:text-gray-900 transition-colors"
                    >
                        <XCircle size={24} />
                    </button>
                    <h2 className="text-lg font-semibold text-gray-900">Add New Price Configuration</h2>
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
                                <option value="Port Harcourt">Port Harcourt</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                                    <path d="M1 1.5L6 6.5L11 1.5" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </div>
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
                            placeholder="Enter region base fare"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder:text-gray-400 text-sm"
                        />
                    </div>

                    {/* Time Charge */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Time Charge
                        </label>
                        <input
                            type="text"
                            value={formData.timeCharge}
                            onChange={(e) => handleInputChange('timeCharge', e.target.value)}
                            placeholder="Enter time charge"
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

                    {/* Minimum Fare */}
                    <div>
                        <label className="block text-sm font-normal text-gray-800 mb-1.5">
                            Minimum Fare
                        </label>
                        <input
                            type="text"
                            value={formData.minimumFare}
                            onChange={(e) => handleInputChange('minimumFare', e.target.value)}
                            placeholder="Enter region minimum fare"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 placeholder:text-gray-400 text-sm"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={handleSubmit}
                        className="w-full bg-[#1a2942] text-white py-3 rounded-lg hover:bg-[#0d1f38] transition-colors font-medium text-sm mt-2"
                    >
                        Save Region Price
                    </button>
                </div>
            </div>
        </div>
  );
}

// ===== PRICE CONFIGURATION COMPONENT =====
export const PriceConfiguration = () => {
  const [prices, setPrices] = useState([
    { region: 'Ondo State', baseFare: 600, timeCharge: 600, costPerKm: 200, minFare: 600 },
    { region: 'Abuja', baseFare: 600, timeCharge: 600, costPerKm: 200, minFare: 600 },
    { region: 'Kano State', baseFare: 450, timeCharge: 450, costPerKm: 90, minFare: 700 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSaveNewPrice = (data: PriceData) => {
    const newPrice = {
      region: data.region,
      baseFare: parseInt(data.baseFare) || 0,
      timeCharge: parseInt(data.timeCharge) || 0,
      costPerKm: parseInt(data.costPerKm) || 0,
      minFare: parseInt(data.minimumFare) || 0,
    };
    setPrices([...prices, newPrice]);
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Price Configuration (km)</h2>
          </div>
          <div className="flex gap-3">
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#11294C] text-white px-4 py-2 rounded-lg hover:bg-[#0d1f38] flex items-center gap-2"
            >
              <Plus size={20} />
              Add New Price Configuration
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Region</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Base Fare</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Time Charge</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Cost per Km</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Minimum Fare</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((price, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 text-sm text-gray-900">{price.region}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">₦{price.baseFare}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">₦{price.timeCharge}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">₦{price.costPerKm}/km</td>
                  <td className="py-4 px-4 text-sm text-gray-900">₦{price.minFare}</td>
                  <td className="py-4 px-4">
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                      <Edit2 size={14} />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button className="px-6 py-2 bg-[#11294C] text-white rounded-lg hover:bg-[#0d1f38] text-sm font-medium">
            Save Changes
          </button>
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
            Reset to Default
          </button>

        </div>
      </div>

      <AddNewPriceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNewPrice}
      />
    </>
  );
};

// ===== REGION/CITY MANAGEMENT COMPONENT =====
export const RegionManagement = () => {
  const [regions, setRegions] = useState([
    { name: 'Lagos Mainland', zones: ['West Zone'], status: 'Active' },
    { name: 'Abuja Metro', zones: ['North Zone', 'Central Zone'], status: 'Active' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSaveRegion = (data: RegionData) => {
    setRegions([...regions, data]);
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Region/City Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#11294C] text-white px-4 py-2 rounded-lg hover:bg-[#0d1f38] flex items-center gap-2"
        >
          <Plus size={20} />
          Add New Region
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                Region
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                Zones Covered
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                Status
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {regions.map((region, idx) => (
              <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-sm text-gray-900">{region.name}</td>
                <td className="py-4 px-4 text-sm text-gray-900">
                  {region.zones.join(', ')}
                </td>
                <td className="py-4 px-4 text-sm text-gray-900">{region.status}</td>
                <td className="py-4 px-4">
                  <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                    <Edit2 size={14} />
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>


      <div className="flex justify-end gap-3 mt-6">
        <button className="px-6 py-2 bg-[#11294C] text-white rounded-lg hover:bg-[#0d1f38] text-sm font-medium">
          Save Changes
        </button>
        <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
          Reset to Default
        </button>

      </div>
      <AddNewRegionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveRegion}
      />


    </div>
  );
};

// ===== VEHICLE CATEGORY MANAGEMENT COMPONENT =====
export const VehicleCategoryManagement = () => {
  const [categories, setCategories] = useState<
    { name: string; description: string; baseFare: number; costPerKm: number; icon?: string }[]
  >([
    { name: 'Economy', description: 'Standard Ride', baseFare: 100, costPerKm: 100, icon: '/assets/image.png' },
    { name: 'Business', description: 'Corporate Ride', baseFare: 150, costPerKm: 150, icon: '/assets/image.png' },
    { name: 'Electric', description: 'Luxury Ride', baseFare: 200, costPerKm: 200, icon: '/assets/image.png' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSaveCategory = (data: CategoryData) => {
    const newCategory = {
      name: data.name,
      description: data.description,
      baseFare: parseInt(data.baseFare) || 0,
      costPerKm: parseInt(data.costPerKm) || 0,
      icon: '/assets/mage.png', // default icon for new categories
    };
    setCategories([...categories, newCategory]);
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Vehicle Category Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#11294C] text-white px-4 py-2 rounded-lg hover:bg-[#0d1f38] flex items-center gap-2"
        >
          <Plus size={20} />
          Add New Category
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Category</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Description</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Base Fare</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Icon</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Cost per Km</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, idx) => (
              <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-sm text-gray-900">{cat.name}</td>
                <td className="py-4 px-4 text-sm text-gray-900">{cat.description}</td>
                <td className="py-4 px-4 text-sm text-gray-900">₦{cat.baseFare}</td>

                {/* Icon cell - uses image from public/assets/mage.png */}
                <td className="py-4 px-4 text-sm text-gray-900">
                  <Image
                    src={cat.icon || "/assets/ellen-paul.jpg"}
                    alt={`${cat.name} icon`}
                    className="w-12 h-8 object-contain"
                    width={48}
                    height={32}
                  />
                </td>

                <td className="py-4 px-4 text-sm text-gray-900">₦{cat.costPerKm}</td>
                <td className="py-4 px-4">
                  <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                    <Edit2 size={14} />
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end gap-3 mt-6">
          <button className="px-6 py-2 bg-[#11294C] text-white rounded-lg hover:bg-[#0d1f38] text-sm font-medium">
            Save Changes
          </button>
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
            Reset to Default
          </button>

        </div>
      </div>

      <AddNewCategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCategory}
      />
    </div>
  );
};

// ===== COMMISSION MANAGEMENT COMPONENT =====
export const CommissionManagement = () => {
  const [commissions] = useState([
    { type: 'External', rate: 15 },
    { type: 'Internal', rate: 20 },
    { type: 'Fleets', rate: 20 },
  ]);

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Commission Management</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Driver Type</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Commission Rate (%)</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {commissions.map((com, idx) => (
              <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-sm text-gray-900">{com.type}</td>
                <td className="py-4 px-4 text-sm text-gray-900">{com.rate}%</td>
                <td className="py-4 px-4">
                  <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                    <Edit2 size={14} />
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ===== SETTINGS DASHBOARD - Main Component =====
export default function SettingsDashboard() {
  return (
    <div className="space-y-6">
      <PriceConfiguration />
      <RegionManagement />
      <VehicleCategoryManagement />
      <CommissionManagement />
    </div>
  );
}