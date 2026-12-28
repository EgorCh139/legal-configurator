<script setup>
import { RotateCcw, FileText } from 'lucide-vue-next';

defineProps({
  quoteNumber: {
    type: String,
    required: true,
  },
  saveStatus: {
    type: String,
    required: true,
  },
});

defineEmits(['reset', 'open-quote']);
</script>

<template>
  <header class="no-print border-b border-[#E3DFD5] bg-[#F6F4EF]">
    <div class="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-baseline gap-4">
        <a href="#" class="font-editorial text-2xl sm:text-[26px] font-medium tracking-tight text-[#181816]">
          Правовой Контур
        </a>
        <span class="hidden sm:inline text-xs text-[#6E6B63]">
          {{ quoteNumber }} · {{ saveStatus }}
        </span>
      </div>

      <div class="flex items-center gap-3">
        <button
          type="button"
          @click="$emit('reset')"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm text-[#5A574F] hover:text-[#181816] border border-[#DDD8CC] bg-[#FAF9F6] transition-colors cursor-pointer"
        >
          <RotateCcw class="w-3.5 h-3.5" />
          <span>Сбросить</span>
        </button>

        <button
          type="button"
          @click="$emit('open-quote')"
          class="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#181816] hover:bg-[#31302C] text-[#FAF9F6] transition-colors cursor-pointer"
        >
          <FileText class="w-3.5 h-3.5" />
          <span>Бланк КП</span>
        </button>
      </div>
    </div>
  </header>
</template>