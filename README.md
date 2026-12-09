# site-impressao-3d

Versão `v0.2.1`.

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

A versão publicada do site agora aparece diretamente na interface:

```text
v0.2.1
```

Ela é exibida:

- no cabeçalho, ao lado de `site-impressao-3d`;
- no rodapé, junto ao ano e à identificação `Impressão 3D`.

Isso facilita confirmar rapidamente se o GitHub Pages já carregou a versão
mais recente após uma atualização.
