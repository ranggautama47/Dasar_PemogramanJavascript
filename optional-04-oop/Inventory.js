// inventory.js

export default class Inventory {
  constructor() {
    this.items = [];
  }

  // Menambah barang baru
  addItem(item) {
    this.items.push(item);
  }

  // Menghapus barang berdasarkan ID
  removeItem(id) {
    this.items = this.items.filter((item) => item.id !== id);
  }

  // Menampilkan semua barang dalam format teks
  listItems() {
    return this.items.map((item) => item.displayDetails()).join('\n');
  }
}
