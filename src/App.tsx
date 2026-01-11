import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  Smartphone,
  AppWindow,
  ClipboardList,
  Tags,
  History,
  BarChart3,
  PlayCircle,
  Menu,
  ChevronRight,
  Users,
  ShieldCheck,
  LogIn
} from 'lucide-react';

import AppManagement from './components/AppManagement';
import TestCaseManagement from './components/TestCaseManagement';
import TestReport from './components/TestReport';
import TestLabelManagement from './components/Tags';
import TestVersionManagement from './components/Versions';
import { TaskExecution, DeviceManagement } from './components/Extras';
import { UserManagement, PermissionManagement } from './components/UserPermission';
import { AuthPage } from './components/Auth';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserMenuOpen]);

  const navItems = [
    { id: 'dashboard', label: '仪表盘', icon: <LayoutDashboard size={20} /> },
    { id: 'devices', label: '测试设备', icon: <Smartphone size={20} /> },
    { id: 'apps', label: '测试应用', icon: <AppWindow size={20} /> },
    { id: 'cases', label: '测试用例', icon: <ClipboardList size={20} /> },
    { id: 'tags', label: '测试标签', icon: <Tags size={20} /> },
    { id: 'versions', label: '测试版本', icon: <History size={20} /> },
    { id: 'tasks', label: '任务执行', icon: <PlayCircle size={20} /> },
    { id: 'reports', label: '测试报告', icon: <BarChart3 size={20} /> },
    { id: 'users', label: '用户管理', icon: <Users size={20} /> },
    { id: 'perms', label: '权限管理', icon: <ShieldCheck size={20} /> },
  ];

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsUserMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="flex-col gap-24">
            <div className="grid-3 gap-24">
              <div className="glass-card stat-summary">
                <span className="label">活跃设备</span>
                <span className="value">12 / 15</span>
              </div>
              <div className="glass-card stat-summary">
                <span className="label">今日任务</span>
                <span className="value">28</span>
              </div>
              <div className="glass-card stat-summary">
                <span className="label">缺陷密度</span>
                <span className="value">0.42</span>
              </div>
            </div>
            <div className="glass-card welcome-hero">
              <h2>欢迎回来，管理员</h2>
              <p>系统运行状态正常，当前正在执行 2 个自动化测试任务。</p>
            </div>
          </div>
        );
      case 'apps': return <AppManagement />;
      case 'cases': return <TestCaseManagement />;
      case 'tags': return <TestLabelManagement />;
      case 'versions': return <TestVersionManagement />;
      case 'reports': return <TestReport />;
      case 'tasks': return <TaskExecution />;
      case 'devices': return <DeviceManagement />;
      case 'users': return <UserManagement />;
      case 'perms': return <PermissionManagement />;
      default: return null;
    }
  };

  if (!isLoggedIn) {
    return <AuthPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className={`layout ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">ETSP</div>
          {!isSidebarCollapsed && <span>企业测试服务</span>}
        </div>

        <button
          className="sidebar-toggle"
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          title={isSidebarCollapsed ? "展开" : "折叠"}
        >
          <Menu size={20} />
        </button>

        <nav>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              title={isSidebarCollapsed ? item.label : ''}
            >
              <div className="nav-icon">{item.icon}</div>
              {!isSidebarCollapsed && <span className="nav-label">{item.label}</span>}
              {!isSidebarCollapsed && activeTab === item.id && <ChevronRight size={16} className="active-indicator" />}
            </button>
          ))}
        </nav>
      </aside>

      <main className="content">
        <header>
          <h1>{navItems.find(i => i.id === activeTab)?.label}</h1>
          <div className="header-right">
            <div className="user-profile-wrapper" ref={userMenuRef}>
              <div className="user-profile" onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}>
                <div className="avatar">AD</div>
                <span>管理员</span>
              </div>

              {isUserMenuOpen && (
                <div className="user-dropdown glass-card">
                  <div className="dropdown-header">
                    <strong>系统管理员</strong>
                    <span className="code">admin@etsp.com</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item"><Users size={16} /> 个人资料</button>
                  <button className="dropdown-item"><ShieldCheck size={16} /> 安全设置</button>
                  <button className="dropdown-item"><History size={16} /> 登录日志</button>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item danger" onClick={handleLogout}>
                    <LogIn size={16} style={{ transform: 'rotate(180deg)' }} /> 退出登录
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="view-container">
          {renderContent()}
        </section>
      </main>

      <style>{`
        .user-profile-wrapper {
          position: relative;
        }
        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          padding: 6px 12px;
          border-radius: 12px;
          transition: background 0.2s;
        }
        .user-profile:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .user-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 220px;
          z-index: 1000;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          animation: dropdownFade 0.2s ease-out;
        }
        @keyframes dropdownFade {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dropdown-header {
          padding: 12px;
          display: flex;
          flex-direction: column;
        }
        .dropdown-header strong { font-size: 0.9rem; }
        .dropdown-header span { font-size: 0.75rem; color: var(--text-muted); }
        .dropdown-divider {
          height: 1px;
          background: var(--border);
          margin: 4px 0;
        }
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          border-radius: 8px;
          font-size: 0.85rem;
          transition: all 0.2s;
          text-align: left;
        }
        .dropdown-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-main);
        }
        .dropdown-item.danger {
          color: #ef4444;
        }
        .dropdown-item.danger:hover {
          background: rgba(239, 68, 68, 0.1);
        }
        .header-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .logout-btn {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-muted);
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.2);
        }
        .layout {
          display: flex;
          height: 100vh;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .sidebar {
          width: 260px;
          background: var(--bg-dark);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          padding: 20px 0;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .sidebar-collapsed .sidebar {
          width: 80px;
        }

        .logo {
          padding: 0 24px 30px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          font-size: 1.2rem;
          overflow: hidden;
          white-space: nowrap;
        }

        .sidebar-collapsed .logo {
          padding: 0 0 30px;
          justify-content: center;
        }

        .logo-icon {
          background: var(--primary);
          padding: 4px 8px;
          border-radius: 8px;
          font-size: 0.9rem;
          min-width: 42px;
          text-align: center;
        }

        .sidebar-toggle {
          position: absolute;
          right: -12px;
          top: 75px;
          width: 24px;
          height: 24px;
          background: var(--primary);
          border: none;
          border-radius: 50%;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
        }

        .sidebar-collapsed .sidebar-toggle {
           right: -12px;
        }

        nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 0 12px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.2s;
          text-align: left;
          width: 100%;
          font-size: 0.95rem;
          overflow: hidden;
          white-space: nowrap;
        }

        .sidebar-collapsed .nav-item {
          padding: 12px;
          justify-content: center;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-main);
        }

        .nav-item.active {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
        }

        .active-indicator {
          margin-left: auto;
        }

        .content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          background: var(--bg-deep);
        }

        header {
          height: 70px;
          padding: 0 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
          flex-shrink: 0;
        }
        
        header h1 {
          font-size: 1.5rem;
          font-weight: 600;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          background: var(--bg-dark);
          border: 1px solid var(--border);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .view-container {
          padding: 40px;
          flex: 1;
        }

        .flex-col { display: flex; flex-direction: column; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); }
        .gap-24 { gap: 24px; }
        .stat-summary { padding: 32px; text-align: center; }
        .stat-summary .label { color: var(--text-muted); font-size: 0.9rem; }
        .stat-summary .value { font-size: 2.5rem; font-weight: 700; color: var(--primary); display: block; margin-top: 8px; }
        .welcome-hero { padding: 48px; background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(30, 41, 59, 0.7)); border-radius: 16px; }

        .glass-card {
          background: var(--bg-card);
          backdrop-filter: var(--glass);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .glass-card h2 {
          margin-bottom: 16px;
        }
      `}</style>
    </div>
  );
};

export default App;
