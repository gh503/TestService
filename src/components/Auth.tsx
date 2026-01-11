import React, { useState } from 'react';
import { LogIn, UserPlus, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthProps {
    onLogin: () => void;
}

export const AuthPage: React.FC<AuthProps> = ({ onLogin }) => {
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        username: '',
        confirmPassword: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate auth logic
        onLogin();
    };

    return (
        <div className="auth-container">
            <div className="auth-glass-card">
                <div className="auth-header">
                    <div className="auth-logo">ETSP</div>
                    <h2>{mode === 'login' ? '欢迎回来' : '开启测试之旅'}</h2>
                    <p>{mode === 'login' ? '请登录以继续使用企业测试服务' : '创建一个新账号以开始管理您的测试资产'}</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {mode === 'register' && (
                        <div className="input-group">
                            <label><User size={16} /> 用户名</label>
                            <input
                                type="text"
                                placeholder="请输入用户名"
                                required
                                value={formData.username}
                                onChange={e => setFormData({ ...formData, username: e.target.value })}
                            />
                        </div>
                    )}

                    <div className="input-group">
                        <label><Mail size={16} /> 邮箱地址</label>
                        <input
                            type="email"
                            placeholder="name@company.com"
                            required
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="input-group">
                        <label><Lock size={16} /> 登录密码</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            required
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    {mode === 'register' && (
                        <div className="input-group">
                            <label><ShieldCheck size={16} /> 确认密码</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                required
                                value={formData.confirmPassword}
                                onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                            />
                        </div>
                    )}

                    <button type="submit" className="auth-submit-btn">
                        {mode === 'login' ? '立即登录' : '注册账号'}
                        <ArrowRight size={18} />
                    </button>
                </form>

                <div className="auth-footer">
                    {mode === 'login' ? (
                        <p>还没有账号？ <button onClick={() => setMode('register')}>立即注册</button></p>
                    ) : (
                        <p>已经有账号了？ <button onClick={() => setMode('login')}>返回登录</button></p>
                    )}
                </div>
            </div>

            <style>{`
        .auth-container {
          height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent),
                      radial-gradient(circle at bottom left, rgba(79, 70, 229, 0.1), transparent);
        }

        .auth-glass-card {
          width: 100%;
          max-width: 440px;
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .auth-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .auth-logo {
          display: inline-block;
          background: var(--primary);
          color: white;
          padding: 6px 12px;
          border-radius: 10px;
          font-weight: 800;
          font-size: 1.1rem;
          margin-bottom: 20px;
        }

        .auth-header h2 {
          font-size: 1.75rem;
          margin-bottom: 8px;
        }

        .auth-header p {
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .input-group label {
          font-size: 0.85rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .input-group input {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 12px 16px;
          color: white;
          outline: none;
          transition: border-color 0.2s;
        }

        .input-group input:focus {
          border-color: var(--primary);
        }

        .auth-submit-btn {
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 14px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 12px;
          transition: transform 0.2s, background 0.2s;
        }

        .auth-submit-btn:hover {
          background: var(--primary-hover);
          transform: translateY(-2px);
        }

        .auth-footer {
          margin-top: 32px;
          text-align: center;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .auth-footer button {
          background: transparent;
          border: none;
          color: var(--primary);
          font-weight: 600;
          cursor: pointer;
          padding: 0 4px;
        }

        .auth-footer button:hover {
          text-decoration: underline;
        }
      `}</style>
        </div>
    );
};
