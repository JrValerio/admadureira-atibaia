# Recebimento e lançamento — EBD 1º trimestre de 2027

**Estado inicial:** aguardando o material. Esta preparação não cadastra a edição no catálogo, não cria uma rota pública com campos fictícios e não muda o quarto trimestre de 2026.

## O que receber

| Item | Adultos | Jovens |
| --- | --- | --- |
| Revista do **professor** do 1T/2027, com capa e sumário | Aguardando | Aguardando |
| Data da primeira aula, datas das demais e feriados/ajustes locais | A confirmar na revista e agenda da igreja | A confirmar na revista e agenda da igreja |
| Arte autorizada da edição e, quando houver, de cada lição | Aguardando | Aguardando |
| Subsídios e livros de apoio (se disponíveis) | Aguardando | Aguardando |

A revista do professor é a fonte para os cabeçalhos das lições. Guardar arquivos em `material_consulta/ADULTO` e `material_consulta/JOVENS` apenas para uso de revisão; não anexar revista, livro, material escaneado ou pasta de OCR a uma PR, deploy ou sitemap. O texto de apoio do site é autoral. Reutilizar o processo de [governança da EBD](../ebd-governance.md).

## Ordem de execução quando chegar

1. Separar as duas turmas e conferir o sumário e a primeira aula nas revistas antes de definir a janela. Priorizar a primeira lição de cada turma e a próxima da fila.
2. Em branch de trabalho, criar `src/data/ebd/2027-1t/` seguindo a separação do último trimestre: cabeçalhos conferidos, subsídios autorais por classe e fontes editoriais. Cadastrar as duas turmas em `src/data/ebd/index.ts` só no PR de conteúdo, com dados reais. `draft` e `noindex` não são proteção de acesso; material ainda reservado não deve subir para produção.
3. Na revisão, comparar título, data, texto-chave, leitura em classe, seis leituras da semana e subsídio com as fontes; conferir arte, navegação e referências. O gate editorial existente gera conferência local, por exemplo `python scripts/gate-licao.py adultos 1 --edicao 2027-1t --pdf <revista>` (repetir para Jovens). Manter cada turma com estado explícito.
4. Após aprovação: edição `partial`, lição aprovada `published`, demais em `draft`. **Não definir `dataLiberacaoPublica`**: a exceção das lições 12 e 13 de 2026 não vale aqui. Antes de integrar, rodar:

   ```sh
   npx tsx --tsconfig tsconfig.json scripts/ebd-preflight.ts 2027-1t 1
   npm run test:run -- src/lib/__tests__/ebd-preflight.test.ts
   ```

   Trocar `1` pelo número da próxima lição ou por `todas` para o inventário das 13. A checagem sai com erro se faltarem material cadastrado, revisão ou dados obrigatórios; uma janela futura em si não é erro. Registrar no PR as pendências de cada turma, sem duplicar o trabalho editorial.
5. Agendar a verificação antes da abertura só depois que as datas reais forem confirmadas. Integrar a publicação aprovada antes da janela, com margem para build e feriados. Depois da abertura, conferir por conteúdo: página da EBD, turma, trimestre com link navegável, lição e **PDF Resumo/Subsídio**. Conferir sitemap para a lição aberta e ausência da que ainda espera. Não tratar HTTP 200 isolado como prova. O cache é de uma hora, e a primeira visita após a janela pode ainda receber a página anterior enquanto o site atualiza. Se continuar fechado, verificar deploy, data, status e checklist, sem forçar a data.

## Calendário: regra geral, não datas confirmadas

A abertura segue a sexta-feira da semana anterior à aula, às 00h em São Paulo (nove dias antes de uma aula de domingo). **Se** a primeira aula for em 03/01/2027, a janela abre em **25/12/2026** e o ideal é ter revisão e integração prontas antes do Natal. **Se** for em 10/01/2027, abre em **01/01/2027**. A data deve vir da revista e da confirmação da igreja, e não desses exemplos.
