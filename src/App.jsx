import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';

const roles = [
  {
    name: 'Administrador de Plataforma',
    access: 'Usuarios, configuración global, políticas de seguridad, integraciones y auditoría total.',
    viewPath: '/rol/admin',
  },
  {
    name: 'Analista SOC',
    access: 'Monitoreo en tiempo real, mapa de amenazas, clasificación y seguimiento de ataques.',
    viewPath: '/rol/soc',
  },
  {
    name: 'Gestor de Incidentes',
    access: 'Gestión de casos, priorización de alertas, playbooks de contención y cierre de incidentes.',
    viewPath: '/rol/incidentes',
  },
  {
    name: 'Auditor de Cumplimiento',
    access: 'Reportes regulatorios, trazabilidad, evidencias y revisión de controles.',
    viewPath: '/rol/auditor',
  },
  {
    name: 'Ejecutivo de Monitoreo',
    access: 'Vista ejecutiva de KPIs, estado de riesgo país y tableros de alto nivel.',
    viewPath: '/rol/ejecutivo',
  },
  {
    name: 'Operador de Infraestructura',
    access: 'Supervisión de disponibilidad, respaldos y salud de servicios críticos.',
    viewPath: '/rol/infraestructura',
  },
  {
    name: 'Coordinador CSIRT',
    access: 'Coordinación táctica de respuesta, comunicación interinstitucional y escalamiento.',
    viewPath: '/rol/csirt',
  },
  {
    name: 'Observador Institucional',
    access: 'Consulta de tableros y reportes en modo lectura para seguimiento gerencial.',
    viewPath: '/rol/observador',
  },
];

const roleViews = [
  {
    path: '/rol/admin',
    short: 'Administrador',
    title: 'Vista de Administrador de Plataforma',
    focus: 'Gobierno del sistema, usuarios, políticas e integraciones.',
    modules: ['Gestión de usuarios', 'Políticas de seguridad', 'Integraciones SIEM', 'Configuración global'],
  },
  {
    path: '/rol/soc',
    short: 'Analista SOC',
    title: 'Vista de Analista SOC',
    focus: 'Monitoreo en tiempo real y priorización de alertas.',
    modules: ['Consola de eventos', 'Mapa de amenazas', 'Correlación de alertas', 'Escalamiento a incidentes'],
  },
  {
    path: '/rol/incidentes',
    short: 'Gestor Incidentes',
    title: 'Vista de Gestor de Incidentes',
    focus: 'Orquestación de casos, contención y cierre operativo.',
    modules: ['Bandeja de casos', 'Playbooks', 'Línea de tiempo', 'Gestión de evidencias'],
  },
  {
    path: '/rol/auditor',
    short: 'Auditor',
    title: 'Vista de Auditor de Cumplimiento',
    focus: 'Trazabilidad, evidencia y control regulatorio.',
    modules: ['Bitácora inmutable', 'Exportación de evidencia', 'Matriz de controles', 'Historial de cambios'],
  },
  {
    path: '/rol/ejecutivo',
    short: 'Ejecutivo',
    title: 'Vista de Ejecutivo de Monitoreo',
    focus: 'Indicadores estratégicos y estado general de riesgo.',
    modules: ['KPIs estratégicos', 'Riesgo país', 'Resumen semanal', 'Estado de continuidad'],
  },
  {
    path: '/rol/infraestructura',
    short: 'Infraestructura',
    title: 'Vista de Operador de Infraestructura',
    focus: 'Disponibilidad de plataformas, respaldos y resiliencia operativa.',
    modules: ['Estado de servicios', 'Capacidad de nodos', 'Backups y restauración', 'Alertas de infraestructura'],
  },
  {
    path: '/rol/csirt',
    short: 'CSIRT',
    title: 'Vista de Coordinador CSIRT',
    focus: 'Orquestación institucional de respuesta y comunicación de incidentes mayores.',
    modules: ['Escalamiento crítico', 'Comunicados oficiales', 'Matriz de impacto', 'Coordinación interinstitucional'],
  },
  {
    path: '/rol/observador',
    short: 'Observador',
    title: 'Vista de Observador Institucional',
    focus: 'Consulta ejecutiva de estado general con permisos de solo lectura.',
    modules: ['Dashboard ejecutivo', 'Mapa resumido', 'Indicadores de continuidad', 'Reportes publicados'],
  },
];

const menu = [
  { path: '/dashboard', label: 'Dashboard SOC' },
  { path: '/ejecutivo', label: 'Vista ejecutiva' },
  { path: '/alertas', label: 'Centro de alertas' },
  { path: '/notificaciones', label: 'Notificaciones' },
  { path: '/riesgo', label: 'Matriz de riesgo' },
  { path: '/mapa', label: 'Mapa de amenazas' },
  { path: '/activos', label: 'Activos críticos' },
  { path: '/activos/detalle', label: 'Detalle de activo' },
  { path: '/usuarios', label: 'Usuarios SOC' },
  { path: '/inteligencia', label: 'Inteligencia' },
  { path: '/vulnerabilidades', label: 'Vulnerabilidades' },
  { path: '/incidentes', label: 'Incidentes' },
  { path: '/incidentes/detalle', label: 'Detalle incidente' },
  { path: '/ia', label: 'Motor IA' },
  { path: '/reportes', label: 'Reportes' },
  { path: '/reportes/impresion', label: 'Modo impresión' },
  { path: '/auditoria', label: 'Auditoría' },
  { path: '/continuidad', label: 'Continuidad' },
  { path: '/estados', label: 'Estados UI' },
  { path: '/roles', label: 'Roles y permisos' },
  { path: '/configuracion', label: 'Configuración' },
];

