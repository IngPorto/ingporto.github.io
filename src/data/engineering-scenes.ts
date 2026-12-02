import type { Locale } from './site';

/*
 * Simplified walkthroughs of real projects. Rules for this file:
 * - Code is illustrative. Never copy source from employer repositories.
 * - No internal names: platform, services, apps, endpoints, tickets or PR numbers.
 * - Only claims backed by the contribution records (git history) or the CV.
 */

export interface SceneStep {
  id: string;
  label: string;
  caption: string;
  activeLines: number[];
  gatewayTitle: string;
  gatewayBadge: string;
  gatewayStatus: 'neutral' | 'pulse' | 'success';
  outputHeader: string;
  outputSubheader: string;
  outputLines: { key: string; value: string; tone?: 'normal' | 'success' | 'pulse' }[];
}

export type SceneNodeIcon = 'shield' | 'key' | 'home' | 'bot';

export interface EngineeringScene {
  id: string;
  tabLabel: string;
  title: string;
  /** Where and when: ties the scene to a real job */
  org: string;
  nodeIcon: SceneNodeIcon;
  durationSec: number;
  sourceFile: string;
  sourceRole: string;
  targetName: string;
  targetRole: string;
  codeLines: string[];
  steps: SceneStep[];
  stackBadges: string[];
}

