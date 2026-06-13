<!-- ============================================ -->
<!-- src/views/SalesView.vue - Main POS Interface -->
<!-- ============================================ -->
<template>
  <AppLayout>
    <!-- Check for open session -->
    <div v-if="!cashRegisterStore.hasOpenSession" class="max-w-md mx-auto mt-20">
      <div class="card text-center">
        <h2 class="text-xl font-semibold mb-4">No Active Cash Register Session</h2>
        <p class="text-gray-600 mb-6">Please open a cash register session to start making sales.</p>
        <button @click="showOpenSessionModal = true" class="btn btn-primary">
          Open Session
        </button>
      </div>
    </div>

    <!-- Main POS Interface -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <!-- Left Panel - Product Search & Selection -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Search Bar -->
        <div class="card">
          <div class="flex gap-4">
            <div class="flex-1">
              <input
                v-model="searchQuery"
                @input="debouncedSearch"
                type="text"
                placeholder="Search products by name, SKU, or scan barcode..."
                class="input"
                ref="searchInput"
              />
            </div>
            <button @click="showBarcodeScanner = true" class="btn btn-secondary">
              <QrCodeIcon class="w-5 h-5" />
            </button>
          </div>
        </div>

        <!-- Product Grid -->
        <div class="card">
          <div v-if="productsStore.isLoading" class="flex justify-center py-12">
            <LoadingSpinner />
          </div>
          
          <div v-else-if="productsStore.products.length === 0" class="text-center py-12 text-gray-500">
            No products found
          </div>
          
          <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div
              v-for="product in productsStore.products"
              :key="product.id"
              @click="addToCart(product)"
              class="border rounded-lg p-3 cursor-pointer hover:border-primary-500 hover:shadow-md transition-all"
            >
              <div class="aspect-square bg-gray-100 rounded-md mb-2 flex items-center justify-center">
                <img
                  v-if="product.image_url"
                  :src="product.image_url"
                  :alt="product.name"
                  class="w-full h-full object-cover rounded-md"
                />
                <CubeIcon v-else class="w-12 h-12 text-gray-400" />
              </div>
              <h3 class="font-medium text-sm truncate">{{ product.name }}</h3>
              <p class="text-xs text-gray-500">{{ product.sku }}</p>
              <p class="text-lg font-semibold text-primary-600 mt-1">
                {{ formatters.currency(product.selling_price) }}
              </p>
              <p class="text-xs text-gray-500">
                Stock: {{ getProductStock(product.id) }}
              </p>
            </div>
          </div>

          <!-- Pagination -->
          <div v-if="productsStore.products.length > 0" class="mt-6">
            <Pagination
              :current-page="productsStore.pagination.page"
              :total-pages="productsStore.pagination.totalPages"
              :total="productsStore.pagination.total"
              :per-page="productsStore.pagination.limit"
              @page-change="loadProducts"
            />
          </div>
        </div>
      </div>

      <!-- Right Panel - Cart & Checkout -->
      <div class="space-y-6">
        <!-- Cart Items -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-semibold">Cart ({{ cartStore.itemCount }} items)</h2>
            <button
              @click="cartStore.clearCart()"
              :disabled="cartStore.items.length === 0"
              class="text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
            >
              Clear All
            </button>
          </div>

          <div v-if="cartStore.items.length === 0" class="text-center py-8 text-gray-500">
            <ShoppingCartIcon class="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>Cart is empty</p>
          </div>

          <div v-else class="space-y-3 max-h-96 overflow-y-auto">
            <div
              v-for="item in cartStore.items"
              :key="item.product_id"
              class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
            >
              <div class="flex-shrink-0 w-12 h-12 bg-white rounded-md flex items-center justify-center">
                <img v-if="item.image_url" :src="item.image_url" class="w-full h-full object-cover rounded-md" />
                <CubeIcon v-else class="w-6 h-6 text-gray-400" />
              </div>
              
              <div class="flex-1 min-w-0">
                <h3 class="text-sm font-medium truncate">{{ item.product_name }}</h3>
                <p class="text-xs text-gray-500">{{ formatters.currency(item.unit_price) }}</p>
              </div>
              
              <div class="flex items-center gap-2">
                <button
                  @click="cartStore.updateItemQuantity(item.product_id, item.quantity - 1)"
                  class="w-8 h-8 flex items-center justify-center rounded-md bg-white border hover:bg-gray-50"
                >
                  <MinusIcon class="w-4 h-4" />
                </button>
                <input
                  :value="item.quantity"
                  @change="cartStore.updateItemQuantity(item.product_id, parseFloat($event.target.value))"
                  type="number"
                  min="1"
                  class="w-16 text-center input py-1"
                />
                <button
                  @click="cartStore.updateItemQuantity(item.product_id, item.quantity + 1)"
                  class="w-8 h-8 flex items-center justify-center rounded-md bg-white border hover:bg-gray-50"
                >
                  <PlusIcon class="w-4 h-4" />
                </button>
              </div>
              
              <button
                @click="cartStore.removeItem(item.product_id)"
                class="text-red-600 hover:text-red-700"
              >
                <TrashIcon class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <!-- Cart Summary -->
        <div class="card">
          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray-600">Subtotal</span>
              <span class="font-medium">{{ formatters.currency(cartStore.subtotal) }}</span>
            </div>
            
            <div class="flex justify-between text-sm">
              <span class="text-gray-600">Discount</span>
              <span class="font-medium text-red-600">
                -{{ formatters.currency(cartStore.discountAmount) }}
              </span>
            </div>
            
            <div class="flex justify-between text-sm">
              <span class="text-gray-600">Tax (16%)</span>
              <span class="font-medium">{{ formatters.currency(cartStore.taxAmount) }}</span>
            </div>
            
            <div class="border-t pt-2 flex justify-between">
              <span class="text-lg font-semibold">Total</span>
              <span class="text-2xl font-bold text-primary-600">
                {{ formatters.currency(cartStore.total) }}
              </span>
            </div>
          </div>

          <button
            @click="showCustomerModal = true"
            class="w-full mt-4 btn btn-secondary"
          >
            {{ cartStore.customer ? '✓ Customer: ' + cartStore.customer.first_name : '+ Add Customer (Optional)' }}
          </button>

          <button
            @click="showDiscountModal = true"
            class="w-full mt-2 btn btn-secondary"
          >
            {{ cartStore.discount.value > 0 ? '✓ Discount Applied' : '+ Add Discount' }}
          </button>

          <button
            @click="showPaymentModal = true"
            :disabled="cartStore.items.length === 0"
            class="w-full mt-4 btn btn-primary btn-lg"
          >
            Checkout (F9)
          </button>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <OpenSessionModal v-model="showOpenSessionModal" @opened="onSessionOpened" />
    <PaymentModal v-model="showPaymentModal" @completed="onSaleCompleted" />
    <CustomerModal v-model="showCustomerModal" @selected="onCustomerSelected" />
    <DiscountModal v-model="showDiscountModal" @applied="onDiscountApplied" />
    <ReceiptModal v-model="showReceiptModal" :sale="completedSale" />
    <BarcodeScanner v-model="showBarcodeScanner" @scanned="onBarcodeScanned" />
  </AppLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useCartStore } from '@/stores/cart';
