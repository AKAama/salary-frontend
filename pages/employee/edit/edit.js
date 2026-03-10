// pages/employee/edit/edit.js
const api = require('../../../api/request.js');

Page({
  data: {
    id: null,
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
    status: true,
    loading: false
  },

  onLoad(options) {
    const id = options.id;
    if (!id) {
      wx.showToast({ title: '参数错误', icon: 'none' });
      return;
    }
    this.setData({ id: parseInt(id) });
    this.loadDepartments();
    this.loadEmployee();
  },

  async loadDepartments() {
    try {
      const res = await api.getDepartments();
      this.setData({ departments: res });
    } catch (err) {
      wx.showToast({ title: '获取部门失败', icon: 'none' });
    }
  },

  async loadEmployee() {
    try {
      const res = await api.getEmployee(this.data.id);
      this.setData({
        name: res.name,
        phone: res.phone,
        idCard: res.id_card || '',
        email: res.email || '',
        departmentId: res.department_id,
        entryDate: res.entry_date || '',
        position: res.position || '',
        wechatOpenid: res.wechat_openid || '',
        wechatRealName: res.wechat_real_name || '',
        status: res.status
      });
    } catch (err) {
      wx.showToast({ title: '获取员工失败', icon: 'none' });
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

  onStatusChange(e) {
    this.setData({ status: e.detail.value });
  },

  async handleSubmit() {
    const { id, name, phone } = this.data;

    if (!name || !phone) {
      wx.showToast({ title: '请填写姓名和手机号', icon: 'none' });
      return;
    }

    this.setData({ loading: true });

    try {
      await api.updateEmployee(id, {
        name,
        phone,
        id_card: this.data.idCard,
        email: this.data.email,
        department_id: this.data.departmentId,
        entry_date: this.data.entryDate || null,
        position: this.data.position,
        wechat_openid: this.data.wechatOpenid,
        wechat_real_name: this.data.wechatRealName,
        status: this.data.status
      });

      wx.showToast({ title: '更新成功', icon: 'success' });
      setTimeout(() => {
        wx.navigateBack();
      }, 1000);
    } catch (err) {
      wx.showToast({ title: err.detail || '更新失败', icon: 'none' });
    } finally {
      this.setData({ loading: false });
    }
  }
});
