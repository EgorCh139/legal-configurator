import { ref, computed, watch } from 'vue';
import { legalConfigData } from '../data/legalConfigData';

const STORAGE_KEY = 'pravovoy_kontur_draft_v1';

function getDefaultState() {
  return {
    practiceAreaId: legalConfigData.practiceAreas[0].id,
    scaleId: legalConfigData.companyScales[1].id,
    monthlyTasks: legalConfigData.tasksConfig.defaultTasks,
    selectedAddOnIds: ['tax-compliance'],
    annualContract: false,
    validityDays: 14,
    client: {
      companyName: '',
      inn: '',
      contactPerson: '',
      email: '',
      comment: '',
    },
    quoteNumber: `КП-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`,
  };
}

function loadState() {
  const defaults = getDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      client: {
        ...defaults.client,
        ...(parsed.client || {}),
      },
    };
  } catch {
    return defaults;
  }
}

export function useConfiguratorState() {
  const state = ref(loadState());
  const saveStatus = ref('Черновик сохранён');

  watch(
    state,
    (val) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
        const time = new Date().toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
        });
        saveStatus.value = `Сохранено в ${time}`;
      } catch {
        // Игнорируем ошибку переполнения хранилища
      }
    },
    { deep: true }
  );

  const selectedPractice = computed(
    () =>
      legalConfigData.practiceAreas.find((item) => item.id === state.value.practiceAreaId) ||
      legalConfigData.practiceAreas[0]
  );

  const selectedScale = computed(
    () =>
      legalConfigData.companyScales.find((item) => item.id === state.value.scaleId) ||
      legalConfigData.companyScales[0]
  );

  const extraTasksCount = computed(() =>
    Math.max(0, state.value.monthlyTasks - legalConfigData.tasksConfig.includedTasks)
  );

  const tasksSurcharge = computed(
    () => extraTasksCount.value * legalConfigData.tasksConfig.pricePerTask
  );

  const selectedAddOns = computed(() =>
    legalConfigData.addOns.filter((item) => state.value.selectedAddOnIds.includes(item.id))
  );

  const addOnsTotal = computed(() =>
    selectedAddOns.value.reduce((sum, item) => sum + item.price, 0)
  );

  const scaledBaseAmount = computed(() =>
    Math.round(
      (selectedPractice.value.basePrice + tasksSurcharge.value) * selectedScale.value.multiplier
    )
  );

  const subtotalMonthly = computed(() => scaledBaseAmount.value + addOnsTotal.value);

  const discountAmount = computed(() =>
    state.value.annualContract ? Math.round(subtotalMonthly.value * 0.15) : 0
  );

  const finalMonthly = computed(() => subtotalMonthly.value - discountAmount.value);

  const annualTotal = computed(() => finalMonthly.value * 12);

  const toggleAddOn = (id) => {
    const index = state.value.selectedAddOnIds.indexOf(id);
    if (index === -1) {
      state.value.selectedAddOnIds.push(id);
    } else {
      state.value.selectedAddOnIds.splice(index, 1);
    }
  };

  const resetConfig = () => {
    state.value = getDefaultState();
    localStorage.removeItem(STORAGE_KEY);
    saveStatus.value = 'Сброшено к базовому расчёту';
  };

  return {
    state,
    saveStatus,
    selectedPractice,
    selectedScale,
    extraTasksCount,
    tasksSurcharge,
    selectedAddOns,
    addOnsTotal,
    scaledBaseAmount,
    subtotalMonthly,
    discountAmount,
    finalMonthly,
    annualTotal,
    toggleAddOn,
    resetConfig,
  };
}