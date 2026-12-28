"use strict";

const Admin = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  },

  save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  money(value) {
    return Number(value || 0).toLocaleString("uz-UZ") + " so'm";
  },

  refresh() {
    const products = this.get("ianProducts");
    const orders = this.get("ianOrders");
    const customers = this.get("ianCustomers");

    document.getElementById("productCount").textContent = products.length;
    document.getElementById("orderCount").textContent = orders.length;
    document.getElementById("customerCount").textContent = customers.length;

    document.getElementById("sales").textContent =
      this.money(orders.reduce((sum, order) => sum + Number(order.price || 0), 0));
  },

  deleteProduct(id) {
    const products = this.get("ianProducts");
    this.save("ianProducts", products.filter(item => item.id !== id));
    this.refresh();
  }
};

window.Admin = Admin;
Admin.refresh();
