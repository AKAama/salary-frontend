// pages/home/home.js
const api = require('../../api/request.js');

Page({
  data: {
    userInfo: null,
    stats: {
      employeeCount: 0,
      departmentCount: 0,
      payrollCount: 0,
      pendingPayment: 0
    },
    recentPayrolls: []
  },

  onShow() {
    this.loadData();
  },

  async loadData() {
    try {
      // Get user info
      const userInfo = wx.getStorageSync('userInfo');
      this.setData({ userInfo });

      // Get departments count
      const departments = await api.getDepartments();

      // Get employees count
      const employees = await api.getEmployees({ page_size: 1 });

      // Get payrolls
      const payrolls = await api.getPayrolls({ page_size: 5 });

      this.setData({
        stats: {
          employeeCount: employees.total || 0,
          departmentCount: departments.length || 0,
          payrollCount: payrolls.total || 0,
          pendingPayment: 0
        },
        recentPayrolls: payrolls.items || []
      });
    } catch (err) {
      console.error('Load data error:', err);
    }
  },

  // Navigation handlers
  goToEmployeeList() {
    wx.navigateTo({ url: '/pages/employee/list/list' });
  },

  goToPayrollList() {
    wx.navigateTo({ url: '/pages/payroll/list/list' });
  },

  goToGeneratePayroll() {
    wx.navigateTo({ url: '/pages/payroll/generate/generate' });
  },

  goToPaymentList() {
    wx.navigateTo({ url: '/pages/payment/list/list' });
  },

  // Logout
  handleLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          app.logout();
        }
      }
    });
  }
});
