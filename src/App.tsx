import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { TabNavigation } from './components/TabNavigation';
import { CustomerPerformance } from './components/CustomerPerformance';
import { GeographyView } from './components/GeographyView';
import { TimeSeriesView } from './components/TimeSeriesView';
import {
  loadCustomerData,
  loadGeoData,
  loadTimeSeriesData,
  CustomerData,
  GeoData,
  TimeSeriesData
} from './utils/csvLoader';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [activeTab, setActiveTab] = useState('customer');
  const [customerData, setCustomerData] = useState<CustomerData[]>([]);
  const [geoData, setGeoData] = useState<GeoData[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [customers, geo, timeSeries] = await Promise.all([
          loadCustomerData(),
          loadGeoData(),
          loadTimeSeriesData()
        ]);
        setCustomerData(customers);
        setGeoData(geo);
        setTimeSeriesData(timeSeries);
        setError(null);
      } catch (err) {
        setError('Failed to load data. Please ensure CSV files are available.');
        console.error('Error loading data:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (loading) {
    return (
      <Layout darkMode={darkMode} onToggleDarkMode={toggleDarkMode}>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className={`inline-block w-12 h-12 border-4 border-t-blue-600 border-gray-300 rounded-full animate-spin`}></div>
            <p className={`mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Loading sales data...
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout darkMode={darkMode} onToggleDarkMode={toggleDarkMode}>
        <div className="flex items-center justify-center h-96">
          <div className={`text-center p-8 rounded-lg ${darkMode ? 'bg-red-900/20 text-red-400' : 'bg-red-50 text-red-600'}`}>
            <p className="text-lg font-semibold mb-2">Error Loading Data</p>
            <p>{error}</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout darkMode={darkMode} onToggleDarkMode={toggleDarkMode}>
      <div className={`mb-6 p-4 rounded-lg ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-blue-50 border border-blue-200'}`}>
        <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          <span className="font-semibold">Data Source:</span> Gold layer outputs from a Polars + DuckDB medallion pipeline
        </p>
        <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          This dashboard provides a lightweight alternative to Power BI for exploring sales metrics
        </p>
      </div>

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} darkMode={darkMode} />

      {activeTab === 'customer' && <CustomerPerformance data={customerData} darkMode={darkMode} />}
      {activeTab === 'geography' && <GeographyView data={geoData} darkMode={darkMode} />}
      {activeTab === 'time' && <TimeSeriesView data={timeSeriesData} darkMode={darkMode} />}
    </Layout>
  );
}

export default App;
