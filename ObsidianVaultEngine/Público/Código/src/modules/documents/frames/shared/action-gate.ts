/** Puerta de carga manual compartida por los bloques de acción (P166). */
export type ActionGateHost = {
  autoLoadAllowed: () => boolean;
  createValueStatus: (plain: boolean) => void;
  renderManualLoadGate: (onLoad: () => void) => void;
};

/**
 * Resolver la herramienta de un bloque de acción ya es una petición autenticada,
 * así que en modo seguro el bloque espera a «Cargar». Devuelve `true` si montó
 * al momento y `false` si quedó tras la puerta.
 */
export async function mountBehindActionGate(
  host: ActionGateHost,
  plain: boolean,
  mount: () => Promise<void>,
  clearGate: () => void,
): Promise<boolean> {
  if (!host.autoLoadAllowed()) {
    host.createValueStatus(plain);
    host.renderManualLoadGate(() => {
      clearGate();
      void mount();
    });
    return false;
  }
  await mount();
  return true;
}
