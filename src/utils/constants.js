export const PAYMENT_METHODS = [
    { value: 'cash', label: 'Cash', icon: '💵' },
    { value: 'card', label: 'Card', icon: '💳' },
    { value: 'mpesa', label: 'M-Pesa', icon: '📱' },
    { value: 'bank_transfer', label: 'Bank Transfer', icon: '🏦' },
    { value: 'cheque', label: 'Cheque', icon: '📝' },
    { value: 'store_credit', label: 'Store Credit', icon: '🎫' }
];

export const SALE_STATUS = {
    PENDING: { value: 'pending', label: 'Pending', class: 'badge-warning' },
    COMPLETED: { value: 'completed', label: 'Completed', class: 'badge-success' },
    CANCELLED: { value: 'cancelled', label: 'Cancelled', class: 'badge-danger' },
    REFUNDED: { value: 'refunded', label: 'Refunded', class: 'badge-info' },
    PARTIAL_REFUND: { value: 'partial_refund', label: 'Partial Refund', class: 'badge-warning' }
};

export const STOCK_MOVEMENT_TYPES = {
    PURCHASE: { value: 'purchase', label: 'Purchase', icon: '📦' },
    SALE: { value: 'sale', label: 'Sale', icon: '💰' },
    ADJUSTMENT: { value: 'adjustment', label: 'Adjustment', icon: '⚖️' },
    TRANSFER: { value: 'transfer', label: 'Transfer', icon: '🔄' },
    RETURN: { value: 'return', label: 'Return', icon: '↩️' },
    DAMAGE: { value: 'damage', label: 'Damage', icon: '⚠️' },
    THEFT: { value: 'theft', label: 'Theft', icon: '🚨' }
};

export const PERMISSIONS = {
    USER_CREATE: 'user:create',
    USER_READ: 'user:read',
    USER_UPDATE: 'user:update',
    USER_DELETE: 'user:delete',
    PRODUCT_CREATE: 'product:create',
    PRODUCT_READ: 'product:read',
    PRODUCT_UPDATE: 'product:update',
    PRODUCT_DELETE: 'product:delete',
    SALE_CREATE: 'sale:create',
    SALE_READ: 'sale:read',
    SALE_REFUND: 'sale:refund',
    INVENTORY_READ: 'inventory:read',
    INVENTORY_ADJUST: 'inventory:adjust',
    INVENTORY_TRANSFER: 'inventory:transfer',
    REGISTER_OPEN: 'register:open',
    REGISTER_CLOSE: 'register:close',
    REPORT_SALES: 'report:sales',
    REPORT_INVENTORY: 'report:inventory',
    REPORT_FINANCIAL: 'report:financial',
    AUDIT_READ: 'audit:read'
};
