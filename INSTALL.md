# 🚀 Guia de Instalação Rápida - Aura Motors

## Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## Passos de Instalação

### 1. Instalar Dependências

```bash
npm install
```

### 2. Executar em Desenvolvimento

```bash
npm run dev
```

O site estará disponível em: `http://localhost:3000`

**Nota**: O Next.js redirecionará automaticamente para `/en` (inglês) como idioma padrão.

### 3. Acessar Outros Idiomas

- Inglês: `http://localhost:3000/en`
- Português: `http://localhost:3000/pt`
- Francês: `http://localhost:3000/fr`

## 📦 Build para Produção

```bash
npm run build
npm start
```

## 🎨 Adicionar Modelo 3D Real

1. Baixe ou crie um modelo GLB/GLTF do carro
2. Coloque o arquivo em `public/models/` (ex: `aura-model-s.glb`)
3. Edite `components/3d/ModelViewer3D.tsx`
4. Siga o exemplo em `components/3d/CarModelGLB.example.tsx`

## 🔧 Personalização

### Cores

Edite `tailwind.config.ts` para alterar as cores do tema:

```typescript
colors: {
  'aura-dark': '#0A1225',
  'aura-blue': '#0066FF',
  // ...
}
```

### Traduções

Edite os arquivos em `messages/`:
- `messages/en.json` - Inglês
- `messages/pt.json` - Português
- `messages/fr.json` - Francês

## ⚠️ Problemas Comuns

### Erro de módulo não encontrado

Execute novamente:
```bash
npm install
```

### Erro de TypeScript

Verifique se todas as dependências estão instaladas:
```bash
npm install --save-dev @types/node @types/react @types/react-dom @types/three
```

### Imagens não carregam

Verifique se os domínios estão configurados em `next.config.mjs`:
```javascript
images: {
  domains: ['images.unsplash.com', 'cdn.pixabay.com'],
}
```

## 📚 Documentação

Consulte o `README.md` para mais informações detalhadas.

