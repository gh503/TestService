import React, { useState } from 'react';
import { Tags, Plus, Search, Edit2, Trash2 } from 'lucide-react';

const TestLabelManagement: React.FC = () => {
    const [tags] = useState([
        { id: 1, name: '核心链路', color: '#ef4444', count: 156 },
        { id: 2, name: '冒烟测试', color: '#22c55e', count: 42 },
        { id: 3, name: '高频场景', color: '#6366f1', count: 89 },
        { id: 4, name: '兼容性相关', color: '#f59e0b', count: 24 },
    ]);

    return (
        <div className="tag-mgmt flex-col gap-24">
            <div className="toolbar flex-sb">
                <div className="search-box">
                    <Search size={18} />
                    <input type="text" placeholder="搜索标签名称..." />
                </div>
                <button className="btn-primary"><Plus size={18} /> <span>新建标签</span></button>
            </div>

            <div className="tag-grid">
                {tags.map(tag => (
                    <div key={tag.id} className="tag-card glass-card">
                        <div className="tag-header">
                            <div className="tag-pill" style={{ backgroundColor: `${tag.color}22`, color: tag.color, border: `1px solid ${tag.color}44` }}>
                                <Tags size={14} />
                                <span>{tag.name}</span>
                            </div>
                            <div className="tag-actions">
                                <button className="btn-icon"><Edit2 size={14} /></button>
                                <button className="btn-icon"><Trash2 size={14} /></button>
                            </div>
                        </div>
                        <div className="tag-info">
                            <span className="count-label">关联用例数</span>
                            <span className="count-value">{tag.count}</span>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .tag-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
        }
        .tag-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .tag-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .tag-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .tag-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .count-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .count-value {
          font-size: 1.25rem;
          font-weight: 700;
        }
      `}</style>
        </div>
    );
};

export default TestLabelManagement;
