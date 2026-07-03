# Muy Viajeras

E-commerce de accesorios de viaje para Chile, construido con Next.js App Router, TypeScript, Tailwind CSS, Supabase y MercadoPago.

## Desarrollo local

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

La app pública vive en `app/(storefront)` y el panel administrativo vive en `app/(admin)`.

## Variables de entorno

Las credenciales reales no deben versionarse. Usa `.env.local` localmente y configura las mismas variables en Vercel cuando existan el proyecto Supabase y la cuenta MercadoPago reales.