export const ENGINEERING_SCENES: Record<Locale, EngineeringScene[]> = {
  es: [
    {
      id: 'readiness',
      tabLabel: '01 · Exposición segura',
      title: 'Revisar la autenticación antes de abrir un servicio al público',
      org: 'Mercado Libre · 2025–2026',
      nodeIcon: 'shield',
      durationSec: 20,
      sourceFile: 'readiness.go',
      sourceRole: 'Operador de seguridad',
      targetName: 'resultado por pool',
      targetRole: 'READY · WARN · NOT_READY',
      codeLines: [
        'func (v *Validator) Check(pools []Pool) []Result {',
        '  for _, p := range valid(pools) {',
        '    flags := v.controlPlane.AuthConfig(p)',
        '    schema := v.store.LatestAuthSchema(p)',
        '    out = append(out, verdict(flags, schema))',
        '  }',
        '  return out',
      ],
      steps: [
        {
          id: 'input',
          label: '1 · Petición',
          caption:
            'Otro servicio pide exponer un lote de URLs. Primero valido la petición: método, formato y que la lista no venga vacía.',
          activeLines: [0, 1],
          gatewayTitle: 'VALIDACIÓN',
          gatewayBadge: '400 / 405 si falla',
          gatewayStatus: 'pulse',
          outputHeader: 'Petición',
          outputSubheader: 'lote de URLs',
          outputLines: [
            { key: 'método', value: 'POST' },
            { key: 'formato', value: 'JSON válido', tone: 'success' },
            { key: 'lista vacía', value: 'se rechaza' },
          ],
        },
        {
          id: 'control-plane',
          label: '2 · Control plane',
          caption:
            'Pregunto al control plane si la autenticación está habilitada para cada pool. Que el pool aparezca en el ruteo no significa que esté protegido.',
          activeLines: [2],
          gatewayTitle: 'ISTIO + ENVOY',
          gatewayBadge: 'config actual',
          gatewayStatus: 'pulse',
          outputHeader: 'Control plane',
          outputSubheader: 'flags del pool',
          outputLines: [
            { key: 'auth habilitada', value: 'sí', tone: 'success' },
            { key: 'pool sin config', value: 'WARN', tone: 'pulse' },
            { key: 'otros flags', value: 'no se tocan' },
          ],
        },
        {
          id: 'schema',
          label: '3 · Esquema',
          caption:
            'Reviso el último esquema de autenticación guardado. Si falta, está mal formado o lo niega todo, el pool no está listo.',
          activeLines: [3],
          gatewayTitle: 'BASE SQL',
          gatewayBadge: 'último esquema',
          gatewayStatus: 'pulse',
          outputHeader: 'Esquema',
          outputSubheader: 'por pool',
          outputLines: [
            { key: 'existe', value: 'sí', tone: 'success' },
            { key: 'mal formado', value: 'NOT_READY', tone: 'pulse' },
            { key: 'deny-by-default', value: 'NOT_READY', tone: 'pulse' },
          ],
        },
        {
          id: 'verdict',
          label: '4 · Resultado',
          caption:
            'Devuelvo un resultado por pool con la razón, para que el equipo dueño sepa qué corregir antes de recibir tráfico público.',
          activeLines: [4, 5, 6],
          gatewayTitle: 'RESULTADO',
          gatewayBadge: 'con razón explícita',
          gatewayStatus: 'success',
          outputHeader: 'Respuesta',
          outputSubheader: 'HTTP 200',
          outputLines: [
            { key: 'pool-a', value: 'READY', tone: 'success' },
            { key: 'pool-b', value: 'WARN · sin config', tone: 'pulse' },
            { key: 'pool-c', value: 'NOT_READY · esquema', tone: 'pulse' },
          ],
        },
      ],
      stackBadges: ['Go', 'Istio + Envoy', 'SQL', 'Pruebas unitarias'],
    },
    {
      id: 'signing-keys',
      tabLabel: '02 · Tokens y claves',
      title: 'Emitir API keys firmadas sin perder el control de las claves',
      org: 'Mercado Libre · 2025–2026',
      nodeIcon: 'key',
      durationSec: 20,
      sourceFile: 'issuer.go',
      sourceRole: 'Servicio de tokens',
      targetName: 'operaciones de claves',
      targetRole: 'API · administración',
      codeLines: [
        'func (s *Service) RegisterIssuer(in Issuer) error {',
        '  st, err := s.metadata.Storage(in.StoreID)',
        '  if err != nil || st.Kind != KeyValue {',
        '    return ErrInvalidStorage',
        '  }',
        '  defer metrics.Time("issuer.register", in.Profile)',
        '  return s.repo.Save(in)',
      ],
      steps: [
        {
          id: 'issuer',
          label: '1 · Emisor',
          caption:
            'Al registrar un emisor de tokens verifico que su almacenamiento exista y sea del tipo correcto, en lugar de descubrirlo con el primer error en producción.',
          activeLines: [0, 1, 2, 3, 4],
          gatewayTitle: 'METADATOS',
          gatewayBadge: 'store key-value',
          gatewayStatus: 'pulse',
          outputHeader: 'Registro de emisor',
          outputSubheader: 'validación',
          outputLines: [
            { key: 'almacenamiento', value: 'existe', tone: 'success' },
            { key: 'tipo', value: 'key-value', tone: 'success' },
            { key: 'si falla', value: 'error HTTP específico' },
          ],
        },
        {
          id: 'sign',
          label: '2 · Firma',
          caption:
            'El servicio entrega API keys en formato JWT, firmadas con una clave identificada por su kid para poder rotarla.',
          activeLines: [6],
          gatewayTitle: 'JWS',
          gatewayBadge: 'kid activo',
          gatewayStatus: 'pulse',
          outputHeader: 'API key',
          outputSubheader: 'JWT firmado',
          outputLines: [
            { key: 'formato', value: 'JWT' },
            { key: 'firma', value: 'clave con kid' },
            { key: 'verificación', value: 'clave pública', tone: 'success' },
          ],
        },
        {
          id: 'access',
          label: '3 · Permisos',
          caption:
            'Las operaciones sobre claves de firma solo se aceptan desde la aplicación administrativa autorizada, con scopes distintos en producción y pruebas.',
          activeLines: [],
          gatewayTitle: 'ALLOWLIST',
          gatewayBadge: 'scopes por entorno',
          gatewayStatus: 'success',
          outputHeader: 'Rutas de claves',
          outputSubheader: 'versionadas',
          outputLines: [
            { key: 'rutas', value: '7 bajo /v1' },
            { key: 'acceso', value: 'solo app admin', tone: 'success' },
            { key: 'entornos', value: 'prod · test' },
          ],
        },
        {
          id: 'metrics',
          label: '4 · Métricas',
          caption:
            'Medí lectura, escritura, búsqueda y revocación de claves, con etiquetas por emisor, para ver qué operación se demora y de quién es.',
          activeLines: [5],
          gatewayTitle: 'TELEMETRÍA',
          gatewayBadge: 'OpenTelemetry',
          gatewayStatus: 'success',
          outputHeader: 'Métricas',
          outputSubheader: 'por operación',
          outputLines: [
            { key: 'token.read', value: 'por emisor' },
            { key: 'key.revoke', value: 'por perfil' },
            { key: 'tablero', value: 'tiempo por operación', tone: 'success' },
          ],
        },
      ],
      stackBadges: ['Go', 'JWT / JWS', 'OAuth 2.0', 'Key-value store', 'OpenTelemetry'],
    },
    {
      id: 'home-delivery',
      tabLabel: '03 · Entrega de vivienda',
      title: 'Bolívar Contigo: el comprador sigue la entrega de su casa',
      org: 'Constructora Bolívar · 2022–2025',
      nodeIcon: 'home',
      durationSec: 20,
      sourceFile: 'MiEntrega.tsx',
      sourceRole: 'Portal del cliente',
      targetName: 'comprador',
      targetRole: 'PWA en el celular',
      codeLines: [
        'const delivery = useDelivery(project);',
        'if (delivery.mode === "virtual")',
        '  return <VirtualSteps />;',
        'if (!delivery.appointment)',
        '  return <PendingSchedule />;',
        'return <Scheduled date={delivery.appointment}',
        '  onProxy={openProxyForm} />;',
      ],
      steps: [
        {
          id: 'mode',
          label: '1 · Modalidad',
          caption:
            'Cada proyecto define si la entrega es virtual o presencial, y el portal le muestra al comprador el recorrido que le corresponde.',
          activeLines: [0, 1, 2],
          gatewayTitle: 'PROYECTO',
          gatewayBadge: 'virtual / presencial',
          gatewayStatus: 'pulse',
          outputHeader: 'Mi entrega',
          outputSubheader: 'paso 1 de 4',
          outputLines: [
            { key: 'modalidad', value: 'presencial' },
            { key: 'guía', value: 'video del proyecto' },
            { key: 'aviso', value: 'cuando esté lista' },
          ],
        },
        {
          id: 'schedule',
          label: '2 · Agenda',
          caption:
            'Mientras no haya cita, el comprador ve que está pendiente. Cuando se programa, ve fecha y hora y puede compartirlas.',
          activeLines: [3, 4, 5],
          gatewayTitle: 'AGENDA',
          gatewayBadge: 'pendiente → programada',
          gatewayStatus: 'pulse',
          outputHeader: 'Cita de entrega',
          outputSubheader: 'estado',
          outputLines: [
            { key: 'estado', value: 'programada', tone: 'success' },
            { key: 'cuándo', value: 'sábado · 9:00 a. m.' },
            { key: 'compartir', value: 'con la familia' },
          ],
        },
        {
          id: 'proxy',
          label: '3 · Apoderado',
          caption:
            'Si el comprador no puede ir, registra a un apoderado desde el portal en lugar de hacer el trámite por teléfono.',
          activeLines: [6],
          gatewayTitle: 'TERCEROS',
          gatewayBadge: 'apoderado',
          gatewayStatus: 'pulse',
          outputHeader: 'Quién recibe',
          outputSubheader: 'formulario',
          outputLines: [
            { key: 'recibe', value: 'apoderado' },
            { key: 'datos', value: 'validados', tone: 'success' },
            { key: 'soporte', value: 'documento adjunto' },
          ],
        },
        {
          id: 'quality',
          label: '4 · Calidad',
          caption:
            'Subí la cobertura de pruebas de este flujo para pasar el análisis de Sonar y agregué cabeceras para que el navegador no guarde en caché datos del cliente.',
          activeLines: [],
          gatewayTitle: 'CALIDAD',
          gatewayBadge: 'Sonar + Jest',
          gatewayStatus: 'success',
          outputHeader: 'Antes de publicar',
          outputSubheader: 'pipeline',
          outputLines: [
            { key: 'pruebas', value: 'pasos 1–3 y línea de tiempo', tone: 'success' },
            { key: 'caché', value: 'desactivada en datos', tone: 'success' },
            { key: 'mantenimiento', value: 'ventana programable' },
          ],
        },
      ],
      stackBadges: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'PWA', 'Jest', 'Azure'],
    },
    {
      id: 'ai-workflow',
      tabLabel: '04 · Cómo uso IA',
      title: 'Agentes de código con reglas, pruebas y revisión',
      org: 'Trabajo diario · 2025–2026',
      nodeIcon: 'bot',
      durationSec: 20,
      sourceFile: 'CLAUDE.md',
      sourceRole: 'Reglas del repositorio',
      targetName: 'pull request',
      targetRole: 'revisión humana',
      codeLines: [
        '# Reglas para el agente',
        '- Seguir el linter del repositorio',
        '- Toda función nueva lleva prueba',
        '- No inventar métricas ni impacto',
        '- No exponer nombres internos',
        '$ make lint && make test',
        '$ git diff --stat   # lo reviso yo',
      ],
      steps: [
        {
          id: 'context',
          label: '1 · Contexto',
          caption:
            'Le doy al agente las reglas del repositorio por escrito: estilo, pruebas obligatorias y lo que no puede tocar.',
          activeLines: [0, 1, 2],
          gatewayTitle: 'CLAUDE · CODEX',
          gatewayBadge: 'reglas por repo',
          gatewayStatus: 'pulse',
          outputHeader: 'Contexto',
          outputSubheader: 'antes de empezar',
          outputLines: [
            { key: 'reglas', value: 'comunes + por lenguaje' },
            { key: 'skills', value: 'por stack' },
            { key: 'alcance', value: 'una tarea a la vez' },
          ],
        },
        {
          id: 'verify',
          label: '2 · Verificar',
          caption:
            'El agente no termina cuando escribe el código, termina cuando pasan el linter y las pruebas.',
          activeLines: [5],
          gatewayTitle: 'LINT + TEST',
          gatewayBadge: 'en cada iteración',
          gatewayStatus: 'pulse',
          outputHeader: 'Verificación',
          outputSubheader: 'local',
          outputLines: [
            { key: 'linter', value: 'sin errores', tone: 'success' },
            { key: 'pruebas', value: 'pasan', tone: 'success' },
            { key: 'cobertura', value: 'medida' },
          ],
        },
        {
          id: 'evidence',
          label: '3 · Evidencia',
          caption:
            'Para documentar trabajo, el agente lee el historial de git y los diffs, y solo afirma lo que puede comprobar.',
          activeLines: [3, 4],
          gatewayTitle: 'GIT',
          gatewayBadge: 'diffs, no mensajes',
          gatewayStatus: 'pulse',
          outputHeader: 'Documento',
          outputSubheader: 'contribuciones',
          outputLines: [
            { key: 'fuente', value: 'historial + diffs' },
            { key: 'cifras', value: 'solo verificables', tone: 'success' },
            { key: 'impacto', value: 'no se inventa' },
          ],
        },
        {
          id: 'review',
          label: '4 · Revisión',
          caption:
            'Yo reviso el diff y decido qué se integra. Usar IA no le quita al ingeniero la responsabilidad sobre el código.',
          activeLines: [6],
          gatewayTitle: 'REVISIÓN',
          gatewayBadge: 'aprobación humana',
          gatewayStatus: 'success',
          outputHeader: 'Pull request',
          outputSubheader: 'listo',
          outputLines: [
            { key: 'datos internos', value: 'filtrados', tone: 'success' },
            { key: 'decide', value: 'el ingeniero' },
            { key: 'merge', value: 'después de revisar' },
          ],
        },
      ],
      stackBadges: ['Claude Code', 'Codex', 'Cursor', 'Reglas y skills', 'golangci-lint', 'Graph RAG'],
    },
  ],
  en: [
    {
      id: 'readiness',
      tabLabel: '01 · Safe exposure',
      title: 'Checking authentication before a service goes public',
      org: 'Mercado Libre · 2025–2026',
      nodeIcon: 'shield',
      durationSec: 20,
      sourceFile: 'readiness.go',
      sourceRole: 'Security operator',
      targetName: 'result per pool',
      targetRole: 'READY · WARN · NOT_READY',
      codeLines: [
        'func (v *Validator) Check(pools []Pool) []Result {',
        '  for _, p := range valid(pools) {',
        '    flags := v.controlPlane.AuthConfig(p)',
        '    schema := v.store.LatestAuthSchema(p)',
        '    out = append(out, verdict(flags, schema))',
        '  }',
        '  return out',
      ],
      steps: [
        {
          id: 'input',
          label: '1 · Request',
          caption:
            'Another service asks to expose a batch of URLs. First I validate the request: method, format, and a non-empty list.',
          activeLines: [0, 1],
          gatewayTitle: 'VALIDATION',
          gatewayBadge: '400 / 405 on failure',
          gatewayStatus: 'pulse',
          outputHeader: 'Request',
          outputSubheader: 'URL batch',
          outputLines: [
            { key: 'method', value: 'POST' },
            { key: 'format', value: 'valid JSON', tone: 'success' },
            { key: 'empty list', value: 'rejected' },
          ],
        },
        {
          id: 'control-plane',
          label: '2 · Control plane',
          caption:
            'I ask the control plane whether authentication is enabled for each pool. Being in the routing table does not mean a pool is protected.',
          activeLines: [2],
          gatewayTitle: 'ISTIO + ENVOY',
          gatewayBadge: 'current config',
          gatewayStatus: 'pulse',
          outputHeader: 'Control plane',
          outputSubheader: 'pool flags',
          outputLines: [
            { key: 'auth enabled', value: 'yes', tone: 'success' },
            { key: 'pool not found', value: 'WARN', tone: 'pulse' },
            { key: 'other flags', value: 'left untouched' },
          ],
        },
        {
          id: 'schema',
          label: '3 · Schema',
          caption:
            'I check the latest stored auth schema. If it is missing, malformed, or denies everything, the pool is not ready.',
          activeLines: [3],
          gatewayTitle: 'SQL STORE',
          gatewayBadge: 'latest schema',
          gatewayStatus: 'pulse',
          outputHeader: 'Schema',
          outputSubheader: 'per pool',
          outputLines: [
            { key: 'present', value: 'yes', tone: 'success' },
            { key: 'malformed', value: 'NOT_READY', tone: 'pulse' },
            { key: 'deny-by-default', value: 'NOT_READY', tone: 'pulse' },
          ],
        },
        {
          id: 'verdict',
          label: '4 · Result',
          caption:
            'I return one result per pool with the reason, so the owning team knows what to fix before taking public traffic.',
          activeLines: [4, 5, 6],
          gatewayTitle: 'RESULT',
          gatewayBadge: 'with a reason',
          gatewayStatus: 'success',
          outputHeader: 'Response',
          outputSubheader: 'HTTP 200',
          outputLines: [
            { key: 'pool-a', value: 'READY', tone: 'success' },
            { key: 'pool-b', value: 'WARN · no config', tone: 'pulse' },
            { key: 'pool-c', value: 'NOT_READY · schema', tone: 'pulse' },
          ],
        },
      ],
      stackBadges: ['Go', 'Istio + Envoy', 'SQL', 'Unit tests'],
    },
    {
      id: 'signing-keys',
      tabLabel: '02 · Tokens & keys',
      title: 'Issuing signed API keys without losing control of the keys',
      org: 'Mercado Libre · 2025–2026',
      nodeIcon: 'key',
      durationSec: 20,
      sourceFile: 'issuer.go',
      sourceRole: 'Token service',
      targetName: 'key operations',
      targetRole: 'API · admin',
      codeLines: [
        'func (s *Service) RegisterIssuer(in Issuer) error {',
        '  st, err := s.metadata.Storage(in.StoreID)',
        '  if err != nil || st.Kind != KeyValue {',
        '    return ErrInvalidStorage',
        '  }',
        '  defer metrics.Time("issuer.register", in.Profile)',
        '  return s.repo.Save(in)',
      ],
      steps: [
        {
          id: 'issuer',
          label: '1 · Issuer',
          caption:
            'When a token issuer is registered, I check that its storage exists and is the right type, instead of finding out from the first production error.',
          activeLines: [0, 1, 2, 3, 4],
          gatewayTitle: 'METADATA',
          gatewayBadge: 'key-value store',
          gatewayStatus: 'pulse',
          outputHeader: 'Issuer registration',
          outputSubheader: 'validation',
          outputLines: [
            { key: 'storage', value: 'exists', tone: 'success' },
            { key: 'type', value: 'key-value', tone: 'success' },
            { key: 'on failure', value: 'specific HTTP error' },
          ],
        },
        {
          id: 'sign',
          label: '2 · Signing',
          caption:
            'The service issues API keys as JWTs, signed with a key identified by its kid so it can be rotated.',
          activeLines: [6],
          gatewayTitle: 'JWS',
          gatewayBadge: 'active kid',
          gatewayStatus: 'pulse',
          outputHeader: 'API key',
          outputSubheader: 'signed JWT',
          outputLines: [
            { key: 'format', value: 'JWT' },
            { key: 'signature', value: 'key with kid' },
            { key: 'verification', value: 'public key', tone: 'success' },
          ],
        },
        {
          id: 'access',
          label: '3 · Access',
          caption:
            'Signing-key operations are only accepted from the authorized admin application, with different scopes for production and test.',
          activeLines: [],
          gatewayTitle: 'ALLOWLIST',
          gatewayBadge: 'per-env scopes',
          gatewayStatus: 'success',
          outputHeader: 'Key routes',
          outputSubheader: 'versioned',
          outputLines: [
            { key: 'routes', value: '7 under /v1' },
            { key: 'access', value: 'admin app only', tone: 'success' },
            { key: 'environments', value: 'prod · test' },
          ],
        },
        {
          id: 'metrics',
          label: '4 · Metrics',
          caption:
            'I instrumented key reads, writes, searches, and revocations, tagged by issuer, to see which operation is slow and whose it is.',
          activeLines: [5],
          gatewayTitle: 'TELEMETRY',
          gatewayBadge: 'OpenTelemetry',
          gatewayStatus: 'success',
          outputHeader: 'Metrics',
          outputSubheader: 'per operation',
          outputLines: [
            { key: 'token.read', value: 'per issuer' },
            { key: 'key.revoke', value: 'per profile' },
            { key: 'dashboard', value: 'time per operation', tone: 'success' },
          ],
        },
      ],
      stackBadges: ['Go', 'JWT / JWS', 'OAuth 2.0', 'Key-value store', 'OpenTelemetry'],
    },
    {
      id: 'home-delivery',
      tabLabel: '03 · Home handover',
      title: 'Bolívar Contigo: buyers follow the handover of their home',
      org: 'Constructora Bolívar · 2022–2025',
      nodeIcon: 'home',
      durationSec: 20,
      sourceFile: 'MyDelivery.tsx',
      sourceRole: 'Customer portal',
      targetName: 'homebuyer',
      targetRole: 'PWA on the phone',
      codeLines: [
        'const delivery = useDelivery(project);',
        'if (delivery.mode === "virtual")',
        '  return <VirtualSteps />;',
        'if (!delivery.appointment)',
        '  return <PendingSchedule />;',
        'return <Scheduled date={delivery.appointment}',
        '  onProxy={openProxyForm} />;',
      ],
      steps: [
        {
          id: 'mode',
          label: '1 · Mode',
          caption:
            'Each project defines whether the handover is virtual or in person, and the portal shows the buyer the matching path.',
          activeLines: [0, 1, 2],
          gatewayTitle: 'PROJECT',
          gatewayBadge: 'virtual / in person',
          gatewayStatus: 'pulse',
          outputHeader: 'My handover',
          outputSubheader: 'step 1 of 4',
          outputLines: [
            { key: 'mode', value: 'in person' },
            { key: 'guide', value: 'project video' },
            { key: 'notice', value: 'when it is ready' },
          ],
        },
        {
          id: 'schedule',
          label: '2 · Schedule',
          caption:
            'Until there is an appointment, the buyer sees it as pending. Once scheduled, they see date and time and can share it.',
          activeLines: [3, 4, 5],
          gatewayTitle: 'SCHEDULE',
          gatewayBadge: 'pending → scheduled',
          gatewayStatus: 'pulse',
          outputHeader: 'Handover appointment',
          outputSubheader: 'status',
          outputLines: [
            { key: 'status', value: 'scheduled', tone: 'success' },
            { key: 'when', value: 'Saturday · 9:00 a.m.' },
            { key: 'share', value: 'with family' },
          ],
        },
        {
          id: 'proxy',
          label: '3 · Proxy',
          caption:
            'If the buyer cannot attend, they register a legal proxy in the portal instead of handling it over the phone.',
          activeLines: [6],
          gatewayTitle: 'THIRD PARTY',
          gatewayBadge: 'legal proxy',
          gatewayStatus: 'pulse',
          outputHeader: 'Who receives',
          outputSubheader: 'form',
          outputLines: [
            { key: 'receives', value: 'proxy' },
            { key: 'data', value: 'validated', tone: 'success' },
            { key: 'support', value: 'attached document' },
          ],
        },
        {
          id: 'quality',
          label: '4 · Quality',
          caption:
            'I raised test coverage on this flow to pass the Sonar quality gate and added headers so browsers do not cache customer data.',
          activeLines: [],
          gatewayTitle: 'QUALITY',
          gatewayBadge: 'Sonar + Jest',
          gatewayStatus: 'success',
          outputHeader: 'Before release',
          outputSubheader: 'pipeline',
          outputLines: [
            { key: 'tests', value: 'steps 1–3 and timeline', tone: 'success' },
            { key: 'cache', value: 'off for data', tone: 'success' },
            { key: 'maintenance', value: 'schedulable window' },
          ],
        },
      ],
      stackBadges: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'PWA', 'Jest', 'Azure'],
    },
    {
      id: 'ai-workflow',
      tabLabel: '04 · How I use AI',
      title: 'Coding agents with rules, tests, and review',
      org: 'Daily work · 2025–2026',
      nodeIcon: 'bot',
      durationSec: 20,
      sourceFile: 'CLAUDE.md',
      sourceRole: 'Repository rules',
      targetName: 'pull request',
      targetRole: 'human review',
      codeLines: [
        '# Rules for the agent',
        '- Follow the repository linter',
        '- Every new function gets a test',
        '- Never invent metrics or impact',
        '- Never expose internal names',
        '$ make lint && make test',
        '$ git diff --stat   # I review this',
      ],
      steps: [
        {
          id: 'context',
          label: '1 · Context',
          caption:
            'I give the agent the repository rules in writing: style, required tests, and what it must not touch.',
          activeLines: [0, 1, 2],
          gatewayTitle: 'CLAUDE · CODEX',
          gatewayBadge: 'per-repo rules',
          gatewayStatus: 'pulse',
          outputHeader: 'Context',
          outputSubheader: 'before starting',
          outputLines: [
            { key: 'rules', value: 'common + per language' },
            { key: 'skills', value: 'per stack' },
            { key: 'scope', value: 'one task at a time' },
          ],
        },
        {
          id: 'verify',
          label: '2 · Verify',
          caption:
            'The agent is not done when it writes the code. It is done when lint and tests pass.',
          activeLines: [5],
          gatewayTitle: 'LINT + TEST',
          gatewayBadge: 'every iteration',
          gatewayStatus: 'pulse',
          outputHeader: 'Verification',
          outputSubheader: 'local',
          outputLines: [
            { key: 'linter', value: 'clean', tone: 'success' },
            { key: 'tests', value: 'passing', tone: 'success' },
            { key: 'coverage', value: 'measured' },
          ],
        },
        {
          id: 'evidence',
          label: '3 · Evidence',
          caption:
            'To document work, the agent reads git history and diffs, and only states what it can verify.',
          activeLines: [3, 4],
          gatewayTitle: 'GIT',
          gatewayBadge: 'diffs, not messages',
          gatewayStatus: 'pulse',
          outputHeader: 'Document',
          outputSubheader: 'contributions',
          outputLines: [
            { key: 'source', value: 'history + diffs' },
            { key: 'numbers', value: 'verifiable only', tone: 'success' },
            { key: 'impact', value: 'never invented' },
          ],
        },
        {
          id: 'review',
          label: '4 · Review',
          caption:
            'I review the diff and decide what gets merged. Using AI does not take responsibility for the code away from the engineer.',
          activeLines: [6],
          gatewayTitle: 'REVIEW',
          gatewayBadge: 'human approval',
          gatewayStatus: 'success',
          outputHeader: 'Pull request',
          outputSubheader: 'ready',
          outputLines: [
            { key: 'internal data', value: 'filtered', tone: 'success' },
            { key: 'decides', value: 'the engineer' },
            { key: 'merge', value: 'after review' },
          ],
        },
      ],
      stackBadges: ['Claude Code', 'Codex', 'Cursor', 'Rules & skills', 'golangci-lint', 'Graph RAG'],
    },
  ],
};
