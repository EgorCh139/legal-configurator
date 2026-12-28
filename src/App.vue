<script setup>
import { ref } from 'vue';
import { legalConfigData } from './data/legalConfigData';
import { useConfiguratorState } from './composables/useConfiguratorState';
import AppHeader from './components/layout/AppHeader.vue';
import PracticeSection from './components/configurator/PracticeSection.vue';
import ScaleAndTasksSection from './components/configurator/ScaleAndTasksSection.vue';
import AddOnsAndClientSection from './components/configurator/AddOnsAndClientSection.vue';
import SummarySidebar from './components/summary/SummarySidebar.vue';
import PrintableQuote from './components/quote/PrintableQuote.vue';

const {
  state,
  saveStatus,
  selectedPractice,
  selectedScale,
  extraTasksCount,
  tasksSurcharge,
  selectedAddOns,
  scaledBaseAmount,
  subtotalMonthly,
  discountAmount,
  finalMonthly,
  annualTotal,
  toggleAddOn,
  resetConfig,
} = useConfiguratorState();

const isQuoteModalOpen = ref(false);
const handlePrint = () => window.print();
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#F6F4EF] text-[#181816]">
    <AppHeader
      :quote-number="state.quoteNumber"
      :save-status="saveStatus"
      @reset="resetConfig"
      @open-quote="isQuoteModalOpen = true"
    />

    <main class="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div class="max-w-2xl mb-10">
        <h1 class="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-tight text-[#181816]">
          Соберите формат юридической поддержки и выгрузите КП
        </h1>
       <p class="text-sm sm:text-base text-[#6E6B63] mt-3 leading-relaxed">
        Выберите направление, масштаб и задачи — расчёт пересчитывается сразу, а результат можно открыть в виде КП.
      </p>
      </div>

      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-8 space-y-6">
          <PracticeSection
            :practice-areas="legalConfigData.practiceAreas"
            v-model="state.practiceAreaId"
          />

          <ScaleAndTasksSection
            :company-scales="legalConfigData.companyScales"
            v-model:scale-id="state.scaleId"
            v-model:monthly-tasks="state.monthlyTasks"
            :tasks-config="legalConfigData.tasksConfig"
            :extra-tasks-count="extraTasksCount"
            :tasks-surcharge="tasksSurcharge"
          />

          <AddOnsAndClientSection
            :add-ons="legalConfigData.addOns"
            :selected-add-on-ids="state.selectedAddOnIds"
            v-model:annual-contract="state.annualContract"
            :validity-options="legalConfigData.validityOptions"
            v-model:validity-days="state.validityDays"
            :client="state.client"
          />
        </div>

        <div class="lg:col-span-4">
          <SummarySidebar
            :selected-practice="selectedPractice"
            :selected-scale="selectedScale"
            :monthly-tasks="state.monthlyTasks"
            :extra-tasks-count="extraTasksCount"
            :tasks-surcharge="tasksSurcharge"
            :selected-add-ons="selectedAddOns"
            :scaled-base-amount="scaledBaseAmount"
            :subtotal-monthly="subtotalMonthly"
            :annual-contract="state.annualContract"
            :discount-amount="discountAmount"
            :final-monthly="finalMonthly"
            :annual-total="annualTotal"
            :client-company="state.client.companyName"
            @open-quote="isQuoteModalOpen = true"
            @print-quote="handlePrint"
          />
        </div>
      </div>
    </main>

    <PrintableQuote
      :is-open="isQuoteModalOpen"
      :provider="legalConfigData.providerInfo"
      :quote-number="state.quoteNumber"
      :validity-days="state.validityDays"
      :client="state.client"
      :selected-practice="selectedPractice"
      :selected-scale="selectedScale"
      :monthly-tasks="state.monthlyTasks"
      :selected-add-ons="selectedAddOns"
      :annual-contract="state.annualContract"
      :discount-amount="discountAmount"
      :final-monthly="finalMonthly"
      :annual-total="annualTotal"
      @close="isQuoteModalOpen = false"
      @print="handlePrint"
    />
  </div>
</template>