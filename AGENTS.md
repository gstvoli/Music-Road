# Music Road

Leia [o índice do projeto](docs/Music%20Road.md) e [o mapa de dependências](docs/MR%20-%20Dependencias.md) antes de editar. Consulte [os ambientes](docs/MR%20-%20Ambientes%20e%20publicacao.md) para identificar onde o recurso existe e qual código editar.

## Regras para alterações

- Para cada ajuste, atualize as notas afetadas em `docs/` no mesmo commit e acrescente uma entrada datada ao [histórico](docs/MR%20-%20Historico.md). Registre o motivo, os módulos ou dados envolvidos, os fluxos afetados e as verificações com resultados.
- Atualize o mapa quando uma dependência, integração ou contrato mudar. Identifique quem fornece e quem consome o dado ou comportamento, o que ele representa, o que pode ser afetado e como verificar. Use links `[[Nome da nota]]` entre notas. Inclua novas notas no índice.
- Confira registros persistidos de versões anteriores quando mudar dados, chaves de armazenamento, rotas, IDs, formatos ou critérios de progresso. Verifique a interface pelo fluxo normal de uso e registre riscos ou verificações pendentes quando houver.
- Diferencie código versionado, site principal e prévia. Ao publicar, registre no histórico o ambiente e a referência da publicação. Mudanças de documentação ficam fora de `dist/`.
- Adote [Conventional Commits](docs/MR%20-%20Padrao%20de%20mudancas.md). Use `tipo(escopo): descrição`, com verbo no infinitivo em português. Aplique o padrão também ao título do commit final em caso de squash. Exemplo: `fix(trechos): respeitar o fim do loop`.
