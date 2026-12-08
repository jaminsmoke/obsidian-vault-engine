import {
  App,
  Notice,
  PluginSettingTab,
  SecretComponent,
  Setting,
  TextComponent,
  type SettingDefinitionItem,
} from "obsidian";
import type { ComposioProject } from "../api/composio";
import { asText } from "../blocks/helpers";
import { errorMessage, explainComposioError, httpStatus } from "../lib/errors";
import { checkKeyShape } from "../lib/key-shape";
import { openInBrowser } from "../lib/open-external";
import {
  SCOPED_KEY_DASHBOARD_URL,
  SCOPED_KEY_DOCS_URL,
  scopedKeySettingsHint,
} from "../lib/scoped-key";
import { isEncryptionAvailable } from "../lib/secure";
import {
  applyBaseUrl,
  applyControlValue,
  readControlValue,
  validateBaseUrl,
} from "../lib/settings-mapping";
import { ConfirmHostModal } from "./modals";
import type ComposioToolsPlugin from "../main";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type KeyFeedback = { text: string; ok: boolean };

/** Descripción de la fila con el resultado de la última prueba, si lo hay. */
function keyDesc(desc: string, feedback: KeyFeedback | null): string | DocumentFragment {
  if (!feedback) return desc;
  const fragment = createFragment();
  fragment.createSpan({ text: desc });
  fragment.createDiv({
    cls: `composio-status-feedback ${feedback.ok ? "is-ok" : "is-error"}`,
    text: feedback.text,
  });
  return fragment;
}

export class ComposioSettingTab extends PluginSettingTab {
  plugin: ComposioToolsPlugin;
  private projects: ComposioProject[] = [];
  private keyFeedback: { kind: "project" | "org"; text: string; ok: boolean } | null = null;

