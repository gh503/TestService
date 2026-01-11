import React, { useState } from 'react';
import { Smartphone, PlayCircle, Plus, Info } from 'lucide-react';

export const TaskExecution: React.FC = () => {
    const tasks = [
        { id: 'TASK-202403-001', app: '电商核心中台', status: 'running', progress: 65, startTime: '2024-03-20 15:00' },
        { id: 'TASK-202403-002', app: '物流配送系统', status: 'scheduled', progress: 0, startTime: '2024-03-21 10:00' },
    ];

    return (
        <div className="task-exec flex-col gap-24">
            <div className="toolbar flex-sb">
                <div className="title-group">
                    <h3>最近任务</h3>
                    <p className="subtitle">正在执行或已计划的测试任务</p>
                </div>
                <button className="btn-primary"><Plus size={18} /> <span>创建新任务</span></button>
            </div>

            <div className="task-list grid-1 gap-16">
                {tasks.map(t => (
                    <div key={t.id} className="task-row glass-card flex-sb">
                        <div className="task-meta">
                            <span className="id code">{t.id}</span>
                            <span className="app-name">{t.app}</span>
                        </div>
                        <div className="task-status">
                            <div className="progress-group">
                                <span className="progress-text">{t.status === 'running' ? `进行中 ${t.progress}%` : '待执行'}</span>
                                <div className="progress-track"><div className="progress-fill" style={{ width: `${t.progress}%` }}></div></div>
                            </div>
                            <span className="time">{t.startTime}</span>
                        </div>
                        <button className="btn-icon"><Info size={18} /></button>
                    </div>
                ))}
            </div>

            <style>{`
        .flex-col { display: flex; flex-direction: column; }
        .flex-sb { display: flex; justify-content: space-between; align-items: center; }
        .grid-1 { display: grid; grid-template-columns: 1fr; }
        .gap-24 { gap: 24px; }
        .gap-16 { gap: 16px; }
        
        .task-row { padding: 16px 24px; }
        .task-meta { display: flex; flex-direction: column; gap: 4px; }
        .task-meta .id { font-size: 0.75rem; color: var(--primary); }
        .task-meta .app-name { font-weight: 500; }
        
        .task-status { display: flex; align-items: center; gap: 40px; }
        .progress-group { width: 200px; display: flex; flex-direction: column; gap: 6px; }
        .progress-text { font-size: 0.75rem; color: var(--text-muted); }
        .progress-track { height: 4px; background: rgba(255, 255, 255, 0.05); border-radius: 2px; }
        .progress-fill { height: 100%; background: var(--primary); border-radius: 2px; }
        .time { font-size: 0.8rem; color: var(--text-muted); }
      `}</style>
        </div>
    );
};

export const DeviceManagement: React.FC = () => {
    const devices = [
        { id: 'PC-WIN-01', model: 'ThinkPad X1', os: 'Windows 11', type: 'PC', status: 'idle', user: null },
        { id: 'PC-MAC-01', model: 'MacBook Pro M3', os: 'macOS Sonoma', type: 'PC', status: 'busy', user: '张三' },
        { id: 'PC-LIN-01', model: 'Dell Precision', os: 'Ubuntu 22.04', type: 'PC', status: 'idle', user: null },
        { id: 'MOB-AND-01', model: 'Xiaomi 14', os: 'Android 14', type: 'Mobile', status: 'busy', user: '李四' },
        { id: 'MOB-IOS-01', model: 'iPhone 15 Pro', os: 'iOS 17.2', type: 'Mobile', status: 'idle', user: null },
        { id: 'MOB-HAR-01', model: 'Mate 60 Pro', os: 'HarmonyOS 4.0', type: 'Mobile', status: 'offline', user: null },
        { id: 'SRV-DEB-01', model: 'PowerEdge R750', os: 'Debian 12', type: 'Server', status: 'busy', user: '系统任务' },
        { id: 'SRV-CEN-01', model: 'Cloud instance', os: 'CentOS 7.9', type: 'Server', status: 'idle', user: null },
        { id: 'SRV-OEU-01', model: 'Kunpeng 920', os: 'openEuler 22.03', type: 'Server', status: 'idle', user: null },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'idle': return '#22c55e';
            case 'busy': return '#6366f1';
            default: return '#94a3b8';
        }
    };

    return (
        <div className="device-mgmt grid-auto gap-24">
            {devices.map(d => (
                <div key={d.id} className="device-card glass-card">
                    <div className="device-type-badge">{d.type}</div>
                    <div className="device-icon">
                        <Smartphone size={32} color={getStatusColor(d.status)} />
                    </div>
                    <div className="device-info">
                        <h4>{d.model}</h4>
                        <span className="os">{d.os}</span>
                        <span className="id code">{d.id}</span>
                    </div>
                    <div className="device-status">
                        <span className={`status-dot ${d.status}`}></span>
                        <span>{d.status === 'busy' ? `使用中 (${d.user})` : d.status === 'idle' ? '空闲' : '离线'}</span>
                    </div>
                </div>
            ))}
            <style>{`
        .grid-auto { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
        .device-card { 
          display: flex; 
          flex-direction: column; 
          align-items: center; 
          gap: 16px; 
          padding: 32px; 
          text-align: center; 
          position: relative;
          overflow: hidden;
        }
        .device-type-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          font-size: 0.7rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 2px 8px;
          border-radius: 4px;
          color: var(--text-muted);
        }
        .device-info h4 { margin: 0; }
        .os { font-size: 0.85rem; color: var(--text-muted); }
        .device-status { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; }
        .status-dot { width: 8px; height: 8px; border-radius: 50%; }
        .status-dot.idle { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
        .status-dot.busy { background: #6366f1; }
        .status-dot.offline { background: #94a3b8; }
      `}</style>
        </div>
    );
};
