![FlowHarbor](web/public/logo/logo.svg)

# FlowHarbor

Build AI assistants and visual workflows with your own models, tools, and documents. FlowHarbor adapts Dify with a sailboat logo, a new startup screen, and updated console and sign-in branding.

## Run the branded console

Install Docker with Compose. For a fresh installation, run these commands from the project root in PowerShell.

```powershell
Set-Location docker
Copy-Item .env.example .env
node -p "require('crypto').randomBytes(32).toString('hex')"
```

The token command requires Node.js. Alternatively, generate 32 random bytes in hex with a password manager. Set DIFY_AGENT_LOCAL_SANDBOX_AUTH_TOKEN in docker/.env to that value. Keep the file private. For an existing deployment, preserve your environment file and review the [upgrade instructions](docker/README.md).

From the docker directory, build the frontend and start the services.

```powershell
docker compose -f docker-compose.yaml -f compose.flowharbor.yaml up -d --build
docker compose -f docker-compose.yaml -f compose.flowharbor.yaml ps --all
```

Open [local setup](http://localhost/install) to create your administrator account. Configure a model provider in workspace settings, create a chat app in Studio, and try a prompt in the preview.

The extra Compose file builds the local web source. The base configuration alone uses the upstream web image. Use both files when rebuilding or stopping the stack.

## Development

- [Web setup](web/README.md) covers the frontend development server.
- [Backend architecture](docs/BACKEND_ARCHITECTURE.md) describes the API and services.
- [Deployment guide](docker/README.md) covers service configuration.

## License and credits

Based on [Dify](https://github.com/langgenius/dify) by LangGenius, Inc. See the [Apache License 2.0](LICENSE) and [attribution notices](NOTICE).

FlowHarbor branding and documentation changes copyright 2026 FlowHarbor contributors.