  constructor(app: App, plugin: ComposioToolsPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  getControlValue(key: string): unknown {
    return readControlValue(this.plugin.settings, key);
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    const scope = this.plugin.client.accountScope;
    const update = applyControlValue(this.plugin.settings, key, value, this.projects);

    if (update.error) {
      new Notice(`Composio: ${update.error}`);
      this.update();
      return;
    }
    if (update.confirmHost && update.pendingBaseUrl) {
      this.confirmBaseUrl(update.pendingBaseUrl, update.confirmHost);
      return;
    }

    if (update.secret === "project") {
      if (await this.plugin.setProjectApiKey(asText(value))) {
        new Notice("Composio: Project API key guardada en SecretStorage.");
        this.update();
      }
      return;
    }
    if (update.secret === "org") {
      if (await this.plugin.setOrgApiKey(asText(value))) {
        new Notice("Composio: Organization API key guardada en SecretStorage.");
        this.update();
      }
      return;
    }
    if (scope !== this.plugin.client.accountScope) {
      this.plugin.clearBlockCache();
      this.plugin.invalidateToolkits();
    }
    if (update.persist) await this.plugin.saveSettings();
  }

  private confirmBaseUrl(baseUrl: string, host: string): void {
    new ConfirmHostModal(
      this.app,
      host,
      baseUrl,
      () => {
        void (async () => {
          applyBaseUrl(this.plugin.settings, baseUrl);
          this.plugin.clearBlockCache();
          this.plugin.invalidateToolkits();
          await this.plugin.saveSettings();
          new Notice(`Composio: URL base «${baseUrl}».`);
          this.update();
        })();
      },
      () => this.update(),
    ).open();
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    const settings = this.plugin.settings;
    const hasProjectKey = Boolean(settings.projectApiKey.trim());
    const hasOrgKey = Boolean(settings.orgApiKey.trim());
    const secrets = Boolean(this.plugin.secretStore());
    const encrypted = isEncryptionAvailable();
    const project =
      settings.projectName || settings.projectId || "";
    const sessionText = settings.sessionId
      ? "Hay una sesión guardada y se reutiliza hasta que la borres."
      : "No hay sesión guardada; se creará en el primer uso.";
    const toolsText = this.plugin.toolsLoaded
      ? `${this.plugin.tools.length} herramientas cargadas en memoria.`
      : "Todavía no has cargado el catálogo de herramientas.";
    const projectFeedback = this.keyFeedback?.kind === "project" ? this.keyFeedback : null;
    const orgFeedback = this.keyFeedback?.kind === "org" ? this.keyFeedback : null;
    const storeHint = secrets
      ? "Se guarda en el SecretStorage de Obsidian; data.json solo guarda el nombre del secreto."
      : encrypted
        ? "SecretStorage no está disponible; se usa el cifrado legado mientras tanto."
        : "Aviso: no hay SecretStorage ni cifrado legado; las claves no se podrán persistir.";
    const urlCheck = validateBaseUrl(settings.baseUrl);
    const baseUrlDesc = urlCheck.ok
      ? "Cámbiala solo si usas un proxy o una versión distinta de la API v3.1."
      : urlCheck.pideConfirmar
        ? `Ahora apunta a «${urlCheck.host}», fuera de Composio. Al guardarla se pedirá confirmación.`
        : `${urlCheck.motivo} Mientras siga así, el plugin no enviará ninguna petición.`;

    return [
      {
        type: "group",
        heading: "Estado",
        items: [
          {
            name: "Resumen de la conexión",
            aliases: ["estado", "diagnóstico", "api key", "conexión"],
            render: (setting) => this.renderStatusCard(setting),
          },
        ],
      },
      {
        type: "group",
        heading: "Conexión con Composio",
        items: [
          {
            name: "Project API key",
            desc: keyDesc(
              hasProjectKey
                ? `Guardada. Elige o crea otro secreto para reemplazarla. ${scopedKeySettingsHint()}`
                : `Obligatoria. Crea o elige un secreto con la clave de Composio → Project Settings → API keys. ${scopedKeySettingsHint()}`,
              projectFeedback,
            ),
            render: (setting) => this.renderKeyRow(setting, "project", hasProjectKey),
          },
          {
            name: "User ID de Composio",
            desc: `El nombre con el que se guardan tus cuentas conectadas. Ahora mismo: «${settings.userId}». Al cambiarlo se crea una sesión nueva y se dejan de ver las cuentas del anterior.`,
            render: (setting) => this.renderUserRow(setting),
          },
          {
            name: "Almacén de las claves",
            desc: storeHint,
          },
        ],
      },
      {
        type: "group",
        heading: "Organización y proyecto",
        items: [
          {
            name: "Organization API key (opcional)",
            desc: keyDesc(
              hasOrgKey
                ? "Guardada en SecretStorage. Solo se usa para descubrir los proyectos de tu organización."
                : "Solo hace falta para descubrir proyectos. El plugin funciona sin ella.",
              orgFeedback,
            ),
            render: (setting) => this.renderKeyRow(setting, "org", hasOrgKey),
          },
          {
            name: "Proyecto",
            desc: project
              ? `Etiqueta actual: ${project}. La Project API key ya decide a qué proyecto se conecta.`
              : "Se usa como etiqueta en el panel. La Project API key ya decide a qué proyecto se conecta.",
            render: (setting) => this.renderProjectRow(setting),
          },
        ],
      },
      {
        type: "group",
        heading: "Panel y bloques",
        items: [
          {
            name: "Toolkits permitidos",
            desc: "Lista separada por comas que limita el catálogo y, en el servidor, las tools que puede ejecutar el plugin (gmail, github…). Vacío = todas. Conexiones sigue mostrando todas las apps.",
            control: { type: "text", key: "toolkits", placeholder: "gmail, github, slack" },
          },
          {
            name: "Permitir acciones de escritura",
            desc: "Con la escritura desactivada, Composio bloquea en la sesión las tools que crean, editan o borran; no solo la interfaz. Al activarla, el panel y los bloques piden confirmación.",
            control: { type: "toggle", key: "allowWriteActions" },
          },
          {
            name: "Refresco de valores de bloque",
            desc: "Segundos que un bloque value reutiliza el dato antes de refrescarlo. 0 = siempre.",
            control: { type: "number", key: "blockCacheTtl", min: 0, step: 1 },
          },
          {
            name: "Caché de bloques",
            desc: "Borra los valores y resultados guardados en memoria.",
            render: (setting) => {
              setting.addButton((button) =>
                button.setButtonText("Limpiar caché").onClick(() => {
                  this.plugin.clearBlockCache();
                  new Notice("Composio: caché de bloques limpiada.");
                }),
              );
            },
          },
          {
            name: "Caché del catálogo",
            desc: "Apps y herramientas guardadas en disco para abrir el panel al instante. Se renueva sola y caduca a los 7 días.",
            render: (setting) => {
              const refreshDesc = async (): Promise<void> => {
                const info = await this.plugin.getCacheInfo();
                const total = info.toolkitsBytes + info.toolsBytes;
                const text = total
                  ? `Copia en disco: ${formatBytes(total)} (apps ${formatBytes(info.toolkitsBytes)}, herramientas ${formatBytes(info.toolsBytes)}).`
                  : "Todavía no hay copia en disco; se creará al abrir el panel o refrescar.";
                if (setting.descEl.isConnected) setting.descEl.setText(text);
              };
              void refreshDesc();
              setting.addButton((button) =>
                button.setButtonText("Vaciar caché").onClick(async () => {
                  button.setDisabled(true);
                  await this.plugin.clearCaches();
                  new Notice("Composio: caché del catálogo vaciada.");
                  await refreshDesc();
                  button.setDisabled(false);
                }),
              );
            },
          },
        ],
      },
      {
        type: "group",
        heading: "Avanzado",
        items: [
          {
            name: "URL base de la API",
            desc: baseUrlDesc,
            control: {
              type: "text",
              key: "baseUrl",
              placeholder: "https://backend.composio.dev/api/v3.1",
              validate: (value) => {
                const check = validateBaseUrl(asText(value));
                return check.ok || check.pideConfirmar ? undefined : check.motivo;
              },
            },
          },
          {
            name: "Sesión de Composio",
            desc: sessionText,
            render: (setting) => {
              setting.addButton((button) =>
                button.setButtonText("Borrar sesión").onClick(async () => {
                  this.plugin.settings.sessionId = "";
                  await this.plugin.saveSettings();
                  new Notice("Composio: sesión borrada.");
                  this.update();
                }),
              );
            },
          },
          {
            name: "Herramientas cargadas",
            desc: toolsText,
            render: (setting) => {
              setting.addButton((button) =>
                button
                  .setButtonText("Refrescar")
                  .setDisabled(!hasProjectKey)
                  .onClick(async () => {
                    button.setDisabled(true);
                    try {
                      await this.plugin.refreshTools(true);
                      this.update();
                    } catch (error) {
                      new Notice(`Composio: ${errorMessage(error)}`);
                      button.setDisabled(false);
                    }
                  }),
              );
            },
          },
        ],
      },
    ];
  }

  private renderStatusCard(setting: Setting): void {
    const settings = this.plugin.settings;
    const urlCheck = validateBaseUrl(settings.baseUrl);
    const urlInvalid = !urlCheck.ok && !urlCheck.pideConfirmar;
    const configured = Boolean(settings.projectApiKey.trim()) && !urlInvalid;
    const secrets = Boolean(this.plugin.secretStore());
    const encrypted = isEncryptionAvailable();
    const storeOk = secrets || encrypted;

    setting.settingEl.empty();
    setting.settingEl.addClass("composio-status-card-row");

    const card = setting.settingEl.createDiv({ cls: "composio-status-card" });
    const head = card.createDiv({ cls: "composio-status-head" });
    head.createSpan({ cls: `composio-dot ${configured ? "is-ok" : "is-warn"}` });
    head.createEl("strong", {
      text: urlInvalid
        ? "URL base no válida"
        : configured
          ? "Plugin configurado"
          : "Falta la Project API key",
    });
    head.createSpan({
      cls: `composio-badge ${storeOk ? "is-green" : "is-red"}`,
      text: secrets ? "SecretStorage" : encrypted ? "Cifrado legado" : "Sin almacén",
    });
    if (configured && settings.sessionId) {
      head.createSpan({ cls: "composio-badge is-blue", text: "Sesión activa" });
    }
    // Composio no expone si la clave es total o acotada; solo se sabrá por un 403.
    if (configured) {
      head.createSpan({ cls: "composio-badge", text: "Alcance desconocido" });
    }

    const summary: string[] = [];
    if (configured) {
      const project = settings.projectName || settings.projectId;
      if (project) summary.push(project);
      summary.push(settings.userId);
      summary.push(
        this.plugin.toolsLoaded
          ? `${this.plugin.tools.length} herramientas`
          : "herramientas sin cargar",
      );
      if (!settings.sessionId) summary.push("sin sesión");
    }
    card.createDiv({
      cls: "composio-hint",
      text: urlInvalid
        ? `${urlCheck.motivo} Corrígela en Avanzado; mientras tanto el plugin no enviará ninguna petición.`
        : configured
          ? `${summary.join(" · ")}. Se recomienda una clave acotada; el alcance exacto no se puede leer desde la API.`
          : "Añade tu Project API key para cargar el catálogo y ejecutar acciones.",
    });

    const actions = card.createDiv({ cls: "composio-actions" });
    const test = actions.createEl("button", { text: "Probar conexión" });
    test.disabled = !configured;
    const panel = actions.createEl("button", { text: "Abrir panel", cls: "mod-cta" });
    panel.onclick = () => void this.plugin.activateView();
    const copy = actions.createEl("button", { text: "Copiar diagnóstico" });
    copy.onclick = () => void this.copyDiagnostic();

    const feedback = card.createDiv({ cls: "composio-status-feedback" });
    test.onclick = () => void this.testConnection(test, feedback);
  }

  private renderKeyRow(
    setting: Setting,
    kind: "project" | "org",
    saved: boolean,
  ): void {
    const isProject = kind === "project";
    const label = isProject ? "Project" : "Organization";
    const store = this.plugin.secretStore();
    const secretId = isProject
      ? this.plugin.settings.projectApiKeySecretId
      : this.plugin.settings.orgApiKeySecretId;

    const finishProjectValidation = async (
      previous: string,
      previousId: string,
      shapeAviso?: string,
    ): Promise<void> => {
      try {
        await this.plugin.client.validateProjectKey();
        this.keyFeedback = {
          kind,
          ok: true,
          text: shapeAviso ?? "Clave válida: Composio respondió correctamente.",
        };
        new Notice("Composio: Project API key válida y guardada.");
      } catch (error) {
        const message = explainComposioError(error);
        const discard = httpStatus(error) === 401 || httpStatus(error) === 403;
        if (discard) {
          this.plugin.settings.projectApiKey = previous;
          this.plugin.settings.projectApiKeySecretId = previousId;
          await this.plugin.saveSettings();
          this.keyFeedback = {
            kind,
            ok: false,
            text: `${message} Se conserva la clave anterior.`,
          };
        } else {
          this.keyFeedback = { kind, ok: false, text: `${message} La clave se ha guardado.` };
        }
        new Notice(`Composio: ${message}`);
      }
      this.update();
    };

    const bindLinkedSecret = async (id: string, value: string): Promise<void> => {
      const shape = checkKeyShape(value, kind);
      if (!shape.ok) {
        new Notice(`Composio: ${shape.motivo ?? "La clave no es válida."}`);
        return;
      }
      const previous = isProject
        ? this.plugin.settings.projectApiKey
        : this.plugin.settings.orgApiKey;
      const previousId = isProject
        ? this.plugin.settings.projectApiKeySecretId
        : this.plugin.settings.orgApiKeySecretId;
      if (isProject) {
        this.plugin.settings.projectApiKey = value;
        this.plugin.settings.projectApiKeySecretId = id;
        this.plugin.settings.projectApiKeyEncrypted = "";
      } else {
        this.plugin.settings.orgApiKey = value;
        this.plugin.settings.orgApiKeySecretId = id;
        this.plugin.settings.orgApiKeyEncrypted = "";
      }
      if (previous !== value || previousId !== id) this.plugin.settings.keyRevision += 1;
      this.plugin.settings.sessionId = "";
      this.plugin.clearBlockCache();
      this.plugin.invalidateToolkits();
      this.plugin.invalidateTools();
      await this.plugin.saveSettings();
      if (!isProject) {
        this.keyFeedback = { kind, ok: true, text: shape.aviso ?? "Clave guardada." };
        new Notice(`Composio: ${label} API key vinculada a SecretStorage.`);
        this.update();
        return;
      }
      await finishProjectValidation(previous, previousId, shape.aviso);
    };

    const applyPlaintext = async (value: string): Promise<void> => {
      const shape = checkKeyShape(value, kind);
      if (!shape.ok) {
        new Notice(`Composio: ${shape.motivo ?? "La clave no es válida."}`);
        return;
      }
      const previous = isProject
        ? this.plugin.settings.projectApiKey
        : this.plugin.settings.orgApiKey;
      const previousId = isProject
        ? this.plugin.settings.projectApiKeySecretId
        : this.plugin.settings.orgApiKeySecretId;
      const ok = isProject
        ? await this.plugin.setProjectApiKey(value)
        : await this.plugin.setOrgApiKey(value);
      if (!ok) return;

      if (!isProject) {
        this.keyFeedback = { kind, ok: true, text: shape.aviso ?? "Clave guardada." };
        new Notice(`Composio: ${label} API key guardada en SecretStorage.`);
        this.update();
        return;
      }
      await finishProjectValidation(previous, previousId, shape.aviso);
    };

    if (store) {
      const secret = new SecretComponent(this.app, setting.controlEl);
      if (secretId) secret.setValue(secretId);
      secret.onChange((id) => {
        void (async () => {
          if (this.keyFeedback?.kind === kind) this.keyFeedback = null;
          if (!id) {
            const ok = isProject
              ? await this.plugin.setProjectApiKey("")
              : await this.plugin.setOrgApiKey("");
            if (ok) {
              new Notice(`Composio: ${label} API key desvinculada.`);
              this.update();
            }
            return;
          }
          const value = store.getSecret(id)?.trim() ?? "";
          if (!value) {
            new Notice(`Composio: el secreto «${id}» está vacío.`);
            return;
          }
          await bindLinkedSecret(id, value);
        })();
      });
    } else {
      let captured: TextComponent | null = null;
      setting.addText((text) => {
        captured = text;
        text.inputEl.type = "password";
        text.inputEl.autocomplete = "off";
        text.inputEl.addClass("composio-secret-input");
        text.setPlaceholder(
          saved ? "•••••••• (guardada)" : isProject ? "ak_…" : "x-org-api-key",
        );
      });
      setting.addButton((button) =>
        button.setButtonText("Guardar").setCta().onClick(() => {
          const value = captured?.getValue() ?? "";
          if (!value.trim()) {
            new Notice(
              saved
                ? "Composio: escribe una clave nueva o usa la papelera para borrar la guardada."
                : "Composio: escribe una clave antes de guardar.",
            );
            return;
          }
          void applyPlaintext(value).then(() => captured?.setValue(""));
        }),
      );
    }

    if (isProject) {
      setting.addButton((button) =>
        button
          .setButtonText("Crear clave acotada")
          .setTooltip(`Abre Composio para crear la clave. Guía: ${SCOPED_KEY_DOCS_URL}`)
          .onClick(() => {
            openInBrowser(SCOPED_KEY_DASHBOARD_URL);
            new Notice(
              "Composio: Platform → proyecto → Settings → API Keys. Elige solo los permisos listados en la descripción de esta fila.",
              9000,
            );
          }),
      );
    }

    if (saved) {
      setting.addExtraButton((button) =>
        button
          .setIcon("trash-2")
          .setTooltip(`Borrar la ${label} API key`)
          .onClick(async () => {
            const ok = isProject
              ? await this.plugin.setProjectApiKey("")
              : await this.plugin.setOrgApiKey("");
            if (!ok) return;
            new Notice(`Composio: ${label} API key borrada.`);
            this.update();
          }),
      );
    }
  }

  private renderUserRow(setting: Setting): void {
    let captured: TextComponent | null = null;

    setting.addText((text) => {
      captured = text;
      text.setPlaceholder("obsidian-user");
      text.setValue(this.plugin.settings.userId);
      text.inputEl.addEventListener("keydown", (event: KeyboardEvent) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        void this.commitUserId(captured);
      });
      text.inputEl.addEventListener("blur", () => void this.commitUserId(captured));
    });

    setting.addButton((button) =>
      button.setButtonText("Guardar").onClick(() => void this.commitUserId(captured)),
    );

    // No es un login: solo dice con qué user_id de Composio se buscan las
    // cuentas. Esto muestra los que ya existen para no escribirlo a ciegas.
    setting.addExtraButton((button) =>
      button
        .setIcon("search")
        .setTooltip("Ver los User ID del proyecto")
        .onClick(async () => {
          button.setDisabled(true);
          try {
            const accounts = await this.plugin.client.listConnectedAccounts({ projectWide: true });
            const ids = [...new Set(accounts.map((account) => account.user_id))].filter(
              (id): id is string => Boolean(id),
            );
            if (ids.length === 0) {
              new Notice("Composio: todavía no hay cuentas conectadas.");
              return;
            }
            const labels = [
              ...new Set(
                accounts
                  .map((account) => account.data?.displayName)
                  .filter((name): name is string => Boolean(name)),
              ),
            ];
            new Notice(`Composio: ${ids.join(", ")} · ${labels.join(", ")}`, 8000);
          } catch (error) {
            new Notice(`Composio: ${errorMessage(error)}`);
          } finally {
            button.setDisabled(false);
          }
        }),
    );
  }

