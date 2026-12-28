<script setup>
defineProps({
  addOns: {
    type: Array,
    required: true,
  },
  selectedAddOnIds: {
    type: Array,
    required: true,
  },
  annualContract: {
    type: Boolean,
    required: true,
  },
  validityOptions: {
    type: Array,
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
});

defineEmits(['toggle-addon', 'update:annualContract', 'update:validityDays']);
</script>

<template>
  <div class="space-y-6">
    <section class="bg-[#FCFBF8] border border-[#E3DFD5] p-6 sm:p-8 space-y-6">
      <div>
        <h2 class="font-editorial text-2xl sm:text-[28px] font-normal text-[#181816]">
          Дополнительные задачи
        </h2>
        <p class="text-sm text-[#6E6B63] mt-1">
          Подключите только то, что реально нужно вашей команде сейчас.
        </p>
      </div>

      <div class="space-y-3">
        <label
          v-for="addon in addOns"
          :key="addon.id"
          :class="[
            'flex items-start justify-between gap-4 p-4 border transition-colors cursor-pointer',
            selectedAddOnIds.includes(addon.id)
              ? 'border-[#181816] bg-[#F1EFE9]'
              : 'border-[#E3DFD5] bg-[#FAF9F6] hover:border-[#A8A397]',
          ]"
        >
          <div class="flex items-start gap-3">
            <input
              type="checkbox"
              :checked="selectedAddOnIds.includes(addon.id)"
              @change="$emit('toggle-addon', addon.id)"
              class="mt-1 w-4 h-4 accent-[#181816] cursor-pointer"
            />
            <div>
              <span class="text-sm font-medium text-[#181816] block">
                {{ addon.title }}
              </span>
              <span class="text-xs text-[#6E6B63] block mt-0.5 leading-relaxed">
                {{ addon.desc }}
              </span>
            </div>
          </div>

          <span class="text-sm font-medium text-[#181816] shrink-0">
            +{{ addon.price.toLocaleString('ru-RU') }} ₽
          </span>
        </label>
      </div>

      <label class="flex items-center justify-between gap-4 pt-4 border-t border-[#EAE6DC] cursor-pointer">
        <div>
          <span class="text-sm font-medium text-[#181816] block">
            Договор на 12 месяцев со скидкой 15%
          </span>
          <span class="text-xs text-[#6E6B63]">
            Фиксируем условия и снижаем ежемесячный платёж
          </span>
        </div>
        <input
          :checked="annualContract"
          @change="$emit('update:annualContract', $event.target.checked)"
          type="checkbox"
          class="w-4 h-4 accent-[#181816] cursor-pointer"
        />
      </label>
    </section>

    <section class="bg-[#FCFBF8] border border-[#E3DFD5] p-6 sm:p-8 space-y-5">
      <div>
        <h2 class="font-editorial text-2xl sm:text-[28px] font-normal text-[#181816]">
          Кому готовим предложение
        </h2>
        <p class="text-sm text-[#6E6B63] mt-1">
          Эти данные подставятся в бланк КП — можно заполнить частично или оставить на потом.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs text-[#6E6B63] mb-1.5">Название компании</label>
          <input
            v-model="client.companyName"
            type="text"
            placeholder="Например, ООО «Вектор Логистик»"
            class="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#DDD8CC] text-sm text-[#181816] focus:outline-none focus:border-[#181816]"
          />
        </div>

        <div>
          <label class="block text-xs text-[#6E6B63] mb-1.5">ИНН</label>
          <input
            v-model="client.inn"
            type="text"
            placeholder="7701234567"
            class="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#DDD8CC] text-sm text-[#181816] focus:outline-none focus:border-[#181816]"
          />
        </div>

        <div>
          <label class="block text-xs text-[#6E6B63] mb-1.5">Контактное лицо</label>
          <input
            v-model="client.contactPerson"
            type="text"
            placeholder="Имя и фамилия"
            class="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#DDD8CC] text-sm text-[#181816] focus:outline-none focus:border-[#181816]"
          />
        </div>

        <div>
          <label class="block text-xs text-[#6E6B63] mb-1.5">Срок действия КП</label>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="days in validityOptions"
              :key="days"
              type="button"
              @click="$emit('update:validityDays', days)"
              :class="[
                'py-2.5 border text-xs sm:text-sm transition-colors cursor-pointer',
                validityDays === days
                  ? 'border-[#181816] bg-[#181816] text-[#FAF9F6]'
                  : 'border-[#DDD8CC] bg-[#FAF9F6] text-[#181816] hover:border-[#8C887E]',
              ]"
            >
              {{ days }} дн.
            </button>
          </div>
        </div>
      </div>

      <div>
        <label class="block text-xs text-[#6E6B63] mb-1.5">Комментарий</label>
        <textarea
          v-model="client.comment"
          rows="2"
          placeholder="Коротко о задаче или важных деталях для юриста..."
          class="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#DDD8CC] text-sm text-[#181816] focus:outline-none focus:border-[#181816]"
        />
      </div>
    </section>
  </div>
</template>