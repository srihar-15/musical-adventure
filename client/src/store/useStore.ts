import { create } from 'zustand';
import { Employee, LeaveRequest, Role, LeaveStatus, AuditLog, PerformanceReview, Notification, AttendanceRecord, DepartmentBudget } from '../types';
import { authService, employeeService, leaveService, attendanceService, auditService, performanceService, notificationService } from '../services/api';

interface AppState {
    user: Employee | null;
    employees: Employee[];
    leaves: LeaveRequest[];
    logs: AuditLog[];
    reviews: PerformanceReview[];
    notifications: Notification[];
    attendance: AttendanceRecord[];
    budgets: DepartmentBudget[];

    isLoading: boolean;
    error: string | null;

    // Actions
    fetchInitialData: () => Promise<void>;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;

    // Modifiers
    addEmployee: (emp: Partial<Employee>) => Promise<void>;
    updateEmployee: (id: string, updates: Partial<Employee>) => Promise<void>;
    deleteEmployee: (id: string) => Promise<void>;
    addLeaveRequest: (req: Partial<LeaveRequest>) => Promise<void>;
    updateLeaveStatus: (id: string, status: LeaveStatus) => Promise<void>;
    addPerformanceReview: (review: Partial<PerformanceReview>) => Promise<void>;
    updateDepartmentBudget: (department: string, amount: number) => Promise<void>;

    // Attendance
    checkIn: () => Promise<void>;
    checkOut: () => Promise<void>;

    // Notifications
    markNotificationRead: (id: string) => Promise<void>;
    addNotification: (userId: string, message: string, type: 'info' | 'success' | 'warning' | 'error') => void;

    // Audit
    logAction: (action: string, target: string, details?: string) => void; // Kept for local optimistic logging if needed, or remove
}

// Helper to map backend data to frontend types
const mapEmployee = (data: any): Employee => ({
    id: data._id,
    name: data.name,
    email: data.userId?.email || '',
    role: data.userId?.role as Role,
    department: data.department,
    salary: data.salary,
    joinDate: data.dateOfJoining,
    avatar: data.avatar || `https://ui-avatars.com/api/?name=${data.name}`,
    leaveBalance: data.leaveBalance || { vacation: 0, sick: 0, personal: 0 }
});

const mapLeave = (data: any): LeaveRequest => ({
    id: data._id,
    employeeId: data.employee?._id || data.employee,
    employeeName: data.employee?.name || 'Unknown',
    type: data.type,
    startDate: data.startDate,
    endDate: data.endDate,
    reason: data.reason,
    status: data.status as LeaveStatus
});

const mapAttendance = (data: any): AttendanceRecord => ({
    id: data._id,
    employeeId: data.employee?._id || data.employee,
    employeeName: data.employee?.name || 'Unknown',
    date: data.date,
    checkIn: data.checkIn,
    checkOut: data.checkOut,
    status: data.status,
    totalHours: data.totalHours || 0
});

const mapReview = (data: any): PerformanceReview => ({
    id: data._id,
    employeeId: data.employee?._id || data.employee,
    reviewerId: data.reviewer?._id || data.reviewer,
    reviewerName: data.reviewer?.name || 'Unknown',
    rating: data.rating,
    feedback: data.comments,
    goals: [], // Backend doesn't have goals yet
    date: data.createdAt
});

const mapNotification = (data: any): Notification => ({
    id: data._id,
    userId: data.recipient,
    message: data.message,
    type: 'info', // Default
    isRead: data.isRead,
    timestamp: data.createdAt
});

