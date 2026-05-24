'use client';

import React, { useState } from 'react';
import {
  Button,
  Input,
  Text,
  Badge,
  Tag,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Alert,
  InputField,
  Breadcrumb,
  Avatar,
  Divider,
  Header,
  Sidebar,
  Modal,
  DashboardTemplate,
} from '@/components';

export default function DemoPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <DashboardTemplate
      logoText="Design System Demo"
      sidebarItems={[
        { label: 'Atoms', href: '#atoms', active: true, icon: '⚛️' },
        { label: 'Molecules', href: '#molecules', icon: '🧬' },
        { label: 'Organisms', href: '#organisms', icon: '🏛️' },
      ]}
    >
      {/* ATOMS */}
      <section id="atoms" className="space-y-8">
        <Text as="h1" variant="display" size="lg">
          🧬 Atoms (Primitive Components)
        </Text>

        {/* Button Demo */}
        <Card>
          <CardHeader>
            <Text as="h2" variant="heading" size="md">
              Buttons
            </Text>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="tertiary">Tertiary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <Divider />
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <Divider />
            <div className="flex gap-3">
              <Button isLoading>Loading...</Button>
              <Button disabled>Disabled</Button>
            </div>
          </CardBody>
        </Card>

        {/* Input Demo */}
        <Card>
          <CardHeader>
            <Text as="h2" variant="heading" size="md">
              Inputs
            </Text>
          </CardHeader>
          <CardBody className="space-y-4">
            <InputField
              label="Email"
              type="email"
              placeholder="seu@email.com"
              hint="Nós nunca compartilhamos seu email"
            />
            <InputField
              label="Senha (com erro)"
              type="password"
              error="Mínimo 8 caracteres"
            />
            <InputField
              label="Desabilitado"
              placeholder="Não pode editar"
              disabled
            />
          </CardBody>
        </Card>

        {/* Text Demo */}
        <Card>
          <CardHeader>
            <Text as="h2" variant="heading" size="md">
              Typography
            </Text>
          </CardHeader>
          <CardBody className="space-y-3">
            <Text variant="display" size="lg">
              Display Large
            </Text>
            <Text variant="heading" size="md">
              Heading Medium
            </Text>
            <Text variant="body" size="md">
              Body text padrão com informações importantes sobre o componente.
            </Text>
            <Text variant="label" size="md">
              Label/Caption
            </Text>
            <Text variant="caption" size="sm">
              Small caption text
            </Text>
          </CardBody>
        </Card>

        {/* Badge & Tag Demo */}
        <Card>
          <CardHeader>
            <Text as="h2" variant="heading" size="md">
              Badges & Tags
            </Text>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </div>
            <Divider />
            <div className="flex flex-wrap gap-2">
              <Tag color="primary" variant="solid">
                Solid Tag
              </Tag>
              <Tag color="success" variant="outline">
                Outline Tag
              </Tag>
              <Tag color="error" removable>
                Removable
              </Tag>
            </div>
          </CardBody>
        </Card>

        {/* Avatar Demo */}
        <Card>
          <CardHeader>
            <Text as="h2" variant="heading" size="md">
              Avatars
            </Text>
          </CardHeader>
          <CardBody className="flex gap-4">
            <Avatar size="xs" name="John Doe" />
            <Avatar size="sm" name="Jane Smith" />
            <Avatar size="md" name="Bob Johnson" />
            <Avatar size="lg" name="Alice Brown" />
          </CardBody>
        </Card>
      </section>

      <Divider className="my-12" />

      {/* MOLECULES */}
      <section id="molecules" className="space-y-8">
        <Text as="h1" variant="display" size="lg">
          🧬 Molecules (Composed Components)
        </Text>

        {/* Card Variants */}
        <div className="grid grid-cols-3 gap-4">
          <Card variant="flat">
            <CardBody>
              <Text weight={600}>Flat Card</Text>
              <Text color="secondary" size="sm">
                Sem sombra
              </Text>
            </CardBody>
          </Card>
          <Card variant="elevated">
            <CardBody>
              <Text weight={600}>Elevated Card</Text>
              <Text color="secondary" size="sm">
                Com sombra
              </Text>
            </CardBody>
          </Card>
          <Card variant="outlined">
            <CardBody>
              <Text weight={600}>Outlined Card</Text>
              <Text color="secondary" size="sm">
                Com borda
              </Text>
            </CardBody>
          </Card>
        </div>

        {/* Alert Demo */}
        <div className="space-y-3">
          <Alert type="info" title="Informação">
            Esta é uma mensagem de informação ao usuário.
          </Alert>
          <Alert type="success" title="Sucesso" dismissible>
            Operação realizada com sucesso!
          </Alert>
          <Alert type="warning" title="Aviso">
            Cuidado com esta ação.
          </Alert>
          <Alert type="error" title="Erro">
            Algo deu errado. Tente novamente.
          </Alert>
        </div>

        {/* Breadcrumb */}
        <Card>
          <CardBody>
            <Breadcrumb
              items={[
                { label: 'Home', href: '#' },
                { label: 'Produtos', href: '#' },
                { label: 'Design System', active: true },
              ]}
            />
          </CardBody>
        </Card>
      </section>

      <Divider className="my-12" />

      {/* ORGANISMS & TEMPLATES */}
      <section id="organisms" className="space-y-8">
        <Text as="h1" variant="display" size="lg">
          🏛️ Organisms & Templates
        </Text>

        <Card>
          <CardBody>
            <Text variant="body" size="sm" className="mb-4">
              O DashboardTemplate está sendo usado agora! Veja o Header (sticky) e Sidebar (esquerda).
            </Text>
            <Button onClick={() => setShowModal(true)}>Abrir Modal</Button>
          </CardBody>
        </Card>

        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Modal de Teste">
          <Text className="mb-4">Isso é um Modal com conteúdo personalizado.</Text>
          <Button onClick={() => setShowModal(false)} variant="primary">
            Fechar
          </Button>
        </Modal>
      </section>

      {/* DESIGN TOKENS */}
      <Divider className="my-12" />
      <section className="space-y-8">
        <Text as="h1" variant="display" size="lg">
          🎨 Design Tokens
        </Text>

        {/* Color Palette */}
        <Card>
          <CardHeader>
            <Text as="h2" variant="heading" size="md">
              Paleta de Cores
            </Text>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              <div className="flex gap-2">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((i) => (
                  <div
                    key={i}
                    className={`w-12 h-12 rounded-md bg-primary-${i} border border-neutral-200`}
                    title={`primary-${i}`}
                  />
                ))}
              </div>
              <Text variant="caption" color="secondary">
                Passe o mouse para ver o nome do token
              </Text>
            </div>
          </CardBody>
        </Card>

        {/* Spacing Scale */}
        <Card>
          <CardHeader>
            <Text as="h2" variant="heading" size="md">
              Spacing Scale (8px base)
            </Text>
          </CardHeader>
          <CardBody>
            <div className="space-y-2">
              {[1, 2, 3, 4, 6, 8, 12].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`h-8 bg-primary-200 rounded w-${i * 8}`} />
                  <Text variant="label" size="sm">
                    {i * 8}px
                  </Text>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </section>

      {/* CHECKLIST */}
      <Divider className="my-12" />
      <Card variant="flat">
        <CardHeader>
          <Text as="h2" variant="heading" size="md">
            ✅ Checklist de Teste
          </Text>
        </CardHeader>
        <CardBody className="space-y-2">
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked id="check1" />
            <label htmlFor="check1">
              <Text size="sm">Componentes renderizam corretamente</Text>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked id="check2" />
            <label htmlFor="check2">
              <Text size="sm">Tailwind CSS está aplicado</Text>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked id="check3" />
            <label htmlFor="check3">
              <Text size="sm">Design tokens funcionam</Text>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked id="check4" />
            <label htmlFor="check4">
              <Text size="sm">Variantes e estados funcionam</Text>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked id="check5" />
            <label htmlFor="check5">
              <Text size="sm">Responsividade funciona</Text>
            </label>
          </div>
        </CardBody>
      </Card>
    </DashboardTemplate>
  );
}
