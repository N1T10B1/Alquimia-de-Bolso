# Prompt para o Claude no Chrome: montar a página no itch.io

Como usar:

1. No Chrome, entre no itch.io já logado na sua conta e abra a extensão do Claude.
2. Anexe na conversa da extensão 16 imagens: as 3 da pasta `itch/provisorio/` (`capa-630x500.png`, `banner-960x300.png`, `fundo-1920x1080.jpg`), 5 da pasta `itch/caderno/` (`carta-pt.jpg`, `tira-pt.jpg`, `fregueses-pt.jpg`, `titulo-jogar-pt.png`, `carta-en.jpg`), a `fig-divisoria.png` da pasta `itch/figurinhas/` e os 7 arquivos da pasta `itch/capturas/` (`captura-1.jpg` a `captura-6.jpg` e `mistura.gif`). Se a extensão não aceitar tantas de uma vez, mande em duas mensagens antes do prompt.
3. Deixe numa pasta fácil do PC (ex.: Downloads) os arquivos do jogo, baixados de https://github.com/N1T10B1/Alquimia-de-Bolso/releases/tag/demo-v1.28: `alquimia-de-bolso-web.zip`, `alquimia-de-bolso-windows.zip` e `alquimia-de-bolso-android.apk`. A extensão não consegue escolher esses arquivos sozinha: quando chegar a hora, ela vai pedir para você clicar em "Upload files" e escolher.
4. Copie tudo o que está dentro do bloco abaixo e cole na extensão.

````
Monte a página do meu jogo no itch.io, em RASCUNHO (Draft). Estou logado na minha conta no itch.io nesta aba. Siga os passos na ordem e me avise ao terminar cada parte.

Regras:
- NUNCA mude a visibilidade para Public e nunca publique nada. A página fica em Draft até eu revisar.
- Não aceite termos, não mexa em configurações da conta e não faça pagamentos.
- Os textos abaixo devem ser colados exatamente como estão, sem reescrever.
- Se algum campo não existir com o nome que eu dei, procure o equivalente mais próximo e me diga o que fez.
- Clique em Save sempre que terminar uma seção, para não perder nada.

PARTE 1: CRIAR O PROJETO
Vá em https://itch.io/game/new e preencha:
- Title: Alquimia de Bolso
- Project URL: alquimia-de-bolso
- Short description or tagline: Ninguém pede a poção pelo nome. O gato paga em peixe. | Nobody asks for a potion by name. The cat pays in fish.
- Classification: Games
- Kind of project: HTML
- Release status: In development
- Pricing: No payments

PARTE 2: ARQUIVOS DO JOGO (preciso de você aqui)
Na seção Uploads, me PEÇA para subir os arquivos e espere eu dizer "pronto". Eu vou clicar em "Upload files" e escolher:
- alquimia-de-bolso-web.zip
- alquimia-de-bolso-windows.zip
- alquimia-de-bolso-android.apk
Depois que eu subir, configure cada arquivo:
- alquimia-de-bolso-web.zip: marque "This file will be played in the browser".
- alquimia-de-bolso-windows.zip: marque o ícone de Windows. Nome de exibição: Windows (portátil, sem instalar)
- alquimia-de-bolso-android.apk: marque o ícone de Android. Nome de exibição: Android (APK)
Em Embed options (aparece depois do zip do navegador):
- Viewport dimensions: 1280 x 720
- Marque: Mobile friendly, Fullscreen button
- Deixe DESMARCADO: Automatically start on page load

PARTE 3: DESCRIÇÃO (campo Details/Description)
A descrição é quase toda feita de imagens grandes com textos curtos entre elas. O editor tem um botão para editar em HTML (ícone "<>" ou "HTML"/"Source"). Use-o e cole o HTML abaixo inteiro. Ele tem marcadores como [[carta-pt]] no lugar das imagens.
Depois, volte para o modo visual e troque CADA marcador pela imagem de mesmo nome que anexei nesta conversa: [[carta-pt]] = carta-pt.jpg, [[tira-pt]] = tira-pt.jpg, [[fregueses-pt]] = fregueses-pt.jpg, [[titulo-jogar-pt]] = titulo-jogar-pt.png, [[fig-divisoria]] = fig-divisoria.png e [[carta-en]] = carta-en.jpg. Clique no marcador, apague o texto dele e use o botão de inserir imagem do editor para subir a imagem certa. Ao final não pode sobrar nenhum [[...]] no texto. Deixe as imagens na largura total da coluna e centralizadas, se o editor deixar. Não acrescente títulos, listas ou negritos que não estejam no HTML: a página foi pensada para ter poucos.
Se o editor não tiver modo HTML, digite os parágrafos como estão e insira as imagens nos lugares dos marcadores.

