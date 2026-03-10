// pages/payment/list/list.js
const api = require('../../../api/request.js');

Page({
  data: {
    payments: [],
    total: 0,
    page: 1,
    pageSize: 20,
    loading: false,
    hasMore: true,
    statusFilter: ''
  },

  onLoad() {
    this.loadPayments();
  },

  onShow() {
    this.setData({ page: 1, payments: [] });
    this.loadPayments();
  },

  async loadPayments() {
    if (this.data.loading || !this.data.hasMore) return;

    this.setData({ loading: true });

    try {
      const res = await api.getPayments({
        page: this.data.page,
        page_size: this.data.pageSize,
        status: this.data.statusFilter || undefined
      });

      this.setData({
        payments: this.data.page === 1 ? res.items : [...this.data.payments, ...res.items],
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
      this.loadPayments();
    }
  },

  async retryPayment(e) {
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '确认重试',
      content: '确定要重试发薪吗？',
      success: async (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '处理中...' });
          try {
            await api.retryPayment(id);
            wx.showToast({
              title: '已发起重试',
              icon: 'success'
            });
            this.loadPayments();
          } catch (err) {
            wx.showToast({
              title: err.detail || '重试失败',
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
      pending: '待发薪',
      processing: '发薪中',
      success: '成功',
      failed: '失败'
    };
    return map[status] || status;
  },

  getStatusClass(status) {
    const map = {
      pending: '',
      processing: 'processing',
      success: 'success',
      failed: 'failed'
    };
    return map[status] || '';
  }
});