  private async commitUserId(input: TextComponent | null): Promise<void> {
    if (!input) return;
    const value = input.getValue().trim() || "obsidian-user";
    if (value === this.plugin.settings.userId) {
      input.setValue(value);
      return;
    }
    await this.setControlValue("userId", value);
    input.setValue(value);
    new Notice(`Composio: User ID «${value}». Se creará una sesión nueva.`);
    this.update();
  }

  private renderProjectRow(setting: Setting): void {
    if (this.projects.length > 0) {
      const options: Record<string, string> = { "": "— sin etiqueta —" };
      for (const project of this.projects) options[project.id] = project.name;

      setting.addDropdown((dropdown) => {
        dropdown.addOptions(options);
        dropdown.setValue(this.plugin.settings.projectId);
        dropdown.onChange((value) => {
          void this.setControlValue("projectId", value);
        });
      });
      setting.addExtraButton((button) =>
        button
          .setIcon("refresh-cw")
          .setTooltip("Volver a descubrir proyectos")
          .onClick(() => void this.discoverProjects()),
      );
      return;
    }

    setting.addText((text) => {
      text.setPlaceholder("Etiqueta del proyecto (opcional)");
      text.setValue(this.plugin.settings.projectName);
      text.onChange((value) => {
        void this.setControlValue("projectName", value);
      });
    });
    setting.addButton((button) =>
      button.setButtonText("Descubrir").onClick(() => void this.discoverProjects()),
    );
  }

