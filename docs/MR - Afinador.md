# Afinador

[[Music Road|Índice]] · [[MR - Dados locais|Dados locais]] · [[MR - Dependencias|Mapa de dependências]] · [[MR - Ambientes e publicacao|Ambientes e publicação]]

`dist/js/tuner/view.js` solicita o microfone ao iniciar a escuta e usa Web Audio para ler o sinal. `pitch.js` estima a frequência e calcula a diferença em cents para a nota escolhida. O áudio é processado no navegador. A detecção depende da permissão de microfone e de HTTPS ou localhost.

O site principal usa Mi padrão, com as cordas E2, A2, D3, G3, B3 e E4 da grave à aguda. O modo cromático identifica a nota tocada. A seleção de corda permite acompanhar o desvio em relação à nota-alvo. No código versionado, **Ouvir referência** toca uma gravação de violão de nylon da corda solta selecionada, sem precisar de microfone. Trocar de corda, iniciar o microfone ou sair da tela interrompe a gravação. Origem e arquivos: [[MR - Teoria e audio]].

Na prévia, `tuner/profiles.js` define Mi padrão, Mi♭ padrão, Drop D e DADGAD. Também é possível cadastrar perfis com nome, seis notas MIDI e referência opcional. `tuningProfiles` guarda perfis manuais e `activeTuning` identifica o perfil selecionado. A seleção e os sons de referência precisam usar a mesma ordem das cordas.

O uso de Gemini ou YouTube Data API para sugerir afinações de guitarristas e músicas segue como proposta. Se for implementado, documente de onde veio a afinação, qual gravação ou guitarrista ela descreve e como a pessoa pode conferi-la antes de salvar um perfil.

Ao ajustar o afinador, confira o erro em cents, os tons de referência, a troca de corda, permissão negada, silêncio e desligamento do microfone ao sair da tela.
