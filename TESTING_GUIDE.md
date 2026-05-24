# 🧪 Guia Completo de Testes — Design System

## 🚀 Quick Start de Testes

### 1. **Teste Visual — Página de Demo (⭐ RECOMENDADO)**

```bash
# Instale deps
npm install clsx tailwind-merge
npm install -D tailwindcss postcss autoprefixer

# Inicie Next.js
npm run dev

# Visite http://localhost:3000/demo
```

**O que você verá:**
- ✅ 8 componentes atoms com todas as variantes
- ✅ 6 componentes molecules funcionando
- ✅ Organisms e templates
- ✅ Design tokens aplicados
- ✅ Responsive design
- ✅ Dark sidebar, sticky header

**Tempo:** ~5 minutos

---

### 2. **Teste TypeScript — Verifica Tipos**

```bash
# Verify zero type errors
npx tsc --noEmit

# Expected output:
# (no output = 0 errors ✅)
```

**O que você verifica:**
- ✅ Todos os tipos estão corretos
- ✅ Sem erros de importação
- ✅ Props types são válidas
- ✅ ForwardRef está correto

**Tempo:** ~30 segundos

---

### 3. **Teste Tailwind CSS — Verificar Classes**

Na página `/demo`, inspecione (F12) e verifique:

```html
<!-- Button -->
<button class="inline-flex items-center justify-center rounded-md 
  font-medium transition-all duration-200 
  bg-primary-500 text-white hover:bg-primary-600">
  Primary Button
</button>

<!-- Input -->
<input class="w-full rounded-md border bg-white 
  border-neutral-300 focus:border-primary-500 
  focus:ring-2 focus:ring-primary-500">

<!-- Card -->
<div class="rounded-lg bg-white shadow-md">
  Content
</div>
```

**Expected:** Todas as classes Tailwind aplicadas ✅

---

### 4. **Teste de Componentes — Cada um isolado**

#### Button
```tsx
// Em http://localhost:3000/demo
// Você deve ver:
✅ 5 variantes (Primary, Secondary, Tertiary, Ghost, Danger)
✅ 3 tamanhos (Small, Medium, Large)
✅ Estado loading com spinner
✅ Estado disabled
```

#### Input
```tsx
// Você deve ver:
✅ Input com label
✅ Input com erro
✅ Input desabilitado
✅ Placeholder funciona
```

#### Card
```tsx
// Você deve ver:
✅ Card flat (sem sombra)
✅ Card elevated (com sombra)
✅ Card outlined (com borda)
✅ Card com header/body/footer
```

#### Alert
```tsx
// Você deve ver:
✅ Alert info
✅ Alert success
✅ Alert warning
✅ Alert error
✅ Alert dismissible
```

#### Modal
```tsx
// Clique no botão "Abrir Modal"
// Você deve ver:
✅ Overlay escuro (backdrop)
✅ Modal no centro
✅ Botão fechar (×)
✅ Modal desaparece ao fechar
```

---

## 📋 Checklist Completo de Teste

### ✅ Renderização Básica
- [ ] Page `/demo` abre sem erro
- [ ] Sem console errors
- [ ] Sem console warnings
- [ ] Todos os componentes visíveis

### ✅ Atoms
- [ ] Button — todas as 5 variantes visíveis
- [ ] Button — todos os 3 tamanhos visíveis
- [ ] Button — loading state com spinner
- [ ] Button — disabled state
- [ ] Input — com label
- [ ] Input — com erro em vermelho
- [ ] Input — com hint em cinza
- [ ] Input — desabilitado
- [ ] Text — 7 variantes (display, heading, body, etc)
- [ ] Badge — 6 cores diferentes
- [ ] Tag — sólido e outline
- [ ] Tag — removável
- [ ] Avatar — com 4 tamanhos
- [ ] Skeleton — animado

### ✅ Molecules
- [ ] Card — 3 variantes visíveis
- [ ] Card — header/body/footer
- [ ] Alert — 4 tipos diferentes
- [ ] Alert — dismissible funciona
- [ ] InputField — label + input + error + hint
- [ ] Breadcrumb — links funcionam
- [ ] ButtonGroup — botões alinhados

### ✅ Organisms & Templates
- [ ] Header — logo e nav visíveis
- [ ] Header — sticky ao scroll
- [ ] Sidebar — ícones e labels
- [ ] Sidebar — ativo/inativo
- [ ] DashboardTemplate — layout completo
- [ ] AuthTemplate — centrado
- [ ] Modal — abre/fecha

### ✅ Design System
- [ ] Cores primárias aplicadas
- [ ] Spacing consistente
- [ ] Border radius aplicado
- [ ] Shadows visíveis
- [ ] Transitions smooth
- [ ] Typography scale legível

