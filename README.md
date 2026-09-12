# Site de Impressão 3D — NuRIA Maker

Catálogo central das ferramentas de impressão 3D do NuRIA, seguindo a identidade visual do site de corte a laser.

## Ferramenta disponível

- **Gerador Paramétrico 3D**
  - prévia tridimensional em tempo real;
  - formas geométricas e peças Maker;
  - geração STL sob demanda;
  - link para `https://marangoni.github.io/gerador-3d-parametrico/`.

## Estrutura

```text
site-impressao-3d/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── img/
        └── gerador-parametrico-3d.svg
```

## Teste local

```bash
cd site-impressao-3d
python3 -m http.server 8005 > servidor.log 2>&1 &
```

Abra:

```text
http://localhost:8005
```

## GitHub Pages

Nome de repositório sugerido:

```text
site-impressao-3d
```

Depois de enviar os arquivos, habilite o GitHub Pages para a branch `main` / diretório raiz.

O endereço esperado será:

```text
https://marangoni.github.io/site-impressao-3d/
```

## Expansão futura

A grade de ferramentas foi preparada para receber novos cards, como:

- organizador de STL na mesa;
- analisador de STL;
- geradores de calibração;
- calculadora de custo e filamento;
- analisador de G-code.

Esses itens não aparecem na página atual; por enquanto, somente o Gerador Paramétrico 3D está publicado no catálogo.
