// pages/payroll/generate/generate.js
const api = require('../../../api/request.js');

Page({
  data: {
    month: '',
    departments: [],
    selectedDepartments: [],
    remark: '',
    loading: false
  },

  onLoad() {
    this.loadDepartments();
    // Default to current month
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    this.setData({ month });
  },

  async loadDepartments() {
    try {
      const res = await api.getDepartments();
      this.setData({ departments: res });
    } catch (err) {
      wx.showToast({ title: '获取部门失败', icon: 'none' });
    }
  },

  onMonthChange(e) {
    this.setData({ month: e.detail.value });
  },

  onDepartmentChange(e) {
    this.setData({ selectedDepartments: e.detail.value });
  },

  onRemarkInput(e) {
    this.setData({ remark: e.detail.value });
  },

  async handleGenerate() {
    const { month } = this.data;
    if (!month) {
      wx.showToast({ title: '请选择月份', icon: 'none' });
      return;
    }

    this.setData({ loading: true });

    try {
      // Get department IDs
      const departmentIds = this.data.selectedDepartments.map(index => {
        return this.data.departments[index]?.id;
      }).filter(id => id);

      const result = await api.generatePayroll({
        month,
        department_ids: departmentIds.length > 0 ? departmentIds : undefined,
        remark: this.data.remark
      });

      wx.showToast({
        title: `生成成功，${result.total_count}人`,
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateBack();
      }, 1000);
    } catch (err) {
      wx.showToast({
        title: err.detail || '生成失败',
        icon: 'none'
      });
    } finally {
      this.setData({ loading: false });
    }
  }
});
