<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import SignaturePad from '../components/SignaturePad.vue';
import { api } from '../services/api';


const route = useRoute();
const runId = route.params.id as string;
const idx = Number(route.params.index);
const instructions = ref('Loading...');


onMounted(async () => {
const res = await api.stopInstructions(runId, idx);
instructions.value = res.text || '(no instructions)';
});


async function submitSig(dataUrl:string){
await api.handoff(runId, {
action: 'pickup', stopIndex: idx, itemId: null, status: 'ok',
signaturePngUrl: dataUrl, sigName: 'Recipient', gps: { lat: 0, lng: 0 }, notes: ''
});
alert('Handoff recorded');
}
</script>
<template>
<div class="space-y-4">
<h2>Stop Instructions</h2>
<pre style="white-space:pre-wrap">{{ instructions }}</pre>
<h3>Signature</h3>
<SignaturePad @done="submitSig" />
</div>
</template>