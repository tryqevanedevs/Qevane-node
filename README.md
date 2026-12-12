# Qevane node

Checkpointed worker for archiving provider observations through Qevane API.

Part of the [Qevane engineering ecosystem](https://github.com/tryqevanedevs), targeting [@Enter_Elysium](https://x.com/Enter_Elysium).

## Local development

```sh
npm install --ignore-scripts
npm test
QEVANE_API_URL=http://127.0.0.1:8787 QEVANE_START_BLOCK=42 QEVANE_CONFIRMATIONS=12 QEVANE_WRITE_TOKEN=local-token npm start
```

## Boundaries

Single-worker local checkpoint. Confirmations are a configurable lag, not proof of finality. Detects a changed last checkpoint hash and stops; deeper reorg recovery remains operator work. Not a blockchain consensus node.

[Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Website](https://qevane.com)