import { useProductsStore } from '@/stores/products';
import { useCashRegisterStore } from '@/stores/cashRegister';
import { useToast } from '@/composables/useToast';
import { useBarcode } from '@/composables/useBarcode';
import { formatters } from '@/utils/formatters';
import { helpers } from '@/utils/helpers';
import AppLayout from '@/components/common/AppLayout.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import Pagination from '@/components/common/Pagination.vue';
import OpenSessionModal from '@/components/cashRegister/OpenSession.vue';
import PaymentModal from '@/components/sales/PaymentModal.vue';
import CustomerModal from '@/components/sales/CustomerModal.vue';
import DiscountModal from '@/components/sales/DiscountModal.vue';
import ReceiptModal from '@/components/sales/ReceiptPreview.vue';
import BarcodeScanner from '@/components/sales/BarcodeScanner.vue';
import {
  ShoppingCartIcon,
  CubeIcon,
  QrCodeIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon
} from '@heroicons/vue/24/outline';

const cartStore = useCartStore();
const productsStore = useProductsStore();
const cashRegisterStore = useCashRegisterStore();
const { success, error } = useToast();

const searchQuery = ref('');
const searchInput = ref(null);
const showOpenSessionModal = ref(false);
const showPaymentModal = ref(false);
const showCustomerModal = ref(false);
const showDiscountModal = ref(false);
const showReceiptModal = ref(false);
const showBarcodeScanner = ref(false);
const completedSale = ref(null);

// Barcode scanning
useBarcode(async (barcode) => {
  await searchByBarcode(barcode);
});

const debouncedSearch = helpers.debounce(() => {
  loadProducts();
}, 300);

async function loadProducts(page = 1) {
  productsStore.setPage(page);
  await productsStore.fetchProducts({
    search: searchQuery.value,
    is_active: true
  });
}

async function searchByBarcode(barcode) {
  try {
    const product = await productsStore.searchByBarcode(barcode);
    addToCart(product);
    success(`Product added: ${product.name}`);
  } catch (err) {
    error('Product not found');
  }
}

function addToCart(product) {
  // Check stock
  const stock = getProductStock(product.id);
  if (stock <= 0) {
    error('Product out of stock');
    return;
  }

  cartStore.addItem(product);
  success('Added to cart');
}

function getProductStock(productId) {
  // This would come from inventory data
  return 100; // Placeholder
}

function onSessionOpened() {
  showOpenSessionModal.value = false;
  success('Session opened successfully');
}

function onCustomerSelected(customer) {
  cartStore.setCustomer(customer);
  showCustomerModal.value = false;
}

function onDiscountApplied(discount) {
  cartStore.setDiscount(discount.type, discount.value);
  showDiscountModal.value = false;
}

async function onSaleCompleted(sale) {
  completedSale.value = sale;
  showPaymentModal.value = false;
  showReceiptModal.value = true;
  
  // Clear cart
  cartStore.clearCart();
  
  // Update session
  cashRegisterStore.updateSessionSales(sale.total);
  
  success('Sale completed successfully!');
  
  // Focus search input
  setTimeout(() => {
    searchInput.value?.focus();
  }, 500);
}

function onBarcodeScanned(barcode) {
  searchByBarcode(barcode);
  showBarcodeScanner.value = false;
}

// Keyboard shortcuts
onMounted(async () => {
  await loadProducts();
  
  // Check for active session
  if (!cashRegisterStore.hasOpenSession) {
    try {
      await cashRegisterStore.fetchCurrentSession();
    } catch (err) {
      // No active session
    }
  }

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    // F9 - Checkout
    if (e.key === 'F9') {
      e.preventDefault();
      if (cartStore.items.length > 0) {
        showPaymentModal.value = true;
      }
    }
    
    // F2 - Focus search
    if (e.key === 'F2') {
      e.preventDefault();
      searchInput.value?.focus();
    }
    
    // ESC - Clear search or close modals
    if (e.key === 'Escape') {
      searchQuery.value = '';
    }
  });
  
  // Focus search input on load
  searchInput.value?.focus();
});
</script>

<style scoped>
.btn-lg {
  @apply py-4 text-lg;
}
</style>