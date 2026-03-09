import React from 'react';
import { Phone, AlertTriangle } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function SOS() {
  return (
    <div className="min-h-[calc(100vh-80px)]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <AlertTriangle size={32} className="text-red-600" />
            <h2 className="text-2xl font-bold text-gray-800">Emergency Services</h2>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-red-50 rounded-lg border border-red-200">
              <h3 className="text-xl font-semibold text-red-700 mb-4">Disaster Management Helpline</h3>
              <div className="flex items-center space-x-3">
                <Phone className="text-red-600" />
                <a href="tel:112" className="text-2xl font-bold text-red-600 hover:underline">112</a>
              </div>
              <p className="mt-2 text-gray-600">National Emergency Number (24/7 Available)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-gray-800 mb-2">Fire Emergency</h4>
                <a href="tel:101" className="text-blue-700 hover:underline flex items-center space-x-2">
                  <Phone size={18} />
                  <span>101</span>
                </a>
              </div>

              <div className="p-4 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-gray-800 mb-2">Police</h4>
                <a href="tel:100" className="text-blue-700 hover:underline flex items-center space-x-2">
                  <Phone size={18} />
                  <span>100</span>
                </a>
              </div>

              <div className="p-4 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-gray-800 mb-2">Ambulance</h4>
                <a href="tel:102" className="text-blue-700 hover:underline flex items-center space-x-2">
                  <Phone size={18} />
                  <span>102</span>
                </a>
              </div>

              <div className="p-4 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-gray-800 mb-2">Natural Disaster</h4>
                <a href="tel:108" className="text-blue-700 hover:underline flex items-center space-x-2">
                  <Phone size={18} />
                  <span>108</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}