import React from 'react';
import AnalyticsChart from './Analytics';
import ServerLoadChart from './ServerLoadChart';
import CpuUsageChart from './CpuUsageChart';
import DiskUsageChart from './DiskUsageChart';

const AnalyticsSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      <ServerLoadChart />
      <CpuUsageChart />
      <div className="md:col-span-2">
        <AnalyticsChart />
      </div>
      <DiskUsageChart />
    </div>
  );
};

export default AnalyticsSection;
