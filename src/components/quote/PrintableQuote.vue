<script setup>
import { X, Printer } from 'lucide-vue-next';

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  provider: {
    type: Object,
    required: true,
  },
  quoteNumber: {
    type: String,
    required: true,
  },
  validityDays: {
    type: Number,
    required: true,
  },
  client: {
    type: Object,
    required: true,
  },
  selectedPractice: {
    type: Object,
    required: true,
  },
  selectedScale: {
    type: Object,
    required: true,
  },
  monthlyTasks: {
    type: Number,
    required: true,
  },
  selectedAddOns: {
    type: Array,
    required: true,
  },
  annualContract: {
    type: Boolean,
    required: true,
  },
  discountAmount: {
    type: Number,
    required: true,
  },
  finalMonthly: {
    type: Number,
    required: true,
  },
  annualTotal: {
    type: Number,
    required: true,
  },
});

defineEmits(['close', 'print']);

const todayStr = new Date().toLocaleDateString('ru-RU');
const formatRub = (val) => `${val.toLocaleString('ru-RU')} ₽`;
</script>

<template>
  <!-- Модальный просмотр на экране (скрывается при печати) -->
  <div
    v-if="isOpen"
    class="no-print fixed inset-0 z-50 bg-black/50 overflow-y-auto p-4 sm:p-8 flex justify-center items-start"
  >
    <div class="bg-white border border-[#111111] w-full max-w-4xl p-6 sm:p-10 space-y-8 my-auto">
      <!-- Панель управления документом -->
      <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2E0DA]">
        <div>
          <span class="text-xs uppercase tracking-widest text-[#555555]">Предпросмотр документа</span>
          <h3 class="text-lg font-semibold text-[#111111]">
            Коммерческое предложение {{ quoteNumber }}
          </h3>
        </div>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            @click="$emit('print')"
            class="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] hover:bg-[#2A2A2A] text-white text-sm font-medium cursor-pointer"
          >
            <Printer class="w-4 h-4" />
            <span>Печать / Сохранить PDF</span>
          </button>
          <button
            type="button"
            @click="$emit('close')"
            class="p-2.5 border border-[#E2E0DA] hover:border-[#111111] text-[#111111] cursor-pointer"
            aria-label="Закрыть"
          >
            <X class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Содержимое бланка -->
      <div class="space-y-8 text-[#111111]">
        <div class="flex flex-col sm:flex-row justify-between gap-6 pb-6 border-b border-[#E2E0DA]">
          <div class="space-y-1 text-xs text-[#555555]">
            <p class="text-base font-semibold text-[#111111]">{{ provider.brandName }}</p>
            <p>{{ provider.legalName }}, ИНН {{ provider.inn }}, ОГРН {{ provider.ogrn }}</p>
            <p>{{ provider.address }}</p>
            <p>{{ provider.phone }} · {{ provider.email }}</p>
          </div>

          <div class="sm:text-right text-xs space-y-1">
            <p class="font-semibold text-sm text-[#111111]">КП № {{ quoteNumber }}</p>
            <p class="text-[#555555]">Дата формирования: {{ todayStr }}</p>
            <p class="text-[#555555]">Срок действия предложения: {{ validityDays }} дней</p>
          </div>
        </div>

        <!-- Стороны -->
        <div class="grid sm:grid-cols-2 gap-6 text-xs bg-[#F7F6F3] p-5 border border-[#E2E0DA]">
          <div>
            <span class="uppercase tracking-wider text-[#555555] block mb-1">Исполнитель</span>
            <p class="font-semibold text-sm text-[#111111]">{{ provider.legalName }}</p>
            <p class="text-[#555555] mt-0.5">{{ provider.signer }}</p>
          </div>
          <div>
            <span class="uppercase tracking-wider text-[#555555] block mb-1">Заказчик</span>
            <p class="font-semibold text-sm text-[#111111]">
              {{ client.companyName || 'Компания заказчика (не указано)' }}
            </p>
            <p class="text-[#555555] mt-0.5">
              <span v-if="client.inn">ИНН: {{ client.inn }} · </span>
              <span>{{ client.contactPerson || 'Контактное лицо не указано' }}</span>
            </p>
          </div>
        </div>

        <!-- Таблица параметров -->
        <div class="space-y-3">
          <h4 class="text-sm font-semibold uppercase tracking-wider text-[#555555]">
            Параметры юридического сопровождения
          </h4>
          <table class="w-full border-collapse border border-[#E2E0DA] text-xs sm:text-sm">
            <thead>
              <tr class="bg-[#F7F6F3] text-left">
                <th class="p-3 border border-[#E2E0DA] font-semibold">Позиция / Параметр</th>
                <th class="p-3 border border-[#E2E0DA] font-semibold">Выбранное значение</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-3 border border-[#E2E0DA] text-[#555555]">Направление</td>
                <td class="p-3 border border-[#E2E0DA] font-medium">{{ selectedPractice.title }}</td>
              </tr>
              <tr>
                <td class="p-3 border border-[#E2E0DA] text-[#555555]">Масштаб бизнеса</td>
                <td class="p-3 border border-[#E2E0DA] font-medium">
                  {{ selectedScale.label }} ({{ selectedScale.note }})
                </td>
              </tr>
              <tr>
                <td class="p-3 border border-[#E2E0DA] text-[#555555]">Объём задач в месяц</td>
                <td class="p-3 border border-[#E2E0DA] font-medium">{{ monthlyTasks }} задач / мес</td>
              </tr>
              <tr>
                <td class="p-3 border border-[#E2E0DA] text-[#555555]">Дополнительные модули</td>
                <td class="p-3 border border-[#E2E0DA]">
                  <span v-if="selectedAddOns.length">
                    {{ selectedAddOns.map((a) => a.title).join('; ') }}
                  </span>
                  <span v-else class="text-[#555555]">Не выбраны</span>
                </td>
              </tr>
              <tr>
                <td class="p-3 border border-[#E2E0DA] text-[#555555]">Формат договора</td>
                <td class="p-3 border border-[#E2E0DA] font-medium">
                  {{ annualContract ? 'Годовой контракт (скидка 15%)' : 'Ежемесячное продление' }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p v-if="client.comment" class="text-xs text-[#555555] bg-[#F7F6F3] p-4 border border-[#E2E0DA]">
          <strong class="text-[#111111]">Примечание:</strong> {{ client.comment }}
        </p>

        <!-- Итог и подпись -->
        <div class="pt-6 border-t border-[#E2E0DA] flex flex-col sm:flex-row justify-between gap-6">
          <div class="text-xs text-[#555555] space-y-2">
            <p class="font-semibold text-[#111111]">Утверждаю:</p>
            <p>{{ provider.signer }}</p>
            <p class="pt-4 border-b border-dashed border-[#888888] w-48 text-[11px]">
              Подпись / М.П.
            </p>
          </div>

          <div class="sm:text-right space-y-1.5 text-sm">
            <p v-if="annualContract" class="text-xs text-[#555555]">
              Скидка за годовой договор: −{{ formatRub(discountAmount) }} / мес
            </p>
            <p class="text-xs uppercase tracking-wider text-[#555555]">Итого к оплате в месяц</p>
            <p class="text-2xl font-semibold text-[#111111]">{{ formatRub(finalMonthly) }}</p>
            <p class="text-xs text-[#555555]">За 12 месяцев: {{ formatRub(annualTotal) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>