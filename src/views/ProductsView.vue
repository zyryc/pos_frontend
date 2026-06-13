<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Products</h1>
        <p class="text-gray-600">Manage your product catalog</p>
      </div>
      <button @click="showAddModal = true" class="btn btn-primary">
        <PlusIcon class="w-5 h-5 mr-2" />
        Add Product
      </button>
    </div>

    <!-- Filters -->
    <div class="card mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          v-model="filters.search"
          type="text"
          placeholder="Search products..."
          class="input"
          @input="debouncedSearch"
        />
        <select v-model="filters.category" class="input">
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="food">Food & Beverages</option>
        </select>
        <select v-model="filters.status" class="input">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button @click="loadProducts" class="btn btn-secondary">
          <MagnifyingGlassIcon class="w-5 h-5 mr-2" />
          Search
        </button>
      </div>
    </div>

    <!-- Products Table -->
    <div class="card">
      <LoadingSpinner v-if="productsStore.isLoading" />
      
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="product in productsStore.products" :key="product.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="w-10 h-10 flex-shrink-0 bg-gray-100 rounded">
                    <img v-if="product.image_url" :src="product.image_url" class="w-10 h-10 rounded object-cover" />
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">{{ product.sku }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">{{ product.category?.name || '-' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                {{ formatters.currency(product.selling_price) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span :class="getStockClass(product)">
                  {{ getProductStock(product) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="product.is_active ? 'badge badge-success' : 'badge badge-danger'">
                  {{ product.is_active ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button @click="editProduct(product)" class="text-primary-600 hover:text-primary-900 mr-3">
                  <PencilIcon class="w-5 h-5" />
                </button>
                <button @click="deleteProduct(product)" class="text-red-600 hover:text-red-900">
                  <TrashIcon class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Pagination
        v-if="productsStore.products.length > 0"
        :current-page="productsStore.pagination.page"
        :total-pages="productsStore.pagination.totalPages"
        :total="productsStore.pagination.total"
        :per-page="productsStore.pagination.limit"
        @page-change="loadProducts"
      />
    </div>

    <!-- Add/Edit Modal -->
    <Modal v-model="showAddModal" title="Add Product" size="lg">
      <form @submit.prevent="saveProduct" class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
            <input v-model="productForm.name" type="text" required class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">SKU *</label>
            <input v-model="productForm.sku" type="text" required class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Barcode</label>
            <input v-model="productForm.barcode" type="text" class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select v-model="productForm.category_id" class="input">
              <option value="">Select Category</option>
              <option value="cat-electronics">Electronics</option>
              <option value="cat-clothing">Clothing</option>
              <option value="cat-food">Food</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Cost Price *</label>
            <input v-model.number="productForm.cost_price" type="number" step="0.01" required class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Selling Price *</label>
            <input v-model.number="productForm.selling_price" type="number" step="0.01" required class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Initial Stock</label>
            <input v-model.number="productForm.initial_stock" type="number" class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Low Stock Alert</label>
            <input v-model.number="productForm.low_stock_threshold" type="number" class="input" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea v-model="productForm.description" rows="3" class="input"></textarea>
        </div>
      </form>

      <template #footer>
        <div class="flex justify-end gap-3">
          <button @click="showAddModal = false" class="btn btn-secondary">Cancel</button>
          <button @click="saveProduct" class="btn btn-primary">Save Product</button>
        </div>
      </template>
    </Modal>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useProductsStore } from '@/stores/products';
import { useToast } from '@/composables/useToast';
import { formatters } from '@/utils/formatters';
import { helpers } from '@/utils/helpers';
import AppLayout from '@/components/common/AppLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import Pagination from '@/components/common/Pagination.vue';
import Modal from '@/components/common/Modal.vue';
import { PlusIcon, PencilIcon, TrashIcon, MagnifyingGlassIcon } from '@heroicons/vue/24/outline';

const productsStore = useProductsStore();
const { success, error } = useToast();

const filters = ref({
  search: '',
  category: '',
  status: ''
});

const showAddModal = ref(false);
const productForm = ref({
  name: '',
  sku: '',
  barcode: '',
  category_id: '',
  cost_price: 0,
  selling_price: 0,
  initial_stock: 0,
  low_stock_threshold: 10,
  description: ''
});

const debouncedSearch = helpers.debounce(loadProducts, 300);

async function loadProducts(page = 1) {
  productsStore.setPage(page);
  await productsStore.fetchProducts(filters.value);
}

function getProductStock(product) {
  return product.inventory?.[0]?.quantity_on_hand || 0;
}

function getStockClass(product) {
  const stock = getProductStock(product);
  if (stock === 0) return 'text-red-600 font-medium';
  if (stock <= product.low_stock_threshold) return 'text-orange-600 font-medium';
  return 'text-green-600 font-medium';
}

async function saveProduct() {
  try {
    await productsStore.createProduct(productForm.value);
    success('Product created successfully');
    showAddModal.value = false;
    productForm.value = { name: '', sku: '', cost_price: 0, selling_price: 0 };
  } catch (err) {
    error('Failed to create product');
  }
}

function editProduct(product) {
  // Implementation
}

async function deleteProduct(product) {
  if (confirm('Are you sure you want to delete this product?')) {
    try {
      await productsStore.deleteProduct(product.id);
      success('Product deleted');
    } catch (err) {
      error('Failed to delete product');
    }
  }
}

onMounted(() => {
  loadProducts();
});
</script>
