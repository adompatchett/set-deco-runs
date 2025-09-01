<script setup lang="ts">
import { ref } from 'vue';
import PlaceAutocomplete from './PlaceAutocomplete.vue';
import { api } from '../services/api';


const title = ref('');
const shootDate = ref<string>('');
const stops = ref<any[]>([]);


async function addPlace(place: any){
const saved = await api.savePlace(place);
stops.value.push({
place: saved,
windowStart: '',
windowEnd: '',
contact: { name: '', phone: '', email: '' },
instructionsTemplate: 'Pick up {{itemsCount}} items from {{place.name}}. Ask for {{contact.name}} ({{contact.phone}}).',
instructionsData: {},
items: []
});
}
function addItem(stopIdx:number){
stops.value[stopIdx].items.push({ name: '', quantity: 1, expectedCost: 0, ownedBy: 'rental' });
}
async function save(){
// Normalize items to Item docs on server; for MVP, inline minimal structure
const payload = {
title: title.value,
shootDate: shootDate.value,
stops: stops.value.map(s => ({
place: s.place._id,
windowStart: s.windowStart || null,
windowEnd: s.windowEnd || null,
contact: s.contact,
instructionsTemplate: s.instructionsTemplate,
instructionsData: s.instructionsData,
items: s.items.map((it:any)=>({ item: it.itemId || null, quantity: it.quantity||1, expectedCost: it.expectedCost||0 }))
}))
};
const created = await api.createRunSheet(payload);
alert('RunSheet created: '+created._id);
}
</script>
<template>
<div class="space-y-4">
<h2>Create Run Sheet</h2>
<label>Title <input v-model="title" class="input" /></label>
<label>Date <input v-model="shootDate" type="date" class="input" /></label>
<div>
<h3>Add Stop</h3>
<PlaceAutocomplete @chosen="addPlace" />
</div>


<div v-for="(s,si) in stops" :key="si" class="p-3 border rounded">
<div class="text-sm opacity-70">{{ s.place.name }} — {{ s.place.formattedAddress }}</div>
<div class="grid" style="grid-template-columns:1fr 1fr; gap: .5rem; margin:.5rem 0;">
<input v-model="s.windowStart" type="datetime-local" class="input"/>
<input v-model="s.windowEnd" type="datetime-local" class="input"/>
</div>
<div class="grid" style="grid-template-columns:1fr 1fr 1fr; gap:.5rem;">
<input v-model="s.contact.name" placeholder="Contact name" class="input"/>
<input v-model="s.contact.phone" placeholder="Contact phone" class="input"/>
<input v-model="s.contact.email" placeholder="Contact email" class="input"/>
</div>
<textarea v-model="s.instructionsTemplate" class="input" rows="3"></textarea>
<div class="mt-2">
<button @click="addItem(si)">+ Add Item</button>
<div v-for="(it,ii) in s.items" :key="ii" class="grid" style="grid-template-columns:2fr 1fr 1fr; gap:.5rem; margin-top:.5rem;">
<input v-model="it.name" placeholder="Item name" class="input"/>
<input v-model.number="it.quantity" type="number" min="1" class="input"/>
<input v-model.number="it.expectedCost" type="number" step="0.01" class="input"/>
</div>
</div>
</div>


<button @click="save">Save Run Sheet</button>
</div>
</template>
<style scoped>
.input{padding:.5rem;border:1px solid #ddd;border-radius:.5rem;width:100%;}
button{padding:.5rem .75rem;border:1px solid #333;border-radius:.5rem;background:#111;color:#fff}
</style>