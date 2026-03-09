// pages/login/login.js
const api = require('../../api/request.js');

Page({
  data: {
    username: '',
    password: '',
    isRegister: false,
    // Register fields
    tenantName: '',
    contactName: '',
    contactPhone: ''
  },

  onLoad() {
    // Check if already logged in
    const token = wx.getStorageSync('token');
    if (token) {
      wx.switchTab({
        url: '/pages/home/home'
      });
    }
  },

  // Toggle between login and register
  toggleMode() {
    this.setData({
      isRegister: !this.data.isRegister
    });
  },

  // Input handlers
  onUsernameInput(e) {
    this.setData({ username: e.detail.value });
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value });
  },

  onTenantNameInput(e) {
    this.setData({ tenantName: e.detail.value });
  },

  onContactNameInput(e) {
    this.setData({ contactName: e.detail.value });
  },

  onContactPhoneInput(e) {
    this.setData({ contactPhone: e.detail.value });
  },

  // Login
  async handleLogin() {
    const { username, password } = this.data;

    if (!username || !password) {
      wx.showToast({
        title: '请输入用户名和密码',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '登录中...' });

    try {
      const res = await api.login({ username, password });
      const app = getApp();
      app.login(res.access_token, res.user);

      wx.showToast({
        title: '登录成功',
        icon: 'success'
      });

      setTimeout(() => {
        wx.switchTab({
          url: '/pages/home/home'
        });
      }, 1000);
    } catch (err) {
      wx.showToast({
        title: err.detail || '登录失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  // Register
  async handleRegister() {
    const { username, password, tenantName, contactName, contactPhone } = this.data;

    if (!username || !password || !tenantName) {
      wx.showToast({
        title: '请填写必要信息',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '注册中...' });

    try {
      // First create tenant
      const tenantData = {
        name: tenantName,
        contact_name: contactName,
        contact_phone: contactPhone
      };

      // Then create user with tenant
      const userData = {
        username,
        password,
        tenant_id: 0 // Will be set by backend
      };

      const res = await api.register({
        tenant: tenantData,
        user: userData
      });

      const app = getApp();
      app.login(res.access_token, res.user);

      wx.showToast({
        title: '注册成功',
        icon: 'success'
      });

      setTimeout(() => {
        wx.switchTab({
          url: '/pages/home/home'
        });
      }, 1000);
    } catch (err) {
      wx.showToast({
        title: err.detail || '注册失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  }
});
