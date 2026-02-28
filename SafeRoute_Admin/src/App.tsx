import { useState } from 'react';
import Layout from './components/Layout';
import MapView from './components/MapView';
import AnalyticsCards from './components/AnalyticsCards';
import TuningPanel from './components/TuningPanel';

function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [lambda, setLambda] = useState(2500); // 0 = fast, 5000 = safe

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>

      {/* Dynamic Content based on Active Tab */}
      <div className="relative w-full h-full flex flex-row p-6">

        {/* Main Map Area (Visible on Map or Tuning tab usually) */}
        {(activeTab === 'map' || activeTab === 'tuning') && (
          <div className="flex-1 rounded-3xl overflow-hidden relative shadow-2xl border border-zinc-800 bg-zinc-900 group">
            <MapView lambda={lambda} />

            {/* Map Overlay content */}
            <div className="absolute top-0 left-0 w-full p-4 pointer-events-none z-10">
              <div className="pointer-events-auto">
                <AnalyticsCards />
              </div>
            </div>
          </div>
        )}

        {/* Algorithm Tuning View */}
        {activeTab === 'tuning' && (
          <div className="ml-6 transition-all duration-500 transform translate-x-0 opacity-100 rounded-3xl overflow-hidden">
            <TuningPanel lambda={lambda} setLambda={setLambda} />
          </div>
        )}

        {/* Generic mock view for Incident Reports */}
        {activeTab === 'reports' && (
          <div className="flex-1 bg-zinc-900/50 backdrop-blur-md rounded-3xl border border-zinc-800 p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Incident Reports Database</h2>
            <div className="h-full flex flex-col items-center justify-center text-zinc-500">
              <p>Tabular report data would render here.</p>
              <p className="text-sm mt-2">Switch back to "Live Map" or "Algorithm Tuning" to view active functionality.</p>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}

export default App;
