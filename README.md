# EcoTrack – Frontend

SPA em React para visualização e registro de hábitos consumo (água, energia, transporte, etc.) visando monitoramento do seu impacto ambiental.

## Demonstração

![EcoTrack em ação](https://imgur.com/a/eLgDuvQ.gif)

Tecnologias principais:

- React + CRACO (Create React App)
- TailwindCSS + MUI
- Axios (serviços HTTP)
- Recharts (gráficos)
- Nginx (produção, com proxy para o backend)

## Pré‑requisitos

- Node.js 18+ (recomendado 20)
- npm 9+

## Como rodar em desenvolvimento

No diretório `frontend/ecotrack-frontend`:

```powershell
npm install
npm start
```

Acesse http://localhost:3000.

Notas:

- O `package.json` define `"proxy": "http://localhost:8000"`. Assim, chamadas a caminhos começando por `/api` durante o `npm start` serão encaminhadas ao backend local na porta 8000.
- O cliente Axios usa por padrão `baseURL = '/api/v1'`. Em dev, isso funciona via proxy do CRA; em produção, funciona via Nginx (veja abaixo).

## Variáveis de ambiente (Frontend)

O Axios lê `REACT_APP_API_BASE_URL`. Se NÃO definida, usa `'/api/v1'` (esperando um proxy/reverse‑proxy para o backend).

Exemplos (PowerShell):

```powershell
# Apontar direto para um backend local sem Nginx
$env:REACT_APP_API_BASE_URL = 'http://localhost:8000/api/v1'; npm start

# Voltar a usar o proxy padrão do CRA/Nginx
Remove-Item Env:REACT_APP_API_BASE_URL; npm start
```

## Scripts disponíveis

- `npm start` – inicia o modo desenvolvimento (CRACO)
- `npm test` – executa testes (React Testing Library)
- `npm run build` – gera build de produção em `build/`
- `npm run eject` – expõe configs do CRA (irreversível)

## Estrutura de pastas (resumo)

```
src/
	assets/           # imagens e ícones
	atoms/            # componentes básicos (Button, Input, Select…)
	molecules/        # componentes compostos (ConsumoForm, StatsCard…)
		charts/         # gráficos (Recharts)
	organisms/        # seções (Header, Sidebar, ConsumoList, DashboardStats)
	pages/            # páginas (Dashboard, ConsumoListPage)
	hooks/            # hooks de dados (useDashboard, useConsumo)
	services/         # api.js (Axios) e consumoService.js (mapeamentos)
	utils/            # utilitários (theme etc.)
```

Pontos de integração:

- `src/services/api.js`: configura Axios e intercepta erros (toasts).
- `src/services/consumoService.js`: mapeia campos EN↔PT e rotas `/consumo`, `/stats`, `/dashboard`.

## Build e produção

Gerar build local:

```powershell
npm run build
```

Contêiner de produção (Nginx):

- O `Dockerfile` compila o app e serve via Nginx.
- O `nginx.conf` faz proxy de `/api/` para o serviço `backend:8000`. Como o Axios usa `'/api/v1'`, nenhuma configuração extra é necessária no frontend em produção.

Via Docker Compose (stack completa) a partir da raiz do projeto:

```powershell
docker compose up --build
```

Serviços padrão:

- Frontend em http://localhost:3000
- Backend em http://localhost:8000 (acessível via frontend em `/api/v1/...`)

## Resolução de problemas

- Porta 3000 ocupada: finalize o processo ou altere a porta (`PORT=3001 npm start`).
- CORS/404 na API: verifique `REACT_APP_API_BASE_URL` e se o backend expõe `/api/v1`.
- Em produção, garanta que o Nginx esteja com o `nginx.conf` que proxya `/api/` para `backend:8000`.

---

EcoTrack ©
