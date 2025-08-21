const bookings = globalThis.__didgar_bookings ||= []
export default function handler(req,res){ if(req.method==='POST'){ const b = { id: Date.now().toString(), ...req.body }; bookings.unshift(b); return res.json({ok:true,booking:b}); } res.json({bookings}); }
