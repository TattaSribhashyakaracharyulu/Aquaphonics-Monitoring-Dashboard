import React from 'react';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import SystemOverview from './components/SystemOverview';
import DataChart from './components/DataChart';
import ControlPanel from './components/ControlPanel';
import { useSensorData } from './hooks/useSensorData';
import { Droplets, Thermometer, Activity, Beaker } from 'lucide-react';

function App() {
  const sensorData = useSensorData();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="pH Level"
            value={sensorData.ph.current.toString()}
            unit="pH"
            icon={Beaker}
            status={sensorData.ph.status}
            trend="stable"
            change="±0.1"
          />
          <MetricCard
            title="Water Temperature"
            value={sensorData.temperature.current.toString()}
            unit="°C"
            icon={Thermometer}
            status={sensorData.temperature.status}
            trend="up"
            change="+0.5°C"
          />
          <MetricCard
            title="Water Level"
            value={sensorData.waterLevel.current.toString()}
            unit="%"
            icon={Droplets}
            status={sensorData.waterLevel.status}
            trend="down"
            change="-2%"
          />
          <MetricCard
            title="Nutrients (PPM)"
            value={sensorData.nutrients.current.toString()}
            unit="ppm"
            icon={Activity}
            status={sensorData.nutrients.status}
            trend="stable"
            change="±15 ppm"
          />
        </div>

        {/* System Overview */}
        <div className="mb-8">
          <SystemOverview />
        </div>

        {/* Charts and Control Panel */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Data Charts */}
          <div className="xl:col-span-2 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DataChart
                title="pH Level Trend"
                data={sensorData.ph.history}
                color="blue"
                unit=" pH"
              />
              <DataChart
                title="Temperature"
                data={sensorData.temperature.history}
                color="red"
                unit="°C"
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DataChart
                title="Water Level"
                data={sensorData.waterLevel.history}
                color="blue"
                unit="%"
              />
              <DataChart
                title="Nutrient Levels"
                data={sensorData.nutrients.history}
                color="green"
                unit=" ppm"
              />
            </div>
          </div>

          {/* Control Panel */}
          <div className="xl:col-span-1">
            <ControlPanel />
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>AquaGrow Monitoring System • Sustainable Agriculture Made Smart</p>
          <p className="mt-1">Real-time IoT sensors monitoring your aquaponics ecosystem</p>
        </div>
      </main>
    </div>
  );
}

export default App;