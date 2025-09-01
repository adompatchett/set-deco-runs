const base = import.meta.env.VITE_API_BASE;


export const api = {
savePlace: (payload: any) => fetch(`${base}/places`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).then(r=>r.json()),
nearPlaces: (lng:number,lat:number,radius=5000)=>fetch(`${base}/places/near?lng=${lng}&lat=${lat}&radius=${radius}`).then(r=>r.json()),


createItem: (payload:any)=>fetch(`${base}/items`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(r=>r.json()),
itemByQr: (code:string)=>fetch(`${base}/items/by-qr?code=${encodeURIComponent(code)}`).then(r=>r.json()),


createRunSheet: (payload:any)=>fetch(`${base}/runsheets`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(r=>r.json()),
getRunSheet: (id:string)=>fetch(`${base}/runsheets/${id}`).then(r=>r.json()),
assignDriver: (id:string, driverId:string)=>fetch(`${base}/runsheets/${id}/assign`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({driverId})}).then(r=>r.json()),
stopInstructions: (id:string, index:number)=>fetch(`${base}/runsheets/${id}/stops/${index}/instructions`).then(r=>r.json()),
handoff: (id:string, payload:any)=>fetch(`${base}/runsheets/${id}/handoff`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(r=>r.json())
};