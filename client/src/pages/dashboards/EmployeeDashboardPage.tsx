import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import EmployeePortal from '../EmployeePortal';
import Performance from '../Performance';
import Attendance from '../Attendance';
import AccessDenied from '../../components/AccessDenied';
import { useStore } from '../../store/useStore';
import { Role } from '../../types';

const PAGE_PERMISSIONS: Record<string, Role[]> = {
  'emp-dashboard': [Role.EMPLOYEE],
  'emp-leaves': [Role.EMPLOYEE],
  'performance': [Role.ADMIN, Role.HR, Role.EMPLOYEE],
  'attendance': [Role.ADMIN, Role.HR, Role.EMPLOYEE],
};

const EmployeeDashboardPage: React.FC = () => {
  const { user } = useStore();
  const [activePage, setActivePage] = useState<string>('emp-dashboard');

  const allowedRoles = PAGE_PERMISSIONS[activePage] || [];
  const hasPermission = user ? allowedRoles.includes(user.role) : false;

  const renderContent = () => {
    if (!hasPermission) {
      return <AccessDenied />;
    }

    switch (activePage) {
      case 'emp-dashboard':
      case 'emp-leaves':
        return <EmployeePortal />;
      case 'performance':
        return <Performance />;
      case 'attendance':
        return <Attendance />;
      default:
        return <div className="p-10 text-center text-gray-500">Page under construction</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default EmployeeDashboardPage;
