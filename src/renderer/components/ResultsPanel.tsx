import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Results Yet</h3>
          <p>Start an Unicornscan to discover hosts and ports.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.hosts && (
          <div className="summary-item">
            <strong>Hosts Found:</strong> {result.hosts.length}
          </div>
        )}
        {result.ports && (
          <div className="summary-item">
            <strong>Ports Scanned:</strong> {result.ports}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.hosts && result.hosts.length > 0 ? (
          <div className="hosts-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Discovered Hosts</h3>
            <div className="hosts-list" style={{ maxHeight: '500px', overflowY: 'auto' }}>
              {result.hosts.map((host: any, index: number) => (
                <div key={index} className="host-card glass-card">
                  <div className="host-header">
                    <div className="host-ip">{host.ip}</div>
                    {host.hostname && (
                      <div className="host-hostname">{host.hostname}</div>
                    )}
                  </div>
                  {host.ports && host.ports.length > 0 ? (
                    <div className="ports-section">
                      <h4 style={{ color: '#00ffff', marginTop: '10px', marginBottom: '5px' }}>Open Ports</h4>
                      <table className="ports-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid rgba(0, 255, 255, 0.3)' }}>
                            <th style={{ padding: '8px', textAlign: 'left', color: '#00ffff' }}>Port</th>
                            <th style={{ padding: '8px', textAlign: 'left', color: '#00ffff' }}>Protocol</th>
                            <th style={{ padding: '8px', textAlign: 'left', color: '#00ffff' }}>State</th>
                            <th style={{ padding: '8px', textAlign: 'left', color: '#00ffff' }}>Service</th>
                            <th style={{ padding: '8px', textAlign: 'left', color: '#00ffff' }}>Version</th>
                          </tr>
                        </thead>
                        <tbody>
                          {host.ports.map((port: any, pIndex: number) => (
                            <tr key={pIndex} style={{ borderBottom: '1px solid rgba(0, 255, 255, 0.1)' }}>
                              <td style={{ padding: '8px' }}>{port.port}</td>
                              <td style={{ padding: '8px', textTransform: 'uppercase' }}>{port.protocol}</td>
                              <td style={{ padding: '8px', color: port.state === 'open' ? '#00ff00' : '#ff0000' }}>
                                {port.state}
                              </td>
                              <td style={{ padding: '8px' }}>{port.service || 'unknown'}</td>
                              <td style={{ padding: '8px' }}>{port.version || 'N/A'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="no-ports" style={{ color: '#888', marginTop: '10px' }}>No open ports found</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📡</div>
            <h3>No Hosts Found</h3>
            <p>No hosts responded to the scan.</p>
          </div>
        )}
      </div>
    </div>
  );
};