const kpis = [
  { label: 'Ataques detectados 24h', value: '1,284', trend: '+12%' },
  { label: 'Vulnerabilidades abiertas', value: '63', trend: '9 críticas' },
  { label: 'Riesgo IA estimado', value: '78%', trend: 'Próx. 6h' },
  { label: 'Activos monitoreados', value: '146', trend: 'Cobertura nacional' },
];

const incidents = [
  { name: 'DDoS en portal ciudadano', level: 'Crítico', status: 'En contención', owner: 'SOC-01' },
  { name: 'Escaneo masivo de puertos', level: 'Alto', status: 'En análisis', owner: 'SOC-02' },
  { name: 'Intento de acceso no autorizado', level: 'Medio', status: 'Mitigado', owner: 'SOC-03' },
];

const vulnerabilities = [
  { asset: 'Gateway API', cve: 'CVE-2026-1012', risk: 'Alto', state: 'Pendiente' },
  { asset: 'Servidor de autenticación', cve: 'CVE-2025-8871', risk: 'Crítico', state: 'En remediación' },
  { asset: 'Portal interno', cve: 'CVE-2024-3340', risk: 'Medio', state: 'Mitigado' },
];

const assets = [
  { name: 'Data Center Principal', owner: 'Infraestructura', tier: 'Tier 1', backup: 'Activo' },
  { name: 'Plataforma Ciudadana', owner: 'Gobierno Digital', tier: 'Tier 1', backup: 'Activo' },
  { name: 'API Interoperabilidad', owner: 'Servicios Digitales', tier: 'Tier 2', backup: 'Parcial' },
  { name: 'Portal Interno', owner: 'Talento Humano', tier: 'Tier 3', backup: 'Programado' },
];

const intelFeeds = [
  { source: 'CERT Regional', confidence: 'Alta', update: 'Hace 8 min', ioc: 'IP y dominios maliciosos' },
  { source: 'MISP Institucional', confidence: 'Media', update: 'Hace 15 min', ioc: 'Hashes y URLs' },
  { source: 'Open CTI', confidence: 'Alta', update: 'Hace 22 min', ioc: 'TTPs de actores' },
];

const auditEvents = [
  { time: '08:42', user: 'admin.soc', action: 'Cambio de política de alerta crítica', module: 'Configuración' },
  { time: '09:01', user: 'analista.01', action: 'Cierre de incidente INC-2026-0142', module: 'Incidentes' },
  { time: '09:15', user: 'auditor.ext', action: 'Exportación de reporte trimestral', module: 'Reportes' },
];

const roadmap = [
  { phase: 'Detección', status: 'Activo', description: 'Monitoreo continuo con correlación de eventos.' },
  { phase: 'Contención', status: 'Preparado', description: 'Playbooks automáticos de respuesta inicial.' },
  { phase: 'Recuperación', status: 'En mejora', description: 'Procedimientos de recuperación por criticidad.' },
  { phase: 'Lecciones aprendidas', status: 'Programado', description: 'Retroalimentación para fortalecer controles.' },
];

const alertsQueue = [
  { code: 'ALT-9021', type: 'DDoS', severity: 'Crítica', status: 'Escalada', age: '18s' },
  { code: 'ALT-9019', type: 'Escaneo', severity: 'Alta', status: 'En análisis', age: '1m' },
  { code: 'ALT-9007', type: 'Phishing', severity: 'Alta', status: 'Contenida', age: '3m' },
  { code: 'ALT-8991', type: 'Malware', severity: 'Media', status: 'Seguimiento', age: '12m' },
];

const riskMatrix = [
  { domain: 'Identidad y acceso', probability: 'Alta', impact: 'Crítico', score: 92 },
  { domain: 'Red y perímetro', probability: 'Alta', impact: 'Alto', score: 86 },
  { domain: 'Aplicaciones web', probability: 'Media', impact: 'Alto', score: 74 },
  { domain: 'Continuidad operativa', probability: 'Media', impact: 'Medio', score: 63 },
];

const socUsers = [
  { user: 'admin.soc', role: 'Administrador', shift: 'Diurno', state: 'Activo' },
  { user: 'analista.01', role: 'Analista SOC', shift: 'Diurno', state: 'Activo' },
  { user: 'gestor.inc', role: 'Gestor Incidentes', shift: 'Nocturno', state: 'Disponible' },
  { user: 'auditor.ext', role: 'Auditor', shift: 'Programado', state: 'Lectura' },
];

const roleTasks = [
  'Revisar cola de alertas críticas del turno.',
  'Validar indicadores operativos y riesgos altos.',
  'Actualizar bitácora y evidencias de respuesta.',
  'Enviar resumen ejecutivo diario.',
];

const notifications = [
  { channel: 'Correo', recipient: 'soc@agetic.gob.bo', message: 'Alerta crítica ALT-9021', status: 'Enviado' },
  { channel: 'SMS', recipient: '+591 7XX XXX XX', message: 'Escalamiento incidente INC-2026-0142', status: 'Entregado' },
  { channel: 'Teams', recipient: 'Canal CSIRT', message: 'Nuevo IOC de alta confianza', status: 'Leído' },
  { channel: 'Correo', recipient: 'direccion@agetic.gob.bo', message: 'Resumen ejecutivo diario', status: 'Pendiente' },
];