export const useStore = create<AppState>((set, get) => ({
    user: null,
    employees: [],
    leaves: [],
    logs: [],
    reviews: [],
    notifications: [],
    attendance: [],
    budgets: [], // Mock budgets for now as backend doesn't have full budget CRUD yet
    isLoading: false,
    error: null,

    fetchInitialData: async () => {
        set({ isLoading: true });
        try {
            const [emps, leaves, att, reviews, notifs] = await Promise.all([
                employeeService.getAll(),
                leaveService.getAll(),
                attendanceService.getAll(),
                performanceService.getAll(),
                notificationService.getMyNotifications()
            ]);

            set({
                employees: emps.map(mapEmployee),
                leaves: leaves.map(mapLeave),
                attendance: att.map(mapAttendance),
                reviews: reviews.map(mapReview),
                notifications: notifs.map(mapNotification),
                isLoading: false
            });
        } catch (error) {
            console.error("Failed to fetch data:", error);
            set({ isLoading: false, error: "Failed to connect to server" });
        }
    },

    login: async (email, password) => {
        try {
            const data = await authService.login(email, password);
            // We need to fetch the full employee details for the logged in user
            // The login response gives us { _id, email, role, token } (User object)
            // But we need the Employee object for 'user' state

            // If the user is an employee, we can find their employee record
            // But wait, login returns User. User has employeeId.
            // We should probably fetch the employee record using that ID.

            // For now, let's fetch all employees and find the one matching the user email
            // This is a bit inefficient but works for now.
            const emps = await employeeService.getAll();
            const currentUser = emps.find((e: any) => e.userId?.email === email);

            if (currentUser) {
                set({ user: mapEmployee(currentUser) });
                return true;
            }
            return false;
        } catch (error) {
            console.error("Login failed:", error);
            return false;
        }
    },

    logout: () => {
        authService.logout();
        set({ user: null, employees: [], leaves: [] });
    },

    addEmployee: async (empData) => {
        try {
            const saved = await employeeService.create(empData);
            set(state => ({ employees: [...state.employees, mapEmployee(saved)] }));
        } catch (error) {
            console.error("Add employee failed:", error);
        }
    },

    updateEmployee: async (id, updates) => {
        try {
            const saved = await employeeService.update(id, updates);
            set(state => ({
                employees: state.employees.map(e => e.id === id ? mapEmployee(saved) : e)
            }));
        } catch (error) {
            console.error("Update employee failed:", error);
        }
    },

    deleteEmployee: async (id) => {
        try {
            await employeeService.delete(id);
            set(state => ({ employees: state.employees.filter(e => e.id !== id) }));
        } catch (error) {
            console.error("Delete employee failed:", error);
        }
    },

    addLeaveRequest: async (req) => {
        try {
            const saved = await leaveService.create(req);
            set(state => ({ leaves: [mapLeave(saved), ...state.leaves] }));
        } catch (error) {
            console.error("Add leave failed:", error);
        }
    },

    updateLeaveStatus: async (id, status) => {
        try {
            let saved;
            if (status === LeaveStatus.APPROVED) {
                saved = await leaveService.approve(id);
            } else if (status === LeaveStatus.REJECTED) {
                saved = await leaveService.reject(id, "Rejected by HR/Admin");
            }

            if (saved) {
                set(state => ({
                    leaves: state.leaves.map(l => l.id === id ? mapLeave(saved) : l)
                }));
            }
        } catch (error) {
            console.error("Update leave status failed:", error);
        }
    },

    addPerformanceReview: async (review) => {
        try {
            const saved = await performanceService.create(review);
            set(state => ({ reviews: [mapReview(saved), ...state.reviews] }));
        } catch (error) {
            console.error("Add review failed:", error);
        }
    },

    updateDepartmentBudget: async (department, amount) => {
        // Mock implementation as backend doesn't support this yet
        set(state => ({
            budgets: state.budgets.map(b => b.department === department ? { ...b, allocated: amount } : b)
        }));
    },

    checkIn: async () => {
        try {
            const saved = await attendanceService.checkIn();
            set(state => ({ attendance: [mapAttendance(saved), ...state.attendance] }));
        } catch (error) {
            console.error("Check-in failed:", error);
        }
    },

    checkOut: async () => {
        try {
            const saved = await attendanceService.checkOut();
            set(state => ({
                attendance: state.attendance.map(a => a.id === saved._id ? mapAttendance(saved) : a)
            }));
        } catch (error) {
            console.error("Check-out failed:", error);
        }
    },

    markNotificationRead: async (id) => {
        try {
            await notificationService.markAsRead(id);
            set(state => ({
                notifications: state.notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
            }));
        } catch (error) {
            console.error("Mark read failed:", error);
        }
    },

    addNotification: (userId, message, type) => {
        const newNotif: Notification = {
            id: Date.now().toString(),
            userId,
            message,
            type,
            isRead: false,
            timestamp: new Date().toISOString()
        };
        set(state => ({ notifications: [newNotif, ...state.notifications] }));
    },

    logAction: (action, target, details) => {
        // Optional: Could send to backend audit log explicitly if not handled by backend automatically
    }
}));
