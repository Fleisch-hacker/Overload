# Instalação (uma vez só, sem instalar programas)
1. Em console.firebase.google.com crie um projeto no plano gratuito (Spark).
2. Adicione um app Web e copie apiKey, authDomain, projectId e appId para `firebase-config.js`.
3. Authentication > Método de login > ative E-mail/senha. Em Users, adicione seu usuário e copie o UID.
4. Firestore Database > Criar (modo de produção). Em Regras, cole `regras-firestore.txt`, trocando SEU_UID nos dois lugares, e publique.
5. No GitHub, crie um repositório público, envie todos os arquivos e ative Settings > Pages (branch main).
6. Abra o link no celular (com internet), entre, e use "Instalar app" ou "Adicionar à tela inicial". No PC, o mesmo link no Chrome ou Edge.

# Teste antes de confiar
Coloque o celular em modo avião, abra o app e marque uma série. Religue a internet, abra o app e veja se ela aparece no PC.

Se editar o mesmo treino nos dois aparelhos sem internet, vale a última versão sincronizada.