function StatCard({ label, value, trend }) {
  return (
    <article className="card kpi">
      <p className="muted">{label}</p>
      <p className="kpi-value">{value}</p>
      <p className="kpi-trend">{trend}</p>
    </article>
  );
}

function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

function StatusPill({ children }) {
  return <span className="status-pill">{children}</span>;
}

function PanelLayout({ title, subtitle, children }) {
  return (
    <div className="workspace">
      <aside className="sidebar card">
        <p className="eyebrow">CyberMap AGETIC</p>
        <h2 className="sidebar-title">Centro de Ciberseguridad</h2>
        <p className="muted">Sistema de mapeo y respuesta para La Paz - Bolivia</p>
        <nav className="menu">
          {menu.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="role-block">
          <p className="muted role-title">Vistas por rol</p>
          <div className="role-links">
            {roleViews.map((role) => (
              <NavLink key={role.path} to={role.path} className="role-chip">
                {role.short}
              </NavLink>
            ))}
          </div>
        </div>
        <NavLink to="/login" className="btn secondary logout-btn">Cerrar sesión</NavLink>
      </aside>

      <section className="content">
        <header className="card topbar">
          <div>
            <p className="eyebrow">AGETIC • Entorno Demo</p>
            <h1>{title}</h1>
            <p className="muted">{subtitle}</p>
          </div>
          <div className="badges align-end">
            <span className="badge info">Turno SOC: Activo</span>
            <span className="badge ok">Monitoreo activo</span>
            <span className="badge info">Sin conexión a backend</span>
            <NavLink to="/reportes" className="badge action">Exportar</NavLink>
            <NavLink to="/login" className="badge action">Cerrar sesión</NavLink>
          </div>
        </header>
        {children}
      </section>
    </div>
  );
}

function LoginView() {
  return (
    <div className="login-page">
      <div className="card login-card">
        <p className="eyebrow">Acceso seguro</p>
        <h1>Ingreso al sistema CyberMap</h1>
        <p className="muted">Mockup visual de autenticación con roles del sistema.</p>
        <div className="field">
          <label>Correo institucional</label>
          <input type="email" placeholder="nombre@agetic.gob.bo" />
        </div>
        <div className="field">
          <label>Contraseña</label>
          <input type="password" placeholder="••••••••" />
        </div>
        <div className="field">
          <label>Rol de acceso</label>
          <select>
            {roles.map((role) => (
              <option key={role.name}>{role.name}</option>
            ))}
          </select>
        </div>
        <div className="actions two-cols">
          <NavLink className="btn primary" to="/dashboard">
            Entrar al panel
          </NavLink>
          <NavLink className="btn secondary" to="/roles">Ver perfiles</NavLink>
        </div>
        <div className="list mt-16">
          <div className="list-item">Accesos previstos: MFA, SSO institucional y trazabilidad completa.</div>
          <div className="list-item">Perfiles múltiples: operación, auditoría, infraestructura y monitoreo ejecutivo.</div>
        </div>
        <div className="inline-metrics mt-16">
          {roleViews.map((role) => (
            <NavLink key={role.path} to={role.path} className="tag role-entry">
              Entrar como {role.short}
            </NavLink>
          ))}
        </div>
        <article className="card onboarding mt-16">
          <h2>Onboarding rápido (demo)</h2>
          <div className="list">
            <div className="list-item">1) Selecciona perfil de ingreso y abre su vista.</div>
            <div className="list-item">2) Revisa Dashboard, Alertas, Incidentes y Riesgo.</div>
            <div className="list-item">3) Exporta reporte o abre modo impresión para presentar.</div>
          </div>
        </article>
      </div>
    </div>
  );
}

function ExecutiveView() {
  return (
    <PanelLayout title="Resumen ejecutivo" subtitle="Vista de una sola pantalla para autoridades y toma de decisión.">
      <div className="grid cols-3">
        <StatCard label="Riesgo nacional" value="ALTO" trend="Últimas 24h" />
        <StatCard label="Incidentes críticos" value="12" trend="3 en escalamiento" />
        <StatCard label="Cumplimiento operativo" value="89%" trend="+4% semanal" />
      </div>
      <div className="grid cols-2 mt-16">
        <article className="card">
          <h2>Mensaje estratégico</h2>
          <p className="muted">Se mantiene continuidad de servicios críticos, con foco en endurecimiento de identidad y perímetro.</p>
          <div className="inline-metrics">
            <Tag>Priorización: Alta</Tag>
            <Tag>Respuesta: Activa</Tag>
            <Tag>Seguimiento: Diario</Tag>
          </div>
        </article>
        <article className="card">
          <h2>Decisiones sugeridas</h2>
          <div className="list">
            <div className="list-item">Aprobar refuerzo temporal de capacidad en WAF.</div>
            <div className="list-item">Priorizar remediación de CVEs críticas en 24h.</div>
            <div className="list-item">Extender monitoreo reforzado por 72h.</div>
          </div>
        </article>
      </div>
    </PanelLayout>
  );
}

