<script setup lang="ts">
defineOptions({ inheritAttrs: false });

const loaded = ref(false);
const img = ref<HTMLImageElement>();

// A cached image can finish loading before the @load listener is attached.
onMounted(() => {
   if (img.value?.complete) loaded.value = true;
});
</script>

<template>
   <img
      ref="img"
      v-bind="$attrs"
      loading="lazy"
      decoding="async"
      class="transition-opacity duration-500"
      :class="loaded ? 'opacity-100' : 'opacity-0'"
      @load="loaded = true"
      @error="loaded = true"
   />
</template>
