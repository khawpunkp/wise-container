<script setup lang="ts">
import bg from '@/assets/images/header-renting.webp';

const { t } = useLang();
usePageSeo('services');

const servicesList = [
   {
      title: 'services.trade.title',
      imgSrc: '/images/services/repair.webp',
      desc: 'services.trade.desc',
   },
   {
      title: 'services.transport.title',
      imgSrc: '/images/services/transport.webp',
      desc: 'services.transport.desc',
   },
   {
      title: 'services.design.title',
      imgSrc: '/images/services/design.webp',
      desc: 'services.design.desc',
   },
   {
      title: 'services.yard.title',
      imgSrc: '/images/services/yard.webp',
      desc: 'services.yard.desc',
   },
   {
      title: 'services.agentyard.title',
      imgSrc: '/images/services/agentyard.webp',
      desc: 'services.agentyard.desc',
   },
   {
      title: 'services.freight.title',
      imgSrc: '/images/services/freight.webp',
      desc: 'services.freight.desc',
   },
   {
      title: 'services.freezone.title',
      imgSrc: '/images/services/freezone.webp',
      desc: 'services.freezone.desc',
   },
   {
      title: 'services.customs.title',
      imgSrc: '/images/services/customs.webp',
      desc: 'services.customs.desc',
   },
   {
      title: 'services.construct.title',
      imgSrc: '/images/services/construct.webp',
      desc: 'services.construct.desc',
   },
];
</script>

<template>
   <div
      class="bg-brand-orange/80 mobile:aspect-450/100 flex aspect-1900/200 w-full items-center justify-center bg-cover bg-bottom bg-no-repeat"
      :style="{
         backgroundImage: `url(${bg})`,
      }"
   >
      <Typography
         variant="H2"
         mobile-variant="H4"
         weight="bold"
         class="text-white text-shadow-lg/20"
      >
         {{ t('home.services.title') }}
      </Typography>
   </div>
   <div
      class="mobile:p-5 mobile:gap-10 flex w-full flex-1 flex-col items-center justify-start gap-16 px-8 py-16"
   >
      <Motion
         v-for="(item, index) in servicesList"
         :key="index"
         :variants="positionYVariant"
         initial="hidden"
         in-view="visible"
         :in-view-options="{ once: true }"
         :transition="{ duration: 0.5, ease: 'easeOut' }"
         class="flex w-full max-w-270 flex-col gap-6"
      >
         <div class="flex gap-4">
            <div class="bg-brand-orange w-1 self-stretch rounded-full" />
            <Typography variant="H3" mobile-variant="H5" weight="bold" class="text-brand-blue">
               {{ t(item.title) }}
            </Typography>
         </div>
         <div class="mobile:flex-col mobile:gap-4 flex gap-10">
            <div
               class="bg-brand-blue/50 mobile:min-w-0 mobile:w-full aspect-square w-120 shrink-0 overflow-hidden rounded-2xl"
            >
               <FadeImage :src="item.imgSrc" :alt="t(item.title)" class="size-full object-cover" />
            </div>
            <Typography variant="H6" mobile-variant="Body1">{{ t(item.desc) }}</Typography>
         </div>
      </Motion>
   </div>
</template>
