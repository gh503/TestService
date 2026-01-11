import React, { useState } from 'react';
import { Search, Plus, MoreVertical, ExternalLink } from 'lucide-react';

interface AppStats {
    totalCases: number;
    automationRate: number;
    nonAutomatable: number;
    gocCases: number;
    gocAutomationRate: number;
    p0Count: number;
    p0AutomationRate: number;
    p1Count: number;
    p1AutomationRate: number;
    p2Count: number;
    p2AutomationRate: number;
    p3Count: number;
    p3AutomationRate: number;
}

interface TestApp {
    id: string;
    name: string;
    englishName: string;
    owner: string;
    version: string;
    stats: AppStats;
}

const AppManagement: React.FC = () => {
    const [apps] = useState<TestApp[]>([
        {
            id: '1',
            name: '电商核心中台',
            englishName: 'e-commerce-core',
            owner: '张三',
            version: 'v2.4.1',
            stats: {
                totalCases: 1250,
                automationRate: 75,
                nonAutomatable: 120,
                gocCases: 450,
                gocAutomationRate: 88,
                p0Count: 150,
                p0AutomationRate: 100,
                p1Count: 300,
                p1AutomationRate: 90,
                p2Count: 500,
                p2AutomationRate: 60,
                p3Count: 300,
                p3AutomationRate: 40
            }
        },
        {
            id: '2',
            name: '物流配送系统',
            englishName: 'logistic-delivery',
            owner: '李四',
            version: 'v1.8.5',
            stats: {
                totalCases: 850,
                automationRate: 62,
                nonAutomatable: 85,
                gocCases: 210,
                gocAutomationRate: 72,
                p0Count: 80,
                p0AutomationRate: 100,
                p1Count: 200,
                p1AutomationRate: 85,
                p2Count: 400,
                p2AutomationRate: 45,
                p3Count: 170,
                p3AutomationRate: 30
            }
        }
    ]);

    return (
        <div className="app-mgmt">
            <div className="toolbar">
                <div className="search-box">
                    <Search size={18} />
                    <input type="text" placeholder="搜索应用名称或负责人..." />
                </div>
                <button className="btn-primary">
                    <Plus size={18} />
                    <span>新建应用</span>
                </button>
            </div>

            <div className="app-grid">
                {apps.map(app => (
                    <div key={app.id} className="app-card glass-card">
                        <div className="card-header">
                            <div className="app-info">
                                <h3>{app.name}</h3>
                                <span className="subtitle">{app.englishName}</span>
                            </div>
                            <button className="btn-icon"><MoreVertical size={18} /></button>
                        </div>

                        <div className="meta-row">
                            <div className="meta-item">
                                <span className="label">负责人</span>
                                <span className="value">{app.owner}</span>
                            </div>
                            <div className="meta-item">
                                <span className="label">当前版本</span>
                                <span className="value code">{app.version}</span>
                            </div>
                        </div>

                        <div className="stats-grid">
                            <div className="stat-box primary">
                                <span className="stat-label">总用例 / 自动化率</span>
                                <span className="stat-value">{app.stats.totalCases} / <span className="highlight">{app.stats.automationRate}%</span></span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-label">不可自动化</span>
                                <span className="stat-value">{app.stats.nonAutomatable}</span>
                            </div>
                            <div className="stat-box goc">
                                <span className="stat-label">GOC用例 / 自动化率</span>
                                <span className="stat-value">{app.stats.gocCases} / <span className="highlight">{app.stats.gocAutomationRate}%</span></span>
                            </div>
                        </div>

                        <div className="priority-stats">
                            <table className="stats-table">
                                <thead>
                                    <tr>
                                        <th>优先级</th>
                                        <th>用例数</th>
                                        <th>自动化率</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[0, 1, 2, 3].map(p => (
                                        <tr key={p}>
                                            <td><span className={`p-badge p${p}`}>P{p}</span></td>
                                            <td>{(app.stats as any)[`p${p}Count`]}</td>
                                            <td>{(app.stats as any)[`p${p}AutomationRate`]}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="card-footer">
                            <button className="btn-text">版本详情</button>
                            <button className="btn-text">模块管理</button>
                            <button className="btn-link">进入测试 <ExternalLink size={14} /></button>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .app-mgmt {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .search-box {
          background: var(--bg-dark);
          border: 1px solid var(--border);
          border-radius: 8px;
          display: flex;
          align-items: center;
          padding: 0 12px;
          width: 300px;
        }

        .search-box input {
          background: transparent;
          border: none;
          color: white;
          padding: 10px;
          outline: none;
          width: 100%;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 500;
          transition: background 0.2s;
        }

        .btn-primary:hover {
          background: var(--primary-hover);
        }

        .app-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 24px;
        }

        .app-card {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .app-info h3 {
          margin: 0;
          font-size: 1.25rem;
        }

        .subtitle {
          color: var(--text-muted);
          font-size: 0.85rem;
          font-family: monospace;
        }

        .btn-icon {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
        }

        .meta-row {
          display: flex;
          gap: 32px;
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .value {
          font-weight: 500;
        }

        .code {
          font-family: monospace;
          color: var(--primary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .stat-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border);
          padding: 12px;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-label {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .stat-value {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .highlight {
          color: var(--success);
        }

        .stat-box.primary {
          border-left: 3px solid var(--primary);
        }

        .stat-box.goc {
          border-left: 3px solid var(--warning);
        }

        .priority-stats {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 8px;
          overflow: hidden;
        }

        .stats-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
        }

        .stats-table th {
          text-align: left;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-muted);
          font-weight: 500;
          text-transform: uppercase;
          font-size: 0.7rem;
        }

        .stats-table td {
          padding: 8px 12px;
          border-top: 1px solid var(--border);
        }

        .p-badge {
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 700;
        }

        .p0 { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
        .p1 { background: rgba(245, 158, 11, 0.2); color: #f59e0b; }
        .p2 { background: rgba(99, 102, 241, 0.2); color: #6366f1; }
        .p3 { background: rgba(148, 163, 184, 0.2); color: #94a3b8; }

        .card-footer {
          margin-top: auto;
          display: flex;
          align-items: center;
          gap: 16px;
          padding-top: 16px;
          border-top: 1px solid var(--border);
        }

        .btn-text {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.85rem;
          padding: 0;
        }

        .btn-text:hover {
          color: var(--text-main);
        }

        .btn-link {
          margin-left: auto;
          color: var(--primary);
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
        }
      `}</style>
        </div>
    );
};

export default AppManagement;
