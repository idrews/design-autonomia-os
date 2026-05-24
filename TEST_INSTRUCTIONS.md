# 🧪 Como Testar o Design System

## ✅ Teste 1: Executar a Página de Demo

### Pré-requisitos
```bash
# 1. Instale dependências
npm install clsx tailwind-merge
npm install -D tailwindcss postcss autoprefixer
npm install -D @tailwindcss/typography @tailwindcss/forms @tailwindcss/aspect-ratio

# 2. Configure Tailwind (se não estiver)
npx tailwindcss init -p
```

### Executar Demo
```bash
# Inicie o Next.js
npm run dev

# Visite:
# http://localhost:3000/demo
```

**O que você verá:**
- ✅ Todos os 8 atoms com variantes
- ✅ Todos os 6 molecules funcionando
- ✅ Organisms e templates renderizados
- ✅ Design tokens em ação
- ✅ DashboardTemplate com Header + Sidebar

---

## ✅ Teste 2: Verificar TypeScript

### Verificar erros de tipo
```bash
# Rode type check
npx tsc --noEmit

# Deve retornar: 0 errors
```

### Se houver erros
```bash
# Execute no projeto raiz
npx tsc --noEmit 2>&1 | head -20
```

**Expected:** Zero erros (✅)

---

## ✅ Teste 3: Verificar Tailwind CSS

### 1. Teste cores
```tsx
// Na página de demo, você deve ver:
<div className="bg-primary-500">  {/* Azul */}
<div className="bg-success-500">  {/* Verde */}
<div className="bg-error-500">    {/* Vermelho */}
```

### 2. Teste spacing
```tsx
// Deve funcionar:
<div className="p-4 m-6 gap-3 w-12 h-12">
```

### 3. Teste responsividade
```tsx
// Deve funcionar:
<div className="hidden md:flex lg:grid">
```

---

## ✅ Teste 4: Testar Componentes Individualmente

### Criar arquivo de teste simples
```typescript
// src/app/test/page.tsx
'use client';

import { Button, Input, Text, Badge } from '@/components';

export default function TestPage() {
  return (
    <div className="p-8 space-y-4">
      <Text as="h1" variant="heading">Test Page</Text>
      <Button>Test Button</Button>
      <Input placeholder="Test input" />
      <Badge variant="primary">Test Badge</Badge>
    </div>
  );
}
```

Visite: `http://localhost:3000/test`

---

## ✅ Teste 5: Verificar Componentes Específicos

### Button
```tsx
import { Button } from '@/components';

// Teste todas as variantes
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>

// Teste tamanhos
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// Teste estados
<Button disabled>Disabled</Button>
<Button isLoading>Loading</Button>
```

### Input
```tsx
import { Input, InputField } from '@/components';

// Com erro
<InputField
  label="Email"
  type="email"
  error="Email inválido"
/>

// Desabilitado
<Input disabled placeholder="Disabled" />
```

### Card
```tsx
import { Card, CardHeader, CardBody, CardFooter } from '@/components';

<Card variant="elevated">
  <CardHeader>Header</CardHeader>
  <CardBody>Body content</CardBody>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Alert
```tsx
import { Alert } from '@/components';

<Alert type="info" title="Info">Message</Alert>
<Alert type="success" title="Success" dismissible>Message</Alert>
<Alert type="warning" title="Warning">Message</Alert>
<Alert type="error" title="Error">Message</Alert>
```

### Modal
```tsx
import { Modal, Button } from '@/components';
import { useState } from 'react';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open Modal</Button>
<Modal isOpen={open} onClose={() => setOpen(false)} title="Modal Title">
  Content here
</Modal>
```

---

## ✅ Teste 6: Verificar Design Tokens

### Verificar se tokens estão importáveis
```typescript
import {
  colors,
  spacing,
  typography,
  radius,
  shadows,
  transitions,
} from '@/design-system/tokens';

