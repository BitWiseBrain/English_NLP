import React, { useState } from 'react';
import GlassSurface from '../components/GlassSurface';
import { apiClient } from '../api/client';
import toast from 'react-hot-toast';

export const AdminPanel: React.FC = () => {
  const [operatorId, setOperatorId] = useState('');
  const [targetPlan, setTargetPlan] = useState<'free' | 'pro'>('pro');
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdatePlan = async () => {
    if (!operatorId.trim()) {
      toast.error('Enter Operator ID');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.post('/api/admin/set-plan', { 
        operatorId, 
        plan: targetPlan 
      }, {
        headers: {
          'X-Operator-ID': 'ADMIN-9', // Mock admin session
        }
      });

      if (response.status === 200) {
        toast.success(`Plan for ${operatorId} updated to ${targetPlan.toUpperCase()}`);
        setOperatorId('');
      } else {
        toast.error('Failed to update plan');
      }
    } catch (error) {
      console.error(error);
      toast.error('System error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#00e5ff', fontFamily: 'Orbitron', marginBottom: '32px' }}>SYSTEM ADMINISTRATION</h1>
      
      <GlassSurface style={{ padding: '32px' }}>
        <h3 style={{ color: '#e1e2e7', marginBottom: '20px' }}>Override User Plan</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '12px', marginBottom: '8px' }}>OPERATOR ID</label>
            <input 
              type="text" 
              value={operatorId || ''}
              onChange={(e) => setOperatorId(e.target.value)}
              placeholder="e.g. OPERATOR-1"
              className="ops-input"
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '12px', marginBottom: '8px' }}>TARGET TIER</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => setTargetPlan('free')}
                className={`ops-button ${targetPlan === 'free' ? 'ops-button-primary' : ''}`}
                style={{ flex: 1 }}
              >
                FREE
              </button>
              <button 
                onClick={() => setTargetPlan('pro')}
                className={`ops-button ${targetPlan === 'pro' ? 'ops-button-primary' : ''}`}
                style={{ flex: 1 }}
              >
                PRO
              </button>
            </div>
          </div>

          <button 
            onClick={handleUpdatePlan}
            disabled={isLoading}
            className="ops-button ops-button-primary"
            style={{ marginTop: '12px', height: '48px' }}
          >
            {isLoading ? 'PROCESSING...' : 'APPLY OVERRIDE'}
          </button>
        </div>
      </GlassSurface>

      <div style={{ marginTop: '40px' }}>
        <h3 style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>System Logs</h3>
        <div style={{ 
          background: 'rgba(0,0,0,0.3)', 
          border: '1px solid rgba(255,255,255,0.05)', 
          borderRadius: '8px',
          padding: '16px',
          fontFamily: 'monospace',
          fontSize: '12px',
          color: '#00ff44',
          marginTop: '12px',
          height: '200px',
          overflowY: 'auto'
        }}>
          [INFO] System initialized. Waiting for commands...<br/>
          [AUTH] Admin session active: ADMIN-9
        </div>
      </div>
    </div>
  );
};
