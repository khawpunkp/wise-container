<script setup lang="ts">
import { cn } from '@/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'vue';

const baseStyle = 'text-inherit whitespace-pre-line leading-normal';

const typoVariants = cva(baseStyle, {
   variants: {
      variant: {
         H1: 'text-[96px]',
         H2: 'text-[60px]',
         H3: 'text-[48px]',
         H4: 'text-[34px]',
         H5: 'text-[24px]',
         H6: 'text-[20px]',

         Body1: 'text-[16px]',
         Body2: 'text-[14px]',

         Caption: 'text-[12px]',
      },
      weight: {
         thin: 'font-[100]',
         extralight: 'font-[200]',
         light: 'font-[300]',
         regular: 'font-[400]',
         medium: 'font-[500]',
         semibold: 'font-[600]',
         bold: 'font-[700]',
         extrabold: 'font-[800]',
         black: 'font-[900]',
      },
   },
   defaultVariants: {
      variant: 'Body1',
      weight: 'regular',
   },
});

// CSS breakpoint instead of window.innerWidth, so prerendered HTML matches on every screen size.
const mobileVariants = cva('', {
   variants: {
      variant: {
         H1: 'mobile:text-[96px]',
         H2: 'mobile:text-[60px]',
         H3: 'mobile:text-[48px]',
         H4: 'mobile:text-[34px]',
         H5: 'mobile:text-[24px]',
         H6: 'mobile:text-[20px]',

         Body1: 'mobile:text-[16px]',
         Body2: 'mobile:text-[14px]',

         Caption: 'mobile:text-[12px]',
      },
   },
});

type TypoVariants = VariantProps<typeof typoVariants>;

interface Props {
   mobileVariant?: TypoVariants['variant'];
   variant?: TypoVariants['variant'];
   weight?: TypoVariants['weight'];
   as?: keyof HTMLElementTagNameMap;
   class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<Props>(), {
   as: 'p',
});

</script>

<template>
   <component
      :is="as"
      :class="
         cn(
            typoVariants({ variant, weight }),
            mobileVariant && mobileVariants({ variant: mobileVariant }),
            props.class,
         )
      "
   >
      <slot />
   </component>
</template>
