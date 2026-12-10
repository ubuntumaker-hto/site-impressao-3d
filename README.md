# site-impressao-3d

Versão `v0.3.0`.

Site central de ferramentas para impressão 3D do NuRIA Maker, seguindo a mesma organização visual do site de corte a laser.

## Endereço esperado no GitHub Pages

```text
https://ubuntumaker-hto.github.io/site-impressao-3d/
```

## Ferramentas disponíveis

### Gerador Paramétrico 3D

```text
https://ubuntumaker-hto.github.io/gerador-3d-parametrico/
```

Recursos:

- prévia tridimensional em tempo real com Three.js;
- formas geométricas e peças Maker;
- geração STL sob demanda.

### Gerador de Chaveiros 3D

```text
https://ubuntumaker-hto.github.io/gerador-chaveiro-3d/
```

Recursos:

- importação de SVG;
- exemplos de nomes e emojis;
- base e alto-relevo configuráveis;
- letras vazadas/passantes;
- exportação STL.

### Agregador de Impressão 3D

```text
https://ubuntumaker-hto.github.io/agregador-impressao-3d/
```

Recursos:

- seleção de uma pasta contendo vários STL;
- organização automática na mesa;
- mesa padrão da Ender 5;
- prioridade para a área central segura;
- inclusão e exclusão de modelos da mesa;
- reorganização automática;
- exportação das mesas organizadas.

## Estrutura

```text
site-impressao-3d/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── img/
        ├── gerador-parametrico-3d.svg
        ├── gerador-chaveiro-3d.svg
        └── agregador-impressao-3d.svg
```

## Teste local

```bash
cd site-impressao-3d-v0.2.0
python3 -m http.server 8005 > servidor.log 2>&1 &
```

Abra:

```text
http://localhost:8005
```

## Publicação

Repositório:

```text
site-impressao-3d
```

No GitHub Pages, publique a branch `main` a partir da raiz do repositório.


## Identificação da versão

A versão desta branch aparece diretamente na interface:

```text
v0.3.0
```

Ela é exibida:

- no cabeçalho, ao lado de `site-impressao-3d`;
- no rodapé, junto ao ano e à identificação `Impressão 3D`.

Isso facilita confirmar rapidamente se o GitHub Pages já carregou a versão
mais recente após uma atualização.

## Google Analytics 4

Consulte a [documentação central de monitoramento](https://github.com/ubuntumaker-hto/ubuntumaker-hto.github.io/blob/main/docs/MONITORAMENTO.md) para ver o inventário, o painel Data Studio e as pendências administrativas.

Versão configurada para produção: **0.3.0**.

A integração usa o ID de medição `G-M36REG812P` e Consent Mode básico. O aviso oferece **Aceitar** e **Recusar**. **Preferências de cookies**, ao final da página, permite alterar a decisão. A preferência e o prefixo de cookies são exclusivos desta ferramenta. A revogação bloqueia eventos futuros e remove os cookies de estatísticas da ferramenta.

O catálogo usa `environment: "production"`. A tag só carrega com consentimento, a página oficial <https://ubuntumaker-hto.github.io/site-impressao-3d/> (ou seu `index.html`) e ausência de parâmetros de consulta. Ambas as rotas usam a URL canônica e o título **Catálogo de Impressão 3D — UbuntuMaker**. Prévias e endereços locais ficam fora da coleta.

O módulo envia manualmente uma visualização da página com a URL canônica, sem incluir parâmetros de consulta, conteúdo inserido ou arquivos nessa visualização. O código desativa os sinais do Google e a personalização de anúncios.

A configuração efetiva da Medição otimizada ainda precisa ser conferida no fluxo web do GA4. A configuração esperada mantém a Medição otimizada, os sinais do Google, a personalização de anúncios, a coleta de dados fornecidos pelo usuário e as integrações publicitárias desativados.

Nos testes automatizados, sirva os arquivos pela interceptação de requisições do navegador. Para validar o consentimento no modo de produção simulado, intercepte a origem oficial, a tag e o endpoint do Google. Não envie eventos reais.
