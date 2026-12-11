<script setup>
import { computed } from 'vue'

const props = defineProps({
  kosarica: { type: Array, required: true },
  ukupno: { type: Number, required: true },
  formatCijena: { type: Function, required: true },
  saljeSe: Boolean,
  potvrda: { type: String, default: '' },
  greska: { type: String, default: '' },
})

const emit = defineEmits(['ponisti-odabir', 'posalji-narudzbu'])

const brojPizza = computed(() => props.kosarica.reduce((broj, stavka) => broj + stavka.kolicina, 0))
</script>

<template>
  <footer
    class="sticky bottom-0 z-10 mt-8 rounded-t-2xl border border-stone-200 bg-white p-4 shadow-lg sm:p-5"
  >
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div aria-live="polite" aria-atomic="true">
        <p class="text-sm text-stone-500">Broj pizza: {{ brojPizza }}</p>
        <p class="mt-1 text-xl font-bold">Ukupno: {{ formatCijena(ukupno) }}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          :disabled="brojPizza === 0 || saljeSe"
          class="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
          @click="emit('ponisti-odabir')"
        >
          Poništi odabir
        </button>
        <button
          type="button"
          :disabled="brojPizza === 0 || saljeSe"
          class="cursor-pointer rounded-lg bg-orange-700 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
          @click="emit('posalji-narudzbu')"
        >
          {{ saljeSe ? 'Slanje narudžbe…' : 'Pošalji narudžbu' }}
        </button>
      </div>
    </div>
    <p v-if="potvrda" role="status" class="mt-2 text-sm text-green-800">{{ potvrda }}</p>
    <p v-if="greska" role="alert" class="mt-2 text-sm text-red-800">{{ greska }}</p>
  </footer>
</template>
