# Home de fim de ano · prévia

- Produção fica como está. `CAMPANHA_APROVADA` começa sem configuração. Não colocar em produção sem aprovação da direção e de Amaro.
- A Home mostra a prévia na Vercel apenas para `feat/home-boas-festas-2026` com `VERCEL_ENV=preview`. Para simular localmente: `VERCEL_ENV=preview VERCEL_GIT_COMMIT_REF=feat/home-boas-festas-2026 npm run dev` (bash). Não colocar esses valores na configuração de produção.
- A Home conserva a agenda, os destaques e a EBD; se houver live confirmada pelo site, ela permanece no topo.
- Para publicar depois da aprovação, configurar a janela de início e fim no módulo `src/lib/home-boas-festas.ts`, com datas completas e fuso de São Paulo explícito, conforme o horário aprovado. O início é inclusivo e o fim exclusivo; a revalidação da Home pode levar cerca de um minuto na próxima visita. Nenhuma data de campanha foi ativada neste PR.
- O vídeo é opcional. Colocar em `videoYouTubeId` somente o ID do vídeo aprovado no canal oficial, com legendas e transcrição conferidas. O link aparece só depois da configuração; não há player, autoplay ou tráfego ao YouTube por causa da mensagem antes de clicar. Sem vídeo aprovado, não há chamada de vídeo.
- Para desligar imediatamente sob controle editorial, restaurar `CAMPANHA_APROVADA` a `null` e publicar essa revisão. A janela também desliga o destaque no fim previsto.
- Conferir em desktop e celular: Programação, Como chegar, legibilidade, foco visível, vídeo aprovado apenas se configurado e prioridade da live.
