<template>
  <div :class="containerClass">
    <div
      :class="[
        'animate-spin rounded-full border-t-2 border-b-2',
        sizeClasses[size],
        colorClass
      ]"
    ></div>
    <p v-if="text" class="mt-2 text-sm text-gray-600">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  text: String,
  color: {
    type: String,
    default: 'primary'
  },
  centered: {
    type: Boolean,
    default: true
  }
});

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16'
};

const containerClass = computed(() => {
  return props.centered
    ? 'flex flex-col items-center justify-center'
    : 'inline-flex flex-col items-center';
});

const colorClass = computed(() => {
  const colors = {
    primary: 'border-primary-600',
    white: 'border-white',
    gray: 'border-gray-600'
  };
  return colors[props.color] || colors.primary;
});
</script>