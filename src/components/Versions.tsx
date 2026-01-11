import React, { useState } from 'react';
import { History, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

const TestVersionManagement: React.FC = () => {
    const [versions] = useState([
        { id: 'v2.4.1-rc3', app: '电商核心中台', status: 'ready', date: '2024-03-20', changeLog: '新增支付链路加密支持，修复地址搜索偏移问题。' },
        { id: 'v2.4.0', app: '电商核心中台', status: 'stable', date: '2024-03-15', changeLog: '春季大促版本正式发布。' },
        { id: 'v1.8.5', app: '物流配送系统', status: 'hotfix', date: '2024-03-18', changeLog: '修复派送员定位刷新延迟。' },
    ]);

    return (
        <div className="version-mgmt flex-col gap-24">
            <div className="version-timeline">
                {versions.map(v => (
                    <div key={`${v.app}-${v.id}`} className="version-item glass-card">
                        <div className="v-header">
                            <div className="v-title">
                                <span className={`status-tag ${v.status}`}>{v.status.toUpperCase()}</span>
                                <h3>{v.id}</h3>
                            </div>
                            <span className="v-date">{v.date}</span>
                        </div>
                        <div className="v-app">所属应用: <span className="highlight">{v.app}</span></div>
                        <p className="v-changelog">{v.changeLog}</p>
                        <div className="v-footer">
                            <button className="btn-text">查看文档</button>
                            <button className="btn-link">开始测试 <ArrowRight size={14} /></button>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .version-timeline {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .version-item {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .v-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .v-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .status-tag {
          font-size: 0.7rem;
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: 700;
        }
        .status-tag.ready { background: rgba(99, 102, 241, 0.2); color: var(--primary); }
        .status-tag.stable { background: rgba(34, 197, 94, 0.2); color: #22c55e; }
        .status-tag.hotfix { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
        .v-date {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .v-app {
          font-size: 0.9rem;
        }
        .v-changelog {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .v-footer {
          margin-top: 8px;
          display: flex;
          align-items: center;
          gap: 20px;
        }
      `}</style>
        </div>
    );
};

export default TestVersionManagement;
