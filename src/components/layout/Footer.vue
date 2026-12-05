<script lang="ts" setup>
import facebook from '@/assets/images/socials/facebook.webp';
import instagram from '@/assets/images/socials/instagram.webp';
import tiktok from '@/assets/images/socials/tiktok.webp';
import LogoWithText from './LogoWithText.vue';

const socials = [
   { logo: facebook, name: 'Facebook', link: 'https://www.facebook.com/61575234320876' },
   { logo: instagram, name: 'Instagram', link: 'https://www.instagram.com/wise.container' },
   { logo: tiktok, name: 'TikTok', link: 'https://www.tiktok.com/@wise.container' },
];

const { t } = useLang();
</script>

<template>
   <footer
      class="bg-brand-blue mobile:h-50 flex h-35 w-full flex-col items-center justify-center gap-4 text-white"
   >
      <div class="mobile:flex-col mobile:px-6 flex w-full items-center justify-between gap-6 px-16">
         <div class="flex flex-col gap-2">
            <LogoWithText />
            <Typography variant="Caption" class="mobile:hidden flex">
               {{ t('footer.copyright') }}
            </Typography>
         </div>
         <div class="flex items-center gap-6">
            <a
               v-for="(item, index) in socials"
               :href="item.link"
               :key="index"
               target="_blank"
               rel="noopener noreferrer"
               class="flex items-center justify-center"
            >
               <img :src="item.logo" :alt="item.name" class="size-6 object-contain" />
            </a>
         </div>
         <Typography variant="Caption" class="mobile:flex hidden">
            {{ t('footer.copyright') }}
         </Typography>
      </div>
   </footer>
</template>
