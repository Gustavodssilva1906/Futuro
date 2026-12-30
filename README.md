# Plano B · Casa própria

Painel estático (um único `index.html`) para acompanhar a meta de entrada, lance e reserva. Funciona no GitHub Pages sem servidor.

## Publicar
1. Crie o repositório privado e envie `index.html`, `README.md` e `trocar-credenciais.mjs` (arraste os arquivos pela interface web do GitHub).
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Aguarde alguns minutos. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Pages a partir de repositório privado exige plano GitHub Pro, Team ou Enterprise Cloud. No plano Free só repositórios públicos publicam.

## Limitações do GitHub Pages
- **O site é público**, mesmo com repositório privado. Só a Enterprise Cloud (organização) restringe o acesso ao site.
- **Não há servidor.** O login é feito no navegador: o usuário e a senha geram a chave que descriptografa os dados do plano. Nada trafega para fora.
- **Os dados que você digita (saldos, ajustes) ficam só no navegador**, criptografados, em cada aparelho. Não sincronizam sozinhos. Use *Config → Exportar/Importar backup* para levar de um aparelho a outro.
- Limpar os dados do navegador apaga os saldos. Exporte backup de tempos em tempos.
- Não há recuperação de senha. Sem a senha, os dados criptografados não podem ser lidos.
- Senha de 8 dígitos numéricos pode ser quebrada por quem baixar o site e tiver uma placa de vídeo, em questão de horas. O login afasta curiosos, não um ataque dirigido. Troque por uma frase longa:
  `node trocar-credenciais.mjs USUARIO SENHA NOVO_USUARIO NOVA_SENHA` e faça commit do `index.html`. Depois de trocar, exporte antes os saldos em CSV: os dados locais criptografados com a senha antiga não abrem com a nova.
- O repositório e o histórico do Git guardam apenas o bloco criptografado, nunca a senha nem os valores em texto.

## Como o plano se ajusta
Cada saldo registrado vira o novo ponto de partida. O painel recalcula a projeção, o depósito mensal necessário e as metas ajustadas dos marcos (fim de 2026, meio de 2027, fim de 2027 e compra em jul/2028).
