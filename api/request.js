// api/request.js - HTTP Request Utility

const app = getApp();

const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token');

    wx.request({
      url: `${app.globalData.baseUrl}${options.url}`,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else if (res.statusCode === 401) {
          // Unauthorized - clear token and redirect to login
          wx.removeStorageSync('token');
          wx.redirectTo({
            url: '/pages/login/login'
          });
          reject(new Error('Unauthorized'));
        } else {
          reject(res.data);
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
        reject(err);
      }
    });
  });
};

// API Methods
export const api = {
  // Auth
  login: (data) => request({ url: '/auth/login', method: 'POST', data }),
  register: (data) => request({ url: '/auth/register', method: 'POST', data }),
  getUserInfo: () => request({ url: '/auth/me', method: 'GET' }),

  // Tenant
  getTenant: () => request({ url: '/tenants/me', method: 'GET' }),
  updateTenant: (data) => request({ url: '/tenants/me', method: 'PUT', data }),

  // Department
  getDepartments: () => request({ url: '/departments', method: 'GET' }),
  createDepartment: (data) => request({ url: '/departments', method: 'POST', data }),
  updateDepartment: (id, data) => request({ url: `/departments/${id}`, method: 'PUT', data }),
  deleteDepartment: (id) => request({ url: `/departments/${id}`, method: 'DELETE' }),

  // Employee
  getEmployees: (params) => request({ url: '/employees', method: 'GET', data: params }),
  getEmployee: (id) => request({ url: `/employees/${id}`, method: 'GET' }),
  createEmployee: (data) => request({ url: '/employees', method: 'POST', data }),
  updateEmployee: (id, data) => request({ url: `/employees/${id}`, method: 'PUT', data }),
  deleteEmployee: (id) => request({ url: `/employees/${id}`, method: 'DELETE' }),

  // Salary Template
  getSalaryTemplates: () => request({ url: '/salary/templates', method: 'GET' }),
  getSalaryTemplate: (id) => request({ url: `/salary/templates/${id}`, method: 'GET' }),
  createSalaryTemplate: (data) => request({ url: '/salary/templates', method: 'POST', data }),
  updateSalaryTemplate: (id, data) => request({ url: `/salary/templates/${id}`, method: 'PUT', data }),
  deleteSalaryTemplate: (id) => request({ url: `/salary/templates/${id}`, method: 'DELETE' }),

  // Salary Records
  getSalaryRecords: (employeeId) => request({ url: `/salary/records/${employeeId}`, method: 'GET' }),
  createSalaryRecord: (data) => request({ url: '/salary/records', method: 'POST', data }),
  deleteSalaryRecord: (id) => request({ url: `/salary/records/${id}`, method: 'DELETE' }),

  // WeChat Config
  getWeChatConfig: () => request({ url: '/wechat/config', method: 'GET' }),
  createWeChatConfig: (data) => request({ url: '/wechat/config', method: 'POST', data }),
  updateWeChatConfig: (id, data) => request({ url: `/wechat/config/${id}`, method: 'PUT', data }),

  // Payroll
  getPayrolls: (params) => request({ url: '/payrolls', method: 'GET', data: params }),
  getPayroll: (id) => request({ url: `/payrolls/${id}`, method: 'GET' }),
  generatePayroll: (data) => request({ url: '/payrolls/generate', method: 'POST', data }),
  payPayroll: (id) => request({ url: `/payrolls/${id}/pay`, method: 'POST' }),

  // Payment
  getPayments: (params) => request({ url: '/payments', method: 'GET', data: params }),
  retryPayment: (id) => request({ url: `/payments/${id}/retry`, method: 'POST' }),
};

export default api;
