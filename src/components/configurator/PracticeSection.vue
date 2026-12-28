<script setup>
defineProps({
  practiceAreas: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
});

defineEmits(['update:modelValue']);

const formatPrice = (val) => `${val.toLocaleString('ru-RU')} ₽`;
</script>

<template>
  <section class="bg-[#FCFBF8] border border-[#E3DFD5] p-6 sm:p-8 space-y-6">
    <div class="space-y-1">
      <h2 class="font-editorial text-2xl sm:text-[28px] font-normal text-[#181816]">
        С чего начнём работу?
      </h2>
      <p class="text-sm text-[#6E6B63]">
        Выберите основное направление — его можно дополнить любыми модулями ниже.
      </p>
    </div>

    <div class="divide-y divide-[#EAE6DC] border-t border-b border-[#EAE6DC]">
      <button
        v-for="area in practiceAreas"
        :key="area.id"
        type="button"
        @click="$emit('update:modelValue', area.id)"
        :class="[
          'w-full py-5 px-4 -mx-4 sm:mx-0 sm:px-5 text-left transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3',
          modelValue === area.id ? 'bg-[#F1EFE9]' : 'hover:bg-[#F7F5F0]',
        ]"
      >
        <div class="space-y-1 max-w-xl">
          <div class="flex items-center gap-2.5">
            <span
              :class="[
                'w-2.5 h-2.5 rounded-full border shrink-0',
                modelValue === area.id
                  ? 'bg-[#181816] border-[#181816]'
                  : 'border-[#8C887E] bg-transparent',
              ]"
            />
            <span class="text-base font-medium text-[#181816]">
              {{ area.title }}
            </span>
          </div>
          <p class="text-sm text-[#6E6B63] pl-5 leading-relaxed">
            {{ area.desc }}
          </p>
        </div>

        <div class="pl-5 sm:pl-0 sm:text-right shrink-0">
          <span class="text-xs text-[#6E6B63] block">от</span>
          <span class="font-editorial text-xl text-[#181816]">
            {{ formatPrice(area.basePrice) }}
          </span>
        </div>
      </button>
    </div>
  </section>
</template>