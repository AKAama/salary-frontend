// pages/employee/add/add.js
const api = require('../../../api/request.js');

Page({
  data: {
    name: '',
    phone: '',
    idCard: '',
    email: '',
    departmentId: null,
    departments: [],
    entryDate: '',
    position: '',
    wechatOpenid: '',
    wechatRealName: '',
    loading: false
  },

  onLoad() {
    this.loadDepartments();
  },

  async loadDepartments() {
    try {
      const res = await api.getDepartments();
      this.setData({ departments: res });
    } catch (err) {
      wx.showToast({ title: '获取部门失败', icon: 'none' });
    }
  },

  onNameInput(e) {
    this.setData({ name: e.detail.value });
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value });
  },

  onIdCardInput(e) {
    this.setData({ idCard: e.detail.value });
  },

  onEmailInput(e) {
    this.setData({ email: e.detail.value });
  },

  onPositionInput(e) {
    this.setData({ position: e.detail.value });
  },

  onWechatOpenidInput(e) {
    this.setData({ wechatOpenid: e.detail.value });
  },

  onWechatRealNameInput(e) {
    this.setData({ wechatRealName: e.detail.value });
  },

  onDepartmentChange(e) {
    this.setData({
      departmentId: this.data.departments[e.detail.value]?.id || null
    });
  },

  onDateChange(e) {
    this.setData({ entryDate: e.detail.value });
  },

  async handleSubmit() {
    const { name, phone, departmentId, entryDate } = this.data;

    if (!name || !phone) {
      wx.showToast({ title: '请填写姓名和手机号', icon: 'none' });
      return;
    }

    this.setData({ loading: true });

    try {
      await api.createEmployee({
        name,
        phone,
        id_card: this.data.idCard,
        email: this.data.email,
        department_id: departmentId,
        entry_date: entryDate || null,
        position: this.data.position,
        wechat_openid: this.data.wechatOpenid,
        wechat_real_name: this.data.wechatRealName
      });

      wx.showToast({ title: '添加成功', icon: 'success' });
      setTimeout(() => {
        wx.navigateBack();
      }, 1000);
    } catch (err) {
      wx.showToast({ title: err.detail || '添加失败', icon: 'none' });
    } finally {
      this.setData({ loading: false });
    }
  }
});
