# Registro de Encerrante — PWA offline-first

## O que é
App de formulário que funciona **totalmente offline**. Cada registro salvo fica
guardado no aparelho (IndexedDB) mesmo se o funcionário fechar o navegador ou
desligar o celular. Quando o aparelho fica online, o app tenta enviar os
pendentes sozinho.

## Como publicar no GitHub Pages
1. Crie um repositório novo (ex: `registro-encerrante`).
2. Suba estes 5 arquivos na raiz do repositório:
   - `index.html`
   - `sw.js`
   - `manifest.json`
   - `icon-192.png`
   - `icon-512.png`
3. Vá em **Settings → Pages** → em "Branch" escolha `main` e a pasta `/root`.
4. Salve. Em 1-2 minutos o link fica ativo em algo como:
   `https://seu-usuario.github.io/registro-encerrante/`

## Como testar
1. Abra o link no celular.
2. No Android (Chrome): menu ⋮ → **Adicionar à tela inicial** (isso instala o
   PWA de verdade, com ícone e sem a barra do navegador).
3. Ative o **modo avião** e preencha o formulário — ele salva normalmente.
4. Desligue o modo avião — repare no aviso "sincronizando" e o registro vira
   "ENVIADO" (ou continua "PENDENTE" se ainda não tiver API configurada).
5. Feche o app / desligue o celular e abra de novo: o registro pendente
   continua lá.

## Configurar o envio de verdade
Abrir **⚙ Configurar envio** dentro do app e colar o endereço da sua API
(um endpoint que aceite `POST` com JSON). Sem isso configurado, tem uma opção
**"Modo teste: simular envio sem API"** só pra você testar o fluxo completo de
pendente → enviado sem precisar de backend ainda.

Formato do JSON que o app envia por registro:
```json
{
  "data": "06/07/2026",
  "encInicial": "123456",
  "encFinal": "123890",
  "encCtaInicial": "45000",
  "encCtaFinal": "45210",
  "createdAt": 1720260000000,
  "synced": true,
  "syncedAt": 1720260500000
}
```

## Próximos passos (quando quiser)
- Trocar o "modo teste" por uma API real (Flask/FastAPI rodando na rede da
  empresa, ou até um endpoint que grave direto numa planilha/SAP).
- Adicionar autenticação simples (nome do funcionário) se mais de uma pessoa
  usar o mesmo aparelho.
- Exportar os registros pendentes como backup manual (posso adicionar um botão
  de exportar .csv se quiser essa segurança extra).