function DashboardView() {
  return (
    <PanelLayout title="Dashboard SOC" subtitle="Vista ejecutiva de amenazas y salud del sistema.">
      <div className="grid cols-4">
        {kpis.map((item) => <StatCard key={item.label} {...item} />)}
      </div>
      <div className="grid cols-2 mt-16">
        <article className="card">
          <h2>Tráfico de amenazas</h2>
          <div className="map-box"><div className="pulse" /><p>Mapa de calor y rutas de ataque (simulado)</p></div>
          <div className="inline-metrics">
            <Tag>Nodo La Paz</Tag>
            <Tag>Riesgo: Alto</Tag>
            <Tag>Latencia SOC: 42ms</Tag>
          </div>
        </article>
        <article className="card">
          <h2>Alertas recientes</h2>
          <div className="list">
            <div className="list-item">DDoS detectado en API pública - hace 22s</div>
            <div className="list-item">Anomalía en tráfico TLS - hace 1m</div>
            <div className="list-item">Posible phishing en correo institucional - hace 4m</div>
            <div className="list-item">Escalada automática a gestor de incidentes - hace 6m</div>
          </div>
        </article>
      </div>
      <div className="grid cols-3 mt-16">
        <article className="card"><h2>Estado de servicios</h2><p className="muted">99.94% disponibilidad operacional simulada.</p></article>
        <article className="card"><h2>Tiempo medio de respuesta</h2><p className="muted">18 minutos para incidentes de severidad alta.</p></article>
        <article className="card"><h2>Cobertura de monitoreo</h2><p className="muted">146 activos conectados de 158 inventariados.</p></article>
      </div>
      <div className="grid cols-2 mt-16">
        <article className="card">
          <h2>Línea de tiempo operativa</h2>
          <div className="timeline">
            <div className="timeline-item"><strong>09:18</strong><span>Escalamiento de alerta ALT-9021 al CSIRT.</span></div>
            <div className="timeline-item"><strong>09:05</strong><span>Aplicación de regla WAF en API ciudadana.</span></div>
            <div className="timeline-item"><strong>08:42</strong><span>Actualización de política de umbral crítico.</span></div>
          </div>
        </article>
        <article className="card">
          <h2>Salud del sistema</h2>
          <div className="inline-metrics">
            <StatusPill>SIEM: Estable</StatusPill>
            <StatusPill>IDS: Estable</StatusPill>
            <StatusPill>Firewall: Estable</StatusPill>
            <StatusPill>Backups: Verificado</StatusPill>
          </div>
        </article>
      </div>
    </PanelLayout>
  );
}

function AlertsView() {
  return (
    <PanelLayout title="Centro de alertas" subtitle="Concentrador de eventos priorizados para el SOC.">
      <article className="card">
        <h2>Cola priorizada</h2>
        <div className="table">
          <div className="row head"><span>Código</span><span>Tipo</span><span>Severidad</span><span>Estado</span></div>
          {alertsQueue.map((item) => (
            <div key={item.code} className="row"><span>{item.code}</span><span>{item.type}</span><span>{item.severity}</span><span>{item.status} · {item.age}</span></div>
          ))}
        </div>
      </article>
      <div className="grid cols-3 mt-16">
        <article className="card"><h2>Críticas</h2><p className="kpi-value">12</p></article>
        <article className="card"><h2>Altas</h2><p className="kpi-value">34</p></article>
        <article className="card"><h2>MTTA</h2><p className="kpi-value">4m</p></article>
      </div>
      <article className="card mt-16">
        <h2>Canales de notificación relacionados</h2>
        <div className="inline-metrics">
          <NavLink className="tag role-entry" to="/notificaciones">Abrir centro de notificaciones</NavLink>
          <Tag>Correo</Tag>
          <Tag>SMS</Tag>
          <Tag>Teams</Tag>
        </div>
      </article>
    </PanelLayout>
  );
}

function NotificationsView() {
  return (
    <PanelLayout title="Centro de notificaciones" subtitle="Seguimiento de avisos por canal, entrega y lectura.">
      <article className="card">
        <h2>Bandeja de notificaciones</h2>
        <div className="table">
          <div className="row head"><span>Canal</span><span>Destino</span><span>Mensaje</span><span>Estado</span></div>
          {notifications.map((item) => (
            <div key={`${item.channel}-${item.recipient}-${item.message}`} className="row">
              <span>{item.channel}</span>
              <span>{item.recipient}</span>
              <span>{item.message}</span>
              <span>{item.status}</span>
            </div>
          ))}
        </div>
      </article>
    </PanelLayout>
  );
}

function RiskView() {
  return (
    <PanelLayout title="Matriz de riesgo" subtitle="Priorización por probabilidad e impacto para toma de decisiones.">
      <article className="card">
        <h2>Riesgos por dominio</h2>
        <div className="table">
          <div className="row head"><span>Dominio</span><span>Probabilidad</span><span>Impacto</span><span>Score</span></div>
          {riskMatrix.map((item) => (
            <div key={item.domain} className="row"><span>{item.domain}</span><span>{item.probability}</span><span>{item.impact}</span><span>{item.score}</span></div>
          ))}
        </div>
      </article>
      <article className="card mt-16">
        <h2>Tratamientos recomendados</h2>
        <div className="list">
          <div className="list-item">Reducir exposición de accesos privilegiados.</div>
          <div className="list-item">Aumentar cobertura de monitoreo en aplicaciones críticas.</div>
          <div className="list-item">Reforzar pruebas de continuidad operativa trimestral.</div>
        </div>
      </article>
    </PanelLayout>
  );
}

