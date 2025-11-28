# 🚗 Aura Motors - Landing Page Premium

Landing page moderna, premium e altamente tecnológica para a marca automobilística fictícia **AURA MOTORS**, desenvolvida com Next.js 14.

## ✨ Características

- 🎨 **Design Premium**: Estética futurista inspirada em Tesla, BMW iSeries e Lucid Motors
- 🌐 **Multilíngue**: Suporte completo para Inglês, Português e Francês
- 🎭 **Animações Suaves**: Framer Motion para transições e efeitos visuais
- 🎮 **Visualização 3D**: Seção interativa com react-three-fiber para visualizar o carro em 3D
- 📱 **100% Responsivo**: Design adaptável para todos os dispositivos
- ⚡ **Performance Otimizada**: Next.js 14 com App Router

## 🛠️ Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **Framer Motion** - Animações
- **react-three-fiber + Drei** - Visualização 3D
- **Swiper.js** - Carrosséis
- **next-intl** - Internacionalização
- **Lucide React** - Ícones

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd AuraMotors
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
AuraMotors/
├── app/
│   ├── [locale]/          # Rotas com suporte a idiomas
│   │   ├── layout.tsx     # Layout com Header e Footer
│   │   └── page.tsx       # Página principal
│   ├── globals.css        # Estilos globais
│   └── layout.tsx         # Layout raiz
├── components/
│   ├── 3d/
│   │   └── ModelViewer3D.tsx  # Visualizador 3D do carro
│   ├── Header.tsx         # Cabeçalho com navegação
│   ├── Footer.tsx         # Rodapé
│   ├── Hero.tsx           # Seção hero
│   ├── Features.tsx        # Destaques/Features
│   ├── ModelsGallery.tsx  # Galeria de modelos
│   ├── Technology.tsx      # Tecnologia AuraDrive™
│   ├── Comparison.tsx      # Comparação de modelos
│   ├── Testimonials.tsx   # Depoimentos
│   └── Dealers.tsx        # Concessionárias
├── i18n/
│   ├── routing.ts          # Configuração de rotas i18n
│   └── request.ts         # Configuração de requisições i18n
├── messages/
│   ├── en.json            # Traduções em inglês
│   ├── pt.json            # Traduções em português
│   └── fr.json            # Traduções em francês
└── public/                # Arquivos estáticos
```

## 🎨 Identidade Visual

### Cores
- **Dark Blue**: `#0A1225` - Cor principal de fundo
- **Blue**: `#0066FF` - Cor de destaque
- **Neon Blue**: `#00D4FF` - Efeitos neon e brilho
- **White**: `#FFFFFF` - Textos e contrastes

### Tipografia
- **Inter Bold** - Títulos
- **Inter Regular/Medium** - Corpo do texto

## 🌍 Idiomas Suportados

- 🇺🇸 Inglês (en) - Padrão
- 🇧🇷 Português (pt)
- 🇫🇷 Francês (fr)

## 🎮 Seção 3D

A seção de visualização 3D permite:
- Rotacionar o modelo do carro
- Zoom in/out
- Mudança de cores (5 opções)
- Visualização de interior/exterior
- Ambiente com iluminação suave

**Nota**: Atualmente usa um modelo placeholder. Para usar um modelo GLB real:
1. Coloque o arquivo `.glb` na pasta `public/models/`
2. Descomente o código no componente `ModelViewer3D.tsx`
3. Ajuste o caminho do modelo

## 📦 Build para Produção

```bash
npm run build
npm start
```

## 🔧 Configurações

### Adicionar Novo Idioma

1. Adicione o locale em `i18n/routing.ts`
2. Crie um arquivo `messages/[locale].json`
3. Adicione todas as traduções necessárias

### Personalizar Cores

Edite `tailwind.config.ts` para ajustar as cores do tema.

## 📝 Licença

Este projeto é fictício e foi criado para fins de demonstração.

## 👨‍💻 Desenvolvido com

- Next.js 14
- TypeScript
- TailwindCSS
- Framer Motion
- react-three-fiber

---

**Aura Motors** - The Future of Electric Driving ⚡

