<script setup lang="ts">
import logo from '@/assets/images/logo.webp';

withDefaults(defineProps<{ size?: 'lg' | 'sm' }>(), {
   size: 'lg',
});
</script>

<template>
   <div v-if="size === 'lg'" class="flex items-center gap-3 text-white">
      <img :src="logo" alt="" class="h-12" />
      <div class="flex flex-col">
         <Typography variant="Body1" weight="bold">บริษัท ไวซ์ คอนเทนเนอร์ จำกัด</Typography>
         <div class="bg-brand-orange h-px" />
         <Typography variant="Body1" weight="bold" class="mt-0.5">
            WISE CONTAINER CO., LTD
         </Typography>
      </div>
   </div>
   <img v-else :src="logo" alt="WISE CONTAINER" class="h-10" />
</template>
