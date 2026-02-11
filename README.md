# 🏥 Atestado Médico Digital

Site de alta conversão para emissão de atestados médicos digitais, desenvolvido com HTML, CSS e JavaScript vanilla. Otimizado para mobile e pronto para deploy no Vercel.

## 📁 Estrutura do Projeto

```
atestado-medico/
├── index.html          # Página inicial (landing page)
├── quiz.html           # Quiz de avaliação médica
├── resultado.html      # Página de resultado/pagamento
├── termos.html         # Termos de uso
├── privacidade.html    # Política de privacidade
├── disclaimer.html     # Avisos legais
├── vercel.json         # Configuração do Vercel
├── css/
│   └── style.css       # Estilos completos
├── js/
│   └── quiz.js         # Lógica do quiz
└── images/             # Pasta para imagens
```

## 🚀 Deploy no Vercel

### Opção 1: Deploy via GitHub

1. **Crie um repositório no GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/seuusuario/atestado-medico.git
   git push -u origin main
   ```

2. **Conecte ao Vercel**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "Add New Project"
   - Importe o repositório do GitHub
   - Clique em "Deploy"

3. **Pronto!** O site estará online em segundos.

### Opção 2: Deploy via CLI

```bash
# Instale o Vercel CLI
npm i -g vercel

# No diretório do projeto
vercel

# Siga as instruções
```

## ✨ Funcionalidades

### 🎯 Quiz de 15 Perguntas (Progress Bar Trick)
- **Sem mostrar número total** de perguntas
- **Barra de progresso estratégica** que parece rápida
- **One-click** nas opções quando possível
- **Assinatura digital** funcional em canvas
- **Validação de CPF** em tempo real

### 📱 Mobile-First
- Design responsivo para todos os tamanhos de tela
- Touch otimizado
- Prevenção de scroll indesejado em inputs
- Animações suaves

### 🎨 Tema Saúde
- Cores: verde (confiança), azul (profissionalismo), vermelho (urgência)
- Ícones intuitivos
- Hierarquia visual clara
- Alto contraste para legibilidade

### 🔒 Páginas Legais (Compliance)
- Termos de Uso
- Política de Privacidade (LGPD)
- Disclaimer completo
- Pronto para aprovação no Facebook/TikTok Ads

### ⚡ Técnicas de Conversão
- Contador de urgência (10 minutos)
- Prova social em tempo real
- Documento "travado" com blur
- Preço âncora com economia destacada
- Alertas dinâmicos baseados nas respostas

## 📝 Configurações Importantes

### Integração de Pagamento
No arquivo `resultado.html`, localize a função `processPayment()` e substitua pelo seu gateway:

```javascript
function processPayment() {
  // Exemplo: Stripe
  // stripe.redirectToCheckout({...})
  
  // Exemplo: Mercado Pago
  // window.location.href = 'https://www.mercadopago.com.br/checkout/...'
  
  // Exemplo: Pagar.me
  // openPagarMeCheckout()
}
```

### Personalização de Dados
- **Nome da marca**: Edite em todos os arquivos HTML
- **Preço**: Altere em `resultado.html`
- **CIDs**: Modifique o objeto `cids` em `resultado.html`

## 🛡️ Segurança

- Headers de segurança configurados no `vercel.json`
- Sanitização de inputs
- Validação de CPF
- LocalStorage para persistência de dados entre páginas

## 📊 Analytics (Opcional)

Adicione seu pixel do Facebook e Google Analytics no `<head>` de cada página:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>

<!-- Facebook Pixel -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  ...
</script>
```

## 📱 Testes

O site foi testado em:
- Chrome (Android/iOS/Desktop)
- Safari (iOS)
- Firefox
- Edge

## ⚠️ Avisos Legais

Este é um template para desenvolvimento. Antes de colocar em produção:

1. Consulte um advogado para adequação legal
2. Certifique-se de ter profissionais de saúde credenciados
3. Implemente segurança adicional para dados sensíveis
4. Configure SSL (o Vercel faz isso automaticamente)

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através dos canais disponibilizados.

---

**Nota**: Este projeto é fornecido como está, sem garantias. O uso é de responsabilidade exclusiva do implementador.
