import React, { useState } from 'react';
import { Users, ShieldCheck, UserPlus, ShieldAlert, Edit2, Trash2, Key } from 'lucide-react';

export const UserManagement: React.FC = () => {
    const [users] = useState([
        { id: 'U001', name: '管理员', email: 'admin@etsp.com', role: '超级管理员', status: 'active', department: '技术部' },
        { id: 'U002', name: '张三', email: 'zhangsan@etsp.com', role: '高级QA', status: 'active', department: '质量部' },
        { id: 'U003', name: '李四', email: 'lisi@etsp.com', role: '研发工程师', status: 'active', department: '研发部' },
        { id: 'U004', name: '王五', email: 'wangwu@etsp.com', role: '产品经理', status: 'inactive', department: '产品部' },
    ]);

    return (
        <div className="user-mgmt flex-col gap-24">
            <div className="toolbar flex-sb">
                <div className="search-box">
                    <input type="text" placeholder="搜索用户名或邮箱..." />
                </div>
                <button className="btn-primary"><UserPlus size={18} /> <span>邀请用户</span></button>
            </div>

            <div className="user-grid">
                {users.map(user => (
                    <div key={user.id} className="user-card glass-card">
                        <div className="user-card-header">
                            <div className="user-avatar-large">{user.name.charAt(0)}</div>
                            <div className={`user-status-indicator ${user.status}`} title={user.status === 'active' ? '在线' : '离线'}></div>
                        </div>

                        <div className="user-card-body">
                            <h3 className="user-name">{user.name}</h3>
                            <p className="user-email">{user.email}</p>
                            <div className="user-info-rows">
                                <div className="info-row"><span className="label">ID:</span> <span className="value code">{user.id}</span></div>
                                <div className="info-row"><span className="label">部门:</span> <span className="value">{user.department}</span></div>
                                <div className="info-row"><span className="label">角色:</span> <span className="value role-tag">{user.role}</span></div>
                            </div>
                        </div>

                        <div className="user-card-footer">
                            <div className="action-group">
                                <button className="btn-icon" title="编辑资料"><Edit2 size={16} /></button>
                                <button className="btn-icon" title="重置密码"><Key size={16} /></button>
                                <button className="btn-icon danger" title="删除用户"><Trash2 size={16} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .user-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
        .user-card {
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        .user-card:hover {
          transform: translateY(-8px);
          border-color: var(--primary);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
        }
        .user-card-header {
          position: relative;
          margin-bottom: 20px;
        }
        .user-avatar-large {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), #818cf8);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          font-weight: 700;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
        }
        .user-status-indicator {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid var(--bg-card);
        }
        .user-status-indicator.active { background: #22c55e; }
        .user-status-indicator.inactive { background: #94a3b8; }
        
        .user-name { font-size: 1.25rem; margin-bottom: 4px; }
        .user-email { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px; }
        
        .user-info-rows {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 24px;
          background: rgba(255, 255, 255, 0.03);
          padding: 12px;
          border-radius: 12px;
        }
        .info-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
        }
        .info-row .label { color: var(--text-muted); }
        .role-tag {
          color: var(--primary);
          font-weight: 600;
        }
        
        .user-card-footer {
          width: 100%;
          border-top: 1px solid var(--border);
          padding-top: 16px;
          margin-top: auto;
        }
        .action-group {
          display: flex;
          justify-content: center;
          gap: 20px;
        }
        .action-group .btn-icon {
          color: var(--text-muted);
          transition: 0.2s;
        }
        .action-group .btn-icon:hover { color: var(--primary); }
        .action-group .danger:hover { color: #ef4444; }
      `}</style>
        </div>
    );
};

export const PermissionManagement: React.FC = () => {
    const roles = [
        { title: '超级管理员', desc: '拥有系统所有模块的完全访问与操作权限', targets: 'All Modules' },
        { title: '质量管理员 (QA Admin)', desc: '管理测试用例、报告与执行方案', targets: 'Apps, Cases, Reports, Tasks' },
        { title: '研发工程师 (Dev)', desc: '查看用例统计、测试报告，上传构建版本', targets: 'Apps, Versions, Reports' },
        { title: '产品/运营 (PO/Ops)', desc: '查看报表，创建基础测试申请', targets: 'Dashboard, Reports' },
    ];

    return (
        <div className="perm-mgmt flex-col gap-24">
            <div className="grid-2 gap-24">
                {roles.map(role => (
                    <div key={role.title} className="glass-card role-card">
                        <div className="role-card-header">
                            <div className="role-icon-box"><ShieldCheck size={24} /></div>
                            <div>
                                <h3>{role.title}</h3>
                                <p className="role-targets">{role.targets}</p>
                            </div>
                        </div>
                        <p className="role-desc">{role.desc}</p>
                        <div className="role-card-footer">
                            <button className="btn-secondary">配置权限</button>
                            <button className="btn-text">成员列表</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-card perm-audit">
                <div className="flex-sb mb-16">
                    <h3>权限变更审计</h3>
                    <button className="btn-text">查看全部</button>
                </div>
                <div className="audit-list">
                    <div className="audit-item">
                        <ShieldAlert size={16} className="text-warning" />
                        <span>管理员 修改了 研发工程师 的“删除用例”权限</span>
                        <span className="audit-time">10分钟前</span>
                    </div>
                </div>
            </div>

            <style>{`
        .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); }
        .role-card { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
        .role-card-header { display: flex; gap: 16px; align-items: center; }
        .role-icon-box { 
          width: 48px; 
          height: 48px; 
          background: rgba(99, 102, 241, 0.1); 
          border-radius: 12px; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          color: var(--primary);
        }
        .role-targets { font-size: 0.75rem; color: var(--primary); font-family: monospace; }
        .role-desc { font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; }
        .role-card-footer { display: flex; gap: 16px; margin-top: auto; padding-top: 16px; border-top: 1px solid var(--border); }
        .perm-audit { padding: 24px; }
        .audit-item { display: flex; align-items: center; gap: 12px; font-size: 0.85rem; padding: 12px 0; border-bottom: 1px solid var(--border); }
        .audit-time { margin-left: auto; color: var(--text-muted); }
        .text-warning { color: #f59e0b; }
        .mb-16 { margin-bottom: 16px; }
      `}</style>
        </div>
    );
};
