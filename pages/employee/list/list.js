// pages/employee/list/list.js
const api = require('../../../api/request.js');

Page({
  data: {
    employees: [],
    total: 0,
    page: 1,
    pageSize: 20,
    loading: false,
    hasMore: true,
    keyword: ''
  },

  onLoad() {
    this.loadEmployees();
  },

  onShow() {
    // Reload when page shows
    this.setData({ page: 1, employees: [] });
    this.loadEmployees();
  },

  async loadEmployees() {
    if (this.data.loading || !this.data.hasMore) return;

    this.setData({ loading: true });

    try {
      const res = await api.getEmployees({
        page: this.data.page,
        page_size: this.data.pageSize,
        keyword: this.data.keyword
      });

      this.setData({
        employees: this.data.page === 1 ? res.items : [...this.data.employees, ...res.items],
        total: res.total,
        hasMore: res.items.length >= this.data.pageSize,
        loading: false
      });
    } catch (err) {
      this.setData({ loading: false });
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // Load more
  onReachBottom() {
    if (this.data.hasMore) {
      this.setData({ page: this.data.page + 1 });
      this.loadEmployees();
    }
  },

  // Search
  onSearch(e) {
    this.setData({ keyword: e.detail.value, page: 1, employees: [] });
    this.loadEmployees();
  },

  // Add employee
  goToAdd() {
    wx.navigateTo({ url: '/pages/employee/add/add' });
  },

  // Edit employee
  goToEdit(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/employee/edit/edit?id=${id}` });
  },

  // Delete employee
  async deleteEmployee(e) {
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '确认删除',
      content: '确定要删除该员工吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            await api.deleteEmployee(id);
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
            // Reload
            this.setData({ page: 1, employees: [] });
            this.loadEmployees();
          } catch (err) {
            wx.showToast({
              title: err.detail || '删除失败',
              icon: 'none'
            });
          }
        }
      }
    });
  }
});
