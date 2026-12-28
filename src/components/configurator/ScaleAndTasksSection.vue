<script setup>
defineProps({
  companyScales: {
    type: Array,
    required: true,
  },
  scaleId: {
    type: String,
    required: true,
  },
  monthlyTasks: {
    type: Number,
    required: true,
  },
  tasksConfig: {
    type: Object,
    required: true,
  },
  extraTasksCount: {
    type: Number,
    required: true,
  },
  tasksSurcharge: {
    type: Number,
    required: true,
  },
});

defineEmits(['update:scaleId', 'update:monthlyTasks']);
</script>

<template>
  <section class="bg-[#FCFBF8] border border-[#E3DFD5] p-6 sm:p-8 space-y-8">
    <div class="space-y-4">
      <div>
        <h2 class="font-editorial text-2xl sm:text-[28px] font-normal text-[#181816]">
          Формат компании
        </h2>
        <p class="text-sm text-[#6E6B63] mt-1">
          Учитываем число юрлиц, согласований и глубину проверки документов.
        </p>
      </div>

      <div class="grid sm:grid-cols-3 gap-3">
        <button
          v-for="scale in companyScales"
          :key="scale.id"
          type="button"
          @click="$emit('update:scaleId', scale.id)"
          :class="[
            'p-4 border text-left transition-colors cursor-pointer space-y-1.5',
            scaleId === scale.id
              ? 'border-[#181816] bg-[#F1EFE9]'
              : 'border-[#E3DFD5] bg-[#FAF9F6] hover:border-[#A8A397]',
          ]"
        >
          <span class="text-sm font-medium text-[#181816] block">
            {{ scale.label }}
          </span>
          <span class="text-xs text-[#6E6B63] block">
            {{ scale.note }}
          </span>
        </button>
      </div>
    </div>

    <div class="pt-6 border-t border-[#EAE6DC] space-y-4">
      <div class="flex items-baseline justify-between gap-4">
        <div>
          <h3 class="font-editorial text-xl sm:text-2xl font-normal text-[#181816]">
            Примерный объём задач в месяц
          </h3>
          <p class="text-xs text-[#6E6B63] mt-0.5">
            Договоры, правки, запросы контрагентов и устные консультации
          </p>
        </div>
        <div class="text-right shrink-0">
          <span class="font-editorial text-2xl sm:text-3xl text-[#181816]">
            {{ monthlyTasks }}
          </span>
          <span class="text-xs text-[#6E6B63] ml-1">шт.</span>
        </div>
      </div>

      <input
        :value="monthlyTasks"
        @input="$emit('update:monthlyTasks', Number($event.target.value))"
        type="range"
        :min="tasksConfig.min"
        :max="tasksConfig.max"
        :step="tasksConfig.step"
        class="w-full accent-[#181816] cursor-pointer"
      />

      <div class="flex items-center justify-between text-xs text-[#6E6B63]">
        <span>От {{ tasksConfig.min }} до {{ tasksConfig.max }} задач</span>
        <span v-if="extraTasksCount > 0">
          +{{ extraTasksCount }} задач сверх базы (+{{ tasksSurcharge.toLocaleString('ru-RU') }} ₽)
        </span>
        <span v-else>
          В пределах базовых {{ tasksConfig.includedTasks }} задач
        </span>
      </div>
    </div>
  </section>
</template>