function ThreatMapView() {
  return (
    <PanelLayout title="Mapa de amenazas" subtitle="Correlación de ataques por origen, destino y criticidad.">
      <div className="grid cols-2">
        <article className="card">
          <h2>Visual de georreferencia</h2>
          <div className="map-box big"><div className="pulse" /><p>Flujos de ataque hacia nodos de Bolivia (simulado)</p></div>
        </article>
        <article className="card">
          <h2>Filtros y contexto</h2>
          <div className="list">
            <div className="list-item">Tipo: DDoS, Botnet, Escaneo, Explotación</div>
            <div className="list-item">Ventana temporal: 5m, 1h, 24h</div>
            <div className="list-item">Severidad: Crítica, Alta, Media, Baja</div>
            <div className="list-item">Segmento: Gobierno, Salud, Educación, Finanzas</div>
          </div>
        </article>
      </div>
      <article className="card mt-16">
        <h2>Matriz territorial</h2>
        <div className="table">
          <div className="row head"><span>Región</span><span>Ataques/h</span><span>Criticidad</span><span>Tendencia</span></div>
          <div className="row"><span>La Paz</span><span>128</span><span>Alta</span><span>↗</span></div>
          <div className="row"><span>Santa Cruz</span><span>110</span><span>Alta</span><span>→</span></div>
          <div className="row"><span>Cochabamba</span><span>72</span><span>Media</span><span>↘</span></div>
        </div>
      </article>
    </PanelLayout>
  );
}

function AssetsView() {
  return (
    <PanelLayout title="Activos críticos" subtitle="Inventario de activos estratégicos y estado de protección.">
      <article className="card">
        <h2>Catálogo de activos</h2>
        <div className="table">
          <div className="row head"><span>Activo</span><span>Responsable</span><span>Clasificación</span><span>Respaldo</span></div>
          {assets.map((item) => (
            <div key={item.name} className="row"><span>{item.name}</span><span>{item.owner}</span><span>{item.tier}</span><span>{item.backup}</span></div>
          ))}
        </div>
      </article>
      <div className="grid cols-2 mt-16">
        <article className="card"><h2>Postura de seguridad</h2><p className="muted">85% de activos con hardening validado en la última semana.</p></article>
        <article className="card"><h2>Brecha de cobertura</h2><p className="muted">12 activos pendientes de integración de telemetría.</p></article>
      </div>
      <article className="card mt-16">
        <h2>Navegación de detalle</h2>
        <div className="inline-metrics">
          <NavLink className="tag role-entry" to="/activos/detalle">Abrir detalle de activo crítico</NavLink>
        </div>
      </article>
    </PanelLayout>
  );
}

function AssetDetailView() {
  return (
    <PanelLayout title="Detalle de activo crítico" subtitle="Ficha completa del activo y su postura de seguridad.">
      <div className="grid cols-2">
        <article className="card">
          <h2>Activo: Plataforma Ciudadana</h2>
          <div className="list">
            <div className="list-item">Propietario: Gobierno Digital</div>
            <div className="list-item">Clasificación: Tier 1</div>
            <div className="list-item">Disponibilidad: 99.97%</div>
            <div className="list-item">Último backup válido: Hace 3h</div>
          </div>
        </article>
        <article className="card">
          <h2>Historial de seguridad</h2>
          <div className="timeline">
            <div className="timeline-item"><strong>Hoy 08:12</strong><span>Bloqueo de intento de explotación en endpoint público.</span></div>
            <div className="timeline-item"><strong>Ayer 17:40</strong><span>Aplicación de parche de seguridad.</span></div>
            <div className="timeline-item"><strong>Ayer 10:05</strong><span>Revisión de hardening completada.</span></div>
          </div>
        </article>
      </div>
    </PanelLayout>
  );
}

function UsersView() {
  return (
    <PanelLayout title="Usuarios SOC" subtitle="Gestión visual de perfiles operativos y estado de turno.">
      <article className="card">
        <h2>Directorio operativo</h2>
        <div className="table">
          <div className="row head"><span>Usuario</span><span>Rol</span><span>Turno</span><span>Estado</span></div>
          {socUsers.map((item) => (
            <div key={item.user} className="row"><span>{item.user}</span><span>{item.role}</span><span>{item.shift}</span><span>{item.state}</span></div>
          ))}
        </div>
      </article>
      <div className="grid cols-2 mt-16">
        <article className="card"><h2>Permisos pendientes</h2><p className="muted">3 solicitudes de ampliación de permisos en revisión.</p></article>
        <article className="card"><h2>Estado de capacitación</h2><p className="muted">87% del equipo con entrenamiento actualizado.</p></article>
      </div>
    </PanelLayout>
  );
}

function IntelligenceView() {
  return (
    <PanelLayout title="Inteligencia de amenazas" subtitle="Fuentes IOC, contexto de actores y alertas anticipadas.">
      <article className="card">
        <h2>Feeds de inteligencia</h2>
        <div className="table">
          <div className="row head"><span>Fuente</span><span>Confianza</span><span>Actualización</span><span>Tipo IOC</span></div>
          {intelFeeds.map((item) => (
            <div key={item.source} className="row"><span>{item.source}</span><span>{item.confidence}</span><span>{item.update}</span><span>{item.ioc}</span></div>
          ))}
        </div>
      </article>
      <article className="card mt-16">
        <h2>Campañas observadas</h2>
        <div className="list">
          <div className="list-item">Phishing dirigido a cuentas institucionales.</div>
          <div className="list-item">Escaneos automatizados a infraestructura pública.</div>
          <div className="list-item">Incremento de actividad botnet en horarios nocturnos.</div>
        </div>
      </article>
    </PanelLayout>
  );
}