### ✅ Responsividade
- [ ] Redimensione para 768px (tablet)
- [ ] Redimensione para 320px (mobile)
- [ ] Sidebar colapsível em mobile (se implementado)
- [ ] Menu responsivo em mobile (se implementado)
- [ ] Padding/margin ajustados

### ✅ Acessibilidade
- [ ] Pressione TAB — todos buttons/inputs focáveis
- [ ] Focus outline visível
- [ ] Artefatos ARIA: aria-invalid em inputs com erro
- [ ] Artefatos ARIA: role="alert" em alerts
- [ ] Artefatos ARIA: role="dialog" em modal
- [ ] Artefatos ARIA: aria-label em botões sem texto

### ✅ Performance
- [ ] Page carrega rápido (< 3s)
- [ ] Sem layout shifts
- [ ] Animações smooth
- [ ] Sem memory leaks (DevTools)

---

## 🔧 Testes Opcionais (Avançado)

### Setup Jest + Testing Library

```bash
npm install -D jest @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install -D @types/jest
```

### Exemplo de teste
Crie `src/__tests__/Button.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components';

test('button renders and clicks', async () => {
  const handleClick = jest.fn();
  render(<Button onClick={handleClick}>Click me</Button>);
  
  const button = screen.getByRole('button');
  await userEvent.click(button);
  
  expect(handleClick).toHaveBeenCalled();
});
```

### Rodar testes
```bash
# Configure jest.config.js
# Depois:
npm test
```

---

## 🎯 Teste por Cenário

### Cenário 1: "Quero verificar se tudo funciona"
```
1. npm run dev
2. Visite http://localhost:3000/demo
3. Veja todos os componentes renderizados ✅
Tempo: 5 min
```

### Cenário 2: "Quero testar TypeScript"
```
1. npx tsc --noEmit
2. Nenhum erro deve aparecer ✅
Tempo: 1 min
```

### Cenário 3: "Quero verificar Tailwind"
```
1. Abra DevTools (F12)
2. Inspecione um elemento
3. Veja classes Tailwind aplicadas ✅
Tempo: 2 min
```

### Cenário 4: "Quero testar acessibilidade"
```
1. Pressione TAB
2. Todos elementos focáveis?
3. Focus outline visível?
4. ARIA labels presentes? ✅
Tempo: 3 min
```

### Cenário 5: "Quero rodar testes unitários"
```
1. npm install -D jest @testing-library/react
2. npx jest
3. Todos testes passam ✅
Tempo: 10 min
```

---

## 📊 Resultados Esperados

| Teste | Resultado Esperado | Status |
|-------|------------------|--------|
| Page loads | Sem erro | ✅ |
| Components render | 19 componentes | ✅ |
| TypeScript | 0 errors | ✅ |
| Tailwind classes | Aplicadas | ✅ |
| Button variants | 5 visíveis | ✅ |
| Input error state | Vermelho | ✅ |
| Card shadow | Visível | ✅ |
| Alert dismiss | Funciona | ✅ |
| Modal open/close | Funciona | ✅ |
| Keyboard navigation | Todos focáveis | ✅ |
| Mobile responsive | Ajustado | ✅ |
| Build production | 0 errors | ✅ |

---

## 🚨 Se algo não funcionar

### Erro: "Cannot find module '@/components'"
**Solução:** Verifique `tsconfig.json` tem `"@/*": ["./*"]`

### Erro: "Tailwind classes not applying"
**Solução:** Verifique `tailwind.config.ts` inclui `src/**/*.{ts,tsx}`

### Erro: "cn is not defined"
**Solução:** `npm install clsx tailwind-merge`

### Erro: Type errors
**Solução:** `npm install @types/react @types/react-dom`

### Erro: Modal não fecha
**Solução:** Verifique `onClick={() => setShowModal(false)}` está correto

---

## ✅ Status de Teste

Após completar todos os testes:

```
✅ Visual Tests — PASSED
✅ TypeScript Tests — PASSED
✅ Tailwind Tests — PASSED
✅ Component Tests — PASSED
✅ Accessibility Tests — PASSED
✅ Responsiveness Tests — PASSED
✅ Performance Tests — PASSED

🎉 DESIGN SYSTEM READY FOR PRODUCTION
```

---

**Tempo total de testes:** ~20 minutos  
**Dificuldade:** ⭐ Fácil (basta clicar e verificar)  
**Requerido antes de usar:** Sim! ✅

🎬 **Comece agora:** `npm run dev` → `http://localhost:3000/demo`
