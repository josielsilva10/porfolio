# 🚀 Como Rodar o Portfólio no VS Code

## Opção 1: Usar a Extensão "Live Server" (Mais Fácil)

### Passo 1: Instalar a Extensão Live Server
1. Abra o VS Code
2. Clique no ícone de **Extensões** na barra lateral (ou pressione `Ctrl+Shift+X`)
3. Digite `Live Server` na barra de pesquisa
4. Clique em **Install** na extensão oficial de Ritwick Dey

### Passo 2: Executar o Servidor
1. Abra a pasta do seu portfólio no VS Code (`Arquivo > Abrir Pasta`)
2. Clique com o botão direito no arquivo `index.html`
3. Selecione **"Open with Live Server"**
4. Seu navegador abrirá automaticamente com o portfólio em `http://localhost:5500`

**Pronto!** O site está rodando. Qualquer alteração que você fizer nos arquivos será refletida automaticamente no navegador.

---

## Opção 2: Usar o Terminal do VS Code

### Passo 1: Abrir o Terminal
1. Abra a pasta do seu portfólio no VS Code
2. Pressione `` Ctrl+` `` (backtick) para abrir o terminal integrado
3. Ou vá em `Terminal > Novo Terminal`

### Passo 2: Iniciar um Servidor Local

**Se você tem Python instalado:**
```bash
python -m http.server 8000
```

**Se você tem Node.js instalado:**
```bash
npx http-server
```

### Passo 3: Acessar no Navegador
- Abra seu navegador
- Digite `http://localhost:8000` (se usou Python)
- Ou `http://localhost:8080` (se usou Node.js)

---

## Opção 3: Usar a Extensão "Python" (Se tiver Python)

1. Instale a extensão **Python** no VS Code
2. Abra o terminal integrado
3. Execute: `python -m http.server 8000`
4. Acesse: `http://localhost:8000`

---

## Opção 4: Abrir Diretamente no Navegador (Sem Servidor)

1. Clique com o botão direito no `index.html`
2. Selecione **"Open with Default Browser"**

⚠️ **Nota:** Esta opção pode ter limitações com alguns recursos JavaScript. A opção com servidor é recomendada.

---

## 📝 Resumo Rápido

| Método | Comando/Ação | URL |
|--------|--------------|-----|
| **Live Server** | Clique direito > Open with Live Server | `http://localhost:5500` |
| **Python** | `python -m http.server 8000` | `http://localhost:8000` |
| **Node.js** | `npx http-server` | `http://localhost:8080` |
| **Navegador Direto** | Clique direito > Open with Browser | `file:///caminho/index.html` |

---

## ✨ Dicas Importantes

- **Live Server é a forma mais fácil** - Recomendado para iniciantes
- O servidor atualiza automaticamente quando você salva os arquivos
- Pressione `F5` no navegador para recarregar a página
- Se a porta estiver ocupada, mude para outra (ex: `8001`, `8002`)

---

## Troubleshooting

### "Porta já está em uso"
```bash
# Mude para outra porta
python -m http.server 9000
```

### "Comando não encontrado"
- Certifique-se de que Python ou Node.js está instalado
- Teste com: `python --version` ou `node --version`

### Arquivo não carrega
- Verifique se todos os arquivos estão na mesma pasta
- Certifique-se de que `index.html`, `style.css`, `script.js` e `plexus.js` estão presentes

---

**Pronto! Seu portfólio está funcionando! 🎉**
