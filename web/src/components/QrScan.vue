<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue';
import { Html5QrcodeScanner } from 'html5-qrcode';
const emit = defineEmits(['result']);
let scanner: any;


onMounted(() => {
scanner = new Html5QrcodeScanner('qr-root', { fps: 10, qrbox: 250 });
scanner.render((decoded:any) => { emit('result', decoded); scanner.clear(); }, () => {});
});


onBeforeUnmount(() => { if (scanner) scanner.clear(); });
</script>
<template>
<div id="qr-root" style="width:100%"></div>
</template>