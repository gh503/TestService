import React, { useState } from 'react';
import { Filter, Search, Plus, Eye, Edit2, Trash2 } from 'lucide-react';

interface TestCase {
    id: string;
    description: string;
    app: string;
    module?: string;
    level: 'P0' | 'P1' | 'P2' | 'P3';
    isGoc: boolean;
    isAutomatable: boolean;
    nonAutomatableReason?: string;
    isAutomated: boolean;
    preTest: string;
    steps: string;
    expectedResult: string;
    postTest: string;
}

const TestCaseManagement: React.FC = () => {
    const [cases] = useState<TestCase[]>([
        {
            id: 'TC-001',
            description: '登录功能验证 - 手机号验证码登录',
            app: '电商核心中台',
            module: '用户账号',
            level: 'P0',
            isGoc: true,
            isAutomatable: true,
            isAutomated: true,
            preTest: '设备网络正常，APP已安装',
            steps: '1. 点击登录按钮\n2. 输入手机号\n3. 获取验证码\n4. 输入验证码\n5. 点击提交',
            expectedResult: '登录成功，跳转至首页并显示用户信息',
            postTest: '清除用户登录状态'
        },
        {
            id: 'TC-002',
            description: '支付链路验证 - 微信支付',
            app: '电商核心中台',
            module: '结算支付',
            level: 'P0',
            isGoc: true,
            isAutomatable: false,
            nonAutomatableReason: '外部SDK交互限制',
            isAutomated: false,
            preTest: '购物车有商品',
            steps: '1. 进入结算页\n2. 选择微信支付\n3. 跳转并确认支付',
            expectedResult: '支付成功，显示结果页',
            postTest: '退款恢复库存'
        }
    ]);

    return (
        <div className="case-mgmt">
            <div className="toolbar">
                <div className="search-box">
                    <Search size={18} />
                    <input type="text" placeholder="搜索 ID 或 描述..." />
                </div>
                <div className="actions">
                    <button className="btn-secondary">
                        <Filter size={18} />
                        <span>筛选</span>
                    </button>
                    <button className="btn-primary">
                        <Plus size={18} />
                        <span>新建用例</span>
                    </button>
                </div>
            </div>

            <div className="table-container glass-card">
                <table className="case-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>描述</th>
                            <th>所属应用/模块</th>
                            <th>等级</th>
                            <th>GOC</th>
                            <th>自动化状态</th>
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cases.map(tc => (
                            <tr key={tc.id}>
                                <td className="code">{tc.id}</td>
                                <td>
                                    <div className="desc-cell">
                                        <span className="case-desc">{tc.description}</span>
                                        <div className="case-pre-post">
                                            <span>前置: {tc.preTest}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="app-module">
                                        <span className="app-name">{tc.app}</span>
                                        {tc.module && <span className="module-name">{tc.module}</span>}
                                    </div>
                                </td>
                                <td><span className={`p-badge ${tc.level.toLowerCase()}`}>{tc.level}</span></td>
                                <td>
                                    {tc.isGoc ? <span className="tag goc-tag">GOC</span> : '-'}
                                </td>
                                <td>
                                    <div className="automation-status">
                                        {tc.isAutomated ? (
                                            <span className="status-badge success">已自动化</span>
                                        ) : tc.isAutomatable ? (
                                            <span className="status-badge warning">待自动化</span>
                                        ) : (
                                            <div className="not-automatable">
                                                <span className="status-badge muted">不可自动化</span>
                                                <span className="reason">原因: {tc.nonAutomatableReason}</span>
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td>
                                    <div className="table-actions">
                                        <button className="btn-icon"><Eye size={16} /></button>
                                        <button className="btn-icon"><Edit2 size={16} /></button>
                                        <button className="btn-icon"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style>{`
        .case-mgmt {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .actions {
          display: flex;
          gap: 12px;
        }

        .btn-secondary {
          background: var(--bg-dark);
          color: white;
          border: 1px solid var(--border);
          padding: 10px 16px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .table-container {
          padding: 0;
          overflow: hidden;
        }

        .case-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .case-table th {
          padding: 16px 24px;
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-muted);
          font-weight: 500;
          font-size: 0.85rem;
          border-bottom: 1px solid var(--border);
        }

        .case-table td {
          padding: 16px 24px;
          border-bottom: 1px solid var(--border);
          vertical-align: middle;
        }

        .case-table tr:last-child td {
          border-bottom: none;
        }

        .desc-cell {
          display: flex;
          flex-direction: column;
          gap: 4px;
          max-width: 400px;
        }

        .case-desc {
          font-weight: 500;
        }

        .case-pre-post {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .app-module {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .app-name {
          font-size: 0.9rem;
        }

        .module-name {
          font-size: 0.75rem;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.05);
          padding: 2px 6px;
          border-radius: 4px;
          width: fit-content;
        }

        .tag {
          font-size: 0.75rem;
          padding: 2px 8px;
          border-radius: 4px;
          background: rgba(99, 102, 241, 0.15);
          color: var(--primary);
        }

        .goc-tag {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
        }

        .status-badge {
          font-size: 0.75rem;
          padding: 4px 8px;
          border-radius: 6px;
          font-weight: 500;
        }

        .status-badge.success { background: rgba(34, 197, 94, 0.15); color: #22c55e; }
        .status-badge.warning { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .status-badge.muted { background: rgba(148, 163, 184, 0.15); color: #94a3b8; }

        .not-automatable {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .reason {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .table-actions {
          display: flex;
          gap: 8px;
        }
      `}</style>
        </div>
    );
};

export default TestCaseManagement;