function VulnerabilitiesView() {
  return (
    <PanelLayout title="Gestión de vulnerabilidades" subtitle="Inventario, priorización y estado de remediación.">
      <article className="card">
        <h2>Vulnerabilidades priorizadas</h2>
        <div className="table">
          <div className="row head"><span>Activo</span><span>CVE</span><span>Riesgo</span><span>Estado</span></div>
          {vulnerabilities.map((item) => (
            <div key={item.cve} className="row"><span>{item.asset}</span><span>{item.cve}</span><span>{item.risk}</span><span>{item.state}</span></div>
          ))}
        </div>
      </article>
      <div className="grid cols-2 mt-16">
        <article className="card"><h2>SLA de remediación</h2><p className="muted">Crítico: 24h · Alto: 72h · Medio: 7 días · Bajo: 30 días</p></article>
        <article className="card"><h2>Integraciones previstas</h2><p className="muted">Escáneres de red, gestión de activos, tickets y auditoría.</p></article>
      </div>
    </PanelLayout>
  );
}

function IncidentsView() {
  return (
    <PanelLayout title="Gestión de incidentes" subtitle="Registro, clasificación y respuesta operativa.">
      <article className="card">
        <h2>Bandeja SOC</h2>
        <div className="table">
          <div className="row head"><span>Incidente</span><span>Severidad</span><span>Estado</span><span>Responsable</span></div>
          {incidents.map((item) => (
            <div key={item.name} className="row"><span>{item.name}</span><span>{item.level}</span><span>{item.status}</span><span>{item.owner}</span></div>
          ))}
        </div>
      </article>
      <article className="card mt-16">
        <h2>Playbooks sugeridos</h2>
        <div className="kanban">
          <div className="kanban-col">
            <h3>Nuevos</h3>
            <div className="list-item">Intento de fuerza bruta en VPN</div>
            <div className="list-item">Alerta de IOC crítico</div>
          </div>
          <div className="kanban-col">
            <h3>En atención</h3>
            <div className="list-item">Contención de DDoS por reglas de borde</div>
            <div className="list-item">Aislamiento de host comprometido</div>
          </div>
          <div className="kanban-col">
            <h3>Cerrados</h3>
            <div className="list-item">Comunicación y escalamiento institucional</div>
          </div>
        </div>
      </article>
      <article className="card mt-16">
        <h2>Ver caso completo</h2>
        <div className="inline-metrics">
          <NavLink className="tag role-entry" to="/incidentes/detalle">Abrir detalle de incidente</NavLink>
        </div>
      </article>
    </PanelLayout>
  );
}

function IncidentDetailView() {
  return (
    <PanelLayout title="Detalle de incidente" subtitle="Trazabilidad integral de un caso con evidencias y cierre.">
      <div className="grid cols-2">
        <article className="card">
          <h2>INC-2026-0142 · DDoS API Ciudadana</h2>
          <div className="list">
            <div className="list-item">Severidad: Crítica</div>
            <div className="list-item">Estado: En contención</div>
            <div className="list-item">Responsable: SOC-01</div>
            <div className="list-item">Impacto: Intermitencia parcial en API pública</div>
          </div>
        </article>
        <article className="card">
          <h2>Evidencias adjuntas (mock)</h2>
          <div className="list">
            <div className="list-item">Captura de tráfico anómalo.</div>
            <div className="list-item">Bitácora de WAF y firewall.</div>
            <div className="list-item">Reporte de correlación SIEM.</div>
          </div>
        </article>
      </div>
      <article className="card mt-16">
        <h2>Línea de tiempo del incidente</h2>
        <div className="timeline">
          <div className="timeline-item"><strong>09:02</strong><span>Detección automática del patrón DDoS.</span></div>
          <div className="timeline-item"><strong>09:05</strong><span>Escalamiento a gestor de incidentes y CSIRT.</span></div>
          <div className="timeline-item"><strong>09:11</strong><span>Activación de mitigación por reglas de borde.</span></div>
          <div className="timeline-item"><strong>09:16</strong><span>Estabilización parcial y monitoreo reforzado.</span></div>
        </div>
      </article>
    </PanelLayout>
  );
}

function AIView() {
  return (
    <PanelLayout title="Motor IA y red neuronal" subtitle="Predicción de riesgo y detección de anomalías.">
      <div className="grid cols-2">
        <article className="card">
          <h2>Estado del modelo</h2>
          <div className="bars">
            <div><p className="muted">Precisión</p><div className="bar"><span style={{ width: '94%' }} /></div></div>
            <div><p className="muted">Recall</p><div className="bar"><span style={{ width: '89%' }} /></div></div>
            <div><p className="muted">Confianza detección</p><div className="bar"><span style={{ width: '88%' }} /></div></div>
            <div><p className="muted">Estabilidad del modelo</p><div className="bar"><span style={{ width: '81%' }} /></div></div>
          </div>
        </article>
        <article className="card">
          <h2>Variables de entrada</h2>
          <div className="list">
            <div className="list-item">Tráfico de red por segmento</div>
            <div className="list-item">Eventos de autenticación</div>
            <div className="list-item">Comportamiento de endpoints</div>
            <div className="list-item">Telemetría de firewall e IDS</div>
          </div>
        </article>
      </div>
      <article className="card mt-16">
        <h2>Pipeline de entrenamiento (referencial)</h2>
        <div className="list">
          <div className="list-item">Ingesta de datos de telemetría y normalización.</div>
          <div className="list-item">Etiquetado semiautomático por analistas SOC.</div>
          <div className="list-item">Entrenamiento incremental y validación cruzada.</div>
          <div className="list-item">Publicación controlada del modelo para inferencia.</div>
        </div>
      </article>
    </PanelLayout>
  );
}

