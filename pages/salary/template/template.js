// pages/salary/template/template.js
const api = require('../../api/request.js');

Page({
  data: {
    templates: [],
    loading: false,
    showModal: false,
    editingTemplate: null,
    formData: {
      name: '',
      description: '',
      isDefault: false,
      items: []
    },
    itemTypes: ['基本工资', '奖金', '补贴', '扣款'],
    itemTypeValues: ['base', 'bonus', 'allowance', 'deduction']
  },

  onLoad() {
    this.loadTemplates();
  },

  onShow() {
    this.loadTemplates();
  },

  async loadTemplates() {
    this.setData({ loading: true });
    try {
      const res = await api.getSalaryTemplates();
      this.setData({ templates: res, loading: false });
    } catch (err) {
      this.setData({ loading: false });
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },

  openModal() {
    this.setData({
      showModal: true,
      editingTemplate: null,
      formData: {
        name: '',
        description: '',
        isDefault: false,
        items: []
      }
    });
  },

  closeModal() {
    this.setData({ showModal: false });
  },

  onNameInput(e) {
    this.setData({ 'formData.name': e.detail.value });
  },

  onDescriptionInput(e) {
    this.setData({ 'formData.description': e.detail.value });
  },

  onDefaultChange(e) {
    this.setData({ 'formData.isDefault': e.detail.value });
  },

  addItem() {
    const items = this.data.formData.items;
    items.push({
      name: '',
      item_type: 'base',
      is_taxable: true,
      is_default: false,
      order: items.length + 1
    });
    this.setData({ 'formData.items': items });
  },

  removeItem(e) {
    const index = e.currentTarget.dataset.index;
    const items = this.data.formData.items;
    items.splice(index, 1);
    this.setData({ 'formData.items': items });
  },

  onItemNameInput(e) {
    const index = e.currentTarget.dataset.index;
    const items = this.data.formData.items;
    items[index].name = e.detail.value;
    this.setData({ 'formData.items': items });
  },

  onItemTypeChange(e) {
    const index = e.currentTarget.dataset.index;
    const items = this.data.formData.items;
    items[index].item_type = this.data.itemTypeValues[e.detail.value];
    this.setData({ 'formData.items': items });
  },

  async handleSubmit() {
    const { formData } = this.data;
    if (!formData.name) {
      wx.showToast({ title: '请输入模板名称', icon: 'none' });
      return;
    }

    try {
      const data = {
        name: formData.name,
        description: formData.description,
        is_default: formData.isDefault,
        items: formData.items.filter(item => item.name).map((item, index) => ({
          ...item,
          order: index + 1
        }))
      };

      await api.createSalaryTemplate(data);
      wx.showToast({ title: '保存成功', icon: 'success' });
      this.closeModal();
      this.loadTemplates();
    } catch (err) {
      wx.showToast({ title: err.detail || '保存失败', icon: 'none' });
    }
  },

  async deleteTemplate(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除该模板吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            await api.deleteSalaryTemplate(id);
            wx.showToast({ title: '删除成功', icon: 'success' });
            this.loadTemplates();
          } catch (err) {
            wx.showToast({ title: err.detail || '删除失败', icon: 'none' });
          }
        }
      }
    });
  }
});
