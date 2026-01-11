import React, { useState } from 'react';
import { FileText, User, Calendar, Clock, CheckCircle2, XCircle, Download, Share2, ChevronLeft, Search, Filter, ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface Report {
  id: string;
  version: string;
  app: string;
  executor: string;
  date: string;
  time: string;
  duration: string;
  status: 'passed' | 'failed';
  metrics: {
    unit: { passRate: number; coverage: number };
    integration: { passRate: number; coverage: number };
  };
  cases: {
    id: string;
    status: 'pass' | 'fail';
    name: string;
    log: string;
    error?: string;
  }[];
}

const TestReport: React.FC = () => {
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  const reports: Report[] = [
    {
      id: 'REP-20240320-001',
      version: 'v2.4.1-rc3',
      app: '电商核心中台',
      executor: '周六 (质量部)',
      date: '2024-03-20',
      time: '14:30:45',
      duration: '45m 12s',
      status: 'failed',
      metrics: {
        unit: { passRate: 98.5, coverage: 82.4 },
        integration: { passRate: 94.2, coverage: 65.8 }
      },
      cases: [
        { id: 'TC-001', status: 'pass', name: '登录功能验证', log: '2024-03-20 14:31:02 [INFO] 开始执行...\n2024-03-20 14:31:05 [INFO] 登录成功' },
        { id: 'TC-002', status: 'pass', name: '微信支付验证', log: '2024-03-20 14:32:15 [INFO] 调起SDK...\n2024-03-20 14:32:20 [INFO] 支付回调成功' },
        { id: 'TC-003', status: 'fail', name: '购物车结算验证', error: 'AssertionError: Expected price 99.00 but got 100.00', log: '2024-03-20 14:33:40 [ERROR] 价格计算错误' },
      ]
    },
    {
      id: 'REP-20240318-002',
      version: 'v1.8.5',
      app: '物流配送系统',
      executor: '李四',
      date: '2024-03-18',
      time: '10:15:22',
      duration: '32m 08s',
      status: 'passed',
      metrics: {
        unit: { passRate: 100, coverage: 78.5 },
        integration: { passRate: 100, coverage: 85.0 }
      },
      cases: [
        { id: 'TC-101', status: 'pass', name: '路径规划算法校验', log: '2024-03-18 10:16:00 [INFO] 算法执行完成' },
        { id: 'TC-102', status: 'pass', name: '骑手定位心跳测试', log: '2024-03-18 10:18:22 [INFO] 心跳包正常' },
      ]
    }
  ];

  if (selectedReportId) {
    const report = reports.find(r => r.id === selectedReportId)!;
    const chartData = [
      { name: '通过', value: report.cases.filter(c => c.status === 'pass').length, color: '#22c55e' },
      { name: '失败', value: report.cases.filter(c => c.status === 'fail').length, color: '#ef4444' },
      { name: '跳过', value: 0, color: '#94a3b8' },
    ];

    return (
      <div className="report-view">
        <div className="detail-nav-actions">
          <button className="btn-back" onClick={() => setSelectedReportId(null)}>
            <ChevronLeft size={20} /> 返回列表
          </button>
          <div className="report-actions">
            <button className="btn-secondary"><Share2 size={18} /> <span>导出报告</span></button>
            <button className="btn-primary"><Download size={18} /> <span>下载PDF</span></button>
          </div>
        </div>

        <div className="report-header glass-card">
          <div className="report-title">
            <div className="badge-live">{report.status === 'passed' ? 'PASSED' : 'FINAL'}</div>
            <h2>版本测试报告 - {report.app}</h2>
          </div>

          <div className="metadata-bar">
            <div className="meta-info">
              <User size={14} /> <span>执行人: {report.executor}</span>
            </div>
            <div className="meta-info">
              <Calendar size={14} /> <span>日期: {report.date}</span>
            </div>
            <div className="meta-info">
              <Clock size={14} /> <span>耗时: {report.duration} (版本: {report.version})</span>
            </div>
          </div>
        </div>

        <div className="stats-dashboard">
          <div className="stat-card glass-card">
            <h3>单元测试数据</h3>
            <div className="metric-row">
              <div className="metric">
                <span className="m-label">通过率</span>
                <span className="m-value success">{report.metrics.unit.passRate}%</span>
              </div>
              <div className="metric">
                <span className="m-label">代码覆盖率</span>
                <span className="m-value">{report.metrics.unit.coverage}%</span>
              </div>
            </div>
            <div className="progress-mini"><div className="fill" style={{ width: `${report.metrics.unit.passRate}%` }}></div></div>
          </div>

          <div className="stat-card glass-card">
            <h3>集成测试数据</h3>
            <div className="metric-row">
              <div className="metric">
                <span className="m-label">通过率</span>
                <span className="m-value warning">{report.metrics.integration.passRate}%</span>
              </div>
              <div className="metric">
                <span className="m-label">代码覆盖率</span>
                <span className="m-value">{report.metrics.integration.coverage}%</span>
              </div>
            </div>
            <div className="progress-mini"><div className="fill warn" style={{ width: `${report.metrics.integration.passRate}%` }}></div></div>
          </div>

          <div className="stat-card glass-card chart-card">
            <h3>总体统计分布</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={120}>
                <PieChart>
                  <Pie data={chartData} innerRadius={40} outerRadius={55} paddingAngle={5} dataKey="value">
                    {chartData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                {chartData.map(d => <div key={d.name}><span style={{ background: d.color }}></span> {d.name} {d.value}</div>)}
              </div>
            </div>
          </div>
        </div>

        <div className="case-detail-section glass-card">
          <div className="section-header">
            <h3>用例执行详情</h3>
            <div className="summary-badges">
              <span className="s-badge pass">PASS: {report.cases.filter(c => c.status === 'pass').length}</span>
              <span className="s-badge fail">FAIL: {report.cases.filter(c => c.status === 'fail').length}</span>
            </div>
          </div>

          <div className="case-list">
            {report.cases.map(c => (
              <div key={c.id} className={`report-case-item ${c.status}`}>
                <div className="case-main">
                  <div className="case-status-icon">{c.status === 'pass' ? <CheckCircle2 size={20} color="#22c55e" /> : <XCircle size={20} color="#ef4444" />}</div>
                  <div className="case-info">
                    <span className="id">{c.id}</span>
                    <span className="name">{c.name}</span>
                  </div>
                  <div className="case-logs-toggle">查看日志</div>
                </div>
                {c.error && <div className="error-msg">{c.error}</div>}
                <pre className="log-viewer">{c.log}</pre>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .report-view { display: flex; flex-direction: column; gap: 24px; }
          .detail-nav-actions { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
          .btn-back { background: transparent; border: none; color: var(--text-muted); cursor: pointer; display: flex; align-items: center; gap: 4px; font-size: 0.95rem; }
          .btn-back:hover { color: var(--primary); }
          .report-actions { display: flex; gap: 12px; }
          .report-header { padding: 32px; }
          .report-title { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
          .badge-live { background: var(--primary); padding: 4px 12px; border-radius: 6px; font-size: 0.75rem; font-weight: 800; }
          .metadata-bar { display: flex; gap: 32px; }
          .meta-info { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-muted); }
          .stats-dashboard { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
          .stat-card h3 { font-size: 0.95rem; margin-bottom: 20px; color: var(--text-muted); font-weight: 600; }
          .metric-row { display: flex; justify-content: space-between; margin-bottom: 12px; }
          .metric { display: flex; flex-direction: column; }
          .m-label { font-size: 0.75rem; color: var(--text-muted); }
          .m-value { font-size: 1.5rem; font-weight: 700; }
          .m-value.success { color: #22c55e; }
          .m-value.warning { color: #f59e0b; }
          .progress-mini { height: 6px; background: rgba(255, 255, 255, 0.05); border-radius: 3px; overflow: hidden; }
          .progress-mini .fill { height: 100%; background: #6366f1; }
          .progress-mini .fill.warn { background: #f59e0b; }
          .chart-container { display: flex; align-items: center; gap: 16px; }
          .chart-legend { display: flex; flex-direction: column; gap: 8px; font-size: 0.75rem; }
          .chart-legend span { width: 8px; height: 8px; display: inline-block; border-radius: 50%; }
          .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
          .summary-badges { display: flex; gap: 12px; }
          .s-badge { padding: 4px 12px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; }
          .s-badge.pass { background: rgba(34, 197, 94, 0.1); color: #22c55e; }
          .s-badge.fail { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
          .report-case-item { background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 12px; transition: 0.2s; }
          .report-case-item.pass { border-left: 4px solid #22c55e; }
          .report-case-item.fail { border-left: 4px solid #ef4444; }
          .case-main { display: flex; align-items: center; gap: 16px; }
          .case-info { display: flex; flex-direction: column; gap: 2px; }
          .case-info .id { font-size: 0.75rem; color: var(--text-muted); font-family: monospace; }
          .case-logs-toggle { margin-left: auto; font-size: 0.75rem; color: var(--primary); cursor: pointer; }
          .error-msg { margin-top: 12px; background: rgba(239, 68, 68, 0.1); color: #ef4444; padding: 12px; border-radius: 8px; font-size: 0.85rem; }
          .log-viewer { margin-top: 12px; background: #000; padding: 20px; border-radius: 8px; font-size: 0.85rem; color: #94a3b8; max-height: 250px; overflow-y: auto; white-space: pre-wrap; line-height: 1.6; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="report-history-view flex-col gap-24">
      <div className="toolbar flex-sb">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="搜索报告、版本或应用..." />
        </div>
        <button className="btn-secondary"><Filter size={18} /> <span>高级查询</span></button>
      </div>

      <div className="reports-grid">
        {reports.map(r => (
          <div key={r.id} className="report-card glass-card" onClick={() => setSelectedReportId(r.id)}>
            <div className="card-top flex-sb">
              <div className="card-id code">{r.id}</div>
              <span className={`status-tag ${r.status}`}>
                {r.status === 'passed' ? 'Success' : 'Failed'}
              </span>
            </div>
            <div className="card-content">
              <h3>{r.app}</h3>
              <p className="version-info">版本: <span className="highlight">{r.version}</span></p>
              <div className="card-meta">
                <div className="meta-item"><User size={14} /> {r.executor}</div>
                <div className="meta-item"><Calendar size={14} /> {r.date}</div>
                <div className="meta-item"><Clock size={14} /> {r.duration}</div>
              </div>
            </div>
            <div className="card-footer flex-sb">
              <div className="mini-stats">
                <span className="success">{r.cases.filter(c => c.status === 'pass').length} Pass</span>
                <span className="error">{r.cases.filter(c => c.status === 'fail').length} Fail</span>
              </div>
              <div className="view-link">详情 <ArrowRight size={14} /></div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .reports-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }
        .report-card {
          padding: 24px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .report-card:hover {
          transform: translateY(-8px);
          border-color: var(--primary);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
        }
        .card-id { font-size: 0.75rem; color: var(--text-muted); opacity: 0.7; }
        .status-tag { padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; }
        .status-tag.passed { background: rgba(34, 197, 94, 0.1); color: #22c55e; border: 1px solid rgba(34, 197, 94, 0.2); }
        .status-tag.failed { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.2); }
        .card-content h3 { margin-bottom: 8px; }
        .version-info { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px; }
        .highlight { color: var(--primary); font-weight: 600; }
        .card-meta { display: flex; flex-direction: column; gap: 6px; }
        .meta-item { display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: var(--text-muted); opacity: 0.8; }
        .card-footer { margin-top: auto; padding-top: 16px; border-top: 1px solid var(--border); }
        .mini-stats { display: flex; gap: 12px; font-size: 0.75rem; font-weight: 700; }
        .mini-stats .success { color: #22c55e; }
        .mini-stats .error { color: #ef4444; }
        .view-link { display: flex; align-items: center; gap: 6px; color: var(--primary); font-size: 0.85rem; font-weight: 600; }
      `}</style>
    </div>
  );
};

export default TestReport;
