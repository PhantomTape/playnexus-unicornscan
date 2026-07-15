import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('192.168.1.0/24');
  const [ports, setPorts] = useState('1-1000');
  const [interfaceName, setInterfaceName] = useState('');
  const [rate, setRate] = useState(1000);
  const [timeout, setTimeout] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        ports: ports || undefined,
        interface: interfaceName || undefined,
        rate: rate > 0 ? rate : undefined,
        timeout: timeout > 0 ? timeout : undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Unicornscan Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="192.168.1.0/24 or example.com" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Ports</label>
          <input type="text" value={ports} onChange={(e) => setPorts(e.target.value)} placeholder="1-1000 or 80,443,22" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Network Interface (optional)</label>
          <input type="text" value={interfaceName} onChange={(e) => setInterfaceName(e.target.value)} placeholder="eth0, wlan0, etc." className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Rate: {rate} pps</label>
          <input type="range" min="100" max="10000" step="100" value={rate} onChange={(e) => setRate(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input type="range" min="1" max="30" value={timeout} onChange={(e) => setTimeout(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start Unicornscan'}
        </button>
      </form>
    </div>
  );
};
