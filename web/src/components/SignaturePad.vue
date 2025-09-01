<script setup lang="ts">
import { onMounted, ref } from 'vue';
import SignaturePad from 'signature_pad';
const emit = defineEmits(['done']);
const canvasRef = ref<HTMLCanvasElement|null>(null);
let pad: any;


onMounted(() => { pad = new SignaturePad(canvasRef.value!); });
function save(){ emit('done', canvasRef.value!.toDataURL('image/png')); }
function clear(){ pad.clear(); }
</script>
<template>
<div>
<canvas ref="canvasRef" width="320" height="160" style="border:1px solid #ccc;border-radius:8px"/>
<div class="mt-2 flex gap-2">
<button @click="save">Save Signature</button>
<button @click="clear">Clear</button>
</div>
</div>
</template>