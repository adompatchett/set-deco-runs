<script setup lang="ts">
import { ref } from 'vue';
import QrScan from '../components/QrScan.vue';
import { api } from '../services/api';
import { useRouter } from 'vue-router';


const router = useRouter();
const last = ref<any>(null);


async function onResult(decoded:string){
last.value = decoded;
try {
const item = await api.itemByQr(decoded);
alert('Item: '+item.name);
} catch(e){ alert('QR not recognized'); }
}


function simulateRun(){
// Demo navigation to a run/stop view
router.push({ name: 'stop', params: { id: 'DEMO_ID', index: 0 }});
}
</script>
<template>
<div class="space-y-4">
<h1>Driver • My Runs</h1>
<button @click="simulateRun">Open a run (demo)</button>
<h3>Scan Item QR</h3>
<QrScan @result="onResult" />
<div v-if="last">Last: {{ last }}</div>
</div>
</template>