  private async discoverProjects(): Promise<void> {
    if (!this.plugin.settings.orgApiKey.trim()) {
      new Notice(
        "Composio: añade la Organization API key para descubrir los proyectos.",
      );
      return;
    }
    try {
      this.projects = await this.plugin.client.listProjects();
      if (this.projects.length === 1 && !this.plugin.settings.projectId) {
        this.plugin.settings.projectId = this.projects[0].id;
        this.plugin.settings.projectName = this.projects[0].name;
        await this.plugin.saveSettings();
      }
      new Notice(`Composio: ${this.projects.length} proyectos encontrados.`);
      this.update();
    } catch (error) {
      new Notice(`Composio: ${errorMessage(error)}`);
    }
  }

  private async testConnection(
    button: HTMLButtonElement,
    feedback: HTMLElement,
  ): Promise<void> {
    button.disabled = true;
    feedback.removeClass("is-ok", "is-error");
    feedback.setText("Comprobando conexión…");
    try {
      const count = await this.plugin.client.validateProjectKey();
      feedback.addClass("is-ok");
      feedback.setText(
        `Conexión correcta · sesión creada · ${count} herramientas disponibles.`,
      );
    } catch (error) {
      feedback.addClass("is-error");
      feedback.setText(errorMessage(error));
    } finally {
      button.disabled = false;
    }
  }

  private async copyDiagnostic(): Promise<void> {
    const settings = this.plugin.settings;
    const lines = [
      `Composio Tools ${this.plugin.manifest.version}`,
      `Base URL: ${settings.baseUrl}`,
      `Project API key: ${settings.projectApiKey ? "sí" : "no"}`,
      `Organization API key: ${settings.orgApiKey ? "sí" : "no"}`,
      `Cifrado del sistema: ${isEncryptionAvailable() ? "sí" : "no"}`,
      `Proyecto: ${settings.projectName || settings.projectId || "—"}`,
      `User ID: ${settings.userId}`,
      `Toolkits: ${settings.toolkits || "todos"}`,
      `Herramientas cargadas: ${this.plugin.tools.length}`,
      `Sesión: ${settings.sessionId ? "sí" : "no"}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      new Notice("Composio: diagnóstico copiado.");
    } catch {
      new Notice("Composio: no se pudo copiar el diagnóstico.");
    }
  }
}
