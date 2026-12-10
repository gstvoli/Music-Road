# Padrão de mudanças

[[Music Road|Índice]] · [[MR - Dependencias|Mapa de dependências]] · [[MR - Historico|Histórico]] · [[MR - Ambientes e publicacao|Ambientes e publicação]]

1. Abra a nota do recurso e o mapa de dependências antes de editar. Identifique o ambiente, os dados compartilhados, os fluxos que os usam e o que pode regredir.
2. Altere o código e as notas relacionadas no mesmo commit. Inclua o que mudou, o que a dependência representa, o que ela afeta e a verificação executada. Atualize o mapa se houver dependência nova ou mudança de contrato. Atualize o índice ao criar uma nota.
3. Acrescente uma entrada datada no histórico para cada ajuste. Faça referência às notas relacionadas. Indique ambientes, a compatibilidade com dados anteriores quando pertinente e o resultado da verificação. Atualize a entrada depois da publicação se ela ocorrer separadamente.
4. Use Conventional Commits no commit e, quando houver squash, no título do commit incorporado à branch principal. Use verbo no infinitivo em português e um escopo que identifique o módulo.

## Exemplos de commits

```text
feat(afinador): salvar perfis personalizados
fix(trechos): respeitar o fim do loop ao trocar áudio
docs(obsidian): registrar as dependências do projeto
refactor(treino): extrair a lógica de recomendação
test(teoria): cobrir a navegação entre lições
chore(repo): atualizar configuração do repositório
```

Use `!` no cabeçalho e descreva a alteração incompatível e a migração em um rodapé `BREAKING CHANGE:` quando uma mudança quebrar um contrato usado por dados ou integrações existentes.

## Modelo para uma entrada no histórico

```md
### AAAA-MM-DD — resumo do ajuste

- **Mudança** — O que mudou, por quê e em qual ambiente.
- **Dependências e impacto** — Módulo consumidor, responsável pelo dado ou comportamento e fluxos afetados. Use links para as notas.
- **Verificação** — Casos testados e resultados. Registre pendências reais, se houver.
- **Referência** — Título do commit e link para o PR ou versão publicada, quando disponíveis.
```

Exemplo de impacto de uma mudança no áudio do braço. `theory/view.js` consome o intervalo entre notas dos MP3. Se o intervalo mudar, a casa exibida pode tocar a altura errada. A nota [[MR - Teoria e audio|Teoria e áudio]] deve registrar o intervalo novo, e o teste deve tocar a corda solta e a casa 12.

[Especificação de Conventional Commits 1.0.0](https://www.conventionalcommits.org/pt-br/v1.0.0/) · [Links internos do Obsidian](https://help.obsidian.md/links)
