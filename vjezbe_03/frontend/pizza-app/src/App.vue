<script setup>
import Header from './components/Header.vue'
import PizzaCard from './components/PizzaCard.vue'
import Footer from './components/Footer.vue'

import { computed, ref, onMounted } from 'vue'

import api from './api/axios.js'
import { getPizze } from './api/pizze.js'

const pizze = ref([]) // vue.js varijabla

onMounted(async () => {
  // dohvati pizze sa backenda kada učitam stranicu (onMounted)
  // kada učitam stranicu, pošalji HTTP GET zahtjev na /pizze

  pizze.value = await getPizze()
  console.log('Dohvaćene pizze:', pizze.value)
})

const odabir = ref({})
const saljeSe = ref(false)
const potvrda = ref('')
const greska = ref('')

const velicine = ['mala', 'srednja', 'jumbo']

const valuta = new Intl.NumberFormat('hr-HR', {
  style: 'currency',
  currency: 'EUR',
})

const formatCijena = (cijena) => valuta.format(cijena)

function dohvatiKolicinu(pizzaId, velicina) {
  return odabir.value[pizzaId]?.[velicina] ?? 0
}

function promijeniKolicinu(pizzaId, velicina, promjena) {
  if (!odabir.value[pizzaId]) {
    odabir.value[pizzaId] = {
      mala: 0,
      srednja: 0,
      jumbo: 0,
    }
  }

  const trenutna = odabir.value[pizzaId][velicina]

  odabir.value[pizzaId][velicina] = Math.max(0, Math.min(99, trenutna + promjena))
  potvrda.value = ''
  greska.value = ''
}

function ponistiOdabir() {
  odabir.value = {}
  greska.value = ''
}

const kosarica = computed(() => {
  const stavke = []

  for (const pizza of pizze.value) {
    for (const velicina of velicine) {
      const kolicina = dohvatiKolicinu(pizza.id, velicina)
      if (kolicina === 0) continue

      stavke.push({
        pizzaId: pizza.id,
        naziv: pizza.naziv,
        velicina,
        kolicina,
        cijena: pizza.cijene?.[velicina] ?? 0,
      })
    }
  }

  return stavke
})

const ukupno = computed(
  () =>
    kosarica.value.reduce(
      (centi, stavka) => centi + Math.round(stavka.cijena * 100) * stavka.kolicina,
      0,
    ) / 100,
)

async function posaljiNarudzbu() {
  if (saljeSe.value || kosarica.value.length === 0) return

  saljeSe.value = true
  greska.value = ''

  try {
    const { data } = await api.post('/narudzbe', {
      id: Date.now(),
      iznos: ukupno.value,
      naruceni_artikli: kosarica.value,
    })
    ponistiOdabir()
    potvrda.value = data.message
  } catch {
    greska.value = 'Narudžbu nije moguće poslati. Pokušaj ponovno.'
  } finally {
    saljeSe.value = false
  }
}
</script>

<template>
  <Header />

  <main
    lang="hr"
    class="min-h-dvh bg-stone-50 px-4 pt-10 font-sans text-stone-900 sm:px-8 sm:pt-16"
  >
    <div class="mx-auto max-w-5xl">
      <header class="mb-8">
        <p class="mb-2 text-xs font-bold tracking-widest text-orange-700 uppercase">Pizza meni</p>
        <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">Odaberi svoju pizzu</h1>
        <p class="mt-3 text-sm text-stone-600">
          Odaberi veličinu i količinu svojih omiljenih pizza.
        </p>
      </header>

      <fieldset
        aria-label="Ponuda pizza"
        :disabled="saljeSe"
        class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <PizzaCard
          v-for="pizza in pizze"
          :key="pizza.id"
          :pizza="pizza"
          :velicine="velicine.filter((velicina) => Number.isFinite(pizza.cijene?.[velicina]))"
          :kolicine="odabir[pizza.id]"
          :format-cijena="formatCijena"
          @promijeni-kolicinu="promijeniKolicinu"
        />
      </fieldset>

      <!-- Empty state -->
      <p v-if="pizze.length === 0" class="py-12 text-center text-stone-500">
        Trenutačno nema dostupnih pizza.
      </p>

      <Footer
        :kosarica="kosarica"
        :ukupno="ukupno"
        :format-cijena="formatCijena"
        :salje-se="saljeSe"
        :potvrda="potvrda"
        :greska="greska"
        @ponisti-odabir="ponistiOdabir"
        @posalji-narudzbu="posaljiNarudzbu"
      />
    </div>
  </main>
</template>
