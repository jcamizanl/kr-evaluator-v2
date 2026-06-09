# KREval — OKR Quality Analyzer

## Deploy en Vercel (recomendado)

### 1. Sube el proyecto a GitHub
```bash
git init
git add .
git commit -m "initial"
git remote add origin https://github.com/tu-usuario/kr-evaluator.git
git push -u origin main
```

### 2. Importa en Vercel
- Ve a https://vercel.com/new
- Conecta el repo
- En **Build & Output Settings** deja los defaults (Vite se detecta automáticamente)

### 3. Agrega la variable de entorno en Vercel
- Settings → Environment Variables
- Name: `ANTHROPIC_API_KEY`
- Value: `sk-ant-...`
- Entornos: ✅ Production ✅ Preview ✅ Development
- Haz **Redeploy**

---

## Desarrollo local

```bash
npm install

# Opción A — con Vercel CLI (simula el entorno real)
npx vercel dev

# Opción B — solo frontend con proxy Vite
cp .env.example .env        # pon tu key en VITE_ANTHROPIC_API_KEY
npm run dev
```

---

## Estructura
```
kr-evaluator/
├── api/
│   └── proxy.js          ← Serverless function (Vercel)
├── vercel.json            ← Routing rules
├── src/
│   ├── components/        ← KRForm, EvalPanel, KRTable, ScoreRing, DimBars
│   ├── hooks/             ← useKRStorage, useKREvaluator, useExport
│   ├── App.jsx
│   └── index.css
├── server.js              ← Proxy Express (alternativa sin Vercel)
└── package.json
```
