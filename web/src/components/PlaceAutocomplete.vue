<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Loader } from '@googlemaps/js-api-loader';
const emit = defineEmits(['chosen']);
const inputRef = ref<HTMLInputElement|null>(null);


onMounted(async () => {
const loader = new Loader({ apiKey: import.meta.env.VITE_GMAPS_BROWSER_KEY, libraries: ['places'] });
await loader.load();
const ac = new google.maps.places.Autocomplete(inputRef.value!, {
fields: ['place_id','name','formatted_address','geometry','address_components']
});
ac.addListener('place_changed', () => {
const p = ac.getPlace();
emit('chosen', {
placeId: p.place_id,
name: p.name,
formattedAddress: p.formatted_address,
lat: p.geometry?.location?.lat(),
lng: p.geometry?.location?.lng(),
addressComponents: p.address_components
});
});
});
</script>
<template>
<input ref="inputRef" placeholder="Search address or business" class="input" />
</template>
<style scoped>
.input{padding:.6rem;border:1px solid #ddd;border-radius:.5rem;width:100%;}
</style>