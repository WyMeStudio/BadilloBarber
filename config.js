// Datos del proyecto de Supabase (Project Settings → API). Con url vacía la web funciona en modo demo y no guarda nada.
window.BB = {
  url: 'https://ngyahonwwrjuhqxodozd.supabase.co',
  key: 'sb_publishable_SVI0-OPOdXdR7ynE4zjbwQ_P12ucLtX', // publishable / anon key (es pública, la protegen las reglas RLS de supabase.sql)
  whatsapp: '34656923011', // WhatsApp de la barbería, con prefijo de país y sin espacios
  // Datos del titular para el aviso legal y la privacidad (legal.html). Rellénalos antes de publicar.
  legal: { titular: 'Daniel Badillo Roman', nif: '25629089M', email: 'danielbadilloroman@gmail.com' } // nombre y apellidos (o razón social), NIF/DNI y email de contacto
};

// Llamada mínima a la API REST de Supabase, compartida por index.html y admin.html.
window.BB.api = async (path, { method = 'GET', body, token, prefer } = {}) => {
  const h = { apikey: BB.key, 'Content-Type': 'application/json' };
  if (token) h.Authorization = 'Bearer ' + token;
  if (prefer) h.Prefer = prefer;
  const r = await fetch(BB.url + path, { method, headers: h, body: body && JSON.stringify(body) });
  const t = await r.text();
  let j = null; try { j = t ? JSON.parse(t) : null } catch { }
  if (!r.ok) { const e = new Error(j?.message || j?.msg || j?.error_description || r.statusText); e.status = r.status; e.code = j?.code; throw e }
  return j;
};
