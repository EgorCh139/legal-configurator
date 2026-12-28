<script setup>
import { FileDown, Eye } from 'lucide-vue-next';

defineProps({
  selectedPractice: { type: Object, required: true },
  selectedScale: { type: Object, required: true },
  monthlyTasks: { type: Number, required: true },
  extraTasksCount: { type: Number, required: true },
  tasksSurcharge: { type: Number, required: true },
  selectedAddOns: { type: Array, required: true },
  scaledBaseAmount: { type: Number, required: true },
  subtotalMonthly: { type: Number, required: true },
  annualContract: { type: Boolean, required: true },
  discountAmount: { type: Number, required: true },
  finalMonthly: { type: Number, required: true },
  annualTotal: { type: Number, required: true },
  clientCompany: { type: String, default: '' },
});

defineEmits(['open-quote', 'print-quote']);

const formatRub = (val) => `${val.toLocaleString('ru-RU')} ₽`;
</script>

<template>
  <aside class="bg-[#FCFBF8] border border-[#E3DFD5] p-6 sm:p-7 space-y-6">
    <div class="pb-4 border-b border-[#EAE6DC]">
      <p class="text-xs text-[#6E6B63]">
        {{ clientCompany || 'Предварительный расчёт' }}
      </p>
      <h2 class="font-editorial text-2xl font-normal text-[#181816] mt-0.5">
        Итоговая смета
      </h2>
    </div>

    <div class="space-y-3 text-sm">
      <div class="flex justify-between gap-3">
        <div>
          <span class="text-[#181816] font-medium block">{{ selectedPractice.title }}</span>
          <span class="text-xs text-[#6E6B63]">
            {{ selectedScale.label }} · {{ monthlyTasks }} задач/мес
          </span>
        </div>
        <span class="text-[#181816] font-medium shrink-0">{{ formatRub(scaledBaseAmount) }}</span>
      </div>

      <div
        v-for="addon in selectedAddOns"
        :key="addon.id"
        class="flex justify-between gap-3 text-xs text-[#5A574F] pt-2 border-t border-[#F0EDE6]"
      >
        <span>{{ addon.title }}</span>
        <span class="text-[#181816] shrink-0">+{{ formatRub(addon.price) }}</span>
      </div>
    </div>

    <div class="pt-4 border-t border-[#E3DFD5] space-y-2 text-sm">
      <div v-if="annualContract" class="flex justify-between text-xs text-[#6E6B63]">
        <span>Скидка за год (-15%)</span>
        <span>−{{ formatRub(discountAmount) }}</span>
      </div>

      <div class="flex items-baseline justify-between gap-2 pt-1">
        <span class="text-xs text-[#6E6B63]">В месяц</span>
        <span class="font-editorial text-3xl text-[#181816]">
          {{ formatRub(finalMonthly) }}
        </span>
      </div>

      <div class="flex justify-between text-xs text-[#6E6B63] pt-1">
        <span>За 12 месяцев</span>
        <span class="text-[#181816] font-medium">{{ formatRub(annualTotal) }}</span>
      </div>
    </div>

    <div class="space-y-2.5 pt-2">
      <button
        type="button"
        @click="$emit('open-quote')"
        class="w-full py-3 px-4 bg-[#181816] hover:bg-[#31302C] text-[#FAF9F6] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <Eye class="w-4 h-4" />
        <span>Посмотреть КП</span>
      </button>

      <button
        type="button"
        @click="$emit('print-quote')"
        class="w-full py-3 px-4 border border-[#181816] bg-transparent hover:bg-[#F1EFE9] text-[#181816] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <FileDown class="w-4 h-4" />
        <span>Сохранить в PDF</span>
      </button>
    </div>
  </aside>
</template>