function ReportsView() {
  return (
    <PanelLayout title="Reportes y auditoría" subtitle="Cumplimiento, trazabilidad y exportación de evidencia.">
      <div className="grid cols-3">
        <article className="card"><h2>Reporte diario SOC</h2><p className="muted">Resumen de alertas, incidentes y medidas aplicadas.</p></article>
        <article className="card"><h2>Reporte ejecutivo</h2><p className="muted">KPIs semanales para toma de decisiones.</p></article>
        <article className="card"><h2>Reporte regulatorio</h2><p className="muted">Trazabilidad de eventos y cumplimiento institucional.</p></article>
      </div>
      <article className="card mt-16">
        <h2>Formatos de salida</h2>
        <div className="inline-metrics">
          <Tag>PDF</Tag>
          <Tag>CSV</Tag>
          <Tag>JSON</Tag>
          <Tag>Tablero ejecutivo</Tag>
          <NavLink className="tag role-entry" to="/reportes/impresion">Abrir modo impresión</NavLink>
        </div>
      </article>
    </PanelLayout>
  );
}

function ReportPrintView() {
  return (
    <PanelLayout title="Modo impresión" subtitle="Plantilla limpia para reporte ejecutivo y presentación PDF.">
      <article className="card print-sheet">
        <h2>Reporte Ejecutivo Diario - CyberMap AGETIC</h2>
        <p className="muted">Fecha: 05/03/2026 · Cobertura: La Paz · Estado general: Riesgo Alto Controlado</p>
        <div className="grid cols-3 mt-16">
          <div className="list-item">Incidentes críticos: 12</div>
          <div className="list-item">Vulnerabilidades abiertas: 63</div>
          <div className="list-item">Disponibilidad promedio: 99.94%</div>
        </div>
        <div className="list mt-16">
          <div className="list-item">Resumen: se mantiene continuidad de servicios esenciales.</div>
          <div className="list-item">Medidas: mitigación activa, monitoreo reforzado y remediación priorizada.</div>
          <div className="list-item">Recomendación: sostener controles de identidad/perímetro por 72 horas.</div>
        </div>
      </article>
    </PanelLayout>
  );
}

function AuditView() {
  return (
    <PanelLayout title="Bitácora y auditoría" subtitle="Registro inalterable de actividades y evidencia de cumplimiento.">
      <article className="card">
        <h2>Eventos de auditoría</h2>
        <div className="table">
          <div className="row head"><span>Hora</span><span>Usuario</span><span>Acción</span><span>Módulo</span></div>
          {auditEvents.map((item) => (
            <div key={`${item.time}-${item.user}`} className="row"><span>{item.time}</span><span>{item.user}</span><span>{item.action}</span><span>{item.module}</span></div>
          ))}
        </div>
      </article>
    </PanelLayout>
  );
}

function ContinuityView() {
  return (
    <PanelLayout title="Continuidad operativa" subtitle="Preparación ante incidentes mayores y recuperación de servicios.">
      <div className="grid cols-2">
        {roadmap.map((step) => (
          <article key={step.phase} className="card">
            <h2>{step.phase}</h2>
            <p className="muted">{step.description}</p>
            <div className="inline-metrics mt-16"><Tag>{step.status}</Tag></div>
          </article>
        ))}
      </div>
    </PanelLayout>
  );
}

function RoleDashboardView({ title, focus, modules }) {
  return (
    <PanelLayout title={title} subtitle={focus}>
      <div className="grid cols-2">
        <article className="card">
          <h2>Resumen del rol</h2>
          <p className="muted">Vista especializada para demostración, enfocada en responsabilidades del perfil.</p>
          <div className="inline-metrics">
            <Tag>Mockup funcional</Tag>
            <Tag>Sin backend</Tag>
            <Tag>Permisos simulados</Tag>
          </div>
        </article>
        <article className="card">
          <h2>Acciones rápidas</h2>
          <div className="list">
            <div className="list-item">Abrir tablero principal</div>
            <div className="list-item">Revisar alertas prioritarias</div>
            <div className="list-item">Exportar reporte del turno</div>
          </div>
        </article>
      </div>
      <div className="grid cols-2 mt-16">
        <article className="card">
          <h2>Tareas del turno</h2>
          <div className="list">
            {roleTasks.map((task) => (
              <div key={task} className="list-item">{task}</div>
            ))}
          </div>
        </article>
        <article className="card">
          <h2>Actividad reciente del perfil</h2>
          <div className="timeline">
            <div className="timeline-item"><strong>Hace 5m</strong><span>Revisión de panel de riesgo.</span></div>
            <div className="timeline-item"><strong>Hace 14m</strong><span>Actualización de comentario en incidente activo.</span></div>
            <div className="timeline-item"><strong>Hace 20m</strong><span>Consulta de reporte del último turno.</span></div>
          </div>
        </article>
      </div>
      <article className="card mt-16">
        <h2>Módulos habilitados para este rol</h2>
        <div className="grid cols-2">
          {modules.map((module) => (
            <div key={module} className="list-item">{module}</div>
          ))}
        </div>
      </article>
    </PanelLayout>
  );
}

function RolesView() {
  return (
    <PanelLayout title="Roles y permisos" subtitle="Modelo sugerido de gobernanza y accesos por perfil.">
      <div className="grid cols-2">
        {roles.map((role) => (
          <article key={role.name} className="card role-item">
            <h2>{role.name}</h2>
            <p className="muted">{role.access}</p>
            <div className="inline-metrics mt-16">
              <NavLink to={role.viewPath} className="tag role-entry">
                Abrir vista
              </NavLink>
            </div>
          </article>
        ))}
      </div>
      <article className="card mt-16">
        <h2>Matriz mínima de permisos</h2>
        <div className="table">
          <div className="row head"><span>Módulo</span><span>Administrador</span><span>SOC</span><span>Auditor</span></div>
          <div className="row"><span>Configuración</span><span>Total</span><span>Lectura</span><span>Lectura</span></div>
          <div className="row"><span>Incidentes</span><span>Total</span><span>Operación</span><span>Lectura</span></div>
          <div className="row"><span>Reportes</span><span>Total</span><span>Lectura</span><span>Total</span></div>
        </div>
      </article>
      <article className="card mt-16">
        <h2>Gestión visual de permisos (demo)</h2>
        <div className="permission-grid">
          <div className="permission-row permission-head"><span>Permiso</span><span>Admin</span><span>SOC</span><span>Auditor</span></div>
          <div className="permission-row"><span>Crear usuarios</span><input type="checkbox" checked readOnly /><input type="checkbox" readOnly /><input type="checkbox" readOnly /></div>
          <div className="permission-row"><span>Gestionar incidentes</span><input type="checkbox" checked readOnly /><input type="checkbox" checked readOnly /><input type="checkbox" readOnly /></div>
          <div className="permission-row"><span>Exportar auditoría</span><input type="checkbox" checked readOnly /><input type="checkbox" readOnly /><input type="checkbox" checked readOnly /></div>
          <div className="permission-row"><span>Cambiar configuración</span><input type="checkbox" checked readOnly /><input type="checkbox" readOnly /><input type="checkbox" readOnly /></div>
        </div>
      </article>
    </PanelLayout>
  );
}

function UIStatesView() {
  return (
    <PanelLayout title="Estados UI" subtitle="Estados vacíos, carga y error para experiencia completa del sistema.">
      <div className="grid cols-3">
        <article className="card state-card">
          <h2>Estado vacío</h2>
          <p className="muted">No hay incidentes nuevos en este momento.</p>
        </article>
        <article className="card state-card">
          <h2>Cargando</h2>
          <div className="loader" />
          <p className="muted">Sincronizando eventos del SOC...</p>
        </article>
        <article className="card state-card">
          <h2>Error de conexión</h2>
          <p className="muted">No se pudo conectar con el colector de telemetría. Reintento en 30s.</p>
        </article>
      </div>
    </PanelLayout>
  );
}

function SettingsView() {
  return (
    <PanelLayout title="Configuración" subtitle="Parámetros institucionales del sistema de ciberseguridad.">
      <div className="grid cols-2">
        <article className="card"><h2>Políticas de alerta</h2><p className="muted">Umbrales por tipo de ataque, horarios y prioridad operativa.</p></article>
        <article className="card"><h2>Catálogo de activos</h2><p className="muted">Inventario de sistemas críticos y segmentación de monitoreo.</p></article>
        <article className="card"><h2>Integraciones</h2><p className="muted">Conectores con SIEM, firewall, IDS y herramientas internas.</p></article>
        <article className="card"><h2>Notificaciones</h2><p className="muted">Canales de aviso: correo, panel SOC y escalamiento ejecutivo.</p></article>
      </div>
      <article className="card mt-16">
        <h2>Parámetros operativos recomendados</h2>
        <div className="list">
          <div className="list-item">Retención de logs: 365 días.</div>
          <div className="list-item">Frecuencia de backup: cada 6 horas.</div>
          <div className="list-item">Umbral de alerta crítica: score ≥ 85.</div>
        </div>
      </article>
    </PanelLayout>
  );
}

function App() {
  return (
    <div className="app-bg">
      <div className="app-shell">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginView />} />
            <Route path="/dashboard" element={<DashboardView />} />
            <Route path="/ejecutivo" element={<ExecutiveView />} />
            <Route path="/alertas" element={<AlertsView />} />
            <Route path="/notificaciones" element={<NotificationsView />} />
            <Route path="/riesgo" element={<RiskView />} />
            <Route path="/mapa" element={<ThreatMapView />} />
            <Route path="/activos" element={<AssetsView />} />
            <Route path="/activos/detalle" element={<AssetDetailView />} />
            <Route path="/usuarios" element={<UsersView />} />
            <Route path="/inteligencia" element={<IntelligenceView />} />
            <Route path="/vulnerabilidades" element={<VulnerabilitiesView />} />
            <Route path="/incidentes" element={<IncidentsView />} />
            <Route path="/incidentes/detalle" element={<IncidentDetailView />} />
            <Route path="/ia" element={<AIView />} />
            <Route path="/reportes" element={<ReportsView />} />
            <Route path="/reportes/impresion" element={<ReportPrintView />} />
            <Route path="/auditoria" element={<AuditView />} />
            <Route path="/continuidad" element={<ContinuityView />} />
            <Route path="/estados" element={<UIStatesView />} />
            <Route path="/roles" element={<RolesView />} />
            {roleViews.map((role) => (
              <Route key={role.path} path={role.path} element={<RoleDashboardView {...role} />} />
            ))}
            <Route path="/configuracion" element={<SettingsView />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
