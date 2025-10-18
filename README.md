# 🌐 Portfólio Pessoal

Página pessoal de portfólio desenvolvida com React, focada em inclusão, tecnologia e cidadania digital.

## 📋 Sobre o Projeto

Site pessoal informativo no formato de portfólio e apresentação pessoal, mostrando de forma clara e acessível:
- Quem sou
- Meus interesses
- Propósito do trabalho voltado à inclusão, tecnologia e cidadania digital

## 🚀 Tecnologias Utilizadas

### Frontend
- React 19
- Tailwind CSS
- Shadcn UI Components
- Lucide React (ícones)
- React Router DOM

### Backend (Opcional)
- FastAPI (Python)
- MongoDB
- Motor (driver async MongoDB)

## 📦 Instalação

### Frontend

```bash
# Instalar dependências
yarn install

# Executar em desenvolvimento
yarn start

# Build para produção
yarn build
```

### Backend (Opcional)

```bash
# Criar ambiente virtual
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows

# Instalar dependências
pip install -r backend/requirements.txt

# Executar servidor
cd backend
uvicorn server:app --reload
```

## 🌐 Deploy

### Opções de Hospedagem

#### Vercel (Recomendado)
1. Acesse [vercel.com](https://vercel.com)
2. Conecte com GitHub
3. Selecione este repositório
4. Deploy automático

#### Netlify
1. Acesse [netlify.com](https://netlify.com)
2. "New site from Git"
3. Selecione o repositório
4. Configure:
   - Build command: `yarn build`
   - Publish directory: `build`

#### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
yarn build
firebase deploy
```

## 📝 Seções do Site

- **Sobre Mim**: Apresentação pessoal e formação
- **Missão**: Promover inclusão e cidadania através da tecnologia
- **Visão**: Reconhecimento por unir inovação tecnológica e empatia
- **Valores**: Ética, empatia, responsabilidade, colaboração, acessibilidade
- **Contato**: Formulário de contato e informações

## 🎨 Design

- Design moderno e minimalista
- Fundo claro com tipografia limpa
- Cores neutras e suaves
- Foco em acessibilidade visual
- Animações suaves e transições
- Responsivo para todos os dispositivos

## 📧 Contato

E-mail: silviosb2030@gmail.com

## 📄 Licença

Este projeto é de uso pessoal.

---

Desenvolvido com ❤️ focando em inclusão, tecnologia e cidadania digital.
