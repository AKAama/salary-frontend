// pages/payroll/list/list.js
const api = require('../../../api/request.js');

Page({
  data: {
    payrolls: [],
    total: 0,
    page: 1,
    pageSize: 20,
    loading: false,
    hasMore: true,
    statusFilter: ''
  },

  onLoad() {
    this.loadPayrolls();
  },

  onShow() {
    this.setData({ page: 1, payrolls: [] });
    this.loadPayrolls();
  },

  async loadPayrolls() {
    if (this.data.loading || !this.data.hasMore) return;

    this.setData({ loading: true });

    try {
      const res = await api.getPayrolls({
        page: this.data.page,
        page_size: this.data.pageSize,
        status: this.data.statusFilter || undefined
      });

      this.setData({
        payrolls: this.data.page === 1 ? res.items : [...this.data.payrolls, ...res.items],
        total: res.total,
        hasMore: res.items.length >= this.data.pageSize,
        loading: false
      });
    } catch (err) {
      this.setData({ loading: false });
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },

  onReachBottom() {
    if (this.data.hasMore) {
      this.setData({ page: this.data.page + 1 });
      this.loadPayrolls();
    }
  },

  goToGenerate() {
    wx.navigateTo({ url: '/pages/payroll/generate/generate' });
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/payroll/list/list?id=${id}` });
  },

  async payPayroll(e) {
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '确认发薪',
      content: '确定要发放该工资单吗？',
      success: async (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '发薪中...' });
          try {
            const result = await api.payPayroll(id);
            wx.showToast({
              title: `成功${result.paid_count}人`,
              icon: 'success'
            });
            this.loadPayrolls();
          } catch (err) {
            wx.showToast({
              title: err.detail || '发薪失败',
              icon: 'none'
            });
          } finally {
            wx.hideLoading();
          }
        }
      }
    });
  },

  getStatusText(status) {
    const map = {
      draft: '草稿',
      generated: '已生成',
      paid: '已发薪'
    };
    return map[status] || status;
  },

  getStatusClass(status) {
    const map = {
      draft: '',
      generated: 'success',
      paid: 'primary'
    };
    return map[status] || '';
  }
});