// Uso em TypeScript
const primaryColor = colors.primary[500];
const padding = spacing[4];
const borderRadius = radius.md;
```

### Verificar Tailwind classes
```tsx
// Todas essas classes devem funcionar:
className="bg-primary-500"      {/* Token color */}
className="p-4"                 {/* Token spacing */}
className="rounded-md"          {/* Token radius */}
className="shadow-md"           {/* Token shadow */}
className="transition-all"      {/* Token transition */}
```

---

## ✅ Teste 7: Testes de Acessibilidade

### Verificar ARIA labels
```bash
# Abra DevTools (F12)
# Clique em Elements/Inspector
# Verifique se os componentes têm:
# - aria-label em botões de ícone
# - aria-invalid em inputs com erro
# - role="alert" em alerts
# - role="dialog" em modals
```

### Verificar keyboard navigation
```
1. Abra http://localhost:3000/demo
2. Pressione TAB para navegar entre componentes
3. Todos os buttons/inputs devem ser focáveis
4. Focus state visível (outline)
```

### Verificar cores de contraste
```
1. DevTools → Accessibility tab
2. Todos os textos devem ter contraste ≥ 4.5:1 (WCAG AA)
3. Cores importantes não devem depender apenas de cor
```

---

## 📋 Checklist de Teste Completo

- [ ] Page `/demo` renderiza sem erros
- [ ] TypeScript: `npx tsc --noEmit` = 0 errors
- [ ] Todas as cores Tailwind funcionam
- [ ] Todos os buttons têm as 5 variantes visíveis
- [ ] Inputs renderizam com label, error, hint
- [ ] Cards com Header/Body/Footer funcionam
- [ ] Alerts dos 4 tipos aparecem
- [ ] Modal abre/fecha corretamente
- [ ] DashboardTemplate renderiza com Sidebar
- [ ] Header sticky funciona ao scroll
- [ ] Elementos focáveis têm outline visível
- [ ] Página é responsiva (redimensione a janela)
- [ ] Nenhum console error/warning

---

## 🔧 Se Algo Não Funcionar

### Erro: "Module not found: '@/components'"
```bash
# Verifique tsconfig.json tem:
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Erro: Tailwind classes não aplicam
```bash
# Verifique tailwind.config.ts:
content: [
  './src/app/**/*.{js,ts,jsx,tsx}',
  './src/components/**/*.{js,ts,jsx,tsx}',
  './src/design-system/**/*.{js,ts,jsx,tsx}',
]
```

### Erro: "cn is not defined"
```bash
npm install clsx tailwind-merge
```

### Erro: TypeScript errors
```bash
# Certifique-se de que:
# 1. Todos os componentes são 'use client' (Client Components)
# 2. Props têm tipos definidos
# 3. ForwardRef está correto

# Rode:
npm install @types/react @types/react-dom --save-dev
```

---

## 🚀 Teste de Produção

```bash
# Build Next.js
npm run build

# Verifique se termina sem erro
# Se terminar com sucesso:
# ✅ Design System está pronto para produção

# Inicie o servidor de produção
npm start

# Visite http://localhost:3000/demo
# Tudo deve funcionar identicamente
```

---

## 📊 Relatório de Teste

Após completar os testes, você terá verificado:

| Teste | Status | Descrição |
|-------|--------|-----------|
| TypeScript | ✅ | 0 errors de tipo |
| Components Render | ✅ | 19 componentes funcionam |
| Tailwind CSS | ✅ | Tokens aplicados corretamente |
| Design Tokens | ✅ | Importáveis e usáveis |
| Accessibility | ✅ | ARIA labels + keyboard nav |
| Responsiveness | ✅ | Mobile-first funciona |
| Production Build | ✅ | `npm run build` sem erro |

---

## 💡 Dicas

1. **Abra DevTools** (F12) para ver HTML structure
2. **Inspecione elementos** para verificar classes Tailwind aplicadas
3. **Teste keyboard** (Tab, Enter, Escape)
4. **Teste mobile** (Chrome DevTools → Toggle device toolbar)
5. **Teste theme** (crie uma versão dark se quiser)

---

**Status:** Pronto para testar! ✅ Visite `http://localhost:3000/demo`