<p style="text-align:center"><em>Navegador · Windows · Android. <strong>English below.</strong></em></p>
[[carta-pt]]
<p>A Mestra Benvinda foi ver o mar e deixou para você a <strong>Alquimia de Bolso</strong>, a botica mais estreita de Ladeira Torta. Os fregueses não dizem o nome da poção: contam que cortaram a mão descascando batata ou que querem um trovão de bolso para acordar o irmão. O resto é com você e o caldeirão.</p>
[[tira-pt]]
[[fregueses-pt]]
[[titulo-jogar-pt]]
<p>Clique em <strong>Run game</strong> aqui em cima, ou baixe para Windows (.zip) ou Android (.apk). Se o Windows avisar que protegeu o computador, clique em "Mais informações" e "Executar assim mesmo". É uma demo feita por uma pessoa só: conta nos comentários qual receita mais te deu trabalho.</p>
<p><small>Por N1T10B1. Programação feita com o Claude (Anthropic); artes geradas com IA sob a direção de N1T10B1. Fontes: Grenze Gotisch, Grenze e Alegreya Sans (SIL OFL 1.1).</small></p>
[[fig-divisoria]]
<h2>English</h2>
[[carta-en]]
<p>Mistress Benvinda went to see the sea and left you <strong>Alquimia de Bolso</strong> ("Pocket Alchemy"), the narrowest shop in Crooked Hill. Customers never name the potion they need; they tell you their trouble, and you figure out the rest at the cauldron. Click <strong>Run game</strong> above or download it for Windows or Android. The game is fully playable in English (switch in the menu).</p>

PARTE 4: METADADOS (mesma página de edição, mais abaixo)
- Genre: Simulation
- Tags (uma de cada vez): alchemy, potions, cozy, crafting, management, shopkeeper, fantasy, medieval, casual, short
- AI generation disclosure: marque que o projeto USA IA generativa, e marque Graphics, Code e Text/Dialogue. NÃO marque Sound.
- Se aparecerem (em "Metadata" ou "Optional"): Average session = About a half-hour; Languages = English e Portuguese (Brazil); Inputs = Mouse, Touchscreen, Keyboard; Accessibility = Adjustable text size (e Reduced motion, se existir).
- Community: Comments
- Visibility & access: Draft
Clique em Save.

PARTE 5: CAPA E CAPTURAS
Em "Cover image", suba a imagem capa-630x500.png que anexei nesta conversa.
Em "Screenshots", suba nesta ordem: captura-1.jpg, captura-2.jpg, captura-3.jpg, captura-4.jpg, captura-5.jpg, captura-6.jpg e por último mistura.gif.
Clique em Save.

PARTE 6: TEMA
Abra a página do jogo (botão "View page") e clique em "Edit theme" no topo. Configure:
- Banner: suba a imagem banner-960x300.png que anexei.
- Background: suba a imagem fundo-1920x1080.jpg que anexei. Repeat: No repeat (ou "Don't repeat"). Align: Center. Marque "Fixed".
- Cores (digite os códigos exatamente):
  - BG color: #12131b
  - BG2 color: #efe2c4
  - Text color: #2b1e16
  - Link color: #2c4f9e
  - Button color: #a8322a
  - Header color (se existir): #a8322a
- Em "More options", BG2 alpha (opacidade da coluna): 100%
- Fontes: Header font = Grenze Gotisch; Body font = Alegreya Sans; tamanho do texto 16 ou 17.
- Layout > Screenshots: Auto
- Embed background (se existir): cor #12131b
Clique em Save theme.

PARTE 7: CONFERIR
Recarregue a página do jogo e confira: banner no topo, fundo nas laterais, coluna creme com texto escuro, títulos em vermelho, botão de jogar funcionando. Tire um print e me mostre. Confirme que a visibilidade continua em Draft e me mande o link da página (algo como https://n1t10b1.itch.io/alquimia-de-bolso).
````

## Depois

- Quando as artes novas chegarem (capa com o gato, ornamento do banner, fundo novo), mande aqui que eu monto as versões finais com o título, e é só trocar as imagens no mesmo lugar.
- Para publicar, você mesmo muda **Visibility & access** para **Public** quando gostar do resultado.
