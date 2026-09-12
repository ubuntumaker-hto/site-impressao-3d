# site-impressao-3d

Site central de ferramentas para impressão 3D do NuRIA Maker, seguindo a mesma organização visual do site de corte a laser.

## Endereço esperado no GitHub Pages

```text
https://marangoni.github.io/site-impressao-3d/
```

## Ferramentas disponíveis

### Gerador Paramétrico 3D

```text
https://marangoni.github.io/gerador-3d-parametrico/
```

Recursos:

- prévia tridimensional em tempo real com Three.js;
- formas geométricas e peças Maker;
- geração STL sob demanda.

### Gerador de Chaveiros 3D

```text
https://marangoni.github.io/gerador-chaveiro-3d/
```

Recursos atuais:

- importação de SVG;
- conversão do contorno em base 3D;
- letras em alto-relevo;
- opção de letras vazadas/passantes;
- exportação STL.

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
        └── gerador-chaveiro-3d.svg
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

## Publicação

Repositório:

```text
site-impressao-3d
```

No GitHub Pages, publique a branch `main` a partir da raiz do repositório.
