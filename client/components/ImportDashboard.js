'use client';

import { useState, useEffect } from 'react';
import { getImportHistory, triggerImport } from '../lib/api';
import ImportHistoryTable from './ImportHistoryTable';
import StatsCards from './StatsCards';
import TriggerImportButton from './TriggerImportButton';

export default function ImportDashboard() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [importing, setImporting] = useState(false);

  const fetchHistory = async (currentPage = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getImportHistory(currentPage, 20);
      setHistory(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError('Failed to fetch import history. Please ensure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory(page);
    
    // Auto-refresh every 10 seconds
    const interval = setInterval(() => {
      fetchHistory(page);
    }, 10000);

    return () => clearInterval(interval);
  }, [page]);

  const handleTriggerImport = async () => {
    try {
      setImporting(true);
      await triggerImport();
      alert('Import triggered successfully! Check the history in a few moments.');
      setTimeout(() => fetchHistory(page), 2000);
    } catch (err) {
      alert('Failed to trigger import. Please check the backend.');
      console.error(err);
    } finally {
      setImporting(false);
    }
  };

  const calculateStats = () => {
    if (!history.length) return { total: 0, new: 0, updated: 0, failed: 0 };
    
    return history.reduce((acc, item) => ({
      total: acc.total + item.totalImported,
      new: acc.new + item.newJobs,
      updated: acc.updated + item.updatedJobs,
      failed: acc.failed + item.failedJobs,
    }), { total: 0, new: 0, updated: 0, failed: 0 });
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Job Import Dashboard
          </h1>
          <p className="text-gray-600">
            Monitor and track job import operations from multiple sources
          </p>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Trigger Import Button */}
        <div className="mb-6">
          <TriggerImportButton 
            onTrigger={handleTriggerImport} 
            loading={importing}
          />
        </div>

        {/* Import History Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-semibold text-gray-800">
              Import History
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {pagination.total || 0} total imports • Auto-refreshes every 10s
            </p>
          </div>

          {error && (
            <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          <ImportHistoryTable
            history={history}
            loading={loading}
            page={page}
            pagination={pagination}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
