# Security policy

## Reporting a vulnerability

Please report security issues privately through GitHub's private vulnerability reporting for this repository (the **Security → Report a vulnerability** tab), rather than opening a public issue. If you cannot use it, describe the issue at a high level without exploit details or credentials and ask for a private channel.

Do not include API keys, tokens or other secrets in your report. Redact them first.

## What to expect

- The maintainer will acknowledge receipt and coordinate a fix and a release.
- Please give a reasonable window to publish a fix before disclosing details publicly.

## Scope notes

This plugin runs Composio tools inside Obsidian with your own Project API key. The [security guide](ObsidianVaultEngine/Público/Documental/docs/security.md) explains how the key is stored (Obsidian SecretStorage), how to create a scoped key with only the permissions the plugin needs, what network surface the plugin touches, and how write actions and safe mode are gated. It is the canonical reference for the plugin's security model.

Only the latest release is supported with security fixes; please reproduce issues on an up-to-date version when reporting.
