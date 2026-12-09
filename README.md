# Music Road

Estúdio de prática para guitarra elétrica e violão. O Music Road reúne uma trilha de exercícios, um diário de prática e aulas interativas de teoria musical.

[Abrir o Music Road](https://estacao-do-drive-81d57a.verdantcalf1024.chatgpt.site)

## O que você pode fazer

- **Praticar técnicas.** Trabalhe o abafamento das duas mãos, o controle de cordas soltas, o palm muting, a sincronização e a precisão rítmica. Use o metrônomo e o cronômetro durante a sessão.
- **Organizar seu repertório.** Cadastre músicas, divida-as em trechos e defina metas e BPM. Marque quais trechos você já toca com o ruído sob controle.
- **Acompanhar o progresso.** Registre duração, andamento, dificuldade, erros e ruído percebido. Compare tentativas em som limpo e com drive, consulte o histórico e veja o próximo exercício recomendado.
- **Estudar teoria musical.** Explore notas no braço, leitura de partitura, compassos, intervalos, escalas, acordes, harmonia e forma musical. As aulas incluem exemplos sonoros, treino de percepção e perguntas com respostas comentadas.

## Como rodar localmente

A aplicação usa HTML, CSS e JavaScript nativo. Os arquivos em `dist/` podem ser servidos diretamente por um servidor HTTP estático.

Clone o repositório e entre na pasta do projeto.

```sh
git clone https://github.com/gstvoli/Music-Road.git
cd Music-Road
```

Com Python 3 instalado, inicie o servidor. O comando abaixo usa o inicializador do Windows. No Linux e no macOS, troque `py` por `python3`.

```sh
py -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abra [127.0.0.1:8000](http://127.0.0.1:8000) no navegador. Use o endereço HTTP para que o navegador carregue os módulos JavaScript.

## Estrutura do projeto

| Caminho | Conteúdo |
| --- | --- |
| `dist/index.html` | Estrutura da página e ponto de entrada. |
| `dist/assets/` | Imagem do painel e ícone do site. |
| `dist/styles/` | Estilos do aplicativo e das aulas de teoria. |
| `dist/js/app.js` | Navegação, sessões, repertório, histórico e persistência. |
| `dist/js/icons.js` | Ícones usados na interface. |
| `dist/js/practice/` | Catálogo de exercícios e regras de progresso. |
| `dist/js/theory/` | Conteúdo das aulas, interface, exemplos interativos e treino auditivo. |
| `.openai/hosting.json` | Configuração de hospedagem no ChatGPT Sites. |

O catálogo de exercícios fica em `dist/js/practice/data.js`. Os textos, exemplos e referências das aulas ficam em `dist/js/theory/content.js`.

## Onde os dados são salvos

O repertório e as sessões ficam no `localStorage` do navegador. Cada endereço do site e perfil do navegador mantém seu próprio histórico. Sessões registradas no endereço local ficam no ambiente